"""Shared pieces of the voice tools: wav/ffmpeg helpers, synthesised sound cues, script parsing, Opus encoding."""
import os, re, subprocess, tempfile, wave
import numpy as np

SR = 22050
rng = np.random.default_rng(7)
DEFAULT_SPEAKER = {'Answering Machine': 'CAROL'}

# set by the generator: GIGGLE(many) -> float array of children laughing
GIGGLE = None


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
    (r'laugh|giggl', lambda m: GIGGLE('many' in m)),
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


def encode(a, kbps):
    with tempfile.TemporaryDirectory() as d:
        i, o = os.path.join(d, 'i.wav'), os.path.join(d, 'o.ogg')
        write_wav(i, a * 0.95)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', i, '-c:a', 'libopus', '-b:a', f'{kbps}k', '-ac', '1', '-application', 'voip' if kbps < 20 else 'audio', o], check=True)
        return open(o, 'rb').read()


