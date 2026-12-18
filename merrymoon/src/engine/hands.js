// v1.6: the player's body.
//  - First person: two skinned hands (articulated fingers, nails, knuckles, tendons) in jacket
//    sleeves, a real flashlight in the right hand (the beam comes out of its lens), a wristwatch
//    on the left. Arms are solved with two-bone IK from the shoulders, and every pose is reached
//    through springs, so motion stays organic.
//  - The view model is built at full scale but drawn shrunk by S and pulled toward the eye.
//    It looks identical on screen but always sits inside the player's collision radius, so it
//    never pokes through walls.
//  - A full body (Riley) exists only for shadows: it lives on its own layer, which the main
//    camera never draws. So you only ever see your hands, but lamps throw your shadow.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { fabricBump } from './textures.js';
import { clamp, damp } from './util.js';

export const SHADOW_LAYER = 1;
const S = 0.25; // view model scale
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0);
const ease = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
const seg = (t, a, b) => ease((t - a) / (b - a));

// ---------------------------------------------------------------- textures
function ctex(w, h, draw, srgb = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  return t;
}
function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
let _skin;
function skinTextures() {
  if (_skin) return _skin;
  const R = rng(91);
  // mottling: faint blotches, redder and bluer patches, a few freckles
  const map = ctex(256, 256, (x, w, h) => {
    x.fillStyle = '#f4f0ee'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) {
      const r = 4 + R() * 22, px = R() * w, py = R() * h;
      const g = x.createRadialGradient(px, py, 0, px, py, r);
      const c = R() < 0.5 ? '200,120,110' : R() < 0.5 ? '150,140,170' : '255,230,215';
      g.addColorStop(0, `rgba(${c},${0.05 + R() * 0.08})`); g.addColorStop(1, `rgba(${c},0)`);
      x.fillStyle = g; x.fillRect(px - r, py - r, r * 2, r * 2);
    }
    for (let i = 0; i < 60; i++) { x.fillStyle = `rgba(140,90,60,${0.15 + R() * 0.2})`; x.beginPath(); x.arc(R() * w, R() * h, 0.6 + R() * 1.2, 0, 7); x.fill(); }
    // faint bluish veins and fine darker creases
    x.lineCap = 'round';
    for (let i = 0; i < 14; i++) {
      let px = R() * w, py = R() * h, a = R() * 6.3;
      x.strokeStyle = `rgba(110,120,160,${0.06 + R() * 0.06})`; x.lineWidth = 1.5 + R() * 2.5;
      x.beginPath(); x.moveTo(px, py);
      for (let k = 0; k < 6; k++) { a += (R() - 0.5) * 0.8; px += Math.cos(a) * 10; py += Math.sin(a) * 10; x.lineTo(px, py); }
      x.stroke();
    }
    for (let i = 0; i < 120; i++) { const px = R() * w, py = R() * h, a = R() * 6.3, l = 3 + R() * 7; x.strokeStyle = `rgba(120,70,55,${0.05 + R() * 0.07})`; x.lineWidth = 0.6; x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l); x.stroke(); }
  });
  // pores and fine creases for the bump map
  const bump = ctex(256, 256, (x, w, h) => {
    x.fillStyle = '#808080'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 9000; i++) { const v = R() < 0.5 ? 60 : 170; x.fillStyle = `rgba(${v},${v},${v},${0.25 + R() * 0.3})`; x.fillRect(R() * w, R() * h, 1, 1); }
    x.strokeStyle = 'rgba(70,70,70,0.25)'; x.lineWidth = 0.8;
    for (let i = 0; i < 90; i++) { const px = R() * w, py = R() * h, a = R() * 3; x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * 14, py + Math.sin(a) * 14); x.stroke(); }
  }, false);
  _skin = { map, bump };
  return _skin;
}
function knurlTexture() {
  return ctex(128, 128, (x, w, h) => {
    x.fillStyle = '#777'; x.fillRect(0, 0, w, h);
    x.strokeStyle = '#222'; x.lineWidth = 2.2;
    for (let i = -w; i < w * 2; i += 8) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + h, h); x.stroke(); x.beginPath(); x.moveTo(i, h); x.lineTo(i + h, 0); x.stroke(); }
  }, false);
}
function watchDial() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  t.userData.draw = () => {
    const x = c.getContext('2d'), now = new Date();
    x.fillStyle = '#141618'; x.fillRect(0, 0, 128, 128);
    x.translate(64, 64);
    for (let i = 0; i < 12; i++) { x.save(); x.rotate(i * Math.PI / 6); x.fillStyle = i % 3 ? '#b8c8b0' : '#e8f4d8'; x.fillRect(-2, -58, 4, i % 3 ? 9 : 14); x.restore(); }
    const hand = (a, len, wdt, col) => { x.save(); x.rotate(a); x.fillStyle = col; x.fillRect(-wdt / 2, -len, wdt, len + 8); x.restore(); };
    const m = now.getMinutes(), hr = now.getHours() % 12;
    hand((hr + m / 60) * Math.PI / 6, 32, 6, '#e8f4d8');
    hand(m * Math.PI / 30, 48, 4, '#e8f4d8');
    x.fillStyle = '#c03020'; x.beginPath(); x.arc(0, 0, 4, 0, 7); x.fill();
    x.setTransform(1, 0, 0, 1, 0, 0);
    t.needsUpdate = true;
  };
  t.userData.draw();
  return t;
}
function cassetteLabel() {
  return ctex(256, 160, (x, w, h) => {
    x.fillStyle = '#2a2622'; x.fillRect(0, 0, w, h);
    x.fillStyle = '#efe6d0'; x.fillRect(14, 12, w - 28, 92);
    x.fillStyle = '#c83a2a'; x.fillRect(14, 26, w - 28, 10);
    x.fillStyle = '#333'; x.font = 'italic 22px Georgia'; x.fillText('Merrymoon', 26, 64); x.font = '14px monospace'; x.fillText('SIDE A   C-60', 26, 90);
    x.fillStyle = '#111'; x.fillRect(64, 112, 128, 34);
    x.fillStyle = '#444'; x.beginPath(); x.arc(92, 129, 12, 0, 7); x.arc(164, 129, 12, 0, 7); x.fill();
  });
}
function paperTex() {
  const R = rng(7);
  return ctex(256, 330, (x, w, h) => {
    x.fillStyle = '#ebe3cc'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 30; i++) { const g = x.createRadialGradient(R() * w, R() * h, 0, R() * w, R() * h, 40); g.addColorStop(0, 'rgba(150,120,70,0.08)'); g.addColorStop(1, 'rgba(150,120,70,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); }
    x.strokeStyle = 'rgba(90,120,170,0.35)'; x.lineWidth = 1;
    for (let y = 40; y < h - 10; y += 16) { x.beginPath(); x.moveTo(10, y); x.lineTo(w - 10, y); x.stroke(); }
    x.strokeStyle = 'rgba(40,40,60,0.75)'; x.lineWidth = 1.4;
    for (let y = 36; y < h - 30; y += 16) {
      let px = 18 + R() * 6; const end = w - 20 - R() * (y > h - 80 ? 120 : 30);
      x.beginPath(); x.moveTo(px, y);
      while (px < end) { px += 3 + R() * 5; x.lineTo(px, y - R() * 6); if (R() < 0.12) { px += 6; x.moveTo(px, y); } }
      x.stroke();
    }
    x.fillStyle = 'rgba(120,80,40,0.12)'; x.beginPath(); x.arc(w * 0.75, h * 0.2, 26, 0, 7); x.fill();
  });
}

// ---------------------------------------------------------------- geometry helpers
// Tapered capsule from z=0 (radius r0) to z=-len (radius r1), extending along -Z.
function taper(r0, r1, len, radial = 12, cap = 5) {
  const pts = [];
  for (let i = 0; i <= cap; i++) { const a = -Math.PI / 2 + (i / cap) * Math.PI / 2; pts.push(new THREE.Vector2(Math.max(1e-4, r0 * Math.cos(a)), r0 * Math.sin(a))); }
  for (let i = 0; i <= cap; i++) { const a = (i / cap) * Math.PI / 2; pts.push(new THREE.Vector2(Math.max(1e-4, r1 * Math.cos(a)), len + r1 * Math.sin(a))); }
  const g = new THREE.LatheGeometry(pts, radial);
  g.rotateX(-Math.PI / 2); // +Y -> -Z
  return g;
}
// Box with rounded edges (corners pushed onto spheres around an inner box).
function roundBox(w, h, d, r, seg = 4) {
  const g = new THREE.BoxGeometry(w, h, d, seg * 2, seg * 2, seg * 2);
  const p = g.attributes.position, v = new THREE.Vector3(), c = new THREE.Vector3();
  const ix = w / 2 - r, iy = h / 2 - r, iz = d / 2 - r;
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    c.set(clamp(v.x, -ix, ix), clamp(v.y, -iy, iy), clamp(v.z, -iz, iz));
    const dlt = v.clone().sub(c);
    if (dlt.lengthSq() > 1e-10) v.copy(c).add(dlt.setLength(r));
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
}
function clean(g) {
  g = g.index ? g : g;
  for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
  if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
  if (!g.index) { const n = g.attributes.position.count, a = new Uint32Array(n); for (let i = 0; i < n; i++) a[i] = i; g.setIndex(new THREE.BufferAttribute(a, 1)); }
  return g;
}
function merged(list) { return mergeGeometries(list.map(clean), false); }
function place(g, pos, rot, scl) {
  const o = new THREE.Object3D();
  if (pos) o.position.copy(pos);
  if (rot) o.rotation.set(rot[0], rot[1], rot[2]);
  if (scl) o.scale.set(scl[0], scl[1], scl[2]);
  o.updateMatrix(); g.applyMatrix4(o.matrix); return g;
}

// Collects rigid / two-bone-blended parts into one skinned geometry with vertex colours.
class SkinGeo {
  constructor() { this.parts = []; }
  // matrix: part -> hand space at bind. bone/parent indices. blend(vLocal) -> parent weight.
  add(geo, matrix, bone, color, parent = -1, blend = null) {
    const g = clean(geo.clone());
    const n = g.attributes.position.count;
    const si = new Uint16Array(n * 4), sw = new Float32Array(n * 4), col = new Float32Array(n * 3);
    const c = new THREE.Color(color), v = new THREE.Vector3();
    for (let i = 0; i < n; i++) {
      v.fromBufferAttribute(g.attributes.position, i);
      const wp = parent >= 0 && blend ? clamp(blend(v), 0, 1) : 0;
      si[i * 4] = bone; sw[i * 4] = 1 - wp; si[i * 4 + 1] = parent >= 0 ? parent : 0; sw[i * 4 + 1] = wp;
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    g.applyMatrix4(matrix);
    g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4));
    g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    this.parts.push(g);
  }
  build() { return mergeGeometries(this.parts, false); }
}

// ---------------------------------------------------------------- hand
const FL_ANGLE = -Math.PI / 2; // fist round the barrel, lens out past the little finger, thumb on the tail switch
const FINGERS = [ // x (right hand, palm down, thumb at -x), knuckle z, segment lengths, radius
  { x: -0.031, z: -0.094, len: [0.046, 0.027, 0.022], r: 0.0103 },
  { x: -0.010, z: -0.098, len: [0.050, 0.031, 0.024], r: 0.0106 },
  { x: 0.011, z: -0.095, len: [0.047, 0.029, 0.023], r: 0.0101 },
  { x: 0.030, z: -0.086, len: [0.037, 0.021, 0.019], r: 0.0090 },
];
const SKIN = '#c4977d', SKIN_PALM = '#d8a690', SKIN_KNUCKLE = '#b57f6c', SKIN_TIP = '#cf9282', NAIL = '#dcbcb2', NAIL_TIP = '#efe2d6';

function buildHand(skinMat) {
  const bones = [];
  const bone = (parent, pos, quat) => { const b = new THREE.Bone(); b.position.copy(pos); if (quat) b.quaternion.copy(quat); if (parent) parent.add(b); bones.push(b); return b; };
  const wrist = bone(null, V(0, 0, 0));
  const fingers = [];
  for (const f of FINGERS) {
    const b0 = bone(wrist, V(f.x, 0, f.z));
    const b1 = bone(b0, V(0, 0, -f.len[0]));
    const b2 = bone(b1, V(0, 0, -f.len[1]));
    fingers.push([b0, b1, b2]);
  }
  // thumb: base on the index side, pointing forward/out/down
  const tq = new THREE.Quaternion().setFromUnitVectors(V(0, 0, -1), V(-0.62, -0.32, -0.72).normalize());
  const t0 = bone(wrist, V(-0.026, -0.012, -0.022), tq);
  const t1 = bone(t0, V(0, 0, -0.042));
  const t2 = bone(t1, V(0, 0, -0.032));
  const thumb = [t0, t1, t2];
  wrist.updateMatrixWorld(true);
  const idx = (b) => bones.indexOf(b);
  const SG = new SkinGeo();
  const M = (b, extra) => { const m = b.matrixWorld.clone(); if (extra) m.multiply(extra); return m; };
  const T = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z);
  const ident = new THREE.Matrix4();

  // palm (with a fuller heel and thumb muscle), back-of-hand knuckles and tendons, wrist
  SG.add(place(roundBox(0.084, 0.028, 0.098, 0.012, 3), V(0, 0, -0.05)), ident, 0, SKIN);
  SG.add(place(new THREE.SphereGeometry(0.026, 16, 12), V(-0.022, -0.008, -0.032), null, [1, 0.62, 1.45]), ident, 0, SKIN_PALM);
  SG.add(place(new THREE.SphereGeometry(0.022, 14, 10), V(0.024, -0.008, -0.03), null, [1, 0.55, 1.5]), ident, 0, SKIN_PALM);
  SG.add(place(new THREE.SphereGeometry(0.036, 16, 12), V(0, -0.004, -0.008), null, [1.2, 0.55, 0.9]), ident, 0, SKIN);
  for (const f of FINGERS) {
    SG.add(place(new THREE.SphereGeometry(f.r * 1.15, 12, 10), V(f.x, 0.007, f.z + 0.004), null, [1, 0.8, 1]), ident, 0, SKIN_KNUCKLE);
    const tl = Math.hypot(f.x * 0.6, f.z + 0.01);
    const ten = place(taper(0.0026, 0.0026, tl - 0.01, 6, 2), V(f.x * 0.4, 0.0125, -0.008));
    ten.applyMatrix4(new THREE.Matrix4().makeRotationY(Math.atan2(-(f.x * 0.6), 1) * 0.6));
    SG.add(ten, ident, 0, SKIN);
  }
  // wrist and forearm stub (disappears into the cuff)
  SG.add(place(taper(0.024, 0.026, 0.11, 16, 4), V(0, -0.002, 0.1), null, [1.12, 0.78, 1]), ident, 0, SKIN);
  // fingers: tapered segments, joint blending, knuckle creases, nails
  fingers.forEach((chain, fi) => {
    const f = FINGERS[fi];
    chain.forEach((b, k) => {
      const len = f.len[k], r0 = f.r * (1 - k * 0.1), r1 = f.r * (1 - (k + 1) * 0.1) * (k === 2 ? 0.92 : 1);
      const g = taper(r0, r1, len, 12, 4);
      g.scale(1, 0.9, 1);
      const parent = k === 0 ? 0 : idx(chain[k - 1]);
      SG.add(g, M(b), idx(b), k === 2 ? SKIN_TIP : SKIN, parent, (v) => 0.5 * (1 - (-v.z) / (r0 * 1.3)));
      if (k > 0) SG.add(place(new THREE.SphereGeometry(r0 * 1.02, 10, 8), null, null, [1, 0.9, 1]), M(b), idx(b), SKIN_KNUCKLE, parent, () => 0.5);
      if (k === 2) {
        const nail = place(roundBox(r1 * 1.5, 0.0024, len * 0.62, 0.0011, 2), V(0, r1 * 0.78, -len * 0.62), [-0.06, 0, 0]);
        SG.add(nail, M(b), idx(b), NAIL);
        SG.add(place(roundBox(r1 * 1.45, 0.0022, 0.0035, 0.001, 1), V(0, r1 * 0.72, -len * 0.98)), M(b), idx(b), NAIL_TIP);
      }
    });
  });
  thumb.forEach((b, k) => {
    const len = [0.042, 0.032, 0.028][k], r0 = [0.016, 0.0112, 0.0104][k], r1 = [0.012, 0.0106, 0.0094][k];
    const g = taper(r0, r1, len, 12, 4); g.scale(1, 0.88, 1);
    SG.add(g, M(b), idx(b), k === 0 ? SKIN_PALM : SKIN, k === 0 ? 0 : idx(thumb[k - 1]), (v) => 0.5 * (1 - (-v.z) / (r0 * 1.5)));
    if (k === 2) SG.add(place(roundBox(0.0145, 0.0026, 0.017, 0.0012, 2), V(0, 0.0078, -0.017), [-0.06, 0, 0]), M(b), idx(b), NAIL);
  });

  const geo = SG.build();
  const mesh = new THREE.SkinnedMesh(geo, skinMat);
  mesh.add(wrist);
  mesh.bind(new THREE.Skeleton(bones));
  mesh.frustumCulled = false;
  return { mesh, fingers, thumb, tq };
}

// curls: [thumb, index, middle, ring, pinky] 0..1; spread; thumbOpp 0..1
function applyFingers(h, f, spread = 0, opp = 0.5) {
  const fj = [1.28, 1.62, 1.08];
  h.fingers.forEach((chain, i) => {
    const c = f[i + 1];
    chain[0].rotation.set(-c * fj[0], (i - 1.5) * -0.07 * spread * (1 - c), 0);
    chain[1].rotation.x = -c * fj[1];
    chain[2].rotation.x = -c * fj[2] * (0.7 + 0.3 * c);
  });
  const tc = f[0];
  // opposition swings the thumb in under the palm; curl bends it across
  h.thumb[0].quaternion.copy(h.tq).premultiply(new THREE.Quaternion().setFromAxisAngle(V(0, 0, 1), opp * 0.55)).multiply(new THREE.Quaternion().setFromAxisAngle(V(0.3, 1, 0).normalize(), -tc * 0.35));
  h.thumb[1].rotation.set(0, -tc * 0.75, 0);
  h.thumb[2].rotation.set(0, -tc * 0.95, 0);
}

// ---------------------------------------------------------------- sleeve
function sleeveGeo(len, rA, rB, cuff, seed) {
  const R = rng(seed);
  const n = 34, pts = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n, y = u * len;
    let r = rA + (rB - rA) * u;
    if (cuff && u > 0.86) r = rB * 1.08; // ribbed cuff band
    pts.push(new THREE.Vector2(r, y));
  }
  pts.unshift(new THREE.Vector2(0.001, 0)); pts.push(new THREE.Vector2(0.001, len));
  const g = new THREE.LatheGeometry(pts, 26);
  // fabric folds: bunched rings near the wrist, long creases along the arm
  const p = g.attributes.position, v = new THREE.Vector3();
  const ph = [R() * 6, R() * 6, R() * 6];
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const u = v.y / len, a = Math.atan2(v.z, v.x), rr = Math.hypot(v.x, v.z);
    if (rr < 0.002) continue;
    let d = 0.0028 * Math.sin(a * 3 + ph[0] + u * 4) + 0.0018 * Math.sin(a * 5 + ph[1] - u * 7);
    if (cuff && u > 0.55 && u < 0.86) d += 0.0045 * Math.max(0, Math.sin(u * 55 + a * 0.8 + ph[2]));
    if (cuff && u > 0.86) d += 0.0012 * Math.sin(a * 40);
    const k = (rr + d) / rr;
    p.setXYZ(i, v.x * k, v.y, v.z * k);
  }
  g.computeVertexNormals();
  return g;
}

// ---------------------------------------------------------------- props held in the hands
function buildFlashlight() {
  const g = new THREE.Group();
  const body = new THREE.MeshPhysicalMaterial({ color: '#1b1c1f', roughness: 0.42, metalness: 0.75, clearcoat: 0.35, clearcoatRoughness: 0.4, bumpMap: knurlTexture(), bumpScale: 1.2 });
  const smooth = new THREE.MeshPhysicalMaterial({ color: '#202124', roughness: 0.3, metalness: 0.8, clearcoat: 0.4 });
  const chrome = new THREE.MeshStandardMaterial({ color: '#d8d8d8', roughness: 0.12, metalness: 1 });
  const rubber = new THREE.MeshStandardMaterial({ color: '#111', roughness: 0.85 });
  body.map = null;
  const prof = (arr) => arr.map(([r, z]) => new THREE.Vector2(r, z));
  const lathe = (pts, m, seg = 28) => { const ge = new THREE.LatheGeometry(prof(pts), seg); ge.rotateX(Math.PI / 2); /* profile y -> z */ const me = new THREE.Mesh(ge, m); g.add(me); return me; };
  // knurled barrel
  const bar = lathe([[0.001, 0.058], [0.0168, 0.058], [0.0168, -0.044], [0.001, -0.044]], body);
  bar.geometry.attributes.uv.array.forEach((v, i, a) => { a[i] = v * (i % 2 ? 6 : 3); });
  // tail cap with rubber switch, head, bezel
  lathe([[0.001, 0.084], [0.0155, 0.084], [0.0172, 0.078], [0.0172, 0.058], [0.0165, 0.056]], smooth);
  lathe([[0.001, 0.0905], [0.006, 0.0905], [0.0105, 0.087], [0.0112, 0.083], [0.001, 0.083]], rubber, 18);
  lathe([[0.0165, -0.044], [0.0168, -0.05], [0.021, -0.07], [0.0232, -0.074], [0.0232, -0.094], [0.001, -0.094]], smooth);
  for (let i = 0; i < 6; i++) { const fin = new THREE.Mesh(new THREE.BoxGeometry(0.003, 0.0035, 0.018), smooth); const a = (i / 6) * Math.PI * 2; fin.position.set(Math.cos(a) * 0.0232, Math.sin(a) * 0.0232, -0.083); fin.rotation.z = a; g.add(fin); }
  lathe([[0.0225, -0.093], [0.0248, -0.094], [0.0248, -0.1], [0.0215, -0.101]], chrome);
  // reflector and lens
  const refl = new THREE.Mesh(new THREE.ConeGeometry(0.02, 0.012, 24, 1, true), chrome); refl.rotation.x = Math.PI / 2; refl.position.z = -0.094; g.add(refl);
  const lensMat = new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#fff3d8', emissiveIntensity: 0, roughness: 0.05, transparent: true, opacity: 0.85 });
  const lens = new THREE.Mesh(new THREE.CircleGeometry(0.021, 24), lensMat); lens.position.z = -0.0995; lens.rotation.y = Math.PI; g.add(lens);
  // pocket clip and side switch
  const clip = new THREE.Mesh(roundBox(0.006, 0.0018, 0.05, 0.0008, 1), chrome); clip.position.set(0, 0.0182, 0.035); g.add(clip);
  const sw = new THREE.Mesh(roundBox(0.009, 0.004, 0.012, 0.0018, 2), rubber); sw.position.set(0, 0.017, -0.03); g.add(sw);
  g.userData = { lens, lensMat, switch: sw };
  return g;
}

function buildRecorder() {
  const g = new THREE.Group();
  const plastic = new THREE.MeshPhysicalMaterial({ color: '#2e2f31', roughness: 0.55, clearcoat: 0.2 });
  const silver = new THREE.MeshStandardMaterial({ color: '#a8aaae', roughness: 0.35, metalness: 0.8 });
  const glass = new THREE.MeshPhysicalMaterial({ color: '#0d0d10', roughness: 0.05, transparent: true, opacity: 0.55, clearcoat: 1 });
  const b = new THREE.Mesh(roundBox(0.072, 0.11, 0.028, 0.006, 3), plastic); g.add(b);
  const face = new THREE.Mesh(roundBox(0.064, 0.058, 0.004, 0.002, 2), silver); face.position.set(0, -0.022, 0.014); g.add(face);
  // speaker grille holes
  const holeM = new THREE.MeshStandardMaterial({ color: '#0a0a0a', roughness: 0.9 });
  const holeG = new THREE.CylinderGeometry(0.0016, 0.0016, 0.002, 6);
  const parts = [];
  for (let r = 0; r < 5; r++) for (let c = 0; c < 8; c++) parts.push(place(holeG.clone(), V(-0.0245 + c * 0.007, -0.04 + r * 0.007, 0.0162), [Math.PI / 2, 0, 0]));
  g.add(new THREE.Mesh(merged(parts), holeM));
  // cassette window with tape and turning reels
  const tape = new THREE.Mesh(new THREE.PlaneGeometry(0.058, 0.036), new THREE.MeshStandardMaterial({ map: cassetteLabel(), roughness: 0.6 }));
  tape.position.set(0, 0.026, 0.0135); g.add(tape);
  const reels = [];
  for (const x of [-0.013, 0.013]) {
    const rl = new THREE.Group(); rl.position.set(x, 0.022, 0.0145);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.0048, 0.0048, 0.002, 6), new THREE.MeshStandardMaterial({ color: '#eee', roughness: 0.4 }));
    hub.rotation.x = Math.PI / 2; rl.add(hub);
    for (let k = 0; k < 3; k++) { const sp = new THREE.Mesh(new THREE.BoxGeometry(0.0012, 0.006, 0.0022), holeM); sp.rotation.z = (k / 3) * Math.PI * 2; rl.add(sp); }
    g.add(rl); reels.push(rl);
  }
  const win = new THREE.Mesh(roundBox(0.06, 0.04, 0.002, 0.0009, 1), glass); win.position.set(0, 0.026, 0.0158); g.add(win);
  // piano keys on top
  const keyCols = ['#b03028', '#d8d8d8', '#d8d8d8', '#d8d8d8'];
  const keys = keyCols.map((col, i) => { const k = new THREE.Mesh(roundBox(0.013, 0.008, 0.016, 0.002, 2), new THREE.MeshStandardMaterial({ color: col, roughness: 0.4 })); k.position.set(-0.024 + i * 0.016, 0.058, 0); g.add(k); return k; });
  const led = new THREE.Mesh(new THREE.SphereGeometry(0.0022, 8, 6), new THREE.MeshStandardMaterial({ color: '#300', emissive: '#ff2010', emissiveIntensity: 0 })); led.position.set(0.027, 0.045, 0.0145); g.add(led);
  g.userData = { reels, play: keys[1], led };
  return g;
}

function buildCassette() {
  const g = new THREE.Group();
  const shell = new THREE.Mesh(roundBox(0.1, 0.064, 0.012, 0.002, 2), new THREE.MeshPhysicalMaterial({ color: '#2a2622', roughness: 0.45, clearcoat: 0.3 }));
  g.add(shell);
  const lbl = new THREE.Mesh(new THREE.PlaneGeometry(0.094, 0.058), new THREE.MeshStandardMaterial({ map: cassetteLabel(), roughness: 0.6 }));
  lbl.position.z = 0.0062; g.add(lbl);
  return g;
}

function buildPaper() {
  const geo = new THREE.PlaneGeometry(0.2, 0.26, 10, 12);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, -0.012 * Math.cos(x * 12) + 0.006 * Math.sin(y * 9 + x * 4) + (y > 0.11 ? (y - 0.11) * 0.25 : 0)); }
  geo.computeVertexNormals();
  return new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: paperTex(), roughness: 0.92, side: THREE.DoubleSide }));
}

// ---------------------------------------------------------------- shadow body
function buildBody() {
  const m = new THREE.MeshBasicMaterial({ color: '#000' });
  const root = new THREE.Group();
  const add = (parent, geo, x, y, z) => { const me = new THREE.Mesh(geo, m); me.position.set(x, y, z); me.castShadow = true; me.receiveShadow = false; me.layers.set(SHADOW_LAYER); parent.add(me); return me; };
  const piv = (parent, x, y, z) => { const p = new THREE.Group(); p.position.set(x, y, z); parent.add(p); return p; };
  const cap = (r, l) => new THREE.CapsuleGeometry(r, l, 4, 10);
  const hips = piv(root, 0, 0.95, 0);
  add(hips, cap(0.15, 0.12), 0, 0.02, 0).scale.set(1.1, 1, 0.7);
  const chest = piv(hips, 0, 0.1, 0);
  add(chest, cap(0.17, 0.3), 0, 0.27, 0).scale.set(1.12, 1, 0.65);
  add(chest, cap(0.05, 0.06), 0, 0.53, 0);
  const head = add(chest, new THREE.SphereGeometry(0.105, 14, 10), 0, 0.66, 0.02); head.scale.set(0.9, 1.1, 1);
  const arms = [], legs = [];
  for (const s of [-1, 1]) {
    const sh = piv(chest, s * 0.21, 0.45, 0);
    add(sh, cap(0.05, 0.22), 0, -0.14, 0);
    arms.push(sh);
    const hip = piv(hips, s * 0.1, -0.02, 0);
    add(hip, cap(0.075, 0.34), 0, -0.22, 0);
    const knee = piv(hip, 0, -0.44, 0);
    add(knee, cap(0.055, 0.34), 0, -0.21, 0);
    add(knee, new THREE.BoxGeometry(0.1, 0.07, 0.24), 0, -0.45, -0.05);
    legs.push({ hip, knee });
  }
  root.userData = { hips, chest, arms, legs };
  root.traverse((o) => { o.layers.set(SHADOW_LAYER); });
  return root;
}

// ---------------------------------------------------------------- the rig
export class Hands {
  constructor(game) {
    this.g = game;
    this.cam = game.camera;
    const tex = skinTextures();
    // Skin, not plastic: soft low specular, no clearcoat, finer pores, a red velvet sheen at the
    // edges, and wrap lighting that bleeds warm red into the shadow side (light scattering
    // under the skin, the way real hands glow at the edges under a torch).
    this.skinMat = new THREE.MeshPhysicalMaterial({ color: '#ffffff', vertexColors: true, map: tex.map, bumpMap: tex.bump, bumpScale: 0.7, roughness: 0.66, specularIntensity: 0.32, specularColor: new THREE.Color('#ffe6dc'), sheen: 0.55, sheenRoughness: 0.85, sheenColor: new THREE.Color('#d0604a').multiplyScalar(0.3) });
    this.skinMat.onBeforeCompile = (sh) => {
      sh.fragmentShader = sh.fragmentShader.replace('#include <lights_physical_pars_fragment>', THREE.ShaderChunk.lights_physical_pars_fragment.replace(
        'vec3 irradiance = dotNL * directLight.color;',
        `vec3 irradiance = dotNL * directLight.color;
        float sssNL = saturate((dot(geometryNormal, directLight.direction) + 0.5) / 1.5);
        reflectedLight.directDiffuse += (sssNL * sssNL - dotNL * 0.6) * max(0.0, 1.0 - dotNL) * directLight.color * vec3(0.5, 0.13, 0.07) * BRDF_Lambert(material.diffuseColor);`));
    };
    this.skinMat.customProgramCacheKey = () => 'handskin';
    const fb = fabricBump();
    this.sleeveMat = new THREE.MeshPhysicalMaterial({ color: '#3d4436', roughness: 0.92, sheen: 0.25, sheenRoughness: 0.8, sheenColor: new THREE.Color('#58604e'), bumpMap: fb, bumpScale: 1.4 });
    this.root = new THREE.Group();
    this.root.scale.setScalar(S);
    this.cam.add(this.root);
    this.arms = { R: this.buildArm(1), L: this.buildArm(-1) };
    // flashlight in the right fist (lens toward the index side)
    this.flash = buildFlashlight();
    // diagonal palm grip: the barrel runs from the heel of the hand out past the thumb-index web,
    // so the beam points roughly along the forearm like a real held torch
    this.flash.rotation.y = FL_ANGLE;
    // held near the tail: the fist sits behind/right of the torch and the barrel runs out ahead
    // past the thumb, instead of the back half poking out toward the camera
    // A right fist seen from behind: knuckles to the right, fingers wrapped round the barrel from
    // the right, the head sticking out ahead past the little finger and the thumb resting on the
    // tail switch nearest the player (so a click is a real thumb press).
    this.flash.position.set(0.062, -0.034, -0.068);
    this.arms.R.hand.add(this.flash);
    // left wrist: watch
    this.watch = this.buildWatch(); this.arms.L.handMesh.add(this.watch);
    this.recorder = buildRecorder(); this.recorder.visible = false; this.arms.L.hand.add(this.recorder);
    this.recorder.position.set(0.0, -0.03, -0.075); this.recorder.rotation.set(-Math.PI / 2 + 0.25, 0, Math.PI);
    this.cassette = buildCassette(); this.cassette.visible = false; this.arms.L.hand.add(this.cassette);
    this.cassette.position.set(0, -0.022, -0.08); this.cassette.rotation.set(Math.PI / 2, 0, 0);
    this.paper = buildPaper(); this.paper.visible = false; this.root.add(this.paper);
    this.root.traverse((o) => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; o.frustumCulled = false; } });
    // soft bounce from the flashlight beam so the hands aren't silhouettes in the dark
    this.bounce = new THREE.PointLight('#ffe8c8', 0, 0.75, 0);
    this.bounce.position.set(0.05, -0.12, -0.45);
    this.cam.add(this.bounce);
    this.body = buildBody();
    this.action = null; this.hold = null;
    this.sway = V(0, 0, 0); this.lastYaw = 0; this.lastPitch = 0;
    this.time = 0; this.flashJolt = 0; this.thumbPress = 0;
    this.held = null; // world object carried in the left hand
    this.tmp = { v: V(0, 0, 0), q: new THREE.Quaternion(), m: new THREE.Matrix4() };
    this.reset();
  }

  buildArm(sgn) {
    const arm = { sgn };
    arm.shoulder = V(sgn * 0.23, -0.34, 0.14);
    arm.L1 = 0.31; arm.L2 = 0.29;
    arm.upper = new THREE.Mesh(sleeveGeo(arm.L1 + 0.04, 0.06, 0.054, false, sgn > 0 ? 3 : 5), this.sleeveMat);
    arm.fore = new THREE.Mesh(sleeveGeo(arm.L2 - 0.004, 0.054, 0.042, true, sgn > 0 ? 7 : 9), this.sleeveMat);
    arm.elbowM = new THREE.Mesh(new THREE.SphereGeometry(0.057, 16, 12), this.sleeveMat);
    this.root.add(arm.upper, arm.fore, arm.elbowM);
    arm.hand = new THREE.Group(); this.root.add(arm.hand);
    const h = buildHand(this.skinMat);
    arm.handMesh = new THREE.Group(); arm.handMesh.add(h.mesh);
    if (sgn < 0) arm.handMesh.scale.x = -1; // mirror for the left hand
    arm.hand.add(arm.handMesh);
    arm.rig = h;
    arm.p = V(sgn * 0.2, -0.5, -0.25); arm.q = new THREE.Quaternion(); arm.f = [0.3, 0.3, 0.3, 0.3, 0.3]; arm.opp = 0.5; arm.spread = 0;
    arm.tp = arm.p.clone(); arm.tq = new THREE.Quaternion(); arm.tf = arm.f.slice(); arm.topp = 0.5; arm.tspread = 0;
    return arm;
  }

  buildWatch() {
    const g = new THREE.Group();
    const leather = new THREE.MeshStandardMaterial({ color: '#3a2418', roughness: 0.7 });
    const steel = new THREE.MeshStandardMaterial({ color: '#c8c8cc', roughness: 0.2, metalness: 1 });
    this.dialTex = watchDial();
    const strap = new THREE.Mesh(new THREE.TorusGeometry(0.029, 0.0035, 6, 32), leather);
    strap.scale.set(1.08, 0.78, 2.4); strap.position.set(0, -0.002, 0.045); g.add(strap);
    const caseM = new THREE.Mesh(new THREE.CylinderGeometry(0.0155, 0.0165, 0.007, 28), steel); caseM.position.set(0, 0.0215, 0.045); g.add(caseM);
    const dial = new THREE.Mesh(new THREE.CircleGeometry(0.0135, 28), new THREE.MeshStandardMaterial({ map: this.dialTex, roughness: 0.4, emissive: '#203018', emissiveIntensity: 0.3, emissiveMap: this.dialTex }));
    dial.rotation.x = -Math.PI / 2; dial.rotation.z = Math.PI; dial.position.set(0, 0.0252, 0.045); g.add(dial);
    const crystal = new THREE.Mesh(new THREE.SphereGeometry(0.0145, 20, 8, 0, Math.PI * 2, 0, 0.5), new THREE.MeshPhysicalMaterial({ color: '#fff', roughness: 0, transmission: 0.9, transparent: true, opacity: 0.25, clearcoat: 1 }));
    crystal.position.set(0, 0.0125, 0.045); crystal.scale.y = 0.6; g.add(crystal);
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.0022, 0.0022, 0.004, 10), steel); crown.rotation.z = Math.PI / 2; crown.position.set(0.0175, 0.0215, 0.045); g.add(crown);
    return g;
  }

  reset() {
    this.action = null; this.hold = null; this.dropHeld();
    this.paper.visible = false; this.recorder.visible = false; this.cassette.visible = false;
    this.lastYaw = this.g.player.yaw; this.lastPitch = this.g.player.pitch;
    this.snap = true;
    if (this.body.parent !== this.g.scene) this.g.scene.add(this.body);
  }

  // ---------------------------------------------------------------- public actions
  // Point in the world -> where the hand should go, in full-scale camera space.
  local(world) { return this.cam.worldToLocal(world.clone()); }
  reachPoint(world, maxLen = 0.6, side = 'L') {
    const arm = this.arms[side];
    const t = this.local(world);
    let p = t;
    if (t.distanceTo(arm.shoulder) > maxLen) {
      // out of reach: put the hand on the line of sight to the target (so on screen it lands on
      // the object) at the furthest point the arm can get to
      const u = t.clone().normalize(), sh = arm.shoulder, us = u.dot(sh);
      const disc = us * us - sh.lengthSq() + maxLen * maxLen;
      p = disc > 0 ? u.multiplyScalar(us + Math.sqrt(disc)) : sh.clone().add(t.clone().sub(sh).setLength(maxLen));
    } else p = t.clone();
    p.y = Math.max(p.y, -0.32); p.z = Math.min(p.z, -0.22);
    return p;
  }
  play(kind, opts = {}) {
    this.action = { kind, t: 0, ...opts };
    if (opts.point) this.action.reach = this.reachPoint(opts.point, opts.maxLen || 0.58);
    if ((kind === 'grab' || kind === 'tape') && opts.obj) this.takeObject(opts.obj);
  }
  setHold(kind, point, progress) {
    const reach = this.reachPoint(point, 0.56);
    this.hold = { kind, point, progress, fresh: true, reach, k: clamp(reach.length() / Math.max(0.05, this.local(point).length()), 0.15, 1) };
  }
  pressFlash() { this.thumbPress = 1; this.flashJolt = 1; }

  // Carries a world object into the left hand (it flies from where it was).
  takeObject(obj) {
    this.dropHeld();
    const wp = new THREE.Vector3().setFromMatrixPosition(obj.matrixWorld);
    const wq = new THREE.Quaternion(); obj.matrixWorld.decompose(new THREE.Vector3(), wq, new THREE.Vector3());
    this.root.add(obj);
    obj.position.copy(this.local(wp));
    obj.quaternion.copy(this.cam.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(wq));
    obj.traverse((o) => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } if (o.isSprite) o.visible = false; });
    this.held = { obj, from: obj.position.clone(), fromQ: obj.quaternion.clone(), scale: obj.scale.clone() };
  }
  dropHeld() { if (this.held) { this.held.obj.parent && this.held.obj.parent.remove(this.held.obj); this.held = null; } }

  // ---------------------------------------------------------------- per frame
  update(dt) {
    const g = this.g, p = g.player;
    this.time += dt;
    const st = g.state;
    const show = st === 'playing' || st === 'jumpscare' || st === 'paused' || st === 'dead';
    this.root.visible = show && st !== 'dead';
    this.body.visible = st === 'playing' && !p.hidden;
    if (!show) return;
    if (st === 'paused' && !g.ui.modal && !this.paper.visible) return;
    if (this.dialTimer === undefined || (this.dialTimer -= dt) <= 0) { this.dialTimer = 20; this.dialTex.userData.draw(); }

    // look inertia: the arms trail the camera a little
    let dy = p.yaw - this.lastYaw; while (dy > Math.PI) dy -= Math.PI * 2; while (dy < -Math.PI) dy += Math.PI * 2;
    const dp = p.pitch - this.lastPitch;
    this.lastYaw = p.yaw; this.lastPitch = p.pitch;
    const k = 1 / Math.max(dt, 1 / 120);
    this.sway.x = damp(this.sway.x, clamp(dy * k * 0.01, -0.045, 0.045), 9, dt);
    this.sway.y = damp(this.sway.y, clamp(-dp * k * 0.008, -0.035, 0.035), 9, dt);

    this.base(dt);
    this.runAction(dt);
    this.runHold(dt);
    const lerpK = this.snap ? 1 : 0;
    for (const side of ['R', 'L']) this.solve(this.arms[side], dt, lerpK);
    this.snap = false;
    this.updateFlashlight(dt);
    this.updateBody(dt);
    this.thumbPress = Math.max(0, this.thumbPress - dt * 5);
    this.flashJolt = Math.max(0, this.flashJolt - dt * 6);
  }

  // Default poses: torch held out in the right hand, left hand low and relaxed.
  base(dt) {
    const g = this.g, p = g.player, R = this.arms.R, L = this.arms.L;
    const mv = Math.min(1, p.moveAmount || 0), run = p.sprinting && mv > 0.2 ? 1 : 0;
    const bob = p.bob, t = this.time;
    const breathe = Math.sin(t * 1.6) * 0.004;
    const fear = g.fear || 0;
    const tremble = (Math.sin(t * 37) + Math.sin(t * 23.7)) * 0.0015 * (0.3 + fear * 2.5);
    const crouch = p.crouching ? 1 : 0;
    // right: flashlight
    const rp = V(0.175, -0.2 + breathe - crouch * 0.015, -0.3);
    rp.x += Math.cos(bob) * 0.012 * mv - this.sway.x;
    rp.y += -Math.abs(Math.sin(bob)) * 0.014 * mv + this.sway.y;
    if (run) { rp.y -= 0.045 + Math.sin(bob * 1.0) * 0.035; rp.z += 0.04 + Math.cos(bob) * 0.03; rp.x -= 0.02; }
    if (p.exhausted) rp.y -= 0.05 + Math.sin(t * 5) * 0.01;
    rp.addScalar(0).add(V(tremble, tremble * 0.7, 0));
    rp.z -= this.flashJolt * 0.012;
    R.tp.copy(rp);
    R.tq.copy(this.aimQuat(rp, run ? V(0.25, -0.6, -1) : null));
    R.tf = [0.72 + this.thumbPress * 0.25, 0.86, 0.9, 0.93, 0.96]; R.topp = 0.95; R.tspread = 0;
    // left: hanging low, swings into view when running
    const lp = V(-0.21, -0.46, -0.24);
    lp.x -= this.sway.x; lp.y += this.sway.y;
    if (run) { lp.y = -0.3 + Math.sin(bob) * 0.06; lp.z = -0.3 - Math.cos(bob) * 0.05; }
    L.tp.copy(lp);
    L.tq.copy(this.basisQuat(V(0.15, -0.55, -1), V(-0.5, 1, 0.1)));
    L.tf = run ? [0.7, 0.85, 0.9, 0.92, 0.95] : [0.3, 0.3, 0.36, 0.42, 0.48]; L.topp = 0.4; L.tspread = 0.2;
    // listening to a tape: the recorder stays in the left hand, reels turning
    const td = g.tapedeck;
    if (td && td.cur && !this.action && !this.hold && !p.hidden) {
      L.tp.set(-0.16 - this.sway.x, -0.235 + breathe + this.sway.y - Math.abs(Math.sin(bob)) * 0.01 * mv, -0.33);
      L.tq.copy(this.basisQuat(V(0.25, 0.35, -1), V(-0.2, 0.4, 0.9)));
      L.tf = [0.35, 0.62, 0.68, 0.74, 0.8]; L.topp = 0.2;
      this.recorder.visible = true; this.recorderSpin(dt);
    } else if (!this.action || !/tape/.test(this.action.kind)) this.recorder.visible = false;
    if (p.hidden) { R.tp.y = -0.6; L.tp.y = -0.7; }
    if (g.state === 'jumpscare') {
      // hands thrown up in front of the face
      const sh = (Math.sin(t * 41) + Math.cos(t * 33)) * 0.006;
      L.tp.set(-0.09 + sh, -0.04 + sh, -0.26); L.tq.copy(this.basisQuat(V(0.15, 1, -0.2), V(0.2, 0.1, 1)));
      L.tf = [0.1, 0.05, 0.08, 0.1, 0.15]; L.tspread = 1;
      R.tp.set(0.13 - sh, -0.07, -0.28); R.tq.copy(this.basisQuat(V(-0.3, 1, -0.3), V(0.1, 0.2, 1)));
    }
  }

  // hand orientation from "fingers point along f" and "back of the hand faces b"
  basisQuat(f, b) {
    const Z = f.clone().normalize().negate();
    const Y = b.clone().sub(Z.clone().multiplyScalar(b.dot(Z))).normalize();
    const X = new THREE.Vector3().crossVectors(Y, Z);
    return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z));
  }
  // right hand such that the flashlight (hand -X) aims at a point far down the view, knuckles up/out
  aimQuat(pos, dir = null) {
    const aim = dir ? dir.clone().normalize() : V(0, 0, -9).sub(pos).normalize();
    // hand-space: lens direction and the wrist (+Z) direction
    const L = V(-Math.sin(FL_ANGLE), 0, -Math.cos(FL_ANGLE));
    const e2 = V(0, 0, 1).addScaledVector(L, -L.z).normalize(), e3 = new THREE.Vector3().crossVectors(L, e2);
    // world: the lens along the aim, the wrist turned toward where the elbow hangs (down, back, out)
    const h = this.arms.R.shoulder.clone().sub(pos).normalize().add(V(0.3, -0.55, 0));
    const f2 = h.addScaledVector(aim, -h.dot(aim)).normalize(), f3 = new THREE.Vector3().crossVectors(aim, f2);
    const Mh = new THREE.Matrix4().makeBasis(L, e2, e3), Mw = new THREE.Matrix4().makeBasis(aim, f2, f3);
    return new THREE.Quaternion().setFromRotationMatrix(Mw.multiply(Mh.transpose()));
  }

  recorderSpin(dt) { for (const r of this.recorder.userData.reels) r.rotation.z -= dt * 4; this.recorder.userData.led.material.emissiveIntensity = 2.5; }

  // ---------------------------------------------------------------- scripted actions
  runAction(dt) {
    const a = this.action;
    if (!a) return;
    a.t += dt;
    const L = this.arms.L, R = this.arms.R, t = a.t;
    const reach = a.reach || V(-0.1, -0.15, -0.5);
    const palmDown = (to) => this.basisQuat(to.clone().sub(L.shoulder).setY(to.y - L.shoulder.y - 0.15), V(-0.15, 1, 0.25));
    const rest = V(-0.18, -0.5, -0.2);
    const mix = (a0, b0, u) => a0.clone().lerp(b0, u);
    switch (a.kind) {
      case 'grab': { // reach, close the fingers, bring it back and pocket it
        const out = seg(t, 0, 0.26), back = seg(t, 0.42, 0.8);
        const near = V(-0.12, -0.2, -0.36);
        L.tp.copy(mix(mix(rest, reach, out), back > 0 ? mix(near, rest, seg(t, 0.62, 0.9)) : reach, back > 0 ? 1 : 0));
        if (back > 0 && t < 0.62) L.tp.copy(mix(reach, near, seg(t, 0.42, 0.62)));
        L.tq.copy(palmDown(reach));
        const closed = seg(t, 0.24, 0.36);
        L.tf = [0.15 + closed * 0.45, 0.1 + closed * 0.6, 0.1 + closed * 0.62, 0.12 + closed * 0.64, 0.15 + closed * 0.66]; L.topp = 0.5 + closed * 0.4; L.tspread = 0.8 * (1 - closed);
        this.carry(t, 0.12, 0.3, V(0, -0.03, -0.085));
        if (t > 0.88) { this.dropHeld(); this.action = null; }
        break;
      }
      case 'read': { // pick the paper up and hold it, torch pointed at it, until the note closes
        const up = seg(t, 0.15, 0.55);
        const hold = V(-0.07, -0.1, -0.33);
        if (t < 0.3) { L.tp.copy(mix(rest, reach, seg(t, 0, 0.25))); L.tq.copy(palmDown(reach)); }
        else { L.tp.copy(mix(reach, hold, up)); L.tq.copy(this.basisQuat(V(0.6, 0.6, -0.4), V(-0.4, 0.2, 0.9))); }
        const pinch = seg(t, 0.22, 0.32);
        L.tf = [0.2 + pinch * 0.4, 0.15 + pinch * 0.35, 0.2 + pinch * 0.4, 0.3 + pinch * 0.4, 0.35 + pinch * 0.45]; L.topp = 0.9;
        this.paper.visible = t > 0.26;
        if (this.paper.visible) {
          this.paper.position.copy(L.p).add(V(0.075, 0.1, -0.03));
          this.paper.quaternion.setFromEuler(new THREE.Euler(-0.18, 0.12, -0.06));
          R.tp.set(0.15, -0.16, -0.3); R.tq.copy(this.aimQuat(R.tp, this.paper.position.clone().sub(V(0.15, -0.16, -0.3))));
        }
        const open = this.g.ui.modal === 'note';
        if (t > 0.9 && !open) {
          // note closed: lower the paper away
          a.lower = (a.lower || 0) + dt;
          L.tp.copy(mix(hold, rest, seg(a.lower, 0, 0.45)));
          this.paper.position.y -= seg(a.lower, 0, 0.45) * 0.3;
          if (a.lower > 0.5) { this.paper.visible = false; this.action = null; }
        }
        break;
      }
      case 'tape': { // grab the cassette, swap to the pocket recorder, thumb down on PLAY
        const out = seg(t, 0, 0.25);
        const near = V(-0.14, -0.21, -0.34), recP = V(-0.12, -0.17, -0.33);
        if (t < 0.45) { L.tp.copy(mix(mix(rest, reach, out), near, seg(t, 0.3, 0.45))); L.tq.copy(palmDown(reach)); }
        else if (t < 0.75) L.tp.copy(mix(near, V(-0.18, -0.45, -0.25), seg(t, 0.45, 0.62)));
        else L.tp.copy(mix(V(-0.18, -0.45, -0.25), recP, seg(t, 0.75, 1.0)));
        if (t >= 0.45) L.tq.copy(this.basisQuat(V(0.25, 0.35, -1), V(-0.2, 0.4, 0.9)));
        const closed = seg(t, 0.22, 0.32);
        L.tf = t < 0.6 ? [0.15 + closed * 0.4, 0.1 + closed * 0.55, 0.1 + closed * 0.6, 0.12 + closed * 0.62, 0.15 + closed * 0.64] : [0.35, 0.62, 0.68, 0.74, 0.8];
        this.carry(t, 0.12, 0.3, V(0, -0.03, -0.085));
        if (t > 0.6) { this.dropHeld(); this.recorder.visible = true; }
        // press PLAY
        const press = seg(t, 1.02, 1.1) * (1 - seg(t, 1.18, 1.26));
        L.tf[0] = 0.35 + press * 0.5; L.topp = 0.2 + press * 0.3;
        this.recorder.userData.play.position.y = 0.058 - press * 0.004;
        if (press > 0.9 && !a.clicked) { a.clicked = true; this.g.audio.click(); }
        if (t > 1.1) this.recorderSpin(dt);
        if (t > 1.4) this.action = null;
        break;
      }
      case 'press': { // index finger out, poke, back
        const out = seg(t, 0, 0.22), back = seg(t, 0.4, 0.65);
        const p0 = reach.clone().add(V(0, 0, 0.06));
        L.tp.copy(mix(mix(rest, p0, out), rest, back));
        if (t > 0.2 && t < 0.4) L.tp.add(V(0, 0, -0.05 * Math.sin((t - 0.2) / 0.2 * Math.PI)));
        L.tq.copy(this.basisQuat(reach.clone().sub(L.shoulder), V(-0.3, 1, 0.3)));
        L.tf = [0.75, 0.02, 0.9, 0.95, 0.97]; L.topp = 0.85;
        if (t > 0.7) this.action = null;
        break;
      }
      case 'push': case 'touch': { // flat palm on a door / panel
        const out = seg(t, 0, 0.2), back = seg(t, 0.32, 0.6);
        L.tp.copy(mix(mix(rest, reach, out), rest, back));
        if (a.kind === 'push' && t > 0.15 && t < 0.35) L.tp.z -= 0.04 * Math.sin((t - 0.15) / 0.2 * Math.PI);
        L.tq.copy(this.basisQuat(V(0.15, 1, -0.35), V(0.25, 0.25, 1)));
        L.tf = [0.15, 0.05, 0.04, 0.06, 0.1]; L.topp = 0.3; L.tspread = 0.5;
        if (t > 0.65) this.action = null;
        break;
      }
      case 'rattle': { // locked: grab the knob and twist it hard, twice
        const out = seg(t, 0, 0.2), back = seg(t, 0.75, 1.0);
        L.tp.copy(mix(mix(rest, reach, out), rest, back));
        const tw = t > 0.2 && t < 0.75 ? Math.sin((t - 0.2) * 34) * 0.35 : 0;
        L.tq.copy(this.basisQuat(V(0.2, -0.3, -1), V(-1, 0.3, 0.2))).multiply(new THREE.Quaternion().setFromAxisAngle(V(0, 0, 1), tw));
        L.tf = [0.6, 0.7, 0.75, 0.78, 0.82]; L.topp = 0.7;
        if (t > 1.05) this.action = null;
        break;
      }
      case 'insert': { // something small held in the fingertips, pushed into a slot
        const out = seg(t, 0, 0.3), back = seg(t, 0.5, 0.8);
        L.tp.copy(mix(mix(rest, reach.clone().add(V(0, 0, 0.05)), out), rest, back));
        if (t > 0.28 && t < 0.5) L.tp.z -= 0.05 * seg(t, 0.28, 0.42);
        L.tq.copy(palmDown(reach));
        L.tf = [0.5, 0.45, 0.5, 0.75, 0.85]; L.topp = 0.9;
        if (t > 0.85) this.action = null;
        break;
      }
      case 'pullQuick': case 'hide': { // grab and yank toward you (starter cord, locker door)
        const out = seg(t, 0, 0.2), pull = seg(t, 0.25, 0.45), back = seg(t, 0.5, 0.75);
        const pulled = reach.clone().add(V(0.05, -0.06, 0.16));
        L.tp.copy(mix(mix(mix(rest, reach, out), pulled, pull), rest, back));
        L.tq.copy(this.basisQuat(V(0.2, -0.2, -1), V(-1, 0.4, 0.2)));
        const c = seg(t, 0.17, 0.25);
        L.tf = [0.2 + c * 0.5, 0.2 + c * 0.6, 0.2 + c * 0.65, 0.2 + c * 0.68, 0.2 + c * 0.7]; L.topp = 0.7;
        if (t > 0.8) this.action = null;
        break;
      }
      default: this.action = null;
    }
  }

  // Held object follows the fingers: flies in between t0 and t1, then sits at `grip` in the hand.
  carry(t, t0, t1, grip) {
    const h = this.held;
    if (!h) return;
    const L = this.arms.L;
    const target = grip.clone().applyQuaternion(L.q).add(L.p);
    const u = seg(t, t0, t1);
    h.obj.position.copy(h.from).lerp(target, u);
    const tq = L.q.clone().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0.2, 0.3, 0)));
    h.obj.quaternion.copy(h.fromQ).slerp(tq, u);
    // pockets: shrink the last bit so it doesn't pop
    if (t > 0.7) h.obj.scale.copy(h.scale).multiplyScalar(Math.max(0.01, 1 - seg(t, 0.7, 0.88)));
  }

  // Hold-E actions: wind a key, turn a wheel, haul a lever, rip a cable.
  runHold(dt) {
    const h = this.hold;
    if (!h) return;
    if (!h.fresh) { h.fade = (h.fade || 0) + dt; if (h.fade > 0.25) { this.hold = null; return; } }
    h.fresh = false;
    const L = this.arms.L, R = this.arms.R, t = this.time, pr = h.progress;
    const w = 1 - seg(h.fade || 0, 0, 0.25);
    const strain = (Math.sin(t * 47) + Math.sin(t * 31)) * 0.003;
    const at = h.reach.clone();
    switch (h.kind) {
      case 'crank': { // small circles around the key, fist closed
        const a = t * 7.5;
        at.add(V(Math.cos(a), Math.sin(a), 0).multiplyScalar(Math.max(0.012, 0.07 * h.k)));
        L.tq.copy(this.basisQuat(V(0.3, -0.5, -1), V(-1, 0.2, 0.1))).multiply(new THREE.Quaternion().setFromAxisAngle(V(0, 0, 1), -a * 0.25 % 0.6));
        L.tf = [0.65, 0.68, 0.74, 0.78, 0.82]; L.topp = 0.85;
        break;
      }
      case 'wheel': { // hand over hand on the valve rim; the torch hand helps
        // each hand drags the rim ~90 degrees clockwise, lets go and reaches back; the two
        // hands are half a cycle apart so the wheel never stops
        const rim = (ph, a0) => {
          const grip = ph < 0.62, u = grip ? ph / 0.62 : (ph - 0.62) / 0.38;
          const ang = grip ? a0 - u * 1.3 : a0 - 1.3 + ease(u) * 1.3;
          return { ang, lift: grip ? 0 : Math.sin(u * Math.PI) * 0.045, grip };
        };
        const r = clamp(0.24 * h.k, 0.04, 0.1), c = h.reach.clone();
        const onRim = (arm, st, sx) => {
          const p = c.clone().add(V(Math.cos(st.ang) * r, Math.sin(st.ang) * r, st.lift));
          arm.tp.lerp(p, (arm === L ? 1 : 0.6) * w);
          const q = this.basisQuat(V(-Math.cos(st.ang) * 0.3, 0.3 - Math.sin(st.ang) * 0.15, -1), V(Math.cos(st.ang) * 0.6, Math.max(0.3, Math.sin(st.ang)), 0.6));
          if (arm === L) arm.tq.copy(q); else arm.tq.slerp(q, 0.6 * w);
          const cl = st.grip ? 0.78 : 0.35;
          if (arm === L) { arm.tf = [cl - 0.1, cl, cl + 0.04, cl + 0.06, cl + 0.08]; arm.topp = 0.7; }
          return p;
        };
        const cyc = (t * 0.55) % 1;
        at.copy(onRim(L, rim(cyc, 2.7), -1));
        onRim(R, rim((cyc + 0.5) % 1, 0.45), 1);
        break;
      }
      case 'lever': { // grip the handle and haul it down as the hold fills
        at.add(V(0, -0.14 * pr, 0.08 * pr)).add(V(strain, strain, 0));
        L.tq.copy(this.basisQuat(V(0.3, -0.3, -1), V(-0.2, 1, 0.3)));
        L.tf = [0.7, 0.72, 0.78, 0.82, 0.86]; L.topp = 0.9;
        break;
      }
      case 'rip': { // both fists either side of the plug, hauling back harder and harder
        const sv = strain * (1 + pr * 3), half = clamp(0.13 * h.k, 0.022, 0.05);
        const back = V(sv, sv - 0.01 * pr, 0.1 * pr);
        at.add(V(-half, 0, 0)).add(back);
        L.tq.copy(this.basisQuat(V(0.35, -0.15, -1), V(-1, 0.35, 0.2)));
        L.tf = [0.75, 0.8, 0.84, 0.86, 0.9]; L.topp = 0.95;
        R.tp.lerp(h.reach.clone().add(V(half * 1.1, -0.005, 0.01)).add(back), 0.8 * w);
        break;
      }
      default: { // generic working motion
        at.add(V(Math.sin(t * 9) * 0.01, Math.cos(t * 7) * 0.008, Math.sin(t * 5) * 0.01));
        L.tq.copy(this.basisQuat(V(0.2, 0.2, -1), V(-0.2, 1, 0.2)));
        L.tf = [0.4, 0.4, 0.45, 0.5, 0.55]; L.topp = 0.6;
      }
    }
    L.tp.lerp(at, w);
  }

  // ---------------------------------------------------------------- IK + springs
  solve(arm, dt, snap) {
    const kp = snap ? 1 : 1 - Math.exp(-15 * dt), kf = snap ? 1 : 1 - Math.exp(-20 * dt);
    arm.p.lerp(arm.tp, kp);
    arm.q.slerp(arm.tq, kp);
    for (let i = 0; i < 5; i++) arm.f[i] += (arm.tf[i] - arm.f[i]) * kf;
    arm.opp += (arm.topp - arm.opp) * kf; arm.spread += (arm.tspread - arm.spread) * kf;
    applyFingers(arm.rig, arm.f, arm.spread, arm.opp);
    arm.hand.position.copy(arm.p);
    arm.hand.quaternion.copy(arm.q);
    // wrist sits a little behind the hand origin inside the cuff
    const W = V(0, 0, 0.035).applyQuaternion(arm.q).add(arm.p);
    const Sh = arm.shoulder;
    const dvec = W.clone().sub(Sh);
    const d = clamp(dvec.length(), 0.08, arm.L1 + arm.L2 - 0.002);
    const dir = dvec.normalize();
    const a = (arm.L1 * arm.L1 - arm.L2 * arm.L2 + d * d) / (2 * d);
    const h = Math.sqrt(Math.max(0, arm.L1 * arm.L1 - a * a));
    const pole = V(arm.sgn * 0.9, -1, 0.5);
    pole.sub(dir.clone().multiplyScalar(pole.dot(dir))).normalize();
    const E = Sh.clone().addScaledVector(dir, a).addScaledVector(pole, h);
    const Wr = Sh.clone().addScaledVector(dir, d);
    this.orient(arm.upper, Sh, E);
    this.orient(arm.fore, E, Wr);
    arm.elbowM.position.copy(E);
  }
  orient(mesh, a, b) {
    mesh.position.copy(a);
    mesh.quaternion.setFromUnitVectors(UP, b.clone().sub(a).normalize());
  }

  // The real flashlight beam starts at the modelled lens and points where the torch points.
  updateFlashlight(dt) {
    const fl = this.g.player.flashlight, ud = this.flash.userData;
    const on = this.g.player.flashOn && fl.intensity > 0.5;
    ud.lensMat.emissiveIntensity = on ? 3.2 * (fl.intensity / 55) : 0;
    this.bounce.intensity = on ? 0.45 * (fl.intensity / 55) : 0;
    ud.switch.position.y = 0.017 - this.thumbPress * 0.0015;
    if (!this.root.visible || this.g.player.hidden) return;
    this.root.updateMatrixWorld(true);
    const lensW = ud.lens.getWorldPosition(new THREE.Vector3());
    const camLocal = this.root.worldToLocal(lensW.clone()); // full-scale camera-space position of the lens
    const apparent = this.cam.localToWorld(camLocal.clone());
    const fwdW = V(0, 0, -1).applyQuaternion(ud.lens.getWorldQuaternion(new THREE.Quaternion())).negate();
    // The light itself starts a little behind the lens along the barrel: same beam line, but the
    // falloff matches a torch held at arm's length instead of over-lighting whatever is close.
    fl.position.copy(apparent).addScaledVector(fwdW, -0.3);
    this.g.player.flTarget.position.copy(apparent).add(fwdW);
  }

  // Shadow-only body follows the player: walk cycle, crouch, facing.
  updateBody(dt) {
    const p = this.g.player, b = this.body, u = b.userData;
    b.position.set(p.pos.x, 0, p.pos.z);
    b.rotation.y = p.yaw;
    const mv = Math.min(1, p.moveAmount || 0), ph = p.bob;
    const crouch = p.eye < 1.3 ? 1 : 0;
    u.hips.position.y = 0.95 - crouch * 0.4 + Math.abs(Math.sin(ph)) * 0.03 * mv;
    u.legs.forEach((l, i) => {
      const s = Math.sin(ph + i * Math.PI) * 0.55 * mv;
      l.hip.rotation.x = s - crouch * 1.1;
      l.knee.rotation.x = Math.max(0, -Math.sin(ph + i * Math.PI + 0.6)) * 0.9 * mv + crouch * 1.6;
    });
    u.chest.rotation.x = -crouch * 0.35 - (p.sprinting ? 0.2 : 0);
    u.arms[0].rotation.x = -0.9; u.arms[1].rotation.x = -0.9;
  }
}

// Which hand animation fits an interaction.
export function handAnimFor(def, prompt = '') {
  if (def.anim) return def.anim;
  const pr = String(prompt || '').toLowerCase();
  switch (def.prop) {
    case 'musicBox': return 'crank';
    case 'valve': return 'wheel';
    case 'lever': return 'lever';
    case 'heartCable': return 'rip';
    case 'console': case 'keypad': return 'press';
    case 'generator': return /cord/.test(pr) ? 'pullQuick' : 'insert';
  }
  if (/insert|return|install|pour/.test(pr)) return 'insert';
  if (/pull|rip|yank/.test(pr)) return 'pullQuick';
  if (/press|push|start|use|switch/.test(pr)) return 'press';
  return 'touch';
}

// Point on an interactable that the hand should go to (handles, keys, wheels).
export function handPoint(obj) {
  const ud = obj.userData || {};
  obj.updateMatrixWorld(true);
  if (ud.key) return ud.key.localToWorld(V(0.12, 0, 0));
  if (ud.arm) return ud.arm.localToWorld(V(0, 0.5, 0));
  if (ud.wheel) return ud.wheel.getWorldPosition(new THREE.Vector3());
  const box = new THREE.Box3().setFromObject(obj);
  const c = box.getCenter(new THREE.Vector3());
  c.y = clamp(c.y, 0.25, 1.5);
  return c;
}
