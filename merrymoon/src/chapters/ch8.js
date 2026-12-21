// CHAPTER 8 — The Heart Engine. Cut the Heart's cables, open the core, and decide.
import * as THREE from 'three';
import { RILEY, countText, blackout } from './helpers.js';

// Both endings' title + text (also replayed from the developer menu).
export const ENDINGS = {
  good: { title: 'Lights Out at Merrymoon',
    text: 'You pull the switch.\n\nThe Heart shudders, slows… and stops. All over the park, the lights go out one by one, and for the first time in decades, Merrymoon is completely silent.\n\nIn the doorway, Sunny sits down. His torn smile is just stitches now. Something small and warm leaves him like a sigh — and you could swear you hear Theo laughing, far away, the way he used to at sleepovers.\n\n"Bye, Riley."\n\nYou walk out through the front gate at sunrise. You don\'t look back.\n\nYou don\'t need to.' },
  bad: { title: 'Best Friends Forever',
    text: 'You leave the switch alone.\n\nThe Heart beats faster, happier. The lights flicker back on across the park. The carousel starts to turn.\n\nSunny takes your hand. His fur is warm now.\n\n"I knew you\'d come back," he says, in Theo\'s voice.\n\nSomewhere, a new mascot costume is being stitched. It has your favourite colour.\n\nMerrymoon never lets its friends leave.' },
};


const map = [
  '############################################',
  '#....B.#......H##.........H##.............B#',
  '#.C....#.......##..N.......##.x.......x..C.#',
  '#......#...L...##.......R..##....L.........#',
  '#......#..e....##..........##...f...#......#',
  '#...L..........##....L.....##.......#......#',
  '#..x........x..##..........##.......#..L...#',
  '#H...........B.##H........B##H......#.....H#',
  '##########D##########D###########D##########',
  '#########............A............H#########',
  '#########a....L..............L....b#########',
  '#########..######################..#########',
  '#H......#..#....................#..#......H#',
  '#.....x.#..#..L..............L..#..#.....C.#',
  '#...L...#..#...%............%...#..#...L...#',
  '#....g..#..#.........Y..........#..#.......#',
  '#.......#..#....................#..#.......#',
  '#####...D.L#....................#.LD...#####',
  '#.......#..#....................#..#.......#',
  '#.......#..#.........X..........#..#..h....#',
  '#...L...#..#...%............%...#..#...L...#',
  '#.C.....#..#..L..............L..#..#.x.....#',
  '#B.....H#..#....................#..#H.....B#',
  '#########..##########K###########..#########',
  '#########H...........?............c#########',
  '#########.d...L..............L.....#########',
  '##########D##########D###########D##########',
  '#H.............##..........##.......#.....H#',
  '#....x.......x.##..........##.......#......#',
  '#..L...........##....L.....##...L...#...Z..#',
  '#......#..iL...##..........##.......#......#',
  '#......#.......##....P.....##...j.......L..#',
  '#......#.......##..........##..............#',
  '#..T...#....O..##..........##.x........xU..#',
  '#......#.B....H##B........H##H.....B.......#',
  '############################################',
];

const cable = {
  type: 'use', prop: 'heartCable', wall: true, hold: 4.5, repeat: true,
  prompt: 'Rip out the heart cable',
  canUse: (g, e) => (e.cut ? 'Cable torn out' : true),
  holdSound: (g, e) => { g.audio.squeak(e.obj.position, 0.15); g.audio.heartbeat(0.15); },
  onUse: (g, e) => {
    e.cut = true;
    g.flags.cables = (g.flags.cables || 0) + 1;
    const n = g.flags.cables;
    const plug = e.obj.userData.plug;
    plug.material = plug.material.clone(); plug.material.emissiveIntensity = 0; plug.position.z += 0.3;
    g.audio.burst(e.obj.position, 300, 1.5, 0.5, 'lowpass');
    g.audio.screech(0.35);
    g.shake = 0.5;
    g.emitNoise(e.obj.position, 26, 'cable');
    const core = g.getEnt('heart');
    if (core) core.obj.userData.heartMat.emissiveIntensity = 0.6 - n * 0.12;
    if (n === 1) g.say('The whole house SCREAMED. Like I pulled out a tooth.', RILEY);
    if (n === 2) {
      blackout(g, 2.5);
      g.later(1, () => g.say('Chompsy? You\'re still… no. NO.', RILEY));
      g.later(1.5, () => { const c = g.getEnemy('chompsy'); c.activate('search'); c.lastSeen = g.player.pos.clone(); });
    }
    if (n === 3) g.later(1, () => g.say('Sunny\'s voice is everywhere now. One more.', RILEY));
    if (n >= 4) {
      g.later(1.2, () => {
        g.unlockDoor('coredoor', true);
        g.audio.heartbeat(0.8);
        g.say('The core is open. The Heart is slowing down. Get to the console — NOW.', RILEY);
        enrage(g, 1);
      });
    }
  },
};

function enrage(g, delay) {
  g.later(delay, () => {
    const s = g.getEnemy('sunny');
    s.def.stalk = false;
    s.cfg.chase = g.settings.difficulty === 'easy' ? 4.4 : 5.0;
    s.lastSeen = g.player.pos.clone();
    s.startChase();
  });
}

function finalChoice(g) {
  for (const e of g.enemies) e.deactivate();
  g.audio.setChase(false);
  g.audio.heartbeat(1);
  g.ui.openChoice('The Heart Engine',
    'The console shows two switches, both hand-labelled in Marlowe\'s neat writing.<br><br>' +
    '<b>RELEASE</b> — "Stops the Heart. Every friend inside goes quiet. Forever."<br>' +
    '<b>STAY</b> — "Keeps the Heart beating. Somebody has to keep it company."<br><br>' +
    'Behind you, in the doorway, Sunny has stopped running. He is just… watching. Waiting for you to choose.',
    [
      { label: 'RELEASE them', fn: () => g.ending('good', ENDINGS.good.title, ENDINGS.good.text) },
      { label: 'STAY with Sunny', fn: () => g.ending('bad', ENDINGS.bad.title, ENDINGS.bad.text) },
    ]);
}

export default {
  id: 8,
  title: 'The Heart Engine',
  subtitle: 'Inside the Heart House',
  spawnYaw: 0,
  startBattery: 0.7,
  theme: {
    wall: { base: '#5a1a22', alt: '#3a0e14', motif: 'hearts', wains: '#2a0a0e', trim: '#120406', seed: 81 },
    wall2: { base: '#2a1418', alt: '#1a0a0c', motif: 'pipes', wains: '#120406', trim: '#080202', seed: 82 },
    floor: { kind: 'flesh', opts: { a: '#4a1018', seed: 18 }, rough: 0.35, metal: 0.1 },
    ceiling: { kind: 'flesh', opts: { a: '#2a080c' } },
    wallHeight: 4.2,
    fog: { color: '#140204', density: 0.05 },
    lampColor: '#ff4048', lampIntensity: 11, lampRange: 12,
    hemi: ['#a03040', '#100204', 0.07],
    footstep: 'soft',
    decor: ['plushPile', 'toyBlocks', 'boxes', 'pipes'],
    furnish: ['partyTable','arcadeCabinet','crtTV','fireExtinguisher','wallClock','bulletinBoard','partyTable'],
    decorDensity: 0.08,
    dress: { room: 'heart', corridor: 'heartHall', zones: [[20, 16, 'heartArena']] },
    clutter: ['plushPile', 'toyBlocks', 'boxes'],
    posters: [['sunny', 'Best Friends Forever'], ['sunny', 'Stay with Sunny'], ['warning', 'Heart maintenance: authorised staff only']],
    graffiti: ['IT BEATS\nFOR US', 'THEO WAS\nHERE', 'STAY', 'NO ONE\nLEAVES', 'RILEY\nCAME BACK'],
    music: { root: 41, bright: 260, noise: 160, noiseVol: 0.3, vol: 0.24 },
    ambientKind: 'heart',
  },
  itemNames: { corecard: 'Core Access Card' },
  legend: {
    K: { type: 'door', style: 'shutter', id: 'coredoor', lock: '__cables', lockText: 'HEART CORE', lockedHint: 'THE HEART CORE — sealed. Four thick cables feed it from the wings.', onLocked: (g) => g.flag('sawCore') },
    C: cable,
    Y: { type: 'prop', prop: 'heartCore', id: 'heart', wall: false,
      init: (g, e) => { const l = new THREE.PointLight('#ff2030', 40, 16, 1.6); l.position.set(0, 3, 0); e.obj.add(l); },
      update: (g, e, dt) => {
        const h = e.obj.userData.heart; e.beat = (e.beat || 0) + dt * (1.1 + (g.flags.cables || 0) * 0.25);
        const s = 1 + Math.pow(Math.max(0, Math.sin(e.beat * Math.PI * 2)), 8) * 0.08; h.scale.setScalar(s);
        if (!e.next || g.time > e.next) { e.next = g.time + 1 / (1.1 + (g.flags.cables || 0) * 0.25); if (g.player.pos.distanceTo(e.obj.position) < 30) g.audio.heartbeat(Math.max(0.05, 0.35 - g.player.pos.distanceTo(e.obj.position) * 0.01)); }
      } },
    X: { type: 'use', prop: 'console', wall: false, yaw: Math.PI, prompt: 'Use the Heart console',
      canUse: (g) => (g.has('corecard') ? true : 'Console locked — insert Core Access Card'),
      onUse: (g) => { g.take('corecard'); g.flags.atConsole = true; g.audio.beep(true); g.later(0.6, () => finalChoice(g)); } },
    R: { type: 'item', item: 'corecard', name: 'Core Access Card', prop: 'keycard', propOpts: { color: '#ff3040' }, table: true },
    A: { type: 'enemy', kind: 'sunnyTorn', id: 'sunny', patrol: 'aefbhcjdig', stalk: true, pause: 1.5, cfg: { chase: 4.5, sight: 18 } },
    Z: { type: 'enemy', kind: 'chompsy', id: 'chompsy', active: false, patrol: 'jcbfeadi', cfg: { chase: 4.3 } },
    '?': { type: 'trigger', fn: (g) => g.say('Something huge is beating behind this shutter. I can feel it in my teeth.', RILEY) },
    N: { type: 'note', title: 'Marlowe\'s Last Entry', table: true, onRead: (g) => g.flag('readMarlowe'),
      text: 'They say I built the Heart to make the mascots move. That isn\'t quite true.\n\nI built it so that nobody who loved this place would ever have to leave it. Every child who fell asleep here. Every child who made a promise to a mascot. The Heart keeps the promise.\n\nTheo was the first to stay. He wanted to. He said he was waiting for his friend.\n\nIf you are reading this, the friend finally came. The card on my desk opens the console. There are two switches. I could never bring myself to choose.\n\nYou have to.\n\n— Marlowe' },
    O: { type: 'note', title: 'Sleepover Sign-in Sheet — June 14, 1997', table: true,
      text: 'MERRYMOON SLEEPOVER CLUB\n\n1. Theo B. ✓\n2. Maya K. ✓\n3. Gus (staff) ✓\n4. Riley ______  (didn\'t come — sick?)\n\nNote at bottom, in a child\'s writing:\n"Riley promised. I\'ll save Riley a spot next to Sunny."' },
    T: { type: 'tape', title: 'Theo — Night of the Sleepover', voice: { pitch: 1.4, rate: 1.0 }, onPlay: (g) => g.flag('heardTheo'),
      text: '[A child whispering under a blanket]\n\nTHEO: Riley, if you find this — I\'m okay. Sunny\'s really nice. He says I can stay as long as I want.\n\nTHEO: The grown-ups are asleep. The Heart is so loud tonight. It sounds happy.\n\nTHEO: Sunny says if I go inside him I\'ll never be scared of the dark again. Isn\'t that cool?\n\nTHEO: …I wish you came, Riley. You promised.\n\n[A long pause. A heartbeat.]\n\nTHEO: I\'ll wait for you. Okay? I\'ll wait.' },
    U: { type: 'tape', title: 'Heart Engine Calibration Log', voice: { pitch: 0.9, rate: 0.95 },
      text: 'ENGINEER: Heart Engine calibration, day one-hundred-and-twelve.\n\nENGINEER: Output\'s stable. All seven mascots responsive. Except… they keep responding after the power\'s cut. We pulled the main breaker an hour ago. Sunny\'s still walking.\n\nENGINEER: The four feed cables are the only thing we haven\'t touched. Marlowe won\'t let us. She says they\'re "load-bearing" for something that isn\'t electricity.\n\nENGINEER: For the record — if anyone ever does pull those cables, do it fast. And don\'t be standing near Sunny when you do.' },
  },
  map,
  objectives: [
    { text: 'Explore the Heart House', done: (g) => g.flags.sawCore || g.flags.readMarlowe || (g.flags.cables || 0) > 0 },
    { text: 'Find out what happened to Theo <span class="small">(south-west playroom)</span>', done: (g) => g.flags.heardTheo },
    { text: (g) => countText('Tear out the Heart\'s feed cables', g.flags.cables || 0, 4) + '<br><span class="small">One in each corner wing · hold E</span>', done: (g) => (g.flags.cables || 0) >= 4 },
    { text: 'Find the Core Access Card <span class="small">(Marlowe\'s office, north)</span>', done: (g) => g.has('corecard') || g.flags.atConsole },
    { text: 'Reach the Heart console', done: (g) => g.flags.atConsole },
  ],
  intro(g) {
    g.say('The Heart House. The walls are… warm.', RILEY);
    g.later(5, () => g.say('Riley. You\'re HOME.', 'Sunny', { pitch: 0.5, rate: 0.8 }));
    g.later(9, () => g.say('That wasn\'t the Sunny from the posters. Something tore him open.', RILEY));
  },
  onRespawn(g) {
    if ((g.flags.cables || 0) >= 2) { const c = g.getEnemy('chompsy'); c.activate('patrol'); }
    if ((g.flags.cables || 0) >= 4) enrage(g, 3);
  },
};
