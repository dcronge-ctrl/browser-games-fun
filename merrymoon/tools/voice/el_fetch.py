#!/usr/bin/env python3
"""Downloads ElevenLabs takes listed in saved creative_get_flow_run_status results.

usage: el_fetch.py sessions.txt clips_dir status.json [status.json ...]
sessions.txt maps run ids to generation session ids ("r005 AFQWLtnyaCdBxcPj9VTj" per line).
Writes <run id>.mp3 and <run id>.json (word timestamps) into clips_dir.
"""
import json, os, re, subprocess, sys

sess_path, clips = sys.argv[1:3]
os.makedirs(clips, exist_ok=True)
rid_of = {}
for line in open(sess_path):
    p = line.split()
    if len(p) == 2: rid_of[p[1]] = p[0]

found = 0
for f in sys.argv[3:]:
    txt = open(f).read()
    try:
        d = json.loads(txt)
    except ValueError:
        d = json.loads(json.loads(txt)[0]['text']) if txt.startswith('[') else None
    if not isinstance(d, dict): continue
    for m in d.get('media', []):
        url = m.get('master_url') or m.get('url')
        s = re.search(r'content_generation/([^/]+)/', url)
        rid = rid_of.get(s.group(1)) if s else None
        if not rid: continue
        mp3 = os.path.join(clips, rid + '.mp3')
        if not os.path.exists(mp3):
            subprocess.run(['curl', '-sfL', '--retry', '3', '-o', mp3, url], check=True)
        json.dump(m.get('words', []), open(os.path.join(clips, rid + '.json'), 'w'))
        found += 1
have = sorted(x[:-4] for x in os.listdir(clips) if x.endswith('.mp3'))
print(f'{found} takes in these results; {len(have)} clips on disk')
print('missing:', sorted(set(rid_of.values()) - set(have)))
