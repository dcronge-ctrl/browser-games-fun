// v1.4 room dresser: after the level's basic scatter pass, every room gets furniture that
// matches its purpose (bedrooms get beds, the lobby gets seating and a front desk...), and
// corridors get wall art and floor clutter. Big pieces in the middle of a room mark their
// tile as blocked so the mascots path around them, and every placement is checked so that
// no part of the map is ever cut off. Finally the static set dressing is merged per room to
// keep draw calls low on phones.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { makeProp } from './props.js';
import './furniture.js';
import { mulberry32 } from './util.js';

const T = 2.5;
const DIRS = [[0, -1], [1, 0], [0, 1], [-1, 0]];
const HALF = T / 2 - 0.1; // furniture must stay this close to its tile centre

// Groups placed in the middle of a room: [kind, dx, dz, yaw, opts]
const GROUPS = {
  tentCorner: [['rug', 0, 0, 0, { v: 'moon' }], ['playTent', 0, -0.25, 0.3], ['toyLitter', 0.7, 0.75]],
  beanbags: [['rug', 0, 0, 0, { v: 'round', w: 2.1 }], ['beanBag', -0.55, -0.4], ['beanBag', 0.6, -0.3, 0.8], ['toyLitter', 0, 0.55]],
  tea: [['rug', 0, 0, 0, { v: 'stripe' }], ['kidTable', 0, 0]],
  sleepover: [['sleepingBag', -0.45, 0, 0.1], ['sleepingBag', 0.45, 0.05, -0.08], ['paperLitter', 0, 0.95]],
  bedPair: [['kidBed', -0.6, 0, 0], ['kidBed', 0.6, 0, 0]],
  bedSingle: [['rug', 0, 0.3, 0, { v: 'stripe', w: 1.7, d: 1.2 }], ['kidBed', -0.5, -0.1, 0], ['nightstand', 0.45, -0.85, 0]],
  easelCorner: [['rug', 0, 0, 0, { v: 'abc', w: 1.8, d: 1.8 }], ['easel', -0.4, -0.2, 0.4], ['toyLitter', 0.5, 0.4], ['paperLitter', 0.3, -0.4]],
  lounge: [['rug', 0, 0, 0, { v: 'lobby', w: 2.3, d: 2.1 }], ['sofa', 0, -0.72, 0], ['coffeeTable', 0, 0.3, 0]],
  chairsPair: [['rug', 0, 0, 0, { v: 'oriental', w: 1.9, d: 2.2 }], ['armchair', 0, -0.72, 0], ['armchair', 0, 0.72, Math.PI], ['coffeeTable', 0, 0, 0, { small: true }]],
  reception: [['receptionDesk', 0, 0, 0]],
  queue: [['stanchions', 0, -0.55, 0], ['stanchions', 0, 0.55, 0]],
  kiosk: [['ticketKiosk', -0.5, 0, 0], ['bannerStand', 0.55, 0, 0]],
  photo: [['photoCutout', 0, 0, 0], ['paperLitter', 0.5, 0.8]],
  planters: [['planter', -0.6, 0, 0, { big: true }], ['planter', 0.6, 0.1, 0, { big: false }]],
  desk: [['desk', 0, -0.2, 0], ['chair', 0, 0.6, 0], ['paperLitter', 0.6, 0.8]],
  deskPair: [['desk', 0, -0.5, 0, { clutter: true }], ['desk', 0, 0.5, Math.PI]],
  copierCorner: [['copier', -0.3, 0, 0], ['boxes', 0.75, 0.5], ['paperLitter', 0.3, 0.8]],
  palletLoad: [['pallet', 0, 0, 0, { load: true }]],
  palletPair: [['pallet', 0, -0.55, 0, { load: true }], ['pallet', 0, 0.6, 0.1]],
  benchWork: [['workbench', 0, -0.35, 0], ['toolCart', 0.6, 0.6, 0.2], ['hazardCone', -0.7, 0.7]],
  spool: [['cableSpool', -0.3, -0.2, 0], ['hazardCone', 0.7, 0.5], ['hazardCone', 0.85, -0.4]],
  desks4: [['schoolDesk', -0.6, -0.55, 0], ['schoolDesk', 0.6, -0.55, 0], ['schoolDesk', -0.6, 0.55, 0], ['schoolDesk', 0.6, 0.55, 0]],
  nook: [['rug', 0, 0, 0, { v: 'abc' }], ['beanBag', -0.5, -0.35], ['beanBag', 0.5, 0.3, 1], ['paperLitter', 0, 0.6]],
  globeEasel: [['globe', -0.5, 0, 0], ['easel', 0.55, 0, 0.3]],
  plinths: [['plinth', -0.6, 0, 0], ['plinth', 0.6, 0, 0]],
  gifts: [['giftRack', -0.55, 0, 0], ['toyBoxStack', 0.55, 0.1, 0.3]],
  promo: [['bannerStand', 0, -0.45, 0], ['stanchions', 0, 0.45, 0]],
  picnic: [['picnicTable', 0, 0, 0], ['paperLitter', 0.6, 1.0]],
  popcorn: [['popcornCart', 0, 0, 0], ['balloons', 0.75, 0.6], ['trashCan', -0.85, 0.65]],
  stall: [['gameStall', 0, 0, 0]],
  balloonSpot: [['balloons', 0, 0], ['toyLitter', 0.5, 0.5]],
  plush: [['rug', 0, 0, 0, { v: 'round', w: 2.0 }], ['plushHeap', 0, 0, 0], ['toyLitter', 0.7, 0.6]],
};

// Kits: what a room (or corridor) of a given purpose is furnished with.
//  wall: floor pieces backed against a wall      hang: wall-mounted pieces
//  centre: groups in the open floor (one per `every` open tiles)
//  litter: walk-over floor clutter               ceil: things hanging from the ceiling
const KITS = {
  lobby: { wall: ['sofa', 'planter', 'bannerStand', 'ticketKiosk', 'armchair', 'planter', 'coatRack', 'sofa'], wallP: 0.5, hang: ['framedPicture', 'framedPicture', 'directory', 'kidsDrawings'], hangP: 0.3, centre: ['reception', 'lounge', 'chairsPair', 'queue', 'kiosk', 'photo', 'planters', 'lounge'], every: 5, litter: ['paperLitter', 'toyLitter'], litterP: 0.07, ceil: ['bunting'], ceilP: 0.12 },
  office: { wall: ['bookshelf', 'filing', 'copier', 'planter', 'coatRack', 'desk', 'filing', 'sofa'], wallP: 0.5, hang: ['framedPicture', 'kidsDrawings', 'shelfWall', 'framedPicture'], hangP: 0.3, centre: ['desk', 'desk', 'deskPair', 'copierCorner', 'chairsPair'], every: 6, litter: ['paperLitter'], litterP: 0.12 },
  breakroom: { wall: ['sofa', 'armchair', 'planter', 'coatRack', 'sofa'], wallP: 0.5, hang: ['framedPicture', 'kidsDrawings', 'shelfWall'], hangP: 0.3, centre: ['lounge', 'chairsPair', 'planters'], every: 6, litter: ['paperLitter'], litterP: 0.08, ceil: ['bunting'], ceilP: 0.1 },
  hall: { wall: ['planter', 'coatRack', 'filing'], wallP: 0.06, hang: ['framedPicture', 'kidsDrawings', 'directory', 'framedPicture'], hangP: 0.3, litter: ['paperLitter', 'toyLitter'], litterP: 0.1 },
  factory: { wall: ['partsBins', 'workbench', 'toolCart', 'pallet', 'partsBins'], wallP: 0.35, hang: ['safetySign', 'safetySign', 'framedPicture'], hangP: 0.14, centre: ['palletLoad', 'palletPair', 'benchWork', 'spool', 'palletLoad'], every: 8, litter: ['hazardCone', 'paperLitter', 'toyLitter'], litterP: 0.05 },
  factoryHall: { wall: ['toolCart', 'partsBins'], wallP: 0.06, hang: ['safetySign'], hangP: 0.2, litter: ['hazardCone', 'paperLitter'], litterP: 0.08 },
  bedroom: { wall: ['kidBed', 'kidBed', 'kidBed', 'nightstand', 'dresser', 'toyChest', 'cubbies', 'kidBed'], wallP: 0.6, hang: ['kidsDrawings', 'framedPicture', 'nightLight', 'shelfWall', 'nightLight'], hangP: 0.32, centre: ['bedSingle', 'tentCorner', 'beanbags', 'tea', 'sleepover', 'easelCorner', 'bedPair'], every: 5, litter: ['toyLitter', 'paperLitter', 'sleepingBag'], litterP: 0.12, ceil: ['starGarland', 'paperLanterns'], ceilP: 0.14 },
  playroom: { wall: ['toyChest', 'cubbies', 'beanBag', 'dresser', 'toyChest'], wallP: 0.45, hang: ['kidsDrawings', 'kidsDrawings', 'framedPicture', 'shelfWall', 'nightLight'], hangP: 0.3, centre: ['tentCorner', 'beanbags', 'tea', 'easelCorner', 'sleepover', 'plush'], every: 6, litter: ['toyLitter', 'paperLitter'], litterP: 0.12, ceil: ['bunting', 'paperLanterns', 'starGarland'], ceilP: 0.12 },
  ward: { wall: ['toyChest', 'nightstand', 'cubbies'], wallP: 0.2, hang: ['kidsDrawings', 'nightLight', 'framedPicture'], hangP: 0.25, litter: ['toyLitter', 'paperLitter'], litterP: 0.1, ceil: ['paperLanterns', 'starGarland'], ceilP: 0.12 },
  wardHall: { wall: ['toyChest'], wallP: 0.05, hang: ['kidsDrawings', 'framedPicture', 'nightLight', 'kidsDrawings'], hangP: 0.3, litter: ['toyLitter', 'paperLitter'], litterP: 0.08, ceil: ['paperLanterns'], ceilP: 0.06 },
  showroom: { wall: ['toyBoxStack', 'plinth', 'bannerStand', 'planter', 'cubbies', 'giftRack'], wallP: 0.4, hang: ['framedPicture', 'directory', 'framedPicture'], hangP: 0.22, centre: ['plinths', 'gifts', 'promo', 'lounge', 'plinths'], every: 7, litter: ['paperLitter', 'toyLitter'], litterP: 0.06, ceil: ['bunting'], ceilP: 0.12 },
  classroom: { wall: ['cubbies', 'globe', 'piano', 'easel', 'bookshelf', 'toyChest', 'cubbies'], wallP: 0.42, hang: ['kidsDrawings', 'framedPicture', 'kidsDrawings', 'shelfWall'], hangP: 0.3, centre: ['desks4', 'nook', 'globeEasel', 'desks4'], every: 6, litter: ['paperLitter', 'toyLitter'], litterP: 0.08, ceil: ['bunting'], ceilP: 0.08 },
  library: { wall: ['bookshelf', 'bookshelf', 'globe', 'planter', 'piano', 'bookshelf'], wallP: 0.4, hang: ['framedPicture', 'framedPicture', 'shelfWall'], hangP: 0.25, centre: ['nook', 'globeEasel', 'chairsPair', 'desks4'], every: 6, litter: ['paperLitter'], litterP: 0.1 },
  academyHall: { wall: ['cubbies', 'planter'], wallP: 0.06, hang: ['kidsDrawings', 'framedPicture', 'kidsDrawings'], hangP: 0.32, litter: ['paperLitter'], litterP: 0.1 },
  boiler: { wall: ['partsBins', 'toolCart', 'workbench', 'pallet'], wallP: 0.32, hang: ['safetySign', 'framedPicture'], hangP: 0.1, centre: ['palletLoad', 'spool', 'benchWork', 'palletPair'], every: 8, litter: ['hazardCone', 'paperLitter'], litterP: 0.05 },
  boilerHall: { wall: ['toolCart'], wallP: 0.04, hang: ['safetySign'], hangP: 0.16, litter: ['hazardCone', 'paperLitter'], litterP: 0.08 },
  park: { wall: ['gameStall', 'popcornCart', 'planter', 'gameStall'], wallP: 0.06, centre: ['picnic', 'popcorn', 'stall', 'balloonSpot', 'picnic'], every: 10, litter: ['paperLitter', 'toyLitter', 'balloons'], litterP: 0.04 },
  heart: { wall: ['toyChest', 'dresser', 'kidBed', 'cubbies', 'beanBag'], wallP: 0.3, hang: ['kidsDrawings', 'framedPicture', 'nightLight'], hangP: 0.28, centre: ['sleepover', 'beanbags', 'tentCorner', 'tea', 'plush'], every: 6, litter: ['toyLitter', 'paperLitter', 'balloons'], litterP: 0.08, ceil: ['bunting', 'paperLanterns'], ceilP: 0.1 },
  heartArena: { wall: ['toyChest', 'beanBag'], wallP: 0.12, hang: ['kidsDrawings', 'nightLight'], hangP: 0.2, centre: ['sleepover'], every: 16, litter: ['toyLitter', 'paperLitter', 'balloons'], litterP: 0.06, ceil: ['bunting', 'paperLanterns'], ceilP: 0.08 },
  heartHall: { hang: ['kidsDrawings', 'framedPicture'], hangP: 0.28, litter: ['toyLitter', 'paperLitter'], litterP: 0.09 },
};

export function dressLevel(L) {
  const cfg = typeof location !== 'undefined' && /nodress/.test(location.search) ? null : L.theme.dress;
  if (!cfg) { if (!(typeof location !== 'undefined' && /nomerge/.test(location.search))) mergeDecor(L, L.decorObjs || []); return; }
  const r = mulberry32(L.ch.id * 4241 + 77);
  const W = L.w, Hh = L.h, N = W * Hh;
  const key = (x, z) => z * W + x;
  const floor = (x, z) => !L.isWall(x, z) && !L.doorAt.has(key(x, z));
  const placed = [...(L.decorObjs || [])];
  const blocked = L.blocked;
  const reserved = new Set(L.decorReserved || []);
  if (L.spawn) for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) reserved.add(key(L.spawn.x + dx, L.spawn.z + dz));
  const lampTiles = new Set(L.lamps.map((l) => key(Math.floor(l.pos.x / T), Math.floor(l.pos.z / T))));
  const wallUsed = L.wallUsed || new Set();
  const used = new Set(); // tiles that already hold a floor piece from this pass
  const centreTiles = new Set();

  // ---- regions (rooms separated by doors) ----
  const region = new Int32Array(N).fill(-1);
  const regions = [];
  for (let z = 0; z < Hh; z++) for (let x = 0; x < W; x++) {
    if (!floor(x, z) || region[key(x, z)] >= 0) continue;
    const id = regions.length, tiles = [], q = [[x, z]];
    region[key(x, z)] = id;
    while (q.length) {
      const [cx, cz] = q.pop(); tiles.push([cx, cz]);
      for (const [dx, dz] of DIRS) { const nx = cx + dx, nz = cz + dz; if (floor(nx, nz) && region[key(nx, nz)] < 0) { region[key(nx, nz)] = id; q.push([nx, nz]); } }
    }
    const inner = tiles.filter(([tx, tz]) => { for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) if (!floor(tx + dx, tz + dz)) return false; return true; });
    regions.push({ id, tiles, inner });
  }
  const zoneKit = new Map();
  for (const [zx, zz, k] of cfg.zones || []) { const id = region[key(zx, zz)]; if (id >= 0) zoneKit.set(id, k); }

  // ---- reachability guard ----
  const start = L.spawn ? key(L.spawn.x, L.spawn.z) : -1;
  const seen = new Uint8Array(N);
  const reach = () => {
    if (start < 0) return 0;
    seen.fill(0);
    let n = 0; const q = [start]; seen[start] = 1;
    while (q.length) {
      const c = q.pop(); n++;
      const cx = c % W, cz = (c - cx) / W;
      for (const [dx, dz] of DIRS) {
        const nx = cx + dx, nz = cz + dz, k = key(nx, nz);
        if (L.isWall(nx, nz) || seen[k] || blocked.has(k)) continue;
        seen[k] = 1; q.push(k);
      }
    }
    return n;
  };
  let reachN = reach();
  const tryBlock = (tiles) => {
    const add = tiles.filter((k) => !blocked.has(k));
    for (const k of add) blocked.add(k);
    const n = reach();
    if (start < 0 || n === reachN - add.length) { reachN = n; return true; }
    for (const k of add) blocked.delete(k);
    reach();
    return false;
  };
  // the older scatter pass left solid props in room centres: path around them too
  for (const k of L.occupied) if (!blocked.has(k)) tryBlock([k]);

  // ---- placement helpers ----
  const spanBoxes = (cx, cz, hx, hz) => {
    const b = { minX: cx - hx, maxX: cx + hx, minZ: cz - hz, maxZ: cz + hz };
    const added = [];
    for (let tz = Math.floor(b.minZ / T); tz <= Math.floor(b.maxZ / T); tz++) for (let tx = Math.floor(b.minX / T); tx <= Math.floor(b.maxX / T); tx++) { L.addBox(tx, tz, b); added.push([key(tx, tz), b]); }
    return added;
  };
  const unBox = (added) => { for (const [k, b] of added) { const a = L.staticBoxes.get(k); if (a) { const i = a.indexOf(b); if (i >= 0) a.splice(i, 1); } } };
  const make = (kind, opts) => makeProp(kind, kind === 'pipes' || kind === 'paperLanterns' || kind === 'starGarland' || kind === 'bunting' ? { h: L.H, ...opts } : opts || {}, r);
  const ok = (x, z) => floor(x, z) && !reserved.has(key(x, z));

  const kitFor = (reg) => {
    const k = zoneKit.get(reg.id) || (reg.inner.length >= 4 ? cfg.room : cfg.corridor);
    reg.kitName = k;
    return KITS[k] || null;
  };

  for (const reg of regions) {
    const kit = kitFor(reg);
    const st = { w: 0, h: 0, c: 0, l: 0, x: 0 };
    if (kit) (L.dressStats || (L.dressStats = [])).push([reg, st]);
    if (!kit) continue;
    const tiles = shuffle(reg.tiles.slice(), r);

    // 1) floor pieces backed against walls
    if (kit.wall) for (const [x, z] of tiles) {
      if (!ok(x, z) || used.has(key(x, z)) || L.occupied.has(key(x, z)) || L.staticBoxes.has(key(x, z)) || blocked.has(key(x, z))) continue;
      if (r() > kit.wallP) continue;
      const dirs = [0, 1, 2, 3].filter((d) => { const [dx, dz] = DIRS[d]; return L.isWall(x + dx, z + dz) && !L.doorAt.has(key(x + dx, z + dz)) && !wallUsed.has(key(x, z) * 4 + d) && floor(x - dx, z - dz); });
      if (!dirs.length) continue;
      const wd = dirs[Math.floor(r() * dirs.length)], [dx, dz] = DIRS[wd];
      const kind = kit.wall[Math.floor(r() * kit.wall.length)];
      const { obj, solid } = make(kind);
      if (!solid || solid[0] > 2.35) continue;
      const deep = solid[1] > 1.1;
      const c = L.center(x, z);
      c.x += dx * (T / 2 - solid[1] / 2 - 0.05); c.z += dz * (T / 2 - solid[1] / 2 - 0.05);
      obj.rotation.y = Math.atan2(-dx, -dz);
      obj.position.copy(c);
      const hx = Math.abs(dx) ? solid[1] / 2 : solid[0] / 2, hz = Math.abs(dz) ? solid[1] / 2 : solid[0] / 2;
      const boxes = spanBoxes(c.x, c.z, hx, hz);
      if (deep && !tryBlock([key(x, z)])) { unBox(boxes); continue; }
      L.group.add(obj); placed.push(obj); st.w++;
      used.add(key(x, z)); wallUsed.add(key(x, z) * 4 + wd);
    }

    // 2) wall-mounted art, boards and lights
    if (kit.hang) for (const [x, z] of tiles) {
      if (!floor(x, z) || r() > (kit.hangP || 0)) continue;
      const dirs = [0, 1, 2, 3].filter((d) => { const [dx, dz] = DIRS[d]; return L.isWall(x + dx, z + dz) && !L.doorAt.has(key(x + dx, z + dz)) && !wallUsed.has(key(x, z) * 4 + d); });
      if (!dirs.length || reserved.has(key(x, z))) continue;
      const wd = dirs[Math.floor(r() * dirs.length)], [dx, dz] = DIRS[wd];
      const { obj, solid } = make(kit.hang[Math.floor(r() * kit.hang.length)]);
      const depth = solid ? solid[1] : 0.05;
      const c = L.center(x, z);
      c.x += dx * (T / 2 - depth / 2 - 0.05); c.z += dz * (T / 2 - depth / 2 - 0.05);
      obj.rotation.y = Math.atan2(-dx, -dz);
      obj.position.copy(c);
      L.group.add(obj); placed.push(obj); st.h++;
      wallUsed.add(key(x, z) * 4 + wd);
    }

    // 3) furniture groups in the open middle of the room
    if (kit.centre && reg.inner.length >= 4) {
      const want = Math.max(1, Math.round(reg.inner.length / kit.every));
      let n = 0;
      for (const [x, z] of shuffle(reg.inner.slice(), r)) {
        if (n >= want) break;
        const k = key(x, z);
        if (!ok(x, z) || used.has(k) || blocked.has(k) || L.occupied.has(k) || L.staticBoxes.has(k)) continue;
        // keep a free tile between groups so rooms read as furnished, not packed
        let near = false;
        for (let dz = -1; dz <= 1 && !near; dz++) for (let dx = -1; dx <= 1; dx++) if (centreTiles.has(key(x + dx, z + dz))) { near = true; break; }
        if (near) continue;
        const spec = GROUPS[kit.centre[Math.floor(r() * kit.centre.length)]];
        const yaw = Math.floor(r() * 4) * Math.PI / 2, cs = Math.cos(yaw), sn = Math.sin(yaw);
        const c = L.center(x, z);
        const objs = [], boxes = [];
        let solidAny = false, fits = true;
        for (const [kind, ox, oz, iy = 0, opts] of spec) {
          const { obj, solid } = make(kind, opts);
          const wx = c.x + ox * cs + oz * sn, wz = c.z - ox * sn + oz * cs, a = yaw + iy;
          obj.position.set(wx, 0, wz); obj.rotation.y = a;
          if (solid) {
            const ca = Math.abs(Math.cos(a)), sa = Math.abs(Math.sin(a));
            const hx = (ca * solid[0] + sa * solid[1]) / 2, hz = (sa * solid[0] + ca * solid[1]) / 2;
            if (Math.abs(wx - c.x) + hx > HALF + 0.05 || Math.abs(wz - c.z) + hz > HALF + 0.05) { fits = false; break; }
            boxes.push(...spanBoxes(wx, wz, hx, hz));
            solidAny = true;
          }
          objs.push(obj);
        }
        if (!fits || (solidAny && !tryBlock([k]))) { unBox(boxes); continue; }
        for (const o of objs) { L.group.add(o); placed.push(o); } st.c++;
        used.add(k); centreTiles.add(k); n++;
      }
    }

    // 4) walk-over clutter
    if (kit.litter) for (const [x, z] of tiles) {
      if (!ok(x, z) || blocked.has(key(x, z)) || r() > kit.litterP) continue;
      const { obj } = make(kit.litter[Math.floor(r() * kit.litter.length)]);
      const c = L.center(x, z);
      obj.position.set(c.x + (r() - 0.5) * 1.2, 0, c.z + (r() - 0.5) * 1.2); obj.rotation.y = r() * 6.28;
      L.group.add(obj); placed.push(obj); st.l++;
    }

    // 5) hanging from the ceiling (indoors only, never in front of a lamp)
    if (kit.ceil && L.theme.ceiling !== null) for (const [x, z] of reg.inner) {
      if (lampTiles.has(key(x, z)) || r() > kit.ceilP) continue;
      const { obj } = make(kit.ceil[Math.floor(r() * kit.ceil.length)]);
      const c = L.center(x, z);
      obj.position.set(c.x, 0, c.z); obj.rotation.y = Math.floor(r() * 2) * Math.PI / 2;
      L.group.add(obj); placed.push(obj); st.x++;
    }
  }
  L.regionOf = region;
  mergeDecor(L, placed);
}

function shuffle(a, r) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

// Merge static set dressing into a few meshes per room and material.
function mergeDecor(L, objs) {
  const buckets = new Map();
  L.group.updateMatrixWorld(true);
  const region = L.regionOf;
  for (const o of objs) {
    if (!o.parent || o.userData.spin) continue;
    let mergeable = true;
    o.traverse((c) => { if (c.isLight || c.isSprite || c.isPoints || c.isLine || (c.isMesh && (Array.isArray(c.material) || c.morphTargetInfluences))) mergeable = false; });
    if (!mergeable) continue;
    const tx = Math.floor(o.position.x / T), tz = Math.floor(o.position.z / T);
    const reg = region ? region[tz * L.w + tx] : 0;
    // keep chunks small enough for frustum culling in big open areas
    const chunk = `${reg}:${Math.floor(tx / 12)},${Math.floor(tz / 12)}`;
    o.updateMatrixWorld(true);
    o.traverse((c) => {
      if (!c.isMesh) return;
      const g = c.geometry, vc = flatMat(c.material);
      const attrs = Object.keys(g.attributes).sort().join(',') + (vc ? ',color' : '');
      const m = vc ? vc.mat : c.material;
      const k = `${chunk}|${m.uuid}|${g.index ? 1 : 0}|${attrs}`;
      if (!buckets.has(k)) buckets.set(k, { mat: m, shadow: false, items: [] });
      const bk = buckets.get(k); bk.items.push([g, c.matrixWorld.clone(), vc ? c.material.color : null]); if (c.castShadow) bk.shadow = true;
    });
    o.parent.remove(o);
  }
  let meshes = 0;
  for (const b of buckets.values()) {
    const geos = b.items.map(([g, m, col]) => {
      const c = g.clone(); c.clearGroups(); c.applyMatrix4(m);
      if (col) { const n = c.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = col.r; a[i * 3 + 1] = col.g; a[i * 3 + 2] = col.b; } c.setAttribute('color', new THREE.BufferAttribute(a, 3)); }
      return c;
    });
    let merged = null;
    try { merged = geos.length > 1 ? mergeGeometries(geos, false) : geos[0]; } catch (e) { merged = null; }
    if (merged) {
      if (merged !== geos[0]) for (const g of geos) g.dispose();
      merged.userData.levelOwned = true;
      merged.computeBoundingSphere();
      addMerged(L, merged, b); meshes++;
    } else {
      for (const g of geos) { g.userData.levelOwned = true; addMerged(L, g, b); meshes++; }
    }
  }
  L.decorMeshes = (L.decorMeshes || 0) + meshes;
}

// Scenery entities (cribs, crates, desks from the map legend) never move or get used, so
// they are merged the same way. Each keeps a lightweight stand-in so scripts that look up
// its position still work.
export function mergeStaticEntities(g) {
  const L = g.level, objs = [];
  for (const e of g.entities) {
    const d = e.def;
    if (d.type !== 'prop' || e.interact || d.id || d.init || d.update || d.interact || !e.obj || e.pickup || e.mascot || !e.obj.parent) continue;
    let ok = true;
    e.obj.traverse((c) => { const u = c.userData; if (u.spin || u.signMat || u.light || u.glow || u.mascot || u.symMat || c.isLight) ok = false; });
    if (!ok) continue;
    const ph = new THREE.Object3D(); ph.position.copy(e.obj.position); ph.rotation.copy(e.obj.rotation); ph.scale.copy(e.obj.scale);
    L.group.add(ph);
    objs.push(e.obj); e.obj = ph;
  }
  if (objs.length) mergeDecor(L, objs);
}
// Plain coloured materials (paint, fabric, plastic...) share one vertex-coloured material per
// surface finish, so a room full of differently coloured toys and furniture is a few draw calls.
const FLAT = new Map();
function flatMat(m) {
  if (!m || m.map || m.emissiveMap || m.transparent || m.alphaMap || m.normalMap || m.bumpMap || m.vertexColors) return null;
  if (!(m.isMeshStandardMaterial) || (m.emissive && (m.emissive.r + m.emissive.g + m.emissive.b) * m.emissiveIntensity > 0.01)) return null;
  const phys = !!m.isMeshPhysicalMaterial;
  if (phys && (m.sheen > 0 || m.transmission > 0)) return null;
  const q = (v) => Math.round(v * 10) / 10;
  const k = `${phys ? 'p' : 's'}${q(m.roughness)}|${q(m.metalness)}|${phys ? q(m.clearcoat) + '|' + q(m.clearcoatRoughness) : ''}|${m.side}`;
  if (!FLAT.has(k)) {
    const o = { vertexColors: true, roughness: q(m.roughness), metalness: q(m.metalness), side: m.side };
    FLAT.set(k, phys ? new THREE.MeshPhysicalMaterial({ ...o, clearcoat: q(m.clearcoat), clearcoatRoughness: q(m.clearcoatRoughness) }) : new THREE.MeshStandardMaterial(o));
  }
  return { mat: FLAT.get(k) };
}
function addMerged(L, g, b) {
  const m = new THREE.Mesh(g, b.mat);
  m.castShadow = b.shadow; m.receiveShadow = true;
  m.matrixAutoUpdate = false; m.updateMatrix();
  m.userData.decor = true;
  L.group.add(m);
}
