// v1.3 cassette player. Picking up a tape opens the deck: the tape plays through the simulated
// cassette chain with the transcript following along. Closing the deck keeps the tape playing in
// the background with subtitles (press T to stop), like a walkman clipped to your belt.
import { VoiceBank } from './voice.js';

const $ = (id) => document.getElementById(id);
const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export class TapeDeck {
  constructor(game) {
    this.game = game;
    this.voice = new VoiceBank(game.audio);
    this.cur = null; // { id, title, info, handle, seg, paused }
    this.isOpen = false;
    $('tdstop').onclick = (e) => { e.stopPropagation(); this.stop(); this.close(); };
    $('tdpause').onclick = (e) => { e.stopPropagation(); this.togglePause(); };
    $('tdclose').onclick = (e) => { e.stopPropagation(); this.close(); };
    $('tapeind').onclick = () => this.stop();
  }

  available(id) { return this.voice.has(id) && !!this.game.audio.ctx; }

  // Returns false if no recorded audio exists (caller falls back to the text/speech path).
  async play(id, title, text, { fromJournal = false } = {}) {
    if (!this.available(id)) return false;
    this.stop();
    const g = this.game, info = this.voice.info(id);
    this.cur = { id, title, info, handle: null, seg: -1, paused: false, fromJournal };
    this.lastFromJournal = fromJournal;
    this.buildTranscript(info, text);
    $('tdlabel').textContent = title;
    this.setNow(null);
    $('tdtime').textContent = `0:00 / ${fmt(info.dur)}`;
    this.open();
    g.audio.thud(null, 0.25); g.audio.click();
    const cur = this.cur;
    await new Promise((r) => setTimeout(r, 380)); // the deck's mechanism clunks in
    if (this.cur !== cur) return true;
    await this.startAt(cur, 0);
    if (!cur.handle && this.cur === cur) { this.stop(); this.close(); return false; }
    return true;
  }

  buildTranscript(info, text) {
    const box = $('tdtext'); box.innerHTML = '';
    this.lines = info.segs.map((s) => {
      const p = document.createElement('p');
      if (!s.who) { p.className = 'cue'; p.textContent = s.text; }
      else { const b = document.createElement('b'); b.textContent = s.who + ': '; p.appendChild(b); p.appendChild(document.createTextNode(s.text)); }
      box.appendChild(p);
      return p;
    });
  }

  open() {
    this.isOpen = true;
    this.game.ui.show('tapedeck', true);
    this.game.ui.modal = 'tape';
    this.game.stopPA?.();
    if (this.game.ui.subCur && this.game.ui.subCur.tape) this.game.ui.clearSubs();
    if (!(this.cur && this.cur.fromJournal)) this.game.setPaused(true, true);
    $('tapeind').classList.add('hidden');
  }

  close() {
    if (!this.isOpen) return;
    this.isOpen = false;
    this.game.ui.show('tapedeck', false);
    this.game.ui.modal = null;
    if (this.cur) {
      $('tapeind').classList.remove('hidden'); $('tapeindtitle').textContent = this.cur.title;
      // pick the caption up mid-line instead of waiting for the next one
      const c = this.cur, s = c.info.segs[c.seg];
      if (s && s.who && c.handle && !c.paused) { const left = s.t1 - c.handle.time; if (left > 0.6) this.caption(s, left + 0.2); }
    }
    if (this.cur && this.cur.fromJournal) return; // back to the journal, still paused
    if (this.lastFromJournal) { this.lastFromJournal = false; return; }
    this.game.setPaused(false, true);
  }

  togglePause() {
    const c = this.cur; if (!c || !c.handle) return;
    this.game.audio.click();
    if (!c.paused) { c.pauseAt = c.handle.time; c.paused = true; c.handle.stop(); }
    else { c.paused = false; this.startAt(c, c.pauseAt); }
    $('tdpause').textContent = c.paused ? '▶ PLAY' : '❚❚ PAUSE';
  }

  async startAt(c, offset) {
    const h = await this.voice.play(c.id, { tape: true, offset });
    if (!h) return;
    if (this.cur !== c || c.paused) { h.stop(); return; }
    c.handle = h;
    h.ended.then(() => { if (this.cur === c && !c.paused && c.handle === h && h.time >= c.info.dur - 0.3) this.finish(); });
  }

  // the big live caption in the deck
  setNow(s) {
    const el = $('tdnow');
    el.classList.toggle('cue', !!s && !s.who);
    el.querySelector('.who').textContent = s && s.who ? s.who : '';
    el.querySelector('.txt').textContent = s ? s.text : '…';
  }

  caption(s, time) {
    const ui = this.game.ui;
    ui.sayNow(s.text, s.who, time);
    ui.subCur.tape = true;
  }

  stop() {
    const c = this.cur;
    if (!c) return;
    this.cur = null;
    if (this.game.ui.subCur && this.game.ui.subCur.tape) this.game.ui.clearSubs();
    if (c.handle) c.handle.stop();
    this.game.audio.click();
    $('tapeind').classList.add('hidden');
  }

  finish() {
    this.cur = null;
    this.game.audio.click();
    $('tapeind').classList.add('hidden');
    $('tdpause').textContent = '❚❚ PAUSE';
    this.setNow({ who: '', text: '[End of tape]' });
    if (this.isOpen) { $('tdtime').textContent = 'END OF TAPE'; document.querySelector('#tapedeck .deck').classList.remove('spinning'); }
  }

  update() {
    const c = this.cur;
    const deck = document.querySelector('#tapedeck .deck');
    if (!c || !c.handle) { if (deck) deck.classList.remove('spinning'); return; }
    const t = c.paused ? c.pauseAt : c.handle.time, dur = c.info.dur;
    const u = Math.min(1, t / dur);
    if (this.isOpen) {
      deck.classList.toggle('spinning', !c.paused);
      $('tdtime').textContent = `${fmt(t)} / ${fmt(dur)}`;
      $('tdreelL').style.setProperty('--r', (34 - u * 18).toFixed(1) + 'px');
      $('tdreelR').style.setProperty('--r', (16 + u * 18).toFixed(1) + 'px');
    }
    // current transcript line → highlight (deck open) or subtitle (deck closed)
    const segs = c.info.segs;
    let k = -1;
    for (let i = 0; i < segs.length; i++) if (t >= segs[i].t0 - 0.05) k = i;
    if (k !== c.seg && k >= 0) {
      if (this.lines[c.seg]) this.lines[c.seg].classList.remove('now');
      c.seg = k;
      const el = this.lines[k];
      if (el) { el.classList.add('now'); if (this.isOpen) el.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
      const s = segs[k];
      this.setNow(s);
      if (!this.isOpen && s.who) this.caption(s, Math.max(1.5, s.t1 - s.t0 + 0.2));
    }
  }
}
