// Validates chapter maps: row widths, door orientation, connectivity, waypoints, unknown chars.
import { CHAPTERS } from '../src/chapters/index.js';
let bad = 0;
for (const ch of CHAPTERS) {
  const m = ch.map, L = ch.legend || {};
  const H = m.length, W = Math.max(...m.map(r => r.length));
  const err = (s) => { bad++; console.log(`ch${ch.id}: ${s}`); };
  m.forEach((r, z) => { if (r.length !== W) err(`row ${z} width ${r.length} != ${W}`); });
  const c = (x, z) => (m[z] && m[z][x]) || '#';
  const wall = (x, z) => (c(x, z) === '#' || c(x, z) === '%') && !L[c(x, z)];
  for (let x = 0; x < W; x++) { if (!wall(x, 0) || !wall(x, H - 1)) err(`border open at x=${x}`); }
  for (let z = 0; z < H; z++) { if (!wall(0, z) || !wall(W - 1, z)) err(`border open at z=${z}`); }
  const builtin = new Set(['#', '%', '.', 'P', 'D', 'L', 'H', 'B', 'x']);
  let spawn = null; const ents = [];
  const isDoor = (ch2) => ch2 === 'D' || (L[ch2] && L[ch2].type === 'door');
  for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) {
    const k = c(x, z);
    if (k === 'P') spawn = [x, z];
    if (!builtin.has(k) && !L[k] && !(k >= 'a' && k <= 'z')) err(`unknown char '${k}' at ${x},${z}`);
    if (isDoor(k)) {
      const ax = wall(x - 1, z) && wall(x + 1, z), az = wall(x, z - 1) && wall(x, z + 1);
      if (!ax && !az) err(`door at ${x},${z} not between walls`);
      if (ax && (wall(x, z - 1) || wall(x, z + 1))) err(`door at ${x},${z} blocked front/back`);
      if (az && (wall(x - 1, z) || wall(x + 1, z))) err(`door at ${x},${z} blocked sides`);
    }
    if (L[k] && L[k].type !== 'door' && L[k].type !== 'lamp') ents.push([x, z, k]);
    if (L[k] && L[k].type === 'enemy' && L[k].patrol) for (const p of L[k].patrol) if (!m.some(r => r.includes(p))) err(`waypoint ${p} missing`);
  }
  if (!spawn) err('no spawn');
  // flood fill ignoring locks
  const seen = new Set(); const q = [spawn];
  while (q.length) { const [x, z] = q.pop(); const key = x + ',' + z; if (seen.has(key) || wall(x, z)) continue; seen.add(key); q.push([x + 1, z], [x - 1, z], [x, z + 1], [x, z - 1]); }
  for (const [x, z, k] of ents) if (!seen.has(x + ',' + z)) err(`entity '${k}' at ${x},${z} unreachable`);
  let floor = 0; for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) if (!wall(x, z)) floor++;
  const tapes = Object.values(L).filter(d => d.type === 'tape').length;
  console.log(`ch${ch.id} "${ch.title}": ${W}x${H}, floor tiles ${floor} (${(floor * 6.25).toFixed(0)} m²), reachable ${seen.size}, tapes ${tapes}, objectives ${ch.objectives.length}`);
}
process.exit(bad ? 1 : 0);
