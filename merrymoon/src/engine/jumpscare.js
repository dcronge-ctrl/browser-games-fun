// v1.3 jumpscare sequences. Each mascot gets its own choreography on a shared beat:
//   wind-up (it is suddenly *there*, eyes flaring) -> lunge (ease-out-back into your face, FOV punch,
//   screech + a voiced bark) -> thrash (mascot-specific motion, camera shake/roll, red pulses)
//   -> hard cut to black.
import * as THREE from 'three';
import { BARKS } from '../chapters/barks.js';

const backOut = (u) => { const c = 2.2; return 1 + (c + 1) * Math.pow(u - 1, 3) + c * Math.pow(u - 1, 2); };
const clamp01 = (x) => Math.max(0, Math.min(1, x));

// per-kind tuning: start distance, end distance, total length, face height multiplier
const CFG = { // d0/d1 = start/final root distance (m); heads sit forward of the root on most rigs
  sunny: { d0: 1.9, d1: 1.36, len: 1.75 },
  sunnyTorn: { d0: 2.0, d1: 1.42, len: 1.9 },
  chompsy: { d0: 2.1, d1: 1.3, len: 1.7 },
  lulla: { d0: 2.0, d1: 1.12, len: 2.0 },
  dot: { d0: 2.6, d1: 0.62, len: 1.6 },
  dash: { d0: 2.6, d1: 0.62, len: 1.6 },
  hoots: { d0: 1.9, d1: 1.2, len: 2.1 },
};

export class Jumpscare {
  constructor(game, enemy) {
    this.g = game; this.e = enemy; this.t = 0; this.done = false;
    const p = game.player, kind = enemy.kind;
    this.kind = kind;
    this.cfg = CFG[kind] || CFG.sunny;
    const toE = new THREE.Vector3(enemy.pos.x - p.pos.x, 0, enemy.pos.z - p.pos.z);
    if (toE.lengthSq() < 1e-4) toE.copy(p.forward).setY(0);
    toE.normalize();
    this.dir = toE;
    this.origin = p.pos.clone();
    this.yaw = Math.atan2(-toE.x, -toE.z);
    enemy.yaw = this.yaw;
    this.baseFov = game.camera.fov;
    this.roll = 0;
    this.m = enemy.model;
    this.head = this.m.head;
    this.rig = this.m.rig || {};
    this.headY0 = kind === 'hoots' ? Math.PI : 0; // owl starts looking the wrong way, then snaps round
    this.nextPose = 0;
    this.barked = false;
    // tall mascots stoop down to the player's eye line as they lunge (legs drop out of frame)
    this.sink = Math.max(0, (this.m.faceY || 1.8) - 1.7);
    this.stoop = 0;
    this.m.root.rotation.order = 'YXZ';
    this.place(this.cfg.d0);
    for (const ey of this.m.eyes) if (ey.irisMat) ey.irisMat.emissiveIntensity = 0;
    // preload a bark so it lands on the lunge
    const lines = BARKS[kind] || [];
    this.barkIdx = Math.floor(Math.random() * Math.max(1, lines.length));
    this.barkLine = lines[this.barkIdx];
    if (this.barkLine) game.tapedeck.voice.buffer(`bark:${kind}:${this.barkIdx}`);
    // lighting: kill the flashlight glare at point-blank range, under-light the face instead
    this.flash0 = p.flashlight.intensity; this.fill0 = p.fill.intensity;
    this.under = new THREE.PointLight(kind === 'lulla' ? '#c8a0ff' : '#ffb27a', 0, 3.2, 1.5);
    game.scene.add(this.under);
    game.audio.thud(null, 0.5);
  }

  place(d) {
    const e = this.e, o = this.origin, dir = this.dir;
    e.pos.set(o.x + dir.x * d, 0, o.z + dir.z * d);
    e.root.position.set(e.pos.x, -this.sink * this.stoop, e.pos.z);
    e.root.rotation.y = this.yaw;
    e.root.rotation.x = 0.05 * this.stoop;
  }

  lunge() {
    const g = this.g, a = g.audio, k = this.kind;
    a.screech(0.95);
    g.ui.flashRed();
    g.shake = 1.4; g.hurt = 0.6;
    if (k === 'chompsy') a.growl(null, 0.9, 70);
    else if (k === 'hoots') a.hoot(null, 0.9);
    else if (k === 'lulla') a.giggle(null, 0.6, 0.5);
    else if (k === 'dot' || k === 'dash') { a.porcelain(null, 0.8); a.musicBox(null, 0.25, 2.2, -0.8); }
    else a.growl(null, 0.8, 50);
    if (this.barkLine && g.settings.voice !== false) {
      g.tapedeck.voice.play(`bark:${k}:${this.barkIdx}`, { vol: 1.25 });
    }
    if (this.barkLine) g.ui.say(this.barkLine.text, this.barkLine.who === 'SUNNY_TORN' ? 'Sunny' : this.barkLine.who.charAt(0) + this.barkLine.who.slice(1).toLowerCase(), 1.6);
  }

  update(dt) {
    const g = this.g, p = g.player, e = this.e, m = this.m, rig = this.rig, k = this.kind, c = this.cfg;
    this.t += dt;
    const t = this.t;
    const tWind = k === 'dot' || k === 'dash' ? 0.32 : 0.16, tLunge = 0.24;
    const u = clamp01((t - tWind) / tLunge);
    if (t >= tWind && !this.lunged) { this.lunged = true; this.lunge(); }

    // distance: dolls approach in jerky steps (they only move between "frames"), others lunge
    let d;
    if (k === 'dot' || k === 'dash') {
      const steps = 4, s = Math.min(steps, Math.floor(t / 0.08));
      d = c.d0 + (c.d1 - c.d0) * (s / steps);
    } else d = c.d0 + (c.d1 - c.d0) * backOut(u);
    // after the lunge, a slow push closer
    if (u >= 1) d -= Math.min(0.12, (t - tWind - tLunge) * 0.1);
    this.stoop = Math.min(1, u * 1.3);
    this.place(d);

    // ---------- per-mascot motion
    m.animate(dt, g.time * 3, 0, 'chase');
    const thrash = u >= 1 ? 1 : u;
    for (const ey of m.eyes) if (ey.irisMat) ey.irisMat.emissiveIntensity = t < tWind ? t / tWind * 2 : 4 + Math.sin(t * 40) * 1.5;
    if (k === 'sunny' || k === 'sunnyTorn') {
      if (rig.armL) { rig.armL.rotation.x = -2.5 * thrash + Math.sin(t * 22) * 0.15; rig.armL.rotation.z = 0.5 * thrash; }
      if (rig.armR) { rig.armR.rotation.x = -2.5 * thrash + Math.cos(t * 22) * 0.15; rig.armR.rotation.z = -0.5 * thrash; }
      if (rig.jaw) rig.jaw.rotation.x = 0.15 + thrash * (0.45 + Math.abs(Math.sin(t * 26)) * 0.4);
      if (this.head) { this.head.rotation.z = Math.sin(t * 17) * 0.12 * thrash + (k === 'sunnyTorn' ? 0.35 * thrash : 0); this.head.rotation.x = 0.18 * thrash; }
    } else if (k === 'chompsy') {
      // jaw gapes wide... then SNAPS shut
      if (rig.jaw) {
        const snapT = tWind + tLunge + 0.55;
        rig.jaw.rotation.x = t < snapT ? 0.1 + thrash * 1.05 + Math.sin(t * 30) * 0.03 : (t < snapT + 0.07 ? 0 : 0.25 + Math.abs(Math.sin(t * 14)) * 0.5);
        if (t >= snapT && !this.snapped) { this.snapped = true; g.audio.metalClank(null, 0.9); g.audio.thud(null, 0.8); g.shake = 2.2; g.ui.flashRed(); }
      }
      if (this.head) this.head.rotation.x = -0.25 * thrash;
      if (rig.body) rig.body.rotation.z = Math.sin(t * 25) * 0.08 * thrash;
    } else if (k === 'lulla') {
      for (const w of rig.wings || []) w.rotation.y = w.userData.base + w.userData.sx * (1.15 * thrash + Math.sin(t * 30) * 0.08);
      if (this.head) {
        // the head keeps turning, too far
        this.head.rotation.z = thrash * Math.min(2.4, (t - tWind) * 2.2) + Math.sin(t * 25) * 0.05;
        this.head.rotation.y = Math.sin(t * 3) * 0.2;
        this.head.rotation.x = 0.25 * thrash;
      }
      if (rig.armL) rig.armL.rotation.x = -2.0 * thrash;
      if (rig.armR) rig.armR.rotation.x = -2.0 * thrash;
    } else if (k === 'dot' || k === 'dash') {
      if (t >= this.nextPose && m.nextPose) {
        m.nextPose(); this.nextPose = t + (t < tWind + tLunge ? 0.08 : 0.13);
        // keep the porcelain face clear: arms snap to reaching / flung-wide shapes
        const r = Math.random();
        if (rig.armL) rig.armL.rotation.set(-1.3 - r * 0.6, 0, 0.6 + r * 0.6);
        if (rig.armR) rig.armR.rotation.set(-1.9 + r * 0.6, 0, -0.6 - (1 - r) * 0.6);
        g.audio.porcelain(null, 0.25);
      }
      if (this.head) { this.head.rotation.x = -0.32; this.head.rotation.z += Math.sin(t * 50) * 0.03; }
    } else if (k === 'hoots') {
      // 180-degree head snap in ratchet ticks, then the wings flare
      if (this.head) {
        const spin = clamp01((t - tWind - 0.05) / 0.42);
        const ticks = 6, stepped = Math.floor(spin * ticks) / ticks;
        if (stepped !== this.lastTick) { this.lastTick = stepped; if (spin > 0 && spin < 1) g.audio.tone(900, 0.03, 0.08, 'square'); }
        this.head.rotation.y = this.headY0 * (1 - stepped);
        this.head.rotation.z = spin >= 1 ? Math.sin(t * 9) * 0.3 : 0;
      }
      const flare = clamp01((t - tWind - 0.5) / 0.15);
      if (rig.armL) rig.armL.rotation.z = -0.1 - 1.4 * flare + Math.sin(t * 28) * 0.1 * flare;
      if (rig.armR) rig.armR.rotation.z = 0.1 + 1.4 * flare - Math.sin(t * 28) * 0.1 * flare;
    }

    // ---------- lights
    p.flashlight.intensity = this.flash0 * (t < tWind ? 1 : 0.05 + (Math.random() < 0.1 ? 0.08 : 0));
    p.fill.intensity = this.fill0 * 0.2;
    {
      const o = this.origin, dir = this.dir;
      this.under.position.set(o.x + dir.x * 0.12, 0.9, o.z + dir.z * 0.12);
      this.under.intensity = t < tWind ? 0 : (k === 'dot' || k === 'dash' ? 0.8 : 3) * (0.85 + Math.sin(t * 31) * 0.15);
    }

    // ---------- camera: snap to the face, FOV punch, roll and shake
    const faceY = (m.faceY || 1.8) - this.sink * this.stoop - (k === 'sunny' || k === 'sunnyTorn' ? 0.22 : 0);
    p.yaw += (this.yaw - p.yaw) * Math.min(1, dt * 22);
    const look = Math.atan2(faceY - p.eye - 0.05, Math.max(0.35, d));
    p.pitch += (look - p.pitch) * Math.min(1, dt * 16);
    p.eye += (Math.min(1.62, faceY - 0.15) - p.eye) * Math.min(1, dt * 8);
    g.shake = Math.max(g.shake * Math.exp(-dt * 2.5), u >= 1 ? 0.55 : 0);
    p.updateCamera(dt);
    const punch = u > 0 ? Math.sin(Math.min(1, u * 1.2) * Math.PI) * 16 : 0;
    const fov = this.baseFov - punch + (u >= 1 ? Math.sin(t * 9) * 1.2 : 0);
    if (Math.abs(g.camera.fov - fov) > 0.05) { g.camera.fov = fov; g.camera.updateProjectionMatrix(); }
    const rollTarget = u >= 1 ? Math.sin(t * 5.5) * 0.06 + (k === 'lulla' ? 0.12 : 0) : 0;
    this.roll += (rollTarget - this.roll) * Math.min(1, dt * 10);
    g.camera.rotation.z += this.roll;
    // heartbeat red pulses
    if (u >= 1 && !this.pulsed && t > c.len * 0.6) { this.pulsed = true; g.ui.flashRed(); g.audio.heartbeat(0.9); }

    if (t >= c.len && !this.done) this.done = true;
    return this.done;
  }

  restore() {
    const g = this.g, m = this.m;
    if (g.camera.fov !== this.baseFov) { g.camera.fov = this.baseFov; g.camera.updateProjectionMatrix(); }
    if (this.head) this.head.rotation.set(0, 0, 0);
    for (const w of this.rig.wings || []) w.rotation.y = w.userData.base;
    if (m.nextPose) m.nextPose();
    else { if (this.rig.armL) this.rig.armL.rotation.set(0, 0, 0); if (this.rig.armR) this.rig.armR.rotation.set(0, 0, 0); }
    if (this.rig.body) this.rig.body.rotation.set(0, 0, 0);
    m.root.scale.setScalar(1);
    m.root.position.y = 0; m.root.rotation.x = 0;
    if (this.under) { this.under.parent?.remove(this.under); this.under.dispose?.(); this.under = null; }
    g.player.flashlight.intensity = this.flash0; g.player.fill.intensity = this.fill0;
  }
}
