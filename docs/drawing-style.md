# A schematic drawing and a richer drawing of the same world

Prompt 474 (Roadmap IV), register row D-R4-474-01. A person, or a lesson, can
choose how much detail bodies are drawn with. The world is the same either way:
the style decides how the drawers paint a body and nothing that the engine
computes.

## What the styles are

- **Schematic** draws what the low quality tier has always drawn: detail capped
  at the shaded level and no per-body glow. Plain disks and lines, for reading
  orbits and measuring.
- **Rich** unlocks the detailed level (surface marks, bands, rings, limb detail)
  and the per-body glow.
- **Auto**, the default, is rich unless the device's quality tier is low.

## The one resolver

`drawingTier()` in `js/bodyDrawSky.js` is the only place a drawer reads either
the quality tier or the style. It returns `'low'` when the quality tier is low or
the style in force is schematic, else `'full'`, and gives that to `lodFor` (so to
every family's level of detail), to the crowd's grant of detail
(`beginCrowdFrame`) and to the per-body glow (`js/bodyDraw.js`). The rules are in
`resolveDrawing` in `js/drawingStyle.js`. No second drawer table, no second
renderer.

| Style | Quality tier `full` | Quality tier `low` |
|---|---|---|
| auto | `full` (rich, automatic) | `low` (schematic, limited by the device) |
| schematic | `low` (schematic, your choice) | `low` (schematic, limited by the device) |
| rich | `full` (rich, your choice) | `low` (schematic, limited by the device) |

The quality tier is a ceiling the style cannot raise. The control says which
style is in force and why: "Drawing: rich, automatic.", "Drawing: schematic, your
choice.", "Drawing: schematic, set by this investigation." or "Drawing: schematic,
limited by this device's quality setting." Held by `tests/drawingStyle.test.js`.

## Who decides

1. A lesson step that sets `drawing_style` in its `setup.settings` (a pin).
2. The person's own choice, kept on this device (`gravitas_drawing_style`,
   preferences class, `STORAGE.md`). Written only by the control (the rail's
   Overlays list or the Settings row); a pin never writes it.
3. `auto`.

`SETTINGS.drawing_style` holds what is in force. The person's choice is kept
apart (`personalStyle()` in `js/drawingStyle.js`), and every world build starts
from it (`keptStyle()`, applied in `apply_preset` in `js/world.js` and where
`quality_tier` is kept across a blank world, a saved world and a built system).
So a pin lasts until the next build of a world, and the path that ends a lesson
already builds one.

**Where the restore path was found.** `closeInvestigation` in
`js/investigations.js` hands the sandbox back with `restoreSandbox`
(`js/lessonScene.js`), which applies the world captured when the lesson opened
(`applyShareState`); that rebuilds through `apply_preset`, which puts the
person's style back. The pin is gone with no second mechanism and no new hook in
the lesson code. `e2e/drawingStyle.spec.js` opens the tides lesson with a style
pinned on its Earth and Moon setup, closes it and loads a gallery scenario.

*Gap, recorded.* `closeInvestigation` restores only when the capture holds
bodies and the lesson still owns the world (`sandboxIsStillOurs`). A lesson that
closes without a restore (a world the lesson built, left on screen) leaves its
pin in force until the next build of a world, as it leaves the lesson's world.

The canvas summary says "Drawing: schematic." or "Drawing: rich." (`js/canvasSummary.js`,
two lines placed away from the small-body drawing's edits to that file, which was
still open when this was written; its words are in `js/i18n/en.drawing.js`).

## The style is not part of a world

It is in `NOT_PINNED` (`js/shareState.js`), skipped by `settingsDelta`,
`diffSettings` and the full-settings record, listed among the settings an
exported file's header leaves out (`js/exportHeader.js`) and counted as cosmetic
by the A/B bench (`js/experiments/variableKeys.js`). No payload field is added;
old links and lessons open with the person's own style, and a saved world
(`savedRecord` in `js/world.js` writes its settings through `withoutStyle`) holds
no `drawing_style`. A record saved before that change may hold one; a load lays
`keptStyle()` over it, so it is ignored (`tests/worldShareLink.test.js` writes
one by hand and `e2e/drawingStyle.spec.js` opens a save under another style).

## Evidence

- **Parity** (`e2e/drawingStyle.spec.js`, in the browser): the same seed, 300
  steps, one run per style, the loop repainting after every step, six scenes
  (a rocky world, a giant with rings, a comet field, a compact-object zoo, a
  tidal disruption, a neutron-star collision). Equal byte for byte: the full
  share state, every body's `get_state()`, the readout text and the ordered list
  of events the page dispatches. The wall-clock stamp of a merge (`time`, from
  `performance.now()`) is left out of the events, and `Math.random` is one
  seeded stream for both runs; `simTime` stays in.
- **Drawing leaves state alone** (`tests/drawingStyle.test.js`): every family
  (rocky planet, giant, asteroid, comet, star, pulsar, white dwarf, black hole,
  galaxy), every style, both tiers: `get_state()` is the same after drawing. The
  neutron star is not exempt: the stars and compact remnants drawing has landed
  (#853) and a pulsar's beam is a function of the simulated clock.
- **Schematic is the low tier**, call for call, for every family at three sizes;
  rich is the full tier.
- **Draw trace** (`tools/draw-trace.mjs`, 33 scenes, six zooms, both tiers,
  409 rows, 580,922 calls). v4 before this change against this branch with the
  default style: identical. Against `--style rich`: identical. The schematic
  style at the full tier against v4's low tier: identical (396 comparisons,
  with `--style schematic`). The rich style is the pre-change drawing.
- **Frame cost** (`npm run perf -- solar-system --tier full --seconds 8
  --drawing-style ...`, headless Chromium on a shared Linux machine, so for the
  ratio and not the milliseconds): schematic 77.7 fps and 1.70 ms in the scene
  phase; rich 71.4 fps and 1.92 ms. The schematic style makes the same canvas
  calls as the low tier (the draw trace above), so it costs no more than the low
  tier's drawing on the same scene.

## Captures

`docs/captures/drawing-style/`: schematic on the left and rich on the right, one
image per scene, at 1366 and 375 pixels wide and at ratio 1 and 2, each a
480 by 360 pixel region around the body (the whole canvas at 375). Rocky world
(the Earth), a giant with rings (Saturn), a star (the Sun), a remnant (a pulsar),
a comet field (a comet) and a black hole. `captures.json` names the body and the
zoom of each.

## For the maintainer, who judges the look

Where the schematic is too plain or the rich too busy, as options:

1. **The rings.** Schematic draws Saturn's rings as one flat tan band; rich draws
   separate ringlets with gaps. If the flat band reads as a plain disc to a
   student, schematic could keep two ring edges and the Cassini gap (one more
   arc, not a texture).
2. **The Earth.** Schematic is a blue disc with a soft highlight and the
   atmosphere ring; rich adds continents, ice caps and cloud. If the blue disc
   is too bare to tell a world from a ball, schematic could draw one simple
   land-and-ocean split. If rich looks busy at small sizes, move the continents
   to a larger size threshold.
3. **The black hole.** Rich adds streaks of infalling matter around the shadow;
   at 80 pixels they read as scattered dashes. Option: draw them only while the
   hole is the selected body, or lower their count.
4. **Stars, remnants and comets show no difference in these views.** A star, a
   pulsar and a comet nucleus are drawn the same in both styles at the sizes
   captured; only the glow of the planets near them differs. If the maintainer
   wants the choice to show for them, the rich branches of the small-body drawing
   and the remnant drawing are the place, and they join through the same
   resolver.
5. **The names for the choice.** "Schematic" and "Rich" are the words used; "Plain"
   and "Detailed" are the alternatives, and Spanish "Esquemático" and "Detallado".

## Not run

- A device check on a phone and on a slow Chromebook: not run (this machine is a
  shared Linux container). The perf figures above are the ratio only.
- The size of the start-up files, the routes and the deferred code under CI's
  Node: not set from this machine (the merge queue relays CI's figures).
- The instructor bundle: no instructor source was changed here, and no lesson
  pins a style yet. The first consumer, the Earth and Moon scene of the tides
  lesson, is a lesson-file change in the instructor closure and is not made here.
