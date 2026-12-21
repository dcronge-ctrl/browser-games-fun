// On-screen touch controls for phones/tablets (and the Android app).
// Left side: floating move stick. Right side: drag to look, tap to interact.
// Buttons feed the same key codes the keyboard uses, so the rest of the game is unchanged.

export function isTouchDevice() {
  const q = new URLSearchParams(location.search);
  if (q.has('touch')) return q.get('touch') !== '0';
  return /MerrymoonAndroid/.test(navigator.userAgent) || (matchMedia('(pointer: coarse)').matches && navigator.maxTouchPoints > 0);
}

const CSS = `
  body.touch #clicktoplay { display: none !important; }
  body.touch #prompt kbd { display: none; }
  body.touch .hint { font-size: 14px; }
  #touchui { position: fixed; inset: 0; z-index: 8; touch-action: none; -webkit-user-select: none; }
  #touchui.hidden { display: none; }
  #tstick { position: absolute; width: 130px; height: 130px; margin: -65px 0 0 -65px; border-radius: 50%;
    border: 2px solid rgba(255,255,255,.25); background: rgba(0,0,0,.18); pointer-events: none; display: none; }
  #tknob { position: absolute; left: 40px; top: 40px; width: 50px; height: 50px; border-radius: 50%; background: rgba(255,255,255,.35); }
  #tstickhint { position: absolute; left: 7%; bottom: 14%; width: 110px; height: 110px; border-radius: 50%;
    border: 2px dashed rgba(255,255,255,.14); pointer-events: none; }
  .tbtn { position: absolute; display: flex; align-items: center; justify-content: center; border-radius: 50%;
    background: rgba(20,14,10,.45); border: 2px solid rgba(255,255,255,.28); color: rgba(255,240,220,.9);
    font: 700 12px Rubik, system-ui, sans-serif; letter-spacing: 1px; text-align: center; }
  .tbtn.on { background: rgba(255,207,63,.35); border-color: rgba(255,207,63,.8); }
  .tbtn.big { width: 84px; height: 84px; font-size: 15px; }
  .tbtn.mid { width: 62px; height: 62px; }
  .tbtn.small { width: 46px; height: 46px; border-radius: 12px; font-size: 11px; }
  .touchonly { display: none; }
  body.touch .touchonly { display: table; }
  body.touch .desktoponly { display: none; }
  body.touch #bars { left: 50%; bottom: auto; top: 12px; width: 160px; transform: translateX(-50%); }
  body.touch .screen { overflow-y: auto; }
  body.touch #tapes { top: 66px; right: 18px; }
  body.touch #subtitle { width: 48vw; left: 47%; }
  body.touch .tapestop { font-size: 0; }
  body.touch .tapestop::after { content: '■ tap to stop'; font-size: 11px; }
  body.touch #inventory { bottom: auto; top: 92px; right: 16px; }
  body.touch #prompt { white-space: normal; max-width: 56vw; text-align: center; }
  /* phone landscape (the Android app lives here): everything must fit ~360-430px of height and
     stay clear of the stick (bottom-left) and the buttons (bottom-right) */
  @media (max-height: 520px) {
    .screen { justify-content: flex-start !important; padding: 10px max(12px, env(safe-area-inset-right)) 20px max(12px, env(safe-area-inset-left)); }
    .screen > * { flex-shrink: 0; }
    .screen h1 { font-size: 40px !important; }
    .screen h2 { margin: 2px 0 8px !important; font-size: 13px; }
    .screen button { padding: 7px 18px !important; font-size: 14px !important; margin: 3px !important; }
    .panel { max-height: none !important; padding: 10px 16px !important; font-size: 14px; }
    .panel label { margin: 6px 0 !important; }
    .panel input[type=range] { width: 160px !important; }
    .panel select { max-width: 46vw; }
    #note .paper { font-size: 13px !important; line-height: 1.5 !important; padding: 14px 18px !important; max-height: 90vh !important; width: min(620px, 88%) !important; }
    #notetitle { font-size: 17px !important; margin-bottom: 8px !important; }
    #objective { font-size: 12px !important; line-height: 1.3 !important; max-width: 34vw !important; left: max(12px, env(safe-area-inset-left)) !important; top: 8px !important; }
    #objective .obj-label { font-size: 9px !important; }
    #objective .small { font-size: 11px; }
    body.touch #bars { top: 6px; width: 120px; }
    .barlabel { font-size: 9px !important; margin-top: 4px !important; }
    #tapeind { top: 44px !important; font-size: 11px !important; padding: 3px 10px !important; max-width: 40vw; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    #tapes { font-size: 11px !important; top: 64px !important; }
    #subtitle { font-size: 13px !important; line-height: 1.3 !important; bottom: max(8px, env(safe-area-inset-bottom)) !important; padding: 4px 10px !important; }
    #hud.cinematic #subtitle { bottom: calc(11vh + 6px) !important; width: 84vw !important; left: 50% !important; font-size: 14px !important; }
    #prompt { font-size: 14px !important; top: 58% !important; }
    #toast { font-size: 12px !important; top: 24% !important; max-width: 60vw; text-align: center; }
    #detect { font-size: 24px !important; }
    #tc-num { font-size: 11px !important; letter-spacing: 5px !important; }
    #tc-title { font-size: 42px !important; }
    #tc-sub { font-size: 12px !important; }
    #cstitle { font-size: 11px !important; top: calc(5.5vh - 7px) !important; }
    #csskip { bottom: calc(5.5vh - 13px) !important; padding: 4px 10px !important; }
    #cscard .n { font-size: 30px !important; } #cscard .k { font-size: 10px !important; letter-spacing: 6px !important; margin-bottom: 8px !important; }
    #keypad .pad { padding: 10px !important; width: 230px !important; }
    #kpdisplay { font-size: 24px !important; padding: 4px !important; margin-bottom: 6px !important; }
    #kpkeys { gap: 5px !important; }
    #kpkeys button { font-size: 17px !important; padding: 6px 0 !important; }
    #choicetitle { font-size: 30px !important; }
    #choicetext { font-size: 13px; line-height: 1.45 !important; margin-bottom: 8px !important; }
    #credits { font-size: 13px; line-height: 1.5 !important; }
    .grid { grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)) !important; }
    .grid button { padding: 6px 10px !important; font-size: 13px !important; }
    /* cassette deck: deck and transcript side by side, cassette scaled down */
    #tapedeck .deckwrap { width: 96vw !important; height: 92vh; max-height: 92vh !important; gap: 10px !important; flex-direction: row !important; }
    #tapedeck .deck { flex: 0 0 200px !important; padding: 10px !important; gap: 8px !important; justify-content: center; }
    #tapedeck .cassette { height: 150px !important; width: 166.7%; transform: scale(.6); transform-origin: top left; margin-bottom: -60px; }
    #tapedeck .lcd { font-size: 15px !important; padding: 5px 8px !important; }
    #tapedeck .btns { flex-direction: column; gap: 5px !important; }
    #tapedeck .btns button { font-size: 12px !important; padding: 8px 4px !important; }
    #tdnow { font-size: 15px !important; padding: 8px 12px !important; min-height: 4.6em !important; }
    #tdnow .who { font-size: 10px !important; }
    #tapedeck .transcript { font-size: 12px !important; line-height: 1.45 !important; padding: 8px 12px !important; }
    #tapedeck .transcript p { margin-bottom: 6px !important; }
  }
`;

export class TouchControls {
  constructor(game) {
    this.game = game;
    const input = game.input;
    this.input = input;
    input.touch = true;
    document.body.classList.add('touch');
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);

    const root = (this.root = document.createElement('div'));
    root.id = 'touchui'; root.className = 'hidden';
    root.innerHTML = `
      <div id="tstickhint"></div>
      <div id="tstick"><div id="tknob"></div></div>
      <div class="tbtn big" data-k="KeyE" style="right:4%;bottom:12%">USE</div>
      <div class="tbtn mid" data-k="ShiftLeft" style="right:calc(4% + 96px);bottom:6%">RUN</div>
      <div class="tbtn mid" data-k="KeyC" data-toggle="1" style="right:calc(4% + 10px);bottom:calc(12% + 96px)">CROUCH</div>
      <div class="tbtn mid" data-k="KeyF" style="right:calc(4% + 92px);bottom:calc(12% + 78px)">LIGHT</div>
      <div class="tbtn small" data-k="KeyM" style="right:136px;top:12px">MAP</div>
      <div class="tbtn small" data-k="KeyJ" style="right:76px;top:12px">LOG</div>
      <div class="tbtn small" data-act="pause" style="right:16px;top:12px">II</div>`;
    document.body.appendChild(root);
    this.stick = root.querySelector('#tstick');
    this.knob = root.querySelector('#tknob');

    this.moveId = null; this.lookId = null;
    this.btnTouches = new Map();
    root.addEventListener('touchstart', (e) => this.start(e), { passive: false });
    root.addEventListener('touchmove', (e) => this.move(e), { passive: false });
    root.addEventListener('touchend', (e) => this.end(e), { passive: false });
    root.addEventListener('touchcancel', (e) => this.end(e), { passive: false });
  }

  // Show controls only while actually playing.
  update() {
    const g = this.game;
    const show = g.state === 'playing' && !g.ui.modal;
    if (show === this.root.classList.contains('hidden')) this.root.classList.toggle('hidden', !show);
    if (!show) { this.releaseAll(); return; }
    const crouch = this.root.querySelector('[data-k="KeyC"]');
    crouch.classList.toggle('on', this.input.keys.has('KeyC'));
    const light = this.root.querySelector('[data-k="KeyF"]');
    light.classList.toggle('on', !!(g.player.flashOn ?? g.player.flashlight?.visible));
  }

  releaseAll() {
    for (const k of ['KeyE', 'ShiftLeft', 'KeyF', 'KeyJ', 'KeyM']) this.input.keys.delete(k);
    this.input.mouseDown = false;
    this.input.moveX = 0; this.input.moveY = 0;
    this.moveId = this.lookId = null;
    this.stick.style.display = 'none';
    this.btnTouches.clear();
    this.root.querySelectorAll('.tbtn:not([data-toggle])').forEach((b) => b.classList.remove('on'));
  }

  start(e) {
    e.preventDefault();
    const W = innerWidth;
    for (const t of e.changedTouches) {
      const btn = t.target.closest && t.target.closest('.tbtn');
      if (btn) { this.pressBtn(btn, t.identifier); continue; }
      if (t.clientX < W * 0.42 && this.moveId === null) {
        this.moveId = t.identifier; this.mx0 = t.clientX; this.my0 = t.clientY;
        this.stick.style.display = 'block';
        this.stick.style.left = t.clientX + 'px'; this.stick.style.top = t.clientY + 'px';
        this.knob.style.transform = '';
      } else if (this.lookId === null) {
        this.lookId = t.identifier; this.lx = t.clientX; this.ly = t.clientY;
        this.lookStart = performance.now(); this.lookDist = 0;
      }
    }
  }

  move(e) {
    e.preventDefault();
    for (const t of e.changedTouches) {
      if (t.identifier === this.moveId) {
        let dx = t.clientX - this.mx0, dy = t.clientY - this.my0;
        const R = 55, d = Math.hypot(dx, dy);
        if (d > R) { dx *= R / d; dy *= R / d; }
        this.knob.style.transform = `translate(${dx}px, ${dy}px)`;
        const k = (v) => (Math.abs(v) < 8 ? 0 : v / R);
        this.input.moveX = k(dx); this.input.moveY = -k(dy);
      } else if (t.identifier === this.lookId) {
        const dx = t.clientX - this.lx, dy = t.clientY - this.ly;
        this.lx = t.clientX; this.ly = t.clientY;
        this.lookDist += Math.abs(dx) + Math.abs(dy);
        this.input.mdx += dx * 2.4; this.input.mdy += dy * 2.4;
      }
    }
  }

  end(e) {
    e.preventDefault();
    for (const t of e.changedTouches) {
      if (t.identifier === this.moveId) {
        this.moveId = null; this.input.moveX = 0; this.input.moveY = 0; this.stick.style.display = 'none';
      } else if (t.identifier === this.lookId) {
        this.lookId = null;
        // a quick tap on the look area interacts, like a mouse click
        if (this.lookDist < 12 && performance.now() - this.lookStart < 300) this.input.pressed.add('Mouse0');
      } else if (this.btnTouches.has(t.identifier)) {
        const btn = this.btnTouches.get(t.identifier); this.btnTouches.delete(t.identifier);
        if (btn.dataset.k && !btn.dataset.toggle) { this.input.keys.delete(btn.dataset.k); btn.classList.remove('on'); }
      }
    }
  }

  pressBtn(btn, id) {
    const input = this.input;
    if (btn.dataset.act === 'pause') { this.releaseAll(); this.game.openPause(); return; }
    const k = btn.dataset.k;
    this.btnTouches.set(id, btn);
    if (btn.dataset.toggle) { if (input.keys.has(k)) input.keys.delete(k); else input.keys.add(k); return; }
    input.keys.add(k); input.pressed.add(k); btn.classList.add('on');
    this.game.vibrate(8);
  }
}
