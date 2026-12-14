// DOM-based HUD, menus and modal screens.
const $ = (id) => document.getElementById(id);

export class UI {
  constructor(game) {
    this.game = game;
    this.subQueue = [];
    this.subTimer = 0;
    this.toastTimer = 0;
    this.detect = 0;
    this.modal = null;
  }

  show(id, on = true) { const e = $(id); if (e) e.classList.toggle('hidden', !on); }
  isOpen(id) { const e = $(id); return e && !e.classList.contains('hidden'); }

  setObjective(text) {
    const el = $('objective');
    el.innerHTML = text ? `<span class="obj-label">OBJECTIVE</span>${text}` : '';
    el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
  }

  prompt(text, hold = 0) {
    const el = $('prompt');
    if (!text) { el.style.opacity = 0; $('holdring').style.opacity = 0; return; }
    el.innerHTML = text; el.style.opacity = 1;
    const ring = $('holdring');
    if (hold > 0) { ring.style.opacity = 1; ring.style.setProperty('--p', Math.round(hold * 100) + '%'); }
    else ring.style.opacity = 0;
  }

  toast(text, time = 3, sub = '') {
    const el = $('toast'); el.textContent = text;
    if (sub) { const sm = document.createElement('div'); sm.className = 'toastsub'; sm.textContent = sub; el.appendChild(sm); }
    el.style.opacity = 1; this.toastTimer = time;
  }

  say(text, speaker = '', time = null, voice = null) {
    this.subQueue.push({ text, speaker, time: time || Math.max(2.5, text.length * 0.065), voice });
    if (this.subTimer <= 0) this.nextSub();
  }
  // Voiced captions are timed to audio that is already playing, so they show at once instead of
  // waiting in the queue (an interrupted unvoiced line is resumed afterwards if it had time left).
  sayNow(text, speaker = '', time = null) {
    if (this.subTimer > 1 && this.subCur && !this.subCur.now) this.subQueue.unshift({ ...this.subCur, time: this.subTimer });
    this.show1({ text, speaker, time: time || Math.max(2.5, text.length * 0.065), now: true });
  }
  show1(s) {
    const el = $('subtitle');
    this.subCur = s;
    el.innerHTML = (s.speaker ? `<b>${s.speaker}:</b> ` : '') + s.text;
    el.style.opacity = 1;
    this.subTimer = s.time;
  }
  nextSub() {
    const s = this.subQueue.shift();
    const el = $('subtitle');
    if (!s) { el.style.opacity = 0; this.subTimer = 0; this.subCur = null; return; }
    this.show1(s);
    if (s.voice) this.game.audio.speak(s.text, s.voice);
  }
  clearSubs() { this.subQueue = []; this.subTimer = 0; this.subCur = null; $('subtitle').style.opacity = 0; }

  setDetect(v) { this.detect = Math.max(this.detect, Math.min(1, v)); }

  update(dt) {
    const g = this.game, p = g.player;
    if (this.subTimer > 0) { this.subTimer -= dt; if (this.subTimer <= 0) this.nextSub(); }
    if (this.toastTimer > 0) { this.toastTimer -= dt; if (this.toastTimer <= 0) $('toast').style.opacity = 0; }
    $('stamina').style.width = (p.stamina * 100).toFixed(1) + '%';
    $('staminawrap').style.opacity = p.stamina < 0.99 ? 1 : 0;
    $('stamina').classList.toggle('low', p.exhausted);
    const b = $('battery');
    b.style.width = (p.battery * 100).toFixed(1) + '%';
    b.classList.toggle('low', p.battery < 0.2);
    $('batterywrap').classList.toggle('off', !p.flashOn);
    const det = $('detect');
    det.style.opacity = this.detect > 0.05 ? Math.min(1, this.detect + 0.2) : 0;
    det.style.transform = `translateX(-50%) scale(${0.8 + this.detect * 0.4})`;
    this.detect = Math.max(0, this.detect - dt * 0.8);
    $('crouchicon').style.opacity = p.crouching ? 1 : 0;
  }

  setInventory(inv, items) {
    const el = $('inventory');
    const parts = [];
    for (const [k, n] of inv) { if (n > 0) parts.push(`<div class="inv">${items[k] || k}${n > 1 ? ' ×' + n : ''}</div>`); }
    el.innerHTML = parts.join('');
  }

  // ----- modals -----
  openNote(title, body, kind = 'note') {
    const g = this.game;
    $('notetitle').textContent = title;
    $('notebody').innerHTML = body.replace(/\n/g, '<br>');
    $('note').className = 'modal ' + kind;
    this.modal = 'note';
    g.setPaused(true, true);
  }
  closeNote() { this.show('note', false); this.modal = null; this.game.setPaused(false, true); }

  openKeypad(onSubmit, digits = 4, hint = '') {
    this.modal = 'keypad';
    this.kpValue = '';
    this.kpDigits = digits;
    this.kpSubmit = onSubmit;
    $('kphint').textContent = hint;
    $('kpdisplay').textContent = '_'.repeat(digits);
    $('kpdisplay').className = '';
    this.show('keypad');
    this.game.setPaused(true, true);
  }
  keypadPress(k) {
    const a = this.game.audio;
    if (k === 'C') { this.kpValue = ''; a.click(); }
    else if (k === 'X') { this.closeKeypad(); return; }
    else if (k === 'OK') {
      const ok = this.kpSubmit(this.kpValue);
      a.beep(ok);
      $('kpdisplay').className = ok ? 'ok' : 'bad';
      if (ok) { setTimeout(() => this.closeKeypad(), 500); return; }
      this.kpValue = '';
      setTimeout(() => { if (this.modal === 'keypad') { $('kpdisplay').className = ''; $('kpdisplay').textContent = '_'.repeat(this.kpDigits); } }, 600);
      return;
    } else if (this.kpValue.length < this.kpDigits) { this.kpValue += k; a.click(); }
    $('kpdisplay').textContent = (this.kpValue + '_'.repeat(this.kpDigits)).slice(0, this.kpDigits);
  }
  closeKeypad() { this.show('keypad', false); this.modal = null; this.game.setPaused(false, true); }

  openChoice(title, text, options) {
    this.modal = 'choice';
    $('choicetitle').textContent = title;
    $('choicetext').innerHTML = text;
    const box = $('choicebtns'); box.innerHTML = '';
    for (const o of options) {
      const b = document.createElement('button'); b.textContent = o.label;
      b.onclick = () => { this.show('choice', false); this.modal = null; o.fn(); };
      box.appendChild(b);
    }
    this.show('choice');
    this.game.input.unlock();
  }

  titleCard(chapterNum, title, subtitle) {
    const el = $('titlecard');
    $('tc-num').textContent = chapterNum ? `CHAPTER ${chapterNum}` : '';
    $('tc-title').textContent = title;
    $('tc-sub').textContent = subtitle || '';
    el.classList.remove('play'); void el.offsetWidth; el.classList.add('play');
  }

  fade(to, time = 1) {
    const el = $('fade');
    el.style.transition = `opacity ${time}s`;
    el.style.opacity = to;
    return new Promise((r) => setTimeout(r, time * 1000));
  }

  flashRed() { const el = $('redflash'); el.classList.remove('go'); void el.offsetWidth; el.classList.add('go'); }
}
