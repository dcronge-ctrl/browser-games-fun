// CHAPTER 5 — Hootsworth's Academy. The Learning Center & library. A searchlight-eyed owl patrols the stacks.
import { RILEY, countText, slotDevice } from './helpers.js';

const map = [
  '############################################',
  '#H...W....#.H#####....J...#####H.#....X...H#',
  '#.......B.#..#####.F.L..N.#####..#.........#',
  '#.........#.@#####........#####..#.........#',
  '#....L....D..########K#########..D....L....#',
  '#.........#..#......5.........#..#.........#',
  '#.R.......#..#.......L........#..#..B....U.#',
  '#.........#..#................#..#.........#',
  '###########L.########Q#########.L###########',
  '#.........#..#.....G..?......H#..#.........#',
  '#.........#..#.aL..........Lb.#..#.........#',
  '#.........#..#................#..#.........#',
  '#.........#..D.SSSS......SSSS.D..#..x...x..#',
  '#..C......#..#.......L........#..#.........#',
  '#.........#..#.........A......#..#.........#',
  '#.........#..#.SSSS......SSSS.#..#.........#',
  '#O...L....De.#................#.fD....L....#',
  '#.........#..#........h.......#..#.........#',
  '#..C......#..#.SSSS......SSSS.#..#.........#',
  '#.........#..#.......L........#..#.........#',
  '#......C..#..#................#..#..x...x.B#',
  '#.........#..D.SSSS......SSSS.D..#.........#',
  '#.........#..#................#..#.........#',
  '#.........#..#.dL..........Lc.#..#.........#',
  '#B.......H#L.#H.....B.........#.L#H........#',
  '###########..########D#########..###########',
  '#....Y....#..#................#..#.........#',
  '#.........#..#................D..#.......B.#',
  '#.........#..#.......L........#..#..I......#',
  '#....L....D..#...........##Z###..D....L....#',
  '#.B.......#..D.......g...#....#..#......T..#',
  '#.......V.#..#....P......#....#..#.........#',
  '#H........#..#H..........#..EH#..#........H#',
  '############################################',
];

const board = (text) => ({ type: 'prop', prop: 'chalkboard', wall: true, opts: { text } });
const book = (name, color) => ({ type: 'item', item: 'book', name, prop: 'book', propOpts: { color }, table: true,
  onPickup: (g) => g.say(`"${name.split(': ')[1]}". This goes back on the Restricted shelf.`, RILEY) });

export default {
  id: 5,
  title: 'Hootsworth\'s Academy',
  subtitle: 'The Merrymoon Learning Center',
  spawnYaw: 0,
  theme: {
    wall: { base: '#3f6b4f', alt: '#36604a', motif: 'diamond', wains: '#4a2e18', trim: '#24160a', seed: 51 },
    floor: { kind: 'wood', opts: { a: '#5a3a22', seed: 12 }, rough: 0.6 },
    ceiling: { kind: 'stone', opts: { a: '#2a2a24' } },
    wallHeight: 3.8,
    fog: { color: '#060805', density: 0.05 },
    lampColor: '#ffe0a0', lampIntensity: 11, lampRange: 13,
    hemi: ['#70806a', '#140f08', 0.07],
    footstep: 'hard',
    decor: ['schoolDesk', 'chair', 'bookshelf', 'schoolDesk', 'filing', 'schoolDesk'],
    furnish: ['bulletinBoard','wallClock','crtTV','fireExtinguisher','waterCooler','trashCan','bulletinBoard'],
    decorDensity: 0.13,
    clutter: ['schoolDesk', 'chair'],
    posters: [['hoots', 'Learn with Hootsworth'], ['hoots', 'Quiet in the library!'], ['hoots', 'Eyes on your work!'], ['sunny', 'Reading is fun!']],
    graffiti: ['STAY IN\nYOUR SEAT', 'HE SEES\nIN THE DARK', 'NO TALKING', 'A+ FOREVER'],
    music: { root: 44, bright: 320, noise: 700, vol: 0.18 },
  },
  itemNames: { book: 'Library Book', boilerkey: 'Boiler Room Key' },
  legend: {
    Z: { type: 'door', id: 'boilerdoor', lock: 'boilerkey', lockText: 'BOILER ROOM', lockedHint: 'BOILER ROOM — STAFF ONLY. Locked.', onLocked: (g) => g.flag('sawBoiler') },
    Q: { type: 'door', id: 'restricted', lock: '__books', lockText: 'RESTRICTED', lockedHint: 'RESTRICTED SECTION. The door is linked to the empty shelf beside it.' },
    K: { type: 'door', id: 'vaultdoor', lock: '__code', lockText: 'HEADMASTER', lockedHint: 'HEADMASTER\'S VAULT. A keypad wants 4 digits.' },
    S: { type: 'prop', prop: 'bookshelf', wall: false, yaw: 0 },
    C: { type: 'prop', prop: 'mascotStatue', opts: { kind: 'hoots' }, wall: false, yaw: Math.PI / 2 },
    G: { ...slotDevice({ item: 'book', total: 3, flag: 'booksIn', verb: 'Return book to the Restricted shelf', prop: 'bookSlot', doneText: 'The shelf is complete',
      needText: (g) => `Restricted shelf: ${g.flags.booksIn || 0}/3 books. Three gaps — red, blue, green.`,
      onEach: (g, e, n) => {
        g.emitNoise(e.obj.position, 14, 'book');
        g.audio.thud(e.obj.position, 0.4);
        if (n === 1) g.say('Too loud. The whole library heard that.', RILEY);
        if (n === 2) { const o = g.getEnemy('hoots2'); o.activate('patrol'); g.audio.hoot(o.eyePos, 0.6); g.say('(A second hoot answers from the west corridor.)', ''); }
      },
      onFull: (g) => { g.unlockDoor('restricted', true); g.audio.metalClank(g.door('restricted').center, 0.5); g.say('The Restricted door clicks open behind the shelf.', ''); } }), wall: true },
    5: { type: 'keypad', code: '1984', door: 'vaultdoor', hint: 'HEADMASTER\'S VAULT · A YEAR', onSuccess: (g) => { g.flags.vaultOpen = true; g.say('1984. The year it all started.', RILEY); } },
    W: board('COUNTING WITH CHOMPSY!\n6 friends came to sleep over.\n6 friends stayed forever.\n6 − 0 = 6 ☺'),
    X: board('BEDTIME STORIES — HOMEWORK\nWhat year did Merrymoon open?\n(Hint: Hall of Fame plaque!)\nHeadmaster uses it for EVERYTHING'),
    Y: board('SCIENCE: HOW THE HEART WORKS\n1. It LISTENS  2. It LEARNS\n3. It KEEPS\nNever, ever let go ♥'),
    R: book('Red book: Counting with Chompsy', '#b81a1a'),
    U: book('Blue book: Lulla\'s Bedtime Book', '#1a4ab8'),
    V: book('Green book: Sunny\'s Big Day', '#1a8a3a'),
    O: { type: 'decal', decal: 'label', a: 'MERRYMOON TOYWORKS\nEST. 1984', b: { bg: '#3a2a10', fg: '#e8c070', w: 1024, h: 384, font: 'bold 80px Georgia', ww: 2.0, hh: 0.75, border: '#c8a040' }, y: 2.0, read: true, title: 'Hall of Fame Plaque',
      text: 'A brass plaque under a row of framed photos of smiling staff.\n\n<b>MERRYMOON TOYWORKS\nFOUNDED 1984</b>\n\n"Where every dream comes true."\n— Dr. Evelyn Marlowe, Founder & Chief Toymaker\n\nThe photos get stranger toward the end of the row. In the last one, from 1997, every staff member is wearing a mascot head.' },
    F: { type: 'item', item: 'boilerkey', name: 'Boiler Room Key', prop: 'key', propOpts: { color: '#d08030' }, table: true },
    N: { type: 'note', title: 'PROJECT HEARTSTUFF — Final Report', prop: 'file', table: true, onRead: (g) => g.flag('readFile'),
      text: 'PROJECT HEARTSTUFF — CONFIDENTIAL — Dr. E. Marlowe\n\nSleepover outcome: SUCCESS.\n\nAt 23:31 the Heart Engine completed capture of all six dream signatures. The guests did not wake, and will not need to. Each child now lives inside a friend:\n\n  SUNNY ............ T. (age 7)\n  LULLA ............ J.B. (age 6)\n  DOT & DASH ...... P.S. (7) / L.M. (8)\n  CHOMPSY .......... M.T. (9)\n  HOOTSWORTH ...... A.R. (8)\n\nThe friends no longer pretend to love. They remember. They keep.\n\nThe Engine must never be shut down. The cores would release the children, and the friends would be empty again. The manual shutdown is located in the Heart House, beneath Merrymoon Meadow. Access via the boiler levels.\n\nNobody is to go there. Nobody will.' },
    J: { type: 'tape', title: 'Dr. Marlowe — To Gus', voice: { pitch: 1.05, rate: 0.9 },
      text: 'MARLOWE: You keep asking where they are, Gus.\n\nMARLOWE: They are HERE. They are happier than they have ever been. No scraped knees. No growing up. No parents who forget to pick them up on time.\n\nMARLOWE: Theo laughs every night. Do you know how rare that is? A laugh that never ends?\n\nMARLOWE: If you go down to the Heart House, Gus, the friends will stop you. Not because I tell them to. Because they love being alive.' },
    T: { type: 'tape', title: 'Lesson Tape — Professor Hootsworth', voice: { pitch: 0.7, rate: 0.85 },
      text: 'HOOTSWORTH: Good evening, class! Today\'s lesson: PAYING ATTENTION.\n\nHOOTSWORTH: An owl can turn its head almost all the way around. That means I see the whole classroom. Every desk. Every whisper.\n\nHOOTSWORTH: But I can only look one way at a time, can\'t I? Hoo hoo.\n\n[A child\'s voice, small, inside the speaker:] Please let me go home.\n\nHOOTSWORTH: No talking in class, Ava.' },
    I: { type: 'note', title: 'Teacher\'s Warning', table: true,
      text: 'To the night staff,\n\nThe Headmaster\'s eyes are lamps — if his LIGHT touches you, he sees you. Outside the beam he is nearly blind.\n\nHe turns his head in sharp steps. Watch the rhythm, wait for the beam to pass, then move.\n\nHe hears well. Walk, don\'t run. If he hoots twice, he is coming.\n\nThe library books he loves most are kept out of reach in the Restricted Section. Put them back and the door opens — but he will hear it.\n\n— Ms. Delgado (I am not coming back.)' },
    A: { type: 'enemy', kind: 'hoots', id: 'hoots', patrol: 'abfcgdeh', pause: 2.5 },
    '@': { type: 'enemy', kind: 'hoots', id: 'hoots2', active: false, patrol: 'egfa', pause: 2 },
    E: { type: 'exit', sign: 'BOILER STAIRS', prompt: 'Go down to the Boiler Room', when: (g) => g.door('boilerdoor').unlocked, fn: (g) => { g.say('The stairs go down, and down. It gets hot. The air tastes like rust.', ''); for (const e of g.enemies) e.deactivate(); g.later(2.2, () => g.completeChapter()); } },
    '?': { type: 'trigger', fn: (g) => { g.flag('sawRestricted'); g.say('RESTRICTED SECTION. The door is wired to this shelf — three empty gaps. Red, blue, green.', RILEY); } },
  },
  map,
  objectives: [
    { text: 'Find a way to the Boiler Room<br><span class="small">The library is through the door to the north.</span>', done: (g) => g.flags.sawRestricted || (g.flags.booksIn || 0) > 0 },
    { text: (g) => countText('Return the missing books to the Restricted shelf', g.flags.booksIn || 0, 3) + (g.count('book') ? ` · carrying ${g.count('book')}` : '') + '<br><span class="small">Check the classrooms. The Headmaster hears every thump.</span>', done: (g) => (g.flags.booksIn || 0) >= 3 },
    { text: 'Open the Headmaster\'s vault (beyond the Restricted Section)<br><span class="small">The keypad wants a year. The classrooms might help.</span>', done: (g) => g.flags.vaultOpen },
    { text: (g) => `Search the vault <b>(${(g.has('boilerkey') ? 1 : 0) + (g.flags.readFile ? 1 : 0)}/2)</b>`, done: (g) => g.has('boilerkey') && g.flags.readFile },
    { text: 'Go down to the Boiler Room (door by the entrance)', done: () => false },
  ],
  intro(g) {
    g.say('The Learning Center. Little desks. Little chairs. A library that smells like wet paper.', RILEY);
    g.later(5, () => { g.audio.hoot(g.level.center(22, 17, 2), 0.5); g.say('(Hoo. Hoo.)', ''); });
    g.later(8, () => g.say('That light sweeping the library… it\'s coming from its eyes. Stay out of the beam.', RILEY));
  },
};
