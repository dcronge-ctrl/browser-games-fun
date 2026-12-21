// CHAPTER 6 — The Boiler Depths. Bleed the pressure, fuel the generator, ride the freight elevator.
import { RILEY, countText, steamVent, lampsOn } from './helpers.js';

const map = [
  '############################################',
  '#.....B##......H##........##......H##.....B#',
  '#...LN.##...V...##.x..F...##...V.x.##......#',
  '#..P...##...L...##...L....##...L...##...LT.#',
  '#......##.x...x.##......x.##.x.....##......#',
  '#H.....##.......##.......H##.......##......#',
  '###D########D########D#########D#######D####',
  '#.......L............e...........L.........#',
  '#.........Y.........L.....................H#',
  '###D########D##################D#######D####',
  '#H.....#H.................Y........B#......#',
  '#.g.L..#..a...#.......A......#...b..#....L.#',
  '#...Z..#.....L.......L........L.....#..##..#',
  '#####..#...#....................#...#....x.#',
  '#......#.........%%%%%%%%%%.........#.Y....#',
  '#.Y..h.#.Y.......%%%%%%%%%%.........#..##..#',
  '#......D.........%%%%%%%%%%.........D.....V#',
  '#..#####.........%%%%%%%%%%.........#......#',
  '#......#.........%%%%%%%%%%.......Y.#.x##..#',
  '#.i.L..#.........%%%%%%%%%%.........#......#',
  '#B.....#...#....................#...#......#',
  '#####..#.....L.......L........L.....#..##L.#',
  '#.....H#..d...#..............#...c..#.....B#',
  '#.F..j.#........Y..................H#H.....#',
  '#####D######D##################D########D###',
  '#....................L.....................#',
  '#H......L............f..Y......?..L.......H#',
  '############D########D#########Q############',
  '#########.......##H......B##........#......#',
  '#########.....x.##.O......##...L....#......#',
  '#########.x.L...##...L....##........S.....E#',
  '#########...V...##......U.##..G..C..#......#',
  '#########H.....B##........##........#......#',
  '############################################',
];

function wake(g, delay) {
  g.later(delay, () => {
    const c = g.getEnemy('chompsy'), l = g.getEnemy('lulla');
    c.cfg.chase = g.settings.difficulty === 'easy' ? 4.2 : 4.7;
    for (const e of [c, l]) { if (!e.active) e.activate('search'); e.lastSeen = g.player.pos.clone(); e.startChase(); }
  });
}

function startGenerator(g, e) {
  g.flags.genOn = true;
  g.audio.metalClank(e.obj.position, 0.8);
  g.audio.loopTone(e.obj.position, 48, 0.12, 'sawtooth', 300);
  g.audio.loopNoise(e.obj.position, 200, 0.2, 'lowpass');
  g.shake = 0.6;
  g.emitNoise(e.obj.position, 60, 'generator');
  lampsOn(g, (l) => l.group === 'elev', 0.15);
  g.unlockDoor('elevshutter', true);
  g.say('It caught! The freight elevator has power!', RILEY);
  g.later(2.5, () => g.say('…and everything down here heard it.', RILEY));
  wake(g, 1.5);
}

const valve = {
  type: 'use', prop: 'valve', wall: false, hold: 3, repeat: true,
  prompt: 'Close the pressure valve',
  canUse: (g, e) => (e.closed ? 'Valve closed' : true),
  holdSound: (g, e) => { g.audio.creak(e.obj.position, 0.12); e.obj.userData.wheel.rotation.z += 0.5; },
  onUse: (g, e) => {
    e.closed = true;
    g.flags.valves = (g.flags.valves || 0) + 1;
    g.audio.steam(e.obj.position, 2.5, 0.35);
    g.audio.metalClank(e.obj.position, 0.35);
    g.emitNoise(e.obj.position, 13, 'valve');
    if (g.flags.valves >= 4) {
      g.later(1.5, () => {
        g.audio.steam(null, 3, 0.3);
        g.unlockDoor('genroom');
        g.say('A long hiss from the boiler, then silence. Pressure\'s down — the generator room should unseal.', RILEY);
      });
    } else g.say(`Valve closed. ${4 - g.flags.valves} to go.`, RILEY);
  },
};

export default {
  id: 6,
  title: 'The Boiler Depths',
  subtitle: 'Sub-Level B2 — Heating, Pumps & Freight',
  spawnYaw: Math.PI,
  theme: {
    style: 'industrial',
    wall: { base: '#4a4440', alt: '#2e2a27', motif: 'pipes', wains: '#2a2420', trim: '#151210', seed: 61 },
    wall2: { base: '#6a2a1a', alt: '#4a1a10', motif: 'bricks', wains: '#3a1208', trim: '#1a0804', seed: 62 },
    floor: { kind: 'metal', opts: { a: '#3a3d42', seed: 14 }, rough: 0.5, metal: 0.4 },
    ceiling: { kind: 'metal', opts: { a: '#1e1e22' } },
    wallHeight: 4.5,
    fog: { color: '#0a0504', density: 0.055 },
    lampColor: '#ff6a3a', lampIntensity: 12, lampRange: 13,
    hemi: ['#804030', '#100604', 0.06],
    footstep: 'metal',
    decor: ['barrel', 'pipes', 'crate', 'barrel', 'machine', 'boxes'],
    furnish: ['fireExtinguisher','mopBucket','wallClock','trashCan','bulletinBoard','fireExtinguisher'],
    decorDensity: 0.1,
    dress: { room: 'boiler', corridor: 'boilerHall', zones: [[3, 3, 'office']] },
    clutter: ['barrel', 'crate', 'boxes'],
    posters: [['warning', 'Hearing protection required'], ['warning', 'Do not open: high pressure'], ['chompsy', 'Tidy up!']],
    graffiti: ['TURN BACK', 'GUS WENT\nDOWN HERE', 'IT\'S WARM\nIN THE HEART', 'HE OPENS\nDOORS NOW'],
    music: { root: 36, bright: 240, noise: 180, noiseVol: 0.35, vol: 0.22 },
    ambientKind: 'factory',
  },
  itemNames: { fuel: 'Fuel Can' },
  legend: {
    Q: { type: 'door', id: 'genroom', lock: '__pressure', lockText: 'HIGH PRESSURE', lockedHint: 'GENERATOR ROOM — sealed while boiler pressure is high.', onLocked: (g) => g.flag('sawGen') },
    S: { type: 'door', style: 'shutter', id: 'elevshutter', lock: '__gen', lockText: 'NO POWER', lockedHint: 'Freight elevator: no power. The generator is right here.' },
    V: valve,
    F: { type: 'item', item: 'fuel', name: 'Fuel Can', prop: 'canister' },
    G: { type: 'use', prop: 'generator', wall: false, yaw: 0, repeat: true, id: 'generator',
      prompt: (g) => ((g.flags.fuelIn || 0) < 2 ? `Pour fuel into the generator (${g.flags.fuelIn || 0}/2)` : `Pull the starter cord (${g.flags.pulls || 0}/3)`),
      canUse: (g) => (g.flags.genOn ? 'The generator is roaring' : (g.flags.fuelIn || 0) < 2 ? (g.has('fuel') ? true : `Generator: fuel ${g.flags.fuelIn || 0}/2`) : true),
      holdSound: (g, e) => g.audio.burst(e.obj.position, 800, 0.2, 0.05),
      onUse: (g, e) => {
        if ((g.flags.fuelIn || 0) < 2) {
          g.take('fuel'); g.flags.fuelIn = (g.flags.fuelIn || 0) + 1;
          g.audio.burst(e.obj.position, 500, 1.2, 0.15, 'lowpass');
          if (g.flags.fuelIn === 2) g.say('Tank\'s full. Now the cord. This is going to be loud.', RILEY);
          return;
        }
        g.flags.pulls = (g.flags.pulls || 0) + 1;
        g.audio.tone(70, 0.5, 0.4, 'sawtooth', e.obj.position, 40);
        g.audio.burst(e.obj.position, 300, 0.6, 0.4, 'lowpass');
        g.emitNoise(e.obj.position, 20, 'cord');
        g.shake = 0.3;
        if (g.flags.pulls >= 3) startGenerator(g, e);
        else g.say(g.flags.pulls === 1 ? 'It coughs… come on…' : 'Almost — one more!', RILEY);
      },
      get hold() { return 1.0; } },
    C: { type: 'prop', prop: 'machine', wall: false, yaw: Math.PI, opts: { color: '#5a3a2a' } },
    Y: steamVent(8),
    E: { type: 'exit', sign: 'FREIGHT LIFT', prompt: 'Ride the freight elevator', lift: true, when: (g) => g.flags.genOn, lamp: { group: 'elev', off: true, color: '#ffd9a0' },
      fn: (g) => { g.say('The freight elevator grinds upward. Through the grate: stars. Real night air.', ''); for (const e of g.enemies) e.deactivate(); g.later(2.5, () => g.completeChapter()); } },
    A: { type: 'enemy', kind: 'chompsy', id: 'chompsy', patrol: 'aebcfd', pause: 1.2 },
    Z: { type: 'enemy', kind: 'lulla', id: 'lulla', patrol: 'ghij', pause: 2.5 },
    '?': { type: 'trigger', fn: (g) => { g.flag('sawGen'); g.say('GENERATOR ROOM. Sealed — "high pressure". The freight elevator must be on the other side.', RILEY); } },
    N: { type: 'note', title: 'Boiler Room Procedures', table: true, onRead: (g) => g.flag('readProc'),
      text: 'B2 — FREIGHT ELEVATOR STARTUP (Power failure)\n\n1. BLEED THE BOILER. Close all FOUR pressure valves:\n   · two in the NORTH valve rooms\n   · one in the EAST vents\n   · one in the SOUTH-WEST pump room\n   The generator room auto-seals while pressure is high.\n\n2. FUEL. The generator takes TWO cans. One is in North Storage. Ernie left the other one somewhere in the west pump maze. (Thanks, Ernie.)\n\n3. Pull the starter cord until it catches.\n\n⚠ The steam vents and the generator are LOUD. Whatever is down here will come and look.' },
    O: { type: 'note', title: 'Scrawled on a Crate', table: true,
      text: 'if you are reading this you came down the stairs like me\n\nthe crocodile thing rolls the big loop around the boiler. you can hear its wheels. wait for the squeak to pass.\n\nthe sheep thing is in the pumps on the west side. she cant see. she hears EVERYTHING. crouch.\n\nthe heart house is up top in the meadow. gus said thats where the off switch is\n\ngus didnt come back\n\n— E.' },
    T: { type: 'tape', title: 'Gus Petrakis — Maintenance Log 3', voice: { pitch: 0.75, rate: 0.95 },
      text: 'GUS: Last log. August 12th, \'97. Three days since the sleepover. The police came and went. Marlowe showed them the empty dorm and cried real tears.\n\nGUS: I\'m going to the Heart House. There\'s a manual shutdown in the core. Pull the heart cables, then the console. That\'s what the schematic says.\n\nGUS: Sunny follows me now. He\'s learned how to open doors. He stands outside the boiler room and hums.\n\nGUS: If somebody finds this — the kids aren\'t dead. They\'re IN there. Shut it down. Let them go.' },
    U: { type: 'tape', title: 'Unlabelled Tape (child\'s handwriting)', voice: { pitch: 1.6, rate: 1.0 },
      text: '[Static. Then a small voice, very close, like it\'s inside the speaker.]\n\nTHEO: Riley? Riley, I can hear you walking. Your shoes sound the same.\n\nTHEO: Sunny\'s listening too. He gets scared when you come closer. He thinks you\'re gonna take me away and then he\'ll be empty again.\n\nTHEO: It\'s not so bad in here. It\'s warm. But I\'m tired of being Sunny.\n\nTHEO: Come up to the Meadow. Ride the carousel. That\'s how you get in.' },
  },
  map,
  objectives: [
    { text: 'Explore the boiler level. Find the freight elevator.', done: (g) => g.flags.sawGen || g.flags.readProc },
    { text: (g) => countText('Close the boiler pressure valves', g.flags.valves || 0, 4) + '<br><span class="small">Two north · one east · one south-west. Valves are loud.</span>', done: (g) => (g.flags.valves || 0) >= 4 },
    { text: (g) => countText('Find fuel for the generator', g.count('fuel') + (g.flags.fuelIn || 0), 2) + '<br><span class="small">North Storage · the west pump maze</span>', done: (g) => g.count('fuel') + (g.flags.fuelIn || 0) >= 2 },
    { text: (g) => countText('Refuel the generator (south)', g.flags.fuelIn || 0, 2), done: (g) => (g.flags.fuelIn || 0) >= 2 },
    { text: (g) => countText('Start the generator — pull the cord', g.flags.pulls || 0, 3), done: (g) => g.flags.genOn },
    { text: 'Get to the freight elevator!', done: () => false },
  ],
  intro(g) {
    g.say('The boiler levels. It\'s like breathing through a hot towel.', RILEY);
    g.later(6, () => { g.audio.squeak(g.level.center(22, 11, 1), 0.4); g.audio.growl(g.level.center(22, 11, 1), 0.3, 80); });
    g.later(7, () => g.say('That squeak again. The crocodile thing followed me down here.', RILEY));
  },
  onRespawn(g) { if (g.flags.genOn) wake(g, 3); },
};
