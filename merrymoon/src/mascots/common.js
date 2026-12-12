// Shared materials and smooth-part builders for the procedurally modelled mascots.
import * as THREE from 'three';
import { fabricBump } from '../engine/textures.js';

const matCache = new Map();
function cm(key, fn) { if (!matCache.has(key)) matCache.set(key, fn()); return matCache.get(key); }

export function plush(color, sheen) {
  return cm('plush' + color + sheen, () => {
    const c = new THREE.Color(color);
    return new THREE.MeshPhysicalMaterial({
      color: c,
      roughness: 0.92,
      sheen: 1,
      sheenRoughness: 0.4,
      sheenColor: sheen ? new THREE.Color(sheen) : c.clone().lerp(new THREE.Color('#ffffff'), 0.45),
      bumpMap: fabricBump(),
      bumpScale: 1.2,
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

// Cartoon eye: glossy sclera, coloured iris, pupil and a specular dot.
export function eye(parent, r, pos, { iris = '#3b2a1a', pupil = '#050505', glowColor = null, look = [0, 0] } = {}) {
  const g = pivot(parent, pos[0], pos[1], pos[2]);
  mesh(sphere(r), glossy('#f7f3ea', 0.08), g);
  const irisMat = glowColor ? new THREE.MeshStandardMaterial({ color: iris, emissive: glowColor, emissiveIntensity: 0.0, roughness: 0.2 }) : glossy(iris, 0.1);
  const ir = mesh(sphere(r * 0.62), irisMat, g, [0, 0, r * 0.78], [1, 1, 0.45]);
  const pu = mesh(sphere(r * 0.34), glossy(pupil, 0.05), g, [0, 0, r * 0.95], [1, 1, 0.4]);
  const hl = mesh(sphere(r * 0.1, 12, 8), new THREE.MeshBasicMaterial({ color: '#ffffff' }), g, [r * 0.2, r * 0.22, r * 1.1]);
  hl.castShadow = false;
  g.rotation.set(look[1], look[0], 0);
  return { group: g, irisMat, iris: ir, pupil: pu };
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
