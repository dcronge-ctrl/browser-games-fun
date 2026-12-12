// Shared scripting helpers for chapters.
export const POSTERS = [
  ['sunny', 'Smile with Sunny!'], ['chompsy', 'Chomp Chomp Hooray!'], ['lulla', 'Sleep tight with Lulla'],
  ['dot', 'Dot & Dash Dance!'], ['hoots', 'Learn with Hootsworth'], ['sunny', 'Best Friends Forever'],
  ['warning', 'Do not feed the mascots after hours'],
];

export const RILEY = 'Riley';

// Turn lamps on one after another for a dramatic power-up.
export function lampsOn(g, filter = () => true, stagger = 0.06) {
  const lamps = g.level.lamps.filter((l) => !l.on && filter(l));
  lamps.sort((a, b) => a.pos.distanceTo(g.player.pos) - b.pos.distanceTo(g.player.pos));
  lamps.forEach((l, i) => g.later(i * stagger, () => { g.level.setLampOn(l, true); if (i % 4 === 0) g.audio.tone(60, 0.3, 0.08, 'square', l.pos); }));
}

export function lampsOff(g, filter = () => true) {
  for (const l of g.level.lamps) if (l.on && filter(l)) g.level.setLampOn(l, false);
}

export function blackout(g, seconds = 3) {
  const was = g.level.lamps.filter((l) => l.on);
  for (const l of was) g.level.setLampOn(l, false);
  g.flickerFlash = seconds * 0.6;
  g.audio.burst(null, 200, 1.2, 0.4, 'lowpass');
  g.later(seconds, () => { for (const l of was) g.level.setLampOn(l, true); });
}

export function countText(label, n, total) {
  return `${label} <b>(${Math.min(n, total)}/${total})</b>`;
}

// Slot-style "use" device that takes N of an item.
export function slotDevice({ item, total, flag, verb, needText, doneText, onEach, onFull, prop, extra = {} }) {
  return {
    type: 'use', prop, repeat: true, ...extra,
    prompt: (g) => `${verb} (${g.flags[flag] || 0}/${total})`,
    canUse: (g) => ((g.flags[flag] || 0) >= total ? doneText : g.has(item) ? true : needText(g)),
    onUse: (g, e) => {
      g.take(item);
      g.flags[flag] = (g.flags[flag] || 0) + 1;
      const n = g.flags[flag];
      const slots = e.obj.userData.slots;
      if (slots && slots[n - 1]) slots[n - 1].visible = true;
      g.audio.metalClank(e.obj.position, 0.3);
      if (onEach) onEach(g, e, n);
      if (n >= total && onFull) onFull(g, e);
    },
  };
}

// Steam vent: a pipe stack that periodically vents a visible, audible puff (masks/attracts sound).
import * as THREE from 'three';
let puffTex;
function puffTexture() {
  if (puffTex) return puffTex;
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const ctx = c.getContext('2d');
  for (let i = 0; i < 18; i++) {
    const x = 32 + Math.random() * 64, y = 32 + Math.random() * 64, r = 16 + Math.random() * 30;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(255,255,255,0.35)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
  }
  puffTex = new THREE.CanvasTexture(c);
  return puffTex;
}
export function steamVent(interval = 7) {
  return {
    type: 'prop', prop: 'pipes', wall: false, opts: { h: 5 },
    init: (g, e) => {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTexture(), transparent: true, opacity: 0, depthWrite: false, color: '#ffe8e0' }));
      s.position.set(e.pos.x, 1.2, e.pos.z); s.scale.setScalar(0.5);
      g.level.group.add(s); e.puff = s; e.t = Math.random() * interval; e.burst = 0;
    },
    update: (g, e, dt) => {
      e.t -= dt;
      if (e.t <= 0) { e.t = interval + Math.random() * 4; e.burst = 1.6; g.audio.steam(e.pos.clone().setY(1.5), 1.4, 0.25); g.emitNoise(e.pos, 5, 'steam'); }
      if (e.burst > 0) {
        e.burst -= dt;
        const k = 1 - e.burst / 1.6;
        e.puff.scale.setScalar(0.8 + k * 3.5);
        e.puff.position.y = 1.0 + k * 1.6;
        e.puff.material.opacity = Math.sin(k * Math.PI) * 0.55;
      }
    },
  };
}
