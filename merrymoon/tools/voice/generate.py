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
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import voicelib
from voicelib import *
from piper import PiperVoice, SynthesisConfig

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

voice = PiperVoice.load(model_path)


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


def giggle(many):
    who = 'CHILDREN' if many else 'CHILD'
    return tts('Hee hee hee! Ha ha ha!', who) * 0.7


voicelib.GIGGLE = giggle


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
