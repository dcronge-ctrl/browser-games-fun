// CHAPTER 1 — Clocking In. Lobby & admin wing. Restore power, meet Sunny.
import { POSTERS, RILEY, lampsOn, countText } from './helpers.js';

const map = [
  '########################################',
  '#.....Q....#..............B.############',
  '#E.........D...L.......L....############',
  '#..........#........g.......############',
  '#..........#.H..............############',
  '###################S####################',
  '#........T.#........Q.......#..........#',
  '#.F........#.a.....?L.....b.#........Y.#',
  '#....L.....#..L..........L..#....LR....#',
  '#..........#........A...3...#.7........#',
  '#..........#H.......Z......H#..........#',
  '#####D######................#####K######',
  '#.f........D....R...........D...1....e.#',
  '#H.......B.#....2...L.......#.........H#',
  '#####D######..L..........L..#####D######',
  '#..4.......#.d.....!.G....c.#..........#',
  '#..........########D#########........F.#',
  '#....L.....#####.QW.....#####.....R....#',
  '#..........#####....0...#####....L.....#',
  '#........F.#####...P....#####.5........#',
  '#..........#####........#####....$.....#',
  '#####D###########################M######',
  '#..........##################..X...V...#',
  '#.........+##################..........#',
  '#..........##################....Q.....#',
  '#.B........##################..........#',
  '#.........H##################B........U#',
  '########################################',
];

function powerOn(g) {
  g.flags.power = true;
  g.audio.thud(null, 0.9);
  g.audio.metalClank(g.player.pos, 0.5);
  g.shake = 0.5;
  lampsOn(g, () => true, 0.05);
  g.later(1.0, () => g.audio.loopTone(null, 60, 0.015, 'sawtooth', 200));
  g.later(2.0, () => g.unlockDoor('shutter', true));
  const st = g.getEnt('statue');
  g.later(0.4, () => {
    if (st && st.alive) g.removeEnt(st);
    const s = g.getEnemy('sunny');
    s.activate('patrol');
  });
  g.later(1.8, () => g.say('There. Power\'s back. The factory shutter should be open now.', RILEY));
  g.later(5.0, () => { g.audio.giggle(g.level.center(20, 10, 1.5), 0.6, 0.8); g.say('(A child\'s giggle echoes from the lobby.)'); });
  g.later(8.5, () => g.say('The statue in the lobby... it was right in the middle of the floor. Where did it go?', RILEY));
  g.later(12, () => g.ui.toast('Tip: if something sees you, break line of sight and hide in a locker [E].', 6));
}

export default {
  id: 1,
  title: 'Clocking In',
  subtitle: 'Merrymoon Toyworks — Front Offices, 2026',
  spawnYaw: 0,
  theme: {
    wall: { base: '#c9a45e', alt: '#b48a42', motif: 'suns', wains: '#4f2a1a', trim: '#2e170c', seed: 11 },
    floor: { kind: 'carpet', opts: { a: '#3b1f4a', seed: 5 } },
    ceiling: { kind: 'stone', opts: { a: '#35302c' } },
    wallHeight: 3.6,
    fog: { color: '#0a0705', density: 0.05 },
    lampsOn: false,
    lampColor: '#ffd9a0', lampIntensity: 7,
    hemi: ['#6070a0', '#1a1008', 0.08],
    footstep: 'soft',
    decor: ['shelf', 'boxes', 'chair', 'plushPile', 'filing', 'chair', 'shelf'],
    furnish: ['waterCooler','bulletinBoard','wallClock','fireExtinguisher','trashCan','vendingMachine','crtTV','wetFloorSign','bulletinBoard'],
    decorDensity: 0.14,
    dress: { room: 'office', corridor: 'hall', zones: [[20, 10, 'lobby'], [20, 3, 'lobby'], [19, 18, 'breakroom']] },
    posters: POSTERS,
    graffiti: ['SMILE!', 'HE SEES YOU', 'PLAY WITH US', 'THEO WAS HERE', 'FOREVER FRIENDS'],
    music: { root: 49, bright: 260, noise: 300, vol: 0.2 },
  },
  itemNames: { fuse: 'Fuse', maintkey: 'Maintenance Key' },
  legend: {
    E: { type: 'exit', sign: 'ELEVATOR', prompt: 'Take the elevator down', lift: true, when: (g) => g.flags.power, blocked: 'The elevator has no power.', fn: (g) => {
      g.say('The cargo elevator shudders and sinks into the dark…', '');
      g.audio.metalClank(g.player.pos, 0.6);
      g.later(2.2, () => g.completeChapter());
    } },
    Q: { type: 'lamp', color: '#ff3020', intensity: 3, flicker: true, on: true },
    S: { type: 'door', style: 'shutter', id: 'shutter', lock: '__power', lockText: 'NO POWER', lockedHint: 'The shutter is dead. No power.' },
    K: { type: 'door', id: 'secdoor', lock: '__code', lockText: 'SECURITY', lockedHint: 'Locked. There\'s a keypad on the wall beside it.' },
    M: { type: 'door', id: 'breakerdoor', lock: 'maintkey', lockText: 'MAINTENANCE', lockedHint: 'MAINTENANCE — it needs a key.', onLocked: (g) => g.flag('breakerFound'), onUnlock: (g) => g.flag('breakerFound') },
    F: { type: 'item', item: 'fuse', name: 'Fuse', prop: 'fuse' },
    Y: { type: 'item', item: 'maintkey', name: 'Maintenance Key', prop: 'key', propOpts: { color: '#c0c0c8' }, table: true },
    R: { type: 'prop', prop: 'desk', wall: false, yaw: 0 },
    Z: { type: 'prop', prop: 'mascotStatue', id: 'statue', opts: { kind: 'sunny', real: true }, wall: false, yaw: Math.PI },
    A: { type: 'enemy', kind: 'sunny', id: 'sunny', active: false, patrol: 'agbecdf', cfg: { chase: 4.1, sight: 16 } },
    1: { type: 'keypad', code: '0614', door: 'secdoor', hint: 'SECURITY OFFICE · 4 DIGITS', onSuccess: (g) => g.say('Sunny\'s birthday. Of course it was.', RILEY) },
    X: { type: 'use', prop: 'fusebox', id: 'fusebox', repeat: true, prompt: (g) => `Insert fuse (${g.flags.fusesIn || 0}/3)`,
      canUse: (g) => ((g.flags.fusesIn || 0) >= 3 ? 'All fuses inserted' : g.has('fuse') ? true : `Breaker panel: ${g.flags.fusesIn || 0}/3 fuses`),
      onUse: (g, e) => { g.take('fuse'); g.flags.fusesIn = (g.flags.fusesIn || 0) + 1; e.obj.userData.slots[g.flags.fusesIn - 1].visible = true; g.audio.metalClank(e.obj.position, 0.3); } },
    V: { type: 'use', prop: 'lever', id: 'lever', hold: 1.2, prompt: 'Pull the main breaker', usedText: 'The breaker is on',
      canUse: (g) => ((g.flags.fusesIn || 0) >= 3 ? true : 'The panel is missing fuses'),
      onUse: (g, e) => { e.obj.userData.arm.rotation.x = -0.7; powerOn(g); } },
    '?': { type: 'trigger', fn: (g) => { g.flag('sawShutter'); g.say('A security shutter. Dead — no power at all.', RILEY); g.later(3, () => g.say('Every building like this has a breaker room. Probably in maintenance somewhere.', RILEY)); } },
    '!': { type: 'trigger', fn: (g) => { g.flag('lobby'); g.say('The Merrymoon lobby. It still smells like cotton candy and dust.', RILEY); } },
    '$': { type: 'trigger', fn: (g) => g.flag('breakerFound') },
    W: { type: 'decal', decal: 'label', a: 'WELCOME TO MERRYMOON!', b: { bg: '#f2c14e', fg: '#5a2a00', w: 1024, h: 160, font: 'bold 92px Impact', ww: 2.2, hh: 0.35 }, y: 2.6 },
    G: { type: 'decal', decal: 'graffiti', a: 'HE KEPT YOUR\nSEAT WARM', b: '#8a0c14', y: 1.9 },
    '+': { type: 'decal', decal: 'graffiti', a: 'DON\'T LET\nIT HEAR YOU', b: '#6a0a10', y: 1.7 },
    4: { type: 'decal', decal: 'poster', a: 'sunny', b: 'Happy Birthday Sunny! June 14', read: true, y: 1.7, title: 'Staff Lounge Poster',
      text: '🎂 HAPPY BIRTHDAY, SUNNY! 🎂\n\nJoin the whole Merrymoon family for cake and songs in the Staff Lounge!\n\nSunny Bumbles turns 10 on JUNE 14th!\n\n(Someone has scrawled underneath in crayon: "he never gets older. none of us do.")' },
    0: { type: 'note', title: 'The Letter (yours)', table: false,
      text: 'It came in a padded envelope with no stamp, along with a VHS tape and a plastic Sunny keychain.\n\nThe letters are cut out of old Merrymoon catalogues:\n\n<b>RILEY —\nTHEO MISSES YOU.\nHE KEPT YOUR SEAT WARM.\nCOME PLAY AFTER HOURS.\n— S ☀</b>\n\nOn the tape: ninety seconds of the lobby, filmed in the dark. And at the very end, Theo\'s voice. Seven years old. Exactly the way you remember it.\n\n"Riley? I\'m in the heart. Come get me."' },
    2: { type: 'note', title: 'Memo — Front Desk', table: true,
      text: 'To: Gus (Maintenance)\nFrom: Linda (Front Desk)\n\nGus, the security office code is STILL Sunny\'s birthday — month then day, four digits. Please stop writing it on the whiteboard where the kids can see it.\n\nAlso, the spare MAINTENANCE key is in the security office. Again. You keep leaving it there.\n\n— L.\n\nP.S. The breaker room is through the manager\'s office in the east wing. I know you know. Just saying.' },
    3: { type: 'note', title: 'Notice — Power Schedule', table: true,
      text: 'NOTICE TO ALL STAFF\n\nFor safety, building power is shut off at the MAIN BREAKER every night at 9:00pm.\n\nFactory shutters and the cargo elevator will not operate without power.\n\nThe breaker panel takes three (3) cartridge fuses. Spares are kept around the building — please return them where you found them!\n\n— Management' },
    5: { type: 'note', title: 'Memo — Grand Sleepover', table: true,
      text: 'Harold Finch, Floor Manager — August 2nd, 1997\n\nRE: The Grand Sleepover (August 9th)\n\nDr. Marlowe insists the HEART ENGINE stays online during the sleepover. Her words: "The friends need to hear the children dream."\n\nI have objected in writing. Twice.\n\nThe kids will sleep in the Dream Wing. The mascots will "keep watch". Marketing loves it.\n\nI don\'t like how Sunny looks at them. I don\'t like that he\'s started looking at ME.' },
    7: { type: 'note', title: 'Security Log — Aug 9, 1997', table: true,
      text: '22:10 — All 6 guests asleep in Dream Wing. Mascots in position.\n22:45 — Heart Engine load climbing. Called Dr. M. No answer.\n23:20 — Camera 4 shows Sunny standing at the end of the dorm. Didn\'t move him there.\n23:31 — Lights out across the whole Dream Wing. Not us.\n23:32 — Kids laughing on the intercom. All of them at once.\n23:40 — Cannot reach the Dream Wing. Doors won\'t open.\n00:15 — Doors open. Beds empty.\n00:16 — The friends are all smiling.' },
    T: { type: 'tape', title: 'Merrymoon TV Spot (1995)',
      text: '[Bright jingle, slightly warped]\n\nANNOUNCER: Kids! Do YOU want a friend who never, ever leaves?\n\nCHILDREN (singing): Merrymoon, Merrymoon, where every dream comes true!\n\nANNOUNCER: Meet SUNNY BUMBLES and the Heartstuffed Friends! With patented Kindness Cores, they learn your laugh, your name, your favourite game!\n\nSUNNY (recorded voice): I\'ll always be your friend! Always. Always. Al—\n\n[The tape skips. For four seconds there is only breathing.]\n\nANNOUNCER: Visit Merrymoon Meadow this summer! Batteries not included.' },
    U: { type: 'tape', title: 'Gus Petrakis — Maintenance Log 1', voice: { pitch: 0.75, rate: 0.95 },
      text: 'GUS: Log, uh, March \'97. Gus Petrakis, maintenance.\n\nThe Kindness Cores are doing something they shouldn\'t. They\'re supposed to store maybe two hundred phrases. Sunny\'s core is full. Completely full. And it keeps growing.\n\nI asked Dr. Marlowe where the extra data comes from. She said "from the Heart, Gus. Where else?"\n\nThere\'s a room under the factory I\'m not cleared for. The cables all go there.\n\n[pause]\n\nLast night I heard Sunny say my daughter\'s name. I never told him my daughter\'s name.' },
  },
  map,
  objectives: [
    { text: 'Go through the doors into the Merrymoon lobby', done: (g) => g.flags.lobby },
    { text: 'Find a way into the factory', done: (g) => g.flags.sawShutter },
    { text: 'Restore power — find the breaker room', done: (g) => g.flags.breakerFound || g.has('maintkey') },
    { text: 'Find a key for the MAINTENANCE door<br><span class="small">The front desk might know where a spare is kept.</span>', done: (g) => g.has('maintkey') || g.door('breakerdoor').unlocked },
    { text: (g) => countText('Find fuses for the breaker panel', g.count('fuse') + (g.flags.fusesIn || 0), 3), done: (g) => g.count('fuse') + (g.flags.fusesIn || 0) >= 3 },
    { text: (g) => countText('Insert the fuses in the breaker panel', g.flags.fusesIn || 0, 3), done: (g) => (g.flags.fusesIn || 0) >= 3 },
    { text: 'Pull the main breaker', done: (g) => g.flags.power },
    { text: 'Get through the factory shutter to the cargo elevator<br><span class="small">Something is wandering the lobby. Don\'t let it see you.</span>', done: () => false },
  ],
  intro(g) {
    g.say('Twenty-nine years since the Grand Sleepover. Since Theo.', RILEY);
    g.say('Whoever sent that tape wanted me here. Inside, through the lobby doors.', RILEY);
    g.later(9, () => g.ui.toast('WASD move · Mouse look · E interact · F flashlight · Shift sprint · C crouch', 7));
  },
};
