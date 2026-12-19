// The Merrymoon mascots (v1.2 remodel). Built like real walk-around costumes and animatronics:
// articulated limbs with elbows/knees, fingered hands, glass eyes with lids set in sockets,
// sculpted muzzles, seams and stitching, worn and stained fabric. Static detail is merged per
// material so each model stays at a reasonable draw-call count.
import * as THREE from 'three';
import {
  plush, glossy, rubber, porcelain, matte, glow, painted, mesh, pivot, sphere, capsule, cone, lathe, tube,
  eye, stitchedEye, animateBiped, Parts, seam, hand, lock, fur, wear,
} from './common.js';
import { wingTexture, spotsTexture, scaleBump, wornPaint, featherTexture, porcelainTexture } from '../engine/textures.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);

// Row of slightly irregular costume teeth along a curve (rounded, yellowed, not cones).
function teethRow(parent, points, count, size, mat, dir = -1, rnd = 1) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => V(...p)));
  const P = new Parts();
  for (let i = 0; i < count; i++) {
    const u = (i + 0.5) / count, p = curve.getPointAt(u), t = curve.getTangentAt(u);
    const mid = 1 - Math.abs(u - 0.5) * 0.9;
    const h = size * (0.75 + mid * 0.45) * (1 + Math.sin(i * 7.3 * rnd) * 0.12);
    const g = capsule(size * 0.32, h * 0.6, 4, 10);
    P.add(g, [p.x, p.y + dir * h * 0.32, p.z], [1, 1, 0.75], [0, Math.atan2(t.x, t.z) + Math.PI / 2, Math.sin(i * 3.1) * 0.08]);
  }
  return P.build(mat, parent, false);
}

// Sharp teeth (for Chompsy) — irregular cones.
function fangRow(parent, pts, size, mat, dir) {
  const P = new Parts();
  pts.forEach((p, i) => {
    const s = size * (0.7 + ((i * 37) % 10) / 18);
    P.add(cone(s * 0.32, s, 10), [p[0], p[1] + dir * s * 0.4, p[2]], null, [dir < 0 ? Math.PI : 0, 0, Math.sin(i * 1.7) * 0.15]);
  });
  return P.build(mat, parent, false);
}

function limb(parent, mat, { x, y, z = 0, upper, lower, r1, r2, bend, cuff = null, pile = null }) {
  const sh = pivot(parent, x, y, z);
  mesh(sphere(r1 * 1.15, 32, 20), mat, sh);
  const up = mesh(capsule(r1, upper, 8, 20), mat, sh, [0, -upper / 2 - r1 * 0.3, 0]);
  const el = pivot(sh, 0, -upper - r1 * 0.5, 0);
  el.rotation.x = bend;
  mesh(sphere(r2 * 1.1, 24, 16), mat, el);
  const lo = mesh(capsule(r2, lower, 8, 20), mat, el, [0, -lower / 2 - r2 * 0.2, 0]);
  if (pile) { fur(up, mat, { seed: 41, ...pile }); fur(lo, mat, { seed: 42, ...pile, n: Math.round(pile.n * 0.85) }); }
  if (cuff) mesh(new THREE.TorusGeometry(r2 * 1.05, r2 * 0.28, 10, 32), cuff, el, [0, -lower - r2 * 0.4, 0], null, [Math.PI / 2, 0, 0]);
  return { sh, el, end: -lower - r2 * 0.6 };
}

// ---------------------------------------------------------------- SUNNY BUMBLES
// A walk-around sun-lion bear costume: heavy acrylic fur, felt mane locks, glass eyes,
// a hinged jaw with a row of moulded teeth. The torn variant has the skin split open over
// the animatronic frame.
export function buildSunny({ torn = false } = {}) {
  const root = new THREE.Group();
  const yellow = plush(torn ? '#b88a2a' : '#d7a32c', '#f0d28a', torn ? 3 : 1);
  const orange = plush(torn ? '#8e4a1c' : '#bf651f', '#e8a060', 2);
  const cream = plush(torn ? '#b9a785' : '#e2d1a8', '#fff4dc', 4);
  const nose = painted('#1b0f0b', null, 0.25, { clearcoat: 0.8, clearcoatRoughness: 0.3 });
  const gum = painted('#4a1410', null, 0.55, { clearcoat: 0.4 });
  const teeth = painted('#e7dcbc', null, 0.35, { clearcoat: 0.6 });
  const claw = painted('#2a2018', null, 0.35, { clearcoat: 0.5 });
  const metal = matte('#6d6a66', 0.35, 0.9);
  const body = pivot(root, 0, 0, 0);
  const rig = { body, bodyY: 0, armRestX: -0.08 };

  // legs: thigh, knee, shin, broad paw with toes and sole pads
  for (const sx of [-1, 1]) {
    const hip = pivot(body, sx * 0.25, 0.92, 0);
    mesh(capsule(0.2, 0.28, 8, 24), yellow, hip, [0, -0.2, 0]);
    const knee = pivot(hip, 0, -0.44, 0.02);
    knee.rotation.x = 0.08;
    mesh(sphere(0.18, 28, 18), yellow, knee);
    mesh(capsule(0.17, 0.22, 8, 24), yellow, knee, [0, -0.2, 0]);
    const foot = new Parts();
    foot.add(sphere(0.2, 32, 20), [0, -0.4, 0.08], [1, 0.5, 1.45]);
    for (let k = -1; k <= 1; k++) foot.add(sphere(0.07, 16, 12), [k * 0.09, -0.41, 0.34], [1, 0.75, 1.1]);
    foot.build(yellow, knee);
    const soles = new Parts();
    soles.add(sphere(0.12, 20, 12), [0, -0.48, 0.1], [1.1, 0.12, 1.3]);
    soles.build(cream, knee);
    rig[sx < 0 ? 'legL' : 'legR'] = hip;
    rig[sx < 0 ? 'kneeL' : 'kneeR'] = knee; rig.kneeBase = 0.08; rig.kneeSign = 1;
  }

  // torso: pelvis → belly → chest → shoulders, slightly flattened front-to-back
  const torso = mesh(lathe([[0.04, 0.62], [0.4, 0.68], [0.55, 0.86], [0.6, 1.1], [0.58, 1.36], [0.53, 1.58], [0.4, 1.76], [0.24, 1.88], [0.03, 1.92]]), yellow, body);
  torso.scale.set(1, 1, 0.84);
  // v1.6: shaggy costume pile everywhere but the belly panel; matted and drooping when torn
  fur(torso, yellow, { n: 800, len: torn ? 0.075 : 0.055, rad: 0.017, droop: torn ? 0.7 : 0.35, seed: 11, keep: (p, n) => n.z < 0.3 || Math.abs(p.x) > 0.42 });
  // belly panel (separate fabric) with seam
  mesh(sphere(0.42, 48, 32), cream, body, [0, 1.14, 0.3], [0.95, 1.2, 0.48]);
  const bellyRing = [];
  for (let i = 0; i <= 24; i++) { const a = (i / 24) * Math.PI * 2; bellyRing.push([Math.cos(a) * 0.38, 1.14 + Math.sin(a) * 0.48, 0.3 + 0.18 * Math.sqrt(Math.max(0, 1 - Math.cos(a) ** 2 * 0.9 - Math.sin(a) ** 2 * 0.9))]); }
  seam(body, bellyRing, { thread: '#5a4020' });
  seam(body, [[-0.6, 0.85, 0.02], [-0.62, 1.15, 0.0], [-0.58, 1.45, 0.0], [-0.45, 1.72, 0.0]], { thread: '#6a4a18' });
  seam(body, [[0.6, 0.85, 0.02], [0.62, 1.15, 0.0], [0.58, 1.45, 0.0], [0.45, 1.72, 0.0]], { thread: '#6a4a18' });
  // embroidered sun badge: raised felt disc + flat rays
  const emb = pivot(body, 0, 1.26, 0.505);
  const embP = new Parts();
  embP.add(new THREE.CylinderGeometry(0.1, 0.1, 0.02, 32), null, null, [Math.PI / 2, 0, 0]);
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; embP.add(new THREE.BoxGeometry(0.03, 0.09, 0.012), [Math.cos(a) * 0.15, Math.sin(a) * 0.15, 0], null, [0, 0, a - Math.PI / 2]); }
  embP.build(orange, emb);
  // shoulders / deltoids
  for (const sx of [-1, 1]) fur(mesh(sphere(0.22, 32, 20), yellow, body, [sx * 0.5, 1.66, 0], [1, 0.85, 0.9]), yellow, { n: 140, len: 0.05, rad: 0.016, seed: 13 + sx, droop: torn ? 0.7 : 0.4 });
  // neck ruff and bowtie with knot and folds
  mesh(new THREE.TorusGeometry(0.27, 0.09, 16, 48), orange, body, [0, 1.88, 0.02], [1, 1, 0.8], [Math.PI / 2, 0, 0]);
  const bow = pivot(body, 0, 1.86, 0.3);
  const bowP = new Parts();
  for (const sx of [-1, 1]) {
    bowP.add(sphere(0.12, 28, 16), [sx * 0.13, 0, 0], [1.15, 0.75, 0.38], [0, 0, sx * 0.15]);
    bowP.add(capsule(0.015, 0.14, 4, 8), [sx * 0.12, 0.02, 0.04], null, [0, 0, sx * 1.2]);
  }
  bowP.build(plush('#8e1424', '#d05060', 5), bow);
  mesh(sphere(0.055, 20, 14), plush('#5e0c18', '#a04050', 5), bow, [0, 0, 0.02], [1, 1.1, 0.8]);

  // arms with elbows, fur cuffs and clawed hands
  for (const sx of [-1, 1]) {
    const L = limb(body, yellow, { x: sx * 0.58, y: 1.64, upper: 0.36, lower: 0.32, r1: 0.14, r2: 0.125, bend: -0.28, cuff: cream, pile: { n: 170, len: 0.045, rad: 0.015, droop: torn ? 0.7 : 0.45 } });
    L.sh.rotation.z = sx * 0.16;
    hand(L.el, yellow, { size: 1.55, curl: 0.55, pad: cream, claws: claw, pos: [0, L.end + 0.02, 0.01], rot: [0, sx * -0.2, 0] });
    rig[sx < 0 ? 'armL' : 'armR'] = L.sh;
    rig[sx < 0 ? 'elL' : 'elR'] = L.el; rig.elBase = -0.28;
  }

  // ---- head
  const head = pivot(body, 0, 1.95, 0);
  rig.head = head;
  mesh(capsule(0.17, 0.1, 6, 20), yellow, head, [0, 0.05, 0]); // neck
  const cran = mesh(sphere(0.5, 64, 40), yellow, head, [0, 0.5, -0.03], [1, 0.94, 0.92]); // cranium
  fur(cran, yellow, { n: 520, len: 0.05, rad: 0.015, droop: torn ? 0.5 : 0.15, seed: 12, keep: (p, n) => n.z < 0.2 || n.y > 0.55 });
  // brow ridge, cheeks
  const browP = new Parts();
  for (const sx of [-1, 1]) {
    browP.add(sphere(0.13, 28, 16), [sx * 0.17, 0.66, 0.36], [1.3, 0.55, 0.75], [0, 0, sx * -0.25]);
    browP.add(sphere(0.17, 28, 18), [sx * 0.25, 0.38, 0.3], [1, 0.85, 0.8]);
  }
  browP.build(yellow, head);
  // muzzle (upper) + nose + philtrum
  mesh(sphere(0.25, 48, 32), cream, head, [0, 0.38, 0.38], [1.05, 0.72, 0.86]);
  for (const sx of [-1, 1]) mesh(sphere(0.12, 24, 16), cream, head, [sx * 0.1, 0.34, 0.5], [1, 0.8, 0.8]);
  mesh(sphere(0.085, 32, 20), nose, head, [0, 0.47, 0.6], [1.25, 0.72, 0.85]);
  for (const sx of [-1, 1]) mesh(sphere(0.022, 12, 8), matte('#050303', 1), head, [sx * 0.04, 0.44, 0.665], [1.2, 0.7, 0.6]);
  mesh(tube([[0, 0.42, 0.64], [0, 0.36, 0.63], [0, 0.31, 0.6]], 0.008, 8), nose, head);
  // mouth: dark cavity, upper gum + teeth, hinged lower jaw
  mesh(sphere(0.19, 32, 20), matte('#120404', 1), head, [0, 0.24, 0.42], [1.05, 0.55, 0.7]);
  const upper = [[-0.21, 0.29, 0.44], [-0.12, 0.27, 0.54], [0, 0.265, 0.57], [0.12, 0.27, 0.54], [0.21, 0.29, 0.44]];
  mesh(tube(upper, 0.026, 32), gum, head);
  teethRow(head, upper, torn ? 13 : 12, torn ? 0.07 : 0.055, teeth, -1);
  const jaw = pivot(head, 0, 0.28, 0.2);
  rig.jaw = jaw;
  mesh(sphere(0.22, 40, 24), cream, jaw, [0, -0.08, 0.2], [0.95, 0.42, 0.85]);
  const lower = [[-0.18, -0.02, 0.22], [-0.1, -0.035, 0.32], [0, -0.04, 0.35], [0.1, -0.035, 0.32], [0.18, -0.02, 0.22]];
  mesh(tube(lower, 0.022, 32), gum, jaw);
  teethRow(jaw, lower, torn ? 11 : 10, torn ? 0.06 : 0.045, teeth, 1, 1.7);
  mesh(sphere(0.12, 20, 14), cream, jaw, [0, -0.14, 0.25], [1, 0.6, 0.8]); // chin
  jaw.rotation.x = torn ? 0.22 : 0.06;

  // ears with inner felt and a seam
  for (const sx of [-1, 1]) {
    const ear = pivot(head, sx * 0.36, 0.9, -0.05);
    ear.rotation.z = sx * -0.35;
    mesh(sphere(0.15, 32, 20), yellow, ear, null, [1, 1.05, 0.45]);
    mesh(sphere(0.1, 24, 16), cream, ear, [0, -0.01, 0.045], [1, 1.05, 0.25]);
  }
  seam(head, [[0, 0.98, -0.05], [0, 0.85, -0.36], [0, 0.6, -0.5], [0, 0.3, -0.42]], { thread: '#6a4a18' });

  // felt mane: tapered locks in two layers sweeping back
  const maneY = orange, maneO = yellow;
  const PA = new Parts(), PB = new Parts();
  const N = 26;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2 + 0.06;
    if (Math.sin(a) < -0.55) continue; // leave the chin area clear
    const r0 = 0.5, len = (i % 2 ? 0.34 : 0.46) * (1 + Math.sin(i * 2.3) * 0.12);
    const cx = Math.cos(a), cy = Math.sin(a);
    const base = [cx * r0 * 0.95, 0.5 + cy * r0 * 0.9, -0.12];
    const tip = [cx * (r0 + len), 0.5 + cy * (r0 + len * 0.9), -0.3 - len * 0.35];
    const mid = [(base[0] + tip[0]) / 2 + cx * 0.04, (base[1] + tip[1]) / 2 + 0.03, (base[2] + tip[2]) / 2 + 0.02];
    (i % 2 ? PB : PA).add(lock([base, mid, tip], i % 2 ? 0.075 : 0.095, 0.012, 10));
  }
  PA.build(maneY, head); PB.build(maneO, head);
  // second, shorter back layer
  const PC = new Parts();
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2 + 0.2;
    const cx = Math.cos(a), cy = Math.sin(a);
    PC.add(lock([[cx * 0.4, 0.5 + cy * 0.4, -0.22], [cx * 0.58, 0.5 + cy * 0.56, -0.36], [cx * 0.7, 0.5 + cy * 0.66, -0.52]], 0.08, 0.01, 8));
  }
  PC.build(orange, head);

  // eyes
  const eyes = [];
  if (torn) {
    eyes.push(eye(head, 0.082, [-0.17, 0.57, 0.39], { iris: '#6a3a10', glowColor: '#ff5a1f', lidMat: yellow, lid: 0.15 }));
    // missing eye: torn socket showing the animatronic eye mechanism
    mesh(sphere(0.11, 24, 16), matte('#0c0605', 1), head, [0.17, 0.57, 0.4], [1.1, 1, 0.5]);
    mesh(sphere(0.055, 24, 16), metal, head, [0.17, 0.57, 0.43]);
    const red = mesh(sphere(0.022, 16, 12), glow('#ff1a1a', 6), head, [0.17, 0.57, 0.48]);
    red.castShadow = false;
    eyes.push({ irisMat: red.material, glowOnly: true });
    // splits in the fur over the frame, stuffing, loose wires and threads
    const ripMat = matte('#160a06', 1);
    mesh(sphere(0.2, 24, 16), ripMat, body, [0.3, 1.45, 0.42], [1, 0.42, 0.3], [0, 0, 0.4]);
    mesh(sphere(0.14, 24, 16), ripMat, head, [-0.33, 0.33, 0.32], [0.8, 0.5, 0.35]);
    const ribs = new Parts();
    for (let k = 0; k < 4; k++) ribs.add(capsule(0.012, 0.24, 4, 8), [0.3 + (k - 1.5) * 0.05, 1.45, 0.47], null, [0, 0, 0.4 + Math.PI / 2]);
    ribs.build(metal, body);
    const stuff = new Parts();
    for (let i = 0; i < 14; i++) stuff.add(sphere(0.04 + (i % 4) * 0.012, 12, 8), [-0.16 + (i % 5) * 0.075 + Math.sin(i) * 0.02, 0.98 + Math.floor(i / 5) * 0.08, 0.6 + (i % 2) * 0.03]);
    stuff.build(plush('#d8d2c4', '#ffffff', 6), body);
    mesh(sphere(0.2, 24, 16), ripMat, body, [0, 1.06, 0.52], [0.95, 0.75, 0.22]);
    for (const w of [['#a01010', 0.24], ['#1a3a9a', 0.3], ['#d0b020', 0.2]]) mesh(tube([[0.3, 1.47, 0.46], [0.33, 1.35, 0.58], [0.31 + w[1] * 0.2, 1.15, 0.6], [0.35, 0.98 + w[1] * 0.2, 0.55]], 0.007, 24), matte(w[0], 0.5), body);
    mesh(tube([[0.1, 0.82, 0.42], [0.24, 0.7, 0.48], [0.33, 0.5, 0.42]], 0.01), matte('#111'), head);
    mesh(tube([[-0.38, 0.98, 0.3], [-0.42, 0.8, 0.4], [-0.4, 0.62, 0.44]], 0.004, 16), matte('#6a4a18'), body);
  } else {
    eyes.push(eye(head, 0.082, [-0.17, 0.57, 0.39], { iris: '#6a3a10', glowColor: '#ff7a1a', lidMat: yellow, lid: 0.28 }));
    eyes.push(eye(head, 0.082, [0.17, 0.57, 0.39], { iris: '#6a3a10', glowColor: '#ff7a1a', lidMat: yellow, lid: 0.28 }));
  }
  root.scale.setScalar(torn ? 1.12 : 1.05);
  return {
    root, rig, head, eyes, height: torn ? 2.9 : 2.7, faceY: 2.45 * (torn ? 1.12 : 1.05),
    animate(dt, t, speed, state, pose = null) {
      const amt = Math.min(1, speed / 2.2);
      this.phase = (this.phase || 0) + dt * speed * 3.3; // stride-locked
      animateBiped(rig, this.phase, amt, t, pose || {});
      if (pose) {
        head.rotation.y = pose.lookYaw;
        head.rotation.x = (state === 'chase' ? 0.12 : 0) + pose.lookPitch;
        head.rotation.z += pose.lookRoll;
      } else {
        head.rotation.y = state === 'chase' ? 0 : Math.sin(t * 0.4) * 0.35;
        head.rotation.x = state === 'chase' ? 0.12 : Math.sin(t * 0.3) * 0.05;
      }
      jaw.rotation.x = (torn ? 0.22 : 0.06) + (state === 'chase' ? Math.max(0, Math.sin(t * 7)) * 0.25 : 0);
      if (state === 'chase') { rig.armL.rotation.x -= 0.9; rig.armR.rotation.x -= 0.9; }
    },
  };
}

// ---------------------------------------------------------------- CHOMPSY
// Coin-op ride crocodile on a spring cart: moulded latex skin with scales, chipped paint,
// irregular fangs, slit-pupil eyes under heavy lids.
export function buildChompsy() {
  const root = new THREE.Group();
  const skin = (col, seed) => painted(col, wornPaint(seed), 0.55, { bumpMap: scaleBump(), bumpScale: 3, clearcoat: 0.35, clearcoatRoughness: 0.5 });
  const green = skin('#3f7f45', 3);
  const dkgreen = skin('#2a5a30', 4);
  const light = painted('#b7c98a', wornPaint(5), 0.6, { clearcoat: 0.25 });
  const red = painted('#9a1e22', wornPaint(6), 0.45, { clearcoat: 0.6, metalness: 0.3 });
  const yel = painted('#c49a2a', wornPaint(7), 0.4, { metalness: 0.5 });
  const teethMat = painted('#e8dfc0', null, 0.3, { clearcoat: 0.7 });
  const gum = painted('#6a1820', null, 0.5, { clearcoat: 0.5 });
  const rig = {};
  // cart
  const cart = pivot(root, 0, 0, 0);
  mesh(lathe([[0.02, 0.16], [0.62, 0.18], [0.66, 0.3], [0.6, 0.44], [0.02, 0.46]], 64), red, cart, null, [1, 1, 1.2]);
  mesh(new THREE.TorusGeometry(0.62, 0.045, 12, 64), yel, cart, [0, 0.44, 0], [1, 1.2, 1], [Math.PI / 2, 0, 0]);
  const rivets = new Parts();
  for (let i = 0; i < 28; i++) { const a = (i / 28) * Math.PI * 2; rivets.add(sphere(0.015, 8, 6), [Math.cos(a) * 0.645, 0.33, Math.sin(a) * 0.645 * 1.2]); }
  rivets.build(yel, cart, false);
  rig.wheels = [];
  for (const [x, z] of [[-0.5, 0.5], [0.5, 0.5], [-0.5, -0.5], [0.5, -0.5]]) {
    const w = pivot(cart, x, 0.17, z);
    mesh(new THREE.TorusGeometry(0.13, 0.05, 12, 32), matte('#1a1a1a', 0.75), w, null, null, [0, Math.PI / 2, 0]);
    mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.08, 24), yel, w, null, null, [0, 0, Math.PI / 2]);
    rig.wheels.push(w);
  }
  const spring = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 40 }, (_, i) => V(Math.cos(i * 0.9) * 0.15, 0.45 + i * 0.008, Math.sin(i * 0.9) * 0.15))), 160, 0.025, 8);
  mesh(spring, matte('#9a9a9a', 0.3, 0.9), cart);
  const body = pivot(root, 0, 0.72, 0);
  rig.body = body; rig.bodyY = 0.72;
  const cb = mesh(lathe([[0.04, 0], [0.42, 0.12], [0.5, 0.45], [0.42, 0.8], [0.28, 0.98], [0.04, 1.02]]), green, body, null, [1, 1, 0.9]);
  // v1.6: raised armour scutes down the back and flanks
  fur(cb, green, { n: 110, len: 0.045, rad: 0.04, droop: 0, jitter: 0.12, sink: 0.35, seed: 21, keep: (p, n) => n.z < -0.35 && p.y > 0.15 });
  // belly scutes
  const belly = new Parts();
  for (let i = 0; i < 6; i++) belly.add(sphere(0.3, 32, 12), [0, 0.12 + i * 0.13, 0.25 - Math.abs(i - 2.5) * 0.01], [1.1 - i * 0.09, 0.2, 0.5]);
  belly.build(light, body);
  // back osteoderms: two staggered rows of keeled ridges
  const ridges = new Parts();
  for (let i = 0; i < 8; i++) for (const sx of [-1, 1]) {
    ridges.add(sphere(0.05, 12, 8), [sx * 0.1, 0.12 + i * 0.11, -0.42 + i * 0.022 - (i > 5 ? (i - 5) * 0.03 : 0)], [0.7, 1, 1.4], [-0.5, 0, 0]);
    ridges.add(cone(0.03, 0.08, 6), [sx * 0.1, 0.12 + i * 0.11, -0.47 + i * 0.022], null, [-1.2, 0, 0]);
  }
  ridges.build(dkgreen, body);
  // tail
  let tail = pivot(body, 0, 0.12, -0.4);
  rig.tail = [];
  for (let i = 0; i < 8; i++) {
    const seg = pivot(tail, 0, 0, i === 0 ? 0 : -0.18);
    mesh(sphere(0.16 - i * 0.017, 24, 16), green, seg, null, [0.9, 0.75, 1.4]);
    mesh(cone(0.03, 0.08, 6), dkgreen, seg, [0, 0.12 - i * 0.012, 0], null, [-0.4, 0, 0]);
    rig.tail.push(seg);
    tail = seg;
  }
  // stubby clawed arms
  for (const sx of [-1, 1]) {
    const sh = pivot(body, sx * 0.42, 0.62, 0.1);
    mesh(capsule(0.08, 0.24, 6, 16), green, sh, [0, -0.15, 0.06], null, [0.6, 0, 0]);
    hand(sh, green, { size: 0.9, curl: 0.8, claws: teethMat, fingers: 4, pos: [0, -0.28, 0.18], rot: [0.9, 0, 0] });
    rig[sx < 0 ? 'armL' : 'armR'] = sh;
  }
  // faded bandana with knot
  mesh(new THREE.TorusGeometry(0.3, 0.06, 12, 48), plush('#9a2430', '#d06070', 7), body, [0, 0.92, 0], [1, 1, 0.9], [Math.PI / 2, 0, 0]);
  mesh(sphere(0.07, 16, 12), plush('#9a2430', '#d06070', 7), body, [0.05, 0.9, -0.3]);
  // head: long tapered snout built from a lathe laid along +z
  const head = pivot(body, 0, 1.02, 0.05);
  rig.head = head;
  const snout = mesh(lathe([[0.02, -0.1], [0.3, 0.05], [0.34, 0.3], [0.28, 0.6], [0.2, 0.82], [0.12, 0.9], [0.02, 0.92]], 48), green, head, [0, 0.16, 0], [1, 0.5, 1], [Math.PI / 2, 0, 0]);
  snout.scale.set(1, 1, 0.55);
  // nostril bulb
  mesh(sphere(0.09, 24, 16), green, head, [0, 0.25, 0.86], [1, 0.6, 0.9]);
  for (const sx of [-1, 1]) mesh(sphere(0.018, 10, 8), matte('#050505', 1), head, [sx * 0.035, 0.29, 0.9], [1, 0.6, 1]);
  mesh(sphere(0.28, 32, 16), gum, head, [0, 0.03, 0.42], [0.85, 0.3, 1.3]);
  const up = [];
  for (const side of [-1, 1]) for (let i = 0; i < 9; i++) up.push([side * (0.27 - i * 0.022), 0.04, 0.12 + i * 0.085]);
  fangRow(head, up, 0.11, teethMat, -1);
  const eyes = [];
  for (const sx of [-1, 1]) {
    mesh(sphere(0.15, 32, 20), green, head, [sx * 0.17, 0.33, 0.12], [1, 0.85, 1.1]);
    eyes.push(eye(head, 0.075, [sx * 0.18, 0.38, 0.2], { iris: '#b8a02a', glowColor: '#ffd21a', slit: true, lidMat: green, lid: 0.5, look: [sx * 0.35, 0] }));
  }
  const jaw = pivot(head, 0, 0.02, 0.0);
  rig.jaw = jaw;
  const lj = mesh(lathe([[0.02, -0.05], [0.28, 0.05], [0.3, 0.3], [0.24, 0.6], [0.16, 0.82], [0.02, 0.86]], 48), green, jaw, [0, -0.06, 0], [1, 0.3, 1], [Math.PI / 2, 0, 0]);
  lj.scale.set(0.95, 1, 0.3);
  mesh(sphere(0.25, 32, 12), light, jaw, [0, -0.13, 0.4], [0.9, 0.16, 1.4]);
  const lo = [];
  for (const side of [-1, 1]) for (let i = 0; i < 8; i++) lo.push([side * (0.24 - i * 0.022), -0.01, 0.16 + i * 0.085]);
  fangRow(jaw, lo, 0.1, teethMat, 1);
  return {
    root, rig, head, eyes, height: 2.0, faceY: 1.9,
    animate(dt, t, speed, state, pose = null) {
      for (const w of rig.wheels) w.rotation.x += dt * speed * 5.5;
      body.position.y = rig.bodyY + Math.abs(Math.sin(t * (4 + speed * 2))) * 0.05 * Math.min(1, speed);
      body.rotation.z = Math.sin(t * 3) * 0.06 * Math.min(1, speed + 0.3);
      const chompRate = state === 'chase' ? 11 : 2.5;
      jaw.rotation.x = 0.1 + Math.max(0, Math.sin(t * chompRate)) * (state === 'chase' ? 0.55 : 0.2);
      // tail swings the opposite way to where it's looking; wags harder while hunting
      const tailAmp = state === 'chase' ? 0.3 : state === 'search' || state === 'investigate' ? 0.24 : 0.16;
      const tailBias = pose ? -pose.lookYaw * 0.25 : 0;
      rig.tail.forEach((s, i) => { s.rotation.y = Math.sin(t * (state === 'chase' ? 6 : 3) - i * 0.6) * tailAmp + tailBias; });
      if (pose) {
        head.rotation.y = pose.lookYaw;
        head.rotation.x = pose.lookPitch;
        if (pose.sniff) jaw.rotation.x = 0.06 + Math.abs(Math.sin(t * 13)) * 0.06; // snuffling
        body.rotation.x = pose.lean * 0.6;
        body.position.y -= pose.crouch * 0.08;
      } else head.rotation.y = state === 'chase' ? 0 : Math.sin(t * 0.5) * 0.4;
      rig.armL.rotation.x = Math.sin(t * 6) * 0.3; rig.armR.rotation.x = -Math.sin(t * 6) * 0.3;
    },
  };
}

// ---------------------------------------------------------------- LULLA (sheep-moth)
// Tall, thin nightlight mascot: matted curly fleece, long felt face, stitched-shut eyes,
// translucent moth wings and a brass wind-up key.
export function buildLulla() {
  const root = new THREE.Group();
  const wool = plush('#e8e2ea', '#ffffff', 8);
  const face = plush('#3d3150', '#8a78b0', 9);
  const hoof = painted('#1e1820', null, 0.35, { clearcoat: 0.6 });
  const horn = painted('#cbbd9e', porcelainTexture(3), 0.35, { clearcoat: 0.5 });
  const brass = matte('#9a7a34', 0.3, 0.9);
  const rig = { armRestX: -0.35 };
  const body = pivot(root, 0, 0, 0);
  rig.body = body; rig.bodyY = 0;
  for (const sx of [-1, 1]) {
    const hip = pivot(body, sx * 0.17, 1.3, 0);
    mesh(sphere(0.12, 24, 16), wool, hip, [0, -0.12, 0]);
    mesh(capsule(0.07, 0.48, 6, 16), face, hip, [0, -0.38, 0]);
    const knee = pivot(hip, 0, -0.66, 0);
    knee.rotation.x = -0.12; // backward sheep knee
    rig[sx < 0 ? 'kneeL' : 'kneeR'] = knee; rig.kneeBase = -0.12; rig.kneeSign = -1;
    mesh(sphere(0.07, 16, 12), face, knee);
    mesh(capsule(0.055, 0.44, 6, 16), face, knee, [0, -0.26, 0]);
    mesh(new THREE.CylinderGeometry(0.065, 0.095, 0.14, 24), hoof, knee, [0, -0.58, 0.02]);
    mesh(new THREE.BoxGeometry(0.012, 0.14, 0.12), matte('#050505'), knee, [0, -0.58, 0.06]);
    rig[sx < 0 ? 'legL' : 'legR'] = hip;
  }
  // fleece: core blobs covered by many small curls (merged)
  const core = [[0, 1.7, 0, 0.34], [0.18, 1.55, 0.06, 0.26], [-0.2, 1.58, 0.05, 0.26], [0.14, 1.85, 0.08, 0.24], [-0.15, 1.86, 0.06, 0.24], [0, 1.45, 0.1, 0.25], [0.22, 1.72, -0.12, 0.24], [-0.22, 1.72, -0.13, 0.24], [0, 1.98, -0.05, 0.21], [0, 1.6, -0.2, 0.26]];
  // each blob is a sphere displaced by a curly fleece function (tight curls + lumps)
  const C = new Parts();
  const fleece = (x, y, z) => {
    const curls = Math.abs(Math.sin(x * 61 + Math.sin(y * 23)) * Math.sin(y * 57 + Math.sin(z * 29)) * Math.sin(z * 59 + Math.sin(x * 31)));
    const lumps = Math.sin(x * 13 + 1.3) * Math.sin(y * 11 + 0.7) * Math.sin(z * 12 + 2.1);
    return curls * 0.55 + lumps * 0.45;
  };
  for (const [x, y, z, r] of core) {
    const g = new THREE.SphereGeometry(r, 56, 40);
    const p = g.attributes.position, v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      const d = fleece(v.x + x, v.y + y, v.z + z);
      v.multiplyScalar(1 + d * 0.16);
      p.setXYZ(i, v.x, v.y, v.z);
    }
    g.computeVertexNormals();
    C.add(g, [x, y, z]);
  }
  C.build(wool, body);
  // wind-up key
  const key = pivot(body, 0, 1.7, -0.45);
  rig.key = key;
  mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.25, 16), brass, key, [0, 0, -0.1], null, [Math.PI / 2, 0, 0]);
  for (const sx of [-1, 1]) mesh(new THREE.TorusGeometry(0.1, 0.026, 12, 40), brass, key, [sx * 0.11, 0, -0.24]);
  // wings with vein ribs
  const wmat = new THREE.MeshPhysicalMaterial({ map: wingTexture(), side: THREE.DoubleSide, roughness: 0.6, transparent: true, opacity: 0.88, sheen: 0.6, sheenColor: new THREE.Color('#ffffff') });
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
    wp.userData.sx = sx; wp.userData.base = sx * -0.6;
    wp.rotation.y = wp.userData.base;
    rig.wings.push(wp);
  }
  // long arms with felt fingers
  for (const sx of [-1, 1]) {
    const L = limb(body, face, { x: sx * 0.33, y: 1.88, z: 0.05, upper: 0.42, lower: 0.42, r1: 0.05, r2: 0.045, bend: -0.2 });
    mesh(sphere(0.12, 20, 14), wool, L.sh);
    L.sh.rotation.z = sx * 0.12;
    hand(L.el, face, { size: 0.7, curl: 0.35, fingers: 3, pos: [0, L.end, 0] });
    rig[sx < 0 ? 'armL' : 'armR'] = L.sh;
    rig[sx < 0 ? 'elL' : 'elR'] = L.el; rig.elBase = -0.2;
  }
  // neck + long sheep head
  mesh(capsule(0.07, 0.3, 6, 16), face, body, [0, 2.12, 0.08], null, [0.3, 0, 0]);
  const head = pivot(body, 0, 2.28, 0.16);
  rig.head = head;
  mesh(sphere(0.2, 40, 28), face, head, [0, 0.12, 0.0], [0.9, 1.05, 1.0]);
  const muzzle = mesh(lathe([[0.02, 0], [0.13, 0.04], [0.14, 0.16], [0.11, 0.28], [0.06, 0.33], [0.01, 0.34]], 40), face, head, [0, 0.02, 0.06], null, [Math.PI / 2 - 0.35, 0, 0]);
  muzzle.scale.set(0.95, 1, 0.85);
  for (const sx of [-1, 1]) mesh(sphere(0.02, 10, 8), matte('#0a060c', 1), head, [sx * 0.04, -0.07, 0.37], [1, 0.6, 0.8]);
  const topknot = new Parts();
  for (let i = 0; i < 12; i++) topknot.add(sphere(0.06 + (i % 3) * 0.015, 12, 10), [Math.cos(i * 2.4) * 0.12, 0.3 + (i % 3) * 0.04, Math.sin(i * 2.4) * 0.09 - 0.03]);
  topknot.build(wool, head);
  for (const sx of [-1, 1]) {
    stitchedEye(head, 0.05, [sx * 0.1, 0.15, 0.18], '#d9d0e8');
    mesh(sphere(0.055, 20, 14), face, head, [sx * 0.1, 0.17, 0.17], [1.1, 0.5, 0.6]);
    const h = mesh(new THREE.TorusGeometry(0.1, 0.032, 14, 40, Math.PI * 1.5), horn, head, [sx * 0.19, 0.22, -0.04]);
    h.rotation.set(0, sx * Math.PI / 2, 0);
    // drooping ear
    mesh(sphere(0.1, 24, 16), face, head, [sx * 0.22, 0.06, -0.02], [0.35, 0.9, 0.5], [0, 0, sx * 1.0]);
    const ant = tube([[sx * 0.05, 0.32, 0.05], [sx * 0.15, 0.55, 0.12], [sx * 0.3, 0.7, 0.1], [sx * 0.42, 0.72, 0.02]], 0.01, 24);
    mesh(ant, face, head);
    const plume = new Parts();
    for (let k = 0; k < 9; k++) {
      const u = k / 8, px = sx * (0.1 + u * 0.3), py = 0.45 + Math.sin(u * 2.5) * 0.25, pz = 0.11 - u * 0.08;
      plume.add(lock([[px, py, pz], [px + sx * 0.02, py + 0.04, pz + 0.04], [px + sx * 0.03, py + 0.07, pz + 0.07]], 0.008, 0.002, 4));
    }
    plume.build(face, head, false);
  }
  mesh(tube([[-0.05, -0.09, 0.33], [0, -0.11, 0.35], [0.05, -0.09, 0.33]], 0.006, 12), matte('#d9d0e8'), head);
  seam(head, [[0, 0.32, 0.12], [0, 0.2, 0.2], [0, 0.05, 0.32], [0, -0.05, 0.36]], { thread: '#d9d0e8', every: 0.03, r: 0.004 });
  return {
    root, rig, head, eyes: [], height: 2.6, faceY: 2.4,
    animate(dt, t, speed, state, pose = null) {
      this.phase = (this.phase || 0) + dt * speed * 3.6;
      animateBiped(rig, this.phase, Math.min(1, speed / 1.8), t, pose || {});
      for (const w of rig.wings) {
        const flap = state === 'chase' ? Math.sin(t * 14) * 0.6 : Math.sin(t * 1.4) * 0.15;
        w.rotation.y = w.userData.base + w.userData.sx * flap;
      }
      rig.key.rotation.z += dt * (state === 'chase' ? 8 : 1.2);
      if (pose) {
        // blind: she steers by ear, tilting her head toward whatever she's listening to
        head.rotation.z = Math.sin(t * 0.9) * 0.12 + pose.lookRoll;
        head.rotation.y = pose.lookYaw;
        head.rotation.x = pose.lookPitch + (state === 'investigate' ? Math.sin(t * 5) * 0.06 : 0);
      } else {
        head.rotation.z = Math.sin(t * 0.9) * 0.25;
        head.rotation.y = Math.sin(t * 0.37) * 0.6;
        head.rotation.x = state === 'investigate' ? -0.2 + Math.sin(t * 5) * 0.08 : 0;
      }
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

// Antique porcelain ballerina dolls: crazed glaze, ball-jointed limbs, glass eyes, painted
// lashes and lips, tulle tutu over a spotted bodice, real hair.
export function buildDoll({ variant = 'dot' } = {}) {
  const root = new THREE.Group();
  const dressCol = variant === 'dot' ? '#a8162a' : '#1d6f72';
  const spots = spotsTexture(dressCol);
  spots.repeat.set(3, 2);
  const dress = painted('#ffffff', spots, 0.55, { sheen: 0.4, sheenColor: new THREE.Color('#ffffff'), side: THREE.DoubleSide });
  const tulle = new THREE.MeshPhysicalMaterial({ color: dressCol, roughness: 0.8, transparent: true, opacity: 0.55, side: THREE.DoubleSide, sheen: 1, sheenColor: new THREE.Color('#ffdddd'), depthWrite: false });
  const shell = painted('#ffffff', spots, 0.15, { clearcoat: 1 });
  const skin = wear(painted('#efe2d6', porcelainTexture(variant === 'dot' ? 8 : 12), 0.2, { clearcoat: 1, clearcoatRoughness: 0.08 }), 'glaze');
  const joint = painted('#c9b8a8', null, 0.3, { clearcoat: 0.6 });
  const black = glossy('#0b0b0d', 0.1);
  const hair = painted(variant === 'dot' ? '#1c100a' : '#2a1a10', null, 0.55, { sheen: 0.5, sheenColor: new THREE.Color('#7a5a40') });
  const rig = {};
  const body = pivot(root, 0, 0, 0);
  rig.body = body; rig.bodyY = 0;
  for (const sx of [-1, 1]) {
    const hip = pivot(body, sx * 0.08, 0.74, 0);
    mesh(capsule(0.045, 0.28, 6, 16), skin, hip, [0, -0.17, 0]);
    mesh(sphere(0.04, 16, 12), joint, hip, [0, -0.36, 0]);
    mesh(capsule(0.037, 0.26, 6, 16), skin, hip, [0, -0.52, 0]);
    // pointe shoe with ribbon
    mesh(sphere(0.055, 20, 14), painted('#d9b0b0', null, 0.5, { sheen: 0.8 }), hip, [0, -0.71, 0.03], [0.75, 0.6, 1.6]);
    mesh(tube([[-0.04, -0.66, 0], [0, -0.6, 0.04], [0.04, -0.66, 0]], 0.006, 10), painted('#d9b0b0', null, 0.5), hip);
    rig[sx < 0 ? 'legL' : 'legR'] = hip;
  }
  // tutu: several ruffled tulle layers
  for (let l = 0; l < 4; l++) {
    const r = 0.5 - l * 0.06, y = 0.74 + l * 0.015;
    const g = new THREE.CylinderGeometry(0.15, r, 0.06, 96, 1, true);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), a = Math.atan2(z, x), rr2 = Math.hypot(x, z); if (rr2 > 0.2) p.setY(i, p.getY(i) + Math.sin(a * 14 + l) * 0.025); }
    g.computeVertexNormals();
    mesh(g, l === 0 ? dress : tulle, body, [0, y, 0]).castShadow = l === 0;
  }
  mesh(lathe([[0.04, 0.76], [0.14, 0.82], [0.16, 0.98], [0.12, 1.13], [0.04, 1.19]], 48), dress, body);
  for (const sx of [-1, 1]) mesh(sphere(0.17, 32, 20), shell, body, [sx * 0.09, 1.02, -0.12], [0.7, 1.2, 0.5], [0.1, sx * 0.3, sx * 0.15]);
  for (const sx of [-1, 1]) {
    const sh = pivot(body, sx * 0.15, 1.12, 0);
    mesh(sphere(0.035, 14, 10), joint, sh);
    mesh(capsule(0.033, 0.2, 6, 14), skin, sh, [0, -0.13, 0]);
    mesh(sphere(0.03, 14, 10), joint, sh, [0, -0.27, 0]);
    mesh(capsule(0.028, 0.18, 6, 14), skin, sh, [0, -0.39, 0]);
    hand(sh, skin, { size: 0.42, curl: 0.25, pos: [0, -0.5, 0] });
    rig[sx < 0 ? 'armL' : 'armR'] = sh;
  }
  mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.1, 20), skin, body, [0, 1.22, 0]);
  const head = pivot(body, 0, 1.25, 0);
  rig.head = head;
  mesh(sphere(0.19, 48, 32), skin, head, [0, 0.19, -0.01], [0.92, 1.05, 0.96]);
  mesh(sphere(0.1, 32, 20), skin, head, [0, 0.08, 0.07], [1.0, 0.95, 0.9]); // jaw/cheeks
  mesh(sphere(0.018, 12, 10), skin, head, [0, 0.15, 0.185], [0.8, 1.2, 1]); // nose
  // hair: cap + bob locks + bun
  const cap = new THREE.SphereGeometry(0.205, 48, 24, 0, Math.PI * 2, 0, Math.PI * 0.45);
  mesh(cap, hair, head, [0, 0.2, -0.02], null, [-0.35, 0, 0]);
  const locks = new Parts();
  for (let i = 0; i < 22; i++) {
    const a = Math.PI * 0.15 + (i / 21) * Math.PI * 1.7 + Math.PI / 2;
    const cx = Math.cos(a), cz = Math.sin(a);
    locks.add(lock([[cx * 0.17, 0.32, cz * 0.17 - 0.02], [cx * 0.2, 0.2, cz * 0.2 - 0.02], [cx * 0.19, 0.08, cz * 0.19 - 0.02]], 0.035, 0.012, 8));
  }
  locks.build(hair, head);
  mesh(sphere(0.08, 24, 16), hair, head, [0, 0.38, -0.1], [1, 0.85, 1]);
  const eyes = [];
  for (const sx of [-1, 1]) {
    const e = eye(head, 0.032, [sx * 0.066, 0.2, 0.15], { iris: variant === 'dot' ? '#4a2a14' : '#2a4a5a', lidMat: skin, lid: 0.25, socket: false, pupilScale: 0.38 });
    // painted lashes
    const lp = new Parts();
    for (let k = 0; k < 6; k++) lp.add(capsule(0.002, 0.018, 2, 4), [sx * 0.066 + (k - 2.5) * 0.009, 0.235, 0.175], null, [0.6, 0, (k - 2.5) * 0.18]);
    lp.build(black, head, false);
    mesh(tube([[sx * 0.04, 0.26, 0.165], [sx * 0.068, 0.268, 0.168], [sx * 0.095, 0.262, 0.155]], 0.003, 10), hair, head); // brow
    mesh(sphere(0.03, 16, 12), painted('#e09a9a', null, 0.4), head, [sx * 0.1, 0.12, 0.13], [1, 0.6, 0.3]);
    eyes.push({ irisMat: e.irisMat, glowOnly: true });
  }
  mesh(tube([[-0.03, 0.065, 0.165], [0, 0.058, 0.172], [0.03, 0.065, 0.165]], 0.008, 12), painted('#9a1a24', null, 0.3, { clearcoat: 1 }), head);
  if (variant === 'dash') mesh(tube([[0.02, 0.36, 0.12], [0.06, 0.25, 0.17], [0.03, 0.14, 0.18], [0.07, 0.05, 0.165]], 0.003, 24), matte('#2a1a1a'), head);
  // antennae
  for (const sx of [-1, 1]) {
    mesh(tube([[sx * 0.04, 0.37, 0.02], [sx * 0.1, 0.5, 0.0], [sx * 0.16, 0.54, -0.05]], 0.006, 16), black, head);
    mesh(sphere(0.022, 16, 12), black, head, [sx * 0.16, 0.54, -0.05]);
  }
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
// Great-horned-owl professor animatronic: layered feather fabric, facial disc, hooked beak,
// wire spectacles, talons, wing primaries and a battered mortarboard.
export function buildHootsworth() {
  const root = new THREE.Group();
  const fm = (col, seed) => painted(col, featherTexture(seed), 0.85, { sheen: 0.4, sheenColor: new THREE.Color('#b0a080') });
  const brown = fm('#7a5534', 5);
  const cream = fm('#d9c49a', 6);
  const dark = fm('#4a3020', 7);
  const beak = painted('#4a3a28', null, 0.3, { clearcoat: 0.7 });
  const talon = painted('#1a1410', null, 0.3, { clearcoat: 0.8 });
  const gold = matte('#a8842a', 0.28, 0.95);
  const rig = {};
  const body = pivot(root, 0, 0, 0);
  rig.body = body; rig.bodyY = 0;
  for (const sx of [-1, 1]) {
    const hip = pivot(body, sx * 0.22, 0.42, 0.05);
    mesh(capsule(0.11, 0.18, 6, 16), cream, hip, [0, -0.17, 0]);
    // scaly toes with talons
    const toes = new Parts(), tal = new Parts();
    for (const [a, l] of [[-0.45, 0.16], [0, 0.18], [0.45, 0.16], [Math.PI, 0.1]]) {
      toes.add(capsule(0.03, l, 4, 10), [Math.sin(a) * l * 0.6, -0.36, Math.cos(a) * l * 0.6 + 0.04], null, [Math.PI / 2 * Math.cos(a) * 0.95, 0, -Math.sin(a) * 1.3]);
      tal.add(cone(0.022, 0.08, 8), [Math.sin(a) * l * 1.15, -0.38, Math.cos(a) * l * 1.15 + 0.04], null, [Math.PI / 2 * Math.cos(a) + 0.4 * Math.cos(a), 0, -Math.sin(a) * Math.PI / 2]);
    }
    toes.build(painted('#8a7a50', scaleBump(), 0.6), hip); tal.build(talon, hip);
    rig[sx < 0 ? 'legL' : 'legR'] = hip;
  }
  const hb = mesh(lathe([[0.05, 0.32], [0.48, 0.48], [0.64, 0.9], [0.58, 1.32], [0.42, 1.62], [0.05, 1.76]]), brown, body);
  fur(hb, brown, { feathers: true, n: 520, len: 0.1, rad: 0.05, seed: 31, keep: (p, n) => n.z < 0.55 && p.y > 0.4 });
  const hc = mesh(sphere(0.44, 48, 32), cream, body, [0, 0.98, 0.3], [1, 1.25, 0.45]);
  fur(hc, cream, { feathers: true, n: 260, len: 0.06, rad: 0.035, seed: 32, keep: (p, n) => n.z > 0.25 });
  // chest bars (layered small feathers)
  const bars = new Parts();
  for (let r = 0; r < 6; r++) for (let i = -3; i <= 3; i++) bars.add(sphere(0.05, 12, 8), [i * 0.085 + (r % 2) * 0.04, 0.62 + r * 0.12, 0.49 - Math.abs(i) * 0.03 - Math.abs(r - 2.5) * 0.015], [1.1, 0.4, 0.35]);
  bars.build(dark, body);
  // wings folded at sides with long primaries
  for (const sx of [-1, 1]) {
    const sh = pivot(body, sx * 0.58, 1.36, 0);
    fur(mesh(sphere(0.42, 40, 28), brown, sh, [sx * 0.05, -0.38, 0], [0.24, 1, 0.62]), brown, { feathers: true, n: 170, len: 0.12, rad: 0.05, seed: 33 + sx, keep: (p, n) => n.x * sx > 0.1 });
    const prim = new Parts();
    for (let k = 0; k < 7; k++) {
      const z = -0.2 + k * 0.06, y0 = -0.4;
      prim.add(lock([[sx * 0.07, y0, z], [sx * 0.08, y0 - 0.3, z - 0.02], [sx * 0.075, y0 - 0.55 - (k % 3) * 0.04, z - 0.06]], 0.045, 0.01, 8), null, [1, 1, 0.45]);
    }
    prim.build(dark, sh);
    rig[sx < 0 ? 'armL' : 'armR'] = sh;
  }
  // waistcoat + tie
  mesh(lathe([[0.3, 0.95], [0.45, 1.05], [0.52, 1.3], [0.44, 1.5], [0.3, 1.58]], 48), painted('#3a2e48', wornPaint(9), 0.7, { sheen: 0.5, side: THREE.DoubleSide }), body, [0, 0, 0.02], [1.02, 1, 1.0]);
  const btn = new Parts();
  for (let i = 0; i < 4; i++) btn.add(sphere(0.02, 10, 8), [0, 1.0 + i * 0.12, 0.47 + (i === 0 ? 0.03 : 0)]);
  btn.build(gold, body);
  mesh(cone(0.06, 0.32, 4), plush('#24346e', '#5068b0', 10), body, [0, 1.45, 0.5], null, [Math.PI - 0.25, Math.PI / 4, 0]);
  const head = pivot(body, 0, 1.58, 0);
  rig.head = head;
  mesh(sphere(0.5, 64, 40), brown, head, [0, 0.3, 0], [1.05, 0.9, 0.95]);
  // facial disc: two concave discs ringed by darker rim feathers
  for (const sx of [-1, 1]) {
    mesh(sphere(0.25, 40, 24), cream, head, [sx * 0.17, 0.32, 0.3], [1, 1.05, 0.38]);
    mesh(new THREE.TorusGeometry(0.24, 0.035, 10, 48), dark, head, [sx * 0.18, 0.32, 0.33], [1, 1.05, 1]);
  }
  // hooked beak
  const bk = pivot(head, 0, 0.22, 0.46);
  mesh(lathe([[0.001, 0], [0.05, 0.02], [0.055, 0.08], [0.04, 0.15], [0.015, 0.2], [0.001, 0.21]], 24), beak, bk, null, [1, 1, 0.8], [Math.PI / 2 + 0.75, 0, 0]);
  // ear tufts as feather locks
  const tufts = new Parts();
  for (const sx of [-1, 1]) for (let k = 0; k < 5; k++) tufts.add(lock([[sx * (0.25 + k * 0.03), 0.62, -0.02 + k * 0.02], [sx * (0.32 + k * 0.03), 0.8, -0.05], [sx * (0.42 + k * 0.02), 0.96 - k * 0.03, -0.1]], 0.04, 0.008, 8));
  tufts.build(dark, head);
  const eyes = [];
  for (const sx of [-1, 1]) {
    eyes.push(eye(head, 0.11, [sx * 0.18, 0.36, 0.36], { iris: '#d89a1a', glowColor: '#ffe27a', lidMat: brown, lid: 0.25, pupilScale: 0.42 }));
    mesh(new THREE.TorusGeometry(0.15, 0.012, 12, 48), gold, head, [sx * 0.18, 0.36, 0.5]);
    const lens = mesh(new THREE.CircleGeometry(0.145, 40), new THREE.MeshPhysicalMaterial({ color: '#ffffff', transparent: true, opacity: 0.12, roughness: 0.05, clearcoat: 1, depthWrite: false }), head, [sx * 0.18, 0.36, 0.5]);
    lens.castShadow = false;
    mesh(tube([[sx * 0.33, 0.37, 0.48], [sx * 0.42, 0.38, 0.3], [sx * 0.46, 0.36, 0.05]], 0.007, 12), gold, head);
  }
  mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.07, 8), gold, head, [0, 0.38, 0.51], null, [0, 0, Math.PI / 2]);
  // mortarboard
  const hat = pivot(head, 0, 0.74, -0.02);
  hat.rotation.set(-0.12, 0.2, 0.08);
  const felt = painted('#141414', wornPaint(12), 0.8);
  mesh(new THREE.CylinderGeometry(0.3, 0.32, 0.16, 48), felt, hat);
  const board = new THREE.BoxGeometry(0.82, 0.035, 0.82, 8, 1, 8);
  const bp = board.attributes.position;
  for (let i = 0; i < bp.count; i++) bp.setY(i, bp.getY(i) - (bp.getX(i) ** 2 + bp.getZ(i) ** 2) * 0.05 + (bp.getX(i) > 0.35 && bp.getZ(i) > 0.35 ? -0.02 : 0));
  board.computeVertexNormals();
  mesh(board, felt, hat, [0, 0.1, 0]);
  mesh(sphere(0.025, 12, 8), gold, hat, [0, 0.125, 0]);
  mesh(tube([[0, 0.13, 0], [0.3, 0.12, 0.3], [0.38, -0.05, 0.38], [0.38, -0.2, 0.4]], 0.01, 16), matte('#b08a2a', 0.6), hat);
  const tassel = new Parts();
  for (let k = 0; k < 10; k++) tassel.add(capsule(0.004, 0.12, 2, 4), [0.38 + Math.cos(k) * 0.015, -0.27, 0.4 + Math.sin(k) * 0.015]);
  tassel.build(matte('#b08a2a', 0.6), hat, false);
  rig.headPhase = 0;
  return {
    root, rig, head, eyes, height: 2.5, faceY: 2.0,
    animate(dt, t, speed, state, pose = null) {
      this.phase = (this.phase || 0) + dt * speed * 4.2; // short owl legs: quick waddle
      animateBiped(rig, this.phase, Math.min(1, speed / 1.6), t, pose || {});
      body.rotation.z = Math.sin(this.phase) * 0.12 * Math.min(1, speed);
      if (pose) {
        head.rotation.y = pose.lookYaw;
        head.rotation.x = pose.lookPitch;
        head.rotation.z = pose.lookRoll;
      } else if (state === 'patrol' || state === 'search') {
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
