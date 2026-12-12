# Authoring tools: the checks line, the docked strip and the states of the row

Captured from the working tree with headless Chromium (service workers blocked), 1366 by 800 and 375 by 812, English and Spanish, Midnight and Daylight themes unless a file name says otherwise, scale 1. Colours are reduced to 128 for size. `docs/performance/authoring-checks/captures.mjs` makes them; `docs/performance/authoring-checks.md` has the measurements they go with.

Each picture is the first window of the page once its own checks have finished. File names are `<builder>-<window>-<language>-<theme>.png` with the builder one of `studio` (the scenario studio, `/studio/`), `composer` (`/studio/lesson/`) and `course-builder` (`/studio/course/`).

## The line and the alternative (`before/`, `A-line/`, `B-docked-strip/`)

- `before`: the page before the line was added (the tree at `c312c0f^`).
- `A-line`: the page as built: one line under the title with a mark and a word for the state (a check mark for pass, a cross for fail, an ellipsis for pending) and a link to the Checks panel. It copies the panel's own heading and summary.
- `B-docked-strip`: the same line pinned to the foot of the window. Drawn by injecting a style rule into the page as it is; no file of the site holds it. The strip takes the foot of every screen; it is not built.

Neither alternative adds a control or a string. The direction of the family is recorded (the line, `DESIGN_SYSTEM.md`, Workspace for doing); the strip is here for the maintainer to compare, with the keyboard cost measured beside it.

## States of the rows (`states/`)

- `author-preview-tides-step-3-<window>-<language>-<theme>.png`: `/?author=tides&step=3`, the lesson at a step with the authoring bar. At 1366 by 800 the bar is squeezed to its top padding.
- `assign-tides-<window>-<language>-<theme>.png`: `/?assign=tides`, the assignment builder.
- `conflict-dialog-<builder>-1366x800-<language>-midnight.png`: the dialog a save opens when it finds a newer draft; it opens on Cancel. A phone is read-only and is offered no file, so the dialog is captured at 1366 only.

## Storage in each state

`gravitas_locale` is the language, `gravitas_theme` the theme, and `gravitas_welcome_seen_v1` and `gravitas_orientation_seen_v1` are set (`1`) so the first-visit introductions are out of the way. Nothing else is stored, except the draft a conflict dialog is about (made by one edit in the page: a seed, or a version).
