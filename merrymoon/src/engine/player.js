// First-person player: movement, stamina, crouch, flashlight battery, head-bob, noise, hiding.
import * as THREE from 'three';
import { clamp, damp } from './util.js';

const EYE = 1.62, CROUCH_EYE = 0.95;

export class Player {
  constructor(game) {
    this.game = game;
    this.pos = new THREE.Vector3();
    this.vel = new THREE.Vector3();
    this.yaw = 0; this.pitch = 0;
    this.eye = EYE;
    this.crouching = false;
    this.sprinting = false;
    this.stamina = 1;
    this.exhausted = false;
    this.battery = 1;
    this.flashOn = true;
    this.bob = 0; this.stepDist = 0;
    this.hidden = null;
    this.radius = 0.32;
    this.lean = 0;
    this.moveAmount = 0;
    this.frozen = false;
    this.busy = 0; // v1.6: seconds the hands are busy (picking up a note or tape): no walking
    this.cam = game.camera;

    // Flashlight: shadow-casting spot that lags slightly behind the view.
    const fl = (this.flashlight = new THREE.SpotLight('#fff1d6', 55, 30, 0.44, 0.5, 1.6));
    fl.castShadow = true;
    fl.shadow.mapSize.set(1024, 1024);
    fl.shadow.camera.near = 0.15; fl.shadow.camera.far = 30;
    fl.shadow.bias = -0.0004; fl.shadow.normalBias = 0.02;
    this.flTarget = new THREE.Object3D();
    fl.target = this.flTarget;
    game.scene.add(fl); game.scene.add(this.flTarget);
    this.flDir = new THREE.Vector3(0, 0, -1);
    // faint personal fill light so pitch black is still navigable
    // v1.6: no falloff (decay 0), so the hands right in front of the eye aren't blown out
    this.fill = new THREE.PointLight('#8090b0', 0.16, 5.5, 0);
    game.scene.add(this.fill);
  }

  attach(scene) {
    scene.add(this.flashlight); scene.add(this.flTarget); scene.add(this.fill);
  }

  place(x, z, yaw = 0) {
    this.pos.set(x, 0, z); this.yaw = yaw; this.pitch = 0; this.vel.set(0, 0, 0);
    this.hidden = null; this.crouching = false; this.eye = EYE; this.busy = 0;
    this.flDir.set(-Math.sin(yaw), 0, -Math.cos(yaw));
  }

  get forward() { return new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw)); }
  get noiseRadius() {
    if (this.hidden || this.moveAmount < 0.1) return 0;
    if (this.sprinting) return 16;
    if (this.crouching) return 2.2;
    return 6.5;
  }

  update(dt, input) {
    const g = this.game;
    const [mdx, mdy] = input.consumeMouse();
    const sens = 0.0022 * input.sensitivity;
    if (!this.frozen) {
      this.yaw -= mdx * sens;
      this.pitch = clamp(this.pitch - mdy * sens * (input.invert ? -1 : 1), -1.45, 1.45);
    }
    if (this.hidden) {
      const base = this.hidden.yaw;
      let d = this.yaw - base;
      while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2;
      this.yaw = base + clamp(d, -0.5, 0.5);
      this.pitch = clamp(this.pitch, -0.3, 0.3);
      this.updateCamera(dt);
      this.updateFlash(dt, input);
      this.stamina = Math.min(1, this.stamina + dt * 0.25);
      return;
    }

    // movement
    let fx = 0, fz = 0;
    this.busy = Math.max(0, this.busy - dt);
    if (!this.frozen && !this.busy) {
      if (input.down('KeyW') || input.down('ArrowUp')) fz += 1;
      if (input.down('KeyS') || input.down('ArrowDown')) fz -= 1;
      if (input.down('KeyA') || input.down('ArrowLeft')) fx -= 1;
      if (input.down('KeyD') || input.down('ArrowRight')) fx += 1;
      fx += input.moveX || 0; fz += input.moveY || 0;
    }
    const crouchKey = input.down('KeyC');
    if (crouchKey !== this.crouching) {
      // can't stand under nothing here — levels are tall enough
      this.crouching = crouchKey;
    }
    const wantSprint = (input.down('ShiftLeft') || input.down('ShiftRight')) && fz > 0 && !this.crouching;
    if (this.exhausted && this.stamina > 0.35) this.exhausted = false;
    this.sprinting = wantSprint && !this.exhausted && this.stamina > 0;
    const base = g.settings.difficulty === 'easy' ? 1.08 : 1;
    const speed = (this.sprinting ? 5.7 : this.crouching ? 1.6 : 3.1) * base;
    const len = Math.max(1, Math.hypot(fx, fz)); // analog stick can walk slower than full speed
    const fwd = this.forward;
    const right = new THREE.Vector3(-fwd.z, 0, fwd.x);
    const wish = new THREE.Vector3().addScaledVector(fwd, fz / len).addScaledVector(right, fx / len).multiplyScalar(speed);
    const accel = 12;
    this.vel.x = damp(this.vel.x, wish.x, accel, dt);
    this.vel.z = damp(this.vel.z, wish.z, accel, dt);
    const before = this.pos.clone();
    this.pos.x += this.vel.x * dt; this.pos.z += this.vel.z * dt;
    g.level.collide(this.pos, this.radius);
    g.collideDynamic(this.pos, this.radius);
    const moved = Math.hypot(this.pos.x - before.x, this.pos.z - before.z);
    this.moveAmount = moved / Math.max(dt, 1e-4) / 3.1;

    if (this.sprinting && moved > 0.001) {
      this.stamina -= dt / 5.5;
      if (this.stamina <= 0) { this.stamina = 0; this.exhausted = true; g.audio.burst(null, 900, 0.6, 0.12, 'bandpass'); }
    } else this.stamina = Math.min(1, this.stamina + dt / (this.crouching ? 4 : 6));

    // footsteps + noise
    this.stepDist += moved;
    const stride = this.sprinting ? 2.0 : this.crouching ? 1.1 : 1.5;
    if (this.stepDist > stride) {
      this.stepDist = 0;
      const surf = g.level.theme.footstep || 'hard';
      g.audio.footstep(surf, this.sprinting ? 1.4 : this.crouching ? 0.35 : 0.8);
      const r = this.noiseRadius;
      if (r > 0) g.emitNoise(this.pos, r, 'step');
    }
    this.bob += moved * (this.sprinting ? 2.4 : 2.8);
    const targetEye = this.crouching ? CROUCH_EYE : EYE;
    this.eye = damp(this.eye, targetEye, 10, dt);
    this.updateCamera(dt);
    this.updateFlash(dt, input);
  }

  updateCamera(dt) {
    const c = this.cam;
    const bobAmt = this.hidden ? 0 : Math.min(1, this.moveAmount) * (this.sprinting ? 0.06 : 0.035);
    const by = Math.sin(this.bob * 2) * bobAmt;
    const bx = Math.cos(this.bob) * bobAmt * 0.6;
    const right = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
    c.position.set(this.pos.x + right.x * bx, this.eye + by, this.pos.z + right.z * bx);
    const shake = this.game.shake || 0;
    c.rotation.order = 'YXZ';
    c.rotation.set(this.pitch + (Math.random() - 0.5) * shake * 0.05, this.yaw + (Math.random() - 0.5) * shake * 0.05, Math.sin(this.bob) * bobAmt * 0.3);
  }

  updateFlash(dt, input) {
    const g = this.game;
    if (input.hit('KeyF') && !this.frozen) {
      if (this.battery > 0) { this.flashOn = !this.flashOn; g.audio.click(); if (g.hands) g.hands.pressFlash(); }
      else g.ui.toast('Flashlight is dead — find batteries');
    }
    if (this.flashOn) {
      const drain = g.settings.difficulty === 'easy' ? 260 : 190;
      this.battery = Math.max(0, this.battery - dt / drain);
      if (this.battery <= 0) { this.flashOn = false; g.audio.click(); g.ui.toast('Flashlight battery depleted'); }
    }
    const camDir = new THREE.Vector3();
    this.cam.getWorldDirection(camDir);
    this.flDir.lerp(camDir, 1 - Math.exp(-14 * dt)).normalize();
    const fl = this.flashlight;
    const right = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
    fl.position.copy(this.cam.position).addScaledVector(right, 0.18).add(new THREE.Vector3(0, -0.15, 0));
    this.flTarget.position.copy(fl.position).add(this.flDir);
    let inten = this.flashOn ? 55 : 0;
    if (this.flashOn && this.battery < 0.15) inten *= Math.random() < 0.12 ? 0.1 : 0.6 + this.battery * 2;
    if (g.flickerFlash > 0) { g.flickerFlash -= dt; inten *= Math.random() < 0.5 ? 0.05 : 1; }
    fl.intensity = inten;
    this.fill.position.set(this.pos.x, this.eye + 0.3, this.pos.z);
  }
}
