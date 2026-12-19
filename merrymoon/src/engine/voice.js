// v1.3 voice playback: pre-rendered character speech (tools/voice/generate.py) decoded on demand.
// Tapes are run through a simulated cassette deck (wow & flutter, band-limiting, saturation,
// hiss and motor hum); cutscene lines and mascot barks play clean or positionally.
import VOICE from '../generated/voice.js';

export class VoiceBank {
  constructor(audio) {
    this.audio = audio;
    this.cache = new Map();
    this.active = new Set();
  }

  has(id) { return !!VOICE[id]; }
  info(id) { return VOICE[id]; }

  buffer(id) {
    if (this.cache.has(id)) return this.cache.get(id);
    const v = VOICE[id];
    if (!v || !this.audio.ctx) return Promise.resolve(null);
    const bin = atob(v.ogg), bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const p = this.audio.ctx.decodeAudioData(bytes.buffer).catch((e) => { console.warn('voice decode failed', id, e); return null; });
    this.cache.set(id, p);
    return p;
  }

  // Preload a set of clips (e.g. every line in a cutscene) so they start exactly on cue.
  preload(ids) { return Promise.all(ids.map((id) => this.buffer(id))); }

  stopAll() { for (const h of [...this.active]) h.stop(); }

  // Plays a clip. Returns a handle { stop(), get time(), dur, ended:Promise } or null.
  async play(id, { tape = false, pos = null, vol = 1, rate = 1, offset = 0 } = {}) {
    const a = this.audio, ctx = a.ctx;
    if (!ctx) return null;
    const buf = await this.buffer(id);
    if (!buf) return null;
    const t0 = ctx.currentTime + 0.05;
    const src = ctx.createBufferSource(); src.buffer = buf; src.playbackRate.value = rate;
    const nodes = [src];
    let head = src;
    if (tape) {
      // wow (slow pitch drift) + flutter (fast wobble) on the playback rate
      for (const [f, d] of [[0.55, 0.003], [7.3, 0.001]]) {
        const o = ctx.createOscillator(); o.frequency.value = f;
        const g = ctx.createGain(); g.gain.value = d;
        o.connect(g); g.connect(src.playbackRate); o.start(t0); nodes.push(o, g);
      }
      const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 110;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 6500;
      const peak = ctx.createBiquadFilter(); peak.type = 'peaking'; peak.frequency.value = 2500; peak.gain.value = 4;
      const ws = ctx.createWaveShaper(); ws.curve = softClip(); ws.oversample = '2x';
      head.connect(hp); hp.connect(peak); peak.connect(lp); lp.connect(ws); head = ws;
      nodes.push(hp, lp, peak, ws);
    }
    const out = a.out(pos, vol, pos ? a.sfx : a.master);
    head.connect(out); nodes.push(out);
    let bed = null;
    if (tape) bed = this.tapeBed(t0, (buf.duration - offset) / rate + 0.6);
    src.start(t0, offset);
    let resolve;
    const ended = new Promise((r) => (resolve = r));
    const h = {
      id, dur: buf.duration / rate, src, out, startedAt: t0, done: false, ended,
      get time() { return offset + Math.max(0, ctx.currentTime - t0) * rate; },
      stop: () => {
        if (h.done) return;
        h.done = true;
        try { src.stop(); } catch (e) { /* already stopped */ }
        if (bed) bed.stop();
        for (const n of nodes) { try { n.disconnect(); } catch (e) { /* ignore */ } }
        this.active.delete(h);
        a.duck(this.active.size > 0);
        resolve();
      },
    };
    src.onended = () => h.stop();
    this.active.add(h);
    a.duck(true);
    return h;
  }

  // Cassette noise bed: hiss + 50 Hz motor hum + occasional crackle, faded with the clip.
  tapeBed(t0, dur) {
    const a = this.audio, ctx = a.ctx;
    const n = a.noiseSrc(); n.loop = true;
    const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 3500;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.018, t0 + 0.15);
    n.connect(hp); hp.connect(g); g.connect(a.master);
    const hum = ctx.createOscillator(); hum.frequency.value = 50; hum.type = 'triangle';
    const hg = ctx.createGain(); hg.gain.value = 0.006;
    hum.connect(hg); hg.connect(a.master);
    n.start(t0); hum.start(t0);
    const end = t0 + dur;
    g.gain.setValueAtTime(0.018, end - 0.2); g.gain.exponentialRampToValueAtTime(0.0001, end);
    n.stop(end + 0.05); hum.stop(end + 0.05);
    return { stop: () => { try { n.stop(); hum.stop(); } catch (e) { /* ignore */ } } };
  }
}

let _clip;
function softClip() {
  if (_clip) return _clip;
  const n = 1024; _clip = new Float32Array(n);
  for (let i = 0; i < n; i++) { const x = (i / (n - 1)) * 2 - 1; _clip[i] = Math.tanh(x * 1.6) / Math.tanh(1.6); }
  return _clip;
}
