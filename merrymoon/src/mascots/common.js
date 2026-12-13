// Shared materials and smooth-part builders for the procedurally modelled mascots.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { furAlbedo, furBump, irisTexture, scleraTexture, textureScale } from '../engine/textures.js';

const matCache = new Map();
function cm(key, fn) { key += ':' + textureScale(); if (!matCache.has(key)) matCache.set(key, fn()); return matCache.get(key); }

// Worn faux-fur costume fabric: tinted strand/stain albedo, directional strand bump, soft sheen.
export function plush(color, sheen, seed = 1) {
  return cm('plush' + color + sheen + seed, () => {
    const c = new THREE.Color(color);
    const map = furAlbedo(seed).clone(); map.needsUpdate = true; map.repeat.set(3, 3);
    return new THREE.MeshPhysicalMaterial({
      color: c,
      map,
      roughness: 0.96,
      sheen: 0.7,
      sheenRoughness: 0.55,
      sheenColor: sheen ? new THREE.Color(sheen).multiplyScalar(0.6) : c.clone().lerp(new THREE.Color('#ffffff'), 0.3).multiplyScalar(0.6),
      bumpMap: furBump(seed),
      bumpScale: 2.2,
    });
  });
}

export function glossy(color, rough = 0.12) {
  return cm('glossy' + color + rough, () => new THREE.MeshPhysicalMaterial({ color, roughness: rough, clearcoat: 1, clearcoatRoughness: 0.05, metalness: 0 }));
}

export function rubber(color) {
  return cm('rubber' + color, () => new THREE.MeshPhysicalMaterial({ color, roughness: 0.38, clearcoat: 0.7, clearcoatRoughness: 0.25 }));
}

export function porcelain(color = '#f4ebe2') {
  return cm('porc' + color, () => new THREE.MeshPhysicalMaterial({ color, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.08, sheen: 0.2 }));
}

export function matte(color, rough = 0.8, metal = 0) {
  return cm('matte' + color + rough + metal, () => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal }));
}

export function painted(color, map, rough = 0.5, extra = {}) {
  const ek = Object.entries(extra).map(([k, v]) => k + '=' + (v && v.isTexture ? v.uuid : v && v.isColor ? v.getHex() : v)).join(',');
  return cm('paint' + color + (map ? map.uuid : '') + rough + ek, () => new THREE.MeshPhysicalMaterial({ color, map: map || null, roughness: rough, ...extra }));
}

export function glow(color, intensity = 2) {
  return new THREE.MeshStandardMaterial({ color: '#000', emissive: color, emissiveIntensity: intensity, roughness: 0.3 });
}

export function mesh(geo, mat, parent, pos, scale, rot) {
  const m = new THREE.Mesh(geo, mat);
  if (pos) m.position.set(pos[0], pos[1], pos[2]);
  if (scale) { if (typeof scale === 'number') m.scale.setScalar(scale); else m.scale.set(scale[0], scale[1], scale[2]); }
  if (rot) m.rotation.set(rot[0], rot[1], rot[2]);
  m.castShadow = true;
  m.receiveShadow = true;
  if (parent) parent.add(m);
  return m;
}

export function pivot(parent, x, y, z) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  parent.add(g);
  return g;
}

const geoCache = new Map();
export function sphere(r = 1, w = 48, h = 32) {
  const k = 's' + r + w + h;
  if (!geoCache.has(k)) geoCache.set(k, new THREE.SphereGeometry(r, w, h));
  return geoCache.get(k);
}
export function capsule(r, len, cap = 12, rad = 24) {
  const k = 'c' + r + len;
  if (!geoCache.has(k)) geoCache.set(k, new THREE.CapsuleGeometry(r, len, cap, rad));
  return geoCache.get(k);
}
export function cone(r, h, seg = 24) {
  const k = 'k' + r + h + seg;
  if (!geoCache.has(k)) geoCache.set(k, new THREE.ConeGeometry(r, h, seg));
  return geoCache.get(k);
}

// Smooth lathe body from [radius, height] control points.
export function lathe(points, seg = 64) {
  const curve = new THREE.SplineCurve(points.map((p) => new THREE.Vector2(p[0], p[1])));
  const pts = curve.getPoints(48).map((p) => new THREE.Vector2(Math.max(0.001, p.x), p.y));
  const g = new THREE.LatheGeometry(pts, seg);
  g.computeVertexNormals();
  return g;
}

export function tube(points, radius, seg = 48, closed = false) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(p[0], p[1], p[2])), closed);
  return new THREE.TubeGeometry(curve, seg, radius, 10, closed);
}

// Glass animatronic eye: veined sclera, textured iris disc under a clear cornea dome, and
// heavy upper/lower lids in the costume fabric (lidMat). Sits in a dark socket.
export function eye(parent, r, pos, { iris = '#3b2a1a', glowColor = null, look = [0, 0], lidMat = null, lid = 0.35, slit = false, pupilScale = 0.3, socket = true } = {}) {
  const g = pivot(parent, pos[0], pos[1], pos[2]);
  if (socket) mesh(sphere(r * 1.18, 32, 20), matte('#0b0706', 1), g, [0, 0, -r * 0.18], [1.05, 0.95, 0.7]);
  const sclera = cm('sclera', () => new THREE.MeshPhysicalMaterial({ map: scleraTexture(), roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.03 }));
  const ball = mesh(sphere(r, 40, 28), sclera, g); ball.rotation.y = -Math.PI / 2;
  const itex = irisTexture(iris, pupilScale, slit);
  const irisMat = new THREE.MeshStandardMaterial({ map: itex, emissive: glowColor || '#000', emissiveMap: itex, emissiveIntensity: 0.0, roughness: 0.35 });
  const capA = 0.66, capG = new THREE.SphereGeometry(r * 1.006, 48, 12, 0, Math.PI * 2, 0, capA);
  capG.rotateX(Math.PI / 2);
  { const p = capG.attributes.position, uv = capG.attributes.uv, R = r * 1.006 * Math.sin(capA) * 2; for (let i = 0; i < p.count; i++) uv.setXY(i, 0.5 + p.getX(i) / R, 0.5 + p.getY(i) / R); }
  const ir = mesh(capG, irisMat, g);
  ir.castShadow = false;
  const cornea = cm('cornea', () => new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.02, transparent: true, opacity: 0.18, clearcoat: 1, clearcoatRoughness: 0, specularIntensity: 1, depthWrite: false }));
  const co = mesh(new THREE.SphereGeometry(r * 0.72, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.42), cornea, g, [0, 0, r * 0.68], null, [Math.PI / 2, 0, 0]);
  co.castShadow = false;
  if (lidMat) {
    const lidGeo = new THREE.SphereGeometry(r * 1.1, 36, 18, 0, Math.PI * 2, 0, Math.PI * 0.5);
    const up = mesh(lidGeo, lidMat, g, null, null, [-lid, 0, 0]);
    const lo = mesh(lidGeo, lidMat, g, null, null, [Math.PI + 0.6, 0, 0]);
    g.userData.lids = [up, lo];
  }
  g.rotation.set(look[1], look[0], 0);
  return { group: g, irisMat, iris: ir, pupil: ir };
}

// Static parts merged into one mesh per material (keeps detailed models cheap to draw).
export class Parts {
  constructor() { this.geos = []; }
  add(geo, pos, scale, rot) {
    const g = geo.index ? geo.clone() : geo.clone();
    const o = new THREE.Object3D();
    if (pos) o.position.set(pos[0], pos[1], pos[2]);
    if (scale) { if (typeof scale === 'number') o.scale.setScalar(scale); else o.scale.set(scale[0], scale[1], scale[2]); }
    if (rot) o.rotation.set(rot[0], rot[1], rot[2]);
    o.updateMatrix();
    g.applyMatrix4(o.matrix);
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal' && k !== 'uv') g.deleteAttribute(k);
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    this.geos.push(g.index ? g : g);
    return this;
  }
  build(mat, parent, shadows = true) {
    if (!this.geos.length) return null;
    const idx = this.geos.some((g) => g.index);
    const list = idx ? this.geos.map((g) => (g.index ? g : indexify(g))) : this.geos;
    const m = new THREE.Mesh(mergeGeometries(list, false), mat);
    m.castShadow = shadows; m.receiveShadow = true;
    if (parent) parent.add(m);
    return m;
  }
}
function indexify(g) {
  const n = g.attributes.position.count, a = new Uint32Array(n);
  for (let i = 0; i < n; i++) a[i] = i;
  g.setIndex(new THREE.BufferAttribute(a, 1));
  return g;
}

// Running stitch along a curve: a seam groove plus short crossing threads.
export function seam(parent, points, { thread = '#2a1c12', groove = '#00000000', every = 0.045, r = 0.006 } = {}) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
  const len = curve.getLength(), n = Math.max(3, Math.floor(len / every));
  const parts = new Parts();
  const st = new THREE.CylinderGeometry(r, r, every * 0.75, 5);
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5) / n, p = curve.getPointAt(u), t = curve.getTangentAt(u);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), t);
    const e = new THREE.Euler().setFromQuaternion(q);
    // alternate a little skew so it reads as hand stitching
    parts.add(st, [p.x, p.y, p.z], null, [e.x + (i % 2 ? 0.5 : -0.5), e.y, e.z]);
  }
  return parts.build(matte(thread, 0.9), parent, false);
}

// Articulated costume hand: padded palm, four two-segment fingers and a thumb.
export function hand(parent, mat, { size = 1, curl = 0.5, pad = null, claws = null, fingers = 4, pos = [0, 0, 0], rot = [0, 0, 0] } = {}) {
  const g = pivot(parent, pos[0], pos[1], pos[2]);
  g.rotation.set(rot[0], rot[1], rot[2]);
  const P = new Parts(), padP = new Parts(), clawP = new Parts();
  const s = size;
  P.add(sphere(0.1 * s, 24, 16), [0, -0.06 * s, 0], [1, 1.05, 0.55]);
  if (pad) padP.add(sphere(0.07 * s, 20, 14), [0, -0.07 * s, 0.045 * s], [1, 1, 0.35]);
  for (let i = 0; i < fingers; i++) {
    const x = (-0.066 + i * (0.132 / (fingers - 1))) * s;
    const len = (i === 1 || i === 2 ? 0.07 : 0.06) * s;
    const fr = 0.026 * s;
    let y = -0.15 * s, z = 0;
    let a = 0;
    for (let k = 0; k < 2; k++) {
      a += curl * 0.6;
      const cy = y - Math.cos(a) * len / 2, cz = z + Math.sin(a) * len / 2;
      P.add(capsule(fr * (1 - k * 0.12), len, 6, 12), [x, cy, cz], null, [-a, 0, 0]);
      y -= Math.cos(a) * len; z += Math.sin(a) * len;
    }
    if (pad) padP.add(sphere(fr * 0.8, 12, 8), [x, y + 0.005 * s, z + fr * 0.6], [1, 1, 0.6]);
    if (claws) clawP.add(cone(fr * 0.6, 0.05 * s, 10), [x, y - 0.012 * s, z + 0.01 * s], null, [Math.PI - a - 0.3, 0, 0]);
  }
  // thumb
  P.add(capsule(0.028 * s, 0.06 * s, 6, 12), [-0.1 * s, -0.08 * s, 0.04 * s], null, [-0.6, 0, -0.9]);
  P.build(mat, g);
  if (pad) padP.build(pad, g);
  if (claws) clawP.build(claws, g);
  return g;
}

// Tapered fabric tuft / feather / mane lock along a short bent curve.
export function lock(points, r0, r1, seg = 16) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
  const g = new THREE.TubeGeometry(curve, seg, 1, 8, false);
  const pos = g.attributes.position, n = new THREE.Vector3();
  // taper: rescale each ring around its curve point
  const rings = seg + 1, per = 9;
  for (let i = 0; i < rings; i++) {
    const u = i / seg, c = curve.getPointAt(u), rr = r0 + (r1 - r0) * u;
    for (let j = 0; j < per; j++) {
      const k = i * per + j;
      n.fromBufferAttribute(pos, k).sub(c).multiplyScalar(rr).add(c);
      pos.setXYZ(k, n.x, n.y, n.z);
    }
  }
  g.computeVertexNormals();
  return g;
}

// X-stitched (sewn shut) eye.
export function stitchedEye(parent, r, pos, color = '#1a1020') {
  const g = pivot(parent, pos[0], pos[1], pos[2]);
  const geo = new THREE.CylinderGeometry(r * 0.08, r * 0.08, r * 1.6, 8);
  mesh(geo, matte(color, 0.9), g, [0, 0, 0], null, [0, 0, Math.PI / 4]);
  mesh(geo, matte(color, 0.9), g, [0, 0, 0], null, [0, 0, -Math.PI / 4]);
  return g;
}

// Ring of teeth along an arc (grins).
export function teethArc(parent, cx, cy, cz, radius, from, to, count, size, mat, down = true) {
  const g = pivot(parent, cx, cy, cz);
  for (let i = 0; i < count; i++) {
    const a = from + (to - from) * (i / (count - 1));
    const t = mesh(cone(size * 0.45, size, 10), mat, g, [Math.cos(a) * radius, Math.sin(a) * radius, 0]);
    t.rotation.z = down ? Math.PI : 0;
    t.castShadow = false;
  }
  return g;
}

// Generic biped walk cycle used by most mascots.
export function animateBiped(rig, phase, amount, t) {
  const s = Math.sin(phase), c = Math.cos(phase);
  if (rig.legL) rig.legL.rotation.x = s * 0.55 * amount;
  if (rig.legR) rig.legR.rotation.x = -s * 0.55 * amount;
  if (rig.armL) rig.armL.rotation.x = -s * 0.45 * amount + (rig.armRestX || 0);
  if (rig.armR) rig.armR.rotation.x = s * 0.45 * amount + (rig.armRestX || 0);
  if (rig.body) {
    rig.body.position.y = (rig.bodyY || 0) + Math.abs(c) * 0.06 * amount;
    rig.body.rotation.z = s * 0.05 * amount;
  }
  if (rig.head) {
    rig.head.rotation.z = Math.sin(t * 0.7) * 0.06 + s * 0.04 * amount;
  }
}

export function setShadows(obj) {
  obj.traverse((o) => { if (o.isMesh) { o.castShadow = o.castShadow !== false; o.receiveShadow = true; } });
}
