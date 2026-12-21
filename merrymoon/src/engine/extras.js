// v1.5: the Extras screen: a mascot gallery (3D turntable in the menu scene), the Lost Toys
// shelf and the player's records.
import { TOYS, TOY_TOTAL, toyId, toyCountAll } from './collectibles.js';

export const GALLERY = [
  { kind: 'sunny', ch: 1, name: 'Sunny Bumbles', role: 'The Face of Merrymoon',
    bio: 'Merrymoon Toyworks\' smiling sun-bear, on every lunchbox and balloon since 1984. A walk-around costume with a moulded jaw and glass eyes that catch the light.',
    tip: 'Sharp eyes and a long stride. Break his line of sight, crouch, and find somewhere to hide.' },
  { kind: 'chompsy', ch: 2, name: 'Chompsy', role: 'The Coin-Op Crocodile',
    bio: 'A ride-on crocodile from the factory floor, bolted to a spring cart that should not be able to walk. Chipped paint, irregular fangs, slit-pupil eyes.',
    tip: 'Fast and hungry. Hunts by sight, so doors, corners and lockers are your friends.' },
  { kind: 'lulla', ch: 3, name: 'Lulla', role: 'The Nightlight',
    bio: 'The sheep-moth who sang the Dream Wing to sleep during the Grand Sleepover. Matted fleece, paper-thin wings, and eyes stitched firmly shut.',
    tip: 'Blind, but she hears everything. Crouch-walk past her. Never run.' },
  { kind: 'dot', ch: 4, name: 'Dot', role: 'Prima Ballerina, Seasonal Revue',
    bio: 'One half of the porcelain ballerina act from the Toy Showroom. Crazed glaze, ball-jointed limbs, a tulle tutu over a spotted bodice.',
    tip: 'She only moves when nobody is looking. Keep her in your sight.' },
  { kind: 'dash', ch: 4, name: 'Dash', role: 'Understudy, Seasonal Revue',
    bio: 'Dot\'s partner in every show. Where Dot goes, Dash is never far behind.',
    tip: 'Watch one, and the other one moves. Back away so both stay on screen.' },
  { kind: 'hoots', ch: 5, name: 'Professor Hootsworth', role: 'Head of the Learning Center',
    bio: 'The great-horned owl who taught letters and numbers at Merrymoon\'s Academy. Wire spectacles, a battered mortarboard, and he is still taking the register.',
    tip: 'A narrow, searching gaze. Stay out of the beam, and out of his way.' },
  { kind: 'sunnyTorn', ch: 8, name: 'Sunny', role: 'After the Heart Engine',
    bio: 'What is left of Sunny Bumbles. The costume has split open over the animatronic frame underneath.',
    tip: 'Faster than before. Still smiling.' },
];

export const isUnlocked = (save, g) => save.unlocked >= g.ch;

const ICON = { bear: '🧸', bunny: '🐰', duck: '🦆', robot: '🤖', rocket: '🚀', blocks: '🧱' };

export function renderToyShelf(el, save, chapters) {
  const found = toyCountAll(save);
  let html = `<div class="shelfhead">${found} / ${TOY_TOTAL} found. They are hidden in quiet corners. Check the map for places you have not been.</div>`;
  for (const ch of chapters) {
    const list = TOYS[ch.id] || [];
    const seen = save.unlocked >= ch.id;
    html += `<div class="shelfrow"><div class="shelfch">${ch.id}. ${seen ? ch.title : '???'}</div><div class="shelfslots">`;
    list.forEach(([name, kind, , tag], i) => {
      const got = save.toys && save.toys[toyId(ch.id, i)];
      html += got
        ? `<div class="toyslot got" title="${esc(tag)}"><span class="ti">${ICON[kind] || '★'}</span><b>${esc(name)}</b><small>${esc(tag)}</small></div>`
        : '<div class="toyslot"><span class="ti">?</span><b>???</b></div>';
    });
    html += '</div></div>';
  }
  el.innerHTML = html;
}

export function renderStats(el, save, game) {
  game.updateTapeCount && game.updateTapeCount();
  const mins = Math.floor((save.playTime || 0) / 60), h = Math.floor(mins / 60);
  const notes = (save.journal || []).filter((j) => j.kind === 'note').length;
  const rows = [
    ['Time in Merrymoon', h ? `${h} h ${mins % 60} min` : `${mins} min`],
    ['Chapters reached', `${Math.min(save.unlocked, game.chapters.length)} / ${game.chapters.length}`],
    ['Times caught', save.deaths || 0],
    ['Tapes recovered', `${Object.keys(save.tapes || {}).length} / ${game.totalTapes || '?'}`],
    ['Notes in journal', notes],
    ['Lost Toys found', `${toyCountAll(save)} / ${TOY_TOTAL}`],
    ['Endings seen', `${Object.keys(save.endings || {}).length} / 2`],
    ['Mascots met', `${GALLERY.filter((g) => isUnlocked(save, g)).length} / ${GALLERY.length}`],
  ];
  el.innerHTML = '<table class="stats">' + rows.map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join('') + '</table>';
}

function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
