# Interaction contract

The rules every widget obeys, and the tests that hold it to them (Prompt 155,
Roadmap III). The rules are here; the same rules as data are in
[`tools/interaction-contract.json`](tools/interaction-contract.json), which
`tests/interactionContract.test.js` reads against the source. The walks of the
surfaces are in `e2e/interactionContract.spec.js`, `e2e/a11ySweep.spec.js`
(Prompt 278: every surface of the navigation inventory, and every control that
replaces a drag) and the specs they name.
[ACCESSIBILITY.md](ACCESSIBILITY.md) says what was found and fixed;
[DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) holds the touch-measurement pattern.

```bash
npx jest tests/interactionContract.test.js
GRAVITAS_E2E_PORT=4391 npx playwright test e2e/interactionContract.spec.js
GRAVITAS_E2E_PORT=4391 npx playwright test e2e/a11ySweep.spec.js --project=chromium --workers=2
```

## 1. One keyboard model

The same keys for the same actions everywhere. A surface binds the keys it
needs and no others, and names a conflict for any it uses differently.

| Action | Keys | Notes |
| --- | --- | --- |
| nudge | Arrow keys | Alt is a quarter of a step, no modifier one step, Shift four: `js/shortcuts.js` (`nudgeSize`, `nudgeScale`), the sizes the placement aim has always had |
| along | Left, Right; **O and Shift+O** for the next and previous body | Previous and next along an ordered set; the bodies are ordered by the Bodies list (kind, then heaviest first) |
| across | Up, Down | Previous and next series |
| page | PageUp, PageDown | A jump the surface declares (10 points on a plot's cursor, 50 on its selection) |
| first, last | Home, End | |
| confirm | Enter | Space where the item is a toggle |
| cancel | Escape | The innermost thing: a placement, a selection, a dialog |
| zoom | + or =, - | Where a surface has a camera |
| open the table | the surface's Table control | No bare key: T is the theme everywhere |
| open the disclosure | Enter or Space on its summary | The browser provides it |
| explain the panel | H | Presses the "What am I looking at?" button of the panel focus is in and leaves focus on it, so a second press closes it (Prompt 286: `pressHere` in `js/explainers.js`; the sandbox lists it in the `?` sheet, a page without the sheet gets it from its first plot, `js/plot/plot.js`). Ignored in a text field, with a modifier or inside a modal |

Existing bindings stay wherever they are consistent. The help overlay is built
from the registry in `js/shortcuts.js`, so a global key shown there and the
key that is handled cannot differ; surface-local keys are in this table.

### The conflict list

Found by reading every surface against the table, and kept honest by the test:
a letter that a shortcut and the pan handler both take must be named here, and
a module that listens for pointer movement must be registered.

- **K1, Shift+Arrow.** Coarse nudge in the sandbox's aim; extend the selection
  on a plot, the image and the table; pan in the 3-D camera. Declared: a
  selection surface keeps Shift to extend and uses PageUp and PageDown for its
  coarse step, and the 3-D camera keeps Shift to pan. A rename of the camera's
  pan (to Ctrl) is proposed, not made: it changes a binding people may have been
  taught.
- **K2, A.** One press armed keyboard placement and panned the view left
  (measured on 2026-10-19 with a type armed: the view moved 40 px and a
  placement began). Resolved by Prompt 278: with a type armed, A arms the
  placement and no longer pans; with nothing armed it pans as W, S and D do, and
  the arrows always pan (`e2e/a11ySweep.spec.js`, "A arms a placement and does
  not also pan").
- **K3, - and =.** Simulation speed in the sandbox, zoom in the 3-D lab. The two
  never share a page. The contract gives + and - to zoom; the sandbox keeps them
  for speed, and its zoom is the view pad's two buttons, reached with Tab and
  pressed with Enter (`interaction.keyboard.sandbox-zoom`, built by Prompt 278).
  Moving speed to another pair, so that + and - could zoom in the sandbox too,
  is still a decision for Carl.
- **K4, B.** The body labels cycle on B, so B was not free for the next body.
  Resolved: the next and previous body are O and Shift+O (action `along`), which
  no shortcut and not the pan handler uses (`sharedLetters`). They work on the
  canvas outside a lesson, in the order of the Bodies list; inside a lesson the
  lesson owns what is selected and the keys do nothing.

### The binding test

For every registered surface: each key it binds is a key of the contract with an
action the contract gives it (or the surface names its conflict), and the key is
written in its source. The checker is `tools/interaction-contract.mjs`; the test
also runs it on contracts built to fail.

## 2. The single-pointer rule

Every drag has an alternative that needs one pointer and no path (WCAG 2.5.7),
and a keyboard alternative where the drag sets a value. Where the drag's feel
matters, a numeric form reproduces its outcome, with a test that a numeric
launch equals a recorded drag in the sandbox
(`e2e/interactionContract.spec.js`, "a typed launch is the recorded drag").

| Drag | Surface | Alternative | Status |
| --- | --- | --- | --- |
| `sandbox.throw` | `sandbox.placement` | Precise placement form; keyboard aim | met |
| `sandbox.pan` | `sandbox.view` | The view pad in Tools (four buttons move the view, two zoom it); arrow keys and W, A, S, D | met (`interaction.single-pointer.sandbox-pan`, `interaction.keyboard.sandbox-zoom`) |
| `observatory.brush` | `observatory.selection` | Click a table row; click the plot for the nearest row; **Select a run of rows**, then the last row, with no key held | met (`interaction.single-pointer.observatory-run`) |
| `observatory.image-box` | `observatory.selection` | Click a pixel; the table lists every pixel | met |
| `lesson.picker` | `lesson.instrument` | A press sets the value, as the first press of a drag does; the arrows step it, following the picture's own axes; the sliders under the picture set the same controls with numbers | met |
| `lab3d.orbit` | `lab3d.camera` | The view pad under the view (arrows that turn or move, two that zoom); the Look and Projection selects; arrows, Shift pans, + and - zoom | met (`interaction.single-pointer.lab3d-orbit`) |
| `observer.handle` | `sandbox.observer` | The Position angle slider in every observing panel | met (`interaction.single-pointer.observer-handle`) |
| `window.move` | `lab3d.describe` | `e2e/a11y3dMission.spec.js` (Tab to Describe the view and Enter) | `e2e/a11y3dMission.spec.js` (one press) | `e2e/a11y3dMission.spec.js` (the description is said in a polite live region; the orbit numbers are withheld while a guide step asks for a measurement) |
| `mission.window.grid` | `e2e/a11y3dMission.spec.js` (the arrows, Page Up and Page Down, Home and End, in English and in Spanish) | `e2e/a11y3dMission.spec.js` (a press on a cell) | `e2e/a11y3dMission.spec.js` (each cell's label is the announcement; the same sentence is under the table) |
| `sandbox.windows` | The Move button in the window's header (press it, then press where the corner goes; or the arrow keys); the spacetime view's Size button | met (`interaction.single-pointer.window-move`) |
| `spacetime.orbit` | `sandbox.spacetime` | The pad under the spacetime view: turn, tilt, move and zoom | met |

No drag is a gap. The six that Prompt 155 recorded as pending acceptance checks
(`tools/pending-acceptance.json`) were built and activated by Prompt 278: each
is an ordinary test now, in `tests/interactionContract.test.js` (the control
exists and is wired) and in `e2e/a11ySweep.spec.js` (what it does, by keyboard
and by single presses). `spacetime.orbit` was not on Prompt 155's list: the
listener is the vendored OrbitControls, which the scan of pointer listeners
does not read, so the contract names such sites by hand
(`dragSites.vendored`).

A window moved without a drag is `js/windowMove.js`: the Move button arms a
placement, the next press lands on a veil over the page (so it cannot also
place a body or press a control) and puts the window's top left corner there;
the arrow keys move it by the three nudge sizes; Escape disarms.

### Touch measurement

Defined once, in [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md#touch-measurement), for
Prompt 179 and every later instrument to use: place then nudge, the loupe, the
handle sizes and the spacing and inline exceptions, and the larger dedicated
handles for precise tasks.

Prompt 283 measured the whole at a phone and a tablet with touch emulation
(`e2e/mobileSweep.spec.js`, `tools/touch-targets.json`): the size, spacing and
inline rules over every shown control, the precision of the marks panel by
finger, the loupe on every image task, a photometry ring chosen by its handle,
the plot cursor by touch, and fifteen workflows. Emulation is not a device:
OFFLINE_AND_LOW_END.md says what it covers.

## 3. Focus and announcements

- **Dialogs** open and close through `js/dialog.js`, which traps focus, makes the
  rest of the page inert and returns focus to the trigger.
- **Panels, disclosures and in-page changes** use `moveFocus(el, message)` and
  `returnFocus(trigger, fallback)` from `js/interaction.js`: focus never rests
  on an element that has gone, and a move is announced.
- **One announcer**: `announce()` in `js/notify.js` and its single live region,
  `#srStatus`. A repeat is made audible; a caller that can fire unprompted
  passes `again` false.
- **Readouts: announce on commit.** A nudge changes a value many times a second;
  `settledAnnouncer` says the latest only after the pressing stops, and `commit`
  says it at once. Moving through an ordered set (a plot's cursor, a table row)
  is navigation, not a nudge, and describes each stop.

## 4. Reduced motion

One policy, `prefersReducedMotion()` in `js/quality.js` and, for CSS,
`prefers-reduced-motion` with the reader's override `data-motion` on the root:

- the system setting is honoured everywhere;
- **Settings, Motion**: Follow my device, Reduced, or Step by step. It is kept on
  this device (`gravitas_motion`, STORAGE.md) and never travels in a share link.
  It is applied on every page, before the first paint, by the script the shell
  stamps into each page's head; under Step by step a page that has no simulation
  behaves as under Reduced;
- an override only adds reduction, as an embed's does: a system that asks for
  reduced motion keeps it whatever is chosen;
- the shell's transitions and every animation stop (`css/tokens.css` durations,
  and the two blanket rules in `css/styles.css` and `css/components.css`), the
  splash is skipped, dialogs open without waiting a frame;
- the plot component animates nothing (a test holds it);
- **Step by step** is the orbital motion's mode: the world is built but not
  started, and nothing moves until the reader steps it with the period key or
  presses play. The content is unchanged. A scenario the reader chooses starts
  as it always does; that is their act.

- an animated lesson instrument opens still: a step's tool starts by itself only
  when the step allows it and motion is not reduced (`autoruns`, `js/widgets.js`),
  and Run starts it. Two families of instruments (resonances, exoplanets) have no
  Run control yet; `tools/motion-inventory.json` names them.

Applies to the sandbox. The other pages follow the system setting and have
their own controls (the 3-D lab's Reduced box). The reader's own choice does not
reach them: Prompt 279 recorded that (`override` in the motion inventory, held
exact by `e2e/a11ySweepII.spec.js`) and proposed carrying it to the shell's head
script. `tools/motion-inventory.json` lists every keyframes and scheduler and
what each does, and `tests/motionInventory.test.js` keeps the list true.

## 5. Tests as a contract

A surface registered here passes four things, each a named test in a named
file (the checker fails a name that does not exist):

1. the binding test (section 1);
2. a keyboard walk of its primary task;
3. a single-pointer walk of every drag it has;
4. an announcement test.

The accessibility shard runs them. Prompt 161 folds the registry into the
navigation inventory, registers the remaining surfaces and lists their failures
as pending acceptance; Prompt 278 activates them.

### Registered surfaces

| Surface | Keyboard walk | Single-pointer walk | Announcement |
| --- | --- | --- | --- |
| `sandbox.placement` | `e2e/bodyPlacement.spec.js` | `e2e/interactionContract.spec.js` | `e2e/bodyPlacement.spec.js` |
| `sandbox.view` | `e2e/canvasInput.spec.js`; the view pad in `e2e/a11ySweep.spec.js` | `e2e/a11ySweep.spec.js` (the view pad) | `e2e/a11ySweep.spec.js` (the zoom, once the pressing stops; a pan moves a picture and says nothing) |
| `plot.cursor` | `e2e/plotChart.spec.js` | `e2e/interactionContract.spec.js` | `e2e/interactionContract.spec.js` |
| `observatory.selection` | `e2e/observatory.spec.js` | `e2e/interactionContract.spec.js`; the run in `e2e/a11ySweep.spec.js` | `e2e/observatory.spec.js` |
| `observatory.marks` | `e2e/imageMarks.spec.js` | `e2e/imageMarks.spec.js` (place, then nudge with the pad; no drag) | `e2e/imageMarks.spec.js` (one message per commit) |
| `lab3d.camera` | `e2e/lab3dView.spec.js` | `e2e/interactionContract.spec.js` (presets); `e2e/a11ySweep.spec.js` (the view pad) | `e2e/a11ySweep.spec.js` (where the view is from and how much it holds, once the pressing stops) |
| `sandbox.windows` | `e2e/a11ySweep.spec.js` | `e2e/a11ySweep.spec.js` (the spacetime view, the inspector and a pinned card) | `e2e/a11ySweep.spec.js` |
| `sandbox.bodies` | `e2e/bodiesList.spec.js` | `e2e/bodiesList.spec.js` (the Previous body and Next body buttons and a row press, at 375 px) | `e2e/bodiesList.spec.js` (once, by name and kind) |
| `sandbox.observer` | `e2e/a11ySweep.spec.js` | `e2e/a11ySweep.spec.js` | not applicable: a native slider says its own value |
| `sandbox.orbitGeometry` | `e2e/orbitGeometry.spec.js` | `e2e/orbitGeometry.spec.js` (one press on a marker; no drag) | `e2e/orbitGeometry.spec.js` (the distance, when the second point is chosen) |
| `sandbox.spacetime` | `e2e/a11ySweep.spec.js` | `e2e/a11ySweep.spec.js` | not applicable: a picture of a grid moves |
| `sandbox.sceneTable` | `e2e/a11ySweep.spec.js` (the primary task by keys alone, at 1366 and 375 px, in English and Spanish) | `e2e/a11ySweep.spec.js` (the same task by single presses alone) | `e2e/a11ySweep.spec.js` (a step is said once, after the pressing stops) |
| `lesson.instrument` | `e2e/instrumentAccess.spec.js` (a slider, a preset, and the arrow keys on a canvas that can be pointed at), and the walk of one instrument of each family in `e2e/a11ySweep.spec.js` | `e2e/instrumentAccess.spec.js` (one press on a canvas that can be pointed at; every control at least 24 px) | `e2e/instrumentAccess.spec.js` (the canvas names the instrument and says where its numbers are, in the page's language) |
| `lesson.instrument.table` | `e2e/instrumentAccess.spec.js` (the disclosure opened by Enter; the rows by Arrow Down, a page at a time) | not applicable: a row is pressed and Earlier rows and Later rows turn the pages | `e2e/instrumentAccess.spec.js` (a chart an instrument draws, and the axes' numbers) |

### The sandbox's action list (Prompt 484)

The Scene table, in the State section of the rail beside the Bodies list, is the
scene as a native table (a caption, a row for each body, the same cap and search
as the Bodies list): name, kind, mass, distance to its primary and speed, in the
units on screen, with the body's orbit in words in a disclosure of the row. It is
built when it is opened, on **Refresh table** and when the world pauses, never on
a timer, and it is not a live region. **Describe this orbit** writes the same
sentences for the selected body: the elements about its primary (the inspector's
orbit rows, marked two-body), the periapsis and apoapsis distances and the foci,
the barycentre of the pair and of the system with the distance to each, and the
Roche and Hill radii when the overlay is drawing them. Inside a lesson both are
off, so no held answer is described. The table does not claim to be equivalent to
watching the scene.

The same panel lists every workspace action with its key and a one-press button:
run, pause, step, speed, select, next, previous, follow, frame, overlay view, add,
orbit this body, edit, undo, redo, restart, share and keep reading. The rows are
`sandboxActions.rows` in `tools/interaction-contract.json` and `ACTIONS` in
`js/sandboxActions.js`; `tests/sandboxActions.test.js` fails an action whose key
is not registered or whose control does not exist. Seven actions had no key and
now have one, registered in `js/actionKeys.js` and so in the `?` sheet: **F**
follow, **C** next reference frame, **Shift+B** next overlay view, **J** orbit
this body, **Shift+E** edit the selected body, **Shift+R** restart the scenario
and **Shift+K** keep the reading on screen. None is a letter of the pan handler,
none is outside a lesson (they do nothing there), and each presses the control a
pointer presses. `-`, `=` and Shift+Arrow stay as K3 and K1 declare them; no key
was moved. Whether these seven letters are the ones the maintainer wants is a
decision for the maintainer; nothing else depends on the choice.

### The walk inventory

`tools/interaction-contract.json` holds, under `inventory`, one row for every
surface of the navigation inventory (`tools/navigation-inventory.json`): its
page, its primary task, the control that task begins with and the key that
operates it. The checker refuses a surface with no row and no reason; the one
reason today is the printed manual, a PDF with no page of ours to walk.

`e2e/a11ySweep.spec.js` walks every row in English and in Spanish with real key
presses (`e2e/walk.js`):

1. Tab from the top of the page until focus comes round again. Focus is never
   trapped; every stop has an accessible name; every stop's box is inside the
   viewport while it has focus (a box, because `toBeVisible()` passes below the
   fold); and every control a pointer can press is among the stops.
2. Tab to the row's control and press its key. Something a reader can notice
   must change: the address, a dialog or a status, the control's own state, or
   the page's text.

`inventory.states` holds the same walk for a state a page does not open in:
the sandbox with Tools open, with State open and with the light curve panel
out (its observer sliders among the stops), each reached from the keyboard
first; Home, Home in its first-week mode and the introduction of a first visit
(Prompt 277's surfaces); and the teaching kit's collection form, after two
Library entries have been saved from the keyboard. One state for each
instrument family (`instrument.<family>`, one for each `js/*Widgets.js` file)
opens a lesson at a step that uses it, through the author preview
(`/?author=<lesson>&step=<n>`), and walks the panel with the instrument on it:
the Tab round over the instrument's own panel, then its first control by its key,
in Spanish for every family and in English for one of each kind (light, tides,
stellar, gravitational waves, energy, binary, black hole, dark matter, sky,
survey, observing, spectrograph, imaging and power law). Two families open only at a
deeper depth, which the preview does not lay in (`js/habitabilityLimitsWidgets.js`
and `js/compareWidgets.js`); `tools/instrument-access.json` records them.

What a walk does not judge: whether the order is the meaningful one, whether a
focus indicator can be seen, anything a screen reader says, and states a page
reaches only after other choices. Prompt 279 takes structure, zoom and
contrast; Prompt 281 the 3-D and mission labs' semantic scenes.

Six rows say `spanish: false`: the instructor portal, the evaluation kit, the
model, validation and glossary pages and the original-version page stay in
English when Spanish is the stored choice. The first five carry Spanish text
and a language switch that stores the choice; their pages do not read it when
they open. That is recorded, not repaired, here: it is Prompt 282's
(Localization II).

## 6. Help II: help where the question is (Prompt 286)

One key and one button open the explainer of the panel the reader is in: H (the
table in section 1) or the panel's own "What am I looking at?" button. An
explainer ends with where its physics is checked (the model page, the
validation table, the kernel document) and may carry glossary terms.

**Terms.** A term is defined once, in `tools/glossary-science.mjs` (the meaning
and the topic) beside its name in `LABELS` (`tools/glossary.mjs`, the table the
label check holds the catalogs to). `node tools/glossary.mjs --write` writes the
glossary page, grouped by topic, and the two lazy modules
`js/explain/terms.en.js` and `terms.es.js`; the generate graph has the node
`glossary`. Prose marks a term `[[roche-limit]]` or `[[roche-limit|the Roche
limit]]`: `js/glossaryTerms.js` turns the mark into a button that opens the
definition in place (Enter or Space, closed by a second press), `setProse` in
`js/lessonMarkup.js` does it for a lesson step, `toggleExplainer` for an
explainer, and `unmark` gives paper and PDFs the words. Inside a control, or
with the definitions not fetched, a mark stays its words. The model page links
the first use of a term to its glossary entry (a plain link: the page runs no
script of its own). Lesson prose carries no mark yet.

**Registry.** `FAMILY_IDS` in `js/explainers.js` is written by
`tools/capability-registries.mjs` from the instrument families themselves, and
`node tools/generate.mjs --check --only registries` fails on a family without a
four-answer explainer in both languages. `js/explain/where.js` holds the areas:
each directory of `js/kernels` and the other models, with the kernel document,
the model-page section where one exists and the validation groups;
`tests/where.test.js` holds it to the repository. The Teach page's "Where to
check the physics" opens that table.

### Coverage

| What | Covered |
| --- | --- |
| Instrument ids with an explainer | 170 of 170, in 55 families (72 explainers with the plots and the Observatory instruments) |
| Families that lead to a place their physics is checked | 53 of 55 (`claim` and `jovian` are not a model of physics) |
| Kernels (`js/kernels`) in the Teach table | 35 of 35, each with its document |
| Kernels with a model-page section | 20 of 35 |
| Kernels with a validation group on the validation page | 21 of 35 (9 have both) |
| Kernels with neither | `imaging`, `statistics`, `sun`: their documents hold the validation table |
| Glossary terms defined, in both languages | 81 in seven topics, 20 pointing to a model-page section |
| Terms marked in the explainers | 55 marks, 33 distinct terms |
| Links from the model page to the glossary | 22, in the English and the Spanish text |

Owed, as sections of the model page: 15 kernels have a kernel document and no
section (`agn`, `atmospheres`, `cosmology`, `galactic`, `galaxy`,
`habitablezone`, `ism`, `multimessenger`, `radio`, `sed`, `sky`, `statistics`,
`sun`, `xray`, `imaging`); the Teach table says "No section yet" for each.
Terms in the lessons' own prose, and in the instructor notes, wait for a pass
that edits the lessons (closure files and the Spanish ledger).

<!-- Listed in DOCUMENTS.md. -->

## 7. Time in the sandbox (Prompt 451)

One clock. The timeline label, the Elapsed readout, the stopwatch and every
recorded frame read the physics clock (`getSimulationTime`); `getSimClock` is
that clock under its older name. A restore sets it.

Four actions, named for what they do to the world:

- **Step** (`.` and the step button): while the world is paused and live, one
  simulation step, the simulated time one frame at 60 frames a second advances
  by at the current speed (`stepOnce` in `js/render.js`, the same arithmetic as the frame
  loop, substeps included). The bar says how big it is ("1 step = x"). It works
  in Step by step. While looking back, the same key moves one recorded frame;
  past the newest one it is Return to live. A running world has nothing to step.
- **Return to live** (the live button, `L`, Space or the play button while
  looking back): the full state captured on leaving live comes back, in place,
  with the clock and the pause state it was left in. Nothing is dropped.
- **Replay** (button, no bare key): plays the recorded frames forward at the
  current speed from the frame shown and ends in the held live moment. Escape or
  Pause ends it the same way. It runs even if the world was paused.
- **Rewind to here** (button, no bare key): the shown frame becomes the world,
  the later history is dropped, and the button's text says so. Placing a body
  while looking back does the same, since Return to live would otherwise put
  back a world that never had the body.

Trails restart after a restore. Particles, disk particles and ripples are not
recorded, so they are not brought back either. Recorded frames stay one per
100 ms of wall time. The scrubber's value text reads "12 d before live, frame
14 of 60" and is announced when the reader lands, not on every pixel of a drag.
The thresholds (a restore equals the live capture to 1e-11 relative on
positions, velocities and masses; the capture costs under 5 ms on the
255-body `star-cluster`) are `tests/fixtures/time-controls/thresholds.json`.
The light curve takes no sample while a recorded frame is shown.

### Undo, Redo and a world you can get back (Prompt 478)

**Z** undoes and **Shift+Z** redoes (registered in `js/shortcuts.js`, so the
`?` sheet lists both; the Undo and Redo buttons are at hand above the rail).
One stack holds what the reader does to bodies (place, delete, a mass edit, a
change of kind) and the named actions that replace the world (a gallery load,
Restart Scenario, New Random Version, Reset Settings and Scenario, Clear All
Bodies, Load State, Back to How It Opened); each press says what it did ("Undone:
placing Nova Prime."). Pressed while looking back, it first makes the shown frame
the world, as placing a body does. The table of what each reset and restore
touches is in `DESIGN_SYSTEM.md` ("Workspace for doing"); the tolerances its
tests use are `tests/fixtures/world-history/thresholds.json`.

### In a lesson step (Prompt 323)

A step can use the same two actions on its own event
(`js/investigations/eventWindow.js`, fetched only by a step that declares a
`pauseAt`; a step that declares only its time applies it without the module):

- `time: { paused, speed }` is applied once, on entering the step (a re-render
  of the step leaves the reader's own changes alone). The lesson's scope puts
  the reader's pause and speed back when the lesson closes. Every step that
  builds a scenario declares both (Prompt 342), with the speed of its setup
  and the start state it had; `tests/lessonStepPins.test.js` holds them to it.
  A step that declares `time` does not hold the clock, except a reading step
  whose time starts paused: it holds it as it did before, and the next step
  lets go.
- A step whose scene the integrator moves (a scenario setup, or a stage of
  kind `starPair`, `hole`, `equalMass` or `system`) and that does not hold the
  clock runs with the frame time pinned to the bench's 1/60 s
  (`pinLessonStep` in `js/lesson/stageGate.js`, the owner `lesson` of
  `setFixedStep` in `js/timestep.js`), so a reading taken from it is the same
  on any display; its pace follows the display's frame rate instead. Closing
  the lesson lifts the pin; the bench and a controlled run each lift only
  their own. The steps are listed in `docs/lesson-step-pins.md`. Every event
  a step watches for arrives within 20 s of the step's start at its declared
  speed (Prompt 342's wait table, in the same test), so no step offers a
  skip.
- `pauseAt.auto: true` arms the step's watch on entry, for a step whose
  question is not the moment itself; the author rule `interaction/auto-arm`
  fails one that asks when or reads a time. A watch the reader armed themselves
  is refused and the step says so. Leaving the step releases its watch.
- `pauseAt.replay: true` offers **Replay** once the event has fired: the
  recorded frames from about 3 s before the event to as long after it, then
  the live moment exactly as it was (scene, clock, recording, light curve,
  armed watch). Under reduced motion it shows the event frame instead, and
  the live button goes back. Leaving the step mid-replay goes back too.
- `pauseAt.rewind: true` adds **Rewind to here**, enabled only while a recorded
  frame is shown; it says that later history is dropped.

When the event is older than the recording (900 frames, about 90 s of running,
fewer for a crowded scene) the step says so and offers to arm again. The step
names the event and never its time; while a lesson holds an answer
(`data-answer-held`), the Pause at event panel hides its time readout too.
