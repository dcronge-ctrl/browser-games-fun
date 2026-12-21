// node tools/voice/cscheck.mjs <voice.js> — lists voiced cutscene lines that would overrun the next line
import { CUTSCENES } from '../../src/chapters/cutscenes.js';
const V = (await import(new URL(process.argv[2], `file://${process.cwd()}/`))).default;
let bad = 0;
for (const c of CUTSCENES) {
  c.lines.forEach((l, i) => {
    const v = V[`cs:${c.id}:${i}`]; if (!v) return;
    const next = i + 1 < c.lines.length ? c.lines[i + 1].t : c.dur;
    const room = next - l.t;
    const flag = v.dur > room + 0.05 ? '  <-- OVERRUN' : '';
    if (flag) bad++;
    console.log(`${c.id}:${i} t=${l.t} dur=${v.dur} room=${room.toFixed(2)}${flag}`);
  });
}
console.log(bad, 'overruns');
