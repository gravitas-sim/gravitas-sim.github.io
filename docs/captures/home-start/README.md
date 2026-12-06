# Home captures: states and start-item alternatives

Captured from the working tree with headless Chromium (service workers
blocked), 1366 by 800 and 375 by 812, English and Spanish, Midnight theme
unless a file name says otherwise. Colours are reduced to 128 for size.

## Storage in each state

`W` is `gravitas_welcome_seen_v1` (Home closed once), `O` is
`gravitas_orientation_seen_v1` (the three screens ended). The locale key is
`gravitas_locale`.

| File prefix | Address | W | O | Other storage |
| --- | --- | --- | --- | --- |
| `intro-1`, `intro-2`, `intro-3` | `/` | not set | not set | none |
| `returning-no-lesson` | `/#home` | `1` | `1` | none |
| `returning-lesson` | `/#home` | `1` | `1` | progress for Kepler's Laws (5 of 26 steps) and the resume record |
| `first-week` | `/` | `1` | `1` | `gravitas_first_week` with three items |

`returning-*-start-*` files are the same state scrolled to "Where to start".

## Start-item alternatives (`alternatives/`)

The crop is the "Where to start" list only, in the Midnight and Daylight
themes.

- `before`: the list as the base branch has it (title and link only).
- `A-under-title`: time and steps on a line under the title. This is what the
  change makes.
- `B-right-edge`: time and steps at the right edge of the row on wide screens,
  under the title on a phone. Drawn by injecting a style rule; no file holds it.

Neither alternative adds a picture, a control or a link. Which composition Home
takes is a design decision that has not been made.
