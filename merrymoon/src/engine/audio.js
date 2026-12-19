// Fully synthesized audio (WebAudio): ambience, positional SFX, music box, chase music, jumpscares.
export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.volume = 0.8;
    this.musicVolume = 0.7;
    this.voiceOn = true;
    this.loops = new Set();
  }

  init() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = (this.ctx = new AC());
    this.master = ctx.createGain(); this.master.gain.value = this.volume;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14; comp.ratio.value = 4;
    this.master.connect(comp); comp.connect(ctx.destination);
    this.sfx = ctx.createGain(); this.sfx.connect(this.master);
    // music + ambience go through a ducker so recorded voices stay intelligible on small speakers
    this.duckGain = ctx.createGain(); this.duckGain.connect(this.master);
    this.music = ctx.createGain(); this.music.gain.value = this.musicVolume; this.music.connect(this.duckGain);
    this.amb = ctx.createGain(); this.amb.gain.value = 0.9; this.amb.connect(this.duckGain);
    // reverb send
    this.reverb = ctx.createConvolver();
    this.reverb.buffer = this.impulse(2.8, 2.2);
    this.revSend = ctx.createGain(); this.revSend.gain.value = 0.35;
    this.revSend.connect(this.reverb); this.reverb.connect(this.master);
    this.sfx.connect(this.revSend);
    this.noiseBuf = this.makeNoise(2);
    this.brownBuf = this.makeBrown(4);
    this.distCurve = this.makeDist(60);
  }

  setVolume(v) { this.volume = v; if (this.master) this.master.gain.value = v; }
  setMusicVolume(v) { this.musicVolume = v; if (this.music) this.music.gain.value = v; }

  duck(on) {
    if (!this.ctx || this.ducked === on) return;
    this.ducked = on;
    this.duckGain.gain.setTargetAtTime(on ? 0.3 : 1, this.ctx.currentTime, on ? 0.12 : 0.6);
  }

  impulse(sec, decay) {
    const ctx = this.ctx, len = ctx.sampleRate * sec;
    const b = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = b.getChannelData(ch);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
    }
    return b;
  }
  makeNoise(sec) {
    const ctx = this.ctx, b = ctx.createBuffer(1, ctx.sampleRate * sec, ctx.sampleRate);
    const d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return b;
  }
  makeBrown(sec) {
    const ctx = this.ctx, b = ctx.createBuffer(1, ctx.sampleRate * sec, ctx.sampleRate);
    const d = b.getChannelData(0); let last = 0;
    for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; }
    return b;
  }
  makeDist(k) {
    const n = 2048, c = new Float32Array(n);
    for (let i = 0; i < n; i++) { const x = (i * 2) / n - 1; c[i] = ((3 + k) * x * 20 * Math.PI / 180) / (Math.PI + k * Math.abs(x)); }
    return c;
  }

  get now() { return this.ctx ? this.ctx.currentTime : 0; }

  updateListener(cam) {
    if (!this.ctx) return;
    const l = this.ctx.listener, p = cam.position;
    const f = cam.getWorldDirection(this._v || (this._v = cam.position.clone()));
    const t = this.ctx.currentTime;
    if (l.positionX) {
      l.positionX.setTargetAtTime(p.x, t, 0.02); l.positionY.setTargetAtTime(p.y, t, 0.02); l.positionZ.setTargetAtTime(p.z, t, 0.02);
      l.forwardX.setTargetAtTime(f.x, t, 0.02); l.forwardY.setTargetAtTime(f.y, t, 0.02); l.forwardZ.setTargetAtTime(f.z, t, 0.02);
      l.upX.value = 0; l.upY.value = 1; l.upZ.value = 0;
    } else {
      l.setPosition(p.x, p.y, p.z); l.setOrientation(f.x, f.y, f.z, 0, 1, 0);
    }
  }

  // Output node: positional panner if pos is given.
  out(pos, vol = 1, bus) {
    const ctx = this.ctx;
    const g = ctx.createGain(); g.gain.value = vol;
    if (pos) {
      const p = ctx.createPanner();
      p.panningModel = 'HRTF'; p.distanceModel = 'inverse';
      p.refDistance = 2.5; p.rolloffFactor = 1.4; p.maxDistance = 80;
      if (p.positionX) { p.positionX.value = pos.x; p.positionY.value = pos.y; p.positionZ.value = pos.z; } else p.setPosition(pos.x, pos.y, pos.z);
      g.connect(p); p.connect(bus || this.sfx);
      g._panner = p;
    } else g.connect(bus || this.sfx);
    return g;
  }
  movePanner(g, pos) {
    const p = g && g._panner; if (!p) return;
    const t = this.ctx.currentTime;
    if (p.positionX) { p.positionX.setTargetAtTime(pos.x, t, 0.05); p.positionY.setTargetAtTime(pos.y, t, 0.05); p.positionZ.setTargetAtTime(pos.z, t, 0.05); }
    else p.setPosition(pos.x, pos.y, pos.z);
  }

  noiseSrc(buf) { const s = this.ctx.createBufferSource(); s.buffer = buf || this.noiseBuf; return s; }

  env(g, t, a, peak, d) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
  }

  // ---------- one-shots ----------
  footstep(surface = 'hard', loud = 1) {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const s = this.noiseSrc();
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = surface === 'soft' ? 380 : surface === 'metal' ? 1800 : surface === 'grass' ? 2600 : 900;
    f.Q.value = surface === 'metal' ? 6 : 1.2;
    const g = ctx.createGain(); this.env(g, t, 0.004, 0.22 * loud, 0.11);
    s.connect(f); f.connect(g); g.connect(this.out(null, 1));
    s.start(t, Math.random() * 1.5, 0.2);
    if (surface === 'metal') this.tone(140 + Math.random() * 40, 0.08, 0.04 * loud, 'triangle');
  }

  tone(freq, dur, vol = 0.2, type = 'sine', pos = null, slideTo = null, delay = 0) {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime + delay;
    const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    const g = ctx.createGain(); this.env(g, t, 0.005, vol, dur);
    o.connect(g); g.connect(this.out(pos, 1));
    o.start(t); o.stop(t + dur + 0.05);
  }

  pickup() { this.tone(660, 0.12, 0.12, 'triangle'); this.tone(990, 0.25, 0.1, 'triangle', null, null, 0.09); }
  objective() { [523, 659, 784, 1046].forEach((f, i) => this.tone(f, 0.5, 0.06, 'sine', null, null, i * 0.08)); }
  click() { this.tone(1400, 0.03, 0.08, 'square'); }
  beep(ok = true) { this.tone(ok ? 1200 : 220, ok ? 0.08 : 0.3, 0.07, ok ? 'sine' : 'sawtooth'); }
  locked() { this.tone(90, 0.08, 0.25, 'square'); this.tone(70, 0.1, 0.2, 'square', null, null, 0.09); this.thud(null, 0.3); }
  paper() { this.burst(null, 3200, 0.25, 0.08, 'highpass'); }

  burst(pos, freq, dur, vol, type = 'bandpass', q = 1) {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const s = this.noiseSrc(); const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = ctx.createGain(); this.env(g, t, 0.01, vol, dur);
    s.connect(f); f.connect(g); g.connect(this.out(pos, 1));
    s.start(t, Math.random(), dur + 0.1);
  }

  thud(pos, vol = 0.5) {
    this.tone(70, 0.3, vol, 'sine', pos, 35);
    this.burst(pos, 300, 0.2, vol * 0.5, 'lowpass');
  }

  creak(pos, vol = 0.3) {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const o = ctx.createOscillator(); o.type = 'sawtooth';
    const base = 70 + Math.random() * 60;
    o.frequency.setValueAtTime(base, t);
    for (let i = 1; i < 8; i++) o.frequency.linearRampToValueAtTime(base * (0.8 + Math.random() * 0.8), t + i * 0.08);
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = 8;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.05); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.7);
    o.connect(f); f.connect(g); g.connect(this.out(pos, 1));
    o.start(t); o.stop(t + 0.75);
  }

  door(pos, slam = false) {
    this.creak(pos, slam ? 0.4 : 0.25);
    if (slam) this.thud(pos, 0.8);
    else this.thud(pos, 0.15);
  }

  metalClank(pos, vol = 0.4) {
    [320, 517, 811, 1220].forEach((f) => this.tone(f * (0.95 + Math.random() * 0.1), 0.6 + Math.random() * 0.6, vol * 0.25, 'triangle', pos));
    this.burst(pos, 2000, 0.1, vol * 0.4);
  }

  squeak(pos, vol = 0.18) {
    const f = 1800 + Math.random() * 900;
    this.tone(f, 0.14, vol, 'square', pos, f * 1.3);
  }

  porcelain(pos, vol = 0.25) {
    this.tone(2400 + Math.random() * 1200, 0.05, vol, 'triangle', pos);
    this.tone(3800 + Math.random() * 800, 0.04, vol * 0.6, 'sine', pos, null, 0.03);
  }

  hoot(pos, vol = 0.4) {
    this.tone(420, 0.25, vol, 'sine', pos, 380);
    this.tone(400, 0.55, vol, 'sine', pos, 300, 0.3);
  }

  steam(pos, dur = 1.5, vol = 0.25) { this.burst(pos, 5000, dur, vol, 'highpass'); }

  giggle(pos, vol = 0.3, pitch = 1) {
    if (!this.ctx) return;
    for (let i = 0; i < 5; i++) {
      const f = (500 + Math.random() * 120) * pitch;
      this.tone(f, 0.09, vol, 'triangle', pos, f * 1.25, i * 0.11);
      this.tone(f * 2.01, 0.07, vol * 0.3, 'sine', pos, f * 2.4, i * 0.11);
    }
  }

  growl(pos, vol = 0.5, base = 60) {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(base, t); o.frequency.linearRampToValueAtTime(base * 0.7, t + 1.2);
    const lfo = ctx.createOscillator(); lfo.frequency.value = 22; const lg = ctx.createGain(); lg.gain.value = 18;
    lfo.connect(lg); lg.connect(o.frequency);
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 600;
    const g = ctx.createGain(); this.env(g, t, 0.15, vol, 1.1);
    o.connect(f); f.connect(g); g.connect(this.out(pos, 1));
    o.start(t); lfo.start(t); o.stop(t + 1.4); lfo.stop(t + 1.4);
  }

  // Original creepy music-box tune.
  musicBox(pos, vol = 0.22, speed = 1, detune = 0) {
    if (!this.ctx) return 0;
    const notes = [76, 72, 69, 72, 76, 77, 76, 72, 74, 71, 67, 71, 74, 76, 74, 69, 72, 69, 64, 69, 72, 74, 72, 68, 69];
    const beat = 0.32 / speed;
    notes.forEach((n, i) => {
      const f = 440 * Math.pow(2, (n - 69) / 12) * (1 + (Math.random() - 0.5) * 0.01 * (1 + detune));
      const d = i * beat * (1 + (Math.random() - 0.5) * 0.06 * detune);
      this.tone(f, 0.9, vol, 'sine', pos, null, d);
      this.tone(f * 3, 0.25, vol * 0.18, 'sine', pos, null, d);
    });
    return notes.length * beat;
  }

  chime(pos, idx = 0, vol = 0.2) {
    const scale = [72, 76, 79, 83, 84, 88];
    const f = 440 * Math.pow(2, (scale[idx % scale.length] - 69) / 12);
    this.tone(f, 1.4, vol, 'sine', pos); this.tone(f * 2.76, 0.6, vol * 0.2, 'sine', pos);
  }

  stinger(vol = 0.5) {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime;
    [0, 1, 6, 11].forEach((st) => {
      const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 220 * Math.pow(2, st / 12);
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(400, t); f.frequency.exponentialRampToValueAtTime(4000, t + 0.4);
      const g = ctx.createGain(); this.env(g, t, 0.02, vol * 0.15, 1.6);
      o.connect(f); f.connect(g); g.connect(this.music);
      o.start(t); o.stop(t + 1.8);
    });
    this.thud(null, 0.8);
  }

  screech(vol = 0.9) {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const ws = ctx.createWaveShaper(); ws.curve = this.distCurve;
    const g = ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.setValueAtTime(vol, t + 1.0); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.6);
    ws.connect(g); g.connect(this.master);
    for (let i = 0; i < 5; i++) {
      const o = ctx.createOscillator(); o.type = 'sawtooth';
      const f0 = 300 + i * 173;
      o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f0 * 2.6, t + 0.35); o.frequency.exponentialRampToValueAtTime(f0 * 1.7, t + 1.5);
      const og = ctx.createGain(); og.gain.value = 0.12;
      o.connect(og); og.connect(ws); o.start(t); o.stop(t + 1.6);
    }
    const n = this.noiseSrc(); const bf = ctx.createBiquadFilter(); bf.type = 'bandpass'; bf.Q.value = 2;
    bf.frequency.setValueAtTime(800, t); bf.frequency.exponentialRampToValueAtTime(5000, t + 0.4);
    const ng = ctx.createGain(); ng.gain.value = 0.6;
    n.connect(bf); bf.connect(ng); ng.connect(ws); n.start(t); n.stop(t + 1.6);
  }

  // ---------- loops ----------
  loopNoise(pos, freq, vol, type = 'bandpass', q = 1) {
    if (!this.ctx) return null;
    const s = this.noiseSrc(this.brownBuf); s.loop = true;
    const f = this.ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = this.out(pos, vol);
    s.connect(f); f.connect(g); s.start();
    const h = { stop: () => { try { s.stop(); } catch (e) {} this.loops.delete(h); }, gain: g, move: (p) => this.movePanner(g, p) };
    this.loops.add(h);
    return h;
  }

  loopTone(pos, freq, vol, type = 'sawtooth', lp = 400) {
    if (!this.ctx) return null;
    const o = this.ctx.createOscillator(); o.type = type; o.frequency.value = freq;
    const f = this.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lp;
    const g = this.out(pos, vol);
    o.connect(f); f.connect(g); o.start();
    const h = { stop: () => { try { o.stop(); } catch (e) {} this.loops.delete(h); }, gain: g, osc: o, move: (p) => this.movePanner(g, p) };
    this.loops.add(h);
    return h;
  }

  // Chapter ambience drone. theme: {root, noise, bright}
  startAmbience(theme = {}) {
    if (!this.ctx) return;
    this.stopAmbience();
    const ctx = this.ctx, t = ctx.currentTime;
    const root = theme.root || 55;
    const nodes = [];
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(theme.vol || 0.22, t + 3);
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = theme.bright || 300;
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.07; const lg = ctx.createGain(); lg.gain.value = (theme.bright || 300) * 0.5;
    lfo.connect(lg); lg.connect(f.frequency); lfo.start(); nodes.push(lfo);
    f.connect(g); g.connect(this.amb);
    [1, 1.498, 2.0, 1.189].forEach((m, i) => {
      const o = ctx.createOscillator(); o.type = i % 2 ? 'triangle' : 'sawtooth';
      o.frequency.value = root * m; o.detune.value = (Math.random() - 0.5) * 14;
      const og = ctx.createGain(); og.gain.value = i === 3 ? 0.08 : 0.18;
      o.connect(og); og.connect(f); o.start(); nodes.push(o);
    });
    const n = this.noiseSrc(this.brownBuf); n.loop = true;
    const nf = ctx.createBiquadFilter(); nf.type = 'bandpass'; nf.frequency.value = theme.noise || 400; nf.Q.value = 0.5;
    const ng = ctx.createGain(); ng.gain.value = theme.noiseVol || 0.25;
    n.connect(nf); nf.connect(ng); ng.connect(g); n.start(); nodes.push(n);
    this.ambNodes = { nodes, g };
  }
  stopAmbience() {
    if (!this.ambNodes) return;
    const { nodes, g } = this.ambNodes;
    const t = this.ctx.currentTime;
    g.gain.setTargetAtTime(0.0001, t, 0.5);
    setTimeout(() => nodes.forEach((n) => { try { n.stop(); } catch (e) {} }), 2500);
    this.ambNodes = null;
  }

  // Chase music: scheduled pulses with intensity 0..1
  setChase(on) {
    if (!this.ctx) return;
    if (on && !this.chase) {
      const ctx = this.ctx;
      const g = ctx.createGain(); g.gain.value = 0.0001; g.connect(this.music);
      g.gain.setTargetAtTime(0.55, ctx.currentTime, 0.3);
      const drone = ctx.createOscillator(); drone.type = 'sawtooth'; drone.frequency.value = 73.4;
      const d2 = ctx.createOscillator(); d2.type = 'sawtooth'; d2.frequency.value = 77.8;
      const df = ctx.createBiquadFilter(); df.type = 'lowpass'; df.frequency.value = 500;
      const dg = ctx.createGain(); dg.gain.value = 0.12;
      drone.connect(df); d2.connect(df); df.connect(dg); dg.connect(g); drone.start(); d2.start();
      const st = { g, drone, d2, next: ctx.currentTime + 0.05, step: 0 };
      st.timer = setInterval(() => {
        const now = ctx.currentTime;
        while (st.next < now + 0.2) {
          const tt = st.next, s = st.step % 16;
          if (s % 4 === 0 || s === 10) this.kick(tt, g);
          if (s % 2 === 1) this.hat(tt, g);
          if (s === 0 || s === 8) this.stab(tt, g, s === 0 ? 146.8 : 155.6);
          st.step++; st.next += 60 / 150 / 4 * 2;
        }
      }, 50);
      this.chase = st;
    } else if (!on && this.chase) {
      const st = this.chase; this.chase = null;
      clearInterval(st.timer);
      st.g.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.6);
      setTimeout(() => { try { st.drone.stop(); st.d2.stop(); } catch (e) {} }, 3000);
    }
  }
  kick(t, out) {
    const o = this.ctx.createOscillator(); o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.15);
    const g = this.ctx.createGain(); this.env(g, t, 0.003, 0.9, 0.22); o.connect(g); g.connect(out); o.start(t); o.stop(t + 0.3);
  }
  hat(t, out) {
    const s = this.noiseSrc(); const f = this.ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 7000;
    const g = this.ctx.createGain(); this.env(g, t, 0.002, 0.15, 0.04); s.connect(f); f.connect(g); g.connect(out); s.start(t, Math.random(), 0.08);
  }
  stab(t, out, f0) {
    [1, 1.06, 1.41].forEach((m) => {
      const o = this.ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f0 * m * 2;
      const f = this.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(3000, t); f.frequency.exponentialRampToValueAtTime(300, t + 0.4);
      const g = this.ctx.createGain(); this.env(g, t, 0.01, 0.07, 0.45); o.connect(f); f.connect(g); g.connect(out); o.start(t); o.stop(t + 0.5);
    });
  }

  heartbeat(vol = 0.5) {
    if (!this.ctx) return;
    this.tone(55, 0.18, vol, 'sine', null, 35);
    this.tone(50, 0.2, vol * 0.7, 'sine', null, 32, 0.22);
  }

  // Random distant sounds that make empty halls feel alive.
  randomAmbient(listenerPos, kind) {
    if (!this.ctx) return;
    const a = Math.random() * Math.PI * 2, d = 12 + Math.random() * 20;
    const p = { x: listenerPos.x + Math.cos(a) * d, y: 1.5, z: listenerPos.z + Math.sin(a) * d };
    const r = Math.random();
    if (r < 0.25) this.creak(p, 0.25);
    else if (r < 0.45) this.metalClank(p, 0.25);
    else if (r < 0.6) this.giggle(p, 0.12, kind === 'lulla' ? 0.7 : 1);
    else if (r < 0.75) this.thud(p, 0.3);
    else if (r < 0.85) this.musicBox(p, 0.05, 0.8, 3);
    else this.burst(p, 600, 1.2, 0.12, 'lowpass');
  }

  stopAll() {
    for (const l of [...this.loops]) l.stop();
    this.setChase(false);
    if (window.speechSynthesis) window.speechSynthesis.cancel();
  }

  speak(text, { pitch = 1, rate = 0.95 } = {}) {
    if (!this.voiceOn || !window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.pitch = pitch; u.rate = rate; u.volume = Math.min(1, this.volume + 0.1);
      window.speechSynthesis.speak(u);
    } catch (e) { /* speech not available */ }
  }
}
