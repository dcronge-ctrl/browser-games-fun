// v1.3 in-engine cutscene player. Builds a small set with the normal level builder (so it gets the
// same walls, architecture, lamps and post-processing as gameplay), then runs a timeline of camera
// shots, voiced lines and scripted events on mascot actors. See chapters/cutscenes.js for the data.
import * as THREE from 'three';
import { T } from './level.js';
import { buildMascot } from '../mascots/models.js';
import { makeProp } from './props.js';

const ease = {
  inout: (u) => u * u * (3 - 2 * u),
  in: (u) => u * u,
  out: (u) => 1 - (1 - u) * (1 - u),
  linear: (u) => u,
};

let _puff;
function puffTex() {
  if (_puff) return _puff;
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,0.8)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  return (_puff = new THREE.CanvasTexture(c));
}

export class Cutscene {
  constructor(game, def) {
    this.g = game; this.def = def; this.t = 0;
    this.level = game.level;
    this.actors = new Map();
    this.tweens = [];
    this.loops = [];
    this.spots = new Map();
    this.events = [...(def.events || [])].sort((a, b) => a.t - b.t);
    this.lines = (def.lines || []).map((l, i) => ({ ...l, i }));
    this.ended = false;
    this.done = new Promise((r) => (this.resolve = r));
    this.cam = game.camera;
    this.baseFov = this.cam.fov;
    this.shake = 0;
    this.flicker = 0;
    this.pulseUntil = 0; this.beatUntil = 0; this.beatT = 0;
    this.setup();
  }

  P(spec) {
    const L = this.level;
    if (typeof spec === 'string') { const w = L.waypoints[spec]; return new THREE.Vector3((w.x + 0.5) * T, 1.6, (w.z + 0.5) * T); }
    if (typeof spec[0] === 'string') {
      const w = L.waypoints[spec[0]];
      return new THREE.Vector3((w.x + 0.5 + (spec[2] || 0)) * T, spec[1] ?? 1.6, (w.z + 0.5 + (spec[3] || 0)) * T);
    }
    return new THREE.Vector3(spec[0] * T, spec[1], spec[2] * T);
  }

  setup() {
    const g = this.g, L = this.level, d = this.def;
    for (const l of L.lamps) l.level = d.lampLevel ?? 1;
    for (const p of d.props || []) {
      const { obj } = makeProp(p.prop, p.opts || {}, L.rnd);
      const at = this.P(p.at); obj.position.set(at.x, 0, at.z); obj.rotation.y = p.yaw || 0;
      L.group.add(obj);
      if (obj.userData.spin) (L.spinners || (L.spinners = [])).push(obj.userData.spin);
    }
    this.extraLights = [];
    for (const l of d.lights || []) {
      const pl = new THREE.PointLight(l.color || '#ffd9a0', l.intensity || 20, l.dist || 12, 2);
      pl.position.copy(this.P(l.at)); if (Array.isArray(l.at) && typeof l.at[0] !== 'string') pl.position.y = l.at[1];
      L.group.add(pl); this.extraLights.push(pl);
    }
    for (const a of d.actors || []) {
      const m = buildMascot(a.kind);
      const at = this.P(a.at);
      m.root.position.set(at.x, 0, at.z);
      if (a.face) { const f = this.P(a.face); m.root.rotation.y = Math.atan2(f.x - at.x, f.z - at.z); } else m.root.rotation.y = a.yaw || 0;
      m.animate(0.016, 0, 0, 'idle');
      for (const e of m.eyes) if (e.irisMat) e.irisMat.emissiveIntensity = 0;
      L.group.add(m.root);
      this.actors.set(a.id, { m, state: null, chomp: false, jaw: null });
    }
    // cinematic key: a soft warm light riding just above/behind the lens so faces and silhouettes read
    this.key = new THREE.PointLight(d.keyColor || '#ffe2bf', d.key ?? 7, 11, 1.6);
    this.keyBase = this.key.intensity; this.keyMul = 1;
    g.scene.add(this.key);
    this.hemi0 = g.hemi.intensity; g.hemi.intensity = Math.max(this.hemi0 * 2.6, 0.3);
    // no flashlight / fill in cinematics unless asked
    g.player.flashOn = !!d.flashlight;
    g.player.flashlight.intensity = d.flashlight ? 40 : 0;
    g.player.fill.intensity = 0;
    // preload every voiced line so they land on cue
    this.voiceReady = g.tapedeck.voice.preload(this.lines.map((l) => `cs:${d.id}:${l.i}`));
    this.place(0);
  }

  // camera from the active shot
  place(t) {
    const shots = this.def.shots;
    let s = shots[0];
    for (const sh of shots) if (t >= sh.t) s = sh;
    const u = Math.min(1, Math.max(0, (t - s.t) / s.dur));
    const e = (ease[s.ease] || ease.inout)(u);
    const from = this.P(s.from), to = this.P(s.to || s.from);
    const look = this.P(s.look), lookTo = this.P(s.lookTo || s.look);
    const pos = from.lerp(to, e), tgt = look.lerp(lookTo, e);
    const sh = (s.shake || 0) + this.shake;
    if (sh > 0) { pos.x += (Math.random() - 0.5) * sh * 0.04; pos.y += (Math.random() - 0.5) * sh * 0.04; }
    // slow handheld drift so locked-off shots still breathe
    pos.x += Math.sin(t * 0.7) * 0.012; pos.y += Math.sin(t * 0.9 + 1) * 0.008;
    this.cam.position.copy(pos);
    this.cam.lookAt(tgt);
    if (s.roll) this.cam.rotateZ(s.roll);
    const fov = s.fov || this.baseFov;
    if (Math.abs(this.cam.fov - fov) > 0.01) { this.cam.fov = fov; this.cam.updateProjectionMatrix(); }
    if (this.key) {
      const back = new THREE.Vector3().subVectors(pos, tgt).setY(0).normalize();
      this.key.position.set(pos.x + back.x * 0.6, pos.y + 0.5, pos.z + back.z * 0.6);
      this.key.intensity += (this.keyBase * this.keyMul - this.key.intensity) * 0.15;
    }
    this.g.player.pos.set(pos.x, 0, pos.z); // nearest-lamp light assignment follows the camera
  }

  sfx(name, at) {
    const a = this.g.audio, pos = at ? this.P(at) : null;
    switch (name) {
      case 'creak': a.creak(pos, 0.5); break;
      case 'stinger': a.stinger(0.6); break;
      case 'clank': a.metalClank(pos, 0.7); a.thud(pos, 0.6); break;
      case 'chomp': a.thud(null, 0.9); a.metalClank(null, 0.5); a.screech(0.55); break;
      case 'porcelain': a.porcelain(pos, 0.6); a.thud(null, 0.35); break;
      case 'servo': a.tone(240, 2.2, 0.05, 'sawtooth', pos, 520); break;
      case 'hoot': a.hoot(pos, 0.7); a.screech(0.5); break;
      case 'tapeclick': a.click(); a.thud(null, 0.2); break;
      default: a.thud(pos, 0.4);
    }
  }

  loop(name, dur) {
    const a = this.g.audio, end = this.t + dur;
    const hs = [];
    let tick = null;
    switch (name) {
      case 'motor': hs.push(a.loopTone(null, 46, 0.05, 'sawtooth', 260), a.loopNoise(null, 180, 0.12, 'lowpass')); break;
      case 'steam': hs.push(a.loopNoise(null, 4500, 0.05, 'highpass')); break;
      case 'musicbox': tick = { every: 6.5, fn: () => a.musicBox(null, 0.2, 0.75, -0.3) }; break;
      case 'carousel': hs.push(a.loopTone(null, 55, 0.025, 'triangle', 200)); tick = { every: 6, fn: () => a.musicBox(null, 0.16, 0.9, 0.2) }; break;
      case 'chalk': tick = { every: 0.9, fn: () => a.squeak(null, 0.12) }; break;
    }
    this.loops.push({ hs: hs.filter(Boolean), end, tick, next: this.t });
  }

  fire(ev) {
    const g = this.g, L = this.level, A = ev.id ? this.actors.get(ev.id) : null;
    switch (ev.act) {
      case 'eyes': if (A) for (const e of A.m.eyes) if (e.irisMat) e.irisMat.emissiveIntensity = ev.on ? 3.5 : 0; break;
      case 'hide': if (A) A.m.root.visible = false; break;
      case 'show': if (A) A.m.root.visible = true; break;
      case 'sfx': this.sfx(ev.name, ev.at); break;
      case 'lamps': for (const l of L.lamps) L.setLampOn(l, ev.on); this.keyMul = ev.on ? 1 : 0.22; g.hemi.intensity = ev.on ? Math.max(this.hemi0 * 2.6, 0.3) : this.hemi0; g.audio.thud(null, 0.3); break;
      case 'key': this.keyMul = ev.level ?? 1; break;
      case 'loop': this.loop(ev.name, ev.dur || 10); break;
      case 'flicker': this.flicker = ev.dur || 1; break;
      case 'shake': this.shake = ev.amount || 0.5; break;
      case 'anim': if (A) A.state = ev.state; break;
      case 'jaw': if (A) { A.chomp = !!ev.chomp; A.jaw = ev.open ?? null; } break;
      case 'move': if (A) this.tweens.push({ kind: 'move', A, from: A.m.root.position.clone(), to: this.P(ev.to).setY(0), t0: this.t, dur: ev.dur || 2, anim: ev.anim || 'patrol' }); break;
      case 'head': if (A) this.tweens.push({ kind: 'head', A, y0: A.m.head.rotation.y, z0: A.m.head.rotation.z, y1: ev.yaw ?? A.m.head.rotation.y, z1: ev.roll ?? A.m.head.rotation.z, t0: this.t, dur: ev.dur || 1, ticks: ev.ticks, last: -1 }); break;
      case 'teleport': if (A) {
        const p = this.P(ev.to); A.m.root.position.set(p.x, 0, p.z);
        A.m.root.rotation.y = Math.atan2(this.cam.position.x - p.x, this.cam.position.z - p.z);
        if (ev.pose && A.m.nextPose) A.m.nextPose();
        A.m.root.visible = true;
      } break;
      case 'spot': {
        const key = JSON.stringify(ev.at);
        let s = this.spots.get(key);
        if (!s) {
          const p = this.P(ev.at);
          s = new THREE.SpotLight('#fff0d8', 0, 12, 0.42, 0.45, 1.4);
          s.position.set(p.x, L.H - 0.1, p.z); s.target.position.set(p.x, 0, p.z); s.castShadow = true; s.shadow.mapSize.set(1024, 1024);
          L.group.add(s); L.group.add(s.target);
          const cone = new THREE.Mesh(new THREE.ConeGeometry(1.3, L.H - 0.1, 32, 1, true), new THREE.MeshBasicMaterial({ color: '#fff0d8', transparent: true, opacity: 0.05, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
          cone.position.set(p.x, (L.H - 0.1) / 2, p.z); L.group.add(cone); s.userData.cone = cone;
          this.spots.set(key, s);
        }
        s.intensity = ev.on ? 90 : 0; s.userData.cone.visible = ev.on;
        g.audio.thud(null, 0.45); g.audio.click();
        break;
      }
      case 'passing': this.passing = { at: this.P(ev.at), every: ev.every || 2.5, until: ev.until || 10, next: this.t, bars: [] }; break;
      case 'steam': {
        const p = this.P(ev.at); g.audio.steam(p, 2.5, 0.5);
        for (let i = 0; i < 10; i++) {
          const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex(), transparent: true, opacity: 0.0, depthWrite: false, color: '#dfe4e8' }));
          sp.position.set(p.x + (Math.random() - 0.5) * 0.6, 0.6 + Math.random() * 0.6, p.z + (Math.random() - 0.5) * 0.6);
          L.group.add(sp);
          this.tweens.push({ kind: 'puff', sp, t0: this.t + i * 0.08, dur: 3.5, v: new THREE.Vector3((Math.random() - 0.5) * 0.6, 0.6 + Math.random() * 0.5, (Math.random() - 0.5) * 0.6) });
        }
        break;
      }
      case 'heartbeat': this.beatUntil = ev.until || 30; break;
      case 'pulse': this.pulseUntil = ev.until || 30; break;
      case 'cut': this.cut(); break;
    }
  }

  cut() {
    if (this.ended) return;
    this.g.ui.fade(1, 0.04);
    this.g.audio.thud(null, 0.6);
    this.finish(700);
  }

  skip() { if (!this.ended) { this.g.ui.fade(1, 0.35); this.finish(400); } }

  finish(delay = 0) {
    if (this.ended) return;
    this.ended = true;
    this.g.tapedeck.voice.stopAll();
    for (const l of this.loops) for (const h of l.hs) h.stop();
    this.loops = [];
    this.g.ui.clearSubs();
    setTimeout(() => this.resolve(), delay);
  }

  update(dt) {
    if (this.ended) return;
    const g = this.g, L = this.level, t = (this.t += dt);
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
        const r = w.A.m.root, e = ease.inout(u);
        const prev = r.position.clone();
        r.position.lerpVectors(w.from, w.to, e);
        const dx = r.position.x - prev.x, dz = r.position.z - prev.z;
        if (Math.hypot(dx, dz) > 1e-4) r.rotation.y = Math.atan2(dx, dz);
        w.A.moving = u < 1; w.A.speed = w.from.distanceTo(w.to) / w.dur * 1.6; w.A.moveAnim = w.anim;
      } else if (w.kind === 'head') {
        let e = ease.inout(u);
        if (w.ticks) { const k = Math.floor(u * 6); e = k / 6; if (k !== w.last) { w.last = k; g.audio.click(); } }
        w.A.m.head.rotation.y = w.y0 + (w.y1 - w.y0) * e; w.A.m.head.rotation.z = w.z0 + (w.z1 - w.z0) * e;
        w.A.headHold = { y: w.A.m.head.rotation.y, z: w.A.m.head.rotation.z };
      } else if (w.kind === 'puff') {
        w.sp.position.addScaledVector(w.v, dt); w.sp.scale.setScalar(0.5 + u * 2.5);
        w.sp.material.opacity = Math.sin(u * Math.PI) * 0.16;
        if (u >= 1) w.sp.parent && w.sp.parent.remove(w.sp);
      }
      return u < 1;
    });
    // actors
    for (const A of this.actors.values()) {
      const m = A.m;
      if (A.moving) m.animate(dt, t, A.speed, A.moveAnim);
      else if (A.state) m.animate(dt, t, 0, A.state);
      if (A.headHold) { m.head.rotation.y = A.headHold.y; m.head.rotation.z = A.headHold.z; }
      if (m.rig.jaw) {
        if (A.chomp) m.rig.jaw.rotation.x = 0.1 + Math.max(0, Math.sin(t * 9)) * 0.6;
        else if (A.jaw != null) m.rig.jaw.rotation.x += (A.jaw - m.rig.jaw.rotation.x) * Math.min(1, dt * 4);
      }
    }
    // lamp effects
    if (this.flicker > 0) { this.flicker -= dt; for (const l of L.lamps) l.level = Math.random() < 0.3 ? 0.05 : (this.def.lampLevel ?? 1); if (this.flicker <= 0) for (const l of L.lamps) l.level = this.def.lampLevel ?? 1; }
    if (t < this.pulseUntil) { const beat = Math.pow(Math.max(0, Math.sin(t * Math.PI / 0.9)), 6); for (const l of L.lamps) l.level = 0.45 + beat * 1.0; }
    if (t < this.beatUntil) { this.beatT -= dt; if (this.beatT <= 0) { this.beatT = 0.9; g.audio.heartbeat(0.7); } }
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
    if (L.spinners) for (const s of L.spinners) s.rotation.y += dt * (s.userData.speed ?? 0.3);
    this.place(t);
    g.updateLights(dt);
    g.audio.updateListener(this.cam);
    g.ui.update(dt);
    if (t >= this.def.dur) { g.ui.fade(1, 0.8); this.finish(850); }
  }

  dispose() {
    if (this.key) { this.key.parent?.remove(this.key); this.key.dispose?.(); this.key = null; }
    if (this.hemi0 != null) this.g.hemi.intensity = this.hemi0;
    if (this.cam.fov !== this.baseFov) { this.cam.fov = this.baseFov; this.cam.updateProjectionMatrix(); }
  }
}
