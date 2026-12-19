# Phone-width walk: Home, an entry card, the lesson panel, an instrument's help

A browser walk of four screens at 375 by 812 after the phone-width layout
changes (#1062, #1063), in English and Spanish. Taken on the v4 tip
`26c28af6`, 2026-12-19, with headless Chromium 158 through Playwright 1.64.0,
Node 22.23.5: an emulated touch phone (`hasTouch`, `isMobile`), device scale
factor 1, service workers blocked, `tools/static-server.mjs` on a fresh port,
every tap a touch tap (`locator.tap()`). Pictures are JPEG at quality 55, as in
`docs/captures/497`. This is an emulation, not a device run.

The script was a scratch script and is not committed (the walk of touch and
small screens recorded in `DECISION_REGISTER.md`, `D-R4-432P-01`, was kept the
same way). The tap and the measurements it made are listed below, so the walk
can be repeated by hand.

## Storage and route for each screen

`gravitas_welcome_seen_v1` and `gravitas_orientation_seen_v1` are `1` and the
locale key is `gravitas_locale` in every screen, so Home opens as it does for a
returning visitor.

| File prefix | Reached by | What is on screen |
| --- | --- | --- |
| `home` | `/#home` | Home, unscrolled |
| `entry-card` | `/#home`, scrolled so the "Where to start" card of Kepler's Laws is centred | the entry cards: Kepler's Laws, the TESS light curve, the sandbox, a course |
| `lesson-start` | tap on the Kepler's Laws entry card | the lesson panel at step 1 of 26 |
| `lesson-mid` | the same, then Next twelve times | the lesson panel at step 13 of 26, with the Pause at Event instrument docked above it |
| `instrument` | `/#investigation=tides`, Next twice (the first step that docks an instrument) | Tides, step 3 of 36, with its instrument |
| `instrument-help` | the same, then a tap on "What am I looking at?" | the instrument's help panel open |
| `keyboard-area-*` | the `lesson-mid` (Spanish) and `instrument` (English) screens with the window cut to 375 by 500 | see "Keyboard area" |

## What was checked on each screen, and the result

Every check ran on all twelve screen and language pairs.

| Check | Result |
| --- | --- |
| No horizontal scroll | Pass on all twelve: the page is 375 px wide (`scrollWidth` 375). One control is cut at the right edge inside its panel (finding 1). |
| The menu button and the canvas do not overlap controls | Pass. The menu button (`#mobileMenuToggle`, 44 by 44 at 323, 56, with the word "Controls" / "Controles" under it) and Home's "Menu" button overlap no other control, and at the centre of every control on screen the control itself is on top (no control is covered by the canvas, the sheet or the timeline bar). |
| Every control at least 24 by 24 CSS px | `measureTargets` of `e2e/touchTargets.js` finds no failing target on any screen (18 to 27 targets each). Strictly, three links on Home are under 24 px high and a few links in sentences are 16 to 17 px high (finding 5). |
| The focus order reaches the controls | Pass. Tab from the top of the page reaches every on-screen control, in reading order from top to bottom, in 19 presses (Home, entry card), 20 (lesson start), 28 (lesson mid), 25 (instrument) and 29 (instrument help), in both languages, and wraps to the skip link. |
| Nothing clipped or covered by the keyboard area | None of the four screens has a text field, so no on-screen keyboard is raised on them. With the window cut to 375 by 500 as a stand-in, the lesson sheet does not adapt (finding 4). A real keyboard was not used. |

No page error and no console error (other than the WebGL, favicon and audio-start messages the e2e fixtures also ignore) was raised in any of the runs.

## Findings (not fixed)

1. **Spanish, lesson panel, step 13 of Kepler's Laws: the three selects of Pause at Event run off the right edge.** Each is 286 px wide from x = 103, so its right edge is at 389 in a 375 px window, and the panel cuts it: the drop-down arrow is not drawn and the box looks cut off. In English the selects fit (arrows drawn). Picture: `lesson-mid-375x812-es.jpg` against `lesson-mid-375x812-en.jpg`. Element: `select#pauseEventKind`, `#pauseEventBody`, `#pauseEventPrimary`. Owner: `css/components.css`, `.pause-event-field select` (`flex: 1 1 auto`, no width), at about line 8039.
2. **Spanish, the same panel: its title is English.** The title reads "Pause at Event" while the status next to it reads "Sin activar". The title is fixed text in `js/fragments/pause-event.html:11` (`#pauseEventTitle`, no translation key); `js/i18n/es.js` has `rail.togglePauseAtEvent` as "Pausar en evento". Picture: `lesson-mid-375x812-es.jpg`.
3. **With an instrument docked the lesson text is almost out of sight.** The sheet is 222 px high (502 to 724) and the instrument box 167 px (327 to 494). At step 13 of Kepler's Laws the lesson text has 43 px between the sheet header and Back / Next in English and 23 px in Spanish (the header wraps to a second line), so the step's text is read by scrolling the sheet inside that strip; the instrument's three fields, Arm and Disarm are reached by scrolling inside its 167 px box. In Tides, step 3, the same strip is 71 px. Nothing is covered (the controls are reached by scrolling and by Tab); it is a reading and size problem. Pictures: `lesson-mid-375x812-en.jpg`, `lesson-mid-375x812-es.jpg`, `instrument-375x812-en.jpg`. Owner: the sheet and instrument dock, `css/chrome.css` and `js/lessonFrame.js` (the inset of a docked instrument was recorded against `js/lessonFrame.js` in D-R4-432P-01); not confirmed here.
4. **The sheet does not adapt to a window 500 px high.** With the window cut to 375 by 500, the lesson sheet's Back and Next are outside the window (top at 1336 px at Kepler step 13 in English and 1416 in Spanish; 1307 at Tides step 3) and the sheet's header is behind the timeline bar, whose top is at 428 px. The step-size chip also sits over the lesson text. Pictures: `keyboard-area-lesson-mid-375x500-es.jpg`, `keyboard-area-instrument-375x500-en.jpg`. The four screens have no text field, so this arises only if a keyboard opens on another step (free-text answers, numeric fields), which was not walked, or in a short landscape window.
5. **Below 24 px high, within the repo's own rule.** On Home the links "3-D lab" (48 by 19), "Mission lab" (72 by 19) and "Scenario Studio" (102 by 19), and in Spanish "Laboratorio 3-D" (102 by 19), "Laboratorio de misiones" (156 by 19) and "Estudio de escenarios" (142 by 19), are 19 px high and pass `e2e/touchTargets.js` by the spacing exception of WCAG 2.5.8, not by size. The links "See everything in My work" (141 by 16), "the model page", "the validation table" and "the kernel document" (16 to 17 px high) are inside sentences and are exempt. This is not a failure of the gate; it is stated because the walk asked for 24 by 24 on every control.
6. **Cosmetic, English and Spanish: the minimised readout sits flush against the left edge.** `#overlay.minimized` is at x = 0, 97 px wide, so its left border and the first dot are on the window edge. Its two buttons (8 to 96) are inside the window and are 44 px. Pictures: any `lesson-*` screen.
7. **Cosmetic, English and Spanish: the step-size chip (`#timelineStepSize`, "1 step = 18.4 h") sits on the lower edge of the lesson sheet** (chip 712 to 728, sheet bottom 724), clear of Back and Next by 0 to 3 px. The earlier look in `docs/catalog-reconciliation.md`, section 13.5, found the same item.

## NOT RUN

A real phone or tablet, a screen reader, a real on-screen keyboard, and a
fluent Spanish read of what the screens say (the text was only checked for
being present and for fitting). Safari and Firefox. Other lessons, other
instruments and the first-visit introduction were not walked; the three
screens of the introduction were looked at once in the second reconciliation
read and are not recorded here.
