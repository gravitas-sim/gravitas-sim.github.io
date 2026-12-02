# The classroom journey, walked

The walk is `e2e/classroomJourney.spec.js`. It was run on `v4` at 1282fb2bf (the branch this file is on), Chromium, against the sources, on a Node 22.23.5 toolchain; the browser build installed in the environment is 1243 where the pinned Playwright asks for 1248, which was bridged by a path setting, so this is not the pinned toolchain's own run (the CI run of the PR is). Every row below is written by the spec as it passes; a stage that was not run is a NOT RUN row at the end, never a PASS.

## The fixtures

| Fixture | What | Scene class | Why it stands for the criterion |
|---|---|---|---|
| A | An assignment link on Kepler's Laws (`keplers-laws`), five steps (a read, the prediction "Where is the star?", the measure step "Find the empty focus", the step that settles the prediction, and the marked step "What sits at the other focus?") | setup scenario (`docs/catalog-ledger.md`) | a lesson with a live scene |
| B | The Observatory guide `exo-star`, "A TESS light curve" (`/observatory/?guide=exo-star`), nine steps | none: a guide has no scene and no assignment link | a guide on the Observatory |

## What was measured (the Checkpoint II criterion II-2)

Both fixtures were walked, in English and Spanish, by pointer, by keyboard, on the 412x915 and 375x812 phone profiles and with reduced motion: **PASS**, 25 of 25 tests green (20 walks, 1 offline, 2 for the 3.0 records, 2 for the instructor), 208 recorded rows, all PASS. Walk time on this machine: fixture A 9 to 12 s, fixture B 31 to 32 s (most of it the observation loading), the offline stages 5 s, the whole file 157 s on three workers. The one stage that fails is the reading taken offline (finding F2): it is recorded as a FAIL below and no test holds it, because the skip policy allows no expected-failure test; the register row names what closes it.

## Findings

| # | Finding | Evidence | Fixed here? | Where it goes |
|---|---|---|---|---|
| F1 | A student part-way through a guide has no "Continue" on Home or in the Library: a guide writes its place in `gravitas_guides` and no resume record. The Library card says "In progress" and My work offers Resume, so the way back exists; the first screen does not offer it. | `gravitas_resume` is empty after answering a step of `exo-star`; `#libContinueList` is absent; the card link and My work's Resume return to the same step (rows "return from the Library", "return from My work", fixture B) | No: it is a new write on the resume record, not a stop | Register row D-R4-373-01, a later repair prompt |
| F2 | Offline after the first load, Take reading does nothing on Kepler's Laws on the sources: four modules it loads (`js/engine/sources.js`, `js/sceneStatement.js`, `js/twoBodyModel.js`, `js/twoBodySettings.js`) answer 504 because the committed precache list does not hold them. Everything before the reading works offline. It is not known whether a production build has the same gap: the build was not walked offline here. | `e2e/classroomJourney.spec.js`, the offline walk (the take-reading step was run once and recorded; no test is kept) | No: the list is `sw-manifest.js`, which this work does not touch | Register row D-R4-373-02: run the offline walk against `dist/` and regenerate the list |
| F3 | On a phone, selecting an object opens the object inspector over the lesson panel, and it covers the Reset the scene control until it is closed. | rows "Reset the scene" on both phone sizes, in both languages (4 rows); closing the inspector uncovers it | No: not a stop, a student can close it, and the fix touches layout | Register row D-R4-373-03 |
| F4 | On a phone the "Objects in this activity" list starts folded, and the measure step says "select the Eccentric Orbiter from the object list". A student has to open the list first. | rows "take a first reading" on both phone sizes | No: by design (the code says so), noted | Register row D-R4-373-03 |
| F5 | A guide has no file to hand in and no assignment link: its report is one entry in the evidence notebook. A guide cannot be assigned or collected the way a lesson is. | rows "report", fixture B; `js/assignments` reads lessons only | No: not a bug | Register row D-R4-373-04 |

No fix was made in this PR: none of the findings stops a student opening a task, taking a measurement, recovering saved work or producing the hand-in on the build under test, within the bounds the brief set.

## Old fixtures and the instructor side

3.0's own writers (the `v3.0` tree) wrote an assignment link, a progress record, a submission token and a backup once into `tests/fixtures/classroom-journey/records-3.0.json`, which the walk reads, so it does not need the 3.0 commit in a shallow checkout; each opens in this build (rows "3.0 ..."). Four of the five steps the current assignment chooses exist in 3.0's lesson (3.0 had 23 steps of Kepler's Laws, this build has 26; `find-the-foci` is newer), so the 3.0 link chooses those four. 3.0's own PDF and web-page report were not regenerated: they need a browser run of 3.0's code (NOT RUN); the report a 3.0 student hands in is read through the token and the backup. The instructor builds the assignment, previews it as a student, reads the earlier-version answers of three reports unmarked and sees the summary count by version, in both languages.

## NOT RUN

| Stage | Why |
|---|---|
| Tab-only walk in WebKit | WebKit's Tab skips buttons unless the system asks it not to; the keyboard walk is Chromium, and is "Tab to the first control, then a key on each control", not Tab through every control |
| A screen reader | nobody ran one |
| A real phone | the phone rows are Chromium's phone profiles, not a device |
| An LMS import | nobody ran one |
| The maintainer's own run | not done |
| The offline walk against `dist/` | not built here; see F2 |
| 3.0's own PDF and web-page report regenerated | see above |
| The pinned Playwright browser build | 1243 was installed where 1248 is pinned |

## The before-V3 addendum, V3-11

The addendum is not in this repository; V3-11 is credited here only for what the table shows: the two fixtures walked end to end in both languages, by keyboard, on two phone sizes and with reduced motion, the 3.0 records opened, and the instructor side. It is not credited for a screen reader, a device, an LMS, WebKit or the maintainer's run.

## The walk, row by row

| Step | Language | Input mode | Result | Evidence |
|---|---|---|---|---|
| A: open the link on a fresh profile | en | pointer | PASS | title "Week 3", 1 of 5, html lang en |
| A: find the first action | en | pointer | PASS | Next is enabled on step 1 |
| A: predict (wrong on purpose) | en | pointer | PASS | option A kept, aria-checked true |
| A: take a first reading | en | pointer | PASS | closest approach 0.500 |
| A: Reset the scene ("Reset the scene") | en | pointer | PASS | toast "The scene is back at the start of this step. Your answers are not changed."; readings and typed answer unchanged: ["0.500","","999",""] |
| A: give a wrong answer and read the feedback | en | pointer | PASS | options lock; the step explains: "Nothing at all. The empty focus is a geometric feature of the ellipse,…" |
| A: return from the Library | en | pointer | PASS | step 5 of 5, scene objects ["Kepler Star","Circular Orbiter","Eccentric Orbiter"] |
| A: return from My work | en | pointer | PASS | step 5 of 5 |
| A: report: readings and prediction rows | en | pointer | PASS | angela-nunez-keplers-laws.html holds the readings table (0.500) and "What happened differs from your prediction." |
| A: produce the hand-in file | en | pointer | PASS | angela-nunez-keplers-laws.pdf, equal to handInName(name, lesson id) |
| B: open the link | en | pointer | PASS | guide exo-star, step 1 of 9 |
| B: find the first action | en | pointer | PASS | Next, then the step offers "Open" for the observation |
| B: take a first reading | en | pointer | PASS | the observation HD 209458 is open in the workspace |
| B: give a wrong answer and read the feedback | en | pointer | PASS | "That is not what the reductions say. Find the one that begin" |
| B: scene reset | en | pointer | PASS | the guide has no scene to rebuild and offers no reset control; its step button reopens the observation and the typed answer stays |
| B: return from the Library | en | pointer | PASS | the guide card opens the guide at step 3 of 9 |
| B: return from My work | en | pointer | PASS | Resume opens the guide at step 3 of 9 |
| B: report | en | pointer | PASS | the wrap step adds the guide's answers to the evidence notebook as one entry |
| A: open the link on a fresh profile | es | pointer | PASS | title "Week 3", 1 of 5, html lang es |
| A: find the first action | es | pointer | PASS | Next is enabled on step 1 |
| A: predict (wrong on purpose) | es | pointer | PASS | option A kept, aria-checked true |
| A: take a first reading | es | pointer | PASS | closest approach 0,500 |
| A: Reset the scene ("Restablecer la escena") | es | pointer | PASS | toast "La escena vuelve al inicio de este paso. Tus respuestas no cambian."; readings and typed answer unchanged: ["0,500","","999",""] |
| A: give a wrong answer and read the feedback | es | pointer | PASS | options lock; the step explains: "Nada en absoluto. El foco vacío es un rasgo geométrico de la elipse, n…" |
| A: return from the Library | es | pointer | PASS | step 5 of 5, scene objects ["Kepler Star","Circular Orbiter","Eccentric Orbiter"] |
| A: return from My work | es | pointer | PASS | step 5 of 5 |
| A: report: readings and prediction rows | es | pointer | PASS | angela-nunez-keplers-laws.html holds the readings table (0,500) and "Lo que ocurrió difiere de tu predicción." |
| A: produce the hand-in file | es | pointer | PASS | angela-nunez-keplers-laws.pdf, equal to handInName(name, lesson id) |
| B: open the link | es | pointer | PASS | guide exo-star, step 1 of 9 |
| B: find the first action | es | pointer | PASS | Next, then the step offers "Open" for the observation |
| B: take a first reading | es | pointer | PASS | the observation HD 209458 is open in the workspace |
| B: give a wrong answer and read the feedback | es | pointer | PASS | "Eso no es lo que dicen las reducciones. Busca la que empieza" |
| B: scene reset | es | pointer | PASS | the guide has no scene to rebuild and offers no reset control; its step button reopens the observation and the typed answer stays |
| B: return from the Library | es | pointer | PASS | the guide card opens the guide at step 3 of 9 |
| B: return from My work | es | pointer | PASS | Resume opens the guide at step 3 of 9 |
| B: report | es | pointer | PASS | the wrap step adds the guide's answers to the evidence notebook as one entry |
| A: open the link on a fresh profile | en | keyboard | PASS | title "Week 3", 1 of 5, html lang en |
| A: Tab from the top of the page reaches Next | en | keyboard | PASS | 10 presses |
| A: find the first action | en | keyboard | PASS | Next is enabled on step 1 |
| A: predict (wrong on purpose) | en | keyboard | PASS | option A kept, aria-checked true |
| A: take a first reading | en | keyboard | PASS | closest approach 0.500 |
| A: Reset the scene ("Reset the scene") | en | keyboard | PASS | toast "The scene is back at the start of this step. Your answers are not changed."; readings and typed answer unchanged: ["0.500","","999",""] |
| A: give a wrong answer and read the feedback | en | keyboard | PASS | options lock; the step explains: "Nothing at all. The empty focus is a geometric feature of the ellipse,…" |
| A: return from the Library | en | keyboard | PASS | step 5 of 5, scene objects ["Kepler Star","Circular Orbiter","Eccentric Orbiter"] |
| A: return from My work | en | keyboard | PASS | step 5 of 5 |
| A: report: readings and prediction rows | en | keyboard | PASS | angela-nunez-keplers-laws.html holds the readings table (0.500) and "What happened differs from your prediction." |
| A: produce the hand-in file | en | keyboard | PASS | angela-nunez-keplers-laws.pdf, equal to handInName(name, lesson id) |
| B: open the link | en | keyboard | PASS | guide exo-star, step 1 of 9 |
| B: Tab from the top of the page reaches Next | en | keyboard | PASS | 21 presses |
| B: find the first action | en | keyboard | PASS | Next, then the step offers "Open" for the observation |
| B: take a first reading | en | keyboard | PASS | the observation HD 209458 is open in the workspace |
| B: give a wrong answer and read the feedback | en | keyboard | PASS | "That is not what the reductions say. Find the one that begin" |
| B: scene reset | en | keyboard | PASS | the guide has no scene to rebuild and offers no reset control; its step button reopens the observation and the typed answer stays |
| B: return from the Library | en | keyboard | PASS | the guide card opens the guide at step 3 of 9 |
| B: return from My work | en | keyboard | PASS | Resume opens the guide at step 3 of 9 |
| B: report | en | keyboard | PASS | the wrap step adds the guide's answers to the evidence notebook as one entry |
| A: open the link on a fresh profile | es | keyboard | PASS | title "Week 3", 1 of 5, html lang es |
| A: Tab from the top of the page reaches Next | es | keyboard | PASS | 10 presses |
| A: find the first action | es | keyboard | PASS | Next is enabled on step 1 |
| A: predict (wrong on purpose) | es | keyboard | PASS | option A kept, aria-checked true |
| A: take a first reading | es | keyboard | PASS | closest approach 0,500 |
| A: Reset the scene ("Restablecer la escena") | es | keyboard | PASS | toast "La escena vuelve al inicio de este paso. Tus respuestas no cambian."; readings and typed answer unchanged: ["0,500","","999",""] |
| A: give a wrong answer and read the feedback | es | keyboard | PASS | options lock; the step explains: "Nada en absoluto. El foco vacío es un rasgo geométrico de la elipse, n…" |
| A: return from the Library | es | keyboard | PASS | step 5 of 5, scene objects ["Kepler Star","Circular Orbiter","Eccentric Orbiter"] |
| A: return from My work | es | keyboard | PASS | step 5 of 5 |
| A: report: readings and prediction rows | es | keyboard | PASS | angela-nunez-keplers-laws.html holds the readings table (0,500) and "Lo que ocurrió difiere de tu predicción." |
| A: produce the hand-in file | es | keyboard | PASS | angela-nunez-keplers-laws.pdf, equal to handInName(name, lesson id) |
| B: open the link | es | keyboard | PASS | guide exo-star, step 1 of 9 |
| B: Tab from the top of the page reaches Next | es | keyboard | PASS | 21 presses |
| B: find the first action | es | keyboard | PASS | Next, then the step offers "Open" for the observation |
| B: take a first reading | es | keyboard | PASS | the observation HD 209458 is open in the workspace |
| B: give a wrong answer and read the feedback | es | keyboard | PASS | "Eso no es lo que dicen las reducciones. Busca la que empieza" |
| B: scene reset | es | keyboard | PASS | the guide has no scene to rebuild and offers no reset control; its step button reopens the observation and the typed answer stays |
| B: return from the Library | es | keyboard | PASS | the guide card opens the guide at step 3 of 9 |
| B: return from My work | es | keyboard | PASS | Resume opens the guide at step 3 of 9 |
| B: report | es | keyboard | PASS | the wrap step adds the guide's answers to the evidence notebook as one entry |
| A: open the link on a fresh profile | en | phone 412x915 | PASS | title "Week 3", 1 of 5, html lang en |
| A: find the first action | en | phone 412x915 | PASS | Next is enabled on step 1 |
| A: predict (wrong on purpose) | en | phone 412x915 | PASS | option A kept, aria-checked true |
| A: take a first reading | en | phone 412x915 | PASS | closest approach 0.500; the objects list was folded on this screen and was opened first |
| A: Reset the scene ("Reset the scene") | en | phone 412x915 | PASS | toast "The scene is back at the start of this step. Your answers are not changed."; readings and typed answer unchanged: ["0.500","","999",""]; the ob |
| A: give a wrong answer and read the feedback | en | phone 412x915 | PASS | options lock; the step explains: "Nothing at all. The empty focus is a geometric feature of the ellipse,…" |
| A: return from the Library | en | phone 412x915 | PASS | step 5 of 5, scene objects ["Kepler Star","Circular Orbiter","Eccentric Orbiter"] |
| A: return from My work | en | phone 412x915 | PASS | step 5 of 5 |
| A: report: readings and prediction rows | en | phone 412x915 | PASS | angela-nunez-keplers-laws.html holds the readings table (0.500) and "What happened differs from your prediction." |
| A: produce the hand-in file | en | phone 412x915 | PASS | angela-nunez-keplers-laws.pdf, equal to handInName(name, lesson id) |
| A: no sideways scrolling on this screen | en | phone 412x915 | PASS | phone 412x915: page width equals the screen |
| B: open the link | en | phone 412x915 | PASS | guide exo-star, step 1 of 9 |
| B: find the first action | en | phone 412x915 | PASS | Next, then the step offers "Open" for the observation |
| B: take a first reading | en | phone 412x915 | PASS | the observation HD 209458 is open in the workspace |
| B: give a wrong answer and read the feedback | en | phone 412x915 | PASS | "That is not what the reductions say. Find the one that begin" |
| B: scene reset | en | phone 412x915 | PASS | the guide has no scene to rebuild and offers no reset control; its step button reopens the observation and the typed answer stays |
| B: return from the Library | en | phone 412x915 | PASS | the guide card opens the guide at step 3 of 9 |
| B: return from My work | en | phone 412x915 | PASS | Resume opens the guide at step 3 of 9 |
| B: report | en | phone 412x915 | PASS | the wrap step adds the guide's answers to the evidence notebook as one entry |
| B: no sideways scrolling on this screen | en | phone 412x915 | PASS | phone 412x915: page width equals the screen |
| A: open the link on a fresh profile | es | phone 412x915 | PASS | title "Week 3", 1 of 5, html lang es |
| A: find the first action | es | phone 412x915 | PASS | Next is enabled on step 1 |
| A: predict (wrong on purpose) | es | phone 412x915 | PASS | option A kept, aria-checked true |
| A: take a first reading | es | phone 412x915 | PASS | closest approach 0,500; the objects list was folded on this screen and was opened first |
| A: Reset the scene ("Restablecer la escena") | es | phone 412x915 | PASS | toast "La escena vuelve al inicio de este paso. Tus respuestas no cambian."; readings and typed answer unchanged: ["0,500","","999",""]; the object in |
| A: give a wrong answer and read the feedback | es | phone 412x915 | PASS | options lock; the step explains: "Nada en absoluto. El foco vacío es un rasgo geométrico de la elipse, n…" |
| A: return from the Library | es | phone 412x915 | PASS | step 5 of 5, scene objects ["Kepler Star","Circular Orbiter","Eccentric Orbiter"] |
| A: return from My work | es | phone 412x915 | PASS | step 5 of 5 |
| A: report: readings and prediction rows | es | phone 412x915 | PASS | angela-nunez-keplers-laws.html holds the readings table (0,500) and "Lo que ocurrió difiere de tu predicción." |
| A: produce the hand-in file | es | phone 412x915 | PASS | angela-nunez-keplers-laws.pdf, equal to handInName(name, lesson id) |
| A: no sideways scrolling on this screen | es | phone 412x915 | PASS | phone 412x915: page width equals the screen |
| B: open the link | es | phone 412x915 | PASS | guide exo-star, step 1 of 9 |
| B: find the first action | es | phone 412x915 | PASS | Next, then the step offers "Open" for the observation |
| B: take a first reading | es | phone 412x915 | PASS | the observation HD 209458 is open in the workspace |
| B: give a wrong answer and read the feedback | es | phone 412x915 | PASS | "Eso no es lo que dicen las reducciones. Busca la que empieza" |
| B: scene reset | es | phone 412x915 | PASS | the guide has no scene to rebuild and offers no reset control; its step button reopens the observation and the typed answer stays |
| B: return from the Library | es | phone 412x915 | PASS | the guide card opens the guide at step 3 of 9 |
| B: return from My work | es | phone 412x915 | PASS | Resume opens the guide at step 3 of 9 |
| B: report | es | phone 412x915 | PASS | the wrap step adds the guide's answers to the evidence notebook as one entry |
| B: no sideways scrolling on this screen | es | phone 412x915 | PASS | phone 412x915: page width equals the screen |
| A: open the link on a fresh profile | en | phone 375x812 | PASS | title "Week 3", 1 of 5, html lang en |
| A: find the first action | en | phone 375x812 | PASS | Next is enabled on step 1 |
| A: predict (wrong on purpose) | en | phone 375x812 | PASS | option A kept, aria-checked true |
| A: take a first reading | en | phone 375x812 | PASS | closest approach 0.500; the objects list was folded on this screen and was opened first |
| A: Reset the scene ("Reset the scene") | en | phone 375x812 | PASS | toast "The scene is back at the start of this step. Your answers are not changed."; readings and typed answer unchanged: ["0.500","","999",""]; the ob |
| A: give a wrong answer and read the feedback | en | phone 375x812 | PASS | options lock; the step explains: "Nothing at all. The empty focus is a geometric feature of the ellipse,…" |
| A: return from the Library | en | phone 375x812 | PASS | step 5 of 5, scene objects ["Kepler Star","Circular Orbiter","Eccentric Orbiter"] |
| A: return from My work | en | phone 375x812 | PASS | step 5 of 5 |
| A: report: readings and prediction rows | en | phone 375x812 | PASS | angela-nunez-keplers-laws.html holds the readings table (0.500) and "What happened differs from your prediction." |
| A: produce the hand-in file | en | phone 375x812 | PASS | angela-nunez-keplers-laws.pdf, equal to handInName(name, lesson id) |
| A: no sideways scrolling on this screen | en | phone 375x812 | PASS | phone 375x812: page width equals the screen |
| B: open the link | en | phone 375x812 | PASS | guide exo-star, step 1 of 9 |
| B: find the first action | en | phone 375x812 | PASS | Next, then the step offers "Open" for the observation |
| B: take a first reading | en | phone 375x812 | PASS | the observation HD 209458 is open in the workspace |
| B: give a wrong answer and read the feedback | en | phone 375x812 | PASS | "That is not what the reductions say. Find the one that begin" |
| B: scene reset | en | phone 375x812 | PASS | the guide has no scene to rebuild and offers no reset control; its step button reopens the observation and the typed answer stays |
| B: return from the Library | en | phone 375x812 | PASS | the guide card opens the guide at step 3 of 9 |
| B: return from My work | en | phone 375x812 | PASS | Resume opens the guide at step 3 of 9 |
| B: report | en | phone 375x812 | PASS | the wrap step adds the guide's answers to the evidence notebook as one entry |
| B: no sideways scrolling on this screen | en | phone 375x812 | PASS | phone 375x812: page width equals the screen |
| A: open the link on a fresh profile | es | phone 375x812 | PASS | title "Week 3", 1 of 5, html lang es |
| A: find the first action | es | phone 375x812 | PASS | Next is enabled on step 1 |
| A: predict (wrong on purpose) | es | phone 375x812 | PASS | option A kept, aria-checked true |
| A: take a first reading | es | phone 375x812 | PASS | closest approach 0,500; the objects list was folded on this screen and was opened first |
| A: Reset the scene ("Restablecer la escena") | es | phone 375x812 | PASS | toast "La escena vuelve al inicio de este paso. Tus respuestas no cambian."; readings and typed answer unchanged: ["0,500","","999",""]; the object in |
| A: give a wrong answer and read the feedback | es | phone 375x812 | PASS | options lock; the step explains: "Nada en absoluto. El foco vacío es un rasgo geométrico de la elipse, n…" |
| A: return from the Library | es | phone 375x812 | PASS | step 5 of 5, scene objects ["Kepler Star","Circular Orbiter","Eccentric Orbiter"] |
| A: return from My work | es | phone 375x812 | PASS | step 5 of 5 |
| A: report: readings and prediction rows | es | phone 375x812 | PASS | angela-nunez-keplers-laws.html holds the readings table (0,500) and "Lo que ocurrió difiere de tu predicción." |
| A: produce the hand-in file | es | phone 375x812 | PASS | angela-nunez-keplers-laws.pdf, equal to handInName(name, lesson id) |
| A: no sideways scrolling on this screen | es | phone 375x812 | PASS | phone 375x812: page width equals the screen |
| B: open the link | es | phone 375x812 | PASS | guide exo-star, step 1 of 9 |
| B: find the first action | es | phone 375x812 | PASS | Next, then the step offers "Open" for the observation |
| B: take a first reading | es | phone 375x812 | PASS | the observation HD 209458 is open in the workspace |
| B: give a wrong answer and read the feedback | es | phone 375x812 | PASS | "Eso no es lo que dicen las reducciones. Busca la que empieza" |
| B: scene reset | es | phone 375x812 | PASS | the guide has no scene to rebuild and offers no reset control; its step button reopens the observation and the typed answer stays |
| B: return from the Library | es | phone 375x812 | PASS | the guide card opens the guide at step 3 of 9 |
| B: return from My work | es | phone 375x812 | PASS | Resume opens the guide at step 3 of 9 |
| B: report | es | phone 375x812 | PASS | the wrap step adds the guide's answers to the evidence notebook as one entry |
| B: no sideways scrolling on this screen | es | phone 375x812 | PASS | phone 375x812: page width equals the screen |
| A: open the link on a fresh profile | en | reduced motion | PASS | title "Week 3", 1 of 5, html lang en |
| A: find the first action | en | reduced motion | PASS | Next is enabled on step 1 |
| A: predict (wrong on purpose) | en | reduced motion | PASS | option A kept, aria-checked true |
| A: take a first reading | en | reduced motion | PASS | closest approach 0.500 |
| A: Reset the scene ("Reset the scene") | en | reduced motion | PASS | toast "The scene is back at the start of this step. Your answers are not changed."; readings and typed answer unchanged: ["0.500","","999",""] |
| A: give a wrong answer and read the feedback | en | reduced motion | PASS | options lock; the step explains: "Nothing at all. The empty focus is a geometric feature of the ellipse,…" |
| A: return from the Library | en | reduced motion | PASS | step 5 of 5, scene objects ["Kepler Star","Circular Orbiter","Eccentric Orbiter"] |
| A: return from My work | en | reduced motion | PASS | step 5 of 5 |
| A: report: readings and prediction rows | en | reduced motion | PASS | angela-nunez-keplers-laws.html holds the readings table (0.500) and "What happened differs from your prediction." |
| A: produce the hand-in file | en | reduced motion | PASS | angela-nunez-keplers-laws.pdf, equal to handInName(name, lesson id) |
| B: open the link | en | reduced motion | PASS | guide exo-star, step 1 of 9 |
| B: find the first action | en | reduced motion | PASS | Next, then the step offers "Open" for the observation |
| B: take a first reading | en | reduced motion | PASS | the observation HD 209458 is open in the workspace |
| B: give a wrong answer and read the feedback | en | reduced motion | PASS | "That is not what the reductions say. Find the one that begin" |
| B: scene reset | en | reduced motion | PASS | the guide has no scene to rebuild and offers no reset control; its step button reopens the observation and the typed answer stays |
| B: return from the Library | en | reduced motion | PASS | the guide card opens the guide at step 3 of 9 |
| B: return from My work | en | reduced motion | PASS | Resume opens the guide at step 3 of 9 |
| B: report | en | reduced motion | PASS | the wrap step adds the guide's answers to the evidence notebook as one entry |
| A: open the link on a fresh profile | es | reduced motion | PASS | title "Week 3", 1 of 5, html lang es |
| A: find the first action | es | reduced motion | PASS | Next is enabled on step 1 |
| A: predict (wrong on purpose) | es | reduced motion | PASS | option A kept, aria-checked true |
| A: take a first reading | es | reduced motion | PASS | closest approach 0,500 |
| A: Reset the scene ("Restablecer la escena") | es | reduced motion | PASS | toast "La escena vuelve al inicio de este paso. Tus respuestas no cambian."; readings and typed answer unchanged: ["0,500","","999",""] |
| A: give a wrong answer and read the feedback | es | reduced motion | PASS | options lock; the step explains: "Nada en absoluto. El foco vacío es un rasgo geométrico de la elipse, n…" |
| A: return from the Library | es | reduced motion | PASS | step 5 of 5, scene objects ["Kepler Star","Circular Orbiter","Eccentric Orbiter"] |
| A: return from My work | es | reduced motion | PASS | step 5 of 5 |
| A: report: readings and prediction rows | es | reduced motion | PASS | angela-nunez-keplers-laws.html holds the readings table (0,500) and "Lo que ocurrió difiere de tu predicción." |
| A: produce the hand-in file | es | reduced motion | PASS | angela-nunez-keplers-laws.pdf, equal to handInName(name, lesson id) |
| B: open the link | es | reduced motion | PASS | guide exo-star, step 1 of 9 |
| B: find the first action | es | reduced motion | PASS | Next, then the step offers "Open" for the observation |
| B: take a first reading | es | reduced motion | PASS | the observation HD 209458 is open in the workspace |
| B: give a wrong answer and read the feedback | es | reduced motion | PASS | "Eso no es lo que dicen las reducciones. Busca la que empieza" |
| B: scene reset | es | reduced motion | PASS | the guide has no scene to rebuild and offers no reset control; its step button reopens the observation and the typed answer stays |
| B: return from the Library | es | reduced motion | PASS | the guide card opens the guide at step 3 of 9 |
| B: return from My work | es | reduced motion | PASS | Resume opens the guide at step 3 of 9 |
| B: report | es | reduced motion | PASS | the wrap step adds the guide's answers to the evidence notebook as one entry |
| A: open the link with the network gone | en | offline | PASS | title "Week 3", 1 of 5 |
| A: first action, prediction and the measure step offline | en | offline | PASS | step 3 of 5 shown with its objects list |
| 3.0: 3.0 assignment link opens | en | pointer | PASS | "Week 3", 4 steps, nothing refused |
| 3.0: 3.0 progress record resumes | en | pointer | PASS | step "Where is the star?" with the saved answer checked |
| 3.0: 3.0 submission token and backup read | en | pointer | PASS | both read on the review page under the student's name |
| 3.0: 3.0 assignment link opens | es | pointer | PASS | "Week 3", 4 steps, nothing refused |
| 3.0: 3.0 progress record resumes | es | pointer | PASS | step "Where is the star?" with the saved answer checked |
| 3.0: 3.0 submission token and backup read | es | pointer | PASS | both read on the review page under the student's name |
| I: instructor builds the assignment | en | pointer | PASS | five steps ticked, link built, preview link offered |
| I: preview as a student | en | pointer | PASS | opens "Week 3" with 5 steps |
| I: read an earlier-version answer | en | pointer | PASS | listed under the report as given, with no verdict |
| I: the summary counts by version | en | pointer | PASS | "2 answered the earlier version, 1 the current one" in this language |
| I: instructor builds the assignment | es | pointer | PASS | five steps ticked, link built, preview link offered |
| I: preview as a student | es | pointer | PASS | opens "Week 3" with 5 steps |
| I: read an earlier-version answer | es | pointer | PASS | listed under the report as given, with no verdict |
| I: the summary counts by version | es | pointer | PASS | "2 answered the earlier version, 1 the current one" in this language |
| A: Take reading with the network gone | en | offline | FAIL | four modules answer 504 offline on the sources (F2); no test kept (the skip policy allows none) |
