# The sandbox workspace: states, placement and measurements

The sandbox follows one written order (DESIGN_SYSTEM.md, "Workspace for doing"):
what is **at hand**, what is **one step away**, what is **advanced**. Prompt 452
applied it to the first screen; Prompt 483 applies it to every other panel and
state of the sandbox. This page is the record: the states, where each control
sits and why, the measurements before and after, and what was not done.

## The records

- **Scene.** The scene record of Prompt 445: `solar-system`, midnight theme,
  the record's seed and clock, full quality tier, English and Spanish
  (`tests/fixtures/scene-records/solar-system-midnight-1366.json` and
  `-375.json`), at 1366x800 and 375x812.
- **Tool.** `node tools/workspace-states.mjs --out <dir outside the repo>
[--label before|after] [--lang en|es|both]` opens each state the way a person
  does (the Menu drawer first on a phone, a section's heading when its section
  is shut), takes a screenshot and measures it (the panel's box, the share of the
  scene left visible beside every open panel, whether any open panel lies over
  the selected body, pressable controls under 24 and 44 px, text cut off, a
  panel that runs off the screen). The pictures are an output and are not
  committed; the tool and the numbers below are.
- **Machine.** One Linux virtual machine, software rendering, headless Chromium
  1243 reached through a path link where the pinned Playwright asks for 1248,
  Node 22. The numbers are a snapshot of one machine and one tree: layout
  measures, not frame times.

## The states

Every state of the ledger's sandbox rows and every panel the rail opens:

| State id                                                                                                  | What is open                               | Ledger row                     |
| --------------------------------------------------------------------------------------------------------- | ------------------------------------------ | ------------------------------ |
| `first-screen`                                                                                            | the sandbox as it opens                    | `page:sandbox`                 |
| `rail`                                                                                                    | the rail (phone: the Menu drawer)          | `mode:sandbox-rail`            |
| `inspector`                                                                                               | a planet selected, summary shown           | `dialog:object-inspector`      |
| `inspector-energy`                                                                                        | the Energy tab                             | `dialog:object-inspector`      |
| `inspector-edit`                                                                                          | the editor open                            | `dialog:object-inspector`      |
| `gallery`                                                                                                 | Load Scenario                              | `dialog:scenario-browser`      |
| `settings`, `settings-more`                                                                               | Settings; its More fold                    | `dialog:settings`              |
| `builder`                                                                                                 | Orbital System Builder                     | `mode:sandbox-rail`            |
| `share`                                                                                                   | Share Link                                 | `dialog:share`                 |
| `tools-*` (light curve, radial velocity, rotation curve, astrometry, pause at event, A/B bench, notebook) | the instrument panels of the Tools section | `mode:sandbox-fragment-panels` |
| `sound`                                                                                                   | the sound panel                            | `dialog:sound`                 |
| `lecture-sequence`                                                                                        | Lecture mode's sequence                    | `dialog:lecture-sequence`      |

`dialog:black-hole-masses` is reached from Settings (Black holes, More) and is
unchanged: it was already a modal over an inert page.

## Placement table

Tiers are those of DESIGN_SYSTEM.md. A control a task needs is never behind
"More" (D-R10-45): the seven tasks of `tools/workspace-walk.mjs` and the six of
`e2e/sandboxWalkthrough.spec.js` reach their controls at hand or one step away.

| Control                                                                                                          | Tier                     | Where                                                                                                                            | Why                                                                                                                    |
| ---------------------------------------------------------------------------------------------------------------- | ------------------------ | -------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Run and pause, step, scrubber, speed, clock                                                                      | at hand                  | transport bar (452)                                                                                                              | the first thing anyone does                                                                                            |
| Fit View to Bodies, Undo, Redo                                                                                   | at hand                  | above the rail's sections (phone: top of the Menu drawer)                                                                        | 452, 478: a reading is kept or taken back in one press                                                                 |
| Select a body                                                                                                    | at hand                  | click or tap on the canvas; Bodies list and O (475)                                                                              | the task starts here                                                                                                   |
| **Inspector: name and kind**                                                                                     | at hand                  | card header                                                                                                                      | says what was selected                                                                                                 |
| **Inspector: mass, speed, orbital period (or distance from the frame's origin)**                                 | at hand                  | the summary, under the header, always shown                                                                                      | the numbers a reading is taken from                                                                                    |
| **Inspector: Follow, Keep a reading (pin), Close**                                                               | at hand                  | card header                                                                                                                      | follow and keep are tasks; Close is the one press out                                                                  |
| Inspector: Energy tab                                                                                            | one step away            | tab beside Details                                                                                                               | a second view of the same body                                                                                         |
| **Inspector: All properties** (radius, temperature, position, velocity, overlays, appearance, About)             | one step away            | one disclosure under the summary; open on a wide screen, shut on a phone, and the last choice is kept                            | the table is what most readers open the card for after the summary, and there is room for it only beside the scene     |
| **Inspector: Edit this body** (typed mass, position, velocity; 476)                                              | advanced                 | its own section at the foot of the card; the form opens shut                                                                     | changes the world; one press from the summary and never in the way of reading                                          |
| Inspector: Orbit this body, Plan a burn, Delete                                                                  | advanced                 | header icons, **not moved** (OPEN, below)                                                                                        | each is a single press with a name; moving them into the card would add a press to Delete and break their focus order  |
| Overlays and views (468)                                                                                         | one step away            | the rail's Overlays disclosure in the View group; on a phone the drawer stays open after a press                                 | each switch says its state in words                                                                                    |
| Load Scenario                                                                                                    | one step away            | Scenario section, first                                                                                                          | the first task                                                                                                         |
| Investigations                                                                                                   | one step away            | Scenario section                                                                                                                 |                                                                                                                        |
| Restart Scenario, New Random Version, Clear All Bodies, Back to How It Opened, Reset Settings and Scenario (478) | one step away            | Scenario section; each hint states what it keeps                                                                                 | one press, named for its effect (DESIGN_SYSTEM.md table)                                                               |
| The seed and Copy                                                                                                | one step away            | "About this scenario" in the readout panel                                                                                       |                                                                                                                        |
| **Settings**                                                                                                     | advanced                 | Scenario section, **after Back to How It Opened and beside the builder** (it was second)                                         | a dialog, rarely wanted while doing; it no longer sits between Investigations and the restarts                         |
| **Settings dialog**                                                                                              | advanced                 | a modal: the page behind is inert while it is open                                                                               | it pauses the world and covers most of the scene; its aria-modal was already true                                      |
| Settings: search, Course level, Motion                                                                           | at hand (in the dialog)  | top of the dialog                                                                                                                |                                                                                                                        |
| Settings: Objects, Gravity and the other sections                                                                | one step away            | the dialog's sections                                                                                                            |                                                                                                                        |
| Settings: Simulation, Black holes, Compact objects, Accuracy, Performance                                        | advanced                 | "More" inside the dialog (D-R10-45, unchanged)                                                                                   |                                                                                                                        |
| Orbital System Builder                                                                                           | advanced                 | Scenario section, last                                                                                                           | builds a whole system                                                                                                  |
| Builder: Start from, name, type, mass, orbit elements                                                            | at hand, then one step   | the form's top, then each body's orbit                                                                                           | the order of the build                                                                                                 |
| **Builder: Contact radius**                                                                                      | advanced                 | **last** field of each body (it was third)                                                                                       | optional: blank takes the type's own radius, so the fields a build needs come first and focus reaches them first       |
| Save State, Load State, Share Link, Export Data                                                                  | advanced                 | State section                                                                                                                    |                                                                                                                        |
| Share dialog                                                                                                     | one step (inside)        | the link and Copy first                                                                                                          |                                                                                                                        |
| Measure (Ruler, Protractor, Stopwatch), Instruments, View (units, frame), Capture                                | one step away            | Tools section's four sub-groups (452)                                                                                            |                                                                                                                        |
| **Instrument panels** (light curve, radial velocity, rotation curve, astrometry)                                 | one step away            | a sheet that opens beside the scene; **on a phone at most half the screen high, scrolling inside**; only one is meant to be open | the scene stays in view above it                                                                                       |
| **Sound panel**                                                                                                  | advanced                 | from the readout's sound button; **on a phone it is kept inside the screen**                                                     | it ran off the right edge                                                                                              |
| **Pinned reading cards**                                                                                         | one step away            | **on a phone below the Menu button and the readout** (they lay over the Menu button at the top of the screen)                    | the Menu could not be pressed with a card kept                                                                         |
| **Scenario gallery: search, concept chips, cards**                                                               | at hand (in the gallery) | the gallery; **on a phone one close button, in the header** (the pinned chip was a second, overlapping one)                      | one way out in reach                                                                                                   |
| Gallery card: body count, what is modelled                                                                       | not added                |                                                                                                                                  | only where the scenario prompts recorded it; the catalog has no such field, so none is shown (NOT ADDED, not invented) |

**The phone's drawer.** It closes after any press except the object picker, a
section's heading, the view pad, the Overlays list and the Bodies list and its
steppers (`js/ui.js`, unchanged here): a choice that opens a panel closes it so
the panel and the scene are what is seen; a control that is pressed again and
again, or opens a section of the drawer itself, leaves it open. Touch placement
is still press-and-hold, then drag (D-R10-283-01).

## Measurements

(generated from `workspace-states.mjs`; "scene" is the share of the canvas not
covered by an open panel; a state is counted covered when an open panel lies
over the selected body; before = v4 at 614298d03, after = this branch)

| State                   | 1366x800 en: scene visible | 375x812 en: scene visible | 375x812 es: scene visible | Before (375, en)           | After (375, en)       |
| ----------------------- | -------------------------- | ------------------------- | ------------------------- | -------------------------- | --------------------- |
| `first-screen`          | 88% → 88%                  | 100% → 100%               | 100% → 100%               | clear                      | clear                 |
| `rail`                  | 87% → 88%                  | 100% → 100%               | 100% → 100%               | clear                      | clear                 |
| `inspector`             | 66% → 66%                  | 24% → 60%                 | 24% → 60%                 | covers body                | clear                 |
| `inspector-energy`      | 69% → 69%                  | 39% → 55%                 | 39% → 55%                 | covers body, 3 under 24 px | 3 under 24 px         |
| `inspector-edit`        | 66% → 66%                  | 24% → 55%                 | 24% → 55%                 | covers body                | clear                 |
| `gallery`               | 88% → 88%                  | 100% → 100%               | 100% → 100%               | clear                      | clear                 |
| `settings`              | 23% → 23%                  | 5% → 5%                   | 5% → 5%                   | clear                      | clear                 |
| `settings-more`         | 23% → 22%                  | 5% → 5%                   | 5% → 5%                   | clear                      | clear                 |
| `builder`               | 88% → 88%                  | 100% → 100%               | 100% → 100%               | 1 under 24 px              | 1 under 24 px         |
| `share`                 | 91% → 91%                  | 100% → 100%               | 100% → 100%               | clear                      | clear                 |
| `tools-light-curve`     | 73% → 73%                  | 69% → 69%                 | 69% → 69%                 | clear                      | clear                 |
| `tools-radial-velocity` | 61% → 61%                  | 22% → 52%                 | 22% → 52%                 | clear                      | clear                 |
| `tools-rotation-curve`  | 66% → 66%                  | 35% → 52%                 | 35% → 52%                 | clear                      | clear                 |
| `tools-astrometry`      | 62% → 62%                  | 22% → 52%                 | 22% → 52%                 | clear                      | clear                 |
| `tools-pause-at-event`  | 74% → 74%                  | 55% → 55%                 | 54% → 54%                 | clear                      | clear                 |
| `tools-experiments`     | 64% → 64%                  | 46% → 55%                 | 46% → 55%                 | 6 under 24 px              | 6 under 24 px         |
| `tools-notebook`        | 73% → 73%                  | 53% → 55%                 | 54% → 55%                 | clear                      | clear                 |
| `sound`                 | 70% → 70%                  | 45% → 35%                 | 41% → 28%                 | off screen, 1 under 24 px  | 1 under 24 px         |
| `lecture-sequence`      | 99% → 99%                  | 96% → 96%                 | 94% → 94%                 | panel box not matched      | panel box not matched |

Notes on the table. "Scene visible" is the share of the canvas not under an open
panel (Settings is a modal that covers most of the scene, 5 percent visible at
375 px, by design). `lecture-sequence` opens Lecture mode, not a panel the tool
can box, so only its screenshots are kept. The "after" figures for `sound` were
taken before its lesson link was made 24 px tall; that link is the one target
the tool counted under 24 px there. The builder's under-24 px item (its Studio
link) and six in the A/B bench are not changed here. `inspector` at 1366 is
unchanged in size; it did not cover the body before and does not now.

## Alternatives for the maintainer

The look is the maintainer's; the structure above does not depend on it. Two
states are the densest.

**The inspector with the editor open.**

- **A. As built.** One card (phone: a sheet under half the screen): the summary,
  "All properties" shut on a phone, then "Edit this body"; the editor opens in
  place and scrolls within the card. Fewest moving parts; the editor's dashed
  "if applied" orbit stays visible on the scene above.
- **B. Editor beside the card.** On a wide screen the editor opens as a second
  column to the left of the card, so the summary stays in view while typing;
  on a phone it stays as in A. Costs 300 px of the scene at 1366.
- **C. Pinned summary.** The summary stays at the top of the card while "All
  properties" and the editor scroll beneath it; the card may be a little taller
  on a phone (about 55 percent). The numbers are never scrolled out of sight,
  at the cost of a smaller scene while editing.

**The gallery.**

- **A. As built.** Search, concept chips, then one column of cards on a phone and
  a grid on a wide screen, each with its picture.
- **B. Compact list.** A row per scenario (a small picture, the name, one line);
  press a row for its card. About three times as many scenarios per screen on
  a phone; less to look at before choosing.
- **C. Concepts first.** The chips become the first screen (each concept with its
  first three scenarios and "See all"); search moves to the top bar. A reader
  who does not know a name starts from a question, at the cost of one more press
  for a reader who does.

## Not run, not done, and findings

- **NOT RUN:** a real device, a screen reader, a study; the walkthrough is an
  internal one by emulation. Frame time was not measured (software rendering
  here); this change adds no per-frame work (the view is moved once when the
  card opens or changes size).
- **OPEN, recorded not worked around:** the header's Orbit this body, Plan a
  burn and Delete stay as header icons (see the table). The chart legend's
  three checkboxes in the Energy tab (Kinetic, Potential, Total) are 19 px tall,
  under the 24 px rule; they belong to the chart component and are not changed
  here. The "clipped" labels the tool reports in Settings at 1366 are the
  slider rows' own labels, which wrap at 1366 and are read in full on the
  screenshots; they are the tool's finding, not a cut-off word.
- **Not added:** the gallery card facts (above). Roadmap files and the
  sections the prompt cites were not available; this page works from the
  prompt's text and the repository's own documents.
