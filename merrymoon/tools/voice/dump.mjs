// Dumps every tape (and cutscene line) into tools/voice/script.json for the voice generator.
import { CHAPTERS } from '../../src/chapters/index.js';
import { CUTSCENES } from '../../src/chapters/cutscenes.js';
import { BARKS } from '../../src/chapters/barks.js';
import fs from 'fs';
const items = [];
for (const ch of CHAPTERS) {
  const tapes = [...Object.values(ch.legend || {}), ...(ch.lore || [])].filter((d) => d.type === 'tape');
  for (const t of tapes) items.push({ id: `tape:${ch.id}:${t.title}`, kind: 'tape', title: t.title, text: t.text, cast: t.cast || null });
}
for (const ch of CHAPTERS) for (const [i, t] of (ch.pa || []).entries()) if (!t.startsWith('[')) items.push({ id: `pa:${ch.id}:${i}`, kind: 'line', who: 'PA', text: t });
for (const cs of CUTSCENES) for (const [i, l] of (cs.lines || []).entries()) items.push({ id: `cs:${cs.id}:${i}`, kind: 'line', who: l.who, text: l.text });
for (const [k, list] of Object.entries(BARKS)) list.forEach((b, i) => items.push({ id: `bark:${k}:${i}`, kind: 'line', who: b.who, text: b.text }));
fs.writeFileSync(process.argv[2], JSON.stringify(items, null, 1));
console.log(items.length, 'items');
