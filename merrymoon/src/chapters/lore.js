// v1.2 world building: extra notes and tapes scattered through each chapter (placed
// automatically against walls by the level builder), plus the building's own voice:
// PA announcements and ambient incidents that play while you explore.
const LORE = {
  1: {
    lore: [
      { type: 'note', title: 'Employee of the Month — Linda Oyelaran', text: 'EMPLOYEE OF THE MONTH — JULY 1997\nLinda Oyelaran, Front Desk\n\n"Linda knows every child\'s name, every birthday, every allergy. The friends adore her!"\n\nThe photo has been cut out of the frame with something sharp. Only her smile is left, stuck to the back of the glass.' },
      { type: 'note', title: 'Visitor Complaint Card', text: 'Merrymoon Toyworks — We Value Your Feedback!\n\nWhat could we do better?\n\n"The Sunny at the entrance followed my son to the car park. When I asked the staff, they said that Sunny is bolted to the floor. He is. I checked. I still want to know how he was waving at us from the car park."\n\n— Mrs. D. Haverty\n\nStaff response (stamped): THANK YOU FOR SHARING YOUR MERRY MEMORY!' },
      { type: 'tape', title: 'Answering Machine — Front Desk', voice: { pitch: 1.1, rate: 0.95 }, text: '[BEEP] Hi, this is Carol, Peter Sato\'s mum? He came home from the sleepover— sorry, he was supposed to come home from the sleepover, and nobody\'s answering. Please call me back.\n\n[BEEP] It\'s Carol again. It\'s Sunday. Please.\n\n[BEEP] [A child\'s voice, very close to the microphone] Mummy, it\'s okay. Sunny says I can stay forever. [Laughter] [Click]' },
    ],
    pa: [
      'ATTENTION MERRYMOON FRIENDS: THE TOYWORKS IS NOW CLOSED. PLEASE MAKE YOUR WAY TO THE NEAREST... friend.',
      'Would Linda from the Front Desk please come to the Staff Lounge. Linda. Linda. We saved you some cake.',
      'Reminder: running in the halls is not allowed. The friends find it very... exciting.',
    ],
  },
  2: {
    lore: [
      { type: 'note', title: 'Line 2 Safety Board', text: 'DAYS WITHOUT A LOST-TIME INCIDENT: 0̶ 0̶ 0̶ 412\n\nThe numbers have been rubbed out and redrawn so many times the card is grey. The last entry is in a child\'s handwriting:\n\n"412 days without anybody going home."' },
      { type: 'note', title: 'Union Grievance (Draft, Never Filed)', text: 'We the undersigned Line 2 assembly staff object to:\n\n1. Being asked to install "Kindness Cores" without being told what they contain.\n2. Cores that are WARM when they come up from the Heart room.\n3. Cores that hum lullabies in the crate.\n4. Being told by Dr. Marlowe that "warm is normal for a heart".\n\nSigned: R. Okoye, B. Lindqvist, T. Marsh, [signature scratched out]' },
      { type: 'tape', title: 'Line Supervisor — Shift Handover', voice: { pitch: 0.85, rate: 1.0 }, text: 'SUPERVISOR: Handover, night shift. Chompsy units 9 through 14 passed QC. Unit 11 failed — kept biting the test dummy. Not the hand. The face.\n\nSUPERVISOR: Marlowe came down and talked to it. Just talked. Five minutes. Then it passed.\n\nSUPERVISOR: She called it "M." Like it was a name.\n\n[Distant clanking. A conveyor starting up by itself.]\n\nSUPERVISOR: ...Who turned the line back on?' },
    ],
    pa: [
      'Line One is now running. Line One is now running. Please keep your fingers inside the safety rail.',
      'Quality Control reminds you: every friend must SMILE before it ships.',
      'Shift change in five minutes. Night crew, please clock in. Night crew. Night crew?',
    ],
  },
  3: {
    lore: [
      { type: 'note', title: 'Bedtime Chart — Dream Wing', text: 'GOLD STARS FOR SLEEPING ALL NIGHT!\n\nJamie B. ★★★★★★★★★★★★★★★★★★★★★★★★★★★★...\n\nThe stars carry on past the edge of the chart, down the wall, along the skirting and under the door. Someone has kept adding them. Every night.' },
      { type: 'note', title: 'Night Nurse — Supply Request', text: 'To Purchasing:\n\nPlease send:\n— 6x extra blankets (the children say they are cold, even though they don\'t move)\n— 1x replacement music box key (Lulla took the old one)\n— Earplugs. For me. Not for the children. The children like the singing.\n\n— Nurse Adaeze' },
      { type: 'tape', title: 'Baby Monitor — Room 3', voice: { pitch: 1.5, rate: 0.9 }, text: '[Soft static. A music box, slowed down.]\n\nCHILD (whispering): Are you awake?\n\nSECOND CHILD: I\'m always awake now.\n\nCHILD: Does Lulla let you dream?\n\nSECOND CHILD: Lulla IS the dream.\n\n[The music box winds down. Something enormous breathes in, very slowly, right next to the microphone.]' },
    ],
    pa: [
      'Lights out in the Dream Wing. Lights out. Sleep tight, little friends.',
      'Would the grown-up walking in the Dream Wing please be quiet. Lulla is listening.',
      '[A music box plays over the speakers. Three notes. Then a child counts to ten, very slowly.]',
    ],
  },
  4: {
    lore: [
      { type: 'note', title: 'Showroom Price Tags', text: 'DOT — Porcelain Ballerina, hand-painted. Collector\'s Edition. NOT FOR SALE.\nDASH — Porcelain Ballerina, hand-painted. Collector\'s Edition. NOT FOR SALE.\n\nOn the back, in pencil: "Customer asked why the dolls are facing a different way every morning. Told her we rotate the display. We do not rotate the display."' },
      { type: 'note', title: 'Arcade Repair Ticket', text: 'Cabinet #4 — "Sunny\'s Sun Catcher"\nFault: high-score table cannot be cleared.\n\nTried factory reset: high score still reads THEO 0099500.\nReplaced the EEPROM: still THEO.\nUnplugged the cabinet completely. Came back in the morning. Screen on. Still THEO.\n\nStatus: LEAVE IT.' },
      { type: 'tape', title: 'Revue Rehearsal — Stage Manager', voice: { pitch: 1.0, rate: 1.05 }, text: 'STAGE MANAGER: Okay, from the top, Winter Revue. Lights... music... Dot, Dash, positions.\n\n[Tinkling music. Footsteps on wood: tap, tap, tap.]\n\nSTAGE MANAGER: Freeze! Good. Hold it. Now— lights down.\n\n[Darkness. The tapping continues.]\n\nSTAGE MANAGER: I said HOLD it. Lights up!\n\n[Silence.]\n\nSTAGE MANAGER: ...Where did they go? They were right— they\'re right behind me, aren\'t they.' },
    ],
    pa: [
      'Welcome to the Toy Showroom! Please do not touch the dolls. The dolls will touch you.',
      'The Seasonal Revue will begin shortly. Please remain perfectly still during the performance.',
      'Lost and found: one small red shoe. If this is your shoe, please come and dance for it.',
    ],
  },
  5: {
    lore: [
      { type: 'note', title: 'Report Card — A. Rahman (Age 8)', text: 'MERRYMOON LEARNING CENTER — Report Card\n\nReading: ★★★★★\nArithmetic: ★★★★★\nListening: ★★★★★\nStaying In Your Seat: ★★★★★\n\nTeacher\'s comment (Prof. Hootsworth): "Ahmed is my very best student. He will never leave my class. He will never graduate. Isn\'t that wonderful?"' },
      { type: 'note', title: 'Detention Slip', text: 'DETENTION\n\nName: Gus Petrakis (STAFF)\nOffence: Being in the Learning Center after hours. Looking at the cables. Asking questions.\n\nLength of detention: ∞\n\nSigned with a single feather, pressed so hard it tore the paper.' },
      { type: 'tape', title: 'Pop Quiz — Professor Hootsworth', voice: { pitch: 0.7, rate: 0.85 }, text: 'HOOTSWORTH: Good evening, class! Pop quiz!\n\nHOOTSWORTH: Question one. If six friends go to sleep, and six friends wake up, how many children went home?\n\n[Pause]\n\nHOOTSWORTH: That\'s right. None! Gold star!\n\nHOOTSWORTH: Question two. If a grown-up comes into the library after dark... who sees them first?\n\n[A head turning, mechanical, too far. Click. Click. Click.]\n\nHOOTSWORTH: I do.' },
    ],
    pa: [
      'Quiet in the library, please. Professor Hootsworth is taking attendance.',
      'The Learning Center is now closed. Any students found in the halls will be kept... after class.',
      'Remember, children: eyes on your work. Not on the Professor. Never on the Professor.',
    ],
  },
  6: {
    lore: [
      { type: 'note', title: 'Boiler Pressure Log', text: '06:00 — 4.1 bar\n12:00 — 4.0 bar\n18:00 — 4.2 bar\n00:00 — 4.1 bar\n03:15 — 9.8 bar ??? — gauges show pressure from the Heart line, not the boiler\n03:16 — the pipes are breathing\n03:17 — in, out, in, out. Like something asleep.\n\n— G.P.' },
      { type: 'note', title: 'Freight Manifest — Container 7', text: 'FROM: Merrymoon Toyworks, Sub-Level B2\nTO: Heart House (Meadow)\nCONTENTS: Kindness Cores x6 — FRAGILE — KEEP WARM\nSPECIAL INSTRUCTIONS: Do not open. Do not listen at the lid. If the crate is crying, that is normal.\n\nReceived by: E. Marlowe' },
      { type: 'tape', title: 'Gus Petrakis — Maintenance Log 4 (unfinished)', voice: { pitch: 0.75, rate: 0.95 }, text: 'GUS: I\'m in the depths. I followed the cables. They go to the freight lift, then out under the Meadow.\n\nGUS: Chompsy\'s down here with me. He\'s not chasing. He\'s just... sitting by the boiler. Like a kid by a fire.\n\nGUS: I think it\'s Marcus. Marcus Tran. Nine years old. He used to ride the Chompsy cart every Saturday.\n\nGUS: Marcus, if you can hear me, I\'m going to get you out. I promise.\n\n[A wet, heavy snap of jaws, very close.]\n\n[Static.]' },
    ],
    pa: [
      'Warning: Sub-Level B2 pressure is rising. Please keep away from the... [the announcement dissolves into the sound of breathing]',
      'Maintenance to the boiler room. Maintenance to the boiler room. Gus? Gus, are you still down here?',
      'Freight lift is out of service. Please use the stairs. Please don\'t use the stairs.',
    ],
  },
  7: {
    lore: [
      { type: 'note', title: 'Lost Child Report', text: 'MERRYMOON MEADOW — LOST CHILD\n\nName: Theo Albright\nAge: 7\nLast seen: by the carousel, holding a Sunny balloon.\nWearing: yellow raincoat, one shoe.\n\nNotes: "Child says he is not lost. Child says he is waiting for his friend Riley."\n\nStatus box ticked: FOUND. Crossed out. Ticked again. Crossed out.' },
      { type: 'note', title: 'Ride Inspection — Carousel', text: 'Carousel inspection, Meadow:\n\n— Horses: 24 of 24 present.\n— Mascot seats: 6 of 6 present.\n— Motor: disconnected since closing.\n\nNote: the carousel still turns at night. The motor is still disconnected. The music still plays. I have stopped writing this down.' },
      { type: 'tape', title: 'Meadow Ranger Radio', voice: { pitch: 0.95, rate: 1.05 }, text: 'RANGER: Base, this is Meadow Two. I\'ve got lights on at the Heart House again.\n\nBASE: Meadow Two, that building\'s been sealed since \'97.\n\nRANGER: I know. There\'s a kid at the window. Yellow raincoat. He\'s waving.\n\nBASE: Come back in, Meadow Two.\n\nRANGER: He\'s saying something. He\'s saying... "is Riley with you?"\n\n[Long pause.]\n\nRANGER: Base, why does he know that name?' },
    ],
    pa: [
      'Merrymoon Meadow is now closed. Thank you for visiting. Please... stay.',
      'The carousel will begin in one minute. All friends, please take your seats.',
      'Would Riley please come to the Heart House. Theo is waiting. Theo has been waiting a very long time.',
    ],
  },
  8: {
    lore: [
      { type: 'note', title: 'Heart Engine — Operating Notes', text: 'Core temperature: 37.0°C (normal body temperature — Marlowe insisted).\nBeat rate: 62 per minute, slowing to 48 at "night".\n\nThe Engine does not need to beat. Nothing in the design requires it. It started on its own, the night of the Sleepover, and it has never once stopped.' },
      { type: 'note', title: 'A Child\'s Drawing, Taped to a Pipe', text: 'Six stick children holding hands with six big smiling friends. A heart in the middle with lines coming out of it, joining them all together.\n\nIn the corner: a seventh child, standing apart, coloured in yellow.\n\nUnderneath: "RILEY. WHY DIDNT YOU COME TO THE SLEEPOVER."' },
      { type: 'tape', title: 'Marlowe — Dictation, Final Night', voice: { pitch: 1.05, rate: 0.88 }, text: 'MARLOWE: I can hear them in the walls now. All six. They sing in the pipes.\n\nMARLOWE: Theo asked me tonight if Riley was coming. I told him yes. I don\'t know why I said it. I think he made me say it.\n\nMARLOWE: The Heart grants wishes, you see. That\'s all it ever did. A child wished for a friend who would never leave. And I— I wished that nobody would ever have to say goodbye.\n\nMARLOWE: We were both granted exactly what we asked for.' },
    ],
    pa: [
      '[A heartbeat comes through every speaker in the building at once.]',
      'Welcome home, Riley. Everyone is so happy you came.',
      'Please do not touch the Heart. The Heart is touching you.',
    ],
  },
};
export default LORE;
