# LIGHT v4.1 — Visual Awakening (English-only)

The game and captured videos use English only, including the creator panel, level names, accessibility labels, questions, live gate status, preview, recording prompts and outro. Thai is permitted in internal design notes, not in public-facing output. See [AGENTS.md](../AGENTS.md).

## Quick start

1. Open `index.html` from this repository. Select **Start Level 7 · Short** under **Creator presets**.
2. Select **Short**, **Predict**, **Relaxed**, or **Classic**. Selecting a preset starts the chosen shot again. Classic disables the new presentation while keeping current speed and timing settings.
3. Set **Outro / channel name (English)** and **Puzzles per clip**. A single puzzle per clip is recommended.
4. Choose **Preview clip sequence** and use Studio restart recording when ready.

| Preset | Speed | Opening / thinking | Final hold | Outro |
|---|---:|---|---:|---|
| Short | 1× | 1.2s | 2s | 1.2s channel name |
| Predict | 1× | 1.2s + 2.4s | 2s | 1.2s channel name |
| Relaxed | 0.5× | 1.6s | 5s with stars | 4.5s prism |
| Classic | Current settings | Existing pacing | Current settings | Current settings |

## Levels 7–9

- Level 7: **KEY DARK. GATE STILL OPEN?** The latch stores its open state after the key goes dark.
- Level 8: **HOW MANY EYES OPEN THIS GATE?** Real sensor count starts at 1/2; both eyes must be lit to open the gate.
- Level 9: **CAN A MIRROR CHOOSE A COLOR?** Green reflects, blue transmits; both receivers must qualify.

Levels 7–18 have specific hooks; other puzzles have English category hooks. Captions and reactive signals read the real solver state; they never alter the optics or determine success. All 220 layouts, IDs and authored bot routes are unchanged. Snapshots retain schema `light-spectrum.v2`, version 4. A legacy `captionLanguage: 'th'` is accepted but restored as English. Legacy non-ASCII branding falls back to SimVerse; new branding accepts printable ASCII only. No new language selector is exposed.

## Validation and media

```sh
node build.mjs
LIGHT_SCENE_HARBOR=1 node --test tests/*.test.cjs
LIGHT_QA_VIDEO=7,8,9 node tools/qa-awakening.cjs
```

The last command requires @napi-rs/canvas and ffmpeg. It generates silent English native-Canvas previews; browser, live audio and actual Studio recording need independent verification. Previous Thai-language previews were removed rather than presented as English output. The earlier validation report predates the English-only fix and must not be treated as proof of the new presentation.
