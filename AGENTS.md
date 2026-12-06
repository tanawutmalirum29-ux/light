# LIGHT project rules

## Global audience — mandatory English-only public output

- All text visible to players, creators and viewers must be in English: Canvas HUD, hooks, captions, titles, level names, buttons, menus, tooltips, accessibility labels, status, errors, preview, hosted SimVerse controls, recording prompts and outro/branding.
- English is the only public presentation language. Do not add a Thai or other-language switch or default; Thai is acceptable solely in internal design notes and communications with the owner. Keep historical multilingual metadata internal, never expose it through UI labels or captured frames.
- Custom outro/channel text must use printable ASCII and remain within the existing length limit. Migrate legacy Thai-language snapshots to English and unsupported branding to the English default without changing optics, puzzle state, scoring or identities.
- Public previews, screenshots and clips must be generated from the English-only build. Never publish obsolete localized preview media as current release media.
- Preserve released levels 1–6, authored puzzle geometry, stable IDs, bot routes, and compatibility with old snapshots. Presentation must reflect real solver/receiver state.
- Edit source files, rebuild standalone `index.html` using `node build.mjs`, and run `LIGHT_SCENE_HARBOR=1 node --test tests/*.test.cjs`. Verify all 220 title/selector/status strings, English-only Canvas and hosted UI, legacy restore, and clips 7–9. Do not claim browser/audio/Studio capture testing unless actually performed.
- Every release must update `simverse.game.json` (English title, semantic version and `index.html` entry point) to match `src/shell.html`. Run `node --test tests/release-integrity.test.cjs`; never merge a release with a stale manifest or standalone build.
