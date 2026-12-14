// v1.5: Lost Toys. Five forgotten toys are tucked into quiet corners of every chapter.
// They are a meta-collection: once found they stay found, even after a New Game.
import * as THREE from 'three';
import { mulberry32 } from './util.js';

const T = 2.5;
const DIRS = [[0, -1], [1, 0], [0, 1], [-1, 0]];

// [name, kind, main colour, tag]
export const TOYS = {
  1: [
    ['Mr. Buttons', 'bear', '#8a5a3a', 'Sewn-in tag: "If found, return to Peter Sato, Room 4."'],
    ['Lemon Drop', 'duck', '#f2c94c', 'A Lost & Found sticker on its tail, dated 1998.'],
    ['Rocket Rex', 'rocket', '#d64541', 'Scratched into one fin: THEO.'],
    ['Biscuit', 'bunny', '#e8d8b8', 'One ear sewn back on with fishing line.'],
    ['Gizmo', 'robot', '#9aa4ad', 'Battery cover taped shut. Something rattles inside.'],
  ],
  2: [
    ['Prototype Zero', 'bear', '#e8892c', 'QC stamp on its foot: REJECTED. SMILE TOO WIDE.'],
    ['Clank', 'robot', '#3aa39a', 'A factory test unit. It is still warm.'],
    ['Quackers Mk II', 'duck', '#6dbb5a', 'Painted the wrong colour. Somebody kept it anyway.'],
    ['Hop-Along', 'bunny', '#9a9a9a', 'The label says "Filled with love". It does not feel like stuffing.'],
    ['Block Party', 'blocks', '#e05a5a', 'The letters spell M-E-R-R-Y. One block is missing.'],
  ],
  3: [
    ['Sleepy Sam', 'bear', '#5a7fc0', 'Pyjama button eyes. Name tag: MAISIE R.'],
    ['Nightlight Nell', 'bunny', '#b49ad8', 'It still smells faintly of lavender.'],
    ['Moonbeam', 'rocket', '#e8ecf4', 'Glow-in-the-dark paint, still glowing after all these years.'],
    ['Pip', 'duck', '#f29ac0', 'A bath toy, nowhere near a bath.'],
    ['Dream Blocks', 'blocks', '#8ab4e8', 'They spell N-I-G-H-T. Someone has added S-T-A-Y.'],
  ],
  4: [
    ['Display Duck', 'duck', '#d4af37', 'Price tag: NOT FOR SALE. NEVER FOR SALE.'],
    ['Tin Soldier Bob', 'robot', '#c0392b', 'The wind-up key turns on its own.'],
    ['Velvet', 'bunny', '#8e2a4a', 'A Seasonal Revue programme is pinned to its paw.'],
    ['Polar Pete', 'bear', '#f2f2ee', 'From the Winter Revue. Cold to the touch.'],
    ['Shooting Star', 'rocket', '#f0c040', 'A Spring diorama prop, slightly scorched.'],
  ],
  5: [
    ['Gold Star Bear', 'bear', '#c89a5a', 'A report card is pinned to it: A+ IN SHARING.'],
    ['Counting Blocks', 'blocks', '#6ab06a', '1, 2, 3, 4, 5... block 6 has been chewed.'],
    ['Professor Ducky', 'duck', '#8a6a4a', 'Tiny glasses. An even tinier mortarboard.'],
    ['Robo-Tutor', 'robot', '#4a9a5a', 'Says GOOD JOB when you shake it. Says other things when you don\'t.'],
    ['Library Bunny', 'bunny', '#efe6d2', 'Overdue since 2003.'],
  ],
  6: [
    ['Soot', 'bear', '#4a4a4a', 'Smells of coal. The name tag has burned away.'],
    ['Steam Duck', 'duck', '#e0752c', 'Found floating in the overflow tank.'],
    ['Valve-Bot', 'robot', '#b87333', 'Built from spare pipe fittings by someone on the night shift.'],
    ['Lucky Rocket', 'rocket', '#3a6ac0', 'Tag: "For Gus. From the kids at the Grand Sleepover."'],
    ['Dusty Blocks', 'blocks', '#b0a080', 'They spell H-E-L-P. Probably a coincidence.'],
  ],
  7: [
    ['Prize Bear', 'bear', '#f08cb4', 'Won at Ring Toss. Nobody remembers winning it.'],
    ['Balloon Bunny', 'bunny', '#f5d040', 'A Sunny balloon string is still tied round its wrist.'],
    ['Coaster Rocket', 'rocket', '#e04040', 'Sticker: "You must be THIS brave to ride."'],
    ['Lucky Seven', 'duck', '#f7e04a', 'Hook-a-Duck number 7. Every duck on the stall was number 7.'],
    ['Riley\'s Robot', 'robot', '#4a7ad0', 'Tag: "Riley. Waiting by the carousel."'],
  ],
  8: [
    ['One-Shoe Bear', 'bear', '#e8c040', 'It wears one tiny yellow shoe.'],
    ['Heartbeat', 'bunny', '#c83030', 'The stitched heart on its chest thumps when you hold it.'],
    ['The Last Duck', 'duck', '#f4f0e6', 'The very last toy to come off Line 1.'],
    ['Core Bot', 'robot', '#d4af37', 'The Kindness Core slot in its chest is empty.'],
    ['Goodnight Blocks', 'blocks', '#d88a5a', 'They spell G-O-H-O-M-E.'],
  ],
};
export const TOY_TOTAL = Object.values(TOYS).reduce((n, a) => n + a.length, 0);
export const toyId = (ch, i) => `${ch}-${i}`;
export const toyCount = (save, ch) => (TOYS[ch] || []).filter((_, i) => save.toys && save.toys[toyId(ch, i)]).length;
export const toyCountAll = (save) => Object.keys(save.toys || {}).length;

// Picks five quiet, reachable, spread-out floor tiles (corners and dead ends preferred)
// and adds them to the level's entity list. Runs after the dresser, so furniture is known.
export function placeToys(L) {
  const list = TOYS[L.ch.id];
  if (!list || L.ch.cutscene || !L.spawn) return;
  const W = L.w, H = L.h, key = (x, z) => z * W + x;
  const r = mulberry32(L.ch.id * 7919 + 5);
  // walking distance from the spawn (doors count as passable: every locked door opens eventually)
  const dist = new Int32Array(W * H).fill(-1);
  const q = [key(L.spawn.x, L.spawn.z)]; dist[q[0]] = 0;
  for (let h = 0; h < q.length; h++) {
    const c = q[h], cx = c % W, cz = (c - cx) / W;
    for (const [dx, dz] of DIRS) {
      const nx = cx + dx, nz = cz + dz, k = key(nx, nz);
      if (L.isWall(nx, nz) || dist[k] >= 0 || L.blocked.has(k)) continue;
      dist[k] = dist[c] + 1; q.push(k);
    }
  }
  // keep clear of scripted things, exits and mascot spawns
  const avoid = new Uint8Array(W * H);
  const mark = (x, z, rad) => { for (let dz = -rad; dz <= rad; dz++) for (let dx = -rad; dx <= rad; dx++) { const ax = x + dx, az = z + dz; if (ax >= 0 && az >= 0 && ax < W && az < H) avoid[key(ax, az)] = 1; } };
  for (const e of L.entities) mark(e.x, e.z, e.def.type === 'exit' || e.def.type === 'enemy' ? 2 : 1);
  for (const d of L.doors) mark(d.x, d.z, 1);
  const cands = [];
  for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) {
    const k = key(x, z);
    if (dist[k] < 8 || avoid[k] || L.doorAt.has(k) || L.blocked.has(k) || L.staticBoxes.has(k) || L.occupied.has(k)) continue;
    const walls = DIRS.map(([dx, dz]) => L.isWall(x + dx, z + dz) && !L.doorAt.has(key(x + dx, z + dz)));
    const nWalls = walls.filter(Boolean).length;
    cands.push({ x, z, walls, score: nWalls >= 3 ? 3 : nWalls === 2 ? 2 : nWalls === 1 ? 0.6 : 0, d: dist[k] });
  }
  if (!cands.length) return;
  const chosen = [];
  for (let i = 0; i < list.length && cands.length; i++) {
    let best = null, bestS = -1e9;
    for (const c of cands) {
      let md = 30;
      for (const o of chosen) md = Math.min(md, Math.hypot(c.x - o.x, c.z - o.z));
      const s = (chosen.length ? Math.min(md, 18) : c.d * 0.3) + c.score * 2.2 + r() * 3;
      if (s > bestS) { bestS = s; best = c; }
    }
    chosen.push(best);
    cands.splice(cands.indexOf(best), 1);
  }
  chosen.forEach((c, i) => {
    const [name, kind, color, tag] = list[i];
    // tuck it into the corner / against the wall
    let ox = 0, oz = 0;
    c.walls.forEach((w, d) => { if (w) { ox += DIRS[d][0] * 0.72; oz += DIRS[d][1] * 0.72; } });
    L.entities.push({ x: c.x, z: c.z, def: { type: 'toy', id: `toy_${toyId(L.ch.id, i)}`, toyId: toyId(L.ch.id, i), idx: i, name, kind, color, tag, offset: [ox, oz], table: false, yaw: r() * 6.28 } });
  });
}

// ---------------------------------------------------------------- toy models (~25-35 cm)
const matCache = new Map();
function mat(color, rough = 0.85, metal = 0) {
  const k = color + rough + metal;
  if (!matCache.has(k)) matCache.set(k, new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal }));
  return matCache.get(k);
}
const DARK = '#1a1410';

function add(g, geo, m, x, y, z, sx = 1, sy = 1, sz = 1) {
  const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); o.castShadow = true; g.add(o); return o;
}
const sph = (r) => new THREE.SphereGeometry(r, 14, 10);

export function buildToy(kind, color) {
  const g = new THREE.Group();
  const m = mat(color), light = mat(new THREE.Color(color).lerp(new THREE.Color('#fff'), 0.45).getStyle()), eye = mat(DARK, 0.3);
  const face = (y, z, r = 0.012, gap = 0.028) => { add(g, sph(r), eye, -gap, y, z); add(g, sph(r), eye, gap, y, z); };
  switch (kind) {
    case 'bear': {
      add(g, sph(0.085), m, 0, 0.085, 0, 1, 1.05, 0.9);
      add(g, sph(0.065), m, 0, 0.215, 0.01);
      add(g, sph(0.024), m, -0.05, 0.27, 0); add(g, sph(0.024), m, 0.05, 0.27, 0);
      add(g, sph(0.026), light, 0, 0.2, 0.06, 1, 0.8, 0.8);
      add(g, sph(0.008), eye, 0, 0.206, 0.083);
      face(0.232, 0.055);
      for (const s of [-1, 1]) { add(g, sph(0.03), m, s * 0.085, 0.11, 0.02, 0.8, 1.3, 0.8); add(g, sph(0.034), m, s * 0.045, 0.03, 0.06, 0.9, 0.8, 1.2); }
      add(g, sph(0.05), light, 0, 0.08, 0.055, 1, 1.1, 0.5);
      break;
    }
    case 'bunny': {
      add(g, sph(0.08), m, 0, 0.08, 0, 1, 1.1, 0.9);
      add(g, sph(0.06), m, 0, 0.205, 0.01);
      for (const s of [-1, 1]) {
        const ear = add(g, sph(0.022), m, s * 0.026, 0.3, -0.005, 1, 3.4, 0.7); ear.rotation.z = -s * 0.18;
        add(g, sph(0.03), m, s * 0.045, 0.025, 0.06, 0.9, 0.75, 1.3);
      }
      add(g, sph(0.02), light, 0, 0.19, 0.055, 1.3, 0.8, 0.8);
      add(g, sph(0.007), mat('#e07090'), 0, 0.198, 0.068);
      face(0.222, 0.05);
      add(g, sph(0.03), light, 0, 0.07, -0.075);
      break;
    }
    case 'duck': {
      add(g, sph(0.09), m, 0, 0.075, 0, 1.15, 0.85, 1);
      add(g, sph(0.058), m, 0, 0.17, 0.04);
      add(g, sph(0.03), mat('#f08a1c', 0.5), 0, 0.16, 0.1, 1.1, 0.45, 1.2);
      face(0.19, 0.088, 0.01, 0.03);
      add(g, sph(0.04), m, 0, 0.1, -0.09, 0.7, 0.6, 1).rotation.x = 0.6;
      for (const s of [-1, 1]) add(g, sph(0.045), m, s * 0.085, 0.085, -0.01, 0.35, 0.7, 1.1);
      break;
    }
    case 'robot': {
      const metalM = mat(color, 0.35, 0.6), dark = mat('#2a2a30', 0.5, 0.4);
      add(g, new THREE.BoxGeometry(0.12, 0.12, 0.08), metalM, 0, 0.12, 0);
      add(g, new THREE.BoxGeometry(0.09, 0.08, 0.075), metalM, 0, 0.225, 0);
      add(g, new THREE.CylinderGeometry(0.004, 0.004, 0.05, 6), dark, 0, 0.29, 0);
      add(g, sph(0.012), mat('#ff4040', 0.3), 0, 0.318, 0);
      for (const s of [-1, 1]) {
        add(g, new THREE.BoxGeometry(0.035, 0.06, 0.05), dark, s * 0.032, 0.03, 0);
        add(g, new THREE.BoxGeometry(0.025, 0.08, 0.03), metalM, s * 0.078, 0.12, 0);
        add(g, new THREE.CylinderGeometry(0.014, 0.014, 0.01, 10), mat('#80e0ff', 0.2), s * 0.022, 0.23, 0.04).rotation.x = Math.PI / 2;
      }
      add(g, new THREE.BoxGeometry(0.06, 0.04, 0.01), dark, 0, 0.13, 0.042);
      break;
    }
    case 'rocket': {
      const pts = [[0, 0], [0.045, 0.01], [0.055, 0.08], [0.05, 0.17], [0.032, 0.24], [0, 0.29]].map(([x, y]) => new THREE.Vector2(x, y + 0.03));
      add(g, new THREE.LatheGeometry(pts, 14), m, 0, 0, 0);
      add(g, new THREE.CylinderGeometry(0.02, 0.02, 0.008, 12), mat('#9ad0ff', 0.2), 0, 0.2, 0.052).rotation.x = Math.PI / 2;
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2, fin = add(g, new THREE.BoxGeometry(0.006, 0.07, 0.05), light, Math.sin(a) * 0.055, 0.06, Math.cos(a) * 0.055);
        fin.rotation.y = a;
      }
      add(g, new THREE.CylinderGeometry(0.03, 0.04, 0.03, 12), mat('#444', 0.5, 0.5), 0, 0.03, 0);
      break;
    }
    case 'blocks': {
      const cols = [color, '#f2c94c', '#5a9ad8', '#6dbb5a', '#e08a3a'];
      const sz = 0.075;
      const spots = [[-0.045, 0, 0], [0.045, 0, 0.01], [0, 0, -0.07], [0, 1, -0.02], [0.03, 2, -0.01]];
      spots.forEach(([x, lvl, z], i) => {
        const b = add(g, new THREE.BoxGeometry(sz, sz, sz), mat(cols[i % cols.length], 0.7), x, sz / 2 + lvl * sz, z);
        b.rotation.y = (i * 0.7) % 1.2 - 0.4;
      });
      break;
    }
  }
  g.scale.setScalar(1.7);
  return g;
}
