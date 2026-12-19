// Procedurally painted canvas textures (no external image files needed).
import * as THREE from 'three';
import { makeNoise, fbm, mulberry32 } from './util.js';

const cache = new Map();
let maxAniso = 4;
export function setAnisotropy(a) { maxAniso = a; }

function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}

function toTex(c, { repeat = true, srgb = true } = {}) {
  const t = new THREE.CanvasTexture(c);
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = maxAniso;
  t.needsUpdate = true;
  return t;
}

function cached(key, fn) {
  if (!cache.has(key)) cache.set(key, fn());
  return cache.get(key);
}

// ---- resolution scaling --------------------------------------------------------------
// Artwork is painted in a fixed "logical" size (e.g. 512x1024) on a canvas that is TEXQ times
// bigger, so the same drawing code produces 1K/2K/4K textures. Slow per-pixel effects (grime)
// are computed at logical size and upscaled smoothly; a crisp native-resolution grain is added
// on top so close-ups stay sharp.
let TEXQ = 1;
const TEXQ_BY_QUALITY = { low: 1, medium: 1, high: 2, ultra: 4 };
export function setTextureQuality(q) {
  const s = TEXQ_BY_QUALITY[q] || 1;
  if (s === TEXQ) return false;
  TEXQ = s;
  for (const t of cache.values()) if (t && t.dispose) t.dispose();
  cache.clear();
  return true;
}
export function textureScale() { return TEXQ; }

function hiCanvas(w, h, mul = 1) {
  const s = Math.max(0.5, Math.min(TEXQ * mul, 4096 / Math.max(w, h)));
  const c = canvas(Math.round(w * s), Math.round(h * s));
  const ctx = c.getContext('2d');
  ctx.scale(s, s);
  return { c, ctx, s };
}

const noiseTiles = new Map();
function noiseTile(seed) {
  if (noiseTiles.has(seed)) return noiseTiles.get(seed);
  const n = 256, c = canvas(n, n), x = c.getContext('2d');
  const img = x.createImageData(n, n), d = img.data, r = mulberry32(seed);
  for (let i = 0; i < d.length; i += 4) { const v = 128 + (r() - 0.5) * 255; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; }
  x.putImageData(img, 0, 0);
  noiseTiles.set(seed, c);
  return c;
}

const hex = (c) => new THREE.Color(c);

// Applies grime noise multiplicatively on top of whatever is drawn (computed at logical size).
function grime(ctx, w, h, seed, amount = 0.35, scale = 8, bottomDirt = 0) {
  const m = canvas(w, h), mc = m.getContext('2d');
  const img = mc.createImageData(w, h);
  const d = img.data;
  const n = makeNoise(seed, scale);
  const n2 = makeNoise(seed + 7, scale * 4);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const u = (x / w) * scale, v = (y / h) * scale;
      const g = fbm(n, u, v, 4);
      const speck = n2((x / w) * scale * 4, (y / h) * scale * 4);
      let f = 1 - amount * Math.max(0, g - 0.35) * 1.8 - (speck > 0.82 ? 0.12 : 0);
      if (bottomDirt) f -= bottomDirt * Math.pow(y / h, 6);
      f = Math.max(0, f) * 255;
      d[i] = f; d[i + 1] = f * 0.98; d[i + 2] = f * 0.95; d[i + 3] = 255;
    }
  }
  mc.putImageData(img, 0, 0);
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(m, 0, 0, w, h); ctx.restore();
}

// Wall: full-height strip (v=0 floor, v=1 ceiling). Wainscot + motif wallpaper.
export function wallTexture(opts) {
  const key = 'wall:' + JSON.stringify(opts);
  return cached(key, () => {
    const { base = '#c9b37a', alt = '#b59c5c', wains = '#5b3b2a', motif = 'stripes', seed = 1, trim = '#3a2418', panel = true } = opts;
    const w = 512, h = 1024;
    const { c, ctx } = hiCanvas(w, h);
    ctx.fillStyle = base; ctx.fillRect(0, 0, w, h);
    const rnd = mulberry32(seed);
    // wallpaper motif (top 70%)
    ctx.save();
    ctx.beginPath(); ctx.rect(0, 0, w, h * 0.68); ctx.clip();
    ctx.fillStyle = alt; ctx.strokeStyle = alt;
    if (motif === 'stripes') {
      for (let x = 0; x < w; x += 64) ctx.fillRect(x, 0, 26, h);
    } else if (motif === 'suns' || motif === 'stars' || motif === 'moons' || motif === 'dots' || motif === 'hearts') {
      for (let y = 40; y < h * 0.7; y += 128) {
        for (let x = 0; x < w + 64; x += 128) {
          const ox = ((y / 128) | 0) % 2 ? 64 : 0;
          drawMotif(ctx, motif, x + ox, y, 26, alt);
        }
      }
    } else if (motif === 'diamond') {
      ctx.lineWidth = 6;
      for (let i = -h; i < w + h; i += 64) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i + h, h); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i - h, h); ctx.stroke();
      }
    } else if (motif === 'tiles') {
      ctx.fillStyle = alt;
      for (let y = 0; y < h; y += 64) for (let x = 0; x < w; x += 64) {
        ctx.fillRect(x + 2, y + 2, 60, 60);
      }
      ctx.fillStyle = base;
    } else if (motif === 'bricks') {
      for (let y = 0; y < h; y += 48) {
        const off = ((y / 48) | 0) % 2 ? 64 : 0;
        for (let x = -128; x < w; x += 128) {
          ctx.fillStyle = rnd() > 0.5 ? alt : base;
          ctx.fillRect(x + off + 3, y + 3, 122, 42);
        }
      }
    } else if (motif === 'pipes') {
      for (let x = 20; x < w; x += 170) {
        const g = ctx.createLinearGradient(x, 0, x + 40, 0);
        g.addColorStop(0, '#222'); g.addColorStop(0.5, alt); g.addColorStop(1, '#111');
        ctx.fillStyle = g; ctx.fillRect(x, 0, 40, h);
      }
    }
    ctx.restore();
    // wainscot
    if (panel) {
      ctx.fillStyle = wains; ctx.fillRect(0, h * 0.68, w, h * 0.32);
      ctx.strokeStyle = 'rgba(0,0,0,0.45)'; ctx.lineWidth = 6;
      for (let x = 16; x < w; x += 128) ctx.strokeRect(x, h * 0.72, 96, h * 0.22);
      ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 2;
      for (let x = 16; x < w; x += 128) ctx.strokeRect(x + 4, h * 0.72 + 4, 96, h * 0.22);
      ctx.fillStyle = trim;
      ctx.fillRect(0, h * 0.665, w, 18);
      ctx.fillRect(0, h - 28, w, 28);
    }
    // ceiling crown
    ctx.fillStyle = trim; ctx.fillRect(0, 0, w, 10);
    // water stains & streaks
    for (let i = 0; i < 6; i++) {
      const x = rnd() * w, len = 100 + rnd() * 500;
      const g = ctx.createLinearGradient(0, 0, 0, len);
      g.addColorStop(0, 'rgba(40,30,10,0.35)'); g.addColorStop(1, 'rgba(40,30,10,0)');
      ctx.fillStyle = g; ctx.fillRect(x, 0, 6 + rnd() * 18, len);
    }
    grime(ctx, w, h, seed + 11, 0.45, 8, 0.4);
    fuzz(ctx, w, h, seed + 3, 9);
    // canvas top maps to v=1 (ceiling) with the default flipY
    return toTex(c);
  });
}

function drawMotif(ctx, motif, x, y, r, col) {
  ctx.save(); ctx.translate(x, y); ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineWidth = 4;
  if (motif === 'suns') {
    ctx.beginPath(); ctx.arc(0, 0, r * 0.6, 0, Math.PI * 2); ctx.fill();
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      ctx.beginPath(); ctx.moveTo(Math.cos(a) * r * 0.75, Math.sin(a) * r * 0.75); ctx.lineTo(Math.cos(a) * r * 1.2, Math.sin(a) * r * 1.2); ctx.stroke();
    }
  } else if (motif === 'stars') {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 - Math.PI / 2, rr = i % 2 ? r * 0.45 : r;
      ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    ctx.closePath(); ctx.fill();
  } else if (motif === 'moons') {
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath(); ctx.arc(r * 0.45, -r * 0.2, r * 0.85, 0, Math.PI * 2); ctx.fill();
  } else if (motif === 'dots') {
    ctx.beginPath(); ctx.arc(0, 0, r * 0.5, 0, Math.PI * 2); ctx.fill();
  } else if (motif === 'hearts') {
    ctx.beginPath();
    ctx.moveTo(0, r * 0.7);
    ctx.bezierCurveTo(-r * 1.4, -r * 0.2, -r * 0.5, -r * 1.1, 0, -r * 0.35);
    ctx.bezierCurveTo(r * 0.5, -r * 1.1, r * 1.4, -r * 0.2, 0, r * 0.7);
    ctx.fill();
  }
  ctx.restore();
}

export function floorTexture(kind, opts = {}) {
  const key = 'floor:' + kind + JSON.stringify(opts);
  return cached(key, () => {
    const w = 512, h = 512;
    // floors and ceilings fill the whole view: 4096px on Ultra
    const { c, ctx } = hiCanvas(w, h, TEXQ >= 4 ? 2 : 1);
    const seed = opts.seed || 3;
    const rnd = mulberry32(seed);
    if (kind === 'checker') {
      const a = opts.a || '#d8d2c0', b = opts.b || '#2a2a2e';
      for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
        ctx.fillStyle = (x + y) % 2 ? a : b; ctx.fillRect(x * 128, y * 128, 128, 128);
      }
      ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = 3;
      for (let i = 0; i <= 4; i++) { ctx.beginPath(); ctx.moveTo(i * 128, 0); ctx.lineTo(i * 128, h); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, i * 128); ctx.lineTo(w, i * 128); ctx.stroke(); }
      grime(ctx, w, h, seed, 0.5, 4);
    } else if (kind === 'carpet') {
      ctx.fillStyle = opts.a || '#3b1f4a'; ctx.fillRect(0, 0, w, h);
      const cols = opts.cols || ['#f2c14e', '#3fa7d6', '#e85d75', '#59cd90'];
      for (let i = 0; i < 70; i++) {
        ctx.fillStyle = cols[i % cols.length];
        const x = rnd() * w, y = rnd() * h, s = 8 + rnd() * 16;
        ctx.save(); ctx.translate(x, y); ctx.rotate(rnd() * 6);
        const k = i % 4;
        if (k === 0) { ctx.beginPath(); ctx.arc(0, 0, s * 0.6, 0, 7); ctx.fill(); }
        else if (k === 1) ctx.fillRect(-s / 2, -s / 6, s, s / 3);
        else if (k === 2) { ctx.beginPath(); ctx.moveTo(0, -s / 2); ctx.lineTo(s / 2, s / 2); ctx.lineTo(-s / 2, s / 2); ctx.fill(); }
        else { ctx.lineWidth = 3; ctx.strokeStyle = ctx.fillStyle; ctx.beginPath(); ctx.arc(0, 0, s * 0.6, 0, 3); ctx.stroke(); }
        ctx.restore();
      }
      grime(ctx, w, h, seed, 0.55, 8);
      fuzz(ctx, w, h, seed, 22);
    } else if (kind === 'wood') {
      const base = hex(opts.a || '#6b4426');
      for (let y = 0; y < 8; y++) {
        const col = base.clone().offsetHSL(0, 0, (rnd() - 0.5) * 0.08);
        ctx.fillStyle = '#' + col.getHexString();
        ctx.fillRect(0, y * 64, w, 64);
        ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.fillRect(0, y * 64, w, 2);
        const off = rnd() * w; ctx.fillRect(off, y * 64, 2, 64);
        ctx.strokeStyle = 'rgba(0,0,0,0.12)'; ctx.lineWidth = 1;
        for (let k = 0; k < 6; k++) {
          ctx.beginPath(); const yy = y * 64 + 8 + rnd() * 48; ctx.moveTo(0, yy);
          for (let x = 0; x <= w; x += 32) ctx.lineTo(x, yy + Math.sin(x * 0.02 + k) * 3);
          ctx.stroke();
        }
      }
      grime(ctx, w, h, seed, 0.4, 4);
    } else if (kind === 'concrete') {
      ctx.fillStyle = opts.a || '#6f6d68'; ctx.fillRect(0, 0, w, h);
      grime(ctx, w, h, seed, 0.6, 8);
      fuzz(ctx, w, h, seed + 1, 18);
      ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 2;
      for (let i = 0; i < 4; i++) {
        ctx.beginPath(); let x = rnd() * w, y = rnd() * h; ctx.moveTo(x, y);
        for (let k = 0; k < 8; k++) { x += (rnd() - 0.5) * 60; y += (rnd() - 0.5) * 60; ctx.lineTo(x, y); }
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(0, 0, w, 3); ctx.fillRect(0, 0, 3, h);
    } else if (kind === 'metal') {
      ctx.fillStyle = opts.a || '#4a4d52'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      for (let y = 0; y < h; y += 32) for (let x = (y / 32) % 2 ? 16 : 0; x < w; x += 32) {
        ctx.save(); ctx.translate(x + 8, y + 8); ctx.rotate(0.7); ctx.fillRect(-10, -3, 20, 6); ctx.restore();
      }
      grime(ctx, w, h, seed, 0.7, 6);
      // rust (painted as an overlay so it scales with resolution)
      const n = makeNoise(seed + 9, 6);
      const rc = canvas(w, h), rx = rc.getContext('2d');
      const img = rx.createImageData(w, h), d = img.data;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const v = fbm(n, x / w * 6, y / h * 6, 3);
        const i = (y * w + x) * 4;
        d[i] = 110; d[i + 1] = 55; d[i + 2] = 25; d[i + 3] = v > 0.6 ? Math.min(255, (v - 0.6) * 4 * 255) : 0;
      }
      rx.putImageData(img, 0, 0);
      ctx.drawImage(rc, 0, 0, w, h);
    } else if (kind === 'grass') {
      ctx.fillStyle = opts.a || '#1f3320'; ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 9000; i++) {
        const g = 30 + rnd() * 60;
        ctx.fillStyle = `rgba(${g * 0.5 | 0},${g + 30 | 0},${g * 0.4 | 0},0.5)`;
        ctx.fillRect(rnd() * w, rnd() * h, 1.5, 4 + rnd() * 6);
      }
      grime(ctx, w, h, seed, 0.6, 4);
    } else if (kind === 'flesh') {
      ctx.fillStyle = opts.a || '#3a0d12'; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(170,30,40,0.55)';
      for (let i = 0; i < 40; i++) {
        ctx.lineWidth = 1 + rnd() * 5;
        ctx.beginPath(); let x = rnd() * w, y = rnd() * h; ctx.moveTo(x, y);
        for (let k = 0; k < 10; k++) { x += (rnd() - 0.5) * 70; y += (rnd() - 0.5) * 70; ctx.lineTo(x, y); }
        ctx.stroke();
      }
      grime(ctx, w, h, seed, 0.6, 6);
    } else if (kind === 'stone') {
      ctx.fillStyle = opts.a || '#4c4a52'; ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
        const off = y % 2 ? 64 : 0;
        ctx.fillStyle = `rgba(0,0,0,${0.1 + rnd() * 0.2})`;
        ctx.fillRect(x * 128 + off + 4, y * 128 + 4, 120, 120);
      }
      grime(ctx, w, h, seed, 0.6, 8);
    }
    fuzz(ctx, w, h, seed + 5, 10);
    return toTex(c);
  });
}

// Fine grain at the canvas's native resolution (keeps 4K textures crisp up close).
function fuzz(ctx, w, h, seed, amt) {
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalCompositeOperation = 'overlay';
  ctx.globalAlpha = Math.min(0.9, amt / 40);
  ctx.fillStyle = ctx.createPattern(noiseTile(seed % 7), 'repeat');
  ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.restore();
}

// Fine fabric noise for plush bump maps.
export function fabricBump() {
  return cached('fabric', () => {
    const w = 256, h = 256, c = canvas(w, h), ctx = c.getContext('2d');
    const img = ctx.createImageData(w, h), d = img.data;
    const n = makeNoise(42, 64);
    const r = mulberry32(5);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const weave = (Math.sin(x * 1.6) * Math.sin(y * 1.6)) * 18;
      const v = 128 + (n(x / 4, y / 4) - 0.5) * 120 + (r() - 0.5) * 60 + weave;
      const i = (y * w + x) * 4; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    const t = toTex(c, { srgb: false });
    t.repeat.set(6, 6);
    return t;
  });
}

export function hedgeTexture() {
  return cached('hedge', () => {
    const w = 512, h = 512;
    const { c, ctx } = hiCanvas(w, h);
    ctx.fillStyle = '#0f2412'; ctx.fillRect(0, 0, w, h);
    const r = mulberry32(77);
    for (let i = 0; i < 2600; i++) {
      const x = r() * w, y = r() * h, s = 6 + r() * 10, g = 40 + r() * 70;
      ctx.fillStyle = `rgb(${g * 0.35 | 0},${g | 0},${g * 0.3 | 0})`;
      ctx.save(); ctx.translate(x, y); ctx.rotate(r() * 6);
      ctx.beginPath(); ctx.ellipse(0, 0, s, s * 0.45, 0, 0, 7); ctx.fill(); ctx.restore();
      // wrap
      if (x < 16 || y < 16) { ctx.save(); ctx.translate(x + (x < 16 ? w : 0), y + (y < 16 ? h : 0)); ctx.beginPath(); ctx.ellipse(0, 0, s, s * .45, 0, 0, 7); ctx.fill(); ctx.restore(); }
    }
    grime(ctx, w, h, 4, 0.4, 4);
    return toTex(c);
  });
}

// Poster art of the in-world mascots, painted with canvas paths.
export function posterTexture(kind, caption) {
  return cached('poster:' + kind + caption, () => {
    const w = 256, h = 384, c = canvas(w, h), ctx = c.getContext('2d');
    const palettes = {
      sunny: ['#ffcf3f', '#ff8a1f', '#3b1f0f', '#ffd9a0'],
      chompsy: ['#5cc45a', '#2c7a3a', '#0d2a12', '#f2f2d0'],
      lulla: ['#c7b8ff', '#7d6ad6', '#1f1640', '#fff6ea'],
      dot: ['#ff4d5e', '#b3102a', '#200008', '#ffe9ec'],
      hoots: ['#b88a5a', '#6b4a2b', '#1a1008', '#ffe08a'],
      warning: ['#f2d33a', '#111', '#111', '#f2d33a'],
    };
    const [a, b, dark, light] = palettes[kind] || palettes.sunny;
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, light); g.addColorStop(1, a);
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    ctx.save(); ctx.translate(w / 2, h * 0.42);
    // rays
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    for (let i = 0; i < 16; i++) { ctx.rotate(Math.PI / 8); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-14, -200); ctx.lineTo(14, -200); ctx.fill(); }
    if (kind === 'warning') {
      ctx.restore();
      ctx.fillStyle = '#111'; ctx.fillRect(0, 0, w, 40); ctx.fillRect(0, h - 40, w, 40);
      ctx.fillStyle = '#111'; ctx.font = 'bold 44px Impact, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('!', w / 2, h * 0.45);
      ctx.font = 'bold 26px Impact, sans-serif';
      wrapText(ctx, caption, w / 2, h * 0.6, w - 30, 30);
    } else {
      // head
      ctx.fillStyle = b; ctx.beginPath(); ctx.arc(0, 0, 78, 0, 7); ctx.fill();
      if (kind === 'sunny') {
        for (let i = 0; i < 12; i++) { const an = i / 12 * Math.PI * 2; ctx.save(); ctx.rotate(an); ctx.fillStyle = '#ff6a00'; ctx.beginPath(); ctx.moveTo(-14, -70); ctx.lineTo(0, -104); ctx.lineTo(14, -70); ctx.fill(); ctx.restore(); }
      }
      if (kind === 'lulla') { ctx.fillStyle = '#fff'; for (let i = 0; i < 9; i++) { const an = i / 9 * Math.PI * 2; ctx.beginPath(); ctx.arc(Math.cos(an) * 66, Math.sin(an) * 66, 26, 0, 7); ctx.fill(); } }
      ctx.fillStyle = a; ctx.beginPath(); ctx.arc(0, 0, 64, 0, 7); ctx.fill();
      // ears
      ctx.fillStyle = b;
      if (kind !== 'chompsy') { ctx.beginPath(); ctx.arc(-58, -54, 20, 0, 7); ctx.arc(58, -54, 20, 0, 7); ctx.fill(); }
      // eyes
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.ellipse(-24, -12, 17, 21, 0, 0, 7); ctx.ellipse(24, -12, 17, 21, 0, 0, 7); ctx.fill();
      ctx.fillStyle = dark;
      ctx.beginPath(); ctx.arc(-22, -8, 9, 0, 7); ctx.arc(26, -8, 9, 0, 7); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-19, -12, 3, 0, 7); ctx.arc(29, -12, 3, 0, 7); ctx.fill();
      // grin
      ctx.strokeStyle = dark; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, 14, 34, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
      ctx.fillStyle = '#fff';
      for (let i = -3; i <= 3; i++) { ctx.beginPath(); const x = i * 9; ctx.moveTo(x - 4, 38); ctx.lineTo(x, 46); ctx.lineTo(x + 4, 38); ctx.fill(); }
      ctx.restore();
      ctx.fillStyle = dark; ctx.textAlign = 'center';
      ctx.font = 'bold 30px "Trebuchet MS", sans-serif';
      wrapText(ctx, caption, w / 2, h * 0.78, w - 20, 30);
      ctx.font = 'bold 13px "Trebuchet MS", sans-serif';
      ctx.fillText('MERRYMOON TOYWORKS', w / 2, h - 14);
    }
    grime(ctx, w, h, caption.length * 13 + 1, 0.5, 4);
    // torn corner
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath(); ctx.moveTo(w, 0); ctx.lineTo(w - 40, 0); ctx.lineTo(w, 50); ctx.fill();
    const t = toTex(c, { repeat: false });
    return t;
  });
}

function wrapText(ctx, text, x, y, maxW, lh) {
  const words = text.split(' ');
  let line = '';
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > maxW && line) { ctx.fillText(line, x, y); line = w; y += lh; } else line = test;
  }
  ctx.fillText(line, x, y);
}

// Scrawled wall text (crayon-like). Transparent background.
export function graffitiTexture(text, color = '#a0101a') {
  return cached('graf:' + text + color, () => {
    const w = 512, h = 256, c = canvas(w, h), ctx = c.getContext('2d');
    ctx.fillStyle = color; ctx.strokeStyle = color;
    ctx.font = 'bold 64px "Comic Sans MS", "Chalkboard SE", cursive';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const r = mulberry32(text.length * 31);
    const lines = text.split('\n');
    lines.forEach((ln, li) => {
      const y = h / 2 + (li - (lines.length - 1) / 2) * 70;
      let x = w / 2 - ctx.measureText(ln).width / 2;
      for (const ch of ln) {
        const cw = ctx.measureText(ch).width;
        ctx.save(); ctx.translate(x + cw / 2, y + (r() - 0.5) * 10); ctx.rotate((r() - 0.5) * 0.3);
        ctx.globalAlpha = 0.75 + r() * 0.25;
        ctx.fillText(ch, 0, 0); ctx.restore();
        x += cw;
      }
    });
    // drips
    for (let i = 0; i < 10; i++) { ctx.globalAlpha = 0.6; ctx.fillRect(40 + r() * (w - 80), h / 2 + 10, 3, 20 + r() * 80); }
    return toTex(c, { repeat: false });
  });
}

// Simple label texture (signs, screens, keypads).
export function labelTexture(text, { bg = '#111', fg = '#eee', w = 512, h = 128, font = 'bold 56px Impact, sans-serif', border = null } = {}) {
  return cached('label:' + text + bg + fg + w + h + font + border, () => {
    const c = canvas(w, h), ctx = c.getContext('2d');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
    if (border) { ctx.strokeStyle = border; ctx.lineWidth = 10; ctx.strokeRect(5, 5, w - 10, h - 10); }
    ctx.fillStyle = fg; ctx.font = font; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const lines = text.split('\n');
    lines.forEach((l, i) => ctx.fillText(l, w / 2, h / 2 + (i - (lines.length - 1) / 2) * (h / (lines.length + 0.5))));
    grime(ctx, w, h, text.length + 3, 0.3, 4);
    return toTex(c, { repeat: false });
  });
}

// Moth wing with eye-spots for Lulla.
export function wingTexture() {
  return cached('wing', () => {
    const w = 256, h = 256, c = canvas(w, h), ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(40, 128, 10, 80, 128, 220);
    g.addColorStop(0, '#efe6ff'); g.addColorStop(0.6, '#a593e0'); g.addColorStop(1, '#3a2b70');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(40,20,80,0.5)'; ctx.lineWidth = 2;
    for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.moveTo(0, 128); ctx.quadraticCurveTo(120, 128 + (i - 4) * 30, 256, (i / 7) * 256); ctx.stroke(); }
    // eye spot
    ctx.fillStyle = '#1a0f33'; ctx.beginPath(); ctx.arc(160, 120, 40, 0, 7); ctx.fill();
    ctx.fillStyle = '#f5d76e'; ctx.beginPath(); ctx.arc(160, 120, 28, 0, 7); ctx.fill();
    ctx.fillStyle = '#120a22'; ctx.beginPath(); ctx.arc(160, 120, 14, 0, 7); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(154, 112, 5, 0, 7); ctx.fill();
    return toTex(c, { repeat: false });
  });
}

// Ladybug spots for Dot & Dash's dresses.
export function spotsTexture(base = '#d4142a') {
  return cached('spots' + base, () => {
    const w = 256, h = 256, c = canvas(w, h), ctx = c.getContext('2d');
    ctx.fillStyle = base; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#120608';
    const r = mulberry32(9);
    for (let i = 0; i < 14; i++) { const x = r() * w, y = r() * h, s = 10 + r() * 14; for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) { ctx.beginPath(); ctx.arc(x + dx, y + dy, s, 0, 7); ctx.fill(); } }
    return toTex(c);
  });
}

export function paperTexture() {
  return cached('paper', () => {
    const w = 128, h = 160, c = canvas(w, h), ctx = c.getContext('2d');
    ctx.fillStyle = '#e8e0c8'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(30,30,60,0.55)';
    for (let y = 22; y < h - 10; y += 9) ctx.fillRect(12, y, 60 + Math.random() * 44, 2);
    ctx.fillStyle = 'rgba(160,20,20,0.5)'; ctx.fillRect(12, 10, 50, 4);
    grime(ctx, w, h, 8, 0.4, 4);
    return toTex(c, { repeat: false });
  });
}

export function skyTexture() {
  return cached('sky', () => {
    const w = 1024, h = 512, c = canvas(w, h), ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#02030a'); g.addColorStop(0.55, '#0b1024'); g.addColorStop(1, '#1d1a2e');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    const r = mulberry32(3);
    for (let i = 0; i < 900; i++) { ctx.fillStyle = `rgba(255,255,255,${r() * 0.8})`; ctx.fillRect(r() * w, r() * h * 0.6, r() < 0.05 ? 2 : 1, r() < 0.05 ? 2 : 1); }
    const t = toTex(c, { repeat: false });
    t.mapping = THREE.EquirectangularReflectionMapping;
    return t;
  });
}

// ---- character surface maps (v1.2) ----------------------------------------------------
// Worn faux-fur: a mostly-light grayscale albedo that the material colour tints, with matted
// clumps, darker roots, grease near the bottom of each UV island and scattered stains.
export function furAlbedo(seed = 1) {
  return cached('furA' + seed + ':' + TEXQ, () => {
    const w = 512, h = 512;
    const { c, ctx } = hiCanvas(w, h, 0.5);
    ctx.fillStyle = '#e6e6e6'; ctx.fillRect(0, 0, w, h);
    const r = mulberry32(seed * 131 + 7);
    // strands
    for (let i = 0; i < 9000; i++) {
      const x = r() * w, y = r() * h, len = 4 + r() * 10, a = Math.PI / 2 + (r() - 0.5) * 0.7;
      const v = 150 + Math.floor(r() * 105);
      ctx.strokeStyle = `rgba(${v},${v},${v},0.55)`; ctx.lineWidth = 0.6 + r() * 0.9;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len); ctx.stroke();
    }
    // matted clumps
    for (let i = 0; i < 40; i++) {
      const x = r() * w, y = r() * h, rad = 10 + r() * 30;
      const g = ctx.createRadialGradient(x, y, 0, x, y, rad);
      g.addColorStop(0, 'rgba(90,85,80,0.14)'); g.addColorStop(1, 'rgba(90,85,80,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, rad, 0, 7); ctx.fill();
    }
    // stains (old soda, grease)
    for (let i = 0; i < 4; i++) {
      const x = r() * w, y = r() * h, rad = 20 + r() * 50;
      const g = ctx.createRadialGradient(x, y, rad * 0.3, x, y, rad);
      g.addColorStop(0, 'rgba(110,80,40,0.12)'); g.addColorStop(0.85, 'rgba(80,55,25,0.2)'); g.addColorStop(1, 'rgba(80,55,25,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y, rad, rad * (0.6 + r() * 0.6), r() * 3, 0, 7); ctx.fill();
    }
    grime(ctx, w, h, seed + 40, 0.22, 3);
    fuzz(ctx, w, h, seed + 3, 14);
    return toTex(c);
  });
}

// Directional strand bump for fur (non-colour data).
export function furBump(seed = 2) {
  return cached('furB' + seed + ':' + TEXQ, () => {
    const w = 256, h = 256;
    const { c, ctx } = hiCanvas(w, h, 1);
    ctx.fillStyle = '#808080'; ctx.fillRect(0, 0, w, h);
    const r = mulberry32(seed * 17 + 3);
    for (let i = 0; i < 7000; i++) {
      const x = r() * w, y = r() * h, len = 3 + r() * 7, a = Math.PI / 2 + (r() - 0.5) * 0.9;
      const v = r() < 0.5 ? 40 + r() * 60 : 170 + r() * 80;
      ctx.strokeStyle = `rgba(${v | 0},${v | 0},${v | 0},0.6)`; ctx.lineWidth = 0.5 + r() * 0.8;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len); ctx.stroke();
    }
    const t = toTex(c, { srgb: false });
    t.repeat.set(4, 4);
    return t;
  });
}

// Realistic iris: fibrous radial streaks, darker limbal ring, collarette, crypts.
export function irisTexture(color = '#3b6a8a', pupilScale = 0.32, slit = false) {
  return cached('iris' + color + pupilScale + slit + ':' + TEXQ, () => {
    const w = 256, h = 256;
    const { c, ctx } = hiCanvas(w, h, 1);
    const base = new THREE.Color(color);
    const css = (col, a = 1) => `rgba(${(col.r * 255) | 0},${(col.g * 255) | 0},${(col.b * 255) | 0},${a})`;
    ctx.fillStyle = '#f1ece4'; ctx.fillRect(0, 0, w, h);
    const cx = 128, cy = 128, R = 120;
    const g = ctx.createRadialGradient(cx, cy, 10, cx, cy, R);
    g.addColorStop(0, css(base.clone().multiplyScalar(0.55))); g.addColorStop(0.45, css(base.clone().lerp(new THREE.Color('#d6b070'), 0.25)));
    g.addColorStop(0.85, css(base)); g.addColorStop(1, css(base.clone().multiplyScalar(0.25)));
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
    const r = mulberry32(color.length * 31 + 5);
    for (let i = 0; i < 420; i++) {
      const a = r() * Math.PI * 2, r0 = R * (0.3 + r() * 0.15), r1 = R * (0.75 + r() * 0.25);
      const lighter = r() < 0.5;
      ctx.strokeStyle = lighter ? css(base.clone().lerp(new THREE.Color('#fff2d0'), 0.5), 0.25) : css(base.clone().multiplyScalar(0.35), 0.3);
      ctx.lineWidth = 0.6 + r() * 1.4;
      ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx.quadraticCurveTo(cx + Math.cos(a + 0.08) * (r0 + r1) / 2, cy + Math.sin(a + 0.08) * (r0 + r1) / 2, cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); ctx.stroke();
    }
    ctx.strokeStyle = css(base.clone().lerp(new THREE.Color('#e0b060'), 0.5), 0.5); ctx.lineWidth = 3;
    ctx.beginPath(); for (let i = 0; i <= 40; i++) { const a = (i / 40) * Math.PI * 2, rr = R * (0.46 + Math.sin(i * 2.7) * 0.04); ctx.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } ctx.stroke();
    ctx.fillStyle = '#050403';
    ctx.beginPath();
    if (slit) ctx.ellipse(cx, cy, R * 0.09, R * 0.78, 0, 0, 7); else ctx.arc(cx, cy, R * pupilScale, 0, 7);
    ctx.fill();
    return toTex(c, { repeat: false });
  });
}

// Bloodshot sclera.
export function scleraTexture() {
  return cached('sclera:' + TEXQ, () => {
    const w = 256, h = 128;
    const { c, ctx } = hiCanvas(w, h, 1);
    ctx.fillStyle = '#ece4d8'; ctx.fillRect(0, 0, w, h);
    const r = mulberry32(77);
    ctx.strokeStyle = 'rgba(170,40,40,0.45)';
    for (let i = 0; i < 40; i++) {
      let x = r() * w, y = r() < 0.5 ? h * 0.5 + r() * 10 : h * 0.5 - r() * 10;
      ctx.lineWidth = 0.4 + r() * 0.9; ctx.beginPath(); ctx.moveTo(x, y);
      for (let k = 0; k < 6; k++) { x += (r() - 0.5) * 20; y += (y > h / 2 ? 1 : -1) * (3 + r() * 8); ctx.lineTo(x, y); }
      ctx.stroke();
    }
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, 'rgba(120,90,70,0.35)'); g.addColorStop(0.35, 'rgba(0,0,0,0)'); g.addColorStop(0.65, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(120,90,70,0.35)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    return toTex(c, { repeat: false });
  });
}

// Reptile scales (bump) + painted-rubber wear (albedo multiplier).
export function scaleBump() {
  return cached('scales:' + TEXQ, () => {
    const w = 256, h = 256;
    const { c, ctx } = hiCanvas(w, h, 1);
    ctx.fillStyle = '#3a3a3a'; ctx.fillRect(0, 0, w, h);
    const r = mulberry32(4);
    for (let row = 0; row < 18; row++) for (let col = 0; col < 18; col++) {
      const x = col * 14.2 + (row % 2) * 7 + (r() - 0.5) * 2, y = row * 14.2 + (r() - 0.5) * 2, s = 5.5 + r() * 2;
      const g = ctx.createRadialGradient(x - 1, y - 1, 0, x, y, s);
      g.addColorStop(0, '#d8d8d8'); g.addColorStop(0.75, '#9a9a9a'); g.addColorStop(1, '#3a3a3a');
      ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y, s, s * 0.9, 0, 0, 7); ctx.fill();
    }
    const t = toTex(c, { srgb: false }); t.repeat.set(5, 5); return t;
  });
}

export function wornPaint(seed = 3) {
  return cached('worn' + seed + ':' + TEXQ, () => {
    const w = 512, h = 512;
    const { c, ctx } = hiCanvas(w, h, 0.5);
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, w, h);
    const r = mulberry32(seed * 7 + 1);
    for (let i = 0; i < 120; i++) {
      const x = r() * w, y = r() * h, s = 2 + r() * 10;
      ctx.fillStyle = `rgba(${150 + r() * 40 | 0},${140 + r() * 30 | 0},${120 | 0},0.8)`;
      ctx.beginPath(); for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2; ctx.lineTo(x + Math.cos(a) * s * (0.5 + r()), y + Math.sin(a) * s * (0.5 + r())); } ctx.fill();
    }
    grime(ctx, w, h, seed + 11, 0.45, 5);
    fuzz(ctx, w, h, seed, 10);
    return toTex(c);
  });
}

// Feathers: overlapping scalloped rows with central shafts.
export function featherTexture(seed = 5) {
  return cached('feath' + seed + ':' + TEXQ, () => {
    const w = 512, h = 512;
    const { c, ctx } = hiCanvas(w, h, 0.5);
    ctx.fillStyle = '#d8d8d8'; ctx.fillRect(0, 0, w, h);
    const r = mulberry32(seed);
    for (let row = 0; row < 16; row++) for (let col = 0; col < 13; col++) {
      const x = col * 40 + (row % 2) * 20 + Math.sin(row * 3.1 + col) * 4, y = row * 34 + Math.cos(col * 2.3 + row) * 4;
      const v = 150 + r() * 90;
      const g = ctx.createLinearGradient(x, y - 30, x, y + 10);
      g.addColorStop(0, `rgb(${v * 0.8 | 0},${v * 0.8 | 0},${v * 0.8 | 0})`); g.addColorStop(1, `rgb(${v | 0},${v | 0},${v | 0})`);
      ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y, 22, 32, 0, 0, Math.PI); ctx.fill();
      ctx.strokeStyle = 'rgba(40,30,20,0.3)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 30); ctx.stroke();
      ctx.strokeStyle = 'rgba(30,20,10,0.25)'; ctx.lineWidth = 0.6;
      for (let k = 0; k < 10; k++) { ctx.beginPath(); ctx.moveTo(x, y + 3 + k * 2.6); ctx.lineTo(x + (k % 2 ? 18 : -18), y + 8 + k * 2.6); ctx.stroke(); }
      if (r() < 0.25) { ctx.fillStyle = 'rgba(30,20,10,0.35)'; ctx.beginPath(); ctx.ellipse(x + (r() - 0.5) * 10, y + 14, 3 + r() * 4, 6, 0, 0, 7); ctx.fill(); }
    }
    grime(ctx, w, h, seed + 9, 0.3, 5);
    const t = toTex(c); t.repeat.set(3, 4); return t;
  });
}

// Porcelain with craquelure and hairline cracks.
export function porcelainTexture(seed = 8) {
  return cached('porcT' + seed + ':' + TEXQ, () => {
    const w = 512, h = 512;
    const { c, ctx } = hiCanvas(w, h, 0.5);
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, w, h);
    const r = mulberry32(seed);
    ctx.strokeStyle = 'rgba(120,100,90,0.18)'; ctx.lineWidth = 0.5;
    for (let i = 0; i < 260; i++) { let x = r() * w, y = r() * h; ctx.beginPath(); ctx.moveTo(x, y); for (let k = 0; k < 4; k++) { x += (r() - 0.5) * 30; y += (r() - 0.5) * 30; ctx.lineTo(x, y); } ctx.stroke(); }
    ctx.strokeStyle = 'rgba(40,25,20,0.7)'; ctx.lineWidth = 1.1;
    for (let i = 0; i < 6; i++) { let x = r() * w, y = r() * h; ctx.beginPath(); ctx.moveTo(x, y); for (let k = 0; k < 14; k++) { x += (r() - 0.5) * 34; y += 6 + r() * 14; ctx.lineTo(x, y); } ctx.stroke(); }
    grime(ctx, w, h, seed + 2, 0.25, 4);
    return toTex(c);
  });
}
