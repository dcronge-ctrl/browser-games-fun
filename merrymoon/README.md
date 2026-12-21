# Merrymoon After Hours

An original first-person mascot horror adventure in 3D, running in the browser (Three.js).
Twenty-odd years after a sleepover went wrong, Riley goes back into the shuttered
Merrymoon Family Fun Center to find out what happened to their friend Theo.

## Play

Open `index.html` in a desktop browser (Chrome, Edge or Firefox) with a keyboard and mouse.
It's a single self-contained file, so you can download just that one file and open it.
Click to capture the mouse. It needs WebGL; if it can't start, the loading screen says why.

| Key | Action |
| --- | --- |
| WASD / mouse | Move / look |
| Shift | Sprint (loud) |
| C | Crouch (quiet) |
| E (hold where shown) | Interact |
| F | Flashlight (drains battery) |
| J | Journal (notes and tapes) |
| M | Map of the areas you have explored |
| Esc | Pause |

Progress is saved per chapter in your browser. Settings include difficulty, quality,
mouse sensitivity, volume and spoken tape voices.

## What's new in 1.9

- **Developer menu.** A small "Developer" button sits in the bottom-left corner of the main menu. It asks
  for an access code; the code is set in `src/engine/devmenu.js`. Once unlocked, it stays open until the
  game is closed. It can:
  - Fill out the Extras: unlock every chapter and mascot, and mark every Lost Toy, tape, note and both
    endings as found. It can also unlock chapters only, or reset all progress.
  - Turn on cheats for the session: god mode, infinite stamina and battery, freeze mascots, and an
    FPS / draw-call counter.
  - Play any chapter's cutscene and return to the menu.
  - Trigger any mascot's jump scare, then return to the menu. These don't count as deaths.
  - Warp to any chapter, with or without its cutscene.
  - Replay either ending, and play any of the 24 tapes through the cassette deck.

## What's new in 1.8

- **Rebuilt cutscenes.** All eight chapter cutscenes are re-shot from scratch. Each is now a sequence of 6–7 shots
  instead of 1–4, with close-up inserts (the letter on the front desk, the tape on the boiler room floor, the name
  on the chalkboard), orbiting and crane moves, rack-focus, dolly-zooms on the scares, and transitions that cut,
  dip to black, flash or whip between shots.
- **New look.** Cutscenes get their own colour grade (cool shadows, warm highlights, heavier vignette and
  grain), dust floating in the air, a cold rim light behind the characters, and a location card over black
  before each scene fades in, with a time stamp in the corner.
- **Better staging.** Sets have more furniture and props. Mascots turn, lurch toward you in stop-motion
  steps, glimpse past in the background and reappear between blackouts. Lighting changes on cue: lights
  struggle on and blink out.
- **More sound design.** Mains hum, wind, dripping, a ticking clock, whispers, a low drone, risers and sub-bass
  hits, plus a heartbeat that speeds up in the last chapter.
- The voiced lines are the same ElevenLabs takes as in 1.7, retimed to the new edits.

## What's new in 1.7

- **New voices.** Every character is now voiced with ElevenLabs text-to-speech (the `eleven_v4` model) in place
  of the old robotic offline voices. The tapes, cutscenes and mascot barks all have the new voices. Each
  character has their own voice:
  - Riley: River.
  - Gus: Chris.
  - Dr. Marlowe: Lily.
  - Theo and the other children: Jessica, Laura and Sarah, pitched up to sound like children.
  - Sunny: Will, through his voice box.
  - Torn Sunny: Callum.
  - Professor Hootsworth: George.
  - Chompsy: Harry.
  - Lulla: Alice, whispering.
  - Dot and Dash: Laura.
  - The staff on the tapes have voices of their own.
- Each monologue is performed in one take, so it flows naturally. Subtitles follow the spoken words exactly,
  using ElevenLabs' word timings.
- The PA tannoy and the ranger radio keep their old voices. They sit under heavy radio and tannoy filters,
  and this month's ElevenLabs credits didn't stretch to them.

## What's new in 1.6.4

- **Resolution scale** (Settings, 0.5× to 2.0×). This multiplies the render resolution on top of the
  graphics quality preset. Below 1.0× the game draws fewer pixels and scales them up, which gives a big
  frame-rate boost on lower-end phones. Above 1.0× it renders sharper on strong hardware. The change
  applies instantly and is remembered.

## What's new in 1.6.3

- The flashlight hand now reads as a right hand. You see your fist from behind with the knuckles on the
  right and the fingers wrapped round the barrel from the right. The head points out ahead on the left
  side, and your thumb rests on the tail switch, so clicking the light is a real thumb press.

## What's new in 1.6.2

- The flashlight now uses a proper fist grip: your fingers wrap around the barrel, the head sticks out past
  your thumb and index finger, and the tail cap shows just below your little finger.
- The hands look less plastic. The skin is matte with a soft, low shine and fine pores, with faint veins
  and creases. Warm light now bleeds into the shadow side and the edges, the way real skin glows under a
  torch. Fingertips and knuckles are slightly redder.

## What's new in 1.6.1

- The flashlight is now gripped near its tail, so your fist sits on the right of the torch and the barrel
  points out ahead. Before, it was held in the middle with the back half poking toward the camera.

## What's new in 1.6 (your own hands, realism pass)

- **A body of your own.** In first person you see your hands and sleeves: a real flashlight in
  your right fist (the beam comes out of its lens and goes where the torch points), and a
  wristwatch on your left wrist that shows the real time. Your full body only exists as a
  shadow, so you can see yourself in the lamplight without it ever blocking the view. The
  hands are drawn so they never clip into walls.
- **Hand animations for everything you do.** Your hands pick up batteries, items and toys. They
  lift a note and hold it while you read. They take a tape, swap it into a pocket recorder and
  press PLAY. They turn the music-box keys in chapter 3 and work the valve wheel hand over hand in
  chapter 6. They also haul levers, rip the heart cable in chapter 8, punch keypad buttons, push
  doors open, rattle locked ones and pull locker doors shut behind you. Your hands come up when
  something catches you, sway and pump as you walk and run, and shake when you're scared. Your
  thumb clicks the flashlight switch.
- **Doors no longer clip into walls.** They hang slightly inside the frame and stop at about 83°.
- **More realistic mascots.** Costumes have shaggy fur pile on the head, shoulders, body and
  limbs. Hootsworth has layered feathers, and Chompsy has armour scutes down his back. Every
  mascot also has procedural wear: grime that builds up toward the floor, stains, chipped paint
  showing primer on Chompsy's cart, and crazed glaze on the porcelain dolls.
- **Antique music boxes.** The chapter 3 music boxes are now lacquered cabinets with brass feet,
  trims and bands instead of plain boxes, and they no longer flare white when lit up.

## What's new in 1.5 (map, Lost Toys, Extras)

- **Explored-areas map:** press M, tap MAP, or choose Map in the pause menu. Rooms fill in
  as you actually see them. The map marks doors (locked ones in red), the exit, hiding spots,
  and pickups you have spotted but not taken. The pause menu shows how much of the chapter you
  have explored.
- **Lost Toys:** 40 forgotten toys, five per chapter, are tucked into quiet corners and dead
  ends. Each has a name and a tag that adds a little to the story. Toys stay found across
  playthroughs, even after a New Game, so you can hunt for the rest at your own pace.
- **Extras menu:** a 3D gallery of every mascot you have met, with a bio and field notes on how
  it hunts. There is also a shelf for your Lost Toys and a Records page with play time,
  catches, tapes, toys and endings.
- **Phone vibration:** the Android app buzzes when you are caught, when a chase starts, when a
  door slams nearby and when you find a toy. It can be turned off in Settings
  (Vibration (phones)).

## What's new in 1.4 (living mascots, furnished rooms)

- **Mascot scouting animations:** the mascots now look like they are hunting. Each one turns
  its head before its body, stops to scan left and right at corners, freezes and cocks its head
  toward a noise, then creeps in low to investigate. Walks have knee bend, a counter-swinging
  stride and a weight shift. Each mascot has its own style:
  - Sunny makes steady sweeps; the torn Sunny twitches.
  - Chompsy sniffs with its jaw and tail.
  - Lulla tilts an ear toward sounds.
  - Hootsworth's head ratchets round in clicks, sometimes almost all the way.
  - What a mascot can see follows where its head is pointing, so a scan can catch you.
- **Every room is furnished:** 50 new furniture pieces, dressed to fit each room:
  - Chapter 3's corner bedrooms get beds, nightstands, dressers, toy chests, play tents,
    rugs, sleeping bags, bean bags, tea parties, night-lights, star garlands and paper lanterns.
  - Chapter 1's lobby gets a reception desk, sofas and armchairs, rope queues, a ticket kiosk,
    banner stands, a photo cut-out board and planters.
  - Offices, the factory floor, the showroom, classrooms and libraries, the boiler rooms, the
    park and the Heart House get their own furniture.
  - Corridors get framed pictures, children's drawings, safety signs and floor clutter.
- Mascots path around furniture in the middle of rooms. Every room, door and item was checked
  to still be reachable on foot.
- **Faster on phones:** static scenery (the new furniture, and old props like Chapter 3's cribs)
  is merged into a few meshes per room. The small dolls in Chapter 4's display cases are built
  at lower detail. Even with all the new furniture, most chapters need far fewer draw calls
  than in 1.3.2:
  - Chapter 5 needs about a fifth as many, and Chapters 3 and 4 less than half.
  - Chapter 4 also has about a third fewer triangles.
  - The park and the boiler rooms are about the same as before.

## What's new in 1.3.2 (phone fixes)

- **Phone layout:** the HUD, captions, menus, notes, settings, keypad, the final choice and the
  tape deck are all laid out for phone landscape (about 360–430 px tall). Captions sit between
  the move stick and the action buttons. In cutscenes they sit above the letterbox bars; before,
  they slipped underneath them.
- **Android:** the app now ignores the phone's system font-size setting, which could blow text
  out of its boxes.
- **Tape captions:** the deck has a large live caption showing who is speaking and what they're
  saying, next to the scrolling transcript. On phones the deck and transcript sit side by side.
- **Clearer tape voices:** group lines (the children) now have one lead voice, with the others
  time-aligned quietly underneath instead of three voices talking over each other. The tape
  effect is gentler: less wobble, less hiss, more presence. Music and ambience duck while any
  recorded voice plays.
- The background-tape indicator says "tap to stop" on touch screens.

## What's new in 1.3.1

- Voiced captions (cutscenes, background tapes, PA) now appear in sync with the voice. Before,
  they could queue behind other text and show up late or after the line had finished.
- Closing the tape deck partway through a line shows that line's caption straight away.
- The PA system now stays quiet during tapes, chases and dialogue. It is cut off when you pick
  up a tape, get caught, respawn or change chapter, and no old captions come back after a
  respawn.

## What's new in 1.3

- **Cutscenes between chapters:** eight in-engine cinematics (about 30 s each) play before each
  chapter. They have letterboxing, camera moves, voiced dialogue and scripted scares: the
  lobby statue that isn't a statue, the elevator ride down, the spotlights in the showroom,
  Hootsworth's head turning, the carousel, and more. Press Space / Esc / Enter (or the Android
  back button) to skip.
- **Jumpscare animations:** each mascot catches you its own way. All of them start the same way:
  the mascot lunges with an overshoot, the camera FOV punches in, the screen shakes and rolls,
  the flashlight cuts out and the face is lit from below, a voiced line plays, and then it
  hard-cuts to black.
  - Sunny throws his arms up and snaps his jaw.
  - Chompsy gapes wide and then slams shut.
  - Lulla flares her wings and her head keeps turning too far.
  - Dot & Dash jerk closer in frozen poses.
  - Hootsworth's head ratchets 180° around before his wings flare.
- **Real tapes:** all 24 tapes are now recorded audio played on a cassette deck. The deck has
  spinning reels, a time counter, pause and stop, and a transcript that highlights the line
  being spoken. Choose **Keep listening** to close the deck and keep exploring while the tape
  plays, with subtitles. Press T to stop it. You can replay tapes from the journal.
- **Synthesized voices:** every tape, cutscene line, PA announcement and jumpscare line is
  voiced, about 94 clips in all. More than 20 characters have their own voice: Riley, Gus,
  Marlowe, Theo, the mascots, inspectors, nurses, and a radio ranger. Each is processed to suit
  where it comes from: tape wow and flutter, animatronic crush, Lulla's chorus, phone and radio
  bandpass. The sound effects in tapes (jingles, static, music boxes, servos, breathing) are
  synthesized too. To fall back to the old text-only tapes, turn off *Voiced tapes, cutscenes & announcements* in Settings.

## What's new in 1.2

- **Ultra quality:** 4K-class textures (walls up to 2048×4096, floors up to 4096²), rendering at up
  to 4K, ambient occlusion (GTAO), SMAA, eight shadow-casting light slots, light shafts and
  drifting dust. High gets 2K textures, light shafts and bloom. Changing texture detail takes
  effect the next time a chapter loads.
- **Architecture:** rooms and halls are no longer bare boxes. They have skirting, chair rails, crown
  moulding, ceiling beams, corner guards, ducts and pipe runs in corridors, vents, conduit,
  outlets and electrical boxes. The industrial levels have their own trim.
- **Remodelled mascots:** built like real walk-around costumes and animatronics. They have
  glass eyes with veined sclera, fibrous irises, corneas and eyelids set in sockets. They also
  have elbows and knees, hands with fingers, a sculpted muzzle and a hinged jaw, stitched seams,
  and worn, stained faux fur. Other details: Chompsy's latex skin is scaled with chipped paint,
  Lulla has curly fleece, Dot & Dash are crazed porcelain with real hair and tulle tutus, and
  Hootsworth has layered feathers.
- **World building:** each building is furnished with everyday things suited to it:
  - vending machines, water coolers and arcade cabinets (the high score is still THEO's);
  - abandoned party tables, notice boards and stopped clocks;
  - fire extinguishers, CRT TVs showing snow, trash cans, wet-floor signs and mop buckets.
- **More story:** each chapter has three new pieces of lore: 24 new notes and tapes in all, 8 of them tapes, so
  the tape total is now 24. The building's PA system also makes announcements while you explore.

## Android

Download `android/release/merrymoon-after-hours-1.9.apk` from this branch and install it (allow installs from
unknown sources when asked). It runs fully offline in landscape with touch controls:

- **Left thumb:** drag anywhere on the left half to move.
- **Right thumb:** drag to look; tap to interact.
- **Buttons:** USE (hold where shown), RUN, CROUCH, LIGHT, MAP, LOG (journal) and II (pause).
- **Back button:** pauses, or closes the open note or menu.

Touch controls also turn on in phone browsers. Phones default to Medium quality; if it
stutters, set Quality to Low in Settings.

To build the APK yourself (JDK 17+ and the Android SDK with `platforms;android-34` and
`build-tools;35.0.0`):

```
ANDROID_HOME=/path/to/sdk ./android/build.sh   # -> android/build/merrymoon-after-hours-<version>.apk
```

The script creates `android/merrymoon.keystore` the first time. Keep that file, because Android
only installs an update over an existing install if it's signed with the same key. The
keystore is git-ignored.

## Chapters (about 60–90 minutes in total)

1. **Clocking In**: restore the power in the lobby while Sunny the sun-lion wakes up.
2. **The Assembly Line**: find four gears in the factory and keep away from Chompsy.
3. **Lullaby Ward**: Lulla is blind but hears everything. Wind the music boxes in order.
4. **Dot & Dash**: porcelain twins who only move when you aren't looking at them.
5. **Hootsworth's Academy**: a library owl with a searchlight for eyes.
6. **The Boiler Depths**: bleed the pressure and start the generator.
7. **Merrymoon Meadow**: an open-air park at night. Collect star tokens and ride the carousel.
8. **The Heart Engine**: tear out the Heart's cables and make the last choice (two endings).

There are 24 collectible tapes that tell the backstory, and 40 Lost Toys to find.

## Build

```
npm install
npm run build     # bundles src/ and inlines it into index.html
```

Edit `src/index.html` (the page template), not the generated `index.html`.
All mascots, props, textures, music and sound effects are generated in code.

Character voices are ElevenLabs text-to-speech takes (`eleven_v4`, premade voices):
- `tools/voice/el_plan.py` turns the script into one request per run of lines by a speaker.
- `tools/voice/el_fetch.py` downloads the takes and their word timestamps.
- `tools/voice/el_assemble.py` adds per-character treatment (child pitch, mascot voice boxes, phone and
  TV filters), synthesises the bracketed sound cues, and writes Opus clips with subtitle timings into
  `src/generated/voice.js`.

The PA tannoy and the ranger radio still use clips rendered offline by `tools/voice/generate.py` with
[Piper](https://github.com/rhasspy/piper) TTS. It uses the `en_US-libritts_r-medium` model, which is
trained on the LibriTTS-R dataset (CC BY 4.0). `tools/voice/dump.mjs` exports the script from the game
data. `tools/voice/cscheck.mjs` checks that no cutscene line runs past the next one.
`tools/` holds dev helpers: a map validator, a mascot previewer and a headless Playwright smoke-test bot.
