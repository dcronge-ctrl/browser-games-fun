#!/usr/bin/env python3
"""Assembles src/generated/voice.js from ElevenLabs takes.

Each take in clips_dir is <run id>.mp3 plus <run id>.json (the word timestamps ElevenLabs returns),
for the runs listed in el_plan.json (see el_plan.py). A run of consecutive lines by one speaker is
kept as one continuous performance; subtitle timings come from the word timestamps. Bracketed sound
cues are still synthesised (voicelib). Items voiced by the PA / ranger radio, and any item whose
take is missing, keep their entry from the previous voice.js.

usage: el_assemble.py script.json el_plan.json clips_dir old_voice.js out_voice.js
"""
import base64, json, os, re, subprocess, sys, tempfile
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import voicelib
from voicelib import SR, parse, cue, silence, trim, ffmpeg_fx, read_wav, encode
from el_plan import KEEP, SAME, norm

script_path, plan_path, clips, old_path, out_path = sys.argv[1:6]

# per-character treatment of the clean ElevenLabs takes: (target median pitch Hz or None, ffmpeg chain)
FX = {
    'THEO': (275, ''),
    'CHILD': (270, ''),
    'SECOND CHILD': (262, ''),
    'CHILDREN': (285, ''),
    'DOLL': (340, 'chorus=0.7:0.9:25|40:0.5|0.4:0.3|0.5:2|1.5'),
    'SUNNY': (None, 'rubberband=pitch=0.9,aecho=0.8:0.5:9|17:0.3|0.2,acrusher=bits=12:mix=0.18:mode=log'),
    'SUNNY_TORN': (None, 'rubberband=pitch=0.8,aecho=0.8:0.6:9|23:0.4|0.3,acrusher=bits=9:mix=0.3:mode=log,tremolo=f=9:d=0.3'),
    'HOOTSWORTH': (None, 'rubberband=pitch=0.95,aecho=0.8:0.5:11:0.3,acrusher=bits=12:mix=0.15:mode=log'),
    'CHOMPSY': (None, 'rubberband=pitch=1.1,aecho=0.8:0.5:7:0.35,acrusher=bits=10:mix=0.25:mode=log'),
    'UNIT': (None, 'rubberband=pitch=1.1,aecho=0.8:0.5:7:0.35,acrusher=bits=10:mix=0.25:mode=log'),
    'LULLA': (None, 'rubberband=pitch=0.95,chorus=0.6:0.9:50|60:0.4|0.32:0.25|0.4:2|1.3,aecho=0.8:0.7:180|340:0.35|0.25'),
    'ANNOUNCER': (None, 'highpass=f=120'),
    'CAROL': (None, 'highpass=f=300,lowpass=f=3400'),
}


def load_mp3(p):
    with tempfile.TemporaryDirectory() as d:
        o = os.path.join(d, 'o.wav')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', p, '-ar', str(SR), '-ac', '1', o], check=True)
        return read_wav(o)


def median_f0(a):
    """Rough median pitch of voiced frames (autocorrelation), for pitching adult takes to a child."""
    fr, hop, f0s = 1024, 512, []
    for i in range(0, len(a) - fr, hop):
        x = a[i:i + fr] * np.hanning(fr)
        if np.sqrt(np.mean(x ** 2)) < 0.02: continue
        r = np.fft.irfft(np.abs(np.fft.rfft(x, 2 * fr)) ** 2)[:fr]
        lo, hi = SR // 500, SR // 80
        k = lo + int(np.argmax(r[lo:hi]))
        if r[k] > 0.35 * r[0]: f0s.append(SR / k)
    return float(np.median(f0s)) if f0s else None


def treat(a, who):
    target, fx = FX.get(who, (None, ''))
    chain = []
    if target:
        f0 = median_f0(a)
        if f0:
            k = min(1.3, max(1.0, target / f0))
            if k > 1.02: chain.append(f'rubberband=pitch={k:.3f}')
            print(f'    {who}: median f0 {f0:.0f} Hz -> x{k:.2f}')
    if fx: chain.append(fx)
    if chain:
        a = ffmpeg_fx(a, ','.join(chain))
    if who == 'CHILDREN':
        # a small group: the lead plus two slightly detuned, slightly late copies
        b = np.pad(ffmpeg_fx(a, 'rubberband=pitch=1.07'), (int(SR * 0.025), 0))[:len(a)]
        c = np.pad(ffmpeg_fx(a, 'rubberband=pitch=0.94'), (int(SR * 0.04), 0))[:len(a)]
        a = a + 0.55 * b + 0.45 * c
    return a


def level(a, rms=0.11, peak=0.95):
    v = np.sqrt(np.mean(a[np.abs(a) > 0.01] ** 2)) if np.any(np.abs(a) > 0.01) else 1
    a = a * (rms / max(v, 1e-6))
    m = np.abs(a).max()
    return a * (peak / m) if m > peak else a


plan = json.load(open(plan_path))
by_key = {}
for r in plan:
    by_key[(SAME.get(r['who'], r['who']), tuple(norm(x) for x in r['lines']))] = r


def take(r):
    p = os.path.join(clips, r['id'] + '.mp3')
    if not os.path.exists(p): return None
    a = load_mp3(p)
    words = json.load(open(os.path.join(clips, r['id'] + '.json')))
    words = [w for w in words if not w['text'].startswith('[')]
    # split the word list into the run's lines by whitespace token counts
    counts = [len(x.split()) for x in r['lines']]
    if sum(counts) != len(words):
        print(f"    {r['id']}: {len(words)} words vs {sum(counts)} tokens, splitting by characters")
        tot = sum(len(x) for x in r['lines']); t_end = words[-1]['end'] if words else len(a) / SR
        acc, spans = 0, []
        for x in r['lines']:
            spans.append((acc / tot * t_end, (acc + len(x)) / tot * t_end)); acc += len(x)
    else:
        spans, i = [], 0
        for n in counts:
            spans.append((words[i]['start'], words[i + n - 1]['end'])); i += n
    # trim leading/trailing silence, keep times in step
    idx = np.nonzero(np.abs(a) > 0.01)[0]
    s0 = max(0, idx[0] - 400) if len(idx) else 0
    s1 = min(len(a), idx[-1] + 2000) if len(idx) else len(a)
    if words:  # stop shortly after the last spoken word: drops trailing breaths / artefacts
        s1 = min(s1, int((words[-1]['end'] + 0.35) * SR))
    a = a[s0:s1]
    off = s0 / SR
    spans = [(max(0, x - off), min(len(a) / SR, y - off + 0.15)) for x, y in spans]
    a = treat(a, r['who'])
    return level(a), spans


cache = {}


def get(r):
    if r['id'] not in cache: cache[r['id']] = take(r)
    return cache[r['id']]


g = next((r for r in plan if r['id'] == 'giggle'), None)


def giggle(many):
    t = get(g) if g else None
    if not t: return silence(1.0)
    a = t[0] * 0.7
    if many:
        b = np.pad(ffmpeg_fx(a, 'rubberband=pitch=1.12'), (int(SR * 0.12), 0))
        c = np.pad(ffmpeg_fx(a, 'rubberband=pitch=0.9'), (int(SR * 0.3), 0))
        n = max(len(a), len(b), len(c))
        a = sum(np.pad(x, (0, n - len(x))) for x in (a, b * 0.6, c * 0.5))
    return a


voicelib.GIGGLE = giggle


def runs_of(segs):
    out, prev = [], None
    for k, w, t in segs:
        if k == 'say' and prev and prev[0] == 'say' and prev[1] == w:
            prev[2].append(t); continue
        prev = [k, w, [t]]
        out.append(prev)
    return out


def render(item):
    parts, timing, pos = [], [], 0.25
    for kind, who, texts in runs_of(parse(item)):
        if kind == 'say':
            r = by_key.get((SAME.get(who, who), tuple(norm(x) for x in texts)))
            t = get(r) if r else None
            if t is None: return None
            a, spans = t
            disp = who.replace('_', ' ').title()
            for (x, y), text in zip(spans, texts):
                timing.append({'t0': round(pos + x, 2), 't1': round(pos + y, 2), 'who': disp, 'text': text})
            gap = silence(0.35)
        else:
            a = cue(texts[0])
            timing.append({'t0': round(pos, 2), 't1': round(pos + len(a) / SR, 2), 'who': '', 'text': texts[0]})
            gap = silence(0.25)
        parts += [a, gap]
        pos += (len(a) + len(gap)) / SR
    return np.concatenate([silence(0.25)] + parts), timing


old_src = open(old_path).read()
old = json.loads(old_src[old_src.index('export default ') + 15:].rstrip().rstrip(';'))
items = json.load(open(script_path))
out, total, kept = {}, 0, []
for it in items:
    segs = parse(it)
    res = None
    if not any(k == 'say' and w in KEEP for k, w, _ in segs):
        res = render(it)
    if res is None:
        out[it['id']] = old[it['id']]; kept.append(it['id'])
        continue
    audio, timing = res
    data = encode(audio, 24)
    total += len(data)
    out[it['id']] = {'dur': round(len(audio) / SR, 2), 'segs': timing, 'ogg': base64.b64encode(data).decode()}
    print(f"{it['id'][:60]:62s} {len(audio) / SR:6.1f}s {len(data) // 1024:4d} KB", flush=True)

with open(out_path, 'w') as f:
    f.write('// GENERATED by tools/voice/el_assemble.py — do not edit. Voices: ElevenLabs (eleven_v4); '
            'PA tannoy and ranger radio: Piper TTS, LibriTTS-R voice (CC BY 4.0).\n')
    f.write('export default ' + json.dumps(out, separators=(',', ':')) + ';\n')
print(f'{total / 1024 / 1024:.2f} MB new audio in {len(out) - len(kept)} clips; kept {len(kept)} earlier clips:', kept)
