// In-engine cutscene player (v1.3, rebuilt for v1.8). Builds a small set with the normal level
// builder (so it gets the same walls, architecture, lamps and post-processing as gameplay), then runs
// a timeline of camera shots, voiced lines and scripted events on mascot actors.
// See chapters/cutscenes.js for the data and the list of shot / event fields.
import * as THREE from 'three';
import { T } from './level.js';
import { buildMascot } from '../mascots/models.js';
import { makeProp } from './props.js';

const ease = {
  inout: (u) => u * u * (3 - 2 * u),
  in: (u) => u * u,
  out: (u) => 1 - (1 - u) * (1 - u),
  linear: (u) => u,
  expo: (u) => (u >= 1 ? 1 : 1 - Math.pow(2, -9 * u)),
};

let _puff, _mote;
function puffTex() {
  if (_puff) return _puff;
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,0.8)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  return (_puff = new THREE.CanvasTexture(c));
}
function moteTex() {
  if (_mote) return _mote;
  const c = document.createElement('canvas'); c.width = c.height = 32;
  const x = c.getContext('2d'), g = x.createRadialGradient(16, 16, 0, 16, 16, 16);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,0.35)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 32, 32);
  return (_mote = new THREE.CanvasTexture(c));
}

const $ = (id) => document.getElementById(id);

export class Cutscene {
  constructor(game, def) {
    this.g = game; this.def = def;
    this.lead = def.lead ?? 3.2; // seconds of black + chapter card before the picture fades up
    this.t = -this.lead;
    this.level = game.level;
    this.actors = new Map();
    this.tweens = [];
    this.loops = [];
    this.spots = new Map();
    this.events = [...(def.events || [])].sort((a, b) => a.t - b.t);
    this.lines = (def.lines || []).map((l, i) => ({ ...l, i })).sort((a, b) => a.t - b.t);
    this.ended = false;
    this.done = new Promise((r) => (this.resolve = r));
    this.cam = game.camera;
    this.baseFov = this.cam.fov;
    this.shake = 0;
    this.flicker = 0;
    this.fear = 0; this.fearTarget = 0;
    this.dof = 0; this.dofTarget = 0;
    this.pulseUntil = 0; this.beatUntil = 0; this.beatT = 0; this.beatEvery = 0.9;
    this.shotIdx = -1;
    this.setup();
  }

  P(spec) {
    const L = this.level;
    if (typeof spec === 'string') {
      const A = this.actors.get(spec);
      if (A && !L.waypoints[spec]) return this.headOf(A);
      const w = L.waypoints[spec]; return new THREE.Vector3((w.x + 0.5) * T, 1.6, (w.z + 0.5) * T);
    }
    if (typeof spec[0] === 'string') {
      const w = L.waypoints[spec[0]];
      return new THREE.Vector3((w.x + 0.5 + (spec[2] || 0)) * T, spec[1] ?? 1.6, (w.z + 0.5 + (spec[3] || 0)) * T);
    }
    return new THREE.Vector3(spec[0] * T, spec[1], spec[2] * T);
  }

  headOf(A, dy = 0) {
    const v = new THREE.Vector3();
    A.m.head.getWorldPosition(v); v.y += dy;
    return v;
  }

  setup() {
    const g = this.g, L = this.level, d = this.def;
    for (const l of L.lamps) l.level = d.lampLevel ?? 1;
    for (const p of d.props || []) {
      const { obj } = makeProp(p.prop, p.opts || {}, L.rnd);
      const at = this.P(p.at); obj.position.set(at.x, p.y || 0, at.z); obj.rotation.y = p.yaw || 0;
      if (p.scale) obj.scale.setScalar(p.scale);
      if (p.tilt) obj.rotation.z = p.tilt;
      L.group.add(obj);
      if (obj.userData.spin) (L.spinners || (L.spinners = [])).push(obj.userData.spin);
    }
    this.extraLights = [];
    for (const l of d.lights || []) {
      const pl = new THREE.PointLight(l.color || '#ffd9a0', l.intensity ?? 20, l.dist || 12, 2);
      pl.position.copy(this.P(l.at)); if (Array.isArray(l.at) && typeof l.at[0] !== 'string') pl.position.y = l.at[1];
      pl.userData.base = pl.intensity;
      L.group.add(pl); this.extraLights.push(pl);
    }
    for (const a of d.actors || []) {
      const m = buildMascot(a.kind);
      const at = this.P(a.at);
      m.root.position.set(at.x, 0, at.z);
      if (a.face) { const f = this.P(a.face); m.root.rotation.y = Math.atan2(f.x - at.x, f.z - at.z); } else m.root.rotation.y = a.yaw || 0;
      if (a.scale) m.root.scale.setScalar(a.scale);
      m.animate(0.016, 0, 0, 'idle');
      for (const e of m.eyes) if (e.irisMat) e.irisMat.emissiveIntensity = 0;
      if (a.hidden) m.root.visible = false;
      L.group.add(m.root);
      this.actors.set(a.id, { m, state: a.state || null, chomp: false, jaw: null, sway: a.sway || 0 });
    }
    // cinematic key: a soft warm light riding just above/behind the lens so faces and silhouettes read
    this.key = new THREE.PointLight(d.keyColor || '#ffe2bf', d.key ?? 7, 11, 1.6);
    this.keyBase = this.key.intensity; this.keyMul = d.keyStart ?? 1;
    g.scene.add(this.key);
    // cold rim from behind the subject: separates silhouettes from the dark
    this.rim = new THREE.PointLight(d.rimColor || '#9fb8ff', d.rim ?? 4, 9, 1.8);
    this.rimBase = this.rim.intensity; this.rimMul = 1;
    g.scene.add(this.rim);
    this.hemi0 = g.hemi.intensity; this.hemiLit = Math.max(this.hemi0 * 2.6, 0.3); g.hemi.intensity = this.hemiLit;
    this.fog0 = g.scene.fog ? g.scene.fog.density : null;
    if (g.scene.fog && d.fog != null) g.scene.fog.density = d.fog;
    // no flashlight / fill in cinematics unless asked
    g.player.flashOn = !!d.flashlight;
    g.player.flashlight.intensity = d.flashlight ? 40 : 0;
    g.player.fill.intensity = 0;
    // floating dust in the air, lit by whatever lamp is nearest
    if (d.motes !== false) this.buildMotes(d.motesColor || '#ffe6c4', d.motes ?? 1);
    // post-processing: cinematic grade on, shot depth-of-field driven per shot
    const fx = g.fx && g.fx.uniforms;
    if (fx) { fx.cine.value = d.grade ?? 1; fx.dof.value = 0; }
    // preload every voiced line so they land on cue
    this.voiceReady = g.tapedeck.voice.preload(this.lines.map((l) => `cs:${d.id}:${l.i}`));
    this.place(0, 0);
  }

  buildMotes(color, amt) {
    const n = Math.round(420 * (typeof amt === 'number' ? amt : 1));
    const pos = new Float32Array(n * 3);
    this.moteBox = new THREE.Vector3(9, 4, 9);
    for (let i = 0; i < n; i++) {
      pos[i * 3] = (Math.random() - 0.5) * this.moteBox.x;
      pos[i * 3 + 1] = Math.random() * this.moteBox.y;
      pos[i * 3 + 2] = (Math.random() - 0.5) * this.moteBox.z;
    }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({ map: moteTex(), color, size: 0.028, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true });
    this.motes = new THREE.Points(geo, mat);
    this.motes.frustumCulled = false;
    this.level.group.add(this.motes);
  }

  updateMotes(dt, t) {
    const m = this.motes; if (!m) return;
    const a = m.geometry.attributes.position, p = a.array, B = this.moteBox, c = this.cam.position;
    for (let i = 0; i < p.length; i += 3) {
      p[i] += Math.sin(t * 0.3 + i) * 0.04 * dt;
      p[i + 1] += (Math.sin(t * 0.21 + i * 0.7) * 0.05 - 0.012) * dt;
      p[i + 2] += Math.cos(t * 0.27 + i * 1.3) * 0.04 * dt;
      if (p[i + 1] < 0) p[i + 1] += B.y; else if (p[i + 1] > B.y) p[i + 1] -= B.y;
    }
    a.needsUpdate = true;
    // keep the dust volume centred on the lens (wrap-around so it never pops)
    m.position.set(Math.round(c.x / B.x) * B.x, 0, Math.round(c.z / B.z) * B.z);
    for (let i = 0; i < p.length; i += 3) {
      const wx = p[i] + m.position.x - c.x, wz = p[i + 2] + m.position.z - c.z;
      if (wx > B.x / 2) p[i] -= B.x; else if (wx < -B.x / 2) p[i] += B.x;
      if (wz > B.z / 2) p[i + 2] -= B.z; else if (wz < -B.z / 2) p[i + 2] += B.z;
    }
  }

  shotAt(t) {
    const shots = this.def.shots;
    let i = 0;
    for (let k = 0; k < shots.length; k++) if (t >= shots[k].t) i = k;
    return i;
  }

  // camera from the active shot
  place(t, dt) {
    const shots = this.def.shots, idx = this.shotAt(Math.max(0, t)), s = shots[idx];
    if (idx !== this.shotIdx) this.enterShot(idx, s);
    const u = Math.min(1, Math.max(0, (Math.max(0, t) - s.t) / s.dur));
    const e = (ease[s.ease] || ease.inout)(u);
    let pos, tgt;
    if (s.orbit) {
      // orbit: { c: point, r: radius (tiles), a0, a1 (radians, 0 = +z), y, y1 }
      const o = s.orbit, c = this.P(o.c), a = o.a0 + (o.a1 - o.a0) * e, r = (o.r + ((o.r1 ?? o.r) - o.r) * e) * T;
      pos = new THREE.Vector3(c.x + Math.sin(a) * r, o.y + ((o.y1 ?? o.y) - o.y) * e, c.z + Math.cos(a) * r);
    } else {
      const from = this.P(s.from), to = this.P(s.to || s.from);
      pos = from.lerp(to, e);
    }
    if (s.track) {
      const A = this.actors.get(s.track);
      tgt = A ? this.headOf(A, s.trackY || 0) : this.P(s.look);
    } else if (s.look) {
      const look = this.P(s.look), lookTo = this.P(s.lookTo || s.look);
      tgt = look.lerp(lookTo, e);
    } else if (s.orbit) tgt = this.P(s.orbit.c);
    if (s.follow) {
      // follow: camera rides along behind an actor at a fixed offset (tiles)
      const A = this.actors.get(s.follow);
      if (A) { const r = A.m.root.position, f = s.followOff || [0, 1.6, -1.5]; pos = new THREE.Vector3(r.x + f[0] * T, f[1], r.z + f[2] * T); }
    }
    // smoothed look so tracked targets don't jitter
    if (!this.lookS || this.snap) { this.lookS = tgt.clone(); this.snap = false; }
    else this.lookS.lerp(tgt, Math.min(1, (dt || 0) * (s.lag ?? 10)));
    const sh = (s.shake || 0) + this.shake;
    if (sh > 0) { pos.x += (Math.random() - 0.5) * sh * 0.04; pos.y += (Math.random() - 0.5) * sh * 0.04; }
    // handheld: layered slow sines so locked-off shots still breathe (hand: 0 = tripod, 1 = default)
    const hh = s.hand ?? 1;
    pos.x += (Math.sin(t * 0.7) * 0.012 + Math.sin(t * 1.9 + 2) * 0.004) * hh;
    pos.y += (Math.sin(t * 0.9 + 1) * 0.008 + Math.sin(t * 2.3) * 0.003) * hh;
    this.cam.position.copy(pos);
    this.cam.lookAt(this.lookS);
    const roll = (s.roll || 0) + ((s.rollTo ?? s.roll ?? 0) - (s.roll || 0)) * e + Math.sin(t * 0.5) * 0.004 * hh;
    if (roll) this.cam.rotateZ(roll);
    // FOV tween (fovTo) — paired with a dolly it gives the vertigo push
    const f0 = s.fov || this.baseFov, fov = f0 + ((s.fovTo ?? f0) - f0) * e;
    if (Math.abs(this.cam.fov - fov) > 0.01) { this.cam.fov = fov; this.cam.updateProjectionMatrix(); }
    if (this.key) {
      const back = new THREE.Vector3().subVectors(pos, this.lookS).setY(0).normalize();
      this.key.position.set(pos.x + back.x * 0.6 + back.z * 0.5, pos.y + 0.5, pos.z + back.z * 0.6 - back.x * 0.5);
      this.key.intensity += (this.keyBase * this.keyMul - this.key.intensity) * 0.15;
      this.rim.position.set(this.lookS.x - back.x * 1.4, this.lookS.y + 0.9, this.lookS.z - back.z * 1.4);
      this.rim.intensity += (this.rimBase * this.rimMul * (s.rim ?? 1) - this.rim.intensity) * 0.15;
    }
    this.g.player.pos.set(pos.x, 0, pos.z); // nearest-lamp light assignment follows the camera
  }

  enterShot(idx, s) {
    const first = this.shotIdx < 0;
    this.shotIdx = idx; this.snap = true;
    this.dofTarget = s.dof || 0;
    const fx = this.g.fx && this.g.fx.uniforms;
    if (fx && s.focus) fx.focus.value.set(s.focus[0], s.focus[1]);
    else if (fx) fx.focus.value.set(0.5, 0.5);
    if (first || this.t < 0) return;
    // transitions into a shot: 'dip' = quick dip through black, 'flash' = white pop, 'whip' = blur smear
    if (s.in === 'dip') this.dip(s.dipLen || 0.5);
    else if (s.in === 'flash') this.flash(0.9, 0.35);
    else if (s.in === 'whip') { this.dof = 3; this.shake = Math.max(this.shake, 0.4); this.g.audio.burst(null, 900, 0.25, 0.12, 'bandpass', 0.8); }
  }

  dip(len) {
    const el = $('fade');
    el.style.transition = 'none'; el.style.opacity = 1;
    requestAnimationFrame(() => { el.style.transition = `opacity ${len}s`; el.style.opacity = 0; });
  }

  // overlays run on the cutscene clock (not CSS timers) so they stay in sync when the game stalls or pauses
  flash(amount = 1, len = 0.4) { this.flashA = amount; this.flashLen = len; }

  card(text, sub, dur = 4) {
    const el = $('cscard'); if (!el) return;
    el.querySelector('.k').textContent = sub || '';
    el.querySelector('.n').textContent = text || '';
    el.style.transition = 'none';
    this.cardSpan = [this.t, this.t + dur];
  }

  overlays(dt) {
    const t = this.t;
    const f = $('csflash');
    if (f && this.flashA != null) {
      f.style.opacity = Math.max(0, this.flashA).toFixed(3);
      this.flashA -= dt * (1 / (this.flashLen || 0.4));
      if (this.flashA <= 0) { f.style.opacity = 0; this.flashA = null; }
    }
    const c = $('cscard');
    if (c && this.cardSpan) {
      const [a, b] = this.cardSpan, o = Math.max(0, Math.min(1, (t - a) / 0.9, (b - t) / 1.0));
      c.style.opacity = o.toFixed(3); c.classList.toggle('on', o > 0.05);
      if (t > b) { this.cardSpan = null; c.style.opacity = 0; c.classList.remove('on'); }
    }
    const st = $('cstitle');
    if (st) st.classList.toggle('on', t > 1.2 && t < 6.5 && !!st.textContent);
  }

  sfx(name, at, vol = 1) {
    const a = this.g.audio, pos = at ? this.P(at) : null;
    switch (name) {
      case 'creak': a.creak(pos, 0.5 * vol); break;
      case 'stinger': a.stinger(0.6 * vol); break;
      case 'clank': a.metalClank(pos, 0.7 * vol); a.thud(pos, 0.6 * vol); break;
      case 'chomp': a.thud(null, 0.9 * vol); a.metalClank(null, 0.5 * vol); a.screech(0.55 * vol); break;
      case 'porcelain': a.porcelain(pos, 0.6 * vol); a.thud(null, 0.35 * vol); break;
      case 'servo': a.tone(240, 2.2, 0.05 * vol, 'sawtooth', pos, 520); break;
      case 'hoot': a.hoot(pos, 0.7 * vol); a.screech(0.5 * vol); break;
      case 'tapeclick': a.click(); a.thud(null, 0.2 * vol); break;
      case 'door': a.door(pos, true); break;
      case 'giggle': a.giggle(pos, 0.45 * vol, 1.1); break;
      case 'growl': a.growl(pos, 0.6 * vol, 55); break;
      case 'chime': a.chime(pos, 2, 0.25 * vol); a.chime(pos, 4, 0.18 * vol); break;
      case 'squeak': a.squeak(pos, 0.25 * vol); break;
      case 'steamhiss': a.steam(pos, 2.2, 0.35 * vol); break;
      case 'click': a.click(); break;
      case 'boom': // sub-heavy cinematic hit
        a.tone(48, 2.4, 0.55 * vol, 'sine', null, 28); a.tone(96, 0.8, 0.18 * vol, 'triangle', null, 40);
        a.burst(null, 180, 1.6, 0.35 * vol, 'lowpass'); break;
      case 'riser': // rising detuned swell that resolves into whatever hit follows it
        a.tone(70, 3.2, 0.05 * vol, 'sawtooth', null, 420); a.tone(73, 3.2, 0.05 * vol, 'sawtooth', null, 440);
        a.burst(null, 2400, 3.0, 0.05 * vol, 'bandpass', 0.6); break;
      case 'whoosh': a.burst(pos, 700, 0.6, 0.18 * vol, 'bandpass', 0.7); a.burst(pos, 2600, 0.45, 0.06 * vol, 'highpass'); break;
      case 'drop': a.tone(900, 1.6, 0.05 * vol, 'sine', null, 60); break; // falling glissando
      case 'breath': a.burst(pos, 600, 1.4, 0.07 * vol, 'bandpass', 0.5); break;
      case 'knock': [0, 0.28, 0.56].forEach((d) => setTimeout(() => a.thud(pos, 0.35 * vol), d * 1000)); break;
      default: a.thud(pos, 0.4 * vol);
    }
  }

  loop(name, dur, vol = 1) {
    const a = this.g.audio, end = this.t + dur;
    const hs = [];
    let tick = null;
    switch (name) {
      case 'motor': hs.push(a.loopTone(null, 46, 0.05 * vol, 'sawtooth', 260), a.loopNoise(null, 180, 0.12 * vol, 'lowpass')); break;
      case 'steam': hs.push(a.loopNoise(null, 4500, 0.05 * vol, 'highpass')); break;
      case 'musicbox': tick = { every: 6.5, fn: () => a.musicBox(null, 0.2 * vol, 0.75, -0.3) }; break;
      case 'musicboxSlow': tick = { every: 9, fn: () => a.musicBox(null, 0.18 * vol, 0.55, -0.6) }; break;
      case 'carousel': hs.push(a.loopTone(null, 55, 0.025 * vol, 'triangle', 200)); tick = { every: 6, fn: () => a.musicBox(null, 0.16 * vol, 0.9, 0.2) }; break;
      case 'chalk': tick = { every: 0.9, fn: () => a.squeak(null, 0.12 * vol) }; break;
      case 'drone': hs.push(a.loopTone(null, 41, 0.04 * vol, 'sawtooth', 180), a.loopTone(null, 61.7, 0.02 * vol, 'sawtooth', 240)); break;
      case 'wind': hs.push(a.loopNoise(null, 420, 0.07 * vol, 'bandpass', 0.6)); break;
      case 'hum': hs.push(a.loopTone(null, 120, 0.012 * vol, 'square', 300)); break; // fluorescent mains hum
      case 'drip': tick = { every: 1.7, fn: () => a.tone(1800 + Math.random() * 600, 0.08, 0.03 * vol, 'sine', null, 900) }; break;
      case 'tick': tick = { every: 1, fn: () => a.tone(2400, 0.02, 0.035 * vol, 'square') }; break;
      case 'whisper': tick = { every: 2.3, fn: () => a.burst(null, 1600 + Math.random() * 1600, 1.2, 0.05 * vol, 'bandpass', 4) }; break;
    }
    this.loops.push({ hs: hs.filter(Boolean), end, tick, next: this.t });
  }

  fire(ev) {
    const g = this.g, L = this.level, A = ev.id ? this.actors.get(ev.id) : null;
    switch (ev.act) {
      case 'eyes': if (A) for (const e of A.m.eyes) if (e.irisMat) e.irisMat.emissiveIntensity = ev.on ? (ev.level ?? 3.5) : 0; if (ev.on && ev.sound !== false) g.audio.tone(3000, 0.05, 0.02, 'sine'); break;
      case 'hide': if (A) A.m.root.visible = false; break;
      case 'show': if (A) A.m.root.visible = true; break;
      case 'sfx': this.sfx(ev.name, ev.at, ev.vol ?? 1); break;
      case 'lamps': for (const l of L.lamps) L.setLampOn(l, ev.on); this.keyMul = ev.on ? 1 : (ev.key ?? 0.22); g.hemi.intensity = ev.on ? this.hemiLit : this.hemi0; if (ev.sound !== false) g.audio.thud(null, 0.3); break;
      case 'key': this.keyMul = ev.level ?? 1; break;
      case 'rim': this.rimMul = ev.level ?? 1; break;
      case 'light': { // tween one of def.lights: { i, to, dur }
        const pl = this.extraLights[ev.i]; if (pl) this.tweens.push({ kind: 'light', pl, a: pl.intensity, b: ev.to ?? 0, t0: this.t, dur: ev.dur || 0.01 });
        break;
      }
      case 'loop': this.loop(ev.name, ev.dur || 10, ev.vol ?? 1); break;
      case 'flicker': this.flicker = ev.dur || 1; break;
      case 'shake': this.shake = ev.amount || 0.5; break;
      case 'fear': this.fearTarget = ev.to ?? 0; if (ev.now) this.fear = this.fearTarget; break;
      case 'dof': this.dofTarget = ev.to ?? 0; if (ev.focus && g.fx) g.fx.uniforms.focus.value.set(ev.focus[0], ev.focus[1]); break;
      case 'flash': this.flash(ev.amount ?? 1, ev.dur ?? 0.4); break;
      case 'card': this.card(ev.text, ev.sub, ev.dur || 4); break;
      case 'fog': if (g.scene.fog) this.tweens.push({ kind: 'fog', a: g.scene.fog.density, b: ev.to, t0: this.t, dur: ev.dur || 2 }); break;
      case 'anim': if (A) A.state = ev.state; break;
      case 'jaw': if (A) { A.chomp = !!ev.chomp; A.jaw = ev.open ?? null; } break;
      case 'move': if (A) this.tweens.push({ kind: 'move', A, from: A.m.root.position.clone(), to: this.P(ev.to).setY(0), t0: this.t, dur: ev.dur || 2, anim: ev.anim || 'patrol', ease: ev.ease, steps: ev.steps }); break;
      case 'turn': if (A) { // rotate the whole body to face a point (or the lens)
        const r = A.m.root, f = ev.to ? this.P(ev.to) : this.cam.position;
        let y1 = Math.atan2(f.x - r.position.x, f.z - r.position.z), y0 = r.rotation.y;
        while (y1 - y0 > Math.PI) y1 -= Math.PI * 2; while (y1 - y0 < -Math.PI) y1 += Math.PI * 2;
        this.tweens.push({ kind: 'turn', A, y0, y1, t0: this.t, dur: ev.dur || 1 });
        break;
      }
      case 'head': if (A) this.tweens.push({ kind: 'head', A, y0: A.m.head.rotation.y, z0: A.m.head.rotation.z, x0: A.m.head.rotation.x, y1: ev.yaw ?? A.m.head.rotation.y, z1: ev.roll ?? A.m.head.rotation.z, x1: ev.pitch ?? A.m.head.rotation.x, t0: this.t, dur: ev.dur || 1, ticks: ev.ticks, last: -1 }); break;
      case 'sway': if (A) A.sway = ev.amount ?? 0.05; break;
      case 'teleport': if (A) {
        const p = this.P(ev.to); A.m.root.position.set(p.x, 0, p.z);
        if (ev.face) { const f = this.P(ev.face); A.m.root.rotation.y = Math.atan2(f.x - p.x, f.z - p.z); }
        else A.m.root.rotation.y = Math.atan2(this.cam.position.x - p.x, this.cam.position.z - p.z);
        if (ev.pose && A.m.nextPose) A.m.nextPose();
        A.m.root.visible = true;
      } break;
      case 'spot': {
        const key = JSON.stringify(ev.at);
        let s = this.spots.get(key);
        if (!s) {
          const p = this.P(ev.at);
          s = new THREE.SpotLight(ev.color || '#fff0d8', 0, 12, 0.42, 0.45, 1.4);
          s.position.set(p.x, L.H - 0.1, p.z); s.target.position.set(p.x, 0, p.z); s.castShadow = true; s.shadow.mapSize.set(1024, 1024);
          L.group.add(s); L.group.add(s.target);
          const cone = new THREE.Mesh(new THREE.ConeGeometry(1.3, L.H - 0.1, 32, 1, true), new THREE.MeshBasicMaterial({ color: ev.color || '#fff0d8', transparent: true, opacity: 0.05, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
          cone.position.set(p.x, (L.H - 0.1) / 2, p.z); L.group.add(cone); s.userData.cone = cone;
          this.spots.set(key, s);
        }
        s.intensity = ev.on ? (ev.power ?? 90) : 0; s.userData.cone.visible = ev.on;
        if (ev.sound !== false) { g.audio.thud(null, 0.45); g.audio.click(); }
        break;
      }
      case 'passing': this.passing = { at: this.P(ev.at), every: ev.every || 2.5, until: ev.until || 10, next: this.t, bars: [] }; break;
      case 'steam': {
        const p = this.P(ev.at); g.audio.steam(p, 2.5, 0.5);
        const n = ev.n || 10;
        for (let i = 0; i < n; i++) {
          const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex(), transparent: true, opacity: 0.0, depthWrite: false, color: ev.color || '#dfe4e8' }));
          sp.position.set(p.x + (Math.random() - 0.5) * 0.6, (ev.y ?? 0.6) + Math.random() * 0.6, p.z + (Math.random() - 0.5) * 0.6);
          L.group.add(sp);
          this.tweens.push({ kind: 'puff', sp, op: ev.op ?? 0.16, t0: this.t + i * 0.08, dur: 3.5, v: new THREE.Vector3((Math.random() - 0.5) * 0.6, 0.6 + Math.random() * 0.5, (Math.random() - 0.5) * 0.6) });
        }
        break;
      }
      case 'heartbeat': this.beatUntil = ev.until || 30; this.beatEvery = ev.every || 0.9; break;
      case 'pulse': this.pulseUntil = ev.until || 30; break;
      case 'cut': this.cut(ev.hold); break;
    }
  }

  cut(hold = 700) {
    if (this.ended) return;
    this.g.ui.fade(1, 0.04);
    this.g.audio.thud(null, 0.6);
    this.finish(hold);
  }

  skip() { if (!this.ended) { this.g.ui.fade(1, 0.35); this.finish(400); } }

  finish(delay = 0) {
    if (this.ended) return;
    this.ended = true;
    this.g.tapedeck.voice.stopAll();
    for (const l of this.loops) for (const h of l.hs) h.stop();
    this.loops = [];
    this.g.ui.clearSubs();
    this.cardSpan = null; const cc = $('cscard'); if (cc) { cc.style.opacity = 0; cc.classList.remove('on'); }
    $('cstitle')?.classList.remove('on');
    setTimeout(() => this.resolve(), delay);
  }

  update(dt) {
    if (this.ended) return;
    const g = this.g, L = this.level, prev = this.t, t = (this.t += dt);
    if (prev < 0 && t >= 0) g.ui.fade(0, this.def.fadeIn ?? 1.6);
    this.overlays(dt);
    if (t < 0) { this.place(0, dt); this.updateMotes(dt, t); g.updateLights(dt); g.ui.update(dt); return; }
    // timeline
    while (this.events.length && this.events[0].t <= t) this.fire(this.events.shift());
    while (this.lines.length && this.lines[0].t <= t) {
      const l = this.lines.shift(), id = `cs:${this.def.id}:${l.i}`, info = g.tapedeck.voice.info(id);
      const who = l.who.replace('_TORN', '').replace('_', ' ');
      const name = who === 'PA' ? 'PA' : who.charAt(0) + who.slice(1).toLowerCase();
      g.ui.sayNow(l.text, name, info ? info.dur + 0.3 : Math.max(2.5, l.text.length * 0.065));
      if (g.settings.voice !== false) g.tapedeck.voice.play(id, { vol: 1.0 });
    }
    // tweens
    this.tweens = this.tweens.filter((w) => {
      const u = Math.min(1, Math.max(0, (t - w.t0) / w.dur));
      if (t < w.t0) return true;
      if (w.kind === 'move') {
        const r = w.A.m.root;
        let e = (ease[w.ease] || ease.inout)(u);
        if (w.steps) e = Math.floor(e * w.steps) / w.steps; // stop-motion lurches
        const prevP = r.position.clone();
        r.position.lerpVectors(w.from, w.to, e);
        const dx = r.position.x - prevP.x, dz = r.position.z - prevP.z;
        if (Math.hypot(dx, dz) > 1e-4) r.rotation.y = Math.atan2(dx, dz);
        w.A.moving = u < 1; w.A.speed = w.from.distanceTo(w.to) / w.dur * 1.6; w.A.moveAnim = w.anim;
      } else if (w.kind === 'turn') {
        w.A.m.root.rotation.y = w.y0 + (w.y1 - w.y0) * ease.inout(u);
      } else if (w.kind === 'head') {
        let e = ease.inout(u);
        if (w.ticks) { const k = Math.floor(u * 6); e = k / 6; if (k !== w.last) { w.last = k; g.audio.click(); } }
        const h = w.A.m.head.rotation;
        h.y = w.y0 + (w.y1 - w.y0) * e; h.z = w.z0 + (w.z1 - w.z0) * e; h.x = w.x0 + (w.x1 - w.x0) * e;
        w.A.headHold = { y: h.y, z: h.z, x: h.x };
      } else if (w.kind === 'puff') {
        w.sp.position.addScaledVector(w.v, dt); w.sp.scale.setScalar(0.5 + u * 2.5);
        w.sp.material.opacity = Math.sin(u * Math.PI) * w.op;
        if (u >= 1) w.sp.parent && w.sp.parent.remove(w.sp);
      } else if (w.kind === 'light') {
        w.pl.intensity = w.a + (w.b - w.a) * ease.inout(u);
      } else if (w.kind === 'fog') {
        if (g.scene.fog) g.scene.fog.density = w.a + (w.b - w.a) * ease.inout(u);
      }
      return u < 1;
    });
    // actors
    for (const A of this.actors.values()) {
      const m = A.m;
      if (A.moving) m.animate(dt, t, A.speed, A.moveAnim);
      else if (A.state) m.animate(dt, t, 0, A.state);
      if (A.headHold) { m.head.rotation.y = A.headHold.y; m.head.rotation.z = A.headHold.z; m.head.rotation.x = A.headHold.x; }
      if (A.sway) m.root.rotation.z = Math.sin(t * 1.3) * A.sway;
      if (m.rig.jaw) {
        if (A.chomp) m.rig.jaw.rotation.x = 0.1 + Math.max(0, Math.sin(t * 9)) * 0.6;
        else if (A.jaw != null) m.rig.jaw.rotation.x += (A.jaw - m.rig.jaw.rotation.x) * Math.min(1, dt * 4);
      }
    }
    // lamp effects
    if (this.flicker > 0) { this.flicker -= dt; for (const l of L.lamps) l.level = Math.random() < 0.3 ? 0.05 : (this.def.lampLevel ?? 1); if (this.flicker <= 0) for (const l of L.lamps) l.level = this.def.lampLevel ?? 1; }
    if (t < this.pulseUntil) { const beat = Math.pow(Math.max(0, Math.sin(t * Math.PI / this.beatEvery)), 6); for (const l of L.lamps) l.level = 0.45 + beat * 1.0; for (const pl of this.extraLights) pl.intensity = pl.userData.base * (0.55 + beat * 0.8); }
    if (t < this.beatUntil) { this.beatT -= dt; if (this.beatT <= 0) { this.beatT = this.beatEvery; g.audio.heartbeat(0.7); } }
    // passing floors outside the elevator gate
    const ps = this.passing;
    if (ps) {
      if (t >= ps.next && t < ps.until) {
        ps.next = t + ps.every;
        const bar = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.14, 0.05), new THREE.MeshStandardMaterial({ color: '#000', emissive: '#ffcf8a', emissiveIntensity: 2.5 }));
        const lt = new THREE.PointLight('#ffcf8a', 18, 6, 2); bar.add(lt);
        const slab = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.35, 0.3), new THREE.MeshStandardMaterial({ color: '#3a3836', roughness: 0.9 }));
        slab.position.y = -0.3; bar.add(slab);
        bar.position.set(ps.at.x, -1.2, ps.at.z); L.group.add(bar); ps.bars.push(bar);
        g.audio.thud(null, 0.15);
      }
      for (const b of ps.bars) b.position.y += dt * 2.4;
      ps.bars = ps.bars.filter((b) => { if (b.position.y > 5) { L.group.remove(b); return false; } return true; });
    }
    for (const l of this.loops) {
      if (l.tick && t >= l.next && t < l.end) { l.next = t + l.tick.every; l.tick.fn(); }
      if (t >= l.end && l.hs.length) { for (const h of l.hs) h.stop(); l.hs = []; }
    }
    this.shake = Math.max(0, this.shake - dt * 0.8);
    // post: fear distortion and depth-of-field ease toward their targets
    this.fear += (this.fearTarget - this.fear) * Math.min(1, dt * 2.5);
    this.dof += (this.dofTarget - this.dof) * Math.min(1, dt * 3);
    g.fear = this.fear;
    if (g.fx) g.fx.uniforms.dof.value = this.dof;
    if (L.spinners) for (const s of L.spinners) s.rotation.y += dt * (s.userData.speed ?? 0.3);
    this.updateMotes(dt, t);
    this.place(t, dt);
    g.updateLights(dt);
    g.audio.updateListener(this.cam);
    g.ui.update(dt);
    if (t >= this.def.dur) { g.ui.fade(1, 0.8); this.finish(850); }
  }

  dispose() {
    for (const l of [this.key, this.rim]) if (l) { l.parent?.remove(l); l.dispose?.(); }
    this.key = this.rim = null;
    if (this.motes) { this.motes.parent?.remove(this.motes); this.motes.geometry.dispose(); this.motes.material.dispose(); this.motes = null; }
    if (this.hemi0 != null) this.g.hemi.intensity = this.hemi0;
    if (this.g.scene.fog && this.fog0 != null) this.g.scene.fog.density = this.fog0;
    if (this.cam.fov !== this.baseFov) { this.cam.fov = this.baseFov; this.cam.updateProjectionMatrix(); }
    this.g.fear = 0;
    const fx = this.g.fx && this.g.fx.uniforms;
    if (fx) { fx.cine.value = 0; fx.dof.value = 0; fx.flash.value = 0; fx.focus.value.set(0.5, 0.5); }
    const c = $('cscard'); if (c) { c.classList.remove('on'); c.style.opacity = 0; }
    $('cstitle')?.classList.remove('on');
    const f = $('csflash'); if (f) f.style.opacity = 0;
  }
}
