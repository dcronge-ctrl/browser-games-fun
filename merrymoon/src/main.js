// Entry point: menus and wiring.
import { Game } from './engine/game.js';
import { CUTSCENES } from './chapters/cutscenes.js';
import { CHAPTERS } from './chapters/index.js';

const $ = (id) => document.getElementById(id);
let game;
try {
  game = new Game(CHAPTERS);
} catch (err) {
  window.__mmFail && window.__mmFail(err);
  throw err;
}
window.__game = game; // handy for debugging from the console

function show(id) {
  for (const s of ['menu', 'chapters', 'settings', 'controls', 'pause', 'journal']) $(s).classList.add('hidden');
  if (id) $(id).classList.remove('hidden');
}
let backTo = 'menu';

function enterMenu() {
  game.state = 'menu';
  game.audio.stopAll();
  game.audio.stopAmbience();
  game.ui.show('hud', false);
  game.ui.show('death', false);
  game.ui.show('ending', false);
  game.ui.show('hideoverlay', false);
  game.buildMenuScene();
  $('btn-continue').disabled = !(game.save.current > 0 || game.save.unlocked > 1);
  show('menu');
  game.ui.fade(0, 1.2);
}

function initAudio() { game.audio.init(); game.audio.setVolume(game.settings.vol); game.audio.setMusicVolume(game.settings.music); }

$('btn-new').onclick = () => {
  initAudio();
  game.save.journal = []; game.save.tapes = {}; game.save.deaths = 0; game.save.playTime = 0; game.save.current = 0;
  game.persist();
  game.startChapterWithCutscene(0);
};
$('btn-continue').onclick = () => { initAudio(); game.startChapter(Math.min(game.save.current, CHAPTERS.length - 1)); };
$('btn-chapters').onclick = () => {
  const grid = $('chaptergrid'); grid.innerHTML = '';
  CHAPTERS.forEach((c, i) => {
    const b = document.createElement('button');
    const locked = i + 1 > game.save.unlocked;
    b.disabled = locked;
    b.innerHTML = `${c.id}. ${locked ? '???' : c.title}<small>${locked ? 'Locked' : c.subtitle}</small>`;
    b.onclick = () => { initAudio(); game.startChapter(i); };
    grid.appendChild(b);
  });
  backTo = 'menu'; show('chapters');
};
$('btn-settings').onclick = () => { backTo = 'menu'; openSettings(); };
$('btn-controls').onclick = () => { backTo = 'menu'; show('controls'); };
document.querySelectorAll('[data-back]').forEach((b) => {
  b.onclick = () => {
    if (game.state === 'paused' && game.journalFromGame && $('journal').classList.contains('hidden') === false) {
      game.journalFromGame = false; show(null); game.resume(); return;
    }
    show(backTo);
  };
});

function openSettings() {
  const s = game.settings;
  $('set-sens').value = s.sens; $('set-vol').value = s.vol; $('set-mus').value = s.music; $('set-bright').value = s.bright;
  $('set-quality').value = s.quality; $('set-diff').value = s.difficulty; $('set-voice').checked = s.voice; $('set-invert').checked = s.invert;
  show('settings');
}
const bindSetting = (id, key, parse = parseFloat, ev = 'input') => $(id).addEventListener(ev, (e) => {
  game.settings[key] = e.target.type === 'checkbox' ? e.target.checked : parse(e.target.value);
  game.applySettings(); game.persistSettings();
});
bindSetting('set-sens', 'sens'); bindSetting('set-vol', 'vol'); bindSetting('set-mus', 'music'); bindSetting('set-bright', 'bright');
bindSetting('set-quality', 'quality', String, 'change'); bindSetting('set-diff', 'difficulty', String, 'change');
bindSetting('set-voice', 'voice', Boolean, 'change'); bindSetting('set-invert', 'invert', Boolean, 'change');

// pause menu
$('btn-resume').onclick = () => { show(null); game.resume(); };
$('btn-journal').onclick = () => { game.journalFromGame = false; backTo = 'pause'; game.openJournal(false); };
$('btn-psettings').onclick = () => { backTo = 'pause'; openSettings(); };
$('btn-restartch').onclick = () => { show(null); game.audio.ctx && game.audio.ctx.resume(); game.startChapter(game.chIndex); };
$('btn-quit').onclick = () => { game.audio.ctx && game.audio.ctx.resume(); game.ui.fade(1, 0.4).then(enterMenu); };
$('btn-retry').onclick = () => game.respawn();
$('btn-dquit').onclick = () => game.ui.fade(1, 0.4).then(enterMenu);
$('btn-endmenu').onclick = () => game.ui.fade(1, 0.6).then(enterMenu);
$('csskip').onclick = () => game.cutscene && game.cutscene.skip();
$('clicktoplay').onclick = () => { $('clicktoplay').classList.add('hidden'); game.input.lock(); };
$('note').addEventListener('click', () => {
  if (game.journalNote) { game.journalNote = false; game.ui.show('note', false); game.ui.modal = null; return; }
  game.ui.closeNote();
});
addEventListener('keydown', (e) => {
  if (game.state === 'cutscene' && ['Space', 'Escape', 'Enter'].includes(e.code)) { game.cutscene && game.cutscene.skip(); return; }
  if (game.ui.modal === 'tape' && (e.code === 'Escape' || e.code === 'KeyE')) { game.tapedeck.close(); return; }
  if (e.code === 'KeyT' && game.tapedeck.cur && game.ui.modal !== 'keypad') game.tapedeck.stop();
  if (e.code === 'Escape' && game.ui.modal === 'keypad') game.ui.closeKeypad();
  if (game.journalNote && (e.code === 'Escape' || e.code === 'KeyE')) { game.journalNote = false; game.ui.show('note', false); game.ui.modal = null; }
  if (game.ui.modal === 'keypad') {
    if (/^Digit\d$/.test(e.code)) game.ui.keypadPress(e.code.slice(5));
    else if (/^Numpad\d$/.test(e.code)) game.ui.keypadPress(e.code.slice(6));
    else if (e.code === 'Enter' || e.code === 'NumpadEnter') game.ui.keypadPress('OK');
    else if (e.code === 'Backspace') game.ui.keypadPress('C');
  }
});
// keypad buttons
const kp = $('kpkeys');
['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', 'OK'].forEach((k) => {
  const b = document.createElement('button'); b.textContent = k;
  if (k === 'C') b.className = 'c'; if (k === 'OK') b.className = 'ok';
  b.onclick = () => game.ui.keypadPress(k);
  kp.appendChild(b);
});
const close = document.createElement('button'); close.textContent = 'Close'; close.style.gridColumn = 'span 3'; close.onclick = () => game.ui.keypadPress('X'); kp.appendChild(close);

// clicking the canvas while playing re-locks the mouse
game.renderer.domElement.addEventListener('click', () => { if (game.state === 'playing' && !game.input.locked) game.input.lock(); });

// debug: ?chapter=N jumps straight in (after a click, for audio)
const params = new URLSearchParams(location.search);
$('loading').classList.add('hidden');
if (params.has('cutscene')) {
  // debug: ?cutscene=<id> plays one cutscene, then its chapter
  const cs = CUTSCENES.find((c) => c.id === params.get('cutscene'));
  if (params.has('god')) game.flags.godMode = true;
  game.audio.init();
  game.startChapterWithCutscene(cs ? cs.before : 0);
} else if (params.has('chapter')) {
  const n = Math.max(1, Math.min(CHAPTERS.length, parseInt(params.get('chapter'), 10) || 1));
  game.save.unlocked = Math.max(game.save.unlocked, n);
  if (params.has('god')) game.flags.godMode = true;
  game.startChapter(n - 1).then(() => { if (params.has('god')) game.flags.godMode = true; });
} else enterMenu();

// Android back button (called from the app wrapper): pause / resume / close overlays.
window.__mmBack = () => {
  if (game.state === 'cutscene') { game.cutscene && game.cutscene.skip(); return true; }
  if (game.ui.modal === 'tape') { game.tapedeck.close(); return true; }
  if (game.ui.modal === 'keypad') { game.ui.closeKeypad(); return true; }
  if (game.ui.modal === 'note') { $('note').click(); return true; }
  if (game.state === 'playing') { game.openPause(); return true; }
  if (game.state === 'paused' && !$('pause').classList.contains('hidden')) { $('btn-resume').click(); return true; }
  for (const id of ['chapters', 'settings', 'controls', 'journal']) {
    if (!$(id).classList.contains('hidden')) { const b = $(id).querySelector('[data-back]'); if (b) { b.click(); return true; } }
  }
  return false;
};
