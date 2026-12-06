# Upright mirror placement — v4.1.1

## Visible behavior

Every fresh public puzzle now carries each mirror out of the tray upright, releases it in the same orientation, reaches its rotation handle, and turns it visibly on the board. A 0.16 simulation-second release beat separates placement from the handle reach. The turn uses the existing motion timing and real optical solver. The two placements already aligned upright do not add an unnecessary turn.

This covers all 220 public puzzles, including puzzles 1–6, and all 404 fresh mirror placements: flat, curved, dichroic and beam-splitting mirrors. Prisms and lenses keep their authored pickup behavior. Tools already placed in the opening scene keep their authored initial poses.

Of these placements, 336 can turn at the authored destination. The other 68 use a nearby safe position, turn there, then slide at the final angle into the original destination. The search checks reserved doorway geometry as well as current walls, the entire mirror shape, the visible handle arc, and interactive controls that would otherwise intercept the handle press. It never turns a held mirror in the air or teleports a placed mirror through an obstacle.

The handle stays at least 14 board units inside the board during the new turn. A coarse search is followed by rotation checks at no more than 0.1 degree intervals and slide checks at no more than 0.25 board units. Exact arc extrema enforce board bounds. Plans are deterministic and generated lazily per puzzle, so opening the game does not scan the entire catalog.

If a temporary position already lights every receiver, the live solver continues measuring while that placement finishes. The result appears only after the mirror's handle turn and any final slide have released, with all receivers still physically qualified. This prevents a successful staging position from cutting the movement short. Existing manual play and legacy recordings retain their original completion behavior.

## Compatibility

Fresh starts, all four creator presets, Next Level transitions and prepared recordings select the new upright route. Clip duration estimates include the additional handle reach, turn and any required slide.

Snapshots add the optional `openingPlacement` field with the values `upright` or `legacy`. A snapshot without this field keeps the published legacy timeline, including a take saved during pickup. Its next restart uses upright placement. Invalid placement modes are rejected before changing the running game.

The existing four-argument `LightChoreography.openingFrom()` API, `stepsFor()`, `durationFor()` and archived routes remain unchanged. New takes explicitly pass `upright` as the fifth argument. Authored geometry, stable puzzle IDs, final solution poses and physical receiver qualification are unchanged. Passive gates and latches remain controlled by measured light.

## Reproduce verification

```sh
node build.mjs
LIGHT_SCENE_HARBOR=1 node --test tests/*.test.cjs
LIGHT_QA_OUTPUT=docs/previews/upright LIGHT_QA_VIDEO=7,8,9 node tools/qa-awakening.cjs
```

The dedicated `tests/upright-placement.test.cjs` suite exercises every public route and live solves at 0.5×, 1× and 4×, along with snapshot continuation, recording preparation and invalid-snapshot rejection. The complete regression suite also checks release-manifest consistency, exact standalone build output and English-only presentation.

Native Canvas clips are silent previews using the production controller and optics. They do not establish browser, WebAudio, mobile-device or live SimVerse Studio capture behavior. Current measured results and preview metadata are recorded in `docs/visual-awakening/validation.json` and `docs/previews/upright/`.
