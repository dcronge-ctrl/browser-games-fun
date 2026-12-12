// Mascot AI: patrol / investigate / chase / search, with per-mascot behaviours.
import * as THREE from 'three';
import { buildMascot } from '../mascots/models.js';
import { T } from './level.js';
import { angleDiff, clamp } from './util.js';

const PRESETS = {
  sunny: { walk: 1.6, chase: 4.9, sight: 22, fov: 1.9, hearing: 1.0, behavior: 'stalker', radius: 0.5, catchDist: 1.25, name: 'Sunny Bumbles' },
  sunnyTorn: { walk: 2.0, chase: 5.2, sight: 26, fov: 2.2, hearing: 1.2, behavior: 'stalker', radius: 0.5, catchDist: 1.35, name: 'Sunny' },
  chompsy: { walk: 2.2, chase: 5.1, sight: 18, fov: 1.7, hearing: 1.0, behavior: 'stalker', radius: 0.55, catchDist: 1.3, name: 'Chompsy' },
  lulla: { walk: 1.2, chase: 4.3, sight: 0, fov: 0, hearing: 1.7, behavior: 'blind', radius: 0.4, catchDist: 1.2, name: 'Lulla' },
  dot: { walk: 0, chase: 4.4, sight: 40, fov: 6.3, hearing: 0, behavior: 'statue', radius: 0.35, catchDist: 1.0, name: 'Dot' },
  dash: { walk: 0, chase: 4.4, sight: 40, fov: 6.3, hearing: 0, behavior: 'statue', radius: 0.35, catchDist: 1.0, name: 'Dash' },
  hoots: { walk: 1.4, chase: 4.2, sight: 15, fov: 0.75, hearing: 0.9, behavior: 'searchlight', radius: 0.5, catchDist: 1.25, name: 'Professor Hootsworth' },
};

export class Enemy {
  constructor(game, def, tile) {
    this.game = game;
    this.def = def;
    this.kind = def.kind;
    this.id = def.id || def.kind;
    this.cfg = { ...PRESETS[def.kind], ...(def.cfg || {}) };
    if (game.settings.difficulty === 'easy') { this.cfg.chase *= 0.88; this.cfg.sight *= 0.8; this.cfg.hearing *= 0.8; }
    this.model = buildMascot(def.kind);
    this.root = this.model.root;
    game.scene.add(this.root);
    this.spawnTile = tile;
    this.pos = new THREE.Vector3();
    this.yaw = def.yaw || 0;
    this.patrol = (def.patrol || '').split('').map((c) => game.level.waypoints[c]).filter(Boolean);
    this.active = def.active !== false;
    this.reset();
    if (this.cfg.behavior === 'searchlight') this.makeSearchlight();
    this.soundTimer = Math.random() * 3;
    this.stepAcc = 0;
  }

  reset(tile) {
    const t = tile || this.spawnTile;
    const c = this.game.level.center(t.x, t.z);
    this.pos.copy(c);
    this.state = this.active ? (this.patrol.length ? 'patrol' : 'idle') : 'dormant';
    this.patrolIdx = 0;
    this.path = null; this.pathGoal = null; this.repath = 0;
    this.suspicion = 0;
    this.lastSeen = null; this.lostTimer = 0; this.searchTimer = 0;
    this.speed = 0; this.stuckTimer = 0; this.lastPos = this.pos.clone();
    this.sawHide = false;
    this.root.visible = this.active || this.def.visibleDormant;
    this.root.position.copy(this.pos);
    this.root.rotation.y = this.yaw;
    this.frozen = false;
    this.wait = 0;
  }

  activate(state = 'patrol') {
    this.active = true;
    this.root.visible = true;
    this.state = this.patrol.length ? state : (state === 'patrol' ? 'idle' : state);
    if (state === 'chase') this.startChase();
  }
  deactivate() { this.active = false; this.state = 'dormant'; this.root.visible = !!this.def.visibleDormant; this.game.audio && this.chaseEnd(); }

  makeSearchlight() {
    const sl = new THREE.SpotLight('#ffe9a0', 40, 18, 0.38, 0.4, 1.4);
    const tgt = new THREE.Object3D();
    this.model.head.add(sl); this.model.head.add(tgt);
    sl.position.set(0, 0.36, 0.5); tgt.position.set(0, -0.6, 6);
    sl.target = tgt;
    this.searchlight = sl;
    const coneGeo = new THREE.ConeGeometry(Math.tan(0.38) * 9, 9, 32, 1, true);
    coneGeo.translate(0, -4.5, 0); coneGeo.rotateX(-Math.PI / 2);
    const cone = new THREE.Mesh(coneGeo, new THREE.MeshBasicMaterial({ color: '#ffe9a0', transparent: true, opacity: 0.05, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
    cone.position.set(0, 0.36, 0.5);
    cone.rotation.x = Math.atan2(0.96, 5.5); // tilt down toward the light's target
    this.model.head.add(cone);
    this.cone = cone;
  }

  get eyePos() { return new THREE.Vector3(this.pos.x, this.model.faceY || 1.8, this.pos.z); }

  facing() {
    let y = this.yaw;
    if (this.cfg.behavior === 'searchlight') y += this.model.head.rotation.y;
    return y;
  }

  // Can this enemy see the player right now?
  canSee() {
    const g = this.game, p = g.player;
    if (p.hidden || this.cfg.sight <= 0) return false;
    const dx = p.pos.x - this.pos.x, dz = p.pos.z - this.pos.z;
    const d = Math.hypot(dx, dz);
    let range = this.cfg.sight;
    if (!p.flashOn) range *= p.crouching ? 0.4 : 0.7;
    else if (p.crouching) range *= 0.85;
    if (d > range) return false;
    if (d > 2.2) {
      const ang = Math.atan2(dx, dz);
      if (Math.abs(angleDiff(this.facing(), ang)) > this.cfg.fov / 2) return false;
    }
    return g.level.los(this.pos.x, this.pos.z, p.pos.x, p.pos.z);
  }

  // Is the enemy being observed by the player (for statue-type)?
  isObserved() {
    const g = this.game, cam = g.camera;
    if (g.player.hidden) return false;
    const pts = [new THREE.Vector3(this.pos.x, 0.5, this.pos.z), new THREE.Vector3(this.pos.x, 1.3, this.pos.z)];
    for (const p of pts) {
      const v = p.clone().project(cam);
      if (v.z > 1 || Math.abs(v.x) > 1.08 || Math.abs(v.y) > 1.1) continue;
      if (g.level.los(cam.position.x, cam.position.z, this.pos.x, this.pos.z)) return true;
    }
    return false;
  }

  hear(noise) {
    if (!this.active || this.cfg.hearing <= 0 || this.state === 'dormant') return;
    const d = this.pos.distanceTo(noise.pos);
    const r = noise.radius * this.cfg.hearing;
    if (d > r) return;
    if (this.state === 'chase') { if (this.cfg.behavior === 'blind') { this.lastSeen = noise.pos.clone(); this.lostTimer = 0; } return; }
    const strong = noise.radius >= 12 || d < r * 0.4;
    if (this.cfg.behavior === 'blind' && strong && d < 9) { this.lastSeen = noise.pos.clone(); this.startChase(); return; }
    this.state = 'investigate';
    this.investigatePos = noise.pos.clone();
    this.path = null;
    this.wait = 0.4;
    this.suspicion = Math.min(0.9, this.suspicion + (strong ? 0.6 : 0.3));
    if (this.cfg.behavior === 'blind') this.game.audio.giggle(this.eyePos, 0.25, 0.7);
  }

  startChase() {
    if (this.state !== 'chase') {
      this.game.onChaseStart(this);
      const a = this.game.audio, ep = this.eyePos;
      if (this.kind === 'chompsy') a.growl(ep, 0.6, 90);
      else if (this.kind === 'hoots') a.hoot(ep, 0.6);
      else if (this.kind === 'lulla') a.giggle(ep, 0.5, 0.6);
      else if (this.kind.startsWith('sunny')) { a.growl(ep, 0.7, 50); a.giggle(ep, 0.3, 0.8); }
    }
    this.state = 'chase';
    this.lostTimer = 0;
    this.path = null;
  }
  chaseEnd() { this.game.onChaseEnd(this); }

  update(dt) {
    const g = this.game, lvl = g.level, p = g.player;
    if (!this.active) return;
    const t = g.time;
    const beh = this.cfg.behavior;
    const distP = Math.hypot(p.pos.x - this.pos.x, p.pos.z - this.pos.z);
    let moveTarget = null, speed = 0;

    if (beh === 'statue') {
      const seen = this.isObserved();
      if (seen) {
        if (!this.frozen) { this.frozen = true; this.model.nextPose && this.model.nextPose(); g.audio.porcelain(this.eyePos, 0.35); }
        this.speed = 0;
        this.model.animate(dt, t, 0, 'frozen');
        this.syncRoot(dt);
        return;
      }
      this.frozen = false;
      if (distP < 30 && !p.hidden) { moveTarget = p.pos; speed = this.cfg.chase * (distP > 14 ? 1.4 : 1); this.state = 'chase'; }
      else if (this.patrol.length) { this.state = 'patrol'; }
      else { this.state = 'idle'; }
      if (!this.frozen && distP < this.cfg.catchDist && !p.hidden) { g.caught(this); return; }
      this.clickTimer = (this.clickTimer || 0) - dt;
      if (speed > 0 && this.clickTimer < 0) { this.clickTimer = 0.28; g.audio.porcelain(this.eyePos, 0.18); }
    }

    if (beh !== 'statue') {
      // perception
      const sees = this.canSee();
      if (beh === 'blind' && !p.hidden && distP < 2.6 && !p.crouching && this.state !== 'chase') { this.lastSeen = p.pos.clone(); this.startChase(); }
      if (sees) {
        const rate = distP < 5 ? 6 : 1.6 * (1 - distP / (this.cfg.sight + 1)) + 0.7;
        this.suspicion += dt * rate * (g.settings.difficulty === 'easy' ? 0.7 : 1);
        if (this.state !== 'chase') g.ui.setDetect(this.suspicion);
        if (this.suspicion >= 1) { this.lastSeen = p.pos.clone(); this.startChase(); }
        if (this.state === 'chase') { this.lastSeen = p.pos.clone(); this.lostTimer = 0; this.lastSeenTime = t; }
      } else {
        this.suspicion = Math.max(0, this.suspicion - dt * 0.35);
      }
      if (p.hidden && this.state === 'chase') {
        if (this.sawHide === false && this.lastSeenTime && t - this.lastSeenTime < 0.9 && distP < 11) this.sawHide = p.hidden;
      }
    }

    switch (this.state) {
      case 'idle':
        speed = 0;
        if (this.def.wander) { this.state = 'search'; this.searchTimer = 9999; }
        break;
      case 'patrol': {
        if (beh === 'statue') break;
        const wp = this.patrol[this.patrolIdx % this.patrol.length];
        const c = lvl.center(wp.x, wp.z);
        if (this.wait > 0) { this.wait -= dt; break; }
        if (Math.hypot(c.x - this.pos.x, c.z - this.pos.z) < 0.6) { this.patrolIdx++; this.wait = this.def.pause ?? 1.5; this.path = null; break; }
        moveTarget = c; speed = this.cfg.walk;
        break;
      }
      case 'investigate': {
        if (this.wait > 0) { this.wait -= dt; break; }
        const c = this.investigatePos;
        if (!c || Math.hypot(c.x - this.pos.x, c.z - this.pos.z) < 0.9) { this.state = 'search'; this.searchTimer = 6; this.path = null; break; }
        moveTarget = c; speed = (this.cfg.walk + this.cfg.chase) / 2;
        if (beh === 'blind') speed = this.cfg.chase * 0.75;
        break;
      }
      case 'chase': {
        if (beh === 'statue') break;
        if (p.hidden) {
          if (this.sawHide && this.sawHide === p.hidden) {
            moveTarget = p.hidden.front; speed = this.cfg.chase;
            if (Math.hypot(p.hidden.front.x - this.pos.x, p.hidden.front.z - this.pos.z) < 1.0) { g.caught(this, true); return; }
            break;
          }
          this.lostTimer += dt * 2;
        } else {
          const sees = beh === 'blind' ? false : this.canSee();
          if (!sees) this.lostTimer += dt;
          if (beh === 'blind' && distP < 4 && !p.crouching) { this.lastSeen = p.pos.clone(); this.lostTimer = 0; }
          if (distP < this.cfg.catchDist + 0.2 && Math.abs(p.pos.y) < 1) { g.caught(this); return; }
        }
        // Chasers are relentless for a bit: they track the real position briefly after losing sight.
        const track = this.lostTimer < (beh === 'blind' ? 0.0 : 1.4) && !p.hidden;
        moveTarget = track ? p.pos : this.lastSeen;
        speed = this.cfg.chase * (this.boost || 1);
        if (this.lostTimer > (beh === 'blind' ? 3.5 : 4.5) || (!track && this.lastSeen && Math.hypot(this.lastSeen.x - this.pos.x, this.lastSeen.z - this.pos.z) < 0.8 && this.lostTimer > 1.5)) {
          this.state = 'search'; this.searchTimer = 8; this.path = null; this.sawHide = false; this.suspicion = 0.4;
          this.chaseEnd();
        }
        break;
      }
      case 'search': {
        this.searchTimer -= dt;
        if (this.searchTimer <= 0) { this.state = this.patrol.length ? 'patrol' : 'idle'; this.path = null; break; }
        if (!this.searchGoal || Math.hypot(this.searchGoal.x - this.pos.x, this.searchGoal.z - this.pos.z) < 0.8 || this.searchRetarget < 0) {
          this.searchGoal = this.randomNearby(this.lastSeen || this.pos, 4);
          this.searchRetarget = 5; this.path = null;
        }
        this.searchRetarget -= dt;
        moveTarget = this.searchGoal; speed = this.cfg.walk * 1.2;
        break;
      }
    }
    if (this.state !== 'chase' && this.chasing) this.chaseEnd();

    // Boss teleport: Sunny repositions out of sight to keep pressure on.
    if (this.def.stalk && this.state !== 'chase' && distP > 30) {
      this.stalkTimer = (this.stalkTimer || 0) + dt;
      if (this.stalkTimer > 12) { this.stalkTimer = 0; this.relocateNear(); }
    }

    // movement along path
    if (moveTarget && speed > 0) this.moveTowards(moveTarget, speed, dt);
    else this.speed = 0;
    this.model.animate(dt, t, this.speed, this.state);
    this.syncRoot(dt);
    this.sounds(dt, distP);
  }

  syncRoot() {
    this.root.position.set(this.pos.x, 0, this.pos.z);
    this.root.rotation.y = this.yaw;
  }

  moveTowards(target, speed, dt) {
    const lvl = this.game.level;
    let goalX = target.x, goalZ = target.z;
    const direct = lvl.los(this.pos.x, this.pos.z, goalX, goalZ) && Math.hypot(goalX - this.pos.x, goalZ - this.pos.z) < 14;
    let nx = goalX, nz = goalZ;
    if (!direct) {
      this.repath -= dt;
      const [gx, gz] = lvl.tileOf(goalX, goalZ);
      if (!this.path || this.repath <= 0 || !this.pathGoal || this.pathGoal.x !== gx || this.pathGoal.z !== gz) {
        const [sx, sz] = lvl.tileOf(this.pos.x, this.pos.z);
        this.path = lvl.findPath(sx, sz, gx, gz, (d) => !d.lock || d.unlocked || this.def.ignoreLocks);
        this.pathGoal = { x: gx, z: gz }; this.pathIdx = 1;
        this.repath = this.state === 'chase' ? 0.4 : 2;
        if (!this.path) { this.speed = 0; this.stuck(dt); return; }
      }
      // skip ahead while line of sight allows
      while (this.path && this.pathIdx < this.path.length - 1) {
        const n = this.path[this.pathIdx + 1];
        const c = lvl.center(n.x, n.z);
        if (lvl.los(this.pos.x, this.pos.z, c.x, c.z) && !lvl.doorAt.has(lvl.key(this.path[this.pathIdx].x, this.path[this.pathIdx].z))) this.pathIdx++;
        else break;
      }
      const step = this.path && this.path[Math.min(this.pathIdx, this.path.length - 1)];
      if (step) {
        const c = lvl.center(step.x, step.z);
        nx = c.x; nz = c.z;
        if (Math.hypot(nx - this.pos.x, nz - this.pos.z) < 0.4) this.pathIdx++;
        // open doors on the way
        const d = lvl.doorAt.get(lvl.key(step.x, step.z));
        if (d && !d.open && Math.hypot(nx - this.pos.x, nz - this.pos.z) < 2.6) this.game.openDoor(d, this.pos, this.state === 'chase');
      }
    }
    // also open a door we're standing in front of
    const dx = nx - this.pos.x, dz = nz - this.pos.z;
    const dist = Math.hypot(dx, dz);
    if (dist < 0.05) { this.speed = 0; return; }
    const targetYaw = Math.atan2(dx, dz);
    this.yaw += angleDiff(this.yaw, targetYaw) * Math.min(1, dt * 7);
    const sp = Math.min(speed, dist / dt);
    const before = this.pos.clone();
    this.pos.x += (dx / dist) * sp * dt;
    this.pos.z += (dz / dist) * sp * dt;
    lvl.collide(this.pos, this.cfg.radius * 0.8);
    this.speed = before.distanceTo(this.pos) / dt;
    this.stuck(dt);
  }

  stuck(dt) {
    this.stuckTimer += dt;
    if (this.stuckTimer > 1.5) {
      if (this.pos.distanceTo(this.lastPos) < 0.3) {
        this.path = null;
        if (this.state === 'patrol') this.patrolIdx++;
        else if (this.state === 'search') this.searchGoal = null;
        else if (this.state === 'investigate') { this.state = 'search'; this.searchTimer = 5; }
      }
      this.stuckTimer = 0; this.lastPos.copy(this.pos);
    }
  }

  randomNearby(center, radiusTiles) {
    const lvl = this.game.level;
    const [cx, cz] = lvl.tileOf(center.x, center.z);
    for (let i = 0; i < 30; i++) {
      const x = cx + Math.round((Math.random() - 0.5) * 2 * radiusTiles);
      const z = cz + Math.round((Math.random() - 0.5) * 2 * radiusTiles);
      if (!lvl.isWall(x, z) && !lvl.doorAt.has(lvl.key(x, z))) return lvl.center(x, z);
    }
    return center.clone();
  }

  relocateNear() {
    const g = this.game, lvl = g.level, p = g.player;
    const [px, pz] = lvl.tileOf(p.pos.x, p.pos.z);
    for (let i = 0; i < 60; i++) {
      const x = px + Math.round((Math.random() - 0.5) * 16);
      const z = pz + Math.round((Math.random() - 0.5) * 16);
      if (lvl.isWall(x, z) || lvl.doorAt.has(lvl.key(x, z))) continue;
      const c = lvl.center(x, z);
      const d = Math.hypot(c.x - p.pos.x, c.z - p.pos.z);
      if (d < 14 || d > 22) continue;
      if (lvl.los(p.pos.x, p.pos.z, c.x, c.z)) continue;
      if (!lvl.findPath(x, z, px, pz, (dd) => !dd.lock || dd.unlocked)) continue;
      this.pos.copy(c);
      this.state = 'search'; this.searchTimer = 10; this.lastSeen = p.pos.clone(); this.path = null;
      return;
    }
  }

  sounds(dt, distP) {
    const a = this.game.audio, ep = this.eyePos;
    this.soundTimer -= dt;
    this.stepAcc += this.speed * dt;
    if (this.kind.startsWith('sunny') || this.kind === 'hoots') {
      if (this.stepAcc > 1.3) { this.stepAcc = 0; a.thud(ep.clone().setY(0.2), this.kind === 'hoots' ? 0.25 : 0.45); }
    } else if (this.kind === 'lulla') {
      if (this.stepAcc > 1.1) { this.stepAcc = 0; a.tone(900 + Math.random() * 200, 0.05, 0.15, 'triangle', ep); }
    }
    if (this.soundTimer <= 0) {
      if (this.kind === 'chompsy') { if (this.speed > 0.2) a.squeak(ep, 0.3); this.soundTimer = this.state === 'chase' ? 0.25 : 0.7; if (Math.random() < 0.15) a.growl(ep, 0.3, 80); }
      else if (this.kind === 'lulla') { this.soundTimer = 7 + Math.random() * 5; a.musicBox(ep, 0.06, 0.7, 4); }
      else if (this.kind === 'hoots') { this.soundTimer = 6 + Math.random() * 6; a.hoot(ep, 0.35); }
      else if (this.kind.startsWith('sunny')) { this.soundTimer = 6 + Math.random() * 8; if (Math.random() < 0.6) a.giggle(ep, 0.25, 0.75); else a.growl(ep, 0.3, 55); }
      else this.soundTimer = 2;
    }
    if (this.cone) this.cone.material.opacity = this.state === 'chase' ? 0.09 : 0.05;
    // eyes glow when hunting
    const glowing = this.state === 'chase' ? 3 : this.state === 'investigate' || this.state === 'search' ? 1.0 : 0.15;
    for (const e of this.model.eyes) { if (e.irisMat && !e.glowOnly) e.irisMat.emissiveIntensity = glowing; }
  }

  dispose() { this.game.scene.remove(this.root); }
}
