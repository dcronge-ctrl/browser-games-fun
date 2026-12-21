// v1.9 developer menu (main menu → Developer, access code 4426). Fill out the Extras, play any
// cutscene / jump scare / ending / tape, warp to any chapter, and toggle a few cheats.
// The code only keeps casual players out of spoilers; it is not a security measure.
import { CUTSCENES } from '../chapters/cutscenes.js';
import { ENDINGS } from '../chapters/ch8.js';
import { GALLERY } from './extras.js';
import { TOYS, toyId } from './collectibles.js';

const CODE = '4426';
const $ = (id) => document.getElementById(id);

// every tape / note in the game, with the chapter it belongs to
function allDocs(chapters, type) {
  const out = [];
  for (const c of chapters) {
    const defs = [...Object.values(c.legend || {}), ...(c.lore || [])].filter((d) => d && d.type === type && d.title);
    for (const d of defs) if (!out.find((o) => o.ch === c.id && o.d.title === d.title)) out.push({ ch: c.id, d });
  }
  return out;
}

export function initDevMenu(game, { show, enterMenu, initAudio, setBack }) {
  let unlocked = false; // stays unlocked for the rest of the session
  const chapters = game.chapters;
  const status = (t) => { $('devstatus').textContent = t; };
  const text = (d) => { try { return typeof d.text === 'function' ? d.text(game) : d.text; } catch { return ''; } };

  const open = () => {
    setBack('menu');
    if (unlocked) { show('dev'); return; }
    $('devcode').value = ''; $('devlockmsg').textContent = '';
    show('devlock');
    setTimeout(() => $('devcode').focus(), 50);
  };
  const tryCode = () => {
    if ($('devcode').value === CODE) { unlocked = true; game.audio.beep(true); show('dev'); status('Unlocked. Cheats last until the game is closed.'); return; }
    game.audio.beep(false);
    const m = $('devlockmsg'); m.textContent = 'Incorrect code'; m.classList.remove('shake'); void m.offsetWidth; m.classList.add('shake');
    $('devcode').value = '';
  };
  $('btn-dev').onclick = open;
  $('deventer').onclick = tryCode;
  $('devcode').addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Enter') tryCode(); });

  // ---- progress
  $('dev-unlock').onclick = () => { game.save.unlocked = chapters.length; game.persist(); status(`All ${chapters.length} chapters unlocked.`); };
  $('dev-fill').onclick = () => {
    const s = game.save;
    s.unlocked = chapters.length;
    s.toys = s.toys || {};
    for (const c of chapters) (TOYS[c.id] || []).forEach((_, i) => { s.toys[toyId(c.id, i)] = true; });
    s.tapes = s.tapes || {}; s.journal = s.journal || [];
    const tapes = allDocs(chapters, 'tape'), notes = allDocs(chapters, 'note');
    for (const { ch, d } of tapes) {
      s.tapes[`${ch}:${d.title}`] = true;
      if (!s.journal.find((j) => j.title === d.title)) s.journal.push({ kind: 'tape', title: d.title, text: text(d), ch });
    }
    for (const { ch, d } of notes) if (!s.journal.find((j) => j.title === d.title)) s.journal.push({ kind: 'note', title: d.title, text: text(d), ch });
    s.endings = { ...(s.endings || {}), good: true, bad: true };
    game.persist(); game.updateTapeCount();
    $('btn-continue').disabled = false;
    status(`Extras filled: ${chapters.length} chapters, ${GALLERY.length} mascots, every Lost Toy, ${tapes.length} tapes, ${notes.length} notes, both endings.`);
  };
  $('dev-reset').onclick = () => {
    if (!confirm('Reset ALL progress (chapters, tapes, journal, Lost Toys, endings, records)? Settings are kept.')) return;
    Object.assign(game.save, { unlocked: 1, current: 0, tapes: {}, journal: [], deaths: 0, playTime: 0, endings: {}, toys: {} });
    game.persist(); game.updateTapeCount();
    $('btn-continue').disabled = true;
    status('Progress reset to a fresh save.');
  };

  // ---- cheats (session only)
  const bind = (id, key, after) => {
    const el = $(id); el.checked = !!game.dev[key];
    el.onchange = () => { game.dev[key] = el.checked; after && after(el.checked); status(`${el.parentElement.textContent.trim()}: ${el.checked ? 'ON' : 'off'}`); };
  };
  bind('dev-god', 'god'); bind('dev-inf', 'infinite'); bind('dev-freeze', 'freeze');
  bind('dev-fps', 'fps', (on) => $('devfps').classList.toggle('hidden', !on));

  const btn = (parent, label, fn, title) => {
    const b = document.createElement('button'); b.textContent = label; if (title) b.title = title;
    b.onclick = fn; $(parent).appendChild(b); return b;
  };

  // ---- cutscenes: play one, then come back here
  for (const cs of CUTSCENES) {
    btn('dev-cs', `${cs.before + 1}. ${cs.title}`, async () => {
      initAudio();
      try { await game.playCutscene(cs); } catch (e) { console.error(e); }
      await enterMenu(); setBack('menu'); show('dev');
    });
  }

  // ---- jump scares: load the mascot's first chapter, put it in front of you, and get caught
  const scare = async (kind) => {
    const idx = chapters.findIndex((c) => Object.values(c.legend || {}).some((d) => d.type === 'enemy' && d.kind === kind));
    if (idx < 0) { status(`No chapter has ${kind}.`); return; }
    initAudio();
    await game.startChapter(idx);
    await new Promise((r) => setTimeout(r, 900));
    const en = game.enemies.find((e) => e.kind === kind);
    if (!en || game.state !== 'playing') return;
    const p = game.player, f = p.forward.clone().setY(0).normalize();
    en.pos.set(p.pos.x + f.x * 2, 0, p.pos.z + f.z * 2);
    en.root.visible = true;
    const deaths = game.save.deaths;
    game.dev.afterScare = async () => { game.save.deaths = deaths; game.persist(); await enterMenu(); setBack('menu'); show('dev'); };
    game.dev.forceCatch = true;
    game.caught(en);
    game.dev.forceCatch = false;
  };
  for (const g of GALLERY) btn('dev-js', g.name, () => scare(g.kind));

  // ---- warp to any chapter (locked or not)
  chapters.forEach((c, i) => btn('dev-warp', `${c.id}. ${c.title}`, () => {
    initAudio();
    game.save.unlocked = Math.max(game.save.unlocked, i + 1); game.persist();
    if ($('dev-warpcs').checked) game.startChapterWithCutscene(i); else game.startChapter(i);
  }));

  // ---- endings
  const ending = (kind) => {
    initAudio();
    show(null);
    game.audio.stopAmbience();
    game.updateTapeCount();
    game.chapterStart = performance.now();
    game.ending(kind, ENDINGS[kind].title, ENDINGS[kind].text);
  };
  $('dev-good').onclick = () => ending('good');
  $('dev-bad').onclick = () => ending('bad');

  // ---- tapes: play through the cassette deck, as from the journal
  for (const { ch, d } of allDocs(chapters, 'tape')) {
    btn('dev-tapes', `${ch}. ${d.title}`, () => { initAudio(); game.openTape(ch, d.title, text(d), d.voice, true); }, `Chapter ${ch}`);
  }
}
