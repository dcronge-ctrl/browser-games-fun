// CHAPTER 4 — Dot & Dash. The Toy Showroom. Porcelain dancers that move only when unseen.
import { RILEY, countText } from './helpers.js';

const map = [
  '##########################################',
  '#H....1.....##......E.......##.....2.....#',
  '#...........##..............##...........#',
  '#..Y.....Y..##.Y..........Y.##...Y....Y..#',
  '#...........##......L.......##...........#',
  '#.....L.....##..............##.....L.....#',
  '#........B..##....S....S....##...........#',
  '#...........##..............##...........#',
  '#...........##..............##.B........H#',
  '######D#############K##############D######',
  '#.....L............5...L...........L.....#',
  '#...................?....................#',
  '####Q####Y......................H####D####',
  '#.......#.V........B........Y....#......H#',
  '#.......#..C....C.......C.....C..#.......#',
  '#.....Y.#....#......#......#.....#..Y....#',
  '#.......#...L.........Y.....L..Y.#.......#',
  '#.......#.....Y..................#.......#',
  '#3..L...#..C....C...L...C.....C..#...L..4#',
  '#.......#.................Y......#.......#',
  '#.Y.....#.Y.......Y..............#.......#',
  '#.......#....#......#......#.....#.....Y.#',
  '#....B..#..C....C.......C.....C..#.....B.#',
  '#H......#...L......Y........L..W.#.......#',
  '#########H......................Y#########',
  '############D#######D#########D###########',
  '#B..............#.......H#...............#',
  '#.....N.........#........#.............U.#',
  '#.Y..R..L.......#...L....#.......L....Y..#',
  '#............X..#...P....#..O............#',
  '#..T...........H#........#H.........B....#',
  '##########################################',
];

const SEASONS = { spring: 4, summer: 7, autumn: 2 };

function diorama(season, num, color, plaque) {
  return {
    type: 'decal', decal: 'label', a: `${season.toUpperCase()}\n${num}`,
    b: { bg: color, fg: '#fff8f0', w: 512, h: 512, font: 'bold 150px Impact', ww: 1.7, hh: 1.7, border: '#2a0a14', emissive: 0.25 },
    y: 1.7, read: true, title: `${season[0].toUpperCase() + season.slice(1)} Diorama`, consume: false,
    text: plaque,
    onRead: (g) => {
      g.flags['num_' + season] = true;
      if (!g.flags.dollsAwake) {
        g.flags.dollsAwake = true;
        g.later(2.5, () => {
          for (const id of ['dot', 'dash']) g.getEnemy(id).activate('idle');
          g.audio.porcelain(g.player.pos.clone().setX(g.player.pos.x + 3), 0.5);
          g.say('(Behind you: the tiny click of porcelain on tile.)', '');
          g.later(3, () => g.say('Those two dolls in the gallery… they weren\'t facing this way before. Don\'t take your eyes off them.', RILEY));
        });
      }
    },
  };
}

export default {
  id: 4,
  title: 'Dot & Dash',
  subtitle: 'The Toy Showroom & Seasonal Revue',
  spawnYaw: 0,
  theme: {
    wall: { base: '#d39aa8', alt: '#c28392', motif: 'hearts', wains: '#4a1424', trim: '#2a0812', seed: 41 },
    floor: { kind: 'checker', opts: { a: '#e8d8d8', b: '#3a1a24', seed: 4 }, rough: 0.35 },
    floorScale: 1,
    ceiling: { kind: 'stone', opts: { a: '#2a1a20' } },
    wallHeight: 3.8,
    fog: { color: '#0b0507', density: 0.05 },
    lampColor: '#ffb0c8', lampIntensity: 12, lampRange: 14,
    hemi: ['#a06080', '#1a0810', 0.07],
    footstep: 'hard',
    decor: ['displayCase', 'shelf', 'plushPile', 'shelf'],
    furnish: ['arcadeCabinet','vendingMachine','partyTable','trashCan','wetFloorSign','wallClock','fireExtinguisher','arcadeCabinet'],
    decorDensity: 0.08,
    dress: { room: 'showroom', corridor: 'hall', zones: [[20, 29, 'breakroom']] },
    clutter: ['boxes', 'crate'],
    posters: [['dot', 'Dot & Dash Dance!'], ['dot', 'The Seasonal Revue'], ['dot', 'Don\'t blink!'], ['sunny', 'Smile with Sunny!']],
    graffiti: ['DON\'T BLINK', 'THEY MOVE WHEN\nYOU DON\'T LOOK', 'DANCE WITH US', 'WALK\nBACKWARDS'],
    graffitiColor: '#7a0a2a',
    music: { root: 52, bright: 340, noise: 1400, noiseVol: 0.12, vol: 0.18 },
  },
  itemNames: { displaykey: 'Display Key' },
  legend: {
    K: { type: 'door', id: 'stagedoor', lock: '__code', lockText: 'STAGE DOOR', lockedHint: 'Locked. A keypad on the wall wants a 3-digit code.' },
    Q: { type: 'door', id: 'autumndoor', lock: 'displaykey', lockText: 'AUTUMN', lockedHint: 'AUTUMN DIORAMA — closed for repairs. Locked with a display key.' },
    C: { type: 'prop', prop: 'displayCase', wall: false, yaw: 0 },
    Y: { type: 'prop', prop: 'displayCase', wall: false },
    S: { type: 'prop', prop: 'mascotStatue', opts: { kind: 'dot' }, wall: false, yaw: 0 },
    R: { type: 'prop', prop: 'desk', wall: false, yaw: 0 },
    V: { type: 'enemy', kind: 'dot', id: 'dot', active: false, visibleDormant: true, cfg: { chase: 3.1 }, yaw: Math.PI / 2 },
    W: { type: 'enemy', kind: 'dash', id: 'dash', active: false, visibleDormant: true, cfg: { chase: 3.3 }, yaw: -Math.PI / 2 },
    1: diorama('spring', SEASONS.spring, '#3a8a4a', 'SPRING REVUE — "Blossom Waltz"\n\nA painted meadow. Porcelain dancers frozen mid-twirl under paper cherry blossoms.\n\nThe lead dancer\'s number is painted huge on the backdrop: <b>4</b>.'),
    2: diorama('summer', SEASONS.summer, '#c89a1a', 'SUMMER REVUE — "Sunshine Jig"\n\nA cardboard beach with a grinning paper sun. One dancer\'s head has been turned all the way around.\n\nDancer number on the backdrop: <b>7</b>.'),
    3: diorama('autumn', SEASONS.autumn, '#b8501a', 'AUTUMN REVUE — "Falling Leaves"\n\nReal dead leaves, ankle deep. Every dancer is lying down, "sleeping".\n\nDancer number on the backdrop: <b>2</b>.'),
    4: diorama('winter', 9, '#2a5ab8', 'WINTER REVUE — CANCELLED\n\nA tape X across the whole stage. Someone has scratched the dancers\' faces off.\n\nThe backdrop says <b>9</b>, but a "CANCELLED" sticker covers the show order.'),
    5: { type: 'keypad', code: '472', door: 'stagedoor', hint: 'STAGE DOOR · 3 DIGITS', onSuccess: (g) => { g.flags.stageOpen = true; g.say('Four, seven, two. Spring, summer, autumn.', RILEY); } },
    X: { type: 'item', item: 'displaykey', name: 'Display Key', prop: 'key', propOpts: { color: '#ff9ec2' }, table: true },
    E: { type: 'exit', sign: 'STAGE', prompt: 'Slip through the stage curtain', fn: (g) => { g.say('You slip through the stage curtain. The applause track starts playing to an empty theatre.', ''); for (const e of g.enemies) e.deactivate(); g.later(2.2, () => g.completeChapter()); } },
    '?': { type: 'trigger', fn: (g) => { g.flag('sawStage'); g.say('The stage door. Keypad lock. The curator would know the code.', RILEY); } },
    N: { type: 'note', title: 'Curator\'s Memo', table: true, onRead: (g) => g.flag('readCurator'),
      text: 'SHOWROOM — STAFF ONLY\n\nAfter the Winter Revue incident the STAGE DOOR code has been changed.\n\nNew code = the lead dancers\' numbers from our Seasonal Revue, in SHOW ORDER:\n<b>SPRING, then SUMMER, then AUTUMN.</b>\n\nThe numbers are painted on each diorama\'s backdrop. Do NOT use Winter\'s number — Winter is cancelled.\n\nAutumn diorama is locked (vandalism). DISPLAY KEY is in my office.\n\n— M. Okafor, Curator' },
    O: { type: 'note', title: 'Care Instructions: Dot & Dash', table: true,
      text: 'DOT & DASH — PORCELAIN DANCER PAIR\n\n· Dot & Dash are SHY. They will never move while someone is looking at them.\n· Customers report the dolls "changing poses" between glances. This is a feature.\n· If you need to turn your back on them, walk backwards.\n· Do not stand in the dark with them. Do not let them get behind you.\n· Do not hide and peek. They know.\n\nThere are 24 decorative dancer dolls on the showroom floor. There should be 22.' },
    T: { type: 'tape', title: 'Curator Okafor — The Winter Revue', voice: { pitch: 0.95, rate: 0.95 },
      text: 'OKAFOR: The Winter Revue was Dr. Marlowe\'s idea. A live show. Dot and Dash would dance for the children with the Heart Engine running.\n\nOKAFOR: They danced beautifully. For three hours. The music stopped after the first song but they kept dancing.\n\nOKAFOR: Little Priya asked them to stop. They stopped. Then she looked away, just for a second, to find her mother.\n\n[long pause]\n\nOKAFOR: Her mother says Priya was right there. Holding her hand. And then the dolls were holding it instead.' },
    U: { type: 'tape', title: 'Gus Petrakis — Maintenance Log 2', voice: { pitch: 0.75, rate: 0.95 },
      text: 'GUS: Log, June \'97. Dot and Dash don\'t show up on the security tapes moving. Not once. But every morning they\'re somewhere new.\n\nGUS: I pointed a camera at Dot all night. She didn\'t move. I pointed it at Dash all night — she didn\'t move either. Dot did.\n\nGUS: They know which one you\'re watching.\n\nGUS: Marlowe says the Heart taught them "manners". Says they learned it from a little girl who played statues. Freeze when someone looks.\n\nGUS: Which little girl, Evelyn? Which one?' },
  },
  map,
  objectives: [
    { text: 'Find a way through the showroom', done: (g) => g.flags.sawStage || g.flags.readCurator },
    { text: 'Find the curator\'s office and the stage door code<br><span class="small">Offices are south of the gallery.</span>', done: (g) => g.flags.readCurator },
    { text: (g) => countText('Find the dancers\' numbers in the Spring, Summer and Autumn dioramas', ['spring', 'summer', 'autumn'].filter((s) => g.flags['num_' + s]).length, 3) + (g.has('displaykey') || g.door('autumndoor').unlocked ? '' : '<br><span class="small">Autumn is locked — the curator kept a display key.</span>'),
      done: (g) => g.flags.num_spring && g.flags.num_summer && g.flags.num_autumn },
    { text: 'Enter the code at the stage door (north corridor)<br><span class="small">Spring, Summer, Autumn — in that order.</span>', done: (g) => g.flags.stageOpen },
    { text: 'Get onto the stage', done: () => false },
  ],
  intro(g) {
    g.say('The Showroom. Every shelf full of dolls, every doll smiling at the door.', RILEY);
    g.later(6, () => g.say('Something about the way they\'re all posed… like they stopped the moment I walked in.', RILEY));
  },
};
