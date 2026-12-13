// CHAPTER 3 — Lullaby Ward. The Dream Wing where the sleepover happened. Lulla hunts by sound.
import { POSTERS, RILEY, countText } from './helpers.js';

const map = [
  '############################################',
  '#............##H............B##...........H#',
  '#...........W##.x..........x.##.B..........#',
  '#..1.........##..........Y...##.........2..#',
  '#.....L......##......L..S....##......L.....#',
  '#...........H##..............##............#',
  '#............##..K...........##............#',
  '#.........T..##......!....J..##..U.........#',
  '#H...........##.x..........x.##............#',
  '######D##############G###############D######',
  '######...............?................######',
  '######.a.............L..............b.######',
  '######H.#############D##############..######',
  '######..#H.........................#..######',
  '######..#..C.C.C.C.......C.C.C.C...#..######',
  '######..#............L.............#..######',
  '######..#..C.C.C.C.......C.C.C.C...#..######',
  '######.LD...........R.N............DL.######',
  '######..#.f.L......O.e........L..g.#..######',
  '######..#..C.C.C.C.......C.C.C.C...#..######',
  '######..#............L.............#..######',
  '######..#..C.C.C.C.......C.C.C.C...#..######',
  '######..#B.............A..........H#..######',
  '######..#############D##############.H######',
  '######.d.............L..............c.######',
  '######...............P........Z.......######',
  '######D##############Q###############D######',
  '#H...........###............###............#',
  '#............###............###............#',
  '#............###............###............#',
  '#.....L....B.###.....L......###H.....L.....#',
  '#............###.B..........###............#',
  '#..3.........###............###.........4..#',
  '#............###.....E.....H###...........H#',
  '############################################',
];

const ORDER = ['moon', 'star', 'cloud', 'sun'];
const NAMES = { moon: 'Moon', star: 'Star', cloud: 'Cloud', sun: 'Sun' };
const COLORS = { moon: '#b8c4ff', star: '#ffd84d', cloud: '#f0f0ff', sun: '#ff9a3a' };

function musicBox(sym) {
  return {
    type: 'use', prop: 'musicBox', opts: { symbol: sym, color: COLORS[sym] }, repeat: true, hold: 2.5, id: 'box_' + sym,
    prompt: `Wind the ${NAMES[sym]} music box`,
    canUse: (g, e) => (g.flags.dreamOpen ? 'The music box is silent now' : e.playing ? 'It\'s playing…' : true),
    holdSound: (g, e) => { g.audio.tone(2200 + Math.random() * 400, 0.03, 0.08, 'square', e.obj.position); e.obj.userData.key.rotation.x += 0.6; },
    onUse: (g, e) => windBox(g, e, sym),
    update: (g, e, dt) => { if (e.playing) e.obj.userData.top.rotation.y += dt * 1.5; },
  };
}

function windBox(g, e, sym) {
  const step = g.flags.boxStep || 0;
  g.emitNoise(e.obj.position, 11, 'musicbox');
  if (ORDER[step] === sym) {
    g.flags.boxStep = step + 1;
    e.playing = true;
    e.obj.userData.symMat.emissiveIntensity = 2.2;
    g.audio.musicBox(e.obj.position, 0.2, 1, 0);
    if (g.flags.boxStep === 4) {
      g.later(2, () => {
        g.flags.dreamOpen = true;
        g.unlockDoor('dreamdoor', true);
        g.audio.chime(null, 0, 0.3); g.audio.chime(null, 2, 0.3);
        g.say('Somewhere in the corridor, a heavy door sighs open.', '');
        const l = g.getEnemy('lulla'); l.cfg.chase = 4.7; l.cfg.hearing = 1.9;
      });
    } else g.say(`The ${NAMES[sym]} box plays. The tune hangs in the air, waiting for the next verse.`, '');
  } else {
    // wrong order: every box stops, horrible discord
    g.flags.boxStep = 0;
    for (const s of ORDER) { const b = g.getEnt('box_' + s); if (b) { b.playing = false; b.obj.userData.symMat.emissiveIntensity = 0.25; } }
    g.audio.musicBox(e.obj.position, 0.25, 2.2, 8);
    g.audio.stinger(0.3);
    g.emitNoise(e.obj.position, 22, 'discord');
    g.say('The melody curdles into a shriek. Every music box in the wing goes silent. Wrong order.', '');
  }
}

export default {
  id: 3,
  title: 'Lullaby Ward',
  subtitle: 'The Dream Wing — Site of the Grand Sleepover',
  spawnYaw: 0,
  theme: {
    wall: { base: '#b8a7d0', alt: '#a593c2', motif: 'moons', wains: '#e9e4f2', trim: '#6a5a8a', seed: 31 },
    wall2: { base: '#a8b8d8', alt: '#98a8c8', motif: 'stars', wains: '#e9e4f2', trim: '#5a6a8a', seed: 32 },
    floor: { kind: 'carpet', opts: { a: '#2c2440', cols: ['#b8a6ff', '#ffd84d', '#ffffff', '#ff9ec2'], seed: 9 } },
    ceiling: { kind: 'stone', opts: { a: '#2a2638' } },
    wallHeight: 3.4,
    fog: { color: '#07060c', density: 0.06 },
    lampColor: '#c9a0ff', lampIntensity: 9, lampRange: 12,
    hemi: ['#6a60a0', '#140c18', 0.07],
    footstep: 'soft',
    lockerProp: 'wardrobe',
    decor: ['toyBlocks', 'rockingHorse', 'plushPile', 'toyBlocks'],
    furnish: ['wallClock','crtTV','fireExtinguisher','bulletinBoard','partyTable','wallClock'],
    decorDensity: 0.12,
    dress: { room: 'ward', corridor: 'wardHall', zones: [[3, 3, 'bedroom'], [38, 3, 'bedroom'], [3, 30, 'bedroom'], [38, 30, 'bedroom'], [20, 4, 'playroom'], [20, 30, 'playroom']] },
    clutter: ['toyBlocks', 'rockingHorse', 'plushPile'],
    posters: [['lulla', 'Sleep tight with Lulla'], ['lulla', 'Shhh! Lulla is listening'], ['sunny', 'Sweet dreams, friend!']],
    graffiti: ['SHHHHH', 'SHE CAN HEAR\nYOU BREATHE', 'MOON STAR\nCLOUD SUN', 'I WANT\nMY MOM'],
    graffitiColor: '#5a2a8a',
    music: { root: 46, bright: 300, noise: 900, noiseVol: 0.15, vol: 0.18 },
    ambientKind: 'lulla',
  },
  itemNames: { drawing: 'Theo\'s Drawing', nurserykey: 'Nursery Key' },
  legend: {
    G: { type: 'door', id: 'dreamdoor', lock: '__dream', lockText: 'DREAM DOOR', lockedHint: 'Four little keyholes, shaped like a moon, a star, a cloud and a sun.', onLocked: (g) => g.flag('sawDream') },
    Q: { type: 'door', id: 'stairsdoor', lock: 'nurserykey', lockText: 'NIGHT STAIRS', lockedHint: 'NIGHT STAIRS — locked. Staff key only.' },
    C: { type: 'prop', prop: 'crib', wall: false, yaw: 0 },
    R: { type: 'prop', prop: 'desk', wall: false, yaw: Math.PI, opts: { clutter: false } },
    S: { type: 'prop', prop: 'mascotStatue', opts: { kind: 'lulla' }, wall: false, yaw: 0 },
    1: musicBox('moon'), 2: musicBox('star'), 3: musicBox('cloud'), 4: musicBox('sun'),
    A: { type: 'enemy', kind: 'lulla', id: 'lulla', patrol: 'abgefdc', pause: 3 },
    Z: { type: 'enemy', kind: 'lulla', id: 'lulla2', active: false, cfg: { chase: 4.4 } },
    E: { type: 'exit', sign: 'NIGHT STAIRS', prompt: 'Go down the Night Stairs', fn: (g) => { g.say('Down the Night Stairs. Behind you, the lullaby keeps playing to empty beds.', ''); g.later(2.2, () => g.completeChapter()); } },
    '?': { type: 'trigger', fn: (g) => { g.flag('sawDream'); g.say('A door with no handle. Four little keyholes... a moon, a star, a cloud, a sun.', RILEY); } },
    '!': { type: 'trigger', fn: (g) => { g.flag('inPlayroom'); g.say('The playroom. This is where they all slept that night.', RILEY); } },
    W: { type: 'decal', decal: 'graffiti', a: 'MOON STAR\nCLOUD SUN', b: '#4a2a7a', y: 1.6 },
    Y: { type: 'item', item: 'drawing', name: 'Theo\'s Drawing', prop: 'drawing', table: true,
      onPickup: (g) => {
        g.ui.openNote('Theo\'s Drawing', 'Crayon on construction paper. Two stick figures holding hands with a big yellow bear.\n\n<b>"ME + RILEY + SUNNY. BEST FRENDS FOREVR."</b>\n\nOn the back, in different, careful handwriting that is not Theo\'s:\n\n<i>"He talks about you every night. He says you said you\'d come back for him. You said that, Riley. You promised."</i>', 'note');
        g.addJournal({ kind: 'note', title: 'Theo\'s Drawing', text: 'ME + RILEY + SUNNY. BEST FRENDS FOREVR.\n\nOn the back: "He talks about you every night. He says you said you\'d come back for him. You promised."' });
      } },
    K: { type: 'item', item: 'nurserykey', name: 'Nursery Key', prop: 'key', propOpts: { color: '#c9a0ff' },
      onPickup: (g) => {
        g.say('The stairs key. And… something else woke up.', RILEY);
        g.later(1.5, () => { const z = g.getEnemy('lulla2'); z.activate('search'); z.searchTimer = 9999; g.audio.musicBox(z.eyePos, 0.15, 0.6, 5); });
      } },
    N: { type: 'note', title: 'Lulla\'s Lullaby (Night Nurse Station)', table: true, onRead: (g) => g.flag('readLullaby'),
      text: '<i>Framed and hung over the nurses\' desk. A child has drawn a moon, a star, a cloud and a sun around the edges.</i>\n\n<b>LULLA\'S LULLABY</b>\n\nHush now, hush, the MOON will rise,\nThen the STARS will fill the skies.\nCLOUDS will tuck the stars in tight,\nThe SUN will wake you — not tonight.\n\nWind the boxes, one by one,\nMoon and star and cloud and sun.\nSing it wrong and Lulla wakes,\nSing it right — the Dream Door breaks.' },
    O: { type: 'note', title: 'Night Nurse Log', table: true,
      text: 'NIGHT NURSE LOG — Aug 9, 1997\n\nLulla units are BLIND. Do not panic if one turns to face you — she isn\'t looking. She\'s LISTENING.\n\nShe hears footsteps from across the dorm. If she\'s close: crouch (or stand perfectly still) and let her pass. She can still feel you if you bump into her.\n\nThe music boxes in the four bedrooms open the Dream Door to the playroom. Winding them is LOUD. Check the hall first.\n\nIf you play them in the wrong order she comes running.' },
    J: { type: 'note', title: 'Sleepover Sign-in Sheet', table: true,
      text: 'MERRYMOON GRAND SLEEPOVER — SIGN IN!\n\n1. Ava R. (age 8) ☆\n2. Marcus T. (age 9) ☆\n3. Priya S. (age 7) ☆\n4. Theo — (age 7) ☆ "my big sibling Riley is too big for sleepovers"\n5. Lily M. (age 8) ☆\n6. Jonah B. (age 6) ☆\n\nPickup time: 9:00am!\n\n(Every name has been circled in yellow crayon. Next to each one: a tiny drawing of a mascot.)' },
    T: { type: 'tape', title: 'Sleepover Recording — Theo', voice: { pitch: 1.6, rate: 1.0 },
      text: '[Rustling. Children whispering. A small boy close to the microphone.]\n\nTHEO: Is it recording? Okay. This is Theo. I\'m at the sleepover and Riley isn\'t, \'cause Riley said sleepovers are for babies.\n\nTHEO: Sunny says I can stay up as late as I want. He says the Heart wants to hear me dream.\n\nTHEO: Riley, when you hear this, you have to come to the next one. Promise. Sunny says he\'ll keep me safe till you get here.\n\n[A deep, warm voice, very close:] SUNNY: Lights out, Theo.\n\n[The tape ends.]' },
    U: { type: 'tape', title: 'Night Nurse — Last Entry', voice: { pitch: 1.1, rate: 0.95 },
      text: 'NURSE: Nurse Abernathy. It\'s 11:35. The lights are out in the whole wing, the doors won\'t open, and the children are laughing.\n\nNURSE: All six of them, in their sleep. The same laugh. At the same time.\n\nNURSE: Lulla is standing over Jonah\'s bed, singing. She doesn\'t have a voice box. Lulla units don\'t have voice boxes.\n\n[Distant music box.]\n\nNURSE: The Heart Engine readout says "CAPTURE: 6 OF 6". Oh God. Oh God, it\'s taking them—' },
  },
  map,
  objectives: [
    { text: 'Explore the Dream Wing. Find a way forward.', done: (g) => g.flags.sawDream || g.flags.readLullaby },
    { text: 'Find out how to open the Dream Door<br><span class="small">The night nurses\' station is in the middle of the dormitory.</span>', done: (g) => g.flags.readLullaby },
    { text: (g) => countText('Wind the four music boxes in the lullaby\'s order', g.flags.boxStep || 0, 4) + '<br><span class="small">Moon · Star · Cloud · Sun — one in each corner bedroom. Winding is loud.</span>', done: (g) => g.flags.dreamOpen },
    { text: 'Go through the Dream Door into the playroom', done: (g) => g.flags.inPlayroom },
    { text: (g) => `Search the playroom <b>(${(g.has('drawing') ? 1 : 0) + (g.has('nurserykey') ? 1 : 0)}/2)</b>`, done: (g) => g.has('drawing') && g.has('nurserykey') },
    { text: 'Escape down the Night Stairs (south corridor)<br><span class="small">More than one of them is listening now.</span>', done: () => false },
  ],
  intro(g) {
    g.say('The lift opened onto the Dream Wing. Where the sleepover was.', RILEY);
    g.later(5, () => { g.audio.musicBox(g.level.center(21, 18, 1.5), 0.08, 0.7, 3); g.say('(A music box plays somewhere ahead. Something hums along.)'); });
    g.later(11, () => g.say('Whatever\'s humming… I\'d better be quiet. Crouch-walking is silent.', RILEY));
  },
};
