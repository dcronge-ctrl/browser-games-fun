// Builds a chapter's 3D world from an ASCII tile map: walls, floors, ceilings, doors, lamps,
// decoration, collision, line of sight and A* pathfinding.
import * as THREE from 'three';
import { buildArchitecture } from './architecture.js';
import { wallTexture, floorTexture, hedgeTexture, labelTexture } from './textures.js';
import { makeProp, makeDecal, mats } from './props.js';
import { mulberry32, pick } from './util.js';
import { dressLevel } from './dresser.js';
import { placeToys } from './collectibles.js';

export const T = 2.5; // tile size in metres
const WALL_CHARS = new Set(['#', '%']);
const DIRS = [[0, -1], [1, 0], [0, 1], [-1, 0]]; // N E S W (z-, x+, z+, x-)

export class Level {
  constructor(game, chapter) {
    this.game = game;
    this.ch = chapter;
    this.theme = chapter.theme;
    this.H = this.theme.wallHeight || 3.4;
    this.group = new THREE.Group();
    this.rows = chapter.map;
    this.h = this.rows.length;
    this.w = Math.max(...this.rows.map((r) => r.length));
    this.grid = new Uint8Array(this.w * this.h); // 0 floor, 1 wall, 2 door
    this.doors = [];
    this.doorAt = new Map();
    this.lamps = [];
    this.waypoints = {};
    this.entities = []; // raw placements for game
    this.staticBoxes = new Map(); // tile key -> [boxes]
    this.occupied = new Set();
    this.blocked = new Set(); // v1.4: tiles filled by furniture (mascots path around them)
    this.wallUsed = new Set(); // tile*4+dir already holding something on that wall
    this.decorObjs = [];
    this.rnd = mulberry32(chapter.id * 977 + 13);
  }

  key(x, z) { return z * this.w + x; }
  char(x, z) { const r = this.rows[z]; return r && x >= 0 && x < r.length ? r[x] : '#'; }
  isWall(x, z) { if (x < 0 || z < 0 || x >= this.w || z >= this.h) return true; return this.grid[this.key(x, z)] === 1; }
  isFloor(x, z) { return !this.isWall(x, z); }
  tileOf(x, z) { return [Math.floor(x / T), Math.floor(z / T)]; }
  center(tx, tz, y = 0) { return new THREE.Vector3(tx * T + T / 2, y, tz * T + T / 2); }

  build() {
    const legend = this.ch.legend || {};
    for (let z = 0; z < this.h; z++) {
      for (let x = 0; x < this.w; x++) {
        const c = this.char(x, z);
        const def = legend[c];
        if (WALL_CHARS.has(c) && !def) this.grid[this.key(x, z)] = 1;
        else if (c === 'D' || (def && def.type === 'door')) this.grid[this.key(x, z)] = 2;
        else this.grid[this.key(x, z)] = 0;
      }
    }
    for (let z = 0; z < this.h; z++) for (let x = 0; x < this.w; x++) {
      const c = this.char(x, z);
      const def = legend[c];
      if (c === 'P') this.spawn = { x, z };
      else if (c === 'D') this.addDoor(x, z, { style: this.theme.doorStyle || 'door' });
      else if (def && def.type === 'door') this.addDoor(x, z, def);
      else if (c === 'L') this.addLamp(x, z, {});
      else if (c === 'H') this.entities.push({ x, z, def: { type: 'locker', prop: this.theme.lockerProp } });
      else if (c === 'B') this.entities.push({ x, z, def: { type: 'battery' } });
      else if (c === 'x') this.entities.push({ x, z, def: { type: 'prop', prop: pick(this.rnd, this.theme.clutter || ['crate', 'boxes', 'barrel']), solid: true } });
      else if (def) {
        if (def.type === 'lamp') this.addLamp(x, z, def);
        else this.entities.push({ x, z, def, char: c });
        if (def.lamp) this.addLamp(x, z, def.lamp === true ? {} : def.lamp);
      } else if (c >= 'a' && c <= 'z' && c !== 'x') this.waypoints[c] = { x, z };
    }
    this.placeLore();
    this.buildGeometry();
    this.decorate();
    dressLevel(this);
    placeToys(this); // v1.5: Lost Toys
    return this;
  }

  // v1.2: scatter the chapter's extra notes/tapes on quiet floor tiles beside walls,
  // spread out across the map and away from the spawn point and scripted objects.
  placeLore() {
    const lore = this.ch.lore || [];
    if (!lore.length) return;
    const r = mulberry32(this.ch.id * 7919 + 101);
    const busy = new Set();
    const mark = (x, z, d) => { for (let dz = -d; dz <= d; dz++) for (let dx = -d; dx <= d; dx++) busy.add(this.key(x + dx, z + dz)); };
    for (const e of this.entities) mark(e.x, e.z, 1);
    for (const w of Object.values(this.waypoints)) mark(w.x, w.z, 0);
    if (this.spawn) mark(this.spawn.x, this.spawn.z, 3);
    const cands = [];
    for (let z = 1; z < this.h - 1; z++) for (let x = 1; x < this.w - 1; x++) {
      const c = this.char(x, z);
      if (c !== ' ' && c !== '.') continue;
      if (this.isWall(x, z) || this.doorAt.has(this.key(x, z)) || busy.has(this.key(x, z))) continue;
      if (this.wallDir(x, z) < 0) continue;
      let n = 0;
      for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) if (!this.isWall(x + dx, z + dz)) n++;
      if (n >= 5) cands.push([x, z]);
    }
    const chosen = [];
    for (const item of lore) {
      let best = null, bestD = -1;
      for (let t = 0; t < 40 && cands.length; t++) {
        const [x, z] = cands[Math.floor(r() * cands.length)];
        let d = 1e9;
        for (const [cx, cz] of chosen) d = Math.min(d, Math.abs(cx - x) + Math.abs(cz - z));
        if (this.spawn) d = Math.min(d, (Math.abs(this.spawn.x - x) + Math.abs(this.spawn.z - z)) * 0.7);
        if (d > bestD) { bestD = d; best = [x, z]; }
      }
      if (!best) break;
      chosen.push(best);
      this.entities.push({ x: best[0], z: best[1], def: { ...item, table: false, lore: true } });
    }
  }

  // ----- geometry -----
  buildGeometry() {
    const H = this.H;
    const th = this.theme;
    const wallMatA = th.hedge
      ? new THREE.MeshStandardMaterial({ map: hedgeTexture(), roughness: 1, bumpMap: hedgeTexture(), bumpScale: 3 })
      : new THREE.MeshStandardMaterial({ map: wallTexture(th.wall || {}), roughness: 0.85, bumpMap: wallTexture(th.wall || {}), bumpScale: 1.5 });
    const wallMatB = th.wall2 ? new THREE.MeshStandardMaterial({ map: wallTexture(th.wall2), roughness: 0.85, bumpMap: wallTexture(th.wall2), bumpScale: 1.5 }) : wallMatA;
    const A = { pos: [], nor: [], uv: [] }, B = { pos: [], nor: [], uv: [] };
    const quad = (buf, p0, p1, p2, p3, n, u0, u1, v0, v1) => {
      buf.pos.push(...p0, ...p1, ...p2, ...p0, ...p2, ...p3);
      for (let i = 0; i < 6; i++) buf.nor.push(...n);
      buf.uv.push(u0, v0, u1, v0, u1, v1, u0, v0, u1, v1, u0, v1);
    };
    this.wallQuad = quad;
    const uScale = th.hedge ? 1 / 2.5 : 1 / T;
    const vMax = th.hedge ? H / 2.5 : 1;
    // vertical face from (x0,z0)->(x1,z1) with normal n, from y0..y1
    const face = (buf, x0, z0, x1, z1, n, y0 = 0, y1 = H) => {
      const len = Math.hypot(x1 - x0, z1 - z0);
      const ustart = (Math.abs(n[0]) > 0 ? z0 : x0) * uScale;
      quad(buf, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], n, ustart, ustart + len * uScale, (y0 / H) * vMax, (y1 / H) * vMax);
    };
    this.face = face;
    for (let z = 0; z < this.h; z++) for (let x = 0; x < this.w; x++) {
      if (!this.isWall(x, z)) continue;
      const buf = this.char(x, z) === '%' ? B : A;
      const x0 = x * T, x1 = x0 + T, z0 = z * T, z1 = z0 + T;
      if (!this.isWall(x, z - 1)) face(buf, x1, z0, x0, z0, [0, 0, -1]);
      if (!this.isWall(x, z + 1)) face(buf, x0, z1, x1, z1, [0, 0, 1]);
      if (!this.isWall(x - 1, z)) face(buf, x0, z0, x0, z1, [-1, 0, 0]);
      if (!this.isWall(x + 1, z)) face(buf, x1, z1, x1, z0, [1, 0, 0]);
      this.addBox(x, z, { minX: x0, maxX: x1, minZ: z0, maxZ: z1 });
    }
    // door frame chunks (part of wall geometry)
    for (const d of this.doors) this.doorFrameGeometry(d, A);
    const mk = (buf, m) => {
      if (!buf.pos.length) return;
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(buf.pos, 3));
      g.setAttribute('normal', new THREE.Float32BufferAttribute(buf.nor, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(buf.uv, 2));
      const mesh = new THREE.Mesh(g, m);
      mesh.receiveShadow = true; mesh.castShadow = true;
      this.group.add(mesh);
    };
    mk(A, wallMatA);
    if (wallMatB !== wallMatA) mk(B, wallMatB);

    // floor & ceiling
    const F = { pos: [], nor: [], uv: [] }, C = { pos: [], nor: [], uv: [] };
    const fs = th.floorScale || 1;
    for (let z = 0; z < this.h; z++) for (let x = 0; x < this.w; x++) {
      if (this.isWall(x, z)) continue;
      const x0 = x * T, x1 = x0 + T, z0 = z * T, z1 = z0 + T;
      quad(F, [x0, 0, z1], [x1, 0, z1], [x1, 0, z0], [x0, 0, z0], [0, 1, 0], x0 / T * fs, x1 / T * fs, -z1 / T * fs, -z0 / T * fs);
      if (th.ceiling !== null) quad(C, [x0, H, z0], [x1, H, z0], [x1, H, z1], [x0, H, z1], [0, -1, 0], x0 / T, x1 / T, z0 / T, z1 / T);
    }
    const fl = th.floor || { kind: 'concrete' };
    const ftex = floorTexture(fl.kind, fl.opts || {});
    const floorMat = new THREE.MeshStandardMaterial({ map: ftex, roughness: fl.rough ?? 0.8, metalness: fl.metal || 0, bumpMap: ftex, bumpScale: 1 });
    const mkf = (buf, m, shadow) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(buf.pos, 3));
      g.setAttribute('normal', new THREE.Float32BufferAttribute(buf.nor, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(buf.uv, 2));
      const mesh = new THREE.Mesh(g, m); mesh.receiveShadow = true; mesh.castShadow = shadow;
      this.group.add(mesh); return mesh;
    };
    mkf(F, floorMat, false);
    if (th.ceiling !== null && C.pos.length) {
      const cl = th.ceiling || { kind: 'concrete', opts: { a: '#3a3835' } };
      mkf(C, new THREE.MeshStandardMaterial({ map: floorTexture(cl.kind, cl.opts || {}), roughness: 0.95 }), false);
    }
    // outdoor: hedge tops
    if (th.hedge) {
      const top = { pos: [], nor: [], uv: [] };
      for (let z = 0; z < this.h; z++) for (let x = 0; x < this.w; x++) {
        if (!this.isWall(x, z)) continue;
        const x0 = x * T, x1 = x0 + T, z0 = z * T, z1 = z0 + T;
        quad(top, [x0, H, z1], [x1, H, z1], [x1, H, z0], [x0, H, z0], [0, 1, 0], x0 / 2.5, x1 / 2.5, z1 / 2.5, z0 / 2.5);
      }
      mkf(top, wallMatA, false);
    }
    buildArchitecture(this);
  }

  addBox(x, z, b) {
    const k = this.key(x, z);
    if (!this.staticBoxes.has(k)) this.staticBoxes.set(k, []);
    this.staticBoxes.get(k).push(b);
  }

  // ----- doors -----
  addDoor(x, z, def) {
    const alongX = this.isWall(x - 1, z) && this.isWall(x + 1, z);
    const d = {
      x, z, alongX, id: def.id || `door_${x}_${z}`, name: def.name || 'Door',
      lock: def.lock || null, lockText: def.lockText, style: def.style || this.theme.doorStyle || 'door',
      open: false, amount: 0, target: 0, swing: 1, def,
    };
    this.doors.push(d);
    this.doorAt.set(this.key(x, z), d);
  }

  doorFrameGeometry(d, buf) {
    const H = this.H, opening = 1.35, doorH = 2.4;
    const cx = d.x * T + T / 2, cz = d.z * T + T / 2;
    const side = (T - opening) / 2;
    const face = this.face;
    if (d.alongX) {
      // wall along x; passage along z. chunks at x in [x0, x0+side] and [x1-side, x1]
      const x0 = d.x * T, x1 = x0 + T, z0 = d.z * T, z1 = z0 + T;
      for (const [a, b] of [[x0, x0 + side], [x1 - side, x1]]) {
        face(buf, b, z0, a, z0, [0, 0, -1]);
        face(buf, a, z1, b, z1, [0, 0, 1]);
        if (a === x0) face(buf, b, z1, b, z0, [1, 0, 0]); else face(buf, a, z0, a, z1, [-1, 0, 0]);
        this.addBox(d.x, d.z, { minX: a, maxX: b, minZ: z0, maxZ: z1 });
      }
      // lintel
      face(buf, x0 + side + opening, z0, x0 + side, z0, [0, 0, -1], doorH, H);
      face(buf, x0 + side, z1, x0 + side + opening, z1, [0, 0, 1], doorH, H);
      this.wallQuad(buf, [x0 + side, doorH, z0], [x0 + side + opening, doorH, z0], [x0 + side + opening, doorH, z1], [x0 + side, doorH, z1], [0, -1, 0], 0, 1, 0, 0.1);
    } else {
      const x0 = d.x * T, x1 = x0 + T, z0 = d.z * T, z1 = z0 + T;
      for (const [a, b] of [[z0, z0 + side], [z1 - side, z1]]) {
        face(buf, x0, a, x0, b, [-1, 0, 0]);
        face(buf, x1, b, x1, a, [1, 0, 0]);
        if (a === z0) face(buf, x0, b, x1, b, [0, 0, 1]); else face(buf, x1, a, x0, a, [0, 0, -1]);
        this.addBox(d.x, d.z, { minX: x0, maxX: x1, minZ: a, maxZ: b });
      }
      face(buf, x0, z0 + side, x0, z0 + side + opening, [-1, 0, 0], doorH, H);
      face(buf, x1, z0 + side + opening, x1, z0 + side, [1, 0, 0], doorH, H);
      this.wallQuad(buf, [x0, doorH, z0 + side], [x1, doorH, z0 + side], [x1, doorH, z0 + side + opening], [x0, doorH, z0 + side + opening], [0, -1, 0], 0, 1, 0, 0.1);
    }
    // door panel
    const hinge = new THREE.Group();
    const panel = new THREE.Group();
    const shutter = d.style === 'shutter';
    const pm = shutter ? mats.metal() : (d.style === 'gate' ? mats.black() : mats.darkWood());
    if (shutter) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(opening, doorH, 0.08), pm);
      m.castShadow = m.receiveShadow = true;
      for (let i = 0; i < 10; i++) { const r = new THREE.Mesh(new THREE.BoxGeometry(opening, 0.03, 0.1), mats.black()); r.position.y = -doorH / 2 + i * 0.24; m.add(r); }
      m.position.y = doorH / 2;
      panel.add(m);
      if (d.lock) {
        const stripe = new THREE.Mesh(new THREE.PlaneGeometry(opening * 0.9, 0.3), new THREE.MeshStandardMaterial({ map: labelTexture(d.lockText || 'NO POWER', { bg: '#e2c63a', fg: '#111', font: 'bold 60px Impact' }) }));
        stripe.position.set(0, 1.4, 0.045); panel.add(stripe);
        const s2 = stripe.clone(); s2.rotation.y = Math.PI; s2.position.z = -0.045; panel.add(s2);
      }
      hinge.add(panel);
      hinge.position.set(cx, 0, cz);
      if (!d.alongX) hinge.rotation.y = Math.PI / 2;
    } else {
      // v1.6: the pivot sits a little inside the jamb and the door stops short of square,
      // so the slab, insets and knobs never pass into the wall beside the frame.
      const HINGE_IN = 0.075, pw = opening - HINGE_IN - 0.03;
      const m = new THREE.Mesh(new THREE.BoxGeometry(pw, doorH - 0.03, 0.07), pm);
      m.castShadow = m.receiveShadow = true;
      m.position.set(pw / 2, doorH / 2, 0);
      panel.add(m);
      // panel insets + knob
      for (const y of [0.7, 1.7]) {
        const inset = new THREE.Mesh(new THREE.BoxGeometry(opening * 0.7, 0.7, 0.09), mats.wood());
        inset.position.set(pw / 2, y, 0); inset.castShadow = true; panel.add(inset);
      }
      const knob = new THREE.Mesh(new THREE.SphereGeometry(0.045, 16, 12), mats.chrome());
      knob.position.set(pw - 0.12, 1.05, 0.07); panel.add(knob);
      const knob2 = knob.clone(); knob2.position.z = -0.07; panel.add(knob2);
      if (d.lock) {
        const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.16), new THREE.MeshStandardMaterial({ map: labelTexture(d.lockText || 'LOCKED', { bg: '#2a1a12', fg: '#e8c070', font: 'bold 48px Georgia' }) }));
        plate.position.set(pw / 2, 1.55, 0.05); panel.add(plate);
        const p2 = plate.clone(); p2.rotation.y = Math.PI; p2.position.z = -0.05; panel.add(p2);
      }
      hinge.add(panel);
      if (d.alongX) hinge.position.set(cx - opening / 2 + HINGE_IN, 0, cz);
      else { hinge.position.set(cx, 0, cz + opening / 2 - HINGE_IN); hinge.rotation.y = Math.PI / 2; }
    }
    // frame trim
    const trimM = mats.darkWood();
    const trimG = new THREE.BoxGeometry(0.1, doorH, 0.14), lintG = new THREE.BoxGeometry(opening + 0.2, 0.1, 0.14);
    for (const s of [-1, 1]) for (const zz of [-T / 2, T / 2]) {
      const t1 = new THREE.Mesh(trimG, trimM);
      const t2 = new THREE.Mesh(lintG, trimM);
      if (d.alongX) { t1.position.set(cx + s * (opening / 2 + 0.05), doorH / 2, cz + zz); t2.position.set(cx, doorH + 0.05, cz + zz); }
      else { t1.position.set(cx + zz, doorH / 2, cz + s * (opening / 2 + 0.05)); t1.rotation.y = Math.PI / 2; t2.position.set(cx + zz, doorH + 0.05, cz); t2.rotation.y = Math.PI / 2; }
      this.group.add(t1); if (s > 0) this.group.add(t2);
    }
    this.group.add(hinge);
    d.hinge = hinge; d.panel = panel; d.opening = opening;
    d.center = new THREE.Vector3(cx, 1.2, cz);
    d.interactMesh = panel;
    panel.traverse((o) => { o.userData.door = d; });
  }

  updateDoors(dt) {
    for (const d of this.doors) {
      const target = d.open ? 1 : 0;
      if (Math.abs(d.amount - target) < 0.001) continue;
      const speed = d.slam ? 6 : d.style === 'shutter' ? 0.8 : 2.2;
      d.amount += Math.sign(target - d.amount) * Math.min(Math.abs(target - d.amount), dt * speed);
      if (d.style === 'shutter') d.panel.position.y = d.amount * 2.3;
      else d.panel.rotation.y = -d.swing * d.amount * 1.45; // ~83 degrees: stops short of the wall
      if (d.amount === target) d.slam = false;
    }
  }

  doorBlocks(d) { return d.amount < 0.6; }

  // Dynamic collision boxes from closed doors.
  doorBox(d) {
    const cx = d.x * T + T / 2, cz = d.z * T + T / 2, o = d.opening / 2;
    return d.alongX ? { minX: cx - o, maxX: cx + o, minZ: cz - 0.12, maxZ: cz + 0.12 } : { minX: cx - 0.12, maxX: cx + 0.12, minZ: cz - o, maxZ: cz + o };
  }

  boxesNear(x, z, r = 1) {
    const [tx, tz] = this.tileOf(x, z);
    const out = [];
    for (let dz = -r; dz <= r; dz++) for (let dx = -r; dx <= r; dx++) {
      const k = this.key(tx + dx, tz + dz);
      if (tx + dx < 0 || tz + dz < 0 || tx + dx >= this.w || tz + dz >= this.h) { out.push({ minX: (tx + dx) * T, maxX: (tx + dx + 1) * T, minZ: (tz + dz) * T, maxZ: (tz + dz + 1) * T }); continue; }
      const b = this.staticBoxes.get(k);
      if (b) out.push(...b);
      const d = this.doorAt.get(k);
      if (d && this.doorBlocks(d)) out.push(this.doorBox(d));
    }
    return out;
  }

  // Resolve a circle against nearby boxes. Mutates pos (Vector3, uses x,z).
  collide(pos, radius) {
    for (let iter = 0; iter < 3; iter++) {
      let hit = false;
      for (const b of this.boxesNear(pos.x, pos.z)) {
        const cx = Math.max(b.minX, Math.min(pos.x, b.maxX));
        const cz = Math.max(b.minZ, Math.min(pos.z, b.maxZ));
        let dx = pos.x - cx, dz = pos.z - cz;
        const d2 = dx * dx + dz * dz;
        if (d2 < radius * radius) {
          hit = true;
          if (d2 > 1e-8) {
            const d = Math.sqrt(d2), push = radius - d;
            pos.x += (dx / d) * push; pos.z += (dz / d) * push;
          } else {
            // centre inside box: push out along smallest axis
            const l = pos.x - b.minX, r = b.maxX - pos.x, t = pos.z - b.minZ, bt = b.maxZ - pos.z;
            const m = Math.min(l, r, t, bt);
            if (m === l) pos.x = b.minX - radius; else if (m === r) pos.x = b.maxX + radius; else if (m === t) pos.z = b.minZ - radius; else pos.z = b.maxZ + radius;
          }
        }
      }
      if (!hit) break;
    }
  }

  // Grid line of sight (walls + closed doors block).
  los(ax, az, bx, bz) {
    const dx = bx - ax, dz = bz - az;
    const dist = Math.hypot(dx, dz);
    const steps = Math.ceil(dist / 0.3);
    for (let i = 1; i < steps; i++) {
      const x = ax + (dx * i) / steps, z = az + (dz * i) / steps;
      const [tx, tz] = this.tileOf(x, z);
      if (this.isWall(tx, tz)) return false;
      const d = this.doorAt.get(this.key(tx, tz));
      if (d && this.doorBlocks(d)) {
        // only blocks near the door plane
        const c = d.alongX ? Math.abs(z - (tz * T + T / 2)) : Math.abs(x - (tx * T + T / 2));
        if (c < 0.3) return false;
      }
      // door frame chunks
      if (d) {
        const off = d.alongX ? Math.abs(x - (tx * T + T / 2)) : Math.abs(z - (tz * T + T / 2));
        if (off > d.opening / 2) return false;
      }
    }
    return true;
  }

  // v1.4: is a straight walk clear of furniture-blocked tiles? (sight is not blocked by
  // furniture, but a mascot can't walk through a bed, so it must path around it)
  walkClear(ax, az, bx, bz, rad = 0.35) {
    if (!this.blocked.size) return true;
    const dx = bx - ax, dz = bz - az, dist = Math.hypot(dx, dz);
    if (dist < 0.01) return true;
    const steps = Math.ceil(dist / 0.4), px = (-dz / dist) * rad, pz = (dx / dist) * rad;
    const [sx, sz] = this.tileOf(ax, az), [gx, gz] = this.tileOf(bx, bz);
    const s = this.key(sx, sz), g = this.key(gx, gz);
    for (let i = 1; i <= steps; i++) {
      const x = ax + (dx * i) / steps, z = az + (dz * i) / steps;
      for (const o of [0, 1, -1]) {
        const [tx, tz] = this.tileOf(x + px * o, z + pz * o), k = this.key(tx, tz);
        if (k !== s && k !== g && this.blocked.has(k)) return false;
      }
    }
    return true;
  }

  // A* on tiles. canPass(door) decides door passability.
  findPath(sx, sz, gx, gz, canPassDoor) {
    if (this.isWall(gx, gz)) return null;
    const W = this.w, Hh = this.h;
    const start = sz * W + sx, goal = gz * W + gx;
    const gScore = new Float32Array(W * Hh).fill(Infinity);
    const came = new Int32Array(W * Hh).fill(-1);
    const closed = new Uint8Array(W * Hh);
    const open = [start];
    gScore[start] = 0;
    const hfn = (i) => Math.abs((i % W) - gx) + Math.abs(Math.floor(i / W) - gz);
    const f = new Float32Array(W * Hh).fill(Infinity);
    f[start] = hfn(start);
    let iter = 0;
    while (open.length && iter++ < 6000) {
      let bi = 0;
      for (let i = 1; i < open.length; i++) if (f[open[i]] < f[open[bi]]) bi = i;
      const cur = open[bi];
      if (cur === goal) {
        const path = [];
        let c = cur;
        while (c !== -1) { path.push({ x: c % W, z: Math.floor(c / W) }); c = came[c]; }
        return path.reverse();
      }
      open.splice(bi, 1);
      closed[cur] = 1;
      const cx = cur % W, cz = Math.floor(cur / W);
      for (const [dx, dz] of DIRS) {
        const nx = cx + dx, nz = cz + dz;
        if (this.isWall(nx, nz)) continue;
        const ni = nz * W + nx;
        if (closed[ni] || (ni !== goal && this.blocked.has(ni))) continue;
        const d = this.doorAt.get(ni);
        if (d) {
          if (canPassDoor && !canPassDoor(d)) continue;
          // doors must be entered along their passage axis
          if (d.alongX ? dx !== 0 : dz !== 0) continue;
        }
        const cd = this.doorAt.get(cur);
        if (cd && (cd.alongX ? dx !== 0 : dz !== 0)) continue;
        const ng = gScore[cur] + 1;
        if (ng < gScore[ni]) {
          came[ni] = cur; gScore[ni] = ng; f[ni] = ng + hfn(ni);
          if (!open.includes(ni)) open.push(ni);
        }
      }
    }
    return null;
  }

  // Which side of a tile has a wall (for wall-mounted entities).
  wallDir(x, z, prefer) {
    const order = prefer != null ? [prefer, 0, 1, 2, 3] : [0, 1, 2, 3];
    for (const i of order) { const [dx, dz] = DIRS[i]; if (this.isWall(x + dx, z + dz) && !this.doorAt.has(this.key(x + dx, z + dz))) return i; }
    return -1;
  }
  dirVec(i) { return DIRS[i]; }

  addLamp(x, z, def) {
    const pos = this.center(x, z, this.H - 0.15);
    if (def.pos) pos.set(def.pos[0], def.pos[1], def.pos[2]);
    const color = new THREE.Color(def.color || this.theme.lampColor || '#ffd9a0');
    const fixture = new THREE.Group();
    fixture.position.copy(pos);
    const outdoor = this.theme.ceiling === null;
    let bulbMat;
    if (outdoor) {
      const { obj } = makeProp('lampPost');
      obj.position.set(pos.x, 0, pos.z);
      this.group.add(obj);
      pos.y = 3.7;
      fixture.visible = false;
      bulbMat = obj.children[1].material;
    }
    if (!outdoor) {
      const shade = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.25, 24, 1, true), new THREE.MeshStandardMaterial({ color: '#2a2a2a', roughness: 0.6, metalness: 0.5, side: THREE.DoubleSide }));
      shade.position.y = 0.0; fixture.add(shade);
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.3, 4), mats.black()); cord.position.y = 0.25; fixture.add(cord);
    }
    if (!bulbMat) bulbMat = new THREE.MeshStandardMaterial({ color: '#000', emissive: color, emissiveIntensity: 3 });
    else bulbMat.emissive.copy(color);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(outdoor ? 0.2 : 0.09, 16, 12), bulbMat);
    bulb.position.y = -0.1; fixture.add(bulb);
    // fake light pool on the floor
    const pool = new THREE.Mesh(new THREE.CircleGeometry(T * (outdoor ? 1.8 : 1.2), 32), new THREE.MeshBasicMaterial({ map: poolTexture(), color, transparent: true, opacity: 0.18, depthWrite: false, blending: THREE.AdditiveBlending }));
    pool.rotation.x = -Math.PI / 2; pool.position.set(pos.x, 0.02, pos.z);
    this.group.add(pool);
    this.group.add(fixture);
    // volumetric light shaft (High/Ultra): soft additive cone from the fixture to the floor
    let beam = null;
    if (!outdoor) {
      const hgt = pos.y - 0.05;
      beam = new THREE.Mesh(new THREE.CylinderGeometry(0.3, T * 0.95, hgt, 32, 1, true), new THREE.MeshBasicMaterial({ map: beamTexture(), color, transparent: true, opacity: 0.07, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: true }));
      beam.position.set(pos.x, hgt / 2, pos.z);
      beam.visible = this.volumetric !== false;
      beam.renderOrder = 2;
      this.group.add(beam);
    }
    const lamp = { pos: pos.clone().setY(pos.y - 0.2), color, intensity: (def.intensity || this.theme.lampIntensity || 20) * 2.5, flicker: def.flicker ?? (this.rnd() < 0.3), on: def.on ?? (def.off ? false : (this.theme.lampsOn ?? true)), bulbMat, pool, fixture, beam, beamOpacity: 0.07, group: def.group, level: 1 };
    this.lamps.push(lamp);
    this.setLampOn(lamp, lamp.on);
    return lamp;
  }

  setLampOn(l, on) {
    l.on = on;
    l.bulbMat.emissiveIntensity = on ? 3 : 0;
    l.pool.visible = on;
    if (l.beam) l.beam.visible = on && this.volumetric !== false;
  }

  setVolumetric(on) {
    this.volumetric = on;
    for (const l of this.lamps) if (l.beam) l.beam.visible = on && l.on;
  }

  // Scatter themed props and wall decals.
  decorate() {
    const th = this.theme, r = this.rnd;
    const decor = th.decor || [];
    const furnish = th.furnish || [];
    const density = th.decorDensity ?? 0.12;
    const reserved = new Set();
    for (const e of this.entities) for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) reserved.add(this.key(e.x + dx, e.z + dz));
    for (const d of this.doors) for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) reserved.add(this.key(d.x + dx, d.z + dz));
    if (this.spawn) reserved.add(this.key(this.spawn.x, this.spawn.z));
    for (const w of Object.values(this.waypoints)) reserved.add(this.key(w.x, w.z));
    this.decorReserved = reserved;
    for (let z = 1; z < this.h - 1; z++) for (let x = 1; x < this.w - 1; x++) {
      if (this.isWall(x, z) || this.doorAt.has(this.key(x, z)) || reserved.has(this.key(x, z))) continue;
      let floorN = 0;
      for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) if (!this.isWall(x + dx, z + dz)) floorN++;
      const wd = this.wallDir(x, z);
      // decals on walls (posters / graffiti)
      if (wd >= 0 && r() < (th.decalDensity ?? 0.07)) {
        const [dx, dz] = DIRS[wd];
        const kind = r() < 0.6 && th.posters ? 'poster' : 'graffiti';
        let dec;
        if (kind === 'poster' && th.posters) { const p = pick(r, th.posters); dec = makeDecal('poster', p[0], p[1]); }
        else if (th.graffiti) dec = makeDecal('graffiti', pick(r, th.graffiti), th.graffitiColor || '#8a0c14');
        if (dec) {
          const c = this.center(x, z, kind === 'poster' ? 1.7 : 1.9 + r() * 0.4);
          c.x += dx * (T / 2 - 0.02); c.z += dz * (T / 2 - 0.02);
          dec.position.copy(c);
          dec.rotation.y = Math.atan2(-dx, -dz);
          dec.rotation.z = (r() - 0.5) * 0.12;
          this.group.add(dec);
          this.wallUsed.add(this.key(x, z) * 4 + wd);
        }
      }
      // v1.2: everyday set dressing (vending machines, clocks, notice boards...) against walls
      if (wd >= 0 && furnish.length && floorN >= 6 && r() < (th.furnishDensity ?? 0.06)) {
        if (this.placeDecor(pick(r, furnish), x, z, wd, floorN, r)) continue;
      }
      if (floorN < 7 || r() > density || !decor.length) continue;
      this.placeDecor(pick(r, decor), x, z, wd, floorN, r);
    }
  }

  placeDecor(kind, x, z, wd, floorN, r) {
    {
      const { obj, solid } = makeProp(kind, kind === 'pipes' ? { h: this.H } : {}, r); // pipes run floor to ceiling
      if (obj.userData.wallOnly && wd < 0) return false;
      const c = this.center(x, z);
      if (wd >= 0 && solid) {
        const [dx, dz] = DIRS[wd];
        const depth = solid[1];
        c.x += dx * (T / 2 - depth / 2 - 0.05); c.z += dz * (T / 2 - depth / 2 - 0.05);
        obj.rotation.y = Math.atan2(-dx, -dz);
        const half = [Math.abs(dx) ? depth / 2 : solid[0] / 2, Math.abs(dz) ? depth / 2 : solid[0] / 2];
        if (!obj.userData.wallOnly) this.addBox(x, z, { minX: c.x - half[0], maxX: c.x + half[0], minZ: c.z - half[1], maxZ: c.z + half[1] });
        this.wallUsed.add(this.key(x, z) * 4 + wd);
      } else if (solid) {
        if (floorN < 9) return false;
        obj.rotation.y = Math.floor(r() * 4) * Math.PI / 2;
        const hw = Math.max(solid[0], solid[1]) / 2;
        this.addBox(x, z, { minX: c.x - hw, maxX: c.x + hw, minZ: c.z - hw, maxZ: c.z + hw });
        this.occupied.add(this.key(x, z));
      } else {
        c.x += (r() - 0.5) * 0.8; c.z += (r() - 0.5) * 0.8; obj.rotation.y = r() * 6;
      }
      obj.position.copy(c);
      if (kind === 'mobile') obj.position.y = this.H;
      this.group.add(obj);
      this.decorObjs.push(obj);
      if (obj.userData.spin) (this.spinners || (this.spinners = [])).push(obj.userData.spin);
      return true;
    }
  }
}

let _beam;
function beamTexture() {
  if (_beam) return _beam;
  // brightest at the top, fading to nothing at the floor, soft at the cone's edges
  const c = document.createElement('canvas'); c.width = 64; c.height = 256;
  const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.05, 'rgba(255,255,255,1)'); g.addColorStop(0.55, 'rgba(255,255,255,0.35)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 64, 256);
  const h = x.createLinearGradient(0, 0, 64, 0);
  h.addColorStop(0, 'rgba(0,0,0,1)'); h.addColorStop(0.5, 'rgba(0,0,0,0)'); h.addColorStop(1, 'rgba(0,0,0,1)');
  x.globalCompositeOperation = 'destination-out'; x.fillStyle = h; x.globalAlpha = 0.6; x.fillRect(0, 0, 64, 256);
  _beam = new THREE.CanvasTexture(c);
  return _beam;
}

let _pool;
function poolTexture() {
  if (_pool) return _pool;
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.4, 'rgba(255,255,255,0.4)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
  _pool = new THREE.CanvasTexture(c);
  return _pool;
}
