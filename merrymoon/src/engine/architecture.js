// Architectural detail layered on top of the tile walls so rooms stop reading as plain boxes:
// skirting boards, chair rails, crown moulding, corner guards, ceiling beams, corridor ducts and
// pipe runs, plus wall fixtures (vents, conduit, outlets). Everything is merged into a handful of
// meshes per material so it stays cheap to draw.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { mulberry32 } from './util.js';

const T = 2.5;

class Batch {
  constructor() { this.geos = []; }
  box(w, h, d, x, y, z, ry = 0) {
    const g = new THREE.BoxGeometry(w, h, d);
    if (ry) g.rotateY(ry);
    g.translate(x, y, z);
    this.geos.push(g);
  }
  cyl(r, len, x, y, z, axis = 'x', seg = 10) {
    const g = new THREE.CylinderGeometry(r, r, len, seg);
    if (axis === 'x') g.rotateZ(Math.PI / 2); else if (axis === 'z') g.rotateX(Math.PI / 2);
    g.translate(x, y, z);
    this.geos.push(g);
  }
  mesh(mat, shadows = true) {
    if (!this.geos.length) return null;
    const m = new THREE.Mesh(mergeGeometries(this.geos, false), mat);
    m.castShadow = shadows; m.receiveShadow = true;
    for (const g of this.geos) g.dispose();
    return m;
  }
}

export function buildArchitecture(level) {
  const th = level.theme, H = level.H, r = mulberry32((th.wall?.seed || 1) * 977 + level.w);
  if (th.hedge) return buildOutdoor(level, r);
  const wall = (x, z) => level.isWall(x, z);
  const door = (x, z) => level.doorAt.has(level.key(x, z));
  const industrial = th.style === 'industrial';
  const trimColor = th.trimColor || (th.wall && th.wall.trim) || '#2a1a12';
  const trimMat = new THREE.MeshStandardMaterial({ color: trimColor, roughness: 0.45, metalness: industrial ? 0.4 : 0.05 });
  const ceilColor = new THREE.Color(th.beamColor || (th.ceiling && th.ceiling.opts && th.ceiling.opts.a) || '#3a3835').multiplyScalar(0.8);
  const beamMat = new THREE.MeshStandardMaterial({ color: ceilColor, roughness: 0.9 });
  const metalMat = new THREE.MeshStandardMaterial({ color: '#7c7f84', roughness: 0.38, metalness: 0.85 });
  const pipeMat = new THREE.MeshStandardMaterial({ color: th.pipeColor || '#5d6b5a', roughness: 0.5, metalness: 0.6 });
  const fixtureMat = new THREE.MeshStandardMaterial({ color: '#cfcac0', roughness: 0.6, metalness: 0.2 });

  const trim = new Batch(), beams = new Batch(), metal = new Batch(), pipes = new Batch(), fixtures = new Batch();
  const railY = H * 0.32; // matches the wainscot line painted into the wall texture
  const hasRail = !industrial && (th.wall?.panel !== false);

  // --- wall-face details ---
  const faces = [];
  for (let z = 0; z < level.h; z++) for (let x = 0; x < level.w; x++) {
    if (wall(x, z)) continue;
    // [dx,dz] points from this floor tile toward the neighbouring wall
    for (const [dx, dz] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) {
      if (!wall(x + dx, z + dz)) continue;
      faces.push({ x, z, dx, dz });
    }
  }
  for (const f of faces) {
    const cx = f.x * T + T / 2, cz = f.z * T + T / 2;
    const ex = cx + f.dx * T / 2, ez = cz + f.dz * T / 2; // point on the wall plane
    const along = f.dx !== 0 ? 'z' : 'x';
    const L = T + 0.04;
    const add = (b, h, d, y) => {
      const ox = ex - f.dx * d / 2, oz = ez - f.dz * d / 2;
      if (along === 'x') b.box(L, h, d, ox, y, oz); else b.box(d, h, L, ox, y, oz);
    };
    if (door(f.x + f.dx, f.z + f.dz)) continue;
    add(trim, 0.16, 0.03, 0.08);                 // skirting board
    add(trim, 0.03, 0.045, 0.165);               // skirting cap
    add(trim, 0.12, 0.05, H - 0.06);             // crown moulding
    add(trim, 0.05, 0.09, H - 0.15);             // crown step
    if (hasRail) add(trim, 0.05, 0.035, railY);  // chair rail
    // occasional wall fixtures
    const roll = r();
    const px = ex - f.dx * 0.02, pz = ez - f.dz * 0.02;
    const ry = f.dx !== 0 ? Math.PI / 2 : 0;
    const off = (r() - 0.5) * 1.2;
    const sx = along === 'x' ? off : 0, sz = along === 'z' ? off : 0;
    if (roll < 0.05) { // vent grille high on the wall
      fixtures.box(0.6, 0.3, 0.03, px + sx, H - 0.55, pz + sz, ry);
      for (let i = 0; i < 5; i++) metal.box(0.56, 0.02, 0.045, px + sx, H - 0.66 + i * 0.055, pz + sz, ry);
    } else if (roll < 0.09) { // power outlet + conduit up the wall
      fixtures.box(0.09, 0.13, 0.025, px + sx, 0.4, pz + sz, ry);
      metal.cyl(0.018, H - 0.5, px + sx - f.dx * 0.015, (H - 0.5) / 2 + 0.47, pz + sz - f.dz * 0.015, 'y', 6);
    } else if (roll < 0.12) { // light switch
      fixtures.box(0.08, 0.12, 0.02, px + sx, 1.25, pz + sz, ry);
    } else if (roll < 0.14 && industrial) { // electrical box
      metal.box(0.45, 0.6, 0.18, px + sx - f.dx * 0.08, 1.5, pz + sz - f.dz * 0.08, ry);
    }
  }

  // --- convex corner guards (where a wall pokes out into the room) ---
  for (let z = 0; z < level.h; z++) for (let x = 0; x < level.w; x++) {
    if (!wall(x, z)) continue;
    for (const [dx, dz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
      if (!wall(x + dx, z) && !wall(x, z + dz) && !wall(x + dx, z + dz)) {
        const px = x * T + (dx > 0 ? T : 0), pz = z * T + (dz > 0 ? T : 0);
        trim.box(0.09, H, 0.09, px, H / 2, pz);
      }
    }
  }

  // --- ceilings: beams across rooms, ducts and pipes along corridors ---
  if (th.ceiling !== null) {
    for (let z = 0; z < level.h; z++) for (let x = 0; x < level.w; x++) {
      if (wall(x, z)) continue;
      const x0 = x * T, z0 = z * T, cx = x0 + T / 2, cz = z0 + T / 2;
      const corrZ = wall(x - 1, z) && wall(x + 1, z) && !door(x, z); // corridor running along z
      const corrX = wall(x, z - 1) && wall(x, z + 1) && !door(x, z);
      if (corrZ || corrX) {
        // rectangular duct on one side, two pipes on the other, hangers every tile
        const a = corrZ ? 'z' : 'x';
        const side = ((x * 7 + z * 3) % 2) ? 1 : -1;
        const dOff = side * 0.55, pOff = -side * 0.75;
        if (a === 'z') {
          metal.box(0.55, 0.32, T, cx + dOff, H - 0.28, cz);
          metal.box(0.62, 0.38, 0.06, cx + dOff, H - 0.28, z0 + 0.02);
          pipes.cyl(0.06, T, cx + pOff, H - 0.22, cz, 'z');
          pipes.cyl(0.04, T, cx + pOff + side * 0.16, H - 0.3, cz, 'z');
          metal.box(0.025, 0.25, 0.025, cx + pOff, H - 0.1, cz);
        } else {
          metal.box(T, 0.32, 0.55, cx, H - 0.28, cz + dOff);
          metal.box(0.06, 0.38, 0.62, x0 + 0.02, H - 0.28, cz + dOff);
          pipes.cyl(0.06, T, cx, H - 0.22, cz + pOff, 'x');
          pipes.cyl(0.04, T, cx, H - 0.3, cz + pOff + side * 0.16, 'x');
          metal.box(0.025, 0.25, 0.025, cx, H - 0.1, cz + pOff);
        }
        continue;
      }
      // beams every second tile line where both sides are open floor
      if (x % 2 === 0 && !wall(x - 1, z)) beams.box(0.22, 0.28, T + 0.01, x0, H - 0.14, cz);
      if (z % 2 === 0 && !wall(x, z - 1)) beams.box(T + 0.01, 0.2, 0.18, cx, H - 0.1, z0);
    }
  }

  const g = level.group;
  for (const [b, m, sh] of [[trim, trimMat, false], [beams, beamMat, true], [metal, metalMat, true], [pipes, pipeMat, true], [fixtures, fixtureMat, false]]) {
    const mesh = b.mesh(m, sh);
    if (mesh) g.add(mesh);
  }
}

// Outdoors (Chapter 7): low stone kerbs along the hedges and fence posts.
function buildOutdoor(level, r) {
  const kerb = new Batch(), posts = new Batch();
  const wall = (x, z) => level.isWall(x, z);
  for (let z = 0; z < level.h; z++) for (let x = 0; x < level.w; x++) {
    if (wall(x, z)) continue;
    for (const [dx, dz] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) {
      if (!wall(x + dx, z + dz) || level.char(x + dx, z + dz) === '%') continue;
      const ex = x * T + T / 2 + dx * T / 2, ez = z * T + T / 2 + dz * T / 2;
      if (dx === 0) kerb.box(T + 0.3, 0.22, 0.3, ex, 0.11, ez - dz * 0.15); else kerb.box(0.3, 0.22, T + 0.3, ex - dx * 0.15, 0.11, ez);
      if (r() < 0.18) posts.box(0.1, 1.1, 0.1, ex - dx * 0.25, 0.55, ez - dz * 0.25);
    }
  }
  const stone = new THREE.MeshStandardMaterial({ color: '#6d6a66', roughness: 0.95 });
  const iron = new THREE.MeshStandardMaterial({ color: '#1c1c1e', roughness: 0.5, metalness: 0.8 });
  const a = kerb.mesh(stone, false), b = posts.mesh(iron, true);
  if (a) level.group.add(a);
  if (b) level.group.add(b);
}
