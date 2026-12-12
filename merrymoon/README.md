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

## Android

Download the APK from the repository's Releases page and install it (allow installs from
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
