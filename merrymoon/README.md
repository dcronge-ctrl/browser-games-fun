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
| Esc | Pause |

Progress is saved per chapter in your browser. Settings include difficulty, quality,
mouse sensitivity, volume and spoken tape voices.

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

Download `android/release/merrymoon-after-hours-1.2.apk` from this branch and install it (allow installs from
unknown sources when asked). It runs fully offline in landscape with touch controls:

- **Left thumb:** drag anywhere on the left half to move.
- **Right thumb:** drag to look; tap to interact.
- **Buttons:** USE (hold where shown), RUN, CROUCH, LIGHT, LOG (journal) and II (pause).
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

There are 16 collectible tapes that tell the backstory.

## Build

```
npm install
npm run build     # bundles src/ and inlines it into index.html
```

Edit `src/index.html` (the page template), not the generated `index.html`.
All mascots, props, textures, music and sound effects are generated in code; there are no external assets.
`tools/` holds dev helpers: a map validator, a mascot previewer and a headless Playwright smoke-test bot.
