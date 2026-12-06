# LIGHT project rules

## Language boundary — English public game, Thai creator controls

- Public gameplay and captured content must be English only: Canvas HUD, level names, hooks, captions, on-canvas buttons, prompts, status, accessibility text and outro/branding. No public caption-language switch.
- Private Game Control and SimVerse Studio creator controls must be Thai: group headings, labels, actions, setting descriptions, filter choices, configuration status and preview navigation. English puzzle titles, public question previews, brand names, version identifiers and standard units may be shown verbatim as reference values. Keep these controls outside the captured game canvas; do not translate public gameplay to Thai.
- Every completed recorded take must end with visible English SimVerse branding. Automatic modes append the existing 4.5-second prism credit after the content duration; planning targets and content budgets exclude the credit. Custom compact credits are permitted, but disabling or replacing SimVerse is not. Legacy disabled credits migrate to compact.
- Custom outro/channel text must use printable ASCII and remain within the existing length limit. Migrate legacy Thai-language snapshots to English and unsupported branding to the English default without changing optics, puzzle state, scoring or identities.
- Public previews, screenshots and clips must be generated from the English-only build. Never publish obsolete localized preview media as current release media.
- Preserve released levels 1–6, authored puzzle geometry, stable IDs, bot routes, and compatibility with old snapshots. Presentation must reflect real solver/receiver state.
- Edit source files, rebuild standalone `index.html` using `node build.mjs`, and run `LIGHT_SCENE_HARBOR=1 node --test tests/*.test.cjs`. Verify all 220 title/selector/status strings, English-only Canvas and Thai standalone/hosted creator controls, legacy restore, and clips 7–9. Do not claim browser/audio/Studio capture testing unless actually performed.
- Every release must update `simverse.game.json` (English title, semantic version and `index.html` entry point) to match `src/shell.html`. Run `node --test tests/release-integrity.test.cjs`; never merge a release with a stale manifest or standalone build.

## One creator workflow

- Standalone and hosted Studio Game Control must use the same curated presentation descriptors. Keep automatic clip mode and starting puzzle visible in the same group as every optional setting. Never restore the old full control categories through an advanced toggle.
- Expose clip formats rather than a level-count or manual timing workflow. Keep legacy commands only for snapshot/API compatibility; a new creator take uses the selected automatic format. Preserve restored geometry and elapsed state until the creator starts/resumes a take.
