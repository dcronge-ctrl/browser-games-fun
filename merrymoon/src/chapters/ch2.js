// CHAPTER 2 — The Assembly Line. Factory floor, Chompsy patrols. Repair Line 1 and reach the cargo lift.
import { POSTERS, RILEY, countText, slotDevice, lampsOn } from './helpers.js';

const map = [
  '############################################',
  '#.......##........##.B......##..E..#.......#',
  '#.N..R..##..W...F.##..Y.....##.....#...L...#',
  '#...L...##...L....##...L....##..L..#.......#',
  '#.....K.##.T......##......F.##.....#..####.#',
  '#.......##........##........##.....#.......#',
  '####D########D#########D########S###....F..#',
  '#...$..........H................?B.#.......#',
  '#..a.L.......L.......L......L....b.#.####..#',
  '#...........M.......M..............#.......#',
  '#.......#.......#.......#......#...D......H#',
  '#...................g......M.......#.......#',
  '#H.................................#..####.#',
  '#........!........................H#.......#',
  '#........GCCCCCCCC.CCCCCCCCC.......#...f...#',
  '#..................................#.......#',
  '#....L.......L.......L......L......#.####..#',
  '#...M...#.......#.e.....#......#...#.......#',
  '#.................A................D...L...#',
  '#..................................#B......#',
  '#..CCCCCCCCCC.......CCCCCCCCCCC....#.......#',
  '#.................................H#########',
  '#H...Z.............................#.......#',
  '#.......#.......#...M...#......#...#...U...#',
  '#...........M..............M.......#.......#',
  '#..d.L.......L.......L......L....c.Q.......#',
  '#.........................H........#...L..H#',
  '###D#############D#########D########.......#',
  '#....L.#######........##.......#####.......#',
  '#..P...#######...LV...##...LJ..#####.....F.#',
  '#....B.#######......O.##H....B.#####.......#',
  '############################################',
];

function startLine(g) {
  g.flags.lineOn = true;
  g.audio.metalClank(g.player.pos, 0.7);
  g.shake = 0.6;
  // klaxon
  for (let i = 0; i < 6; i++) g.later(i * 0.9, () => { g.audio.tone(440, 0.4, 0.18, 'sawtooth'); g.audio.tone(330, 0.4, 0.18, 'sawtooth', null, null, 0.42); });
  g.later(0.5, () => g.say('LINE ONE START. ALL FLOOR UNITS: TIDY UP. TIDY UP. TIDY UP.', 'Factory PA', { pitch: 1.4, rate: 1.05 }));
  g.audio.loopNoise(g.level.center(18, 14, 1), 300, 0.08, 'lowpass');
  g.unlockDoor('liftshutter', true);
  wakeChasers(g, 1.5);
  g.later(4, () => g.say('The lift! The shutter up north is opening — go, go!', RILEY));
}

function wakeChasers(g, delay) {
  const a = g.getEnemy('chompsy'), b = g.getEnemy('chompsy2');
  for (const e of [a, b]) { e.cfg.chase = g.settings.difficulty === 'easy' ? 4.1 : 4.6; }
  g.later(delay, () => {
    b.activate('search');
    for (const e of [a, b]) { e.lastSeen = g.player.pos.clone(); e.startChase(); }
  });
}

export default {
  id: 2,
  title: 'The Assembly Line',
  subtitle: 'Factory Floor — Lines 1 & 2',
  spawnYaw: 0,
  theme: {
    style: 'industrial',
    wall: { base: '#5a5348', alt: '#4a443a', motif: 'bricks', wains: '#33322e', trim: '#1c1b19', seed: 21 },
    floor: { kind: 'concrete', opts: { a: '#5c5a54', seed: 7 } },
    ceiling: { kind: 'metal', opts: { a: '#26282c' } },
    wallHeight: 6,
    fog: { color: '#070605', density: 0.035 },
    lampColor: '#ffb060', lampIntensity: 24, lampRange: 20,
    hemi: ['#5a6070', '#1a140c', 0.07],
    footstep: 'hard',
    decor: ['crate', 'barrel', 'boxes', 'shelf', 'pipes', 'crate', 'boxes'],
    furnish: ['fireExtinguisher','bulletinBoard','wallClock','trashCan','mopBucket','wetFloorSign','vendingMachine','fireExtinguisher'],
    decorDensity: 0.1,
    dress: { room: 'factory', corridor: 'factoryHall', zones: [[3, 3, 'office'], [13, 3, 'breakroom'], [22, 3, 'office'], [38, 10, 'office'], [38, 26, 'office'], [4, 29, 'breakroom'], [18, 29, 'office'], [26, 29, 'office']] },
    clutter: ['crate', 'barrel', 'boxes'],
    posters: POSTERS,
    graffiti: ['TIDY UP\nTIDY UP', 'CHOMP CHOMP', 'WHERE IS\nMIKEY', 'OFF THE FLOOR\nAFTER 9'],
    music: { root: 41, bright: 380, noise: 500, vol: 0.22 },
    ambientKind: 'factory',
  },
  itemNames: { gear: 'Drive Gear', qckey: 'QC Keycard' },
  legend: {
    E: { type: 'exit', sign: 'CARGO LIFT', prompt: 'Ride the cargo lift', lift: true, when: (g) => g.flags.lineOn, fn: (g) => {
      g.say('The lift cage slams shut. Teeth scrape the bars as it rises…', '');
      g.audio.metalClank(g.player.pos, 0.8);
      for (const e of g.enemies) e.deactivate();
      g.later(2.4, () => g.completeChapter());
    } },
    S: { type: 'door', style: 'shutter', id: 'liftshutter', lock: '__line', lockText: 'LINE 1 OFFLINE', lockedHint: 'The cargo lift is interlocked with Line 1. The line has to be running.', onLocked: (g) => g.flag('sawLift') },
    Q: { type: 'door', id: 'qcdoor', lock: 'qckey', lockText: 'QUALITY CONTROL', lockedHint: 'QUALITY CONTROL — keycard access only.' },
    C: { type: 'prop', prop: 'conveyor', wall: false, yaw: Math.PI / 2, opts: { len: 2.6 } },
    M: { type: 'prop', prop: 'machine', wall: false, yaw: 0 },
    R: { type: 'prop', prop: 'desk', wall: false, yaw: 0 },
    K: { type: 'item', item: 'qckey', name: 'QC Keycard', prop: 'keycard', propOpts: { color: '#ff5030' }, table: true },
    F: { type: 'item', item: 'gear', name: 'Drive Gear', prop: 'gear' },
    G: { ...slotDevice({ item: 'gear', total: 4, flag: 'gearsIn', verb: 'Install drive gear', prop: 'gearbox', doneText: 'Gearbox repaired',
      needText: (g) => `Line 1 gearbox: ${g.flags.gearsIn || 0}/4 drive gears`,
      onEach: (g, e, n) => { g.emitNoise(e.obj.position, 9, 'clank'); if (n === 1) g.say('One in. It\'s loud — anything nearby heard that.', RILEY); },
      onFull: (g) => g.say('That\'s all four. Now the line needs starting from the control booth.', RILEY) }), wall: false, yaw: -Math.PI / 2, hold: 1.0 },
    V: { type: 'use', prop: 'lever', id: 'linelever', hold: 1.5, prompt: 'Start Line 1', usedText: 'Line 1 is running',
      canUse: (g) => ((g.flags.gearsIn || 0) >= 4 ? true : 'Line 1 gearbox is missing gears'),
      onUse: (g, e) => { e.obj.userData.arm.rotation.x = -0.7; startLine(g); } },
    A: { type: 'enemy', kind: 'chompsy', id: 'chompsy', patrol: 'agbfced', pause: 1.0 },
    Z: { type: 'enemy', kind: 'chompsy', id: 'chompsy2', active: false },
    '!': { type: 'trigger', fn: (g) => g.say('The head of Line 1. That gearbox has empty sockets.', RILEY) },
    '?': { type: 'trigger', fn: (g) => { g.flag('sawLift'); g.say('Cargo lift. "Interlocked with Line 1" — great.', RILEY); } },
    '$': { type: 'trigger', fn: (g) => g.say('FOREMAN. If anyone knew how to get out of here, it was them.', RILEY) },
    W: { type: 'decal', decal: 'label', a: 'PAINT', b: { bg: '#2a6b3a', fg: '#fff', ww: 1.4, hh: 0.4 }, y: 2.6 },
    Y: { type: 'decal', decal: 'label', a: 'STUFFING', b: { bg: '#6b2a3a', fg: '#fff', ww: 1.4, hh: 0.4 }, y: 2.6 },
    N: { type: 'note', title: 'Foreman\'s Clipboard', table: true, onRead: (g) => g.flag('readForeman'),
      text: 'LINE 1 — DOWN AGAIN (8/8/97)\n\nDrive gears stripped. I pulled four replacements and stashed them where I was working:\n · one in PAINT\n · one in STUFFING\n · one in the WAREHOUSE (between the shelves)\n · one locked in QUALITY CONTROL — QC keycard is on my desk.\n\nGearbox is at the HEAD of Line 1 (west end). Start the line from the CONTROL BOOTH down south.\n\nCargo lift won\'t move unless Line 1 is running. Safety interlock. Don\'t ask.\n\nAnd for the love of God: the Chompsy units are set to TIDY UP after 9pm. They "tidy" anything that moves. Stay off the floor.\n\n— Dale' },
    O: { type: 'note', title: 'Control Booth Procedure', table: true,
      text: 'LINE 1 START PROCEDURE\n\n1. Confirm all four drive gears seated.\n2. Hold the START lever until the klaxon sounds.\n\n⚠ WARNING: the line klaxon signals ALL floor units to begin cleanup.\nDo not be on the floor when the klaxon sounds.\n\n(Scribbled below:) the units are FAST when they hear the klaxon. faster than you. RUN.' },
    J: { type: 'note', title: 'Break Room Notice', table: true,
      text: 'LOST & FOUND\n\nHas anyone seen Mikey from Stuffing? His locker\'s still full and his car has been in the lot for three days.\n\nLast seen: walking Line 2 at closing, said he heard a kid crying inside a Chompsy unit.\n\nQC says the unit passed inspection. "Smiling within tolerance."' },
    T: { type: 'tape', title: 'Dr. Marlowe — Memo to Engineering', voice: { pitch: 1.05, rate: 0.92 },
      text: 'MARLOWE: Evelyn Marlowe, memo to engineering.\n\nThe Kindness Cores remain... adequate. Children love them for a week, then they become furniture. A friend that only pretends to love you is not a friend.\n\nThe Heart Engine changes that. During sleepovers it will listen. Laughter, names, the way a child says goodnight — the Engine learns it all and gives it to the friends.\n\nThe friends will not pretend anymore. They will remember. They will keep.\n\nThat is what Merrymoon promises. Every dream comes true. Every night.' },
    U: { type: 'tape', title: 'QC Inspection — Unit C-04', voice: { pitch: 0.9, rate: 1.0 },
      text: 'INSPECTOR: Unit C-04, Chompsy, final QC. Jaw servo — pass. Wheel base — pass. Smile — within tolerance.\n\n[a wet click]\n\nINSPECTOR: Uh. Jaw closed on the test dowel. Won\'t open. Pressure gauge is off the scale.\n\nINSPECTOR: ...is it making that noise? That\'s — is that crying? It sounds like it\'s coming from inside the—\n\n[the unit speaks, cheerful]: TIDY UP! TIDY UP!\n\nINSPECTOR: Mark it as passed. Just mark it passed. I want it off my table.' },
  },
  map,
  objectives: [
    { text: 'Explore the factory floor. Find the foreman\'s office.', done: (g) => g.flags.readForeman,
      onDone: (g) => g.say('Four gears. Paint, Stuffing, the warehouse, and QC. Fine.', RILEY) },
    { text: (g) => countText('Find replacement drive gears', g.count('gear') + (g.flags.gearsIn || 0), 4) + '<br><span class="small">Paint · Stuffing · Warehouse · Quality Control (keycard)</span>',
      done: (g) => g.count('gear') + (g.flags.gearsIn || 0) >= 4 },
    { text: (g) => countText('Install the gears in the Line 1 gearbox (west end of the line)', g.flags.gearsIn || 0, 4), done: (g) => (g.flags.gearsIn || 0) >= 4 },
    { text: 'Start Line 1 from the control booth (south)', done: (g) => g.flags.lineOn },
    { text: 'RUN to the cargo lift! (north)', done: () => false },
  ],
  intro(g) {
    g.say('The elevator dumped me on the factory floor. Everything\'s still set up like they just walked out.', RILEY);
    g.later(6, () => { g.audio.squeak(g.level.center(18, 17, 1), 0.4); g.say('(Squeaking wheels, somewhere in the dark.)'); });
    g.later(9, () => g.say('Something\'s rolling around out there. I should stay low and quiet. Crouch with C.', RILEY));
  },
  onRespawn(g) {
    if (g.flags.lineOn) wakeChasers(g, 3);
  },
};
