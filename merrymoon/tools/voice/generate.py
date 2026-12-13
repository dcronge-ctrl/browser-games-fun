#!/usr/bin/env python3
"""Renders every tape, cutscene line, PA announcement and jumpscare bark to speech.

Uses Piper (offline neural TTS) with the LibriTTS-R multi-speaker voice (CC BY 4.0), gives each
character their own speaker + effects chain (ffmpeg rubberband/echo/filters), synthesises the
bracketed sound cues ([static], [music box], [click]...) with numpy, and writes Opus audio as
base64 into src/generated/voice.js together with per-line timings for subtitles.

usage: generate.py script.json model.onnx out.js [cache_dir]

setup:  python3 -m venv tts && tts/bin/pip install piper-tts==1.9.1 numpy   (+ ffmpeg on PATH)
        download en_US-libritts_r-medium.onnx (+ .onnx.json) from huggingface.co/rhasspy/piper-voices
steps:  npx esbuild tools/voice/dump.mjs --bundle --platform=node --format=esm --outfile=/tmp/dump.mjs
        node /tmp/dump.mjs tools/voice/script.json
        tts/bin/python tools/voice/generate.py tools/voice/script.json en_US-libritts_r-medium.onnx src/generated/voice.js
"""
import base64, hashlib, json, os, re, subprocess, sys, tempfile, wave
import numpy as np
from piper import PiperVoice, SynthesisConfig

SR = 22050
script_path, model_path, out_path = sys.argv[1:4]
cache = sys.argv[4] if len(sys.argv) > 4 else os.path.join(tempfile.gettempdir(), 'mm_voice_cache')
os.makedirs(cache, exist_ok=True)

# speaker id, length scale (slower > 1), ffmpeg filter chain
CAST = {
    'RILEY': (333, 1.02, ''),
    'GUS': (296, 1.05, 'rubberband=pitch=0.95'),
    'MARLOWE': (444, 1.08, ''),
    'THEO': (148, 0.98, 'rubberband=pitch=1.42'),
    'CHILD': (74, 1.0, 'rubberband=pitch=1.45'),
    'SECOND CHILD': (370, 1.0, 'rubberband=pitch=1.4'),
    'CHILDREN': ([148, 74, 370], 1.05, 'rubberband=pitch=1.42'),
    'SUNNY': (518, 1.1, 'rubberband=pitch=0.82,aecho=0.8:0.5:9|17:0.35|0.25,acrusher=bits=12:mix=0.25:mode=log'),
    'SUNNY_TORN': (518, 1.2, 'rubberband=pitch=0.7,aecho=0.8:0.6:9|23:0.4|0.3,acrusher=bits=8:mix=0.35:mode=log,tremolo=f=9:d=0.35'),
    'HOOTSWORTH': (629, 1.18, 'rubberband=pitch=0.9,aecho=0.8:0.5:11:0.35,acrusher=bits=12:mix=0.2:mode=log'),
    'CHOMPSY': (259, 0.95, 'rubberband=pitch=1.18,aecho=0.8:0.5:7:0.4,acrusher=bits=10:mix=0.3:mode=log'),
    'UNIT': (259, 0.95, 'rubberband=pitch=1.18,aecho=0.8:0.5:7:0.4,acrusher=bits=10:mix=0.3:mode=log'),
    'LULLA': (148, 1.3, 'rubberband=pitch=0.92,chorus=0.6:0.9:50|60:0.4|0.32:0.25|0.4:2|1.3,aecho=0.8:0.7:180|340:0.35|0.25'),
    'DOLL': (74, 1.05, 'rubberband=pitch=1.55,chorus=0.7:0.9:25|40:0.5|0.4:0.3|0.5:2|1.5'),
    'INSPECTOR': (481, 1.0, ''),
    'SUPERVISOR': (851, 1.0, ''),
    'NURSE': (592, 1.05, ''),
    'OKAFOR': (222, 1.05, ''),
    'STAGE MANAGER': (703, 0.95, ''),
    'RANGER': (814, 1.0, 'highpass=f=350,lowpass=f=2800,acrusher=bits=10:mix=0.25'),
    'BASE': (407, 1.0, 'highpass=f=400,lowpass=f=2600,acrusher=bits=9:mix=0.3'),
    'ENGINEER': (666, 1.0, ''),
    'ANNOUNCER': (888, 0.9, 'highpass=f=120'),
    'CAROL': (555, 1.0, 'highpass=f=300,lowpass=f=3400'),
    'PA': (777, 1.12, 'highpass=f=300,lowpass=f=3300,aecho=0.7:0.6:140|290:0.35|0.22,acrusher=bits=11:mix=0.2'),
}
DEFAULT_SPEAKER = {'Answering Machine': 'CAROL'}

voice = PiperVoice.load(model_path)
rng = np.random.default_rng(7)


def tts(text, who):
    spk, ls, fx = CAST.get(who, CAST['RILEY'])
    key = hashlib.sha1(json.dumps([text, who, spk, ls, fx] + (['grp2'] if isinstance(spk, list) else [])).encode()).hexdigest()
    path = os.path.join(cache, key + '.npy')
    if os.path.exists(path):
        return np.load(path)
    spks = spk if isinstance(spk, list) else [spk]
    layers = []
    for i, s in enumerate(spks):
        cfg = SynthesisConfig(speaker_id=s, length_scale=ls * (1 + i * 0.04), noise_scale=0.667, noise_w_scale=0.8)
        a = np.concatenate([c.audio_float_array for c in voice.synthesize(text, syn_config=cfg)])
        layers.append(a)
    if len(layers) == 1:
        mix = layers[0]
    else:
        # group voices: one clear lead; the others are time-stretched onto the lead's timing and sit
        # quietly underneath, so it reads as a crowd without the words smearing into each other
        lead = trim(layers[0]); n = len(lead)
        mix = lead.copy()
        for a in layers[1:]:
            a = trim(a)
            r = min(2.0, max(0.5, len(a) / n))
            a = ffmpeg_fx(a, f'atempo={r:.4f}')
            a = np.pad(a, (0, max(0, n - len(a))))[:n]
            mix += a * 0.28
    n = len(mix)
    if fx:
        mix = ffmpeg_fx(mix, fx)
    mix = mix / max(1e-6, np.abs(mix).max()) * 0.85
    np.save(path, mix)
    return mix


def trim(a, thr=0.01):
    idx = np.nonzero(np.abs(a) > thr)[0]
    return a[max(0, idx[0] - 200):idx[-1] + 200] if len(idx) else a


def ffmpeg_fx(a, fx):
    with tempfile.TemporaryDirectory() as d:
        i, o = os.path.join(d, 'i.wav'), os.path.join(d, 'o.wav')
        write_wav(i, a)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', i, '-af', fx, '-ar', str(SR), '-ac', '1', o], check=True)
        return read_wav(o)


def write_wav(p, a):
    with wave.open(p, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((np.clip(a, -1, 1) * 32767).astype(np.int16).tobytes())


def read_wav(p):
    with wave.open(p) as w:
        return np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768


# ---------------------------------------------------------------- sound cues
def t(sec):
    return np.arange(int(SR * sec)) / SR


def env(n, a=0.01, r=0.2):
    e = np.ones(n)
    na, nr = int(SR * a), int(SR * r)
    if na: e[:na] = np.linspace(0, 1, na)
    if nr: e[-nr:] *= np.linspace(1, 0, nr)
    return e


def lowpass(x, k):
    return np.convolve(x, np.ones(k) / k, mode='same')


def noise(sec, amp=0.25, smooth=1):
    x = rng.uniform(-1, 1, int(SR * sec))
    if smooth > 1: x = lowpass(x, smooth) * np.sqrt(smooth)
    return x * amp


def silence(sec):
    return np.zeros(int(SR * sec))


def beep():
    tt = t(0.35); return np.concatenate([np.sin(2 * np.pi * 1000 * tt) * 0.35 * env(len(tt), 0.005, 0.02), silence(0.3)])


def click(n=1):
    out = []
    for _ in range(n):
        c = np.zeros(int(SR * 0.4)); c[:120] = rng.uniform(-1, 1, 120) * np.linspace(0.9, 0, 120); out.append(c)
    return np.concatenate(out)


def musicbox(sec=4.0, amp=0.25, slow=1.0):
    notes = [1046, 1318, 1568, 1318, 1046, 1174, 1318, 988]
    out = silence(sec)
    step = 0.45 * slow
    for k, f in enumerate(notes * 3):
        s = int(k * step * SR)
        if s >= len(out): break
        tt = t(min(1.6, sec - k * step))
        tone = (np.sin(2 * np.pi * f * 0.985 * tt) + 0.3 * np.sin(2 * np.pi * f * 2.01 * tt)) * np.exp(-tt * 3) * amp
        out[s:s + len(tone)] += tone[:len(out) - s]
    return out


def breathing(sec=3.0, amp=0.25):
    tt = t(sec); sw = np.sin(np.pi * tt / sec) ** 2
    return lowpass(rng.uniform(-1, 1, len(tt)), 18) * 4 * sw * amp


def heartbeat(n=3):
    out = []
    for _ in range(n):
        for gap in (0.22, 0.6):
            tt = t(0.18); out.append(np.sin(2 * np.pi * 55 * tt) * np.exp(-tt * 22) * 0.8); out.append(silence(gap))
    return np.concatenate(out)


def jingle():
    out = []
    for f in [523, 659, 784, 1046, 784, 1046]:
        tt = t(0.22); out.append(np.sign(np.sin(2 * np.pi * f * tt)) * 0.12 * env(len(tt), 0.005, 0.08))
    return np.concatenate(out + [silence(0.3)])


def applause(sec=2.5):
    x = np.zeros(int(SR * sec))
    for _ in range(int(sec * 300)):
        p = rng.integers(0, len(x) - 200); x[p:p + 80] += rng.uniform(-1, 1, 80) * np.linspace(0.3, 0, 80)
    return x * env(len(x), 0.4, 0.8)


def clank(sec=2.0):
    tt = t(sec); x = sum(np.sin(2 * np.pi * f * tt) * np.exp(-tt * d) for f, d in [(310, 3), (587, 4), (1129, 6), (1730, 8)]) * 0.15
    return x + noise(sec, 0.05, 30) * env(len(tt), 0.3, 0.5)


def snap():
    tt = t(0.4); return np.sin(2 * np.pi * 70 * tt) * np.exp(-tt * 18) * 0.8 + np.concatenate([click(1)[:len(tt)]])


def taps(n=3):
    out = []
    for _ in range(n):
        tt = t(0.08); out.append(np.sin(2 * np.pi * 900 * tt) * np.exp(-tt * 60) * 0.4); out.append(silence(0.42))
    return np.concatenate(out)


def servo():
    tt = t(1.2); return np.sin(2 * np.pi * (300 + 200 * tt) * tt) * 0.08 * env(len(tt), 0.05, 0.1)


CUES = [
    (r'beep', lambda m: beep()),
    (r'static', lambda m: noise(1.2, 0.22)),
    (r'music box|tinkling music|music', lambda m: musicbox(4.0, 0.22 if 'distant' not in m else 0.08, 1.4 if 'slow' in m else 1.0)),
    (r'mechanical|servo', lambda m: servo()),
    (r'click', lambda m: click(max(1, m.count('click')))),
    (r'breath', lambda m: breathing(4.0 if 'four' in m else 3.0, 0.3 if 'enormous' in m else 0.2)),
    (r'laugh|giggl', lambda m: giggle('many' in m)),
    (r'jingle', lambda m: jingle()),
    (r'applause', lambda m: applause()),
    (r'heartbeat', lambda m: heartbeat()),
    (r'snap|jaws', lambda m: snap()),
    (r'clank|conveyor', lambda m: clank()),
    (r'tap|footstep', lambda m: taps()),
    (r'rustl|whispering', lambda m: noise(1.2, 0.06, 6)),
    (r'skip', lambda m: np.concatenate([click(2), silence(0.3)])),
    (r'long pause', lambda m: silence(2.4)),
    (r'pause|silence|darkness', lambda m: silence(1.4)),
    (r'ends', lambda m: click(1)),
]


def giggle(many):
    who = 'CHILDREN' if many else 'CHILD'
    return tts('Hee hee hee! Ha ha ha!', who) * 0.7


def cue(text):
    m = text.lower()
    parts = [f(m) for pat, f in CUES if re.search(pat, m)]
    return np.concatenate(parts) if parts else silence(0.8)


# ---------------------------------------------------------------- parsing
LABEL = re.compile(r"^([A-Z][A-Z .'_]+?)(\s*\([^)]*\))?:\s*")


def parse(item):
    if item['kind'] == 'line':
        return [('say', item['who'], item['text'])]
    segs, cur = [], None
    for k, v in DEFAULT_SPEAKER.items():
        if k in item['title']: cur = v
    for line in item['text'].split('\n'):
        line = line.strip()
        if not line: continue
        toks = [x for x in re.split(r'(\[[^\]]*\])', line) if x.strip()]
        i = 0
        while i < len(toks):
            tok = toks[i].strip()
            if tok.startswith('['):
                inner = tok[1:-1].strip()
                nxt = toks[i + 1].strip() if i + 1 < len(toks) else ''
                low = inner.lower()
                if inner.endswith(':') or nxt.startswith(':') or ' voice' in low:
                    if 'child' in low: cur = 'CHILD'
                    elif 'unit' in low: cur = 'UNIT'
                    if nxt.startswith(':'): toks[i + 1] = nxt[1:]
                else:
                    segs.append(('sfx', None, tok))
            else:
                m = LABEL.match(tok)
                if m:
                    cur = m.group(1).strip()
                    tok = tok[m.end():]
                if tok.strip():
                    segs.append(('say', cur or 'RILEY', tok.strip()))
            i += 1
    return segs


def render(item):
    parts, timing, pos = [], [], 0.0
    for kind, who, text in parse(item):
        if kind == 'say':
            a = tts(text, who)
            gap = silence(0.35)
            display = who.replace('_', ' ').title() if who else ''
        else:
            a = cue(text)
            gap = silence(0.25)
            display = ''
        timing.append({'t0': round(pos, 2), 't1': round(pos + len(a) / SR, 2), 'who': display, 'text': text})
        parts += [a, gap]
        pos += (len(a) + len(gap)) / SR
    audio = np.concatenate([silence(0.25)] + parts)
    for s in timing: s['t0'] = round(s['t0'] + 0.25, 2); s['t1'] = round(s['t1'] + 0.25, 2)
    return audio, timing


def encode(a, kbps):
    with tempfile.TemporaryDirectory() as d:
        i, o = os.path.join(d, 'i.wav'), os.path.join(d, 'o.ogg')
        write_wav(i, a * 0.95)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', i, '-c:a', 'libopus', '-b:a', f'{kbps}k', '-ac', '1', '-application', 'voip' if kbps < 20 else 'audio', o], check=True)
        return open(o, 'rb').read()


items = json.load(open(script_path))
out, total = {}, 0
for it in items:
    audio, timing = render(it)
    data = encode(audio, 20)
    total += len(data)
    out[it['id']] = {'dur': round(len(audio) / SR, 2), 'segs': timing, 'ogg': base64.b64encode(data).decode()}
    print(f"{it['id'][:60]:62s} {len(audio) / SR:6.1f}s {len(data) // 1024:4d} KB", flush=True)

with open(out_path, 'w') as f:
    f.write('// GENERATED by tools/voice/generate.py — do not edit. Voices: Piper TTS, LibriTTS-R voice (CC BY 4.0).\n')
    f.write('export default ' + json.dumps(out, separators=(',', ':')) + ';\n')
print(f'total {total / 1024 / 1024:.2f} MB audio in {len(out)} clips')
