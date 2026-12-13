// CHAPTER 7 — Merrymoon Meadow. The amusement park at night. Collect star tokens, ride the carousel.
import { RILEY, countText, slotDevice } from './helpers.js';

const map = [
  '#################%%%%%%%%%%%%%%#################',
  '#################%H.......E...%#################',
  '#################%............%#################',
  '#################%L..........L%#################',
  '#################%............%#################',
  '#################%%%%%%G%%%%%%%#################',
  '###H..............###.....H#####################',
  '###..F.........Y..###..L...#########....#....H##',
  '###.......L.............e............##.#.###.##',
  '###....................A.............#..#...#.##',
  '###.......Y....O..###......#########.#.####.#.##',
  '###.............B.###..L...#########.#....#.#..#',
  '########..###########H.....#########.####.#.##i#',
  '###H.........#H........?..........##......#....#',
  '###.....L......L................L.#####.###.##.#',
  '###.Y......Y...a...............Wb.##....#....#.#',
  '###...............................##.##.#.##.#.#',
  '###..........#.......................#..#..#.#.#',
  '###.Y........#.......................#.###.#.#.#',
  '###........Y.#.........K.............#..F#.#...#',
  '###....f.....#....................##.###.#.###.#',
  '###.Y........#....................##...#.#...#B#',
  '###...............................####.#.###.#.#',
  '###........Y......................##...#...#.#.#',
  '###B............d...............c.##.#####.#.#.#',
  '###.F...L....#.L................L.##.......#...#',
  '###.........H#.........S.........B#####.####T###',
  '########..###########......#########..........##',
  '###.............H####..L...#########.########.##',
  '###........C..C..####......#########..........##',
  '###B..LC...............j...###########....######',
  '###.......J................###########..########',
  '###.C...........L####......##...............H###',
  '###...J...g.C....####..L.................L...###',
  '###..............####...............L........###',
  '###......C.......####......##....UV..h.......###',
  '###..F...........###....N...#.............F..###',
  '###H.............###...P....#H..............B###',
  '####################........####################',
  '################################################',
];

function startCarousel(g) {
  g.flags.carouselOn = true;
  const c = g.getEnt('carousel');
  const spin = c.obj.userData.spin;
  spin.userData.speed = 0.55;
  spin.traverse((o) => { if (o.userData.bulb) o.material.emissiveIntensity = 2.5; });
  g.audio.metalClank(c.obj.position, 0.6);
  const loop = () => { if (g.chapter.id !== 7) return; g.audio.musicBox(c.obj.position.clone().setY(3), 0.35, 1.3, 1); g.later(6.5, loop); };
  loop();
  g.emitNoise(c.obj.position, 60, 'carousel');
  g.later(1.5, () => { g.unlockDoor('heartgate', true); g.say('Up north, the Heart House gate swings open.', ''); });
  g.later(3, () => g.say('Riley… you came back. Don\'t go in there. Stay. Ride with us. FOREVER.', 'Sunny', { pitch: 0.55, rate: 0.85 }));
  unleashSunny(g, 4);
}

function unleashSunny(g, delay) {
  g.later(delay, () => {
    const s = g.getEnemy('sunny');
    s.cfg.chase = g.settings.difficulty === 'easy' ? 4.3 : 4.8;
    s.def.stalk = false;
    s.reset({ x: 23, z: 33 });
    s.lastSeen = g.player.pos.clone();
    s.startChase();
    g.audio.growl(s.eyePos, 0.8, 45);
    g.say('RUN to the Heart House!', '');
  });
}

export default {
  id: 7,
  title: 'Merrymoon Meadow',
  subtitle: 'The Amusement Park — After Closing',
  spawnYaw: 0,
  startBattery: 0.6,
  theme: {
    hedge: true,
    lockerProp: 'parkCloset',
    wall2: { base: '#c9a0b8', alt: '#b08aa0', motif: 'bricks', wains: '#6a3a5a', trim: '#3a1a30', seed: 71 },
    floor: { kind: 'grass', opts: { a: '#1a2c1a', seed: 17 }, rough: 1 },
    ceiling: null,
    wallHeight: 3.2,
    fog: { color: '#0c1020', density: 0.035 },
    moon: 0.9,
    envIntensity: 0.08,
    lampColor: '#ffd9a0', lampIntensity: 14, lampRange: 18,
    hemi: ['#5a74b8', '#101a10', 0.38],
    footstep: 'grass',
    decor: ['bench', 'tree', 'boxes'],
    furnish: ['trashCan','vendingMachine','trashCan','arcadeCabinet'],
    decorDensity: 0.03,
    dress: { room: 'park', corridor: 'park' },
    decalDensity: 0,
    music: { root: 55, bright: 450, noise: 1200, noiseVol: 0.2, vol: 0.18 },
    ambientKind: 'park',
  },
  itemNames: { star: 'Star Token' },
  legend: {
    G: { type: 'door', style: 'gate', id: 'heartgate', lock: '__carousel', lockText: 'RIDE THE CAROUSEL', lockedHint: 'THE HEART HOUSE — "Ride the Grand Carousel to open the gate!"', onLocked: (g) => g.flag('sawGate') },
    K: { type: 'prop', prop: 'carousel', id: 'carousel', wall: false, init: (g, e) => { e.obj.userData.spin.userData.speed = 0; } },
    S: { ...slotDevice({ item: 'star', total: 5, flag: 'starsIn', verb: 'Insert a Star Token', prop: 'tokenSlot', doneText: 'The carousel is running',
      needText: (g) => `Carousel token slot: ${g.flags.starsIn || 0}/5 stars`,
      onEach: (g, e) => { g.audio.chime(e.obj.position, g.flags.starsIn, 0.3); g.emitNoise(e.obj.position, 10, 'token'); },
      onFull: (g) => startCarousel(g) }), wall: false, yaw: Math.PI },
    F: { type: 'item', item: 'star', name: 'Star Token', prop: 'star', table: false },
    Y: { type: 'prop', prop: 'booth', wall: true },
    C: { type: 'prop', prop: 'tree', wall: false },
    J: { type: 'prop', prop: 'bench', wall: false, yaw: 0.6 },
    V: { type: 'prop', prop: 'mascotStatue', opts: { kind: 'chompsy' }, wall: false, yaw: Math.PI },
    A: { type: 'enemy', kind: 'sunny', id: 'sunny', patrol: 'efgjhi', stalk: true, pause: 2, cfg: { chase: 4.6, sight: 20 } },
    W: { type: 'enemy', kind: 'hoots', id: 'hoots', patrol: 'abcd', pause: 2.5 },
    E: { type: 'exit', sign: 'HEART HOUSE', prompt: 'Enter the Heart House', when: (g) => g.flags.carouselOn, fn: (g) => { g.say('The Heart House doors close behind you. Inside, something enormous is beating.', ''); for (const e of g.enemies) e.deactivate(); g.later(2.5, () => g.completeChapter()); } },
    '?': { type: 'trigger', fn: (g) => g.say('The Grand Carousel. There\'s a coin slot for star tokens.', RILEY) },
    N: { type: 'note', title: 'Merrymoon Meadow — Park Map', table: true, onRead: (g) => g.flag('readMap'),
      text: '★ WELCOME TO MERRYMOON MEADOW! ★\n\nFind all <b>5 STAR TOKENS</b> hidden around the Meadow, then ride the GRAND CAROUSEL to open the magical HEART HOUSE!\n\nStar Token hiding spots:\n · Kiddie Rides (north-west)\n · Game Booth Alley (west)\n · Picnic Grove (south-west)\n · The Bandstand (south-east)\n · The Hedge Maze — right in the middle! (east)\n\nThe Heart House is at the top of the Grand Avenue (north).\n\n(Scrawled across the map in red marker:) HE WALKS THE PARK AT NIGHT. KEEP MOVING.' },
    O: { type: 'note', title: 'Ticket Booth Log', table: true,
      text: 'NIGHT LOG — Aug 1997\n\nThe park\'s been closed four days and Sunny is still doing his rounds. Every night. Same route.\n\nHe doesn\'t chase me. He just shows up. I go to the booths: he\'s by the booths. I go to the grove: he\'s in the grove, behind a tree, smiling.\n\nThe owl walks circles around the carousel. Stay out of its light.\n\nI\'m not coming back tomorrow.' },
    T: { type: 'tape', title: 'Sunny\'s Voice Box (recorded… recently?)', voice: { pitch: 0.55, rate: 0.85 },
      text: '[The tape is new. The label says RILEY in crayon.]\n\nSUNNY: Hello, Riley! It\'s me! Your best friend!\n\nSUNNY: Theo told me all about you. How you were going to come to the next sleepover. How you promised.\n\nSUNNY: There wasn\'t a next sleepover, Riley. There was only this one. It never ended.\n\nSUNNY: I kept him safe. I kept him happy. I kept him. You LEFT him.\n\nSUNNY: Don\'t go into the Heart House. If you go in, I\'ll be empty again. And I don\'t want to be empty.\n\n[giggling, many children at once]' },
    U: { type: 'tape', title: 'Bandstand PA — Opening Day 1984', voice: { pitch: 1.05, rate: 0.9 },
      text: 'MARLOWE: Welcome, everyone, to Merrymoon Meadow!\n\n[applause]\n\nMARLOWE: When I was a little girl, my toys were my only friends. And every one of them, sooner or later, ended up in a box in the attic. Forgotten.\n\nMARLOWE: Here, no friend is ever forgotten. And no child is ever alone.\n\nMARLOWE: Here, every dream comes true. Every night. Forever!\n\n[applause, and under it, very faintly, a heartbeat]' },
  },
  map,
  objectives: [
    { text: 'Find the way into the Heart House (north)', done: (g) => g.flags.sawGate || g.flags.readMap },
    { text: (g) => countText('Collect the Star Tokens', g.count('star') + (g.flags.starsIn || 0), 5) + '<br><span class="small">Kiddie Rides · Booth Alley · Picnic Grove · Bandstand · Hedge Maze</span>', done: (g) => g.count('star') + (g.flags.starsIn || 0) >= 5 },
    { text: (g) => countText('Put the tokens in the Grand Carousel', g.flags.starsIn || 0, 5), done: (g) => g.flags.carouselOn },
    { text: 'RUN to the Heart House!', done: () => false },
  ],
  intro(g) {
    g.say('Fresh air. Stars. Merrymoon Meadow, rotting in the moonlight.', RILEY);
    g.later(6, () => { const s = g.getEnemy('sunny'); g.audio.giggle(s.eyePos, 0.4, 0.75); });
    g.later(7.5, () => g.say('…He\'s out here. Somewhere up the avenue.', RILEY));
  },
  onRespawn(g) {
    if (g.flags.carouselOn) unleashSunny(g, 2.5);
  },
};
