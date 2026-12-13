// v1.4 furniture library: bedrooms, lobby seating, offices, factory floor, classrooms,
// showroom displays and park stalls. Each builder works like the ones in props.js: the
// object faces +z, its back sits on -z, it is centred on the origin and returns its
// footprint [width, depth] (or null when the player can walk over it).
import * as THREE from 'three';
import { mats, kit, registerProps } from './props.js';
import { labelTexture, posterTexture, paperTexture } from './textures.js';
import { plush, rubber, glossy } from '../mascots/common.js';

const { add, box, cyl, sph, geo, mat, ctex, emissiveTex } = kit;
// Light-weight versions of the plush toy head and string tubes: furniture is full of them,
// so they use far fewer triangles than the hero props.
const TOYC = [['#f2b822', '#f6e3b8'], ['#3fa34d', '#c9e39a'], ['#b8a6ff', '#efe8f7'], ['#d4142a', '#f3e6dc'], ['#7a5130', '#e8d3a8']];
function toyHead(g, x, y, z, r, scale = 1) {
  const [a, b] = pk(r, TOYC), s = 0.12 * scale;
  const h = new THREE.Group(); h.position.set(x, y + s, z); h.rotation.set((r() - 0.5) * 0.8, (r() - 0.5) * 1.5, (r() - 0.5) * 0.8); g.add(h);
  add(h, sph(0.12, 12, 9), plush(a), 0, 0, 0, 0, 0, 0, false).scale.setScalar(scale);
  add(h, sph(0.054, 8, 6), plush(b), 0, -s * 0.25, s * 0.8, 0, 0, 0, false).scale.setScalar(scale);
  for (const sx of [-1, 1]) { add(h, sph(0.042, 7, 5), plush(a), sx * s * 0.75, s * 0.75, 0, 0, 0, 0, false).scale.setScalar(scale); add(h, sph(0.022, 6, 4), glossy('#111'), sx * s * 0.35, s * 0.25, s * 0.85, 0, 0, 0, false).scale.setScalar(scale); }
}
function tubeGeo(pts, r, seg = 10, rad = 5) {
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), seg, r, rad, false);
}
const pk = (r, a) => a[Math.floor(r() * a.length)];
const lcg = (s) => () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
const TOY = ['#d4272c', '#3fa34d', '#f2c230', '#3b6fd4', '#9a5ad0', '#f07a20'];
const FABRIC = ['#5a6ab8', '#b85a7a', '#4a8a6a', '#c89a3a', '#7a5ab0', '#3a6a9a', '#a04a3a'];

// ------------------------------------------------------------------ textures
function starPath(x, cx, cy, ro, ri, n = 5) {
  x.beginPath();
  for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2, rr = i % 2 ? ri : ro; x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); }
  x.closePath();
}
function wear(x, w, h, R, n = 500) {
  for (let i = 0; i < n; i++) { x.fillStyle = R() < 0.6 ? 'rgba(0,0,0,0.07)' : 'rgba(255,255,255,0.05)'; x.fillRect(R() * w, R() * h, 2 + R() * 6, 2 + R() * 6); }
  for (let i = 0; i < 5; i++) { const g = x.createRadialGradient(R() * w, R() * h, 0, R() * w, R() * h, 40 + R() * 60); g.addColorStop(0, 'rgba(40,25,10,0.25)'); g.addColorStop(1, 'rgba(40,25,10,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); }
}
function rugTex(v) {
  return ctex('rug' + v, 512, 512, (x, w, h) => {
    const R = lcg(v.length * 77 + 5);
    if (v === 'moon') {
      x.fillStyle = '#1c2450'; x.fillRect(0, 0, w, h);
      x.strokeStyle = '#c8a860'; x.lineWidth = 18; x.strokeRect(20, 20, w - 40, h - 40);
      x.lineWidth = 4; x.strokeRect(46, 46, w - 92, h - 92);
      x.fillStyle = '#f0d880';
      for (let i = 0; i < 28; i++) { starPath(x, 70 + R() * (w - 140), 70 + R() * (h - 140), 10 + R() * 8, 4 + R() * 3); x.fill(); }
      x.beginPath(); x.arc(256, 256, 80, 0, 7); x.fill(); x.fillStyle = '#1c2450'; x.beginPath(); x.arc(290, 236, 72, 0, 7); x.fill();
    } else if (v === 'stripe') {
      x.fillStyle = '#e8dcc0'; x.fillRect(0, 0, w, h);
      const cols = ['#c04a3a', '#3a6ab0', '#d8a030', '#3a8a5a'];
      for (let i = 0; i < 9; i++) { x.fillStyle = cols[i % 4]; x.fillRect(0, 40 + i * 50, w, 22); }
      x.fillStyle = '#d8ccb0'; for (let i = 0; i < w; i += 8) { x.fillRect(i, 0, 3, 18); x.fillRect(i, h - 18, 3, 18); }
    } else if (v === 'lobby') {
      x.fillStyle = '#5a0f1a'; x.fillRect(0, 0, w, h);
      x.strokeStyle = '#d8b060'; x.lineWidth = 14; x.strokeRect(24, 24, w - 48, h - 48); x.lineWidth = 4; x.strokeRect(52, 52, w - 104, h - 104);
      x.fillStyle = '#3a0810'; x.beginPath(); x.arc(256, 256, 120, 0, 7); x.fill();
      x.strokeStyle = '#d8b060'; x.lineWidth = 6; x.beginPath(); x.arc(256, 256, 120, 0, 7); x.stroke();
      x.fillStyle = '#d8b060'; x.font = 'bold 150px Georgia'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('M', 256, 266);
      for (let i = 0; i < 4; i++) { starPath(x, [100, 412, 100, 412][i], [100, 100, 412, 412][i], 22, 9); x.fill(); }
    } else if (v === 'abc') {
      const cols = ['#d04040', '#3a70c0', '#e0b030', '#40a050', '#a050c0', '#e07a30'];
      for (let i = 0; i < 16; i++) {
        const cx = (i % 4) * 128, cy = Math.floor(i / 4) * 128;
        x.fillStyle = cols[(i + Math.floor(i / 4)) % cols.length]; x.fillRect(cx, cy, 128, 128);
        x.fillStyle = '#fff6e0'; x.font = 'bold 84px Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(String.fromCharCode(65 + i), cx + 64, cy + 70);
      }
    } else if (v === 'round') {
      const cols = ['#b85a3a', '#e0c080', '#5a7a9a', '#d8a040', '#8a4a6a'];
      for (let i = 9; i >= 0; i--) { x.fillStyle = cols[i % cols.length]; x.beginPath(); x.arc(256, 256, 26 * i + 20, 0, 7); x.fill(); }
    } else { // oriental
      x.fillStyle = '#7a1a1a'; x.fillRect(0, 0, w, h);
      x.strokeStyle = '#d8b060'; x.lineWidth = 20; x.strokeRect(30, 30, w - 60, h - 60);
      x.fillStyle = '#1a2a5a'; x.beginPath(); x.moveTo(256, 90); x.lineTo(420, 256); x.lineTo(256, 422); x.lineTo(92, 256); x.closePath(); x.fill();
      x.fillStyle = '#d8b060'; for (let i = 0; i < 40; i++) { const px = 70 + (i % 8) * 53, py = 70 + Math.floor(i / 8) * 93; x.fillRect(px, py, 8, 8); }
      x.fillStyle = '#c84a3a'; x.beginPath(); x.arc(256, 256, 40, 0, 7); x.fill();
    }
    wear(x, w, h, R);
  });
}
function drawingTex(i) {
  return ctex('drw' + i, 256, 320, (x, w, h) => {
    const R = lcg(i * 31 + 7);
    x.fillStyle = '#f6f1e4'; x.fillRect(0, 0, w, h);
    x.lineCap = 'round'; x.lineJoin = 'round';
    const cr = (c, lw = 6) => { x.strokeStyle = c; x.fillStyle = c; x.lineWidth = lw; };
    const scrib = (fn) => { fn(0, 0); x.globalAlpha = 0.5; fn(2, 1); x.globalAlpha = 1; };
    const write = (t, y, c = '#2a2a2a') => { x.fillStyle = c; x.font = 'bold 24px "Comic Sans MS", cursive'; x.textAlign = 'center'; x.fillText(t, w / 2, y); };
    const stick = (sx, sy, c) => scrib((o) => { cr(c, 5); x.beginPath(); x.arc(sx + o, sy, 16, 0, 7); x.stroke(); x.beginPath(); x.moveTo(sx + o, sy + 16); x.lineTo(sx + o, sy + 70); x.moveTo(sx - 24, sy + 36); x.lineTo(sx + 24, sy + 36); x.moveTo(sx + o, sy + 70); x.lineTo(sx - 18, sy + 105); x.moveTo(sx + o, sy + 70); x.lineTo(sx + 18, sy + 105); x.stroke(); });
    const k = i % 6;
    if (k === 0) {
      cr('#f0b020'); x.beginPath(); x.arc(60, 60, 30, 0, 7); x.fill();
      for (let a = 0; a < 8; a++) { x.beginPath(); x.moveTo(60 + Math.cos(a * 0.8) * 38, 60 + Math.sin(a * 0.8) * 38); x.lineTo(60 + Math.cos(a * 0.8) * 55, 60 + Math.sin(a * 0.8) * 55); x.stroke(); }
      scrib((o) => { cr('#c03030'); x.strokeRect(80 + o, 160, 110, 90); x.beginPath(); x.moveTo(70, 160); x.lineTo(135 + o, 105); x.lineTo(200, 160); x.stroke(); });
      cr('#7a4a20'); x.strokeRect(122, 205, 24, 45);
      cr('#30a040', 8); x.beginPath(); x.moveTo(10, 262); for (let p = 10; p < w; p += 14) x.lineTo(p, 255 + R() * 10); x.stroke();
      write('MY HOUSE', 300);
    } else if (k === 1) {
      stick(70, 120, '#3050c0');
      cr('#f2c230'); x.beginPath(); x.arc(180, 140, 38, 0, 7); x.fill(); x.fillRect(158, 170, 44, 60);
      cr('#2a2a2a', 4); x.beginPath(); x.arc(180, 148, 18, 0.2, Math.PI - 0.2); x.stroke(); x.fillRect(166, 128, 6, 8); x.fillRect(188, 128, 6, 8);
      cr('#e04040', 4); x.beginPath(); x.moveTo(94, 156); x.lineTo(150, 180); x.stroke();
      write('ME + SUNNY', 295);
    } else if (k === 2) {
      cr('#b8a6ff'); for (let a = 0; a < 7; a++) { x.beginPath(); x.arc(128 + Math.cos(a) * 50, 150 + Math.sin(a) * 30, 34, 0, 7); x.fill(); }
      cr('#3a2a5a', 4); x.beginPath(); x.arc(108, 145, 9, 0, Math.PI); x.stroke(); x.beginPath(); x.arc(148, 145, 9, 0, Math.PI); x.stroke();
      cr('#f0d040'); for (let s = 0; s < 6; s++) { starPath(x, 30 + R() * 200, 20 + R() * 60, 12, 5); x.fill(); }
      write('NIGHT NIGHT LULLA', 290, '#3a2a6a');
    } else if (k === 3) {
      cr('#40a050'); x.beginPath(); x.ellipse(128, 160, 100, 45, 0, 0, 7); x.fill();
      cr('#ffffff', 3); x.beginPath(); for (let p = 40; p < 220; p += 16) { x.lineTo(p, 160); x.lineTo(p + 8, 176); } x.stroke();
      cr('#111'); x.beginPath(); x.arc(80, 135, 8, 0, 7); x.fill();
      write('CHOMP!', 270, '#2a6a2a');
    } else if (k === 4) {
      x.fillStyle = '#20286a'; for (let s = 0; s < 120; s++) x.fillRect(R() * w, R() * 220, 14, 3);
      cr('#f0e080'); x.beginPath(); x.arc(128, 110, 40, 0, 7); x.fill(); x.fillStyle = '#20286a'; x.beginPath(); x.arc(146, 100, 36, 0, 7); x.fill();
      stick(128, 170, '#2a2a2a');
      write('COME HOME', 300, '#8a1010');
    } else {
      cr('#d03050', 7); x.beginPath(); x.moveTo(128, 230); x.bezierCurveTo(10, 140, 60, 40, 128, 100); x.bezierCurveTo(196, 40, 246, 140, 128, 230); x.stroke();
      stick(90, 110, '#3060d0'); stick(166, 110, '#30a040');
      write('BEST FRENDS FOREVR', 290);
    }
    wear(x, w, h, R, 120);
  });
}
function paintingTex(i) {
  return ctex('paint' + i, 256, 192, (x, w, h) => {
    const R = lcg(i * 13 + 3);
    const k = i % 6;
    const grad = (a, b) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, a); g.addColorStop(1, b); x.fillStyle = g; x.fillRect(0, 0, w, h); };
    if (k === 0) {
      grad('#2a2a5a', '#c87a4a');
      x.fillStyle = '#f4e8c0'; x.beginPath(); x.arc(190, 50, 18, 0, 7); x.fill();
      x.fillStyle = '#1e3a24'; x.beginPath(); x.moveTo(0, 140); x.quadraticCurveTo(80, 90, 150, 135); x.quadraticCurveTo(210, 110, 256, 130); x.lineTo(256, 192); x.lineTo(0, 192); x.fill();
      x.fillStyle = '#122818'; x.beginPath(); x.moveTo(0, 170); x.quadraticCurveTo(120, 130, 256, 165); x.lineTo(256, 192); x.lineTo(0, 192); x.fill();
    } else if (k === 1) {
      grad('#0a0e24', '#28304a');
      x.fillStyle = '#1a1418'; x.fillRect(40, 70, 176, 122); x.fillRect(100, 40, 56, 40);
      x.fillStyle = '#f0c060'; for (let yy = 0; yy < 3; yy++) for (let xx = 0; xx < 6; xx++) if (R() < 0.6) x.fillRect(52 + xx * 27, 90 + yy * 30, 14, 16);
      x.fillStyle = '#ff6a8a'; x.font = 'bold 20px Georgia'; x.textAlign = 'center'; x.fillText('MERRYMOON', 128, 64);
    } else if (k === 2) {
      grad('#3a2418', '#140c08');
      x.fillStyle = '#0c0806'; x.beginPath(); x.arc(128, 80, 34, 0, 7); x.fill(); x.beginPath(); x.moveTo(60, 192); x.quadraticCurveTo(128, 100, 196, 192); x.fill();
      x.fillStyle = '#d8c8a0'; x.fillRect(118, 118, 20, 30);
      x.fillStyle = '#b89a50'; x.font = 'italic 13px Georgia'; x.textAlign = 'center'; x.fillText('Founder, 1984', 128, 182);
    } else if (k === 3) {
      grad('#f0b060', '#a05020');
      x.fillStyle = '#f2c230'; x.beginPath(); x.arc(128, 100, 60, 0, 7); x.fill();
      for (let a = 0; a < 12; a++) { x.save(); x.translate(128, 100); x.rotate(a * 0.52); x.fillRect(-6, -84, 12, 18); x.restore(); }
      x.fillStyle = '#2a1a0a'; x.beginPath(); x.arc(108, 88, 7, 0, 7); x.arc(148, 88, 7, 0, 7); x.fill();
      x.lineWidth = 5; x.strokeStyle = '#2a1a0a'; x.beginPath(); x.arc(128, 104, 30, 0.3, Math.PI - 0.3); x.stroke();
    } else if (k === 4) {
      grad('#1a1030', '#40204a');
      for (let c = 0; c < 9; c++) { x.fillStyle = ['#e04050', '#f0c040', '#40a0e0', '#e080c0'][c % 4]; x.beginPath(); x.arc(30 + c * 25, 140 + Math.sin(c) * 10, 10, 0, 7); x.fill(); }
      x.fillStyle = '#e8d0a0'; x.beginPath(); x.moveTo(128, 30); x.lineTo(30, 100); x.lineTo(226, 100); x.fill();
      x.fillRect(40, 100, 6, 50); x.fillRect(210, 100, 6, 50);
    } else {
      grad('#7ab0d8', '#1a4a7a');
      x.strokeStyle = 'rgba(255,255,255,0.5)'; x.lineWidth = 3;
      for (let yy = 110; yy < 192; yy += 14) { x.beginPath(); for (let p = 0; p <= w; p += 16) x.lineTo(p, yy + Math.sin(p * 0.1 + yy) * 4); x.stroke(); }
      x.fillStyle = '#5a3a20'; x.beginPath(); x.moveTo(100, 112); x.lineTo(170, 112); x.lineTo(160, 125); x.lineTo(110, 125); x.fill();
      x.fillStyle = '#f0ece0'; x.beginPath(); x.moveTo(135, 110); x.lineTo(135, 60); x.lineTo(165, 108); x.fill();
    }
    wear(x, w, h, R, 160);
  });
}
const stripeTex = (k, a, b, n = 8, w = 256, h = 256) => ctex(k, w, h, (x) => { for (let i = 0; i < n; i++) { x.fillStyle = i % 2 ? b : a; x.fillRect((i * w) / n, 0, w / n + 1, h); } wear(x, w, h, lcg(n), 200); });
function globeTex() {
  return ctex('globe', 256, 128, (x, w, h) => {
    const R = lcg(42);
    x.fillStyle = '#2a5a9a'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 14; i++) { x.fillStyle = R() < 0.7 ? '#6a9a4a' : '#b89a5a'; x.beginPath(); x.ellipse(R() * w, 20 + R() * 88, 10 + R() * 28, 6 + R() * 18, R() * 3, 0, 7); x.fill(); }
    x.strokeStyle = 'rgba(255,255,255,0.25)'; for (let i = 1; i < 6; i++) { x.beginPath(); x.moveTo(0, (i * h) / 6); x.lineTo(w, (i * h) / 6); x.stroke(); }
  });
}
function keysTex() {
  return ctex('keys', 512, 64, (x, w, h) => {
    x.fillStyle = '#efe8d8'; x.fillRect(0, 0, w, h);
    const n = 36, kw = w / n;
    x.fillStyle = '#5a5248'; for (let i = 0; i <= n; i++) x.fillRect(i * kw, 0, 1, h);
    x.fillStyle = '#111'; for (let i = 0; i < n; i++) { const m = i % 7; if (m === 2 || m === 6) continue; x.fillRect(i * kw + kw * 0.65, 0, kw * 0.7, h * 0.6); }
  });
}
function kioskTex() {
  return ctex('kiosk', 256, 192, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#0a2a5a'); g.addColorStop(1, '#04102a'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.fillStyle = '#f2c230'; x.beginPath(); x.arc(128, 60, 26, 0, 7); x.fill();
    x.fillStyle = '#fff'; x.font = 'bold 26px Arial'; x.textAlign = 'center'; x.fillText('TICKETS', 128, 122);
    x.fillStyle = '#ff6060'; x.font = 'bold 15px Arial'; x.fillText('OUT OF SERVICE', 128, 158);
    for (let y = 0; y < h; y += 3) { x.fillStyle = 'rgba(0,0,0,0.25)'; x.fillRect(0, y, w, 1); }
  });
}
function cutoutTex() {
  return ctex('cutout', 400, 480, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#8ad0f0'); g.addColorStop(1, '#f0e0a0'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.fillStyle = '#5aa050'; x.fillRect(0, 400, w, 80);
    // Sunny (left) and Lulla (right) with face holes
    x.fillStyle = '#f2c230'; x.beginPath(); x.arc(110, 190, 78, 0, 7); x.fill(); x.fillRect(55, 250, 110, 160);
    for (let a = 0; a < 12; a++) { x.save(); x.translate(110, 190); x.rotate(a * 0.52); x.fillRect(-8, -104, 16, 22); x.restore(); }
    x.fillStyle = '#c8b8ff'; for (let a = 0; a < 7; a++) { x.beginPath(); x.arc(290 + Math.cos(a) * 52, 200 + Math.sin(a) * 40, 42, 0, 7); x.fill(); } x.fillRect(240, 260, 100, 150);
    x.fillStyle = '#050505'; x.beginPath(); x.arc(110, 192, 44, 0, 7); x.fill(); x.beginPath(); x.arc(290, 202, 44, 0, 7); x.fill();
    x.fillStyle = '#c02040'; x.font = 'bold 34px "Comic Sans MS", cursive'; x.textAlign = 'center'; x.fillText('SAY CHEESE!', 200, 60);
    wear(x, w, h, lcg(9), 300);
  });
}
const pMat = (k, f) => mat(k, () => new THREE.MeshStandardMaterial({ map: f(), roughness: 0.9 }));
const flagMat = (c) => mat('flag' + c, () => new THREE.MeshStandardMaterial({ color: c, roughness: 0.9, side: THREE.DoubleSide }));
const glass = () => mat('fglass', () => new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.05, transparent: true, opacity: 0.13, depthWrite: false }));
const glow = (c, i = 0.25) => mat('glow' + c + i, () => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: i, roughness: 0.9 }));
const labelMat = (t, o) => mat('lbl' + t + (o.bg || ''), () => new THREE.MeshStandardMaterial({ map: labelTexture(t, o), roughness: 0.7 }));
const starGeo = () => geo('starShape', () => { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2 + Math.PI / 2, rr = i % 2 ? 0.04 : 0.1; const px = Math.cos(a) * rr, py = Math.sin(a) * rr; if (i) s.lineTo(px, py); else s.moveTo(px, py); } return new THREE.ShapeGeometry(s); });
const triGeo = () => geo('flagTri', () => { const s = new THREE.Shape(); s.moveTo(-0.1, 0); s.lineTo(0.1, 0); s.lineTo(0, -0.22); return new THREE.ShapeGeometry(s); });
const sagPts = (L, y, sag, n = 10) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, xx = -L / 2 + L * t; return [xx, y - sag * (1 - (2 * t - 1) ** 2), 0]; });

// ------------------------------------------------------------------ builders
function sofa(g, o, r) {
  const W = o.w || 1.9, D = 0.85, m = mats.fabric(o.c || pk(r, ['#6a2a2a', '#2a4a6a', '#4a5a3a', '#7a5a3a', '#5a3a5a']));
  add(g, box(W, 0.28, D), m, 0, 0.24, 0);
  for (const [x, z] of [[-W / 2 + 0.08, -D / 2 + 0.08], [W / 2 - 0.08, -D / 2 + 0.08], [-W / 2 + 0.08, D / 2 - 0.08], [W / 2 - 0.08, D / 2 - 0.08]]) add(g, cyl(0.03, 0.025, 0.1, 6), mats.darkWood(), x, 0.05, z, 0, 0, 0, false);
  const n = W > 1.2 ? 3 : 1, cw = (W - 0.36) / n;
  for (let i = 0; i < n; i++) {
    const c = add(g, box(cw - 0.02, 0.14, D - 0.27), m, -W / 2 + 0.18 + cw * (i + 0.5), 0.45, 0.1, 0, 0, 0, false);
    if (r() < 0.25) c.rotation.set((r() - 0.5) * 0.15, (r() - 0.5) * 0.2, (r() - 0.5) * 0.1);
    add(g, box(cw - 0.04, 0.42, 0.14), m, -W / 2 + 0.18 + cw * (i + 0.5), 0.7, -D / 2 + 0.24, -0.15, 0, 0, false);
  }
  add(g, box(W - 0.3, 0.6, 0.16), m, 0, 0.66, -D / 2 + 0.08);
  for (const s of [-1, 1]) add(g, box(0.18, 0.6, D), m, s * (W / 2 - 0.09), 0.4, 0);
  if (r() < 0.6) { const p = add(g, sph(0.16, 10, 8), mats.fabric(pk(r, ['#e8d8b0', '#c0a0d0', '#d0c040'])), (W / 2 - 0.35) * (r() < 0.5 ? -1 : 1), 0.66, -0.12, 0.3, 0.4, 0.2, false); p.scale.set(1.1, 1, 0.45); }
  return [W, D];
}
function pallet(g, o, r) {
  for (let i = 0; i < 5; i++) add(g, box(1.2, 0.025, 0.16), mats.wood(), 0, 0.135, -0.42 + i * 0.21, 0, 0, 0, false);
  for (const x of [-0.55, 0, 0.55]) add(g, box(0.1, 0.1, 1.0), mats.darkWood(), x, 0.07, 0, 0, 0, 0, false);
  for (const z of [-0.44, 0, 0.44]) add(g, box(1.2, 0.02, 0.12), mats.wood(), 0, 0.01, z, 0, 0, 0, false);
  if (o.load) {
    const layers = 1 + Math.floor(r() * 2);
    for (let l = 0; l < layers; l++) for (let i = 0; i < 4; i++) {
      if (l && r() < 0.3) continue;
      add(g, box(0.55, 0.45, 0.46), mats.cardboard(), -0.29 + (i % 2) * 0.58, 0.375 + l * 0.46, -0.24 + Math.floor(i / 2) * 0.48, 0, (r() - 0.5) * 0.08);
    }
    add(g, box(1.22, 0.46 * layers + 0.02, 1.0), glass(), 0, 0.15 + (0.46 * layers) / 2, 0, 0, 0, 0, false);
  }
  return [1.2, 1.0];
}

const B = {
  // ---------------- bedroom / nursery ----------------
  kidBed(g, o, r) {
    const W = 1.1, L = 2.0, frame = pk(r, [mats.wood(), mats.paint('#e8e0f0'), mats.paint('#cfe0f0'), mats.paint('#f0d8d0')]);
    add(g, box(W, 0.22, L), frame, 0, 0.25, 0);
    for (const [x, z] of [[-0.5, -0.94], [0.5, -0.94], [-0.5, 0.94], [0.5, 0.94]]) add(g, box(0.08, 0.15, 0.08), frame, x, 0.075, z, 0, 0, 0, false);
    add(g, box(W - 0.08, 0.18, L - 0.1), mats.fabric('#ece6dc'), 0, 0.45, 0.02);
    const bc = mats.fabric(pk(r, FABRIC));
    add(g, box(W - 0.02, 0.07, 1.25), bc, 0, 0.565, 0.33, 0, 0, 0, false);
    for (const s of [-1, 1]) add(g, box(0.03, 0.28, 1.25), bc, s * (W / 2), 0.44, 0.33, 0, 0, 0, false);
    add(g, box(W - 0.02, 0.1, 0.16), mats.fabric('#f4f0e8'), 0, 0.58, -0.3, 0, 0, 0, false);
    const p = add(g, sph(0.2, 12, 8), mats.fabric('#f6f2ea'), 0, 0.6, -0.72, 0, 0, 0, false); p.scale.set(1.5, 0.4, 0.85);
    add(g, box(W, 0.95, 0.07), frame, 0, 0.5, -L / 2 + 0.035);
    add(g, geo('hbMoon', () => new THREE.CircleGeometry(0.15, 20)), mats.paint(pk(r, ['#f2d98a', '#b8c8f0', '#f0b0c0'])), -0.22, 0.78, -L / 2 + 0.072, 0, 0, 0, false);
    add(g, box(W, 0.55, 0.06), frame, 0, 0.3, L / 2 - 0.03);
    if (r() < 0.6) toyHead(g, (r() - 0.5) * 0.5, 0.6, -0.4 + r() * 0.5, r, 0.8);
    return [W, L];
  },
  nightstand(g, o, r) {
    add(g, box(0.48, 0.55, 0.42), mats.wood(), 0, 0.275, 0);
    add(g, box(0.42, 0.2, 0.02), mats.darkWood(), 0, 0.38, 0.215, 0, 0, 0, false);
    add(g, sph(0.022, 8, 6), mats.chrome(), 0, 0.38, 0.235, 0, 0, 0, false);
    add(g, cyl(0.07, 0.09, 0.03, 12), mats.paint('#d8d0c0'), 0.08, 0.565, -0.05, 0, 0, 0, false);
    add(g, cyl(0.012, 0.012, 0.22, 6), mats.chrome(), 0.08, 0.68, -0.05, 0, 0, 0, false);
    add(g, cyl(0.07, 0.13, 0.15, 12), glow('#f0d8a8', 0.3), 0.08, 0.83, -0.05, 0, 0, 0, false);
    add(g, box(0.16, 0.03, 0.22), mats.paint(pk(r, ['#7a2a2a', '#2a4a7a', '#3a6a3a'])), -0.1, 0.565, 0.05, 0, 0.3, 0, false);
    return [0.5, 0.45];
  },
  dresser(g, o, r) {
    const front = pk(r, [mats.paint('#e8dcc8'), mats.paint('#cfd8e8'), mats.darkWood()]);
    add(g, box(1.2, 0.9, 0.5), mats.wood(), 0, 0.5, 0);
    add(g, box(1.16, 0.06, 0.46), mats.darkWood(), 0, 0.03, 0, 0, 0, 0, false);
    for (let row = 0; row < 3; row++) for (let col = 0; col < 2; col++) {
      const open = r() < 0.12;
      add(g, box(0.56, 0.25, 0.02), front, -0.29 + col * 0.58, 0.22 + row * 0.28, open ? 0.32 : 0.255, 0, 0, 0, false);
      add(g, sph(0.022, 8, 6), mats.chrome(), -0.29 + col * 0.58, 0.22 + row * 0.28, open ? 0.34 : 0.275, 0, 0, 0, false);
    }
    toyHead(g, -0.35, 0.95, 0, r, 0.9);
    add(g, box(0.18, 0.22, 0.02), mats.darkWood(), 0.3, 1.06, -0.1, -0.15, 0, 0, false);
    add(g, box(0.2, 0.1, 0.14), mats.paint('#d890b0'), 0.02, 1.0, 0.05, 0, 0.3, 0, false);
    return [1.2, 0.5];
  },
  toyChest(g, o, r) {
    const c = mats.paint(pk(r, ['#3a6ab0', '#c03a3a', '#3a9a5a', '#d8a030']));
    add(g, box(0.9, 0.45, 0.5), c, 0, 0.25, 0);
    for (const y of [0.04, 0.47]) add(g, box(0.92, 0.05, 0.52), mats.paint('#f0e8d0'), 0, y, 0, 0, 0, 0, false);
    const lid = new THREE.Group(); lid.position.set(0, 0.5, -0.25); lid.rotation.x = -0.7 - r() * 0.5; g.add(lid);
    add(lid, box(0.92, 0.05, 0.52), c, 0, 0.025, 0.26);
    for (let i = 0; i < 4; i++) add(g, sph(0.08 + r() * 0.04, 10, 8), rubber(pk(r, TOY)), (r() - 0.5) * 0.6, 0.48, (r() - 0.5) * 0.25, 0, 0, 0, false);
    toyHead(g, 0.18, 0.44, 0, r, 0.9);
    add(g, starGeo(), mats.paint('#f8e8a0'), 0, 0.26, 0.252, 0, 0, 0, false);
    return [0.92, 0.52];
  },
  rug(g, o, r) {
    const v = o.v || pk(r, ['moon', 'stripe', 'oriental']);
    const round = v === 'round';
    const m = mat('rugM' + v, () => new THREE.MeshStandardMaterial({ map: rugTex(v), roughness: 0.98, polygonOffset: true, polygonOffsetFactor: -1 }));
    const gm = round ? geo('rugR', () => new THREE.CircleGeometry(0.5, 32)) : geo('rugQ', () => new THREE.PlaneGeometry(1, 1));
    const q = add(g, gm, m, 0, 0.012, 0, -Math.PI / 2, 0, 0, false);
    q.scale.set(o.w || 2.2, o.d || (round ? o.w || 2.2 : 1.6), 1);
    return null;
  },
  beanBag(g, o, r) {
    const m = mats.fabric(pk(r, ['#c04a3a', '#3a7ac0', '#6a3a9a', '#3a9a6a', '#d89a2a']));
    const b = add(g, sph(0.45, 14, 10), m, 0, 0.27, 0); b.scale.set(1, 0.62, 1);
    const t = add(g, sph(0.3, 12, 8), m, 0, 0.5, -0.12, 0, 0, 0, false); t.scale.set(1.1, 0.55, 0.9);
    return [0.85, 0.85];
  },
  sleepingBag(g, o, r) {
    const m = mats.fabric(pk(r, FABRIC));
    add(g, box(0.75, 0.1, 1.75), m, 0, 0.05, 0.1, 0, 0, 0, false);
    add(g, box(0.7, 0.03, 0.55), mats.fabric('#e8dcc0'), 0.02, 0.11, -0.45, 0, 0.06, 0, false);
    const p = add(g, sph(0.2, 10, 6), mats.fabric('#f6f2ea'), 0, 0.12, -0.85, 0, 0, 0, false); p.scale.set(1.3, 0.35, 0.8);
    add(g, box(0.015, 0.012, 1.6), mats.chrome(), 0.37, 0.07, 0.1, 0, 0, 0, false);
    if (r() < 0.5) toyHead(g, 0.18, 0.1, -0.55, r, 0.7);
    return null;
  },
  playTent(g, o, r) {
    const v = r() < 0.5 ? 0 : 1;
    const m = mat('tentM' + v, () => new THREE.MeshStandardMaterial({ map: v ? stripeTex('tent1', '#f0e0b0', '#e86040') : stripeTex('tent0', '#e8e0f0', '#8a6ac0'), roughness: 0.9, side: THREE.DoubleSide }));
    add(g, geo('tentC', () => new THREE.ConeGeometry(0.75, 1.6, 6, 1, true)), m, 0, 0.8, 0, 0, Math.PI / 6, 0);
    for (let i = 0; i < 3; i++) { const a = i * 2.09; add(g, cyl(0.015, 0.015, 0.45, 5), mats.wood(), Math.sin(a) * 0.06, 1.72, Math.cos(a) * 0.06, Math.cos(a) * 0.35, 0, -Math.sin(a) * 0.35, false); }
    add(g, geo('tentDoor', () => { const s = new THREE.Shape(); s.moveTo(-0.3, 0); s.lineTo(0.3, 0); s.lineTo(0, 1.1); return new THREE.ShapeGeometry(s); }), mats.paint('#120e16'), 0, 0.0, 0.665, -0.386, 0, 0, false);
    if (r() < 0.6) toyHead(g, 0.05, 0.0, 0.45, r, 0.8);
    return [1.4, 1.4];
  },
  nightLight(g) {
    g.userData.wallOnly = true;
    add(g, box(0.1, 0.14, 0.03), mats.paint('#eeeeee'), 0, 0.35, 0, 0, 0, 0, false);
    add(g, geo('nlMoon', () => new THREE.CircleGeometry(0.09, 16, 0, Math.PI)), glow('#9fb8ff', 1.6), 0, 0.37, 0.02, 0, 0, -Math.PI / 2, false);
    add(g, geo('nlPool', () => new THREE.CircleGeometry(0.3, 16)), mat('nlPoolM', () => new THREE.MeshBasicMaterial({ color: '#4a5aa0', transparent: true, opacity: 0.12, depthWrite: false, blending: THREE.AdditiveBlending })), 0, 0.35, 0.005, 0, 0, 0, false);
    return [0.15, 0.04];
  },
  paperLanterns(g, o, r) {
    const H = o.h || 3.4;
    for (const x of [-0.8, 0, 0.8]) {
      if (x && r() < 0.25) continue;
      const drop = 0.4 + r() * 0.5;
      add(g, cyl(0.004, 0.004, drop, 3), mats.black(), x, H - drop / 2, 0, 0, 0, 0, false);
      const l = add(g, sph(0.2, 12, 8), glow(pk(r, ['#f0d8a0', '#f0b0c0', '#b0c8f0', '#f8f0e0']), 0.18), x, H - drop - 0.17, 0, 0, 0, 0, false); l.scale.y = 0.85;
    }
    return null;
  },
  starGarland(g, o, r) {
    const H = o.h || 3.4, pts = sagPts(2.4, H - 0.25, 0.45);
    add(g, geo('garl' + H, () => tubeGeo(pts, 0.006)), mats.paint('#d8d0c0'), 0, 0, 0, 0, 0, 0, false);
    for (let i = 1; i < pts.length - 1; i++) add(g, starGeo(), glow('#f0d060', 0.3), pts[i][0], pts[i][1] - 0.12, 0, 0, 0, r() * 0.6, false);
    return null;
  },
  bunting(g, o, r) {
    const H = o.h || 3.4, pts = sagPts(2.45, H - 0.2, 0.4, 12);
    add(g, geo('bunt' + H, () => tubeGeo(pts, 0.006)), mats.paint('#e8e0d0'), 0, 0, 0, 0, 0, 0, false);
    const cols = o.cols || ['#d03a3a', '#f0c030', '#3a80d0', '#40a050', '#e070b0'];
    for (let i = 1; i < pts.length - 1; i++) add(g, triGeo(), flagMat(cols[i % cols.length]), pts[i][0], pts[i][1], 0, (r() - 0.5) * 0.3, 0, 0, false);
    return null;
  },
  kidTable(g, o, r) {
    add(g, cyl(0.45, 0.45, 0.04, 20), mats.paint('#f0e0c0'), 0, 0.52, 0);
    add(g, cyl(0.05, 0.05, 0.5, 8), mats.paint('#e0c890'), 0, 0.26, 0);
    add(g, cyl(0.25, 0.25, 0.03, 16), mats.paint('#e0c890'), 0, 0.015, 0, 0, 0, 0, false);
    for (let i = 0; i < 3; i++) {
      const a = i * 2.09 + 0.4, ch = new THREE.Group(), cm = mats.paint(pk(r, TOY));
      ch.position.set(Math.sin(a) * 0.72, 0, Math.cos(a) * 0.72); ch.rotation.y = Math.atan2(-Math.sin(a), -Math.cos(a)); g.add(ch);
      add(ch, box(0.32, 0.04, 0.32), cm, 0, 0.3, 0);
      add(ch, box(0.32, 0.3, 0.04), cm, 0, 0.47, -0.15);
      for (const [x, z] of [[-0.13, -0.13], [0.13, -0.13], [-0.13, 0.13], [0.13, 0.13]]) add(ch, cyl(0.015, 0.015, 0.29, 5), cm, x, 0.145, z, 0, 0, 0, false);
      if (r() < 0.5) toyHead(ch, 0, 0.32, 0, r, 1.1);
    }
    for (let i = 0; i < 3; i++) { const a = i * 2.09 + 0.4; add(g, cyl(0.04, 0.035, 0.05, 10), mats.paint('#f4f0ea'), Math.sin(a) * 0.28, 0.565, Math.cos(a) * 0.28, 0, 0, 0, false); }
    const pot = add(g, sph(0.08, 12, 8), glossy('#e8a0b8'), 0, 0.61, 0, 0, 0, 0, false); pot.scale.y = 0.8;
    return [1.9, 1.9];
  },
  easel(g, o, r) {
    for (const s of [-1, 1]) add(g, cyl(0.015, 0.015, 1.5, 5), mats.wood(), s * 0.26, 0.73, 0.08, -0.1, 0, s * -0.08, false);
    add(g, cyl(0.015, 0.015, 1.45, 5), mats.wood(), 0, 0.7, -0.2, 0.3, 0, 0, false);
    add(g, box(0.62, 0.8, 0.02), mats.paint('#f4f0e8'), 0, 1.05, 0.06, -0.12);
    add(g, geo('easelP', () => new THREE.PlaneGeometry(0.56, 0.72)), pMat('drwM' + (o.i ?? 0), () => drawingTex(o.i ?? Math.floor(r() * 6))), 0, 1.05, 0.073, -0.12, 0, 0, false);
    add(g, box(0.62, 0.03, 0.08), mats.wood(), 0, 0.62, 0.12, 0, 0, 0, false);
    for (let i = 0; i < 3; i++) add(g, cyl(0.008, 0.008, 0.09, 5), mats.paint(pk(r, TOY)), -0.15 + i * 0.1, 0.645, 0.12, 0, 0, Math.PI / 2, false);
    return [0.7, 0.6];
  },
  kidsDrawings(g, o, r) {
    g.userData.wallOnly = true;
    for (let i = 0; i < 3; i++) {
      if (i === 1 && r() < 0.3) continue;
      const k = Math.floor(r() * 6), x = -0.45 + i * 0.45 + (r() - 0.5) * 0.1, y = 1.25 + (r() - 0.5) * 0.3;
      add(g, geo('kd', () => new THREE.PlaneGeometry(0.32, 0.4)), pMat('drwM' + k, () => drawingTex(k)), x, y, 0.01, 0, 0, (r() - 0.5) * 0.25, false);
      add(g, box(0.08, 0.025, 0.004), mats.paint('#e8e0b0'), x, y + 0.19, 0.013, 0, 0, (r() - 0.5) * 0.4, false);
    }
    return [1.4, 0.04];
  },
  framedPicture(g, o, r) {
    g.userData.wallOnly = true;
    const k = o.i ?? Math.floor(r() * 6), w = 0.9, h = 0.68, f = new THREE.Group();
    f.position.y = o.y || 1.7; f.rotation.z = (r() - 0.5) * 0.06; g.add(f);
    const fm = pk(r, [mats.darkWood(), mats.shiny('#9a7a30'), mats.black()]);
    for (const [bw, bh, x, y] of [[w + 0.1, 0.06, 0, h / 2 + 0.02], [w + 0.1, 0.06, 0, -h / 2 - 0.02], [0.06, h + 0.1, -w / 2 - 0.02, 0], [0.06, h + 0.1, w / 2 + 0.02, 0]]) add(f, box(bw, bh, 0.04), fm, x, y, 0, 0, 0, 0, false);
    add(f, geo('picP', () => new THREE.PlaneGeometry(w, h)), pMat('paintM' + k, () => paintingTex(k)), 0, 0, 0.005, 0, 0, 0, false);
    return [w + 0.1, 0.05];
  },
  shelfWall(g, o, r) {
    g.userData.wallOnly = true;
    add(g, box(1.0, 0.04, 0.24), mats.wood(), 0, 1.5, 0, 0, 0, 0, false);
    for (const s of [-1, 1]) add(g, box(0.03, 0.15, 0.2), mats.darkWood(), s * 0.4, 1.42, -0.01, 0, 0, 0, false);
    toyHead(g, -0.3, 1.52, 0, r, 0.8);
    for (let i = 0; i < 5; i++) add(g, box(0.04, 0.2 + r() * 0.06, 0.16), mats.paint(pk(r, ['#6b1f1f', '#1f3b6b', '#2f5a2a', '#6b5a1f'])), 0.05 + i * 0.05, 1.62, 0, 0, 0, i === 4 ? 0.3 : 0, false);
    add(g, cyl(0.05, 0.05, 0.12, 10), glass(), 0.35, 1.58, 0, 0, 0, 0, false);
    return [1.0, 0.24];
  },
  cubbies(g, o, r) {
    const W = 1.6, Hh = 1.2, D = 0.42, fm = mats.paint('#e8e2d4');
    add(g, box(W, Hh, 0.02), fm, 0, Hh / 2, -D / 2 + 0.01);
    for (let i = 0; i <= 4; i++) add(g, box(0.03, Hh, D), fm, -W / 2 + i * 0.4, Hh / 2, 0);
    for (let j = 0; j <= 3; j++) add(g, box(W, 0.03, D), fm, 0, 0.015 + j * 0.39, 0, 0, 0, 0, false);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) {
      const t = r(), x = -W / 2 + 0.2 + i * 0.4, y = 0.03 + j * 0.39;
      if (t < 0.35) add(g, box(0.34, 0.28, 0.36), mats.paint(pk(r, TOY)), x, y + 0.14, 0.01, 0, 0, 0, false);
      else if (t < 0.6) { const b = add(g, sph(0.15, 10, 8), mats.fabric(pk(r, FABRIC)), x, y + 0.15, 0.02, 0, 0, 0, false); b.scale.set(1, 1.1, 0.7); }
      else if (t < 0.75) toyHead(g, x, y, 0.02, r, 0.9);
    }
    return [W, D];
  },
  // ---------------- lobby / offices ----------------
  receptionDesk(g, o, r) {
    const W = 2.3, oz = 0.3, c = mats.paint(o.color || '#5a1e2e');
    add(g, box(W, 1.05, 0.08), c, 0, 0.525, 0.41 + oz);
    add(g, box(W * 0.7, 0.2, 0.01), mat('rcpSign' + (o.sign || ''), () => emissiveTex(labelTexture(o.sign || 'WELCOME TO MERRYMOON', { bg: '#2a0a14', fg: '#ffd27a', font: 'bold 46px Georgia', w: 1024, h: 128 }), 0.25)), 0, 0.72, 0.455 + oz, 0, 0, 0, false);
    add(g, box(W + 0.1, 0.05, 0.36), mats.darkWood(), 0, 1.08, 0.33 + oz);
    for (const s of [-1, 1]) add(g, box(0.08, 1.05, 0.9), c, s * (W / 2 - 0.04), 0.525, oz);
    add(g, box(W - 0.1, 0.04, 0.55), mats.wood(), 0, 0.74, -0.1 + oz);
    add(g, box(0.45, 0.32, 0.04), mats.black(), -0.5, 0.98, -0.05 + oz);
    add(g, box(0.4, 0.27, 0.005), glow('#1a2a3a', 0.4), -0.5, 0.98, -0.027 + oz, 0, 0, 0, false);
    add(g, cyl(0.02, 0.02, 0.1, 6), mats.black(), -0.5, 0.79, -0.08 + oz, 0, 0, 0, false);
    add(g, box(0.4, 0.02, 0.14), mats.paint('#cfcac0'), -0.5, 0.77, 0.12 + oz, 0, 0, 0, false);
    const bell = add(g, sph(0.05, 12, 6), mats.chrome(), 0.6, 1.11, 0.32 + oz, 0, 0, 0, false); bell.scale.y = 0.6;
    add(g, box(0.25, 0.02, 0.32), mats.paint('#e8e0c8'), 0.2, 1.115, 0.3 + oz, 0, 0.2, 0, false);
    add(g, box(0.2, 0.08, 0.15), mats.black(), 0.75, 0.8, -0.15 + oz, 0, 0, 0, false);
    // office chair behind
    const ch = new THREE.Group(); ch.position.set(r() - 0.5, 0, -0.75 + oz); ch.rotation.y = (r() - 0.5) * 1.5; g.add(ch);
    add(ch, box(0.5, 0.08, 0.5), mats.black(), 0, 0.5, 0);
    add(ch, box(0.48, 0.55, 0.06), mats.black(), 0, 0.85, -0.23);
    add(ch, cyl(0.03, 0.03, 0.4, 6), mats.chrome(), 0, 0.27, 0, 0, 0, 0, false);
    for (const a of [0, Math.PI / 2]) add(ch, box(0.55, 0.03, 0.05), mats.black(), 0, 0.05, 0, 0, a, 0, false);
    return [W, 1.5];
  },
  sofa,
  armchair(g, o, r) { return sofa(g, { ...o, w: 0.95 }, r); },
  coffeeTable(g, o, r) {
    const w = o.small ? 0.6 : 1.1, d = o.small ? 0.5 : 0.6;
    add(g, box(w, 0.05, d), mats.darkWood(), 0, 0.42, 0);
    for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(g, box(0.05, 0.4, 0.05), mats.darkWood(), x * (w / 2 - 0.05), 0.2, z * (d / 2 - 0.05), 0, 0, 0, false);
    add(g, box(w - 0.1, 0.03, d - 0.1), mats.darkWood(), 0, 0.12, 0, 0, 0, 0, false);
    for (let i = 0; i < 3; i++) add(g, box(0.22, 0.01, 0.3), mats.paint(pk(r, ['#c03a3a', '#e8d8b0', '#3a6ab0', '#f2c230'])), (r() - 0.5) * (w - 0.3), 0.45 + i * 0.01, (r() - 0.5) * 0.2, 0, r() * 2, 0, false);
    if (r() < 0.6) add(g, cyl(0.04, 0.035, 0.09, 10), mats.paint('#f0ece0'), w / 2 - 0.15, 0.49, 0.1, 0, 0, 0, false);
    return [w, d];
  },
  planter(g, o, r) {
    const big = o.big ?? r() < 0.5, s = big ? 1.2 : 1;
    add(g, cyl(0.28 * s, 0.22 * s, 0.55 * s, 14), mats.paint(pk(r, ['#8a5a3a', '#e8e2d4', '#3a3a3a'])), 0, 0.275 * s, 0);
    add(g, cyl(0.3 * s, 0.3 * s, 0.05, 14), mats.paint('#5a4030'), 0, 0.55 * s, 0, 0, 0, 0, false);
    add(g, cyl(0.26 * s, 0.26 * s, 0.02, 14), mats.paint('#2a1e14'), 0, 0.56 * s, 0, 0, 0, 0, false);
    add(g, cyl(0.025, 0.04, 1.0 * s, 6), mats.wood(), 0, 1.0 * s, 0, 0, 0, 0, false);
    for (let i = 0; i < 7; i++) {
      const a = i * 0.9 + r(), rr = 0.15 + r() * 0.2;
      const l = add(g, sph(0.22, 8, 6), mats.paint(r() < 0.35 ? '#6a5a2a' : '#2e4a24'), Math.cos(a) * rr, (1.25 + r() * 0.55) * s, Math.sin(a) * rr, r(), r(), r());
      l.scale.set(1, 0.55, 1);
    }
    for (let i = 0; i < 2; i++) { const l = add(g, geo('leafF', () => new THREE.CircleGeometry(0.07, 6)), mats.paint('#6a5a2a'), (r() - 0.5) * 0.9, 0.008, 0.35 + r() * 0.2, -Math.PI / 2, 0, r() * 3, false); l.scale.y = 0.5; }
    return [0.62 * s, 0.62 * s];
  },
  stanchions(g, o, r) {
    for (const x of [-0.8, 0.8]) {
      add(g, cyl(0.16, 0.18, 0.04, 14), mats.chrome(), x, 0.02, 0, 0, 0, 0, false);
      add(g, cyl(0.025, 0.025, 0.95, 8), mats.chrome(), x, 0.5, 0);
      add(g, sph(0.04, 8, 6), mats.chrome(), x, 0.99, 0, 0, 0, 0, false);
    }
    if (r() < 0.75) add(g, geo('rope', () => tubeGeo(sagPts(1.6, 0.93, 0.2), 0.022)), mats.fabric('#7a0a14'), 0, 0, 0, 0, 0, 0, false);
    else add(g, geo('ropeDown', () => tubeGeo([[-0.8, 0.93, 0], [-0.65, 0.4, 0.05], [-0.5, 0.03, 0.12], [-0.25, 0.02, 0.2]], 0.022)), mats.fabric('#7a0a14'), 0, 0, 0, 0, 0, 0, false);
    return [1.8, 0.36];
  },
  ticketKiosk(g, o, r) {
    add(g, box(0.55, 1.0, 0.45), mats.shiny('#2a2a40'), 0, 0.5, 0);
    add(g, box(0.7, 0.55, 0.25), mats.shiny('#2a2a40'), 0, 1.28, 0.03, -0.25);
    add(g, geo('kioskScr', () => new THREE.PlaneGeometry(0.56, 0.42)), mat('kioskM', () => emissiveTex(kioskTex(), 0.6)), 0, 1.3, 0.167, -0.25, 0, 0, false);
    add(g, box(0.12, 0.02, 0.02), mats.black(), 0.15, 0.9, 0.23, 0, 0, 0, false);
    add(g, box(0.72, 0.16, 0.04), labelMat('TICKETS', { bg: '#c01a2a', fg: '#fff', font: 'bold 64px Impact' }), 0, 1.68, -0.04, 0, 0, 0, false);
    return [0.72, 0.55];
  },
  bannerStand(g, o, r) {
    const [k, cap] = o.poster || pk(r, [['sunny', 'Smile with Sunny!'], ['lulla', 'Sleep tight with Lulla'], ['chompsy', 'Chomp Chomp Hooray!'], ['dot', 'Dot & Dash Dance!'], ['hoots', 'Learn with Hootsworth']]);
    add(g, box(0.82, 0.08, 0.3), mats.metal(), 0, 0.04, 0);
    add(g, cyl(0.012, 0.012, 2.0, 6), mats.chrome(), 0, 1.05, -0.04, 0, 0, 0, false);
    add(g, geo('banP', () => new THREE.PlaneGeometry(0.8, 1.2)), mat('banM' + k + cap, () => new THREE.MeshStandardMaterial({ map: posterTexture(k, cap), roughness: 0.7, side: THREE.DoubleSide })), 0, 1.45, 0, 0, 0, 0, false);
    add(g, geo('banL', () => new THREE.PlaneGeometry(0.8, 0.75)), labelMat('MERRYMOON\nTOYWORKS', { bg: '#1a1030', fg: '#f2c230', w: 256, h: 256, font: 'bold 40px Georgia' }), 0, 0.47, 0, 0, 0, 0, false);
    add(g, box(0.82, 0.03, 0.03), mats.chrome(), 0, 2.06, 0, 0, 0, 0, false);
    return [0.85, 0.3];
  },
  photoCutout(g, o, r) {
    add(g, geo('cutP', () => new THREE.PlaneGeometry(1.5, 1.8)), pMat('cutM', cutoutTex), 0, 1.0, 0.02, 0, 0, 0, false);
    add(g, box(1.5, 1.8, 0.03), mats.wood(), 0, 1.0, 0);
    for (const s of [-1, 1]) add(g, box(0.05, 1.3, 0.05), mats.wood(), s * 0.5, 0.6, -0.25, -0.4, 0, 0, false);
    return [1.55, 0.6];
  },
  coatRack(g, o, r) {
    add(g, cyl(0.24, 0.27, 0.04, 12), mats.darkWood(), 0, 0.02, 0, 0, 0, 0, false);
    add(g, cyl(0.025, 0.03, 1.75, 8), mats.darkWood(), 0, 0.9, 0);
    add(g, sph(0.045, 8, 6), mats.darkWood(), 0, 1.79, 0, 0, 0, 0, false);
    for (let i = 0; i < 4; i++) { const a = i * 1.57; add(g, cyl(0.012, 0.012, 0.2, 5), mats.darkWood(), Math.sin(a) * 0.08, 1.66, Math.cos(a) * 0.08, Math.cos(a) * 0.9, 0, -Math.sin(a) * 0.9, false); }
    if (r() < 0.7) add(g, box(0.38, 0.75, 0.12), mats.fabric(pk(r, ['#3a3a4a', '#6a4a2a', '#2a4a3a'])), 0.08, 1.25, 0.12, 0.1, 0.3, 0.05, false);
    if (r() < 0.5) { add(g, cyl(0.11, 0.12, 0.1, 12), mats.fabric('#2a2a2a'), -0.05, 1.86, 0, 0, 0, 0.2, false); add(g, cyl(0.2, 0.2, 0.01, 14), mats.fabric('#2a2a2a'), -0.05, 1.82, 0, 0, 0, 0.2, false); }
    return [0.55, 0.55];
  },
  copier(g, o, r) {
    add(g, box(0.85, 0.9, 0.65), mats.paint('#d8d4c8'), 0, 0.45, 0);
    add(g, box(0.85, 0.1, 0.6), mats.paint('#bcb8ac'), 0, 0.95, -0.02);
    add(g, box(0.3, 0.04, 0.15), mats.black(), 0.22, 1.0, 0.24, -0.3, 0, 0, false);
    add(g, box(0.03, 0.015, 0.01), glow('#30ff60', 1.2), 0.32, 1.01, 0.3, 0, 0, 0, false);
    add(g, box(0.3, 0.02, 0.24), mats.paint('#bcb8ac'), 0.55, 0.75, 0, 0, 0, -0.1, false);
    for (let i = 0; i < 3; i++) add(g, box(0.21, 0.005, 0.29), mats.paint('#f4f0e8'), 0.53 + (r() - 0.5) * 0.04, 0.77 + i * 0.006, 0, 0, (r() - 0.5) * 0.3, -0.1, false);
    for (let i = 0; i < 2; i++) add(g, box(0.75, 0.02, 0.01), mats.paint('#9a968a'), 0, 0.3 + i * 0.25, 0.33, 0, 0, 0, false);
    return [1.0, 0.7];
  },
  directory(g, o, r) {
    g.userData.wallOnly = true;
    add(g, box(1.3, 0.95, 0.04), mats.darkWood(), 0, 1.65, 0);
    add(g, geo('dirP', () => new THREE.PlaneGeometry(1.2, 0.85)), labelMat(o.text || 'DIRECTORY\nLOBBY ............ G\nTOY SHOWROOM ..... 1\nDREAM WING ....... 2\nACADEMY .......... 3\nFACTORY ......... B1', { bg: '#14100c', fg: '#e8d8a8', w: 512, h: 384, font: 'bold 30px monospace' }), 0, 1.65, 0.021, 0, 0, 0, false);
    return [1.3, 0.05];
  },
  safetySign(g, o, r) {
    g.userData.wallOnly = true;
    const t = pk(r, ['SAFETY FIRST!\n0 DAYS\nWITHOUT AN INCIDENT', 'HARD HAT\nAREA', 'KEEP HANDS CLEAR\nOF STUFFING PRESS', 'SMILE!\nQUALITY IS\nEVERYONE\'S JOB']);
    add(g, geo('safeP', () => new THREE.PlaneGeometry(0.9, 0.7)), labelMat(t, { bg: '#e8c020', fg: '#1a1a1a', w: 384, h: 300, font: 'bold 34px Arial' }), 0, 1.8, 0.01, 0, 0, (r() - 0.5) * 0.05, false);
    return [0.9, 0.03];
  },
  // ---------------- factory / boiler ----------------
  pallet,
  workbench(g, o, r) {
    add(g, box(1.8, 0.06, 0.75), mats.wood(), 0, 0.9, 0);
    for (const [x, z] of [[-0.85, -0.32], [0.85, -0.32], [-0.85, 0.32], [0.85, 0.32]]) add(g, box(0.07, 0.87, 0.07), mats.metal(), x, 0.435, z, 0, 0, 0, false);
    add(g, box(1.7, 0.03, 0.65), mats.metal(), 0, 0.2, 0, 0, 0, 0, false);
    add(g, box(1.8, 0.9, 0.03), mats.paint('#a08a60'), 0, 1.4, -0.36);
    for (let i = 0; i < 5; i++) add(g, box(0.04 + r() * 0.05, 0.2 + r() * 0.15, 0.02), pk(r, [mats.chrome(), mats.black(), mats.shiny('#b01818')]), -0.7 + i * 0.32, 1.45, -0.33, 0, 0, (r() - 0.5) * 0.4, false);
    add(g, box(0.18, 0.12, 0.15), mats.greenMetal(), 0.72, 0.99, 0.2);
    toyHead(g, -0.4, 0.93, 0.1, r, 0.8);
    for (let i = 0; i < 3; i++) add(g, sph(0.03, 8, 6), glossy('#111'), -0.05 + i * 0.08, 0.95, 0.15 + (r() - 0.5) * 0.1, 0, 0, 0, false);
    const b = add(g, sph(0.15, 10, 8), plush(pk(r, ['#f2b822', '#b8a6ff', '#3fa34d'])), 0.2, 1.0, -0.05, 0, 0, 0, false); b.scale.set(1.2, 0.8, 0.9);
    return [1.8, 0.8];
  },
  toolCart(g, o, r) {
    add(g, box(0.7, 0.8, 0.45), mats.shiny('#a01818'), 0, 0.5, 0);
    for (let i = 0; i < 4; i++) { add(g, box(0.66, 0.01, 0.005), mats.black(), 0, 0.25 + i * 0.17, 0.226, 0, 0, 0, false); add(g, box(0.2, 0.02, 0.02), mats.chrome(), 0, 0.32 + i * 0.17, 0.235, 0, 0, 0, false); }
    for (const [x, z] of [[-0.3, -0.18], [0.3, -0.18], [-0.3, 0.18], [0.3, 0.18]]) add(g, sph(0.05, 8, 6), mats.black(), x, 0.05, z, 0, 0, 0, false);
    add(g, box(0.25, 0.04, 0.1), mats.chrome(), -0.1, 0.92, 0, 0, r(), 0, false);
    return [0.75, 0.5];
  },
  cableSpool(g, o, r) {
    for (const y of [0.03, 0.85]) add(g, cyl(0.55, 0.55, 0.05, 18), mats.wood(), 0, y, 0);
    add(g, cyl(0.25, 0.25, 0.8, 12), mats.darkWood(), 0, 0.44, 0, 0, 0, 0, false);
    add(g, cyl(0.36, 0.36, 0.62, 16), mats.black(), 0, 0.44, 0);
    return [1.1, 1.1];
  },
  partsBins(g, o, r) {
    for (const [x, z] of [[-0.7, -0.2], [0.7, -0.2], [-0.7, 0.2], [0.7, 0.2]]) add(g, box(0.04, 1.8, 0.04), mats.metal(), x, 0.9, z);
    for (const y of [0.1, 0.6, 1.1, 1.6]) {
      add(g, box(1.42, 0.03, 0.44), mats.metal(), 0, y, 0, 0, 0, 0, false);
      for (let i = 0; i < 4; i++) {
        if (r() < 0.15) continue;
        const x = -0.52 + i * 0.35;
        add(g, box(0.3, 0.2, 0.38), mats.paint(pk(r, ['#2a5ab0', '#c03030', '#d0a020', '#3a8a3a'])), x, y + 0.115, 0, 0, 0, 0, false);
        if (r() < 0.3) toyHead(g, x, y + 0.12, 0.05, r, 0.7);
        else if (r() < 0.5) for (let k = 0; k < 3; k++) add(g, sph(0.035, 6, 5), glossy('#111'), x + (k - 1) * 0.07, y + 0.23, 0.04, 0, 0, 0, false);
      }
    }
    return [1.45, 0.48];
  },
  hazardCone(g, o, r) {
    const c = new THREE.Group(); g.add(c);
    if (r() < 0.3) { c.rotation.z = Math.PI / 2; c.position.y = 0.16; c.rotation.y = r() * 3; }
    add(c, geo('cone', () => new THREE.ConeGeometry(0.15, 0.45, 12)), mats.paint('#f06010'), 0, 0.255, 0, 0, 0, 0, false);
    add(c, cyl(0.098, 0.115, 0.07, 12), mats.paint('#f4f4f0'), 0, 0.24, 0, 0, 0, 0, false);
    add(c, box(0.34, 0.03, 0.34), mats.black(), 0, 0.015, 0, 0, 0, 0, false);
    return null;
  },
  // ---------------- academy ----------------
  globe(g, o, r) {
    add(g, cyl(0.16, 0.2, 0.05, 12), mats.darkWood(), 0, 0.025, 0, 0, 0, 0, false);
    add(g, cyl(0.03, 0.035, 0.7, 8), mats.darkWood(), 0, 0.4, 0, 0, 0, 0, false);
    add(g, sph(0.26, 20, 14), pMat('globeM', globeTex), 0, 1.02, 0, 0, r() * 6, 0.41);
    add(g, geo('globeArc', () => new THREE.TorusGeometry(0.29, 0.012, 6, 24, Math.PI)), mats.shiny('#a08030'), 0, 1.02, 0, 0, Math.PI / 2, 0.41 + Math.PI / 2, false);
    return [0.6, 0.6];
  },
  piano(g, o, r) {
    const oz = -0.4;
    add(g, box(1.5, 1.25, 0.55), mats.darkWood(), 0, 0.625, oz);
    add(g, box(1.45, 0.1, 0.25), mats.darkWood(), 0, 0.74, 0.38 + oz);
    add(g, geo('keysP', () => new THREE.PlaneGeometry(1.4, 0.2)), pMat('keysM', keysTex), 0, 0.795, 0.38 + oz, -Math.PI / 2, 0, 0, false);
    add(g, box(0.8, 0.3, 0.03), mats.darkWood(), 0, 1.0, 0.22 + oz, -0.2, 0, 0, false);
    add(g, geo('sheetP', () => new THREE.PlaneGeometry(0.4, 0.26)), mat('sheetM', () => new THREE.MeshStandardMaterial({ map: paperTexture(), roughness: 0.9 })), 0, 1.0, 0.24 + oz, -0.2, 0, 0, false);
    for (const s of [-1, 1]) add(g, box(0.07, 0.7, 0.07), mats.darkWood(), s * 0.68, 0.35, 0.45 + oz, 0, 0, 0, false);
    const met = add(g, geo('metro', () => new THREE.ConeGeometry(0.07, 0.22, 4)), mats.darkWood(), 0.5, 1.36, oz, 0, 0.785, 0, false);
    met.scale.z = 0.7;
    toyHead(g, -0.5, 1.25, oz, r, 0.8);
    add(g, box(0.8, 0.05, 0.35), mats.darkWood(), 0, 0.48, 0.55 + oz + 0.35);
    for (const [x, z] of [[-0.35, -0.13], [0.35, -0.13], [-0.35, 0.13], [0.35, 0.13]]) add(g, box(0.05, 0.46, 0.05), mats.darkWood(), x, 0.23, 0.9 + oz + z, 0, 0, 0, false);
    return [1.5, 1.35];
  },
  // ---------------- showroom ----------------
  giftRack(g, o, r) {
    add(g, cyl(0.3, 0.35, 0.05, 14), mats.metal(), 0, 0.025, 0, 0, 0, 0, false);
    add(g, cyl(0.025, 0.025, 1.6, 8), mats.chrome(), 0, 0.82, 0);
    for (const y of [0.6, 1.0, 1.4]) for (let i = 0; i < 5; i++) {
      if (r() < 0.25) continue;
      const a = i * 1.257 + y, x = Math.sin(a) * 0.25, z = Math.cos(a) * 0.25;
      if (r() < 0.4) toyHead(g, x, y - 0.12, z, r, 0.5);
      else add(g, box(0.14, 0.2, 0.05), mats.paint(pk(r, TOY)), x, y, z, 0, a, 0, false);
    }
    add(g, box(0.4, 0.14, 0.01), labelMat('GIFTS', { bg: '#a01418', fg: '#fff0d0', font: 'bold 70px Georgia' }), 0, 1.7, 0, 0, 0, 0, false);
    return [0.75, 0.75];
  },
  toyBoxStack(g, o, r) {
    const names = ['SUNNY\nPLUSH', 'LULLA\nNIGHT-LIGHT', 'CHOMPSY\nCHEW TOY', 'DOT & DASH\nDUO PACK', 'HOOTSWORTH\nFLASH CARDS'];
    let y = 0;
    for (let i = 0; i < 2 + Math.floor(r() * 3); i++) {
      const n = pk(r, names), s = 0.42 + r() * 0.08;
      add(g, box(s, s, s), labelMat(n, { bg: '#d8b878', fg: '#5a1a10', w: 256, h: 256, font: 'bold 32px Impact' }), (r() - 0.5) * 0.12, y + s / 2, (r() - 0.5) * 0.12, 0, (r() - 0.5) * 0.5);
      y += s;
    }
    return [0.6, 0.6];
  },
  plinth(g, o, r) {
    add(g, box(0.6, 0.9, 0.6), mats.paint('#e8e0d0'), 0, 0.45, 0);
    add(g, box(0.66, 0.04, 0.66), mats.shiny('#a08030'), 0, 0.92, 0, 0, 0, 0, false);
    toyHead(g, 0, 0.94, 0, r, 1.6);
    add(g, box(0.55, 0.55, 0.55), glass(), 0, 1.22, 0, 0, 0, 0, false);
    add(g, box(0.25, 0.08, 0.01), mats.shiny('#a08030'), 0, 0.7, 0.305, 0, 0, 0, false);
    return [0.66, 0.66];
  },
  // ---------------- park ----------------
  picnicTable(g, o, r) {
    for (let i = 0; i < 4; i++) add(g, box(1.8, 0.04, 0.17), mats.wood(), 0, 0.75, -0.27 + i * 0.18, 0, 0, 0, false);
    for (const z of [-0.6, 0.6]) add(g, box(1.8, 0.04, 0.24), mats.wood(), 0, 0.45, z, 0, 0, 0, false);
    for (const x of [-0.7, 0.7]) {
      for (const s of [-1, 1]) add(g, box(0.06, 0.95, 0.06), mats.darkWood(), x, 0.4, s * 0.3, s * 0.55, 0, 0, false);
      add(g, box(0.06, 0.06, 1.4), mats.darkWood(), x, 0.42, 0, 0, 0, 0, false);
    }
    add(g, cyl(0.1, 0.1, 0.01, 14), mats.paint('#f4f4f0'), -0.4, 0.775, 0.05, 0, 0, 0, false);
    add(g, cyl(0.06, 0.05, 0.14, 10), stripeMat(), 0.3, 0.84, -0.1, 0, 0, 0, false);
    return [1.8, 1.5];
  },
  gameStall(g, o, r) {
    const W = 2.2, D = 1.0, aw = stripeMat();
    add(g, box(W, 1.0, 0.3), aw, 0, 0.5, D / 2 - 0.15);
    add(g, box(W + 0.05, 0.05, 0.4), mats.wood(), 0, 1.02, D / 2 - 0.15);
    for (const [x, z] of [[-1.05, -0.45], [1.05, -0.45], [-1.05, 0.45], [1.05, 0.45]]) add(g, cyl(0.04, 0.04, 2.4, 6), mats.wood(), x, 1.2, z);
    add(g, box(W + 0.2, 0.04, 1.15), aw, 0, 2.45, 0, 0.12);
    add(g, geo('valP', () => new THREE.PlaneGeometry(W + 0.2, 0.3)), aw, 0, 2.28, 0.58, 0, 0, 0, false);
    const sign = pk(r, ['RING TOSS', 'BALLOON POP', 'LUCKY DUCKS', 'HIGH STRIKER']);
    add(g, box(1.4, 0.35, 0.04), mat('stallS' + sign, () => emissiveTex(labelTexture(sign, { bg: '#2a0a40', fg: '#ffd040', font: 'bold 64px Impact' }), 0.3)), 0, 2.72, 0.5, 0, 0, 0, false);
    add(g, box(W, 1.4, 0.04), mats.paint('#3a1a3a'), 0, 1.5, -D / 2 + 0.02);
    for (let i = 0; i < 8; i++) toyHead(g, -0.85 + (i % 4) * 0.57, 1.25 + Math.floor(i / 4) * 0.5, -0.4, r, 1.1);
    for (let i = 0; i < 3; i++) add(g, cyl(0.03, 0.04, 0.22, 8), mat('bottle', () => new THREE.MeshPhysicalMaterial({ color: '#2a6a3a', roughness: 0.1, transparent: true, opacity: 0.7 })), -0.4 + i * 0.3, 1.16, D / 2 - 0.15, 0, 0, 0, false);
    return [W, D];
  },
  popcornCart(g, o, r) {
    add(g, box(0.9, 0.6, 0.6), mats.shiny('#b01818'), 0, 0.65, 0);
    for (const s of [-1, 1]) {
      add(g, geo('wheelT', () => new THREE.TorusGeometry(0.27, 0.03, 6, 20)), mats.shiny('#f0c030'), s * 0.48, 0.3, 0, 0, Math.PI / 2, 0, false);
      add(g, cyl(0.04, 0.04, 0.04, 8), mats.chrome(), s * 0.48, 0.3, 0, 0, 0, Math.PI / 2, false);
    }
    add(g, box(0.8, 0.55, 0.5), glass(), 0, 1.23, 0, 0, 0, 0, false);
    for (let i = 0; i < 10; i++) add(g, sph(0.08 + r() * 0.03, 7, 5), mats.paint('#f8e8a8'), (r() - 0.5) * 0.6, 1.0 + r() * 0.15, (r() - 0.5) * 0.3, 0, 0, 0, false);
    for (const [x, z] of [[-0.38, -0.23], [0.38, -0.23], [-0.38, 0.23], [0.38, 0.23]]) add(g, box(0.03, 0.56, 0.03), mats.shiny('#b01818'), x, 1.23, z, 0, 0, 0, false);
    add(g, box(0.95, 0.06, 0.65), mats.shiny('#b01818'), 0, 1.53, 0);
    add(g, box(0.7, 0.2, 0.03), labelMat('POPCORN', { bg: '#f0c030', fg: '#b01818', font: 'bold 70px Impact' }), 0, 1.68, 0.1, 0, 0, 0, false);
    add(g, cyl(0.02, 0.02, 0.6, 6), mats.chrome(), 0, 0.9, -0.42, 0, 0, Math.PI / 2, false);
    return [1.1, 0.7];
  },
  balloons(g, o, r) {
    add(g, box(0.1, 0.08, 0.1), mats.shiny('#c0c0c8'), 0, 0.04, 0, 0, 0, 0, false);
    const n = 3 + Math.floor(r() * 3);
    for (let i = 0; i < n; i++) {
      const sad = r() < 0.35, h = sad ? 0.3 + r() * 0.4 : 1.5 + r() * 0.8, a = r() * 6, off = 0.1 + r() * 0.25;
      const tx = Math.cos(a) * off, tz = Math.sin(a) * off;
      add(g, tubeGeo([[0, 0.08, 0], [tx * 0.4, h * 0.5, tz * 0.4], [tx, h, tz]], 0.003), mats.paint('#e8e8e8'), 0, 0, 0, 0, 0, 0, false);
      const b = add(g, sph(sad ? 0.14 : 0.2, 10, 7), glossy(pk(r, TOY), 0.2), tx, h + (sad ? 0.05 : 0.2), tz, 0, 0, 0, false);
      b.scale.set(1, sad ? 0.6 : 1.2, 1);
    }
    return null;
  },
  plushHeap(g, o, r) {
    for (let i = 0; i < 7; i++) { const a = i * 0.9 + r(), rr = i ? 0.22 + r() * 0.2 : 0; toyHead(g, Math.cos(a) * rr, i ? 0 : 0.12, Math.sin(a) * rr, r, 1.2 + r() * 0.5); }
    for (let i = 0; i < 3; i++) add(g, sph(0.1, 8, 6), rubber(pk(r, TOY)), (r() - 0.5) * 0.7, 0.1, (r() - 0.5) * 0.7, 0, 0, 0, false);
    return [0.9, 0.9];
  },
  // ---------------- floor litter ----------------
  paperLitter(g, o, r) {
    const pm = mat('litterP', () => new THREE.MeshStandardMaterial({ map: paperTexture(), roughness: 0.9, polygonOffset: true, polygonOffsetFactor: -1 }));
    for (let i = 0; i < 2 + Math.floor(r() * 3); i++) add(g, geo('litP', () => new THREE.PlaneGeometry(0.22, 0.3)), pm, (r() - 0.5) * 0.9, 0.006 + i * 0.002, (r() - 0.5) * 0.9, -Math.PI / 2, 0, r() * 6, false);
    for (let i = 0; i < Math.floor(r() * 3); i++) add(g, sph(0.05, 5, 4), mats.paint('#e8e2d2'), (r() - 0.5) * 1.0, 0.04, (r() - 0.5) * 1.0, r(), r(), r(), false);
    return null;
  },
  toyLitter(g, o, r) {
    for (let i = 0; i < 2 + Math.floor(r() * 3); i++) {
      const x = (r() - 0.5) * 1.0, z = (r() - 0.5) * 1.0, t = r();
      if (t < 0.3) add(g, sph(0.09, 12, 8), rubber(pk(r, TOY)), x, 0.09, z, 0, 0, 0, false);
      else if (t < 0.6) add(g, box(0.12, 0.12, 0.12), mats.paint(pk(r, TOY)), x, 0.06, z, 0, r() * 2, 0, false);
      else if (t < 0.8) {
        const c = new THREE.Group(); c.position.set(x, 0, z); c.rotation.y = r() * 6; g.add(c);
        add(c, box(0.18, 0.06, 0.09), mats.shiny(pk(r, TOY)), 0, 0.05, 0, 0, 0, 0, false);
        add(c, box(0.09, 0.05, 0.08), mats.shiny('#cfe0f0'), -0.01, 0.1, 0, 0, 0, 0, false);
        for (const [wx, wz] of [[-0.06, -0.05], [0.06, -0.05], [-0.06, 0.05], [0.06, 0.05]]) add(c, cyl(0.025, 0.025, 0.02, 8), mats.black(), wx, 0.025, wz, Math.PI / 2, 0, 0, false);
      } else add(g, cyl(0.008, 0.008, 0.1, 5), mats.paint(pk(r, TOY)), x, 0.008, z, 0, r() * 6, Math.PI / 2, false);
    }
    return null;
  },
};
function stripeMat() { return mat('awningM', () => new THREE.MeshStandardMaterial({ map: stripeTex('awning', '#f4ece0', '#c0202a', 10, 256, 64), roughness: 0.8, side: THREE.DoubleSide })); }

registerProps(B);
export const FURNITURE = Object.keys(B);
