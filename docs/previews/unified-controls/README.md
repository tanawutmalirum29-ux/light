# LIGHT v4.2.2: unified controls and credit verification

`outro-shadow-comparison.jpg` compares production Canvas renders of public puzzle
7 (stable ID 438). The left column uses v4.2.1 at commit
`e1f89a8f7c9a57e9e2443d1c7b5a7e8965fee836`; the right column uses the corrected
credit painter. Times are relative to the beginning of the credit, not the
beginning of the recording.

At +1 second, the old painter produces a visible text shadow even though the
title opacity is zero. The corrected painter does not issue the hidden text
draw. At +2.4 seconds, the title and its shadow fade in together. At +4.5 seconds,
the finished native frames are pixel-identical: the full SimVerse prism credit
is preserved.

The evidence was generated with `tests/game-harness.cjs`, native
`@napi-rs/canvas`, and the production controller/painter at 360 × 640 pixels.
`outro-shadow-report.json` records the painter hash and pixel comparison results.
The automated regression requires no native dependency:

```sh
node --test tests/outro-rendering.test.cjs
```

That regression observes actual `fillText` calls during complete automatic takes
for puzzles 7, 8, 9 and 220. It verifies that no title paint is issued before its
reveal, the shadow fades in, custom channel text remains secondary, and the
complete credit is painted before the one accepted stop request.

These are native rendering and controller checks. They do not verify a browser,
Safari on an iPad, Studio's encoder, or captured audio. The comparison contains
only images generated from project code; it includes no uploaded user media.

## Actual Studio browser verification

`studio-panel.jpg` shows the final build in the real SimVerse Studio v0.20.1 Game Control inspector. Optional appearance settings are open; clip mode and starting puzzle remain at the top. The native menu and the older Studio inspector were also exercised. Selecting puzzle 220 retains its numeric control even after switching to the in-game menu.

A short-mode take of puzzle 7 was recorded through Studio at 240p with unlimited duration. The game ended the recording automatically and Studio stored it in the clip library. The downloaded file contains non-silent audio and a full final SimVerse prism/title frame, shown in `studio-recording-last-frame.png`. See `studio-browser-report.json` for build hashes and probe data. Audio was measured, not auditioned.

The cloud recording ran at about 1.8 captured frames per second and lasted 124 seconds; it is lifecycle/ending evidence, not a representative pacing demonstration. The recording build precedes only the final menu adapter/label adjustments; the gameplay and credit painter are identical. This browser check does not establish the cause of an earlier shortened recording and does not verify Safari on a physical iPad.
