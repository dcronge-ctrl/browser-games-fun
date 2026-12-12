// The Merrymoon mascots, modelled from smooth high-segment primitives, lathes and tubes.
import * as THREE from 'three';
import { plush, glossy, rubber, porcelain, matte, glow, mesh, pivot, sphere, capsule, cone, lathe, tube, eye, stitchedEye, animateBiped } from './common.js';
import { wingTexture, spotsTexture } from '../engine/textures.js';

function teethAlong(parent, points, count, size, mat, dir = -1, scaleFn) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
  for (let i = 0; i < count; i++) {
    const p = curve.getPointAt((i + 0.5) / count);
    const s = scaleFn ? scaleFn(i / (count - 1)) : 1;
    const t = mesh(cone(size * 0.42 * s, size * s, 10), mat, parent, [p.x, p.y + dir * size * s * 0.4, p.z]);
    if (dir < 0) t.rotation.z = Math.PI;
    t.castShadow = false;
  }
}

// ---------------------------------------------------------------- SUNNY BUMBLES
export function buildSunny({ torn = false } = {}) {
  const root = new THREE.Group();
  const yellow = plush('#f2b822', '#ffe9a0');
  const orange = plush('#e8701a', '#ffb070');
  const cream = plush('#f6e3b8', '#ffffff');
  const dark = glossy('#1a0c06');
  const body = pivot(root, 0, 0, 0);
  const rig = { body, bodyY: 0, armRestX: 0 };

  // legs
  for (const sx of [-1, 1]) {
    const hip = pivot(body, sx * 0.25, 0.86, 0);
    mesh(capsule(0.2, 0.45), yellow, hip, [0, -0.4, 0]);
    mesh(sphere(0.22), yellow, hip, [0, -0.78, 0.1], [1, 0.55, 1.4]);
    mesh(sphere(0.12), cream, hip, [0, -0.8, 0.36], [1, 0.4, 0.4]);
    rig[sx < 0 ? 'legL' : 'legR'] = hip;
  }
  // torso
  mesh(lathe([[0.05, 0.6], [0.46, 0.74], [0.62, 1.05], [0.56, 1.42], [0.38, 1.72], [0.2, 1.84], [0.02, 1.88]]), yellow, body);
  mesh(sphere(0.4), cream, body, [0, 1.12, 0.42], [1, 1.12, 0.38]);
  // embroidered sun emblem
  const emb = pivot(body, 0, 1.18, 0.57);
  mesh(sphere(0.12), orange, emb, [0, 0, 0], [1, 1, 0.35]);
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const r = mesh(cone(0.035, 0.1, 8), orange, emb, [Math.cos(a) * 0.18, Math.sin(a) * 0.18, -0.01]);
    r.rotation.z = a - Math.PI / 2;
  }
  // bowtie
  const bow = pivot(body, 0, 1.78, 0.3);
  mesh(cone(0.12, 0.22, 16), plush('#c4122f'), bow, [-0.12, 0, 0], null, [0, 0, -Math.PI / 2]);
  mesh(cone(0.12, 0.22, 16), plush('#c4122f'), bow, [0.12, 0, 0], null, [0, 0, Math.PI / 2]);
  mesh(sphere(0.06), plush('#8a0a1f'), bow);
  // arms
  for (const sx of [-1, 1]) {
    const sh = pivot(body, sx * 0.52, 1.6, 0);
    sh.rotation.z = sx * 0.18;
    mesh(capsule(0.15, 0.7), yellow, sh, [0, -0.45, 0]);
    mesh(sphere(0.2), yellow, sh, [0, -0.92, 0.02]);
    mesh(sphere(0.11), cream, sh, [0, -0.98, 0.12], [1, 0.8, 0.5]);
    for (let k = -1; k <= 1; k++) {
      const cl = mesh(cone(0.035, 0.16, 10), dark, sh, [k * 0.08, -1.1, 0.1]);
      cl.rotation.x = Math.PI + 0.4;
    }
    rig[sx < 0 ? 'armL' : 'armR'] = sh;
  }
  // head
  const head = pivot(body, 0, 1.92, 0);
  rig.head = head;
  mesh(sphere(0.56), yellow, head, [0, 0.45, 0], [1, 0.93, 0.95]);
  mesh(sphere(0.27), cream, head, [0, 0.3, 0.42], [1.3, 0.88, 0.85]);
  mesh(sphere(0.09), dark, head, [0, 0.42, 0.65], [1.35, 0.9, 0.9]);
  const grinPts = [[-0.36, 0.3, 0.42], [-0.22, 0.16, 0.58], [0, 0.12, 0.63], [0.22, 0.16, 0.58], [0.36, 0.3, 0.42]];
  mesh(tube(grinPts, torn ? 0.04 : 0.028), matte('#2a0606', 0.6), head);
  teethAlong(head, grinPts, torn ? 13 : 11, torn ? 0.1 : 0.06, glossy('#f8f1dc', 0.25), -1, (u) => 0.7 + Math.sin(u * Math.PI) * 0.5);
  // ears
  for (const sx of [-1, 1]) {
    mesh(sphere(0.18), yellow, head, [sx * 0.4, 0.9, -0.02], [1, 1, 0.45]);
    mesh(sphere(0.1), cream, head, [sx * 0.4, 0.89, 0.05], [1, 1, 0.3]);
  }
  // sun mane
  const mane = pivot(head, 0, 0.45, -0.18);
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    const len = i % 2 ? 0.3 : 0.42;
    const c = mesh(cone(0.11, len, 16), i % 2 ? yellow : orange, mane, [Math.cos(a) * (0.55 + len / 2), Math.sin(a) * (0.5 + len / 2), 0]);
    c.rotation.z = a - Math.PI / 2;
  }
  // eyes
  const eyes = [];
  if (torn) {
    eyes.push(eye(head, 0.15, [-0.21, 0.6, 0.42], { iris: '#111', glowColor: '#ff5a1f' }));
    const socket = mesh(sphere(0.12), matte('#120404', 1), head, [0.21, 0.6, 0.45], [1, 1, 0.5]);
    const red = mesh(sphere(0.045, 16, 12), glow('#ff1a1a', 6), head, [0.21, 0.6, 0.5]);
    red.castShadow = false;
    eyes.push({ irisMat: red.material, glowOnly: true });
    // rips and stuffing
    for (let i = 0; i < 9; i++) {
      mesh(sphere(0.09 + (i % 3) * 0.03, 16, 12), plush('#f4f1ea'), body, [-0.15 + (i % 3) * 0.12, 0.95 + Math.floor(i / 3) * 0.11, 0.5 + (i % 2) * 0.05]);
    }
    mesh(sphere(0.2, 24, 16), matte('#2a1208', 1), body, [0.3, 1.45, 0.38], [1, 0.4, 0.3]);
    mesh(sphere(0.15, 24, 16), matte('#2a1208', 1), head, [-0.35, 0.3, 0.38], [0.8, 0.5, 0.3]);
    mesh(tube([[0.1, 0.8, 0.45], [0.25, 0.7, 0.48], [0.35, 0.5, 0.4]], 0.012), matte('#111'), head);
  } else {
    eyes.push(eye(head, 0.15, [-0.21, 0.6, 0.42], { iris: '#14304a', glowColor: '#ff7a1a' }));
    eyes.push(eye(head, 0.15, [0.21, 0.6, 0.42], { iris: '#14304a', glowColor: '#ff7a1a' }));
  }
  root.scale.setScalar(torn ? 1.12 : 1.05);
  return {
    root, rig, head, eyes, height: torn ? 2.9 : 2.7, faceY: 2.45 * (torn ? 1.12 : 1.05),
    animate(dt, t, speed, state) {
      const amt = Math.min(1, speed / 2.5);
      this.phase = (this.phase || 0) + dt * (2.2 + speed * 1.6);
      animateBiped(rig, this.phase, amt, t);
      head.rotation.y = state === 'chase' ? 0 : Math.sin(t * 0.4) * 0.35;
      head.rotation.x = state === 'chase' ? 0.12 : Math.sin(t * 0.3) * 0.05;
      if (state === 'chase') { rig.armL.rotation.x -= 0.9; rig.armR.rotation.x -= 0.9; }
    },
  };
}

// ---------------------------------------------------------------- CHOMPSY
export function buildChompsy() {
  const root = new THREE.Group();
  const green = rubber('#3fa34d');
  const light = rubber('#c9e39a');
  const red = rubber('#d4272c');
  const yel = rubber('#f2c230');
  const teethMat = glossy('#fffbe6', 0.2);
  const rig = {};
  // wheeled cart
  const cart = pivot(root, 0, 0, 0);
  mesh(lathe([[0.02, 0.16], [0.62, 0.18], [0.66, 0.3], [0.6, 0.44], [0.02, 0.46]], 48), red, cart, null, [1, 1, 1.2]);
  mesh(new THREE.TorusGeometry(0.62, 0.05, 12, 64), yel, cart, [0, 0.44, 0], [1, 1.2, 1], [Math.PI / 2, 0, 0]);
  rig.wheels = [];
  for (const [x, z] of [[-0.5, 0.5], [0.5, 0.5], [-0.5, -0.5], [0.5, -0.5]]) {
    const w = pivot(cart, x, 0.17, z);
    mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.12, 32), matte('#222', 0.5), w, null, null, [0, 0, Math.PI / 2]);
    mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.13, 16), yel, w, null, null, [0, 0, Math.PI / 2]);
    rig.wheels.push(w);
  }
  // spring column
  const spring = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 40 }, (_, i) => new THREE.Vector3(Math.cos(i * 0.9) * 0.15, 0.45 + i * 0.008, Math.sin(i * 0.9) * 0.15))), 160, 0.025, 8);
  mesh(spring, matte('#bbb', 0.3, 0.9), cart);
  const body = pivot(root, 0, 0.72, 0);
  rig.body = body; rig.bodyY = 0.72;
  mesh(lathe([[0.04, 0], [0.42, 0.12], [0.5, 0.45], [0.42, 0.8], [0.28, 0.98], [0.04, 1.02]]), green, body);
  for (let i = 0; i < 4; i++) mesh(sphere(0.3), light, body, [0, 0.2 + i * 0.17, 0.27], [1.15 - i * 0.12, 0.32, 0.5]);
  // back ridges
  for (let i = 0; i < 6; i++) {
    const r = mesh(cone(0.06, 0.16, 10), rubber('#2d7a39'), body, [0, 0.15 + i * 0.15, -0.44 + i * 0.03]);
    r.rotation.x = -0.6;
  }
  // tail
  let tail = pivot(body, 0, 0.12, -0.4);
  rig.tail = [];
  for (let i = 0; i < 7; i++) {
    const seg = pivot(tail, 0, 0, i === 0 ? 0 : -0.2);
    mesh(sphere(0.16 - i * 0.018), green, seg, null, [1, 0.8, 1.4]);
    rig.tail.push(seg);
    tail = seg;
  }
  // stubby arms
  for (const sx of [-1, 1]) {
    const sh = pivot(body, sx * 0.42, 0.62, 0.1);
    mesh(capsule(0.08, 0.28), green, sh, [0, -0.18, 0.08], null, [0.6, 0, 0]);
    for (let k = -1; k <= 1; k++) mesh(cone(0.025, 0.08, 8), teethMat, sh, [k * 0.04, -0.36, 0.25], null, [1.9, 0, 0]);
    rig[sx < 0 ? 'armL' : 'armR'] = sh;
  }
  // bandana
  mesh(new THREE.TorusGeometry(0.3, 0.06, 12, 48), plush('#d62f3c'), body, [0, 0.92, 0], null, [Math.PI / 2, 0, 0]);
  // head with hinged jaw
  const head = pivot(body, 0, 1.02, 0.05);
  rig.head = head;
  mesh(sphere(0.38), green, head, [0, 0.16, 0.3], [1, 0.62, 1.55]);
  mesh(sphere(0.3), rubber('#7a1420'), head, [0, 0.02, 0.4], [0.9, 0.35, 1.3]);
  const upperTeeth = [];
  for (let side = -1; side <= 1; side += 2) for (let i = 0; i < 7; i++) upperTeeth.push([side * (0.3 - i * 0.025), 0.01, 0.18 + i * 0.09]);
  for (const p of upperTeeth) { const t = mesh(cone(0.03, 0.11, 8), teethMat, head, p); t.rotation.z = Math.PI; t.castShadow = false; }
  mesh(sphere(0.04), matte('#0d1a0d'), head, [-0.09, 0.25, 0.86]);
  mesh(sphere(0.04), matte('#0d1a0d'), head, [0.09, 0.25, 0.86]);
  const eyes = [];
  for (const sx of [-1, 1]) {
    mesh(sphere(0.17), green, head, [sx * 0.2, 0.36, 0.08], [1, 0.9, 1]);
    eyes.push(eye(head, 0.13, [sx * 0.2, 0.42, 0.16], { iris: '#e6c21a', pupil: '#000', glowColor: '#ffd21a' }));
    eyes[eyes.length - 1].pupil.scale.set(0.35, 1.3, 0.4);
  }
  const jaw = pivot(head, 0, 0.0, 0.0);
  rig.jaw = jaw;
  mesh(sphere(0.34), green, jaw, [0, -0.1, 0.32], [0.95, 0.38, 1.45]);
  mesh(sphere(0.28), light, jaw, [0, -0.15, 0.32], [0.9, 0.25, 1.35]);
  for (let side = -1; side <= 1; side += 2) for (let i = 0; i < 6; i++) { const t = mesh(cone(0.028, 0.1, 8), teethMat, jaw, [side * (0.26 - i * 0.025), -0.02, 0.22 + i * 0.09]); t.castShadow = false; }
  return {
    root, rig, head, eyes, height: 2.0, faceY: 1.9,
    animate(dt, t, speed, state) {
      for (const w of rig.wheels) w.rotation.x += dt * speed * 5.5;
      body.position.y = rig.bodyY + Math.abs(Math.sin(t * (4 + speed * 2))) * 0.05 * Math.min(1, speed);
      body.rotation.z = Math.sin(t * 3) * 0.06 * Math.min(1, speed + 0.3);
      const chompRate = state === 'chase' ? 11 : 2.5;
      jaw.rotation.x = 0.15 + Math.max(0, Math.sin(t * chompRate)) * (state === 'chase' ? 0.6 : 0.25);
      rig.tail.forEach((s, i) => { s.rotation.y = Math.sin(t * 3 - i * 0.6) * 0.18; });
      head.rotation.y = state === 'chase' ? 0 : Math.sin(t * 0.5) * 0.4;
      rig.armL.rotation.x = Math.sin(t * 6) * 0.3; rig.armR.rotation.x = -Math.sin(t * 6) * 0.3;
    },
  };
}

// ---------------------------------------------------------------- LULLA (sheep-moth)
export function buildLulla() {
  const root = new THREE.Group();
  const wool = plush('#efe8f7', '#ffffff');
  const face = plush('#4a3a63', '#9a86c4');
  const hoof = glossy('#2a1f2e', 0.3);
  const horn = porcelain('#e9dcc0');
  const rig = { armRestX: -0.35 };
  const body = pivot(root, 0, 0, 0);
  rig.body = body; rig.bodyY = 0;
  for (const sx of [-1, 1]) {
    const hip = pivot(body, sx * 0.17, 1.3, 0);
    mesh(capsule(0.065, 1.05), face, hip, [0, -0.6, 0]);
    mesh(sphere(0.11), wool, hip, [0, -0.15, 0]);
    mesh(new THREE.CylinderGeometry(0.07, 0.1, 0.14, 20), hoof, hip, [0, -1.22, 0.02]);
    rig[sx < 0 ? 'legL' : 'legR'] = hip;
  }
  // wool cloud body
  const pts = [[0, 1.7, 0, 0.36], [0.2, 1.55, 0.08, 0.27], [-0.22, 1.58, 0.06, 0.27], [0.15, 1.85, 0.1, 0.25], [-0.16, 1.86, 0.08, 0.25], [0, 1.45, 0.12, 0.26], [0.24, 1.72, -0.12, 0.25], [-0.24, 1.72, -0.14, 0.25], [0, 1.98, -0.05, 0.22], [0, 1.6, -0.22, 0.27], [0.12, 1.38, -0.05, 0.22], [-0.12, 1.38, -0.05, 0.22], [0.3, 1.9, 0, 0.18], [-0.3, 1.9, 0, 0.18]];
  for (const [x, y, z, r] of pts) mesh(sphere(r, 32, 24), wool, body, [x, y, z]);
  // wind-up key
  const key = pivot(body, 0, 1.7, -0.45);
  rig.key = key;
  mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.25, 12), matte('#b08d3c', 0.3, 0.9), key, [0, 0, -0.1], null, [Math.PI / 2, 0, 0]);
  for (const sx of [-1, 1]) mesh(new THREE.TorusGeometry(0.1, 0.03, 12, 32), matte('#b08d3c', 0.3, 0.9), key, [sx * 0.11, 0, -0.24]);
  // wings
  const wmat = new THREE.MeshStandardMaterial({ map: wingTexture(), side: THREE.DoubleSide, roughness: 0.7, transparent: true, opacity: 0.93 });
  rig.wings = [];
  const wingShape = (big) => {
    const s = new THREE.Shape();
    const L = big ? 1.1 : 0.75, H = big ? 0.75 : 0.5;
    s.moveTo(0, 0); s.bezierCurveTo(L * 0.3, H * 1.1, L * 1.0, H * 1.2, L, H * 0.5);
    s.bezierCurveTo(L * 1.05, 0, L * 0.6, -H * 0.4, 0, 0);
    const g = new THREE.ShapeGeometry(s, 24);
    const uv = g.attributes.uv, p = g.attributes.position;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i) / L, (p.getY(i) + H * 0.4) / (H * 1.6));
    return g;
  };
  for (const sx of [-1, 1]) for (const big of [true, false]) {
    const wp = pivot(body, sx * 0.12, big ? 1.85 : 1.6, -0.28);
    const m = mesh(wingShape(big), wmat, wp, null, [sx, 1, 1]);
    m.rotation.z = big ? 0.25 : -0.45;
    wp.rotation.y = sx * -0.6;
    wp.userData.sx = sx; wp.userData.base = sx * -0.6;
    rig.wings.push(wp);
  }
  // arms
  for (const sx of [-1, 1]) {
    const sh = pivot(body, sx * 0.33, 1.88, 0.05);
    sh.rotation.z = sx * 0.12;
    mesh(sphere(0.12), wool, sh);
    mesh(capsule(0.05, 0.95), face, sh, [0, -0.55, 0]);
    mesh(new THREE.CylinderGeometry(0.05, 0.075, 0.1, 16), hoof, sh, [0, -1.08, 0]);
    rig[sx < 0 ? 'armL' : 'armR'] = sh;
  }
  // neck + head
  mesh(capsule(0.07, 0.3), face, body, [0, 2.12, 0.08], null, [0.3, 0, 0]);
  const head = pivot(body, 0, 2.28, 0.16);
  rig.head = head;
  mesh(sphere(0.22), face, head, [0, 0.08, 0.06], [0.85, 1.25, 1.05]);
  mesh(sphere(0.12), face, head, [0, -0.08, 0.18], [1, 0.8, 1]);
  for (let i = 0; i < 6; i++) mesh(sphere(0.1, 24, 16), wool, head, [Math.cos(i) * 0.12, 0.3 + (i % 2) * 0.04, Math.sin(i) * 0.08 - 0.02]);
  for (const sx of [-1, 1]) {
    stitchedEye(head, 0.06, [sx * 0.09, 0.12, 0.27], '#e8dff5');
    const h = mesh(new THREE.TorusGeometry(0.1, 0.035, 12, 32, Math.PI * 1.5), horn, head, [sx * 0.2, 0.2, -0.02]);
    h.rotation.set(0, sx * Math.PI / 2, 0);
    mesh(sphere(0.11, 24, 16), face, head, [sx * 0.23, 0.02, 0], [0.4, 0.9, 0.5], [0, 0, sx * 0.9]);
    // feathery antennae
    const ant = tube([[sx * 0.05, 0.32, 0.05], [sx * 0.15, 0.55, 0.12], [sx * 0.3, 0.7, 0.1], [sx * 0.42, 0.72, 0.02]], 0.012, 24);
    mesh(ant, face, head);
    mesh(sphere(0.05, 16, 12), wool, head, [sx * 0.42, 0.72, 0.02]);
  }
  mesh(tube([[-0.06, -0.12, 0.27], [0, -0.14, 0.3], [0.06, -0.12, 0.27]], 0.01, 12), matte('#e8dff5'), head);
  return {
    root, rig, head, eyes: [], height: 2.6, faceY: 2.4,
    animate(dt, t, speed, state) {
      this.phase = (this.phase || 0) + dt * (1.5 + speed * 1.8);
      animateBiped(rig, this.phase, Math.min(1, speed / 2), t);
      for (const w of rig.wings) {
        const flap = state === 'chase' ? Math.sin(t * 14) * 0.6 : Math.sin(t * 1.4) * 0.15;
        w.rotation.y = w.userData.base + w.userData.sx * flap;
      }
      rig.key.rotation.z += dt * (state === 'chase' ? 8 : 1.2);
      head.rotation.z = Math.sin(t * 0.9) * 0.25;
      head.rotation.y = Math.sin(t * 0.37) * 0.6;
      head.rotation.x = state === 'investigate' ? -0.2 + Math.sin(t * 5) * 0.08 : 0;
    },
  };
}

// ---------------------------------------------------------------- DOT & DASH (ladybug ballerinas)
const POSES = [
  { aL: [-2.6, 0, 0.3], aR: [-2.6, 0, -0.3], h: [0, 0, 0.2], lL: 0, lR: 0 },
  { aL: [-1.4, 0, 0.6], aR: [0.2, 0, -0.4], h: [0.2, 0.5, -0.3], lL: -0.4, lR: 0.2 },
  { aL: [-0.6, 0, 1.2], aR: [-0.6, 0, -1.2], h: [-0.3, 0, 0.5], lL: 0, lR: -0.9 },
  { aL: [-3.0, 0, 0], aR: [-1.5, 0, -0.2], h: [0.4, -0.6, 0], lL: 0.3, lR: -0.3 },
  { aL: [-1.6, 0.4, 0.2], aR: [-1.6, -0.4, -0.2], h: [0, 0, 0.9], lL: 0, lR: 0 },
];

export function buildDoll({ variant = 'dot' } = {}) {
  const root = new THREE.Group();
  const dressCol = variant === 'dot' ? '#d4142a' : '#1f8a8a';
  const spots = spotsTexture(dressCol);
  spots.repeat.set(3, 2);
  const dress = new THREE.MeshPhysicalMaterial({ map: spots, roughness: 0.6, sheen: 0.15, sheenColor: new THREE.Color('#ffffff'), side: THREE.DoubleSide });
  const shell = new THREE.MeshPhysicalMaterial({ map: spots, roughness: 0.15, clearcoat: 1 });
  const skin = porcelain('#f3e6dc');
  const black = glossy('#0b0b0d', 0.1);
  const rig = {};
  const body = pivot(root, 0, 0, 0);
  rig.body = body; rig.bodyY = 0;
  for (const sx of [-1, 1]) {
    const hip = pivot(body, sx * 0.08, 0.74, 0);
    mesh(capsule(0.045, 0.6), skin, hip, [0, -0.35, 0]);
    mesh(sphere(0.06), black, hip, [0, -0.7, 0.04], [0.8, 0.6, 1.6]);
    rig[sx < 0 ? 'legL' : 'legR'] = hip;
  }
  mesh(lathe([[0.04, 0.95], [0.16, 0.9], [0.4, 0.76], [0.52, 0.7], [0.3, 0.68], [0.04, 0.67]], 64), dress, body);
  mesh(lathe([[0.04, 0.78], [0.15, 0.85], [0.17, 1.0], [0.12, 1.15], [0.04, 1.2]], 48), dress, body);
  for (const sx of [-1, 1]) mesh(sphere(0.17), shell, body, [sx * 0.09, 1.02, -0.12], [0.7, 1.2, 0.5], [0.1, sx * 0.3, sx * 0.15]);
  for (const sx of [-1, 1]) {
    const sh = pivot(body, sx * 0.15, 1.12, 0);
    mesh(capsule(0.035, 0.42), skin, sh, [0, -0.24, 0]);
    mesh(sphere(0.045), skin, sh, [0, -0.5, 0]);
    rig[sx < 0 ? 'armL' : 'armR'] = sh;
  }
  mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.1, 16), skin, body, [0, 1.22, 0]);
  const head = pivot(body, 0, 1.25, 0);
  rig.head = head;
  mesh(sphere(0.2), skin, head, [0, 0.18, 0], [0.95, 1.05, 0.95]);
  const cap = new THREE.SphereGeometry(0.212, 48, 24, 0, Math.PI * 2, 0, Math.PI * 0.42);
  mesh(cap, black, head, [0, 0.19, -0.02], null, [-0.35, 0, 0]);
  const eyes = [];
  for (const sx of [-1, 1]) {
    const e = mesh(sphere(0.06), black, head, [sx * 0.075, 0.17, 0.16], [1, 1.25, 0.6]);
    mesh(sphere(0.015, 12, 8), new THREE.MeshBasicMaterial({ color: '#fff' }), head, [sx * 0.075 + 0.015, 0.2, 0.195]);
    mesh(sphere(0.035, 16, 12), porcelain('#f2a3a8'), head, [sx * 0.12, 0.09, 0.15], [1, 0.6, 0.4]);
    mesh(tube([[sx * 0.04, 0.36, 0.02], [sx * 0.1, 0.48, 0.0], [sx * 0.16, 0.52, -0.05]], 0.008, 16), black, head);
    mesh(sphere(0.025, 16, 12), black, head, [sx * 0.16, 0.52, -0.05]);
    eyes.push({ irisMat: e.material, glowOnly: true });
  }
  mesh(tube([[-0.035, 0.06, 0.17], [0, 0.045, 0.18], [0.035, 0.06, 0.17]], 0.007, 12), matte('#8a0a14'), head);
  if (variant === 'dash') mesh(tube([[0.02, 0.32, 0.12], [0.06, 0.22, 0.17], [0.03, 0.12, 0.18], [0.07, 0.04, 0.16]], 0.004, 24), matte('#3a2a2a'), head);
  let poseIdx = 0;
  const applyPose = (i) => {
    const p = POSES[i % POSES.length];
    rig.armL.rotation.set(...p.aL); rig.armR.rotation.set(...p.aR);
    head.rotation.set(...p.h); rig.legL.rotation.x = p.lL; rig.legR.rotation.x = p.lR;
  };
  applyPose(variant === 'dot' ? 0 : 2);
  return {
    root, rig, head, eyes, height: 1.6, faceY: 1.45,
    nextPose() { poseIdx = (poseIdx + 1 + Math.floor(Math.random() * 3)) % POSES.length; applyPose(poseIdx); },
    animate(dt, t, speed, state) {
      if (speed > 0.1) body.rotation.y += dt * 10;
      else body.rotation.y = 0;
    },
  };
}

// ---------------------------------------------------------------- PROFESSOR HOOTSWORTH
export function buildHootsworth() {
  const root = new THREE.Group();
  const brown = plush('#7a5130', '#c4996a');
  const cream = plush('#e8d3a8', '#fff6dd');
  const dark = plush('#4a2e18', '#8a6040');
  const beak = glossy('#e09a2a', 0.3);
  const rig = {};
  const body = pivot(root, 0, 0, 0);
  rig.body = body; rig.bodyY = 0;
  for (const sx of [-1, 1]) {
    const hip = pivot(body, sx * 0.22, 0.42, 0.05);
    mesh(capsule(0.1, 0.22), dark, hip, [0, -0.2, 0]);
    for (let k = -1; k <= 1; k++) {
      const t = mesh(cone(0.04, 0.2, 10), beak, hip, [k * 0.07, -0.38, 0.14]);
      t.rotation.x = Math.PI / 2 + 0.3;
    }
    rig[sx < 0 ? 'legL' : 'legR'] = hip;
  }
  mesh(lathe([[0.05, 0.32], [0.48, 0.48], [0.64, 0.9], [0.58, 1.32], [0.42, 1.62], [0.05, 1.76]]), brown, body);
  mesh(sphere(0.44), cream, body, [0, 0.98, 0.3], [1, 1.25, 0.45]);
  for (let r = 0; r < 4; r++) for (let i = -2; i <= 2; i++) mesh(cone(0.05, 0.08, 8), dark, body, [i * 0.12 + (r % 2) * 0.06, 0.65 + r * 0.17, 0.5], null, [Math.PI, 0, 0]);
  for (const sx of [-1, 1]) {
    const sh = pivot(body, sx * 0.58, 1.36, 0);
    mesh(sphere(0.42), dark, sh, [sx * 0.05, -0.38, 0], [0.24, 1, 0.62]);
    for (let k = 0; k < 4; k++) mesh(cone(0.07, 0.3, 10), dark, sh, [sx * 0.05, -0.82, -0.15 + k * 0.1], null, [Math.PI, 0, 0]);
    rig[sx < 0 ? 'armL' : 'armR'] = sh;
  }
  // tie
  mesh(cone(0.07, 0.35, 4), plush('#2a3e8a'), body, [0, 1.42, 0.52], null, [Math.PI - 0.25, Math.PI / 4, 0]);
  const head = pivot(body, 0, 1.58, 0);
  rig.head = head;
  mesh(sphere(0.5), brown, head, [0, 0.3, 0], [1.05, 0.9, 0.95]);
  mesh(sphere(0.42), cream, head, [0, 0.28, 0.25], [1.1, 0.92, 0.38]);
  const beakM = mesh(cone(0.07, 0.24, 16), beak, head, [0, 0.18, 0.52]);
  beakM.rotation.x = Math.PI / 2 + 0.6;
  for (const sx of [-1, 1]) {
    const tuft = mesh(cone(0.1, 0.36, 16), dark, head, [sx * 0.34, 0.76, 0]);
    tuft.rotation.z = -sx * 0.4;
  }
  const eyes = [];
  for (const sx of [-1, 1]) {
    eyes.push(eye(head, 0.15, [sx * 0.19, 0.36, 0.38], { iris: '#e8c22a', glowColor: '#ffe27a' }));
    mesh(new THREE.TorusGeometry(0.19, 0.018, 12, 48), matte('#b8902a', 0.3, 0.9), head, [sx * 0.19, 0.36, 0.5]);
  }
  mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.06, 8), matte('#b8902a', 0.3, 0.9), head, [0, 0.38, 0.52], null, [0, 0, Math.PI / 2]);
  // mortarboard
  const hat = pivot(head, 0, 0.74, -0.02);
  hat.rotation.set(-0.12, 0.2, 0.08);
  mesh(new THREE.CylinderGeometry(0.3, 0.32, 0.16, 32), matte('#151515', 0.6), hat);
  mesh(new THREE.BoxGeometry(0.82, 0.04, 0.82), matte('#151515', 0.6), hat, [0, 0.1, 0]);
  mesh(tube([[0, 0.13, 0], [0.3, 0.12, 0.3], [0.38, -0.05, 0.38], [0.38, -0.2, 0.4]], 0.012, 16), matte('#d4a62a', 0.6), hat);
  rig.headPhase = 0;
  return {
    root, rig, head, eyes, height: 2.5, faceY: 2.0,
    animate(dt, t, speed, state) {
      this.phase = (this.phase || 0) + dt * (2 + speed * 2.2);
      animateBiped(rig, this.phase, Math.min(1, speed / 2), t);
      body.rotation.z = Math.sin(this.phase) * 0.12 * Math.min(1, speed);
      if (state === 'patrol' || state === 'search') {
        // owl-like scanning: sharp head turns
        rig.headPhase += dt;
        const steps = [0, 0.9, 0, -0.9, 0, 1.4, -1.4];
        const target = steps[Math.floor(rig.headPhase / 1.6) % steps.length];
        head.rotation.y += (target - head.rotation.y) * Math.min(1, dt * 10);
      } else head.rotation.y *= 0.8;
      rig.armL.rotation.z = -0.1 - (state === 'chase' ? Math.abs(Math.sin(t * 10)) * 0.8 : 0);
      rig.armR.rotation.z = 0.1 + (state === 'chase' ? Math.abs(Math.sin(t * 10)) * 0.8 : 0);
    },
  };
}

export function buildMascot(kind, opts) {
  switch (kind) {
    case 'sunny': return buildSunny(opts);
    case 'sunnyTorn': return buildSunny({ torn: true });
    case 'chompsy': return buildChompsy();
    case 'lulla': return buildLulla();
    case 'dot': return buildDoll({ variant: 'dot' });
    case 'dash': return buildDoll({ variant: 'dash' });
    case 'hoots': return buildHootsworth();
  }
  throw new Error('unknown mascot ' + kind);
}
