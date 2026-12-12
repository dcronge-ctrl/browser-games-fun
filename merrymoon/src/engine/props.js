// Prop models built from primitives. Each returns { obj, solid: [w, d] | null }.
import * as THREE from 'three';
import { floorTexture, labelTexture, posterTexture, graffitiTexture, paperTexture } from './textures.js';
import { buildMascot } from '../mascots/models.js';
import { plush, glossy, rubber } from '../mascots/common.js';

const G = new Map(), M = new Map();
const geo = (k, f) => { if (!G.has(k)) G.set(k, f()); return G.get(k); };
const mat = (k, f) => { if (!M.has(k)) M.set(k, f()); return M.get(k); };

export const mats = {
  wood: () => mat('wood', () => new THREE.MeshStandardMaterial({ map: floorTexture('wood', { a: '#7a5232', seed: 21 }), roughness: 0.75 })),
  darkWood: () => mat('dwood', () => new THREE.MeshStandardMaterial({ map: floorTexture('wood', { a: '#3d2516', seed: 22 }), roughness: 0.7 })),
  metal: () => mat('metal', () => new THREE.MeshStandardMaterial({ map: floorTexture('metal', { a: '#5a6068', seed: 23 }), roughness: 0.55, metalness: 0.6 })),
  greenMetal: () => mat('gmetal', () => new THREE.MeshStandardMaterial({ map: floorTexture('metal', { a: '#3c5a48', seed: 24 }), roughness: 0.55, metalness: 0.5 })),
  cardboard: () => mat('card', () => new THREE.MeshStandardMaterial({ color: '#a37b4c', roughness: 0.95 })),
  paint: (c) => mat('paint' + c, () => new THREE.MeshStandardMaterial({ color: c, roughness: 0.6 })),
  shiny: (c) => mat('shiny' + c, () => new THREE.MeshStandardMaterial({ color: c, roughness: 0.25, metalness: 0.3 })),
  chrome: () => mat('chrome', () => new THREE.MeshStandardMaterial({ color: '#cfd3d8', roughness: 0.18, metalness: 1 })),
  black: () => mat('black', () => new THREE.MeshStandardMaterial({ color: '#111', roughness: 0.5 })),
  fabric: (c) => mat('fab' + c, () => new THREE.MeshStandardMaterial({ color: c, roughness: 0.95 })),
};

function box(w, h, d) { return geo(`b${w},${h},${d}`, () => new THREE.BoxGeometry(w, h, d)); }
function cyl(rt, rb, h, s = 24) { return geo(`c${rt},${rb},${h},${s}`, () => new THREE.CylinderGeometry(rt, rb, h, s)); }
function sph(r, w = 24, h = 16) { return geo(`s${r},${w},${h}`, () => new THREE.SphereGeometry(r, w, h)); }

function add(parent, g, m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, shadow = true) {
  const o = new THREE.Mesh(g, m);
  o.position.set(x, y, z); o.rotation.set(rx, ry, rz);
  o.castShadow = shadow; o.receiveShadow = true;
  parent.add(o);
  return o;
}

// Glowing pickup material (cloned so each can pulse independently).
function itemMat(color, emissive) {
  return new THREE.MeshStandardMaterial({ color, emissive: emissive || color, emissiveIntensity: 0.35, roughness: 0.35, metalness: 0.3 });
}

const builders = {
  crate(g, o) {
    const s = o.size || 1.1;
    add(g, box(s, s, s), mats.wood(), 0, s / 2, 0);
    for (const y of [0.06, s - 0.06]) add(g, box(s + 0.02, 0.1, s + 0.02), mats.darkWood(), 0, y, 0);
    return [s, s];
  },
  boxes(g, o, r) {
    let y = 0;
    for (let i = 0; i < 2 + Math.floor(r() * 2); i++) {
      const w = 0.5 + r() * 0.3, h = 0.35 + r() * 0.25;
      add(g, box(w, h, w), mats.cardboard(), (r() - 0.5) * 0.15, y + h / 2, (r() - 0.5) * 0.15, 0, r() * 0.6);
      y += h;
    }
    return [0.8, 0.8];
  },
  barrel(g) {
    add(g, cyl(0.38, 0.38, 1.1, 24), mats.greenMetal(), 0, 0.55, 0);
    for (const y of [0.2, 0.9]) add(g, cyl(0.395, 0.395, 0.05, 24), mats.metal(), 0, y, 0);
    return [0.8, 0.8];
  },
  desk(g, o) {
    add(g, box(1.6, 0.06, 0.8), mats.wood(), 0, 0.76, 0);
    add(g, box(0.45, 0.73, 0.75), mats.darkWood(), -0.55, 0.37, 0);
    add(g, box(0.05, 0.73, 0.75), mats.darkWood(), 0.77, 0.37, 0);
    if (o.clutter !== false) {
      add(g, box(0.4, 0.3, 0.35), mats.paint('#d9d2b8'), 0.35, 0.94, -0.1); // old computer
      add(g, box(0.32, 0.22, 0.02), mats.paint('#0a1a12'), 0.35, 0.95, 0.08);
      add(g, box(0.3, 0.02, 0.22), mats.paint('#e8e0c8'), -0.3, 0.8, 0.1, 0, 0.3);
    }
    return [1.6, 0.8];
  },
  chair(g, o, r) {
    const ch = new THREE.Group(); g.add(ch); ch.rotation.y = (r() - 0.5) * 1.2;
    add(ch, box(0.45, 0.05, 0.45), mats.paint('#5a2a2a'), 0, 0.46, 0);
    add(ch, box(0.45, 0.5, 0.05), mats.paint('#5a2a2a'), 0, 0.72, -0.2);
    for (const [x, z] of [[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.2], [0.2, 0.2]]) add(ch, cyl(0.02, 0.02, 0.45, 8), mats.metal(), x, 0.22, z);
    if (r() < 0.25) { ch.rotation.z = Math.PI / 2; ch.position.y = 0.25; }
    return null;
  },
  shelf(g, o, r) {
    const w = 1.8, d = 0.5, h = 2.0;
    for (const x of [-w / 2, w / 2]) add(g, box(0.05, h, d), mats.metal(), x, h / 2, 0);
    for (let i = 0; i < 4; i++) {
      const y = 0.15 + i * 0.6;
      add(g, box(w, 0.04, d), mats.metal(), 0, y, 0);
      // toys on shelves
      for (let k = 0; k < 3; k++) {
        if (r() < 0.35) continue;
        const x = -0.6 + k * 0.6 + (r() - 0.5) * 0.2;
        const t = r();
        if (t < 0.4) toyHead(g, x, y + 0.02, 0, r);
        else if (t < 0.7) add(g, box(0.35, 0.3, 0.3), mats.cardboard(), x, y + 0.17, 0, 0, r() - 0.5);
        else add(g, sph(0.12), rubber(['#d4272c', '#3fa34d', '#f2c230', '#3b6fd4'][Math.floor(r() * 4)]), x, y + 0.14, 0);
      }
    }
    return [w, d];
  },
  bookshelf(g, o, r) {
    const w = 2.0, d = 0.45, h = 2.6;
    add(g, box(w, h, 0.04), mats.darkWood(), 0, h / 2, -d / 2);
    for (const x of [-w / 2, w / 2]) add(g, box(0.06, h, d), mats.darkWood(), x, h / 2, 0);
    const cols = ['#6b1f1f', '#1f3b6b', '#2f5a2a', '#6b5a1f', '#3a2a4a', '#222'];
    for (let i = 0; i < 5; i++) {
      const y = 0.08 + i * 0.52;
      add(g, box(w, 0.04, d), mats.darkWood(), 0, y, 0);
      let x = -w / 2 + 0.08;
      while (x < w / 2 - 0.12) {
        const bw = 0.05 + r() * 0.06, bh = 0.3 + r() * 0.12;
        if (r() < 0.9) add(g, box(bw, bh, 0.3), mats.paint(cols[Math.floor(r() * cols.length)]), x + bw / 2, y + bh / 2 + 0.02, 0.02, 0, 0, r() < 0.08 ? 0.3 : 0, false);
        x += bw + 0.005;
      }
    }
    return [w, d];
  },
  filing(g) {
    add(g, box(0.5, 1.3, 0.6), mats.paint('#6b7068'), 0, 0.65, 0);
    for (let i = 0; i < 4; i++) add(g, box(0.12, 0.03, 0.03), mats.chrome(), 0, 0.3 + i * 0.3, 0.31);
    return [0.5, 0.6];
  },
  // Chapter exit: a doorway with a glowing sign. Visual only (sits flush against a wall).
  exitDoorway(g, o) {
    const W = 2.0, H = 2.45, frameM = mats.darkWood();
    add(g, box(0.18, H, 0.24), frameM, -W / 2, H / 2, 0);
    add(g, box(0.18, H, 0.24), frameM, W / 2, H / 2, 0);
    add(g, box(W + 0.18, 0.2, 0.24), frameM, 0, H + 0.1, 0);
    const voidM = mat('exitVoid', () => new THREE.MeshBasicMaterial({ color: '#000000' }));
    add(g, box(W - 0.1, H, 0.02), voidM, 0, H / 2, -0.06);
    // half-open double doors so it reads as "a way through"
    const doorM = o.lift ? mats.metal() : mats.paint('#3a2a22');
    const l = add(g, box(W / 2 - 0.08, H - 0.05, 0.05), doorM, -W / 2 + 0.3, H / 2, 0.02, 0, o.lift ? 0 : 0.5);
    const r = add(g, box(W / 2 - 0.08, H - 0.05, 0.05), doorM, W / 2 - 0.3, H / 2, 0.02, 0, o.lift ? 0 : -0.5);
    if (o.lift) { l.position.x = -W / 2 + 0.25; r.position.x = W / 2 - 0.25; l.scale.x = r.scale.x = 0.55; }
    const signMat = new THREE.MeshStandardMaterial({ map: labelTexture(o.sign || 'EXIT', { bg: '#0b2a14', fg: '#9dffb0', font: 'bold 64px Impact, sans-serif' }), emissive: '#ffffff', emissiveMap: null, emissiveIntensity: 0.0, color: '#ffffff' });
    signMat.emissiveMap = signMat.map;
    add(g, box(2.2, 0.6, 0.06), signMat, 0, H + 0.55, 0.05);
    g.userData.signMat = signMat;
    // green light over the doorway (switched on by the game when the exit is open)
    const light = new THREE.PointLight('#5aff80', 0, 11, 1.6);
    light.position.set(0, H + 0.2, 0.9);
    g.add(light);
    g.userData.light = light;
    // floor glow strip
    const glowM = new THREE.MeshBasicMaterial({ color: '#3aff6a', transparent: true, opacity: 0.25, depthWrite: false });
    const strip = add(g, new THREE.PlaneGeometry(W - 0.2, 0.9), glowM, 0, 0.012, 0.55, -Math.PI / 2, 0, 0, false);
    g.userData.glow = glowM;
    return [W + 0.2, 0.25];
  },
  // Outdoor hiding cabinet (Chapter 7): a park maintenance closet.
  parkCloset(g) {
    add(g, box(1.0, 2.2, 0.75), mats.paint('#2f4a2a'), 0, 1.1, 0);
    add(g, box(1.1, 0.12, 0.85), mats.paint('#1d2e1a'), 0, 2.26, 0);
    const door = add(g, box(0.9, 2.0, 0.03), mats.paint('#3f6a38'), 0, 1.05, 0.39);
    add(g, box(0.6, 0.2, 0.02), new THREE.MeshBasicMaterial({ map: labelTexture('STAFF', { bg: '#e8d8a0', fg: '#2a2a10', font: 'bold 54px Impact' }) }), 0, 1.8, 0.41);
    add(g, box(0.04, 0.22, 0.04), mats.chrome(), 0.33, 1.1, 0.42);
    g.userData.door = door;
    return [1.0, 0.75];
  },
  locker(g) {
    add(g, box(0.9, 2.1, 0.7), mats.paint('#3d5a73'), 0, 1.05, 0);
    const door = add(g, box(0.82, 1.95, 0.03), mats.paint('#4a6b88'), 0, 1.05, 0.36);
    for (let i = 0; i < 6; i++) add(g, box(0.5, 0.025, 0.02), mats.black(), 0, 1.75 - i * 0.05, 0.38, 0, 0, 0, false);
    add(g, box(0.04, 0.2, 0.04), mats.chrome(), 0.3, 1.1, 0.39);
    g.userData.door = door;
    return [0.9, 0.7];
  },
  wardrobe(g) {
    add(g, box(1.1, 2.2, 0.7), mats.darkWood(), 0, 1.1, 0);
    add(g, box(0.02, 2.0, 0.02), mats.black(), 0, 1.1, 0.36);
    add(g, sph(0.03), mats.chrome(), -0.08, 1.1, 0.37); add(g, sph(0.03), mats.chrome(), 0.08, 1.1, 0.37);
    return [1.1, 0.7];
  },
  crib(g, o, r) {
    const w = 1.3, d = 0.75;
    add(g, box(w, 0.08, d), mats.paint('#e9e4f2'), 0, 0.45, 0);
    for (const z of [-d / 2, d / 2]) { add(g, box(w, 0.06, 0.06), mats.paint('#e9e4f2'), 0, 1.0, z); for (let i = 0; i < 10; i++) add(g, cyl(0.015, 0.015, 0.55, 6), mats.paint('#e9e4f2'), -w / 2 + 0.06 + i * (w - 0.12) / 9, 0.72, z, 0, 0, 0, false); }
    for (const x of [-w / 2, w / 2]) for (const z of [-d / 2, d / 2]) add(g, cyl(0.03, 0.03, 1.05, 8), mats.paint('#e9e4f2'), x, 0.52, z);
    add(g, box(w - 0.1, 0.12, d - 0.1), mats.fabric('#c9bfe0'), 0, 0.53, 0);
    if (r() < 0.6) toyHead(g, (r() - 0.5) * 0.6, 0.6, 0, r);
    return [w, d];
  },
  mobile(g, o, r) {
    const pole = add(g, cyl(0.01, 0.01, 0.6, 6), mats.chrome(), 0, -0.3, 0);
    const spin = new THREE.Group(); spin.position.y = -0.6; g.add(spin);
    const cols = ['#ffd84d', '#b8a6ff', '#ffffff', '#ff9ec2'];
    for (let i = 0; i < 5; i++) {
      const a = i / 5 * Math.PI * 2;
      add(spin, cyl(0.004, 0.004, 0.3, 4), mats.black(), Math.cos(a) * 0.35, -0.15, Math.sin(a) * 0.35, 0, 0, 0, false);
      add(spin, i % 2 ? sph(0.07) : geo('moonT', () => new THREE.TorusGeometry(0.07, 0.025, 8, 16, Math.PI * 1.3)), mats.shiny(cols[i % 4]), Math.cos(a) * 0.35, -0.32, Math.sin(a) * 0.35);
    }
    add(spin, cyl(0.4, 0.4, 0.02, 24), mats.paint('#e9e4f2'), 0, 0, 0);
    g.userData.spin = spin;
    return null;
  },
  toyBlocks(g, o, r) {
    const cols = ['#d4272c', '#3fa34d', '#f2c230', '#3b6fd4', '#9b4fd4'];
    for (let i = 0; i < 6; i++) add(g, box(0.22, 0.22, 0.22), mats.shiny(cols[i % 5]), (r() - 0.5) * 0.8, 0.11 + (i > 3 ? 0.22 : 0), (r() - 0.5) * 0.8, 0, r() * 2);
    return null;
  },
  rockingHorse(g) {
    add(g, geo('rocker', () => new THREE.TorusGeometry(0.8, 0.04, 8, 32, Math.PI * 0.5)), mats.wood(), -0.2, 0.85, 0, 0, Math.PI / 2, Math.PI * 1.25);
    add(g, geo('rocker', () => new THREE.TorusGeometry(0.8, 0.04, 8, 32, Math.PI * 0.5)), mats.wood(), 0.2, 0.85, 0, 0, Math.PI / 2, Math.PI * 1.25);
    add(g, geo('hbody', () => new THREE.CapsuleGeometry(0.2, 0.6, 8, 16)), mats.paint('#e8e0d0'), 0, 0.55, 0, Math.PI / 2);
    add(g, geo('hhead', () => new THREE.CapsuleGeometry(0.12, 0.3, 8, 16)), mats.paint('#e8e0d0'), 0, 0.85, 0.42, 0.5);
    add(g, sph(0.05), mats.black(), 0.08, 0.95, 0.5); add(g, sph(0.05), mats.black(), -0.08, 0.95, 0.5);
    return [0.6, 1.2];
  },
  conveyor(g, o) {
    const len = o.len || 3;
    add(g, box(1.2, 0.1, len), mats.black(), 0, 0.9, 0);
    for (let i = 0; i < len / 0.3; i++) add(g, cyl(0.06, 0.06, 1.2, 10), mats.chrome(), 0, 0.82, -len / 2 + 0.15 + i * 0.3, 0, 0, Math.PI / 2, false);
    for (const x of [-0.62, 0.62]) add(g, box(0.06, 0.25, len), mats.paint('#c98a1a'), x, 0.92, 0);
    for (const z of [-len / 2 + 0.2, len / 2 - 0.2]) for (const x of [-0.55, 0.55]) add(g, box(0.08, 0.85, 0.08), mats.metal(), x, 0.42, z);
    return [1.3, len];
  },
  machine(g, o, r) {
    add(g, box(1.8, 1.6, 1.4), mats.paint(o.color || '#8a7a3a'), 0, 0.8, 0);
    add(g, box(1.4, 0.5, 0.05), mats.paint('#222'), 0, 1.2, 0.71);
    for (let i = 0; i < 5; i++) add(g, sph(0.05), new THREE.MeshStandardMaterial({ color: '#000', emissive: ['#ff2020', '#20ff40', '#ffc020'][i % 3], emissiveIntensity: r() < 0.5 ? 1.5 : 0.1 }), -0.5 + i * 0.25, 1.2, 0.74);
    add(g, cyl(0.15, 0.15, 1.2, 16), mats.chrome(), 0.5, 2.1, -0.3);
    add(g, box(0.6, 0.4, 0.3), mats.metal(), -0.4, 1.8, 0);
    return [1.8, 1.4];
  },
  pipes(g, o) {
    const h = o.h || 3.4;
    for (let i = 0; i < 3; i++) add(g, cyl(0.08 + i * 0.03, 0.08 + i * 0.03, h, 12), i === 1 ? mats.greenMetal() : mats.metal(), -0.4 + i * 0.4, h / 2, 0);
    return null;
  },
  schoolDesk(g) {
    add(g, box(0.7, 0.04, 0.5), mats.wood(), 0, 0.7, 0, -0.1);
    for (const [x, z] of [[-0.3, -0.2], [0.3, -0.2], [-0.3, 0.2], [0.3, 0.2]]) add(g, cyl(0.02, 0.02, 0.7, 8), mats.metal(), x, 0.35, z);
    add(g, box(0.4, 0.04, 0.4), mats.wood(), 0, 0.42, -0.55);
    add(g, box(0.4, 0.35, 0.04), mats.wood(), 0, 0.65, -0.75);
    return [0.75, 1.0];
  },
  chalkboard(g, o) {
    add(g, box(2.6, 1.3, 0.05), mats.paint('#1f3326'), 0, 1.6, 0);
    add(g, box(2.7, 0.06, 0.12), mats.wood(), 0, 0.95, 0.05);
    if (o.text) {
      const m = new THREE.MeshBasicMaterial({ map: labelTexture(o.text, { bg: '#1f3326', fg: '#e6e6d8', w: 1024, h: 512, font: '64px "Comic Sans MS", cursive' }), toneMapped: true });
      add(g, geo('cbtext', () => new THREE.PlaneGeometry(2.5, 1.2)), m, 0, 1.6, 0.03, 0, 0, 0, false);
    }
    return null;
  },
  displayCase(g, o, r) {
    add(g, box(1.0, 0.9, 1.0), mats.paint('#e8d0d8'), 0, 0.45, 0);
    const glass = mat('glass', () => new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.05, transmission: 0, transparent: true, opacity: 0.18, metalness: 0 }));
    add(g, box(0.95, 1.0, 0.95), glass, 0, 1.4, 0, 0, 0, 0, false);
    const doll = buildMascot(r() < 0.5 ? 'dot' : 'dash');
    doll.root.scale.setScalar(0.55); doll.root.position.y = 0.9;
    if (doll.nextPose) doll.nextPose();
    g.add(doll.root);
    return [1.0, 1.0];
  },
  dollStand(g, o, r) {
    // life-size decoy doll on a stand (looks just like Dot/Dash)
    add(g, cyl(0.35, 0.4, 0.15, 24), mats.paint('#3a1820'), 0, 0.075, 0);
    const doll = buildMascot(r() < 0.5 ? 'dot' : 'dash');
    doll.root.position.y = 0.15;
    for (let i = 0; i < Math.floor(r() * 4); i++) doll.nextPose();
    g.add(doll.root);
    return [0.7, 0.7];
  },
  plushPile(g, o, r) {
    for (let i = 0; i < 7; i++) toyHead(g, (r() - 0.5) * 1.0, 0.12 + (i > 4 ? 0.2 : 0), (r() - 0.5) * 1.0, r, 1.4);
    return null;
  },
  mascotStatue(g, o) {
    const m = buildMascot(o.kind || 'sunny');
    add(g, cyl(0.9, 1.0, 0.4, 32), mats.paint('#6b1f2a'), 0, 0.2, 0);
    // Cast in bronze so a statue can't be mistaken for the real (hunting) mascot.
    // opts.real keeps the costume colours (Chapter 1's "statue" is Sunny himself).
    if (!o.real) {
      const bronze = mat('bronze', () => new THREE.MeshStandardMaterial({ color: '#7a5a34', metalness: 0.85, roughness: 0.38 }));
      m.root.traverse((c) => { if (c.isMesh) c.material = bronze; });
      add(g, box(1.0, 0.18, 0.04), new THREE.MeshBasicMaterial({ map: labelTexture((o.kind || 'sunny').toUpperCase(), { bg: '#2a1a0a', fg: '#d8b070', font: 'bold 56px Georgia' }) }), 0, 0.22, 0.96);
    }
    m.root.position.y = 0.4;
    if (m.animate) m.animate(0.016, 0, 0, 'idle');
    g.add(m.root);
    g.userData.mascot = m;
    return [1.8, 1.8];
  },
  bench(g) {
    add(g, box(1.8, 0.06, 0.5), mats.wood(), 0, 0.48, 0);
    add(g, box(1.8, 0.4, 0.05), mats.wood(), 0, 0.75, -0.25);
    for (const x of [-0.8, 0.8]) add(g, box(0.06, 0.48, 0.5), mats.black(), x, 0.24, 0);
    return [1.8, 0.6];
  },
  lampPost(g) {
    add(g, cyl(0.07, 0.1, 3.6, 12), mats.black(), 0, 1.8, 0);
    add(g, sph(0.2), new THREE.MeshStandardMaterial({ color: '#000', emissive: '#ffd9a0', emissiveIntensity: 2 }), 0, 3.7, 0, 0, 0, 0, false);
    return [0.3, 0.3];
  },
  booth(g, o, r) {
    const col = o.color || ['#c4122f', '#1f6bc4', '#e8a01a'][Math.floor(r() * 3)];
    add(g, box(2.2, 1.0, 1.2), mats.paint('#e8e0d0'), 0, 0.5, 0);
    for (const x of [-1.05, 1.05]) add(g, cyl(0.05, 0.05, 2.6, 8), mats.paint(col), x, 1.3, 0.55);
    const roof = add(g, geo('roof', () => new THREE.ConeGeometry(1.7, 0.8, 4)), mats.paint(col), 0, 2.9, 0, 0, Math.PI / 4);
    roof.scale.set(1, 1, 0.75);
    add(g, box(2.0, 0.4, 0.05), mats.shiny(col), 0, 2.3, 0.6);
    toyHead(g, -0.5, 1.0, 0, r, 1.6); toyHead(g, 0.4, 1.0, 0.1, r, 1.6);
    return [2.2, 1.2];
  },
  carousel(g) {
    add(g, cyl(4.2, 4.4, 0.5, 48), mats.paint('#7a1a2a'), 0, 0.25, 0);
    const spin = new THREE.Group(); g.add(spin);
    add(spin, cyl(0.25, 0.25, 4.8, 16), mats.chrome(), 0, 2.4, 0);
    const roof = add(spin, geo('croof', () => new THREE.ConeGeometry(4.6, 1.6, 48, 1, true)), mats.paint('#e8c13a'), 0, 5.4, 0);
    roof.material = mat('croofm', () => new THREE.MeshStandardMaterial({ color: '#d9b030', roughness: 0.5, side: THREE.DoubleSide }));
    add(spin, cyl(4.6, 4.6, 0.4, 48, true), mats.paint('#b81a2f'), 0, 4.5, 0);
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2, x = Math.cos(a) * 3.2, z = Math.sin(a) * 3.2;
      add(spin, cyl(0.04, 0.04, 4.0, 8), mats.chrome(), x, 2.5, z);
      const h = new THREE.Group(); h.position.set(x, 1.4, z); h.rotation.y = -a; spin.add(h);
      add(h, geo('hbody', () => new THREE.CapsuleGeometry(0.2, 0.6, 8, 16)), mats.paint(i % 2 ? '#f2f0e8' : '#f2c14e'), 0, 0, 0, Math.PI / 2);
      add(h, geo('hhead', () => new THREE.CapsuleGeometry(0.12, 0.3, 8, 16)), mats.paint(i % 2 ? '#f2f0e8' : '#f2c14e'), 0, 0.3, 0.42, 0.5);
    }
    for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; add(spin, sph(0.07, 8, 6), new THREE.MeshStandardMaterial({ color: '#000', emissive: '#ffcf6a', emissiveIntensity: 0.0 }), Math.cos(a) * 4.62, 4.5, Math.sin(a) * 4.62, 0, 0, 0, false).userData.bulb = true; }
    g.userData.spin = spin;
    return [9, 9];
  },
  tree(g, o, r) {
    add(g, cyl(0.15, 0.25, 3, 10), mats.paint('#2a1c12'), 0, 1.5, 0);
    for (let i = 0; i < 4; i++) add(g, geo('branch', () => new THREE.CylinderGeometry(0.02, 0.07, 1.6, 6)), mats.paint('#2a1c12'), 0, 2.4 + i * 0.3, 0, (r() - 0.5) * 1.6, r() * 6, 0.9);
    return [0.6, 0.6];
  },
  heartCore(g) {
    const heart = new THREE.Group(); heart.position.y = 3; g.add(heart);
    const m = new THREE.MeshPhysicalMaterial({ color: '#8a0a1a', emissive: '#ff2030', emissiveIntensity: 0.6, roughness: 0.3, clearcoat: 1 });
    add(heart, sph(1.1, 48, 32), m, -0.45, 0.2, 0);
    add(heart, sph(1.1, 48, 32), m, 0.45, 0.2, 0);
    add(heart, geo('hcone', () => new THREE.ConeGeometry(1.42, 1.9, 48)), m, 0, -0.9, 0, Math.PI);
    add(g, cyl(1.2, 1.6, 1.2, 32), mats.metal(), 0, 0.6, 0);
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; add(g, cyl(0.06, 0.06, 4, 8), mats.black(), Math.cos(a) * 1.4, 3, Math.sin(a) * 1.4, Math.sin(a) * 0.3, 0, Math.cos(a) * 0.3); }
    g.userData.heart = heart; g.userData.heartMat = m;
    return [3.2, 3.2];
  },
  // ---- interactables ----
  fusebox(g) {
    add(g, box(0.8, 1.0, 0.25), mats.paint('#5a5f52'), 0, 1.4, 0);
    add(g, box(0.7, 0.2, 0.05), new THREE.MeshBasicMaterial({ map: labelTexture('POWER', { bg: '#e2c63a', fg: '#111' }) }), 0, 2.0, 0.13);
    g.userData.slots = [];
    for (let i = 0; i < 3; i++) {
      add(g, box(0.15, 0.4, 0.05), mats.black(), -0.22 + i * 0.22, 1.35, 0.13);
      const f = add(g, cyl(0.05, 0.05, 0.3, 12), itemMat('#d9a01a'), -0.22 + i * 0.22, 1.35, 0.17);
      f.visible = false; g.userData.slots.push(f);
    }
    return [0.8, 0.3];
  },
  lever(g) {
    add(g, box(0.5, 0.7, 0.2), mats.paint('#7a2020'), 0, 1.3, 0);
    const arm = new THREE.Group(); arm.position.set(0, 1.3, 0.12); g.add(arm);
    add(arm, cyl(0.03, 0.03, 0.5, 8), mats.chrome(), 0, 0.25, 0);
    add(arm, sph(0.07), mats.shiny('#111'), 0, 0.5, 0);
    arm.rotation.x = 0.7;
    g.userData.arm = arm;
    return [0.5, 0.3];
  },
  keypad(g) {
    add(g, box(0.3, 0.45, 0.06), mats.metal(), 0, 1.4, 0);
    add(g, box(0.24, 0.08, 0.02), new THREE.MeshStandardMaterial({ color: '#000', emissive: '#30ff60', emissiveIntensity: 0.5 }), 0, 1.55, 0.035);
    for (let i = 0; i < 12; i++) add(g, box(0.05, 0.04, 0.02), mats.paint('#ccc'), -0.07 + (i % 3) * 0.07, 1.47 - Math.floor(i / 3) * 0.055, 0.035, 0, 0, 0, false);
    return null;
  },
  valve(g) {
    add(g, cyl(0.12, 0.12, 1.6, 16), mats.greenMetal(), 0, 0.8, 0);
    const wheel = new THREE.Group(); wheel.position.set(0, 1.1, 0.2); g.add(wheel);
    add(wheel, geo('vwheel', () => new THREE.TorusGeometry(0.25, 0.03, 10, 32)), mats.paint('#b81a1a'), 0, 0, 0);
    for (let i = 0; i < 3; i++) add(wheel, box(0.5, 0.03, 0.03), mats.paint('#b81a1a'), 0, 0, 0, 0, 0, i * Math.PI / 3);
    g.userData.wheel = wheel;
    return [0.5, 0.5];
  },
  generator(g) {
    add(g, box(1.6, 1.1, 1.0), mats.paint('#b8461a'), 0, 0.55, 0);
    add(g, cyl(0.3, 0.3, 0.9, 24), mats.metal(), 0.3, 1.2, 0, 0, 0, Math.PI / 2);
    add(g, box(0.4, 0.3, 0.3), mats.black(), -0.5, 1.25, 0);
    add(g, sph(0.06), new THREE.MeshStandardMaterial({ color: '#000', emissive: '#ff3010', emissiveIntensity: 1 }), -0.5, 1.25, 0.16).userData.light = true;
    return [1.6, 1.0];
  },
  gearbox(g) {
    add(g, box(1.2, 1.4, 0.6), mats.paint('#3a4a5a'), 0, 0.7, 0);
    g.userData.slots = [];
    for (let i = 0; i < 4; i++) {
      const gr = add(g, geo('gear', gearGeo), itemMat('#c0c4c8', '#404448'), -0.38 + (i % 2) * 0.76 * 0.5 + (i >= 2 ? 0.38 : 0), 0.95 - Math.floor(i / 2) * 0.5, 0.32);
      gr.position.x = -0.3 + (i % 2) * 0.6; gr.position.y = 1.0 - Math.floor(i / 2) * 0.55;
      gr.scale.setScalar(1.4); gr.visible = false; g.userData.slots.push(gr);
      add(g, cyl(0.03, 0.03, 0.1, 8), mats.chrome(), gr.position.x, gr.position.y, 0.32, Math.PI / 2);
    }
    return [1.2, 0.6];
  },
  musicBox(g, o) {
    add(g, box(0.6, 0.8, 0.6), mats.paint('#e8d8f0'), 0, 0.4, 0);
    add(g, box(0.5, 0.35, 0.5), mats.paint(o.color || '#b8a6ff'), 0, 0.97, 0);
    const top = new THREE.Group(); top.position.y = 1.2; g.add(top);
    const sym = o.symbol || 'star';
    const m = new THREE.MeshStandardMaterial({ color: o.color || '#ffd84d', emissive: o.color || '#ffd84d', emissiveIntensity: 0.25, roughness: 0.3 });
    if (sym === 'star') { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + Math.PI / 2, r = i % 2 ? 0.08 : 0.2; if (i) s.lineTo(Math.cos(a) * r, Math.sin(a) * r); else s.moveTo(Math.cos(a) * r, Math.sin(a) * r); } add(top, new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelSize: 0.01, bevelThickness: 0.01 }), m, 0, 0.2, 0); }
    else if (sym === 'moon') add(top, new THREE.TorusGeometry(0.15, 0.06, 12, 32, Math.PI * 1.3), m, 0, 0.2, 0, 0, 0, 0.8);
    else if (sym === 'cloud') { for (const [x, y, r] of [[-0.1, 0.18, 0.09], [0.0, 0.24, 0.11], [0.11, 0.18, 0.09]]) add(top, sph(r), m, x, y, 0); }
    else if (sym === 'sun') { add(top, sph(0.11), m, 0, 0.22, 0); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; add(top, geo('ray', () => new THREE.ConeGeometry(0.03, 0.1, 6)), m, Math.cos(a) * 0.18, 0.22 + Math.sin(a) * 0.18, 0, 0, 0, a - Math.PI / 2); } }
    add(top, cyl(0.02, 0.02, 0.2, 8), mats.chrome(), 0, 0.05, 0);
    const key = new THREE.Group(); key.position.set(0.32, 0.95, 0); g.add(key);
    add(key, cyl(0.02, 0.02, 0.15, 8), mats.chrome(), 0.05, 0, 0, 0, 0, Math.PI / 2);
    add(key, geo('keyloop', () => new THREE.TorusGeometry(0.05, 0.015, 8, 16)), mats.chrome(), 0.14, 0.05, 0, 0, Math.PI / 2);
    add(key, geo('keyloop', () => new THREE.TorusGeometry(0.05, 0.015, 8, 16)), mats.chrome(), 0.14, -0.05, 0, 0, Math.PI / 2);
    g.userData.top = top; g.userData.key = key; g.userData.symMat = m;
    return [0.6, 0.6];
  },
  bookSlot(g) {
    add(g, box(1.6, 1.2, 0.5), mats.darkWood(), 0, 0.6, 0);
    add(g, box(1.4, 0.06, 0.4), mats.wood(), 0, 1.23, 0);
    add(g, box(1.2, 0.2, 0.02), new THREE.MeshBasicMaterial({ map: labelTexture('RESTRICTED', { bg: '#3a1a10', fg: '#e8c070', font: 'bold 54px Georgia, serif' }) }), 0, 1.0, 0.26);
    g.userData.slots = [];
    ['#b81a1a', '#1a4ab8', '#1a8a3a'].forEach((c, i) => {
      const b = add(g, box(0.12, 0.4, 0.3), itemMat(c), -0.3 + i * 0.3, 1.46, 0);
      b.visible = false; g.userData.slots.push(b);
    });
    return [1.6, 0.5];
  },
  heartCable(g) {
    add(g, box(0.7, 1.4, 0.4), mats.paint('#3a0a12'), 0, 0.7, 0);
    const plug = add(g, cyl(0.12, 0.12, 0.4, 16), new THREE.MeshStandardMaterial({ color: '#400', emissive: '#ff2030', emissiveIntensity: 1.2 }), 0, 1.1, 0.3, Math.PI / 2);
    add(g, cyl(0.06, 0.06, 3, 8), mats.black(), 0, 2.8, 0);
    g.userData.plug = plug;
    return [0.7, 0.4];
  },
  console(g) {
    add(g, box(1.8, 1.0, 0.8), mats.metal(), 0, 0.5, 0);
    add(g, box(1.7, 0.05, 0.7), mats.black(), 0, 1.03, 0.05, -0.3);
    add(g, box(1.4, 0.8, 0.05), new THREE.MeshStandardMaterial({ color: '#000', emissive: '#ff3040', emissiveIntensity: 0.6 }), 0, 1.7, -0.3);
    for (let i = 0; i < 8; i++) add(g, sph(0.04), new THREE.MeshStandardMaterial({ color: '#000', emissive: i % 2 ? '#30ff60' : '#ff3030', emissiveIntensity: 1.5 }), -0.6 + i * 0.17, 1.08, 0.2);
    return [1.8, 0.8];
  },
  liftGate(g) {
    add(g, box(2.4, 0.15, 2.4), mats.metal(), 0, 0.075, 0);
    for (const x of [-1.2, 1.2]) add(g, box(0.1, 3, 0.1), mats.paint('#c9a01a'), x, 1.5, 1.2);
    return null;
  },
  tokenSlot(g) {
    add(g, cyl(0.35, 0.4, 1.1, 24), mats.paint('#5a1a6b'), 0, 0.55, 0);
    add(g, box(0.5, 0.15, 0.05), new THREE.MeshBasicMaterial({ map: labelTexture('INSERT STARS', { bg: '#2a0a3a', fg: '#ffd84d', font: 'bold 44px Impact' }) }), 0, 0.9, 0.36);
    return [0.8, 0.8];
  },
  // ---- pickups (small, glowing) ----
  fuse(g) { add(g, cyl(0.05, 0.05, 0.3, 12), itemMat('#d9a01a'), 0, 0.15, 0, 0, 0, Math.PI / 2); add(g, cyl(0.055, 0.055, 0.05, 12), mats.chrome(), -0.13, 0.15, 0, 0, 0, Math.PI / 2); add(g, cyl(0.055, 0.055, 0.05, 12), mats.chrome(), 0.13, 0.15, 0, 0, 0, Math.PI / 2); return null; },
  key(g, o) { const m = itemMat(o.color || '#e0b030'); add(g, geo('keyring', () => new THREE.TorusGeometry(0.06, 0.018, 8, 20)), m, -0.1, 0.05, 0, Math.PI / 2); add(g, box(0.2, 0.02, 0.03), m, 0.05, 0.05, 0); add(g, box(0.02, 0.02, 0.06), m, 0.12, 0.05, 0.03); return null; },
  keycard(g, o) { add(g, box(0.18, 0.01, 0.28), itemMat(o.color || '#3080ff'), 0, 0.02, 0); return null; },
  gear(g) { const m = add(g, geo('gear', gearGeo), itemMat('#c0c4c8', '#606468'), 0, 0.05, 0, Math.PI / 2); m.scale.setScalar(1.2); return null; },
  battery(g) { add(g, cyl(0.05, 0.05, 0.2, 12), itemMat('#30a040', '#30ff60'), 0, 0.1, 0); add(g, cyl(0.02, 0.02, 0.03, 8), mats.chrome(), 0, 0.215, 0); return null; },
  tape(g) { add(g, box(0.19, 0.025, 0.1), itemMat('#222', '#ff4040'), 0, 0.02, 0); add(g, box(0.15, 0.027, 0.05), mats.paint('#e8e0c8'), 0, 0.02, 0.01, 0, 0, 0, false); return null; },
  note(g) {
    const m = new THREE.MeshStandardMaterial({ map: paperTexture(), roughness: 0.9, emissive: '#fff8e0', emissiveIntensity: 0.12, side: THREE.DoubleSide });
    add(g, geo('notep', () => new THREE.PlaneGeometry(0.22, 0.28)), m, 0, 0.012, 0, -Math.PI / 2, 0, 0.3, false);
    return null;
  },
  book(g, o) { add(g, box(0.25, 0.06, 0.32), itemMat(o.color || '#b81a1a'), 0, 0.03, 0); add(g, box(0.23, 0.05, 0.3), mats.paint('#f0e8d0'), 0.015, 0.03, 0, 0, 0, 0, false); return null; },
  canister(g) { add(g, box(0.3, 0.45, 0.18), itemMat('#c42020', '#601010'), 0, 0.23, 0); add(g, cyl(0.04, 0.04, 0.08, 8), mats.black(), 0.08, 0.5, 0); return null; },
  star(g) {
    const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + Math.PI / 2, r = i % 2 ? 0.07 : 0.17; if (i) s.lineTo(Math.cos(a) * r, Math.sin(a) * r); else s.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
    add(g, geo('starG', () => new THREE.ExtrudeGeometry(s, { depth: 0.04, bevelSize: 0.01, bevelThickness: 0.01 })), itemMat('#ffd84d', '#ffb000'), 0, 0.5, 0);
    return null;
  },
  drawing(g) {
    const m = new THREE.MeshStandardMaterial({ map: labelTexture('ME + SUNNY\n♥', { bg: '#f4f0e0', fg: '#d48a1a', w: 256, h: 256, font: 'bold 40px "Comic Sans MS", cursive' }), emissive: '#ffffff', emissiveIntensity: 0.15, side: THREE.DoubleSide });
    add(g, geo('drawp', () => new THREE.PlaneGeometry(0.3, 0.3)), m, 0, 0.012, 0, -Math.PI / 2, 0, 0.2, false);
    return null;
  },
  file(g) { add(g, box(0.25, 0.04, 0.33), itemMat('#c9a060', '#806030'), 0, 0.02, 0); add(g, box(0.15, 0.042, 0.05), mats.paint('#b81a1a'), 0, 0.02, 0.05, 0, 0, 0, false); return null; },
};

function gearGeo() {
  const s = new THREE.Shape();
  const n = 10;
  for (let i = 0; i < n * 2; i++) {
    const a = (i / (n * 2)) * Math.PI * 2;
    const r = i % 2 ? 0.09 : 0.12;
    const a2 = a + Math.PI / (n * 2);
    if (i === 0) s.moveTo(Math.cos(a) * r, Math.sin(a) * r); else s.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    s.lineTo(Math.cos(a2) * r, Math.sin(a2) * r);
  }
  const hole = new THREE.Path(); hole.absarc(0, 0, 0.03, 0, Math.PI * 2, true); s.holes.push(hole);
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: false });
  g.translate(0, 0, -0.015);
  return g;
}

function toyHead(g, x, y, z, r, scale = 1) {
  const cols = [['#f2b822', '#f6e3b8'], ['#3fa34d', '#c9e39a'], ['#b8a6ff', '#efe8f7'], ['#d4142a', '#f3e6dc'], ['#7a5130', '#e8d3a8']];
  const [a, b] = cols[Math.floor(r() * cols.length)];
  const s = 0.12 * scale;
  const h = new THREE.Group(); h.position.set(x, y + s, z); h.rotation.set((r() - 0.5) * 0.8, (r() - 0.5) * 1.5, (r() - 0.5) * 0.8); g.add(h);
  add(h, sph(s, 20, 14), plush(a), 0, 0, 0, 0, 0, 0, false);
  add(h, sph(s * 0.45, 12, 8), plush(b), 0, -s * 0.25, s * 0.8, 0, 0, 0, false);
  if (r() < 0.7) { add(h, sph(s * 0.18, 10, 8), glossy('#111'), -s * 0.35, s * 0.25, s * 0.85, 0, 0, 0, false); add(h, sph(s * 0.18, 10, 8), glossy('#111'), s * 0.35, s * 0.25, s * 0.85, 0, 0, 0, false); }
  else { add(h, sph(s * 0.12, 8, 6), plush('#f4f1ea'), s * 0.3, s * 0.3, s * 0.85, 0, 0, 0, false); }
  add(h, sph(s * 0.35, 12, 8), plush(a), -s * 0.75, s * 0.75, 0, 0, 0, 0, false);
  add(h, sph(s * 0.35, 12, 8), plush(a), s * 0.75, s * 0.75, 0, 0, 0, 0, false);
}

export function makeProp(kind, opts = {}, rnd = Math.random) {
  const g = new THREE.Group();
  const b = builders[kind];
  if (!b) throw new Error('Unknown prop ' + kind);
  const solid = b(g, opts, rnd);
  return { obj: g, solid };
}

// Flat decals for walls: posters / graffiti / signs.
export function makeDecal(type, a, b) {
  let tex, w, h;
  if (type === 'poster') { tex = posterTexture(a, b); w = 0.9; h = 1.35; }
  else if (type === 'graffiti') { tex = graffitiTexture(a, b); w = 2.4; h = 1.2; }
  else { tex = labelTexture(a, b || {}); w = (b && b.ww) || 1.6; h = (b && b.hh) || 0.4; }
  const m = new THREE.MeshStandardMaterial({ map: tex, transparent: type === 'graffiti', roughness: 0.8, depthWrite: type !== 'graffiti', polygonOffset: true, polygonOffsetFactor: -2 });
  if (b && b.emissive) { m.emissive = new THREE.Color('#ffffff'); m.emissiveMap = tex; m.emissiveIntensity = b.emissive; }
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m);
  mesh.receiveShadow = true;
  return mesh;
}
