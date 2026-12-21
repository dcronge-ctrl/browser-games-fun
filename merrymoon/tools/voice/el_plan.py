#!/usr/bin/env python3
"""Builds tools/voice/el_plan.json: the ElevenLabs generation list.

One request per run of consecutive lines by the same speaker inside a tape / cutscene / bark, so a
monologue is performed in one go; identical lines are generated once and reused. The PA tannoy and
the ranger radio tape keep their earlier (offline) audio.
usage: el_plan.py script.json out.json
"""
import json, re, sys
sys.path.insert(0, __import__('os').path.dirname(__file__))
from voicelib import parse

# character -> (ElevenLabs premade voice, audio tag prefix)
VOICES = {
    'RILEY': ('SAz9YHcvj6GT2YYXdXww', ''),          # River - relaxed, neutral
    'GUS': ('iP95p4xoKVk53GoZ742B', ''),            # Chris - down-to-earth
    'MARLOWE': ('pFZP5JQG7iQjIQuC4Bku', ''),        # Lily - velvety British
    'THEO': ('cgSgspJ2msm6clMCkdW9', '[childlike] '),  # Jessica, pitched up
    'CHILD': ('FGY2WhTYpPnrIDTdsKH5', ''),  # Laura, pitched up
    'SECOND CHILD': ('EXAVITQu4vr4xnSDxMaL', ''),  # Sarah, pitched up
    'CHILDREN': ('cgSgspJ2msm6clMCkdW9', '[singing] '),
    'SUNNY': ('bIHbv24MWmeRgasZH58o', ''),          # Will - relaxed optimist, through the voice box
    'SUNNY_TORN': ('N2lVS1w4EtoT3dr4eOWO', ''),     # Callum - husky, unsettling
    'HOOTSWORTH': ('JBFqnCBsd6RMkjVDRZzb', ''),     # George - British storyteller
    'CHOMPSY': ('SOYHLrjzK2X1ezoPC6cr', ''),        # Harry - fierce
    'UNIT': ('SOYHLrjzK2X1ezoPC6cr', ''),
    'LULLA': ('Xb7hH8MSUJpSbSDYk0k2', '[whispers] '),  # Alice
    'DOLL': ('FGY2WhTYpPnrIDTdsKH5', ''),           # Laura, pitched up hard
    'INSPECTOR': ('cjVigY5qzO86Huf0OWal', ''),      # Eric
    'SUPERVISOR': ('CwhRBWXzGAHq8TQ4Fs17', ''),     # Roger
    'NURSE': ('XrExE9yKIg1WjnnlVkGX', ''),          # Matilda
    'OKAFOR': ('onwK4e9ZLuTAKqWW03F9', ''),         # Daniel
    'STAGE MANAGER': ('TX3LPaxmHKxFdv7VOQHJ', ''),  # Liam
    'ENGINEER': ('pNInz6obpgDQGcFmaJgB', ''),       # Adam
    'ANNOUNCER': ('nPczCjzI2devNBz1zQrb', ''),      # Brian
    'CAROL': ('hpp4J3VqNfWAUOO0d1Us', ''),          # Bella
}
KEEP = {'PA', 'RANGER', 'BASE'}
SAME = {'UNIT': 'CHOMPSY'}
GIGGLE = ('CHILD', '[giggles] Hee hee hee! [laughs] Ha ha ha!')


def norm(t):
    return re.sub(r'[^a-z ]', '', t.lower()).strip()


if __name__ == '__main__':
    items = json.load(open(sys.argv[1]))
    runs, seen = [], {}
    for it in items:
        segs = parse(it)
        if any(k == 'say' and w in KEEP for k, w, _ in segs):
            continue
        prev = None
        for k, w, t in segs:
            if k != 'say':
                prev = None; continue
            if prev and prev['who'] == w:
                prev['lines'].append(t); continue
            prev = {'who': w, 'lines': [t]}
            runs.append(prev)
    out = []
    for r in runs:
        key = (SAME.get(r['who'], r['who']), tuple(norm(x) for x in r['lines']))
        if key in seen: continue
        voice, tag = VOICES[r['who']]
        rid = f'r{len(out):03d}'
        seen[key] = rid
        out.append({'id': rid, 'who': r['who'], 'voice': voice, 'lines': r['lines'], 'prompt': tag + '\n'.join(r['lines'])})
    out.append({'id': 'giggle', 'who': GIGGLE[0], 'voice': VOICES['CHILD'][0], 'lines': [GIGGLE[1]], 'prompt': GIGGLE[1]})
    json.dump(out, open(sys.argv[2], 'w'), indent=1, ensure_ascii=False)
    print(len(out), 'requests', sum(len(o['prompt']) for o in out), 'chars')
