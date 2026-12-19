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

// How each mascot scouts: head range (rad), head turn speed, body turn speed in place, and style.
//  ratchet = owl head snaps round in jerky steps; tilt = blind Lulla cocks her head to listen;
//  jitter = torn Sunny's servos twitch.
const SCOUT = {
  sunny: { range: 1.05, look: 3.2, turn: 2.6 },
  sunnyTorn: { range: 1.15, look: 4.2, turn: 3.0, jitter: true },
  chompsy: { range: 0.85, look: 4.5, turn: 3.4, sniff: true },
  lulla: { range: 0.75, look: 1.8, turn: 1.8, tilt: true },
  hoots: { range: 1.75, look: 10, turn: 2.2, ratchet: true },
};
const rand = (a, b) => a + Math.random() * (b - a);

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
    this.scout = SCOUT[this.kind] || null;
  }

  // ---------------------------------------------------------------- scouting body language
  // `pose` is what the model renders (head look, crouch, lean); `aim` is where the brain wants it.
  resetPose() {
    this.pose = { lookYaw: 0, lookPitch: 0, lookRoll: 0, crouch: 0, lean: 0, sniff: false };
    this.aim = { yaw: 0, pitch: 0, roll: 0, crouch: 0, lean: 0 };
    this.scan = null; this.glanceTimer = rand(4, 10); this.curSpeed = 0; this.ratchetT = 0;
    this.arrived = false; this.turning = false;
  }

  // Look around: a few held head positions over `dur` seconds.
  startScan(dur, { listen = false } = {}) {
    const sc = this.scout; if (!sc) return;
    const r = sc.range, side = Math.random() < 0.5 ? -1 : 1;
    let keys;
    if (listen) {
      // freeze, cock the head, look down at where the sound came from, then a slow sweep
      keys = [{ yaw: this.aim.yaw * 0.5, pitch: 0.28, roll: side * 0.32, hold: dur * 0.45, crouch: 0.32, sniff: true },
        { yaw: side * r * 0.7, pitch: 0.08, roll: side * 0.12, hold: dur * 0.3, crouch: 0.2 },
        { yaw: -side * r * 0.6, pitch: 0.05, roll: 0, hold: dur * 0.25, crouch: 0.12 }];
    } else if (dur < 2.2) {
      keys = [{ yaw: side * r * rand(0.6, 1), pitch: rand(-0.05, 0.1), hold: dur * 0.55 }, { yaw: 0, pitch: 0, hold: dur * 0.45 }];
    } else {
      keys = [{ yaw: side * r * rand(0.75, 1), pitch: rand(-0.05, 0.08), hold: dur * 0.34 },
        { yaw: -side * r * rand(0.75, 1), pitch: rand(0, 0.12), hold: dur * 0.38 },
        { yaw: 0, pitch: 0, hold: dur * 0.28 }];
      if (sc.ratchet && Math.random() < 0.5) keys.splice(1, 0, { yaw: side * Math.PI * 0.92, pitch: 0, hold: dur * 0.25 }); // owl: all the way round
    }
    let t = 0;
    for (const k of keys) { t += k.hold; k.end = t; }
    this.scan = { keys, t: 0 };
  }

  // Head direction relative to the body, toward a world point (clamped to the neck's range).
  lookAtWorld(pt, mul = 1) {
    if (!pt || !this.scout) return 0;
    const ang = Math.atan2(pt.x - this.pos.x, pt.z - this.pos.z);
    return clamp(angleDiff(this.yaw, ang), -this.scout.range * mul, this.scout.range * mul);
  }

  updatePose(dt, t, moving) {
    const sc = this.scout; if (!sc) return;
    const A = this.aim;
    A.crouch = 0; A.lean = 0; A.roll = 0;
    let sniff = false;
    const st = this.state;
    if (this.scan) {
      const S = this.scan; S.t += dt;
      while (S.keys.length && S.t > S.keys[0].end) S.keys.shift();
      const k = S.keys[0];
      if (!k) this.scan = null;
      else { A.yaw = k.yaw; A.pitch = k.pitch || 0; A.roll = k.roll || 0; A.crouch = k.crouch || 0; sniff = !!k.sniff; }
    }
    if (!this.scan) {
      if (st === 'chase') { A.yaw = this.lookAtWorld(this.game.player.pos, 0.6); A.pitch = 0; A.lean = 0.14; }
      else if (st === 'investigate') { A.yaw = this.lookAtWorld(this.investigatePos, 1.1); A.pitch = 0.06; A.lean = 0.08; A.crouch = 0.08; }
      else if (st === 'search') {
        // creeping sweep: low, leaning in, head panning side to side
        A.yaw = Math.sin(t * 0.85 + this.pos.x) * sc.range * 0.75; A.pitch = 0.08 + Math.sin(t * 0.5) * 0.05;
        A.crouch = 0.14; A.lean = 0.09;
      } else if (this.turning) { /* head leads the turn: set in moveTowards */ }
      else if (moving) { A.yaw *= 0.9; A.pitch = 0.04; } // eyes front while walking
      else { A.yaw *= 0.97; A.pitch *= 0.95; }
    }
    if (sc.tilt) A.roll += -A.yaw * 0.35; // Lulla turns an ear toward the sound
    // drive the visible pose toward the aim
    const P = this.pose, k = Math.min(1, dt * sc.look);
    if (sc.ratchet) {
      // owl: hold, then snap a chunk of the way (servo clicks)
      this.ratchetT -= dt;
      if (this.ratchetT <= 0 && Math.abs(A.yaw - P.lookYaw) > 0.05) {
        P.lookYaw += (A.yaw - P.lookYaw) * 0.45; this.ratchetT = 0.16;
        if (this.root.visible && this.pos.distanceTo(this.game.player.pos) < 14) this.game.audio.tone(1300, 0.02, 0.025, 'square', this.eyePos);
      }
    } else P.lookYaw += (A.yaw - P.lookYaw) * k;
    P.lookPitch += (A.pitch - P.lookPitch) * k;
    P.lookRoll += (A.roll - P.lookRoll) * Math.min(1, dt * 3);
    P.crouch += (A.crouch - P.crouch) * Math.min(1, dt * 3);
    P.lean += (A.lean - P.lean) * Math.min(1, dt * 3);
    P.sniff = sniff && !!sc.sniff;
    if (sc.jitter && Math.random() < dt * 1.4) { P.lookYaw += rand(-0.25, 0.25); P.lookRoll += rand(-0.2, 0.2); } // twitchy servos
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
    this.resetPose();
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

  // Where it's actually looking: the head leads (scanning matters, the player can slip past a
  // mascot looking the other way).
  facing() {
    if (this.cfg.behavior === 'searchlight') return this.yaw + this.model.head.rotation.y;
    return this.yaw + (this.pose ? this.pose.lookYaw * 0.85 : 0);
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
    this.wait = 0.4 + Math.random() * 0.3; // freeze, head snaps toward the sound, then go
    this.arrived = false; this.scan = null;
    if (this.scout) { this.aim.yaw = this.lookAtWorld(noise.pos, 1.2); this.pose.lookYaw += (this.aim.yaw - this.pose.lookYaw) * 0.6; }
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
        this.glanceTimer -= dt;
        if (this.glanceTimer <= 0 && !this.scan) { this.startScan(rand(2.5, 4)); this.glanceTimer = rand(5, 9); }
        break;
      case 'patrol': {
        if (beh === 'statue') break;
        const wp = this.patrol[this.patrolIdx % this.patrol.length];
        const c = lvl.center(wp.x, wp.z);
        if (this.wait > 0) { this.wait -= dt; break; }
        if (Math.hypot(c.x - this.pos.x, c.z - this.pos.z) < 0.6) {
          this.patrolIdx++; this.path = null;
          // stop and look the room over (a little longer than before so the scan reads)
          this.wait = Math.max(this.def.pause ?? 1.5, 0) * 1.4 + 0.6;
          if (this.wait > 1.2) this.startScan(this.wait);
          break;
        }
        moveTarget = c; speed = this.cfg.walk;
        // now and then a glance to the side mid-stride (slows down while looking)
        this.glanceTimer -= dt;
        if (this.glanceTimer <= 0 && !this.scan) { this.startScan(rand(1.2, 1.8)); this.glanceTimer = this.scout && this.scout.ratchet ? rand(2, 4) : rand(6, 13); } // the owl's searchlight keeps sweeping
        if (this.scan) speed *= 0.6;
        break;
      }
      case 'investigate': {
        if (this.wait > 0) { this.wait -= dt; break; }
        const c = this.investigatePos;
        if (!c || Math.hypot(c.x - this.pos.x, c.z - this.pos.z) < 0.9) {
          if (!this.arrived && this.scout) { this.arrived = true; this.wait = 2.2; this.startScan(2.2, { listen: true }); break; } // crouch and listen
          this.arrived = false;
          this.state = 'search'; this.searchTimer = 6; this.path = null; break;
        }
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
        if (this.wait > 0) { this.wait -= dt; break; }
        if (!this.searchGoal || Math.hypot(this.searchGoal.x - this.pos.x, this.searchGoal.z - this.pos.z) < 0.8 || this.searchRetarget < 0) {
          const reached = this.searchGoal && this.searchRetarget >= 0;
          this.searchGoal = this.randomNearby(this.lastSeen || this.pos, 4);
          this.searchRetarget = 5; this.path = null;
          if (reached && Math.random() < 0.7) { this.wait = rand(1.4, 2.2); this.startScan(this.wait); break; }
        }
        this.searchRetarget -= dt;
        moveTarget = this.searchGoal; speed = this.cfg.walk * 1.1;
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
    this.turning = false;
    if (moveTarget && speed > 0) this.moveTowards(moveTarget, speed, dt);
    else { this.speed = 0; this.curSpeed *= Math.max(0, 1 - dt * 6); }
    this.updatePose(dt, t, this.speed > 0.2);
    this.model.animate(dt, t, this.turning ? Math.max(this.speed, 0.7) : this.speed, this.state, this.scout ? this.pose : null);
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
    const direct = lvl.los(this.pos.x, this.pos.z, goalX, goalZ) && Math.hypot(goalX - this.pos.x, goalZ - this.pos.z) < 14 && lvl.walkClear(this.pos.x, this.pos.z, goalX, goalZ);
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
        if (lvl.los(this.pos.x, this.pos.z, c.x, c.z) && lvl.walkClear(this.pos.x, this.pos.z, c.x, c.z) && !lvl.doorAt.has(lvl.key(this.path[this.pathIdx].x, this.path[this.pathIdx].z))) this.pathIdx++;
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
    const diff = angleDiff(this.yaw, targetYaw);
    const chase = this.state === 'chase';
    if (this.scout && !chase && Math.abs(diff) > 1.15) {
      // big turn: stop, look first, then shuffle round on the spot
      this.turning = true;
      this.aim.yaw = clamp(diff, -this.scout.range, this.scout.range);
      this.yaw += Math.sign(diff) * Math.min(Math.abs(diff), this.scout.turn * dt);
      this.curSpeed *= Math.max(0, 1 - dt * 8);
      this.speed = 0;
      return; // (not "stuck": turning on the spot is deliberate)
    }
    this.yaw += diff * Math.min(1, dt * (chase ? 7 : 4));
    // ease in/out of walking instead of starting at full speed
    this.curSpeed += (speed - this.curSpeed) * Math.min(1, dt * (chase ? 6 : 2.2));
    const sp = Math.min(this.scout ? Math.max(0.3, this.curSpeed) : speed, dist / dt);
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
      if (!lvl.isWall(x, z) && !lvl.doorAt.has(lvl.key(x, z)) && !lvl.blocked.has(lvl.key(x, z))) return lvl.center(x, z);
    }
    return center.clone();
  }

  relocateNear() {
    const g = this.game, lvl = g.level, p = g.player;
    const [px, pz] = lvl.tileOf(p.pos.x, p.pos.z);
    for (let i = 0; i < 60; i++) {
      const x = px + Math.round((Math.random() - 0.5) * 16);
      const z = pz + Math.round((Math.random() - 0.5) * 16);
      if (lvl.isWall(x, z) || lvl.doorAt.has(lvl.key(x, z)) || lvl.blocked.has(lvl.key(x, z))) continue;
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
