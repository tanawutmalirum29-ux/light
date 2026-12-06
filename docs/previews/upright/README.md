# Upright mirror placement — native preview evidence

These English-only previews use the production game controller, optical solver,
receiver qualification and Canvas painter. The gameplay canvas is logically
1080 × 1920; the preview raster is 540 × 960. Videos are silent at 30 fps.

## Review the change

- [Levels 7–9: held, placed, then turned](upright-sequence-7-9.jpg) shows that
  each selected mirror remains at a screen angle of 0° during pickup and after
  release. The cursor then reaches its visible handle to rotate it.
- [Levels 144 and 57: safe staging](upright-staging-144-57.jpg) shows upright
  placement, handle rotation and the subsequent aligned slide. Level 144 tests
  the wall corner around `m2`; level 57 tests the nearby shutter control.
- [Levels 7–9: opening and solved states](levels-7-9.jpg) provides the full
  puzzle context.

Individual PNGs preserve the same controller states without contact-sheet
labels. `upright-report.json` records the sampled positions, angles, cursor
positions, room state and source hashes. Its text check covers every Canvas
`fillText` call made during the targeted captures; no Thai text was painted.

## Complete silent clips

| Clip | Duration | Format |
|---|---:|---|
| [Level 7](007-short-silent.mp4) | 10.833 seconds | H.264, 540 × 960, 30 fps, silent |
| [Level 8](008-short-silent.mp4) | 13.133 seconds | H.264, 540 × 960, 30 fps, silent |
| [Level 9](009-short-silent.mp4) | 16.400 seconds | H.264, 540 × 960, 30 fps, silent |

The clips run the Short preset through actual receiver completion and the
compact outro. `report.json` records their durations and the accepted capture
stop requests. No successful result is fabricated for these previews.

All clips, opening/solved images and targeted upright/staging captures were
regenerated after the final placement-completion guard. Both reports identify
the final runtime sources. The targeted generator also runs each of its five
puzzles to real completion, checks that no mirror-placement bundle is still
active, and checks the mirrors against their authored final poses.

[route-equivalence.json](route-equivalence.json) separately compares the 220
ordered motion step arrays with the version before collision broadphase
optimization. That comparison covers movement steps only; it does not assert
that receiver acquisition or puzzle completion timing is unchanged.

## Reproduce

From the repository root, with Node.js, `@napi-rs/canvas` and `ffmpeg` available:

```sh
LIGHT_QA_OUTPUT=docs/previews/upright LIGHT_QA_PRESET=short LIGHT_QA_VIDEO=7,8,9 node tools/qa-awakening.cjs
node tools/qa-upright.cjs
```

These are native Canvas captures. They do **not** validate browser layout,
WebAudio, device input, or recording in the actual SimVerse Studio. They do
not indicate that the changes have been deployed or published online.
