# Automatic recording previews

These are silent native Canvas previews of LIGHT v4.2.0. They render the production controller and real optical results at 540 × 960, 30 fps. They do not verify browser layout, live SimVerse Studio capture, Safari behavior or captured audio.

- Level 7: 10.33 seconds; the latch remembers after its key goes dark.
- Level 8: 12.20 seconds; both eyes open the gate and the final receiver locks.
- Level 9: 15.33 seconds; green reflects, blue passes and both receivers lock.

Every frame was checked for English-only Canvas text. The contact sheet compares the opening, a real mechanism change, and the solved state.

`video-report.json` preserves source hashes and measured times. Individual stills mentioned in that report were temporary QA captures; the saved contact sheet contains those same nine frames.

Reproduce with:

```sh
LIGHT_QA_AUTO_OUTPUT=/path/to/output LIGHT_QA_AUTO_VIDEO_ONLY=1 VIDEO=7,8,9 node tools/qa-auto-recording.cjs
```
