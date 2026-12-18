# Catalog rows to re-read

The work plan for the next catalog builders. `npm run ledger:check` stays green when a closed row's source hash is recorded again with no change to the row's text, so it cannot say which rows were reviewed after their sources last changed. This file says it, row by row.

## Method

- Measured on `v4` at `464601ab8` (before this change). For each of the 245 first-parent landings since `v3.0`, the files it changed were listed; a row's review landing is the last landing at which its written text (every field of the row except its hash) changed as of `a75d66059`, the tip the reconciliation record in `docs/catalog-reconciliation.md` (section 4) measured; a row is stale when a later landing changed one of its own source or Spanish shadow files. Shared instrument modules are not attributed to a row, so the instrument lines below are a place to look, not a finding.
- Run on `a75d66059` the method gives the 125 rows of the record. On `464601ab8` it gives 130: the 125, and 5 rows whose sources changed again in #1049 or #1050. Two later landings (#1049, #1050) also edited the text of 37 of these rows (the `row text edited since` notes name the landing and the fields); an edit to one field is not a re-read of the row, so those rows stay in the lists.
- Counting a row's derived fields (source list, depths, step counts) as no part of its text, which is what `--record` now does, 103 rows are stale at `464601ab8`, and the difference to 130 is rows whose only text change was such a field.
- A landing counts for a row when it changed a file the row owns. Guide sets (`exo-*`, `l3-*`, `pop-*`) and bench labs share one file across rows, and so do sequences of lessons; a shared-file change may not concern the row (the notes say so when every English change was to a shared file).

## How a row leaves the list

- Stamp: read the Spanish diff of the landings named, and the English steps they correspond to, and stamp the row: `node tools/catalog-ledger.mjs --reread <row id> --note '<what was read>'`. The note is written into the row. A stamp does not change the rest of the row, so it is for rows whose English text, data and instruments did not change.
- Real re-read: read the lesson at the tip against every cell of its row (the five questions, the leak levels L1 to L5, the step revisions, open items, walk and reason) with the diff of each landing named. Change the text that is false or missing and record the hash: `node tools/catalog-ledger.mjs --record <row id>` (it refuses a closed row whose text did not change). Where nothing in the row is false after the read, stamp it and say so in the note.
- A bare `--record` is refused, and `tests/catalogLedgerReread.test.js` fails a branch that changes a hash and nothing else.

## Counts

- Stale rows: 130 (122 investigations, 4 bench labs, 4 courses).
- Stamp: 77 rows whose later changes were only to the Spanish shadows.
- Real re-read: 53 rows (5 with walk VERIFIED over changed sources, 22 more changed by the second review's fixes, 26 others).
- Rows whose reason or walk text this change wrote from a read of the lesson's diff (not a re-read of the whole row): 39; they are marked in the lists and still owe the full re-read where they are in the real list.
- Not stale: 43 rows (6 activity, 2 course, 11 sequence and 24 investigation rows).

## Real re-read: English text, data or instruments changed

### First: walk VERIFIED over changed sources (5)

- `a-lens-passing-by`: #1032 (English: depth/a-lens-passing-by.js; Spanish); #1041 (English: depth/a-lens-passing-by.js). Notes: walk VERIFIED over changed sources; changed by the second review (#1032 or #1041); reason or walk text written in this change (not a full re-read). Instrument modules changed since: lensingWidgets.js x3
- `bending-light`: #944 (English: bending-light.js, depth/bending-light.js; Spanish); #1041 (English: depth/bending-light.js). Notes: walk VERIFIED over changed sources; changed by the second review (#1032 or #1041); named in record section 5.2; reason or walk text written in this change (not a full re-read). Instrument modules changed since: lensingWidgets.js x3
- `einstein-rings-and-arcs`: #944 (English: einstein-rings-and-arcs.js; Spanish); #1032 (English: einstein-rings-and-arcs.js); #1041 (English: einstein-rings-and-arcs.js; Spanish). Notes: walk VERIFIED over changed sources; changed by the second review (#1032 or #1041); named in record section 5.2; reason or walk text written in this change (not a full re-read). Instrument modules changed since: lensingWidgets.js x3
- `ios-fire`: #1007 (Spanish); #1050 (English: satellite-sequence.js; Spanish). Notes: walk VERIFIED over changed sources; only shared files changed: first check the change concerns this lesson; row text edited since: #1050 (reason); reason or walk text written in this change (not a full re-read). Instrument modules changed since: tidesWidgets.js x1
- `tides-that-move-the-moon`: #1007 (Spanish); #1050 (English: satellite-sequence.js; Spanish). Notes: walk VERIFIED over changed sources; only shared files changed: first check the change concerns this lesson; row text edited since: #1050 (reason); reason or walk text written in this change (not a full re-read). Instrument modules changed since: tidesWidgets.js x1

### Next: changed by the second review's fixes (22)

- `upper-level-modules` (course): #1032 (English: data/courses/upper-level-modules.js); #1049 (English: data/courses/upper-level-modules.js). Notes: changed by the second review (#1032 or #1041); row text edited since: #1049 (reason)
- `a-binary-stars-orbit`: #1007 (Spanish); #1041 (English: measurement-claims.js); #1049 (English: depth/measurement-claims.js, depth/measurement-sequence.js, measurement-claims.js); #1050 (English: measurement-claims.js, measurement-images.js). Notes: changed by the second review (#1032 or #1041); only shared files changed: first check the change concerns this lesson; row text edited since: #1050 (reason); reason or walk text written in this change (not a full re-read). Instrument modules changed since: imagingWidgets.js x2
- `a-variable-star-from-frames`: #1041 (English: depth/a-variable-star-from-frames.js; Spanish); #1050 (English: a-variable-star-from-frames.js; Spanish). Notes: changed by the second review (#1032 or #1041); named in record section 5.2; row text edited since: #1050 (leak, step_revisions); reason or walk text written in this change (not a full re-read). Instrument modules changed since: detectorWidgets.js x2
- `craters-by-size`: #1007 (Spanish); #1041 (English: measurement-claims.js; Spanish); #1049 (English: depth/measurement-claims.js, depth/measurement-sequence.js, measurement-claims.js; Spanish); #1050 (English: measurement-claims.js, measurement-images.js). Notes: changed by the second review (#1032 or #1041); only shared files changed: first check the change concerns this lesson; row text edited since: #1050 (reason); reason or walk text written in this change (not a full re-read). Instrument modules changed since: craterWidgets.js x1
- `how-far-is-that-star`: #1007 (Spanish); #1041 (English: measurement-claims.js); #1049 (English: depth/measurement-claims.js, depth/measurement-sequence.js, measurement-claims.js); #1050 (English: measurement-claims.js, measurement-images.js). Notes: changed by the second review (#1032 or #1041); named in record section 5.2; only shared files changed: first check the change concerns this lesson; row text edited since: #1050 (leak, step_revisions); reason or walk text written in this change (not a full re-read). Instrument modules changed since: imagingWidgets.js x2
- `inside-a-star`: #945 (Spanish); #1032 (English: inside-a-star.js; Spanish); #1050 (English: inside-a-star.js). Notes: changed by the second review (#1032 or #1041); row text edited since: #1050 (leak, step_revisions); reason or walk text written in this change (not a full re-read). Instrument modules changed since: interiorsWidgets.js x2
- `lines-and-motion`: #1041 (English: depth/lines-and-motion.js; Spanish). Notes: changed by the second review (#1032 or #1041); named in record section 5.2. Instrument modules changed since: lightWidgets.js x2
- `signal-noise-and-exposure`: #1041 (English: depth/signal-noise-and-exposure.js). Notes: changed by the second review (#1032 or #1041); row text edited since: #1050 (reason); reason or walk text written in this change (not a full re-read). Instrument modules changed since: detectorWidgets.js x2
- `standard-candles`: #945 (Spanish); #1041 (English: standard-candles.js). Notes: changed by the second review (#1032 or #1041); reason or walk text written in this change (not a full re-read). Instrument modules changed since: cosmologyWidgets.js x3
- `the-completeness-curve`: #1041 (English: the-completeness-curve.js; Spanish). Notes: changed by the second review (#1032 or #1041); named in record section 5.2; row text edited since: #1050 (reason); its reason carries the hash-only sentence. Instrument modules changed since: surveyWidgets.js x4
- `the-expanding-universe`: #945 (Spanish); #1032 (English: depth/the-expanding-universe.js, the-expanding-universe.js; Spanish). Notes: changed by the second review (#1032 or #1041); reason or walk text written in this change (not a full re-read). Instrument modules changed since: cosmologyWidgets.js x3
- `the-rotating-disk`: #944 (English: depth/the-rotating-disk.js); #945 (Spanish); #1041 (English: the-rotating-disk.js); #1050 (English: depth/the-rotating-disk.js). Notes: changed by the second review (#1032 or #1041); named in record section 5.2; row text edited since: #1050 (leak, step_revisions). Instrument modules changed since: galacticWidgets.js x2
- `the-suns-motion`: #945 (Spanish); #1032 (English: the-suns-motion.js). Notes: changed by the second review (#1032 or #1041). Instrument modules changed since: galacticWidgets.js x2
- `what-a-crater-diameter-is-worth`: #1007 (Spanish); #1041 (English: measurement-claims.js; Spanish); #1049 (English: depth/measurement-claims.js, depth/measurement-sequence.js, measurement-claims.js; Spanish); #1050 (English: measurement-claims.js, measurement-images.js). Notes: changed by the second review (#1032 or #1041); only shared files changed: first check the change concerns this lesson; row text edited since: #1050 (reason); reason or walk text written in this change (not a full re-read). Instrument modules changed since: craterWidgets.js x1
- `what-a-spectrum-is-made-of`: #1041 (English: depth/what-a-spectrum-is-made-of.js; Spanish). Notes: changed by the second review (#1032 or #1041). Instrument modules changed since: lightWidgets.js x2
- `what-does-plus-minus-claim`: #945 (Spanish); #1007 (Spanish); #1041 (English: measurement-claims.js; Spanish); #1049 (English: depth/measurement-claims.js, depth/measurement-sequence.js, measurement-claims.js; Spanish); #1050 (English: measurement-claims.js, measurement-images.js). Notes: changed by the second review (#1032 or #1041); named in record section 5.2; only shared files changed: first check the change concerns this lesson; row text edited since: #1050 (reason); reason or walk text written in this change (not a full re-read). Instrument modules changed since: claimWidgets.js x3
- `what-is-a-measurement`: #945 (Spanish); #1007 (Spanish); #1041 (English: measurement-claims.js; Spanish); #1049 (English: depth/measurement-claims.js, depth/measurement-sequence.js, measurement-claims.js; Spanish); #1050 (English: measurement-claims.js, measurement-images.js). Notes: changed by the second review (#1032 or #1041); named in record section 5.2; only shared files changed: first check the change concerns this lesson; row text edited since: #1049 (step_revisions); #1050 (reason); reason or walk text written in this change (not a full re-read). Instrument modules changed since: claimWidgets.js x3
- `what-is-in-this-field`: #1007 (Spanish); #1041 (English: measurement-claims.js); #1049 (English: depth/measurement-claims.js, depth/measurement-sequence.js, measurement-claims.js); #1050 (English: measurement-claims.js, measurement-images.js). Notes: changed by the second review (#1032 or #1041); only shared files changed: first check the change concerns this lesson; row text edited since: #1050 (leak, step_revisions); reason or walk text written in this change (not a full re-read). Instrument modules changed since: imagingWidgets.js x2
- `when-the-method-must-refuse`: #945 (Spanish); #1007 (Spanish); #1041 (English: measurement-claims.js; Spanish); #1049 (English: depth/measurement-claims.js, depth/measurement-sequence.js, measurement-claims.js; Spanish); #1050 (English: measurement-claims.js, measurement-images.js). Notes: changed by the second review (#1032 or #1041); named in record section 5.2; only shared files changed: first check the change concerns this lesson; row text edited since: #1050 (leak, step_revisions); reason or walk text written in this change (not a full re-read). Instrument modules changed since: claimWidgets.js x3
- `where-galaxies-live`: #945 (Spanish); #1041 (English: where-galaxies-live.js). Notes: changed by the second review (#1032 or #1041); named in record section 5.2. Instrument modules changed since: cosmologyWidgets.js x2
- `which-surface-is-older`: #1007 (Spanish); #1041 (English: measurement-claims.js; Spanish); #1049 (English: depth/measurement-claims.js, depth/measurement-sequence.js, measurement-claims.js; Spanish); #1050 (English: measurement-claims.js, measurement-images.js). Notes: changed by the second review (#1032 or #1041); only shared files changed: first check the change concerns this lesson; row text edited since: #1050 (reason); reason or walk text written in this change (not a full re-read). Instrument modules changed since: craterWidgets.js x1
- `who-gets-counted`: #1007 (Spanish); #1041 (English: depth/who-gets-counted.js, who-gets-counted.js); #1050 (English: who-gets-counted.js; Spanish). Notes: changed by the second review (#1032 or #1041); named in record section 5.2; row text edited since: #1050 (leak, step_revisions). Instrument modules changed since: occurrenceWidgets.js x1, surveyWidgets.js x4

### The rest (26)

- `astronomy-semester` (course): #1049 (English: data/courses/astronomy-semester.js). Notes: row text edited since: #1049 (reason)
- `observing-lab` (course): #1049 (English: data/courses/observing-lab.js). Notes: row text edited since: #1049 (reason)
- `stellar-astrophysics` (course): #1049 (English: data/courses/stellar-astrophysics.js). Notes: row text edited since: #1049 (reason)
- `exo-find`: #981 (English: i18n/en.exoplanet.js, observatory/guides/exoplanet.js; Spanish); #1007 (Spanish). Notes: only shared files changed: first check the change concerns this lesson
- `exo-fit`: #975 (English: i18n/en.exoplanet.js, observatory/guides/exoplanet.js; Spanish); #981 (English: i18n/en.exoplanet.js, observatory/guides/exoplanet.js; Spanish); #1007 (Spanish). Notes: only shared files changed: first check the change concerns this lesson
- `exo-star`: #981 (English: i18n/en.exoplanet.js, observatory/guides/exoplanet.js; Spanish); #1007 (Spanish). Notes: only shared files changed: first check the change concerns this lesson
- `hohmann-transfer`: #1007 (Spanish); #1050 (English: hohmann-transfer.js). Notes: row text edited since: #1050 (reason)
- `how-fast-does-it-spin`: #1007 (Spanish); #1050 (English: satellite-sequence.js; Spanish). Notes: only shared files changed: first check the change concerns this lesson; row text edited since: #1050 (leak, step_revisions). Instrument modules changed since: smallBodiesWidgets.js x3
- `l3-elements`: #981 (English: i18n/en.lab3dGuides.js, lab3d/guides/curriculum.js, lab3d/guides/data.js; Spanish); #985 (English: i18n/en.lab3dGuides.js, lab3d/guides/curriculum.js; Spanish); #1007 (Spanish). Notes: only shared files changed: first check the change concerns this lesson
- `l3-frames`: #981 (English: i18n/en.lab3dGuides.js, lab3d/guides/curriculum.js, lab3d/guides/data.js; Spanish); #985 (English: i18n/en.lab3dGuides.js, lab3d/guides/curriculum.js; Spanish); #1007 (Spanish). Notes: only shared files changed: first check the change concerns this lesson
- `l3-mutual`: #985 (English: i18n/en.lab3dGuides.js, lab3d/guides/curriculum.js; Spanish); #1007 (Spanish). Notes: only shared files changed: first check the change concerns this lesson
- `l3-planes`: #981 (English: i18n/en.lab3dGuides.js, lab3d/guides/curriculum.js, lab3d/guides/data.js; Spanish); #985 (English: i18n/en.lab3dGuides.js, lab3d/guides/curriculum.js; Spanish); #1007 (Spanish). Notes: only shared files changed: first check the change concerns this lesson
- `lives-of-stars`: #945 (Spanish); #946 (English: lives-of-stars.js). Instrument modules changed since: stellarEvolutionWidgets.js x1, stellarWidgets.js x2
- `missing-mass`: #798 (English: missing-mass.js; Spanish); #803 (English: missing-mass.js; Spanish); #945 (Spanish). Instrument modules changed since: darkMatterWidgets.js x3, galacticWidgets.js x3
- `orbital-energy`: #798 (English: orbital-energy.js; Spanish); #945 (Spanish); #1007 (Spanish). Instrument modules changed since: energyWidgets.js x2
- `pop-cmd`: #985 (English: i18n/en.populations.js, observatory/guides/populations.js; Spanish). Notes: only shared files changed: first check the change concerns this lesson
- `pop-members`: #985 (English: i18n/en.populations.js, observatory/guides/populations.js; Spanish). Notes: only shared files changed: first check the change concerns this lesson
- `pop-spectra`: #985 (English: i18n/en.populations.js, observatory/guides/populations.js; Spanish). Notes: only shared files changed: first check the change concerns this lesson
- `sampling-a-posterior`: #1007 (Spanish); #1049 (English: sampling-a-posterior.js). Notes: row text edited since: #1049 (step_revisions)
- `scaling-the-main-sequence`: #945 (Spanish); #1050 (English: scaling-the-main-sequence.js; Spanish). Notes: row text edited since: #1050 (leak, step_revisions); reason or walk text written in this change (not a full re-read). Instrument modules changed since: interiorsWidgets.js x2
- `the-first-rung`: #945 (Spanish); #1049 (English: the-first-rung.js). Notes: row text edited since: #1049 (step_revisions). Instrument modules changed since: variableWidgets.js x1
- `the-gaps-in-the-belt`: #1007 (Spanish); #1050 (English: satellite-sequence.js; Spanish). Notes: named in record section 5.2; only shared files changed: first check the change concerns this lesson; row text edited since: #1050 (reason); its reason carries the hash-only sentence. Instrument modules changed since: smallBodiesWidgets.js x3
- `the-turning-sky`: #945 (Spanish); #1049 (English: the-turning-sky.js). Notes: row text edited since: #1049 (step_revisions). Instrument modules changed since: skyWidgets.js x3
- `weighing-jupiter`: #1007 (Spanish); #1050 (English: satellite-sequence.js; Spanish). Notes: only shared files changed: first check the change concerns this lesson; row text edited since: #1050 (reason); its reason carries the hash-only sentence. Instrument modules changed since: jovianWidgets.js x1
- `weighing-stars`: #1049 (English: depth/weighing-stars.js, weighing-stars.js). Instrument modules changed since: binaryWidgets.js x1
- `why-the-bright-ones-win`: #1050 (English: why-the-bright-ones-win.js; Spanish). Notes: row text edited since: #1050 (leak, step_revisions). Instrument modules changed since: surveyWidgets.js x4

## Stamp: only the Spanish shadows changed (77)

- `binary-planet-lab` (bench lab): #1007 (Spanish)
- `circumbinary-planet-lab` (bench lab): #1007 (Spanish)
- `gravity-assist-heliocentric` (bench lab): #1007 (Spanish)
- `gravity-assist-lab` (bench lab): #1007 (Spanish)
- `a-night-at-the-telescope`: #1032 (Spanish). Notes: changed by the second review (#1032 or #1041); reason or walk text written in this change (not a full re-read). Instrument modules changed since: exposureWidgets.js x1, photcalWidgets.js x1, skyWidgets.js x1, strategyWidgets.js x2
- `binary-star-planets`: #1007 (Spanish); #1032 (Spanish). Notes: changed by the second review (#1032 or #1041)
- `butterfly-effect`: #1007 (Spanish); #1032 (Spanish). Notes: changed by the second review (#1032 or #1041). Instrument modules changed since: chaosWidgets.js x1
- `cluster-membership`: #945 (Spanish). Instrument modules changed since: galacticWidgets.js x3
- `color-and-temperature`: #945 (Spanish). Instrument modules changed since: lightWidgets.js x2
- `comets-and-the-sun`: #945 (Spanish)
- `coordinates-and-time`: #945 (Spanish); #949 (Spanish); #1032 (Spanish). Notes: changed by the second review (#1032 or #1041). Instrument modules changed since: skyWidgets.js x1
- `counts-to-magnitudes`: #989 (Spanish); #1041 (Spanish). Notes: changed by the second review (#1032 or #1041); named in record section 5.2; reason or walk text written in this change (not a full re-read). Instrument modules changed since: photcalWidgets.js x1
- `deep-or-wide`: #1041 (Spanish). Notes: changed by the second review (#1032 or #1041). Instrument modules changed since: surveyDesignWidgets.js x1
- `design-the-schedule`: #1007 (Spanish); #1041 (Spanish). Notes: changed by the second review (#1032 or #1041). Instrument modules changed since: strategyWidgets.js x2
- `detect-this-planet`: #1007 (Spanish); #1032 (Spanish). Notes: changed by the second review (#1032 or #1041). Instrument modules changed since: exoplanetWidgets.js x2
- `exo-dilution`: #1007 (Spanish)
- `exo-planet`: #1007 (Spanish)
- `from-photons-to-a-number`: #1032 (Spanish). Notes: changed by the second review (#1032 or #1041). Instrument modules changed since: exposureWidgets.js x1, photcalWidgets.js x1
- `from-star-to-remnant`: #945 (Spanish). Instrument modules changed since: remnantsWidgets.js x1
- `goldilocks-question`: #1007 (Spanish). Instrument modules changed since: habitabilityLimitsWidgets.js x1, habitabilityWidgets.js x2
- `how-far-and-how-sure`: #945 (Spanish); #1050 (Spanish). Notes: walk VERIFIED over changed sources; row text edited since: #1050 (reason); reason or walk text written in this change (not a full re-read). Instrument modules changed since: gaiaWidgets.js x1
- `how-hot-is-the-day-side`: #1007 (Spanish). Instrument modules changed since: atmosphereWidgets.js x1
- `how-many-earths`: #1007 (Spanish). Notes: walk VERIFIED over changed sources; reason or walk text written in this change (not a full re-read). Instrument modules changed since: occurrenceWidgets.js x1
- `how-old-is-this-white-dwarf`: #945 (Spanish). Instrument modules changed since: remnantsWidgets.js x1
- `integrators-in-practice`: #1007 (Spanish)
- `l3-eclipse`: #1007 (Spanish)
- `l3-kozai`: #1007 (Spanish)
- `l3-resonant`: #1007 (Spanish)
- `l3-seen`: #1007 (Spanish)
- `l3-tilts`: #1007 (Spanish)
- `lagrange-points`: #1007 (Spanish). Notes: walk VERIFIED over changed sources; reason or walk text written in this change (not a full re-read)
- `measuring-the-moon`: #1007 (Spanish); #1041 (Spanish); #1049 (Spanish). Notes: walk VERIFIED over changed sources; changed by the second review (#1032 or #1041); row text edited since: #1050 (reason); reason or walk text written in this change (not a full re-read). Instrument modules changed since: imagingWidgets.js x2
- `ml-cruise`: #1016 (Spanish)
- `ml-orbit`: #1016 (Spanish)
- `ml-window`: #1016 (Spanish)
- `moons-of-the-giants`: #945 (Spanish). Instrument modules changed since: jovianWidgets.js x1
- `one-planet-every-method`: #1007 (Spanish); #1032 (Spanish); #1041 (Spanish); #1049 (Spanish). Notes: changed by the second review (#1032 or #1041); named in record section 5.2. Instrument modules changed since: atmosphereWidgets.js x1, jointWidgets.js x1, vettingWidgets.js x2
- `phases-and-albedo`: #1007 (Spanish). Instrument modules changed since: atmosphereWidgets.js x1
- `phases-and-eclipses`: #945 (Spanish). Instrument modules changed since: skyWidgets.js x2
- `plan-a-night`: #945 (Spanish). Instrument modules changed since: skyWidgets.js x3
- `plan-an-exposure`: #1020 (Spanish). Instrument modules changed since: exposureWidgets.js x1
- `planet-or-not`: #1007 (Spanish); #1032 (Spanish). Notes: changed by the second review (#1032 or #1041). Instrument modules changed since: vettingWidgets.js x2
- `planning-a-transit-campaign`: #1007 (Spanish); #1032 (Spanish); #1041 (Spanish); #1049 (Spanish). Notes: walk VERIFIED over changed sources; changed by the second review (#1032 or #1041); reason or walk text written in this change (not a full re-read). Instrument modules changed since: strategyWidgets.js x2
- `power-law-gravity`: #945 (Spanish). Instrument modules changed since: powerLawWidgets.js x2
- `propose-an-observation`: #1041 (Spanish). Notes: changed by the second review (#1032 or #1041). Instrument modules changed since: surveyDesignWidgets.js x1
- `radial-velocity`: #989 (Spanish); #1007 (Spanish); #1032 (Spanish). Notes: changed by the second review (#1032 or #1041). Instrument modules changed since: exoplanetWidgets.js x2, jointWidgets.js x1
- `refitting-a-transit`: #1007 (Spanish)
- `retrograde-motion`: #1007 (Spanish)
- `the-beat-of-a-star`: #945 (Spanish). Instrument modules changed since: variableWidgets.js x1
- `the-clock-that-drifts`: #989 (Spanish); #1041 (Spanish). Notes: changed by the second review (#1032 or #1041); named in record section 5.2. Instrument modules changed since: ttvWidgets.js x2
- `the-limit`: #945 (Spanish). Notes: row text edited since: #1050 (reason); reason or walk text written in this change (not a full re-read). Instrument modules changed since: interiorsWidgets.js x2
- `the-metallicity-term`: #1007 (Spanish); #1050 (Spanish). Notes: row text edited since: #1050 (leak, step_revisions). Instrument modules changed since: variablesIIWidgets.js x2
- `the-saturated-star`: #989 (Spanish). Notes: reason or walk text written in this change (not a full re-read). Instrument modules changed since: effectsWidgets.js x1
- `the-scale-of-the-solar-system`: #945 (Spanish)
- `the-shape-of-expansion`: #945 (Spanish). Notes: reason or walk text written in this change (not a full re-read). Instrument modules changed since: cosmologyWidgets.js x2
- `the-sky-background`: #945 (Spanish); #949 (Spanish); #1032 (Spanish). Notes: changed by the second review (#1032 or #1041). Instrument modules changed since: exposureWidgets.js x1, skyWidgets.js x1
- `the-sun-through-the-year`: #945 (Spanish). Instrument modules changed since: skyWidgets.js x3
- `the-suns-power`: #1007 (Spanish). Instrument modules changed since: sunWidgets.js x1
- `the-transit-that-was-a-star`: #1007 (Spanish); #1032 (Spanish); #1041 (Spanish); #1049 (Spanish). Notes: changed by the second review (#1032 or #1041); named in record section 5.2. Instrument modules changed since: transitWidgets.js x2, vettingWidgets.js x2
- `the-turning-sun`: #1007 (Spanish). Instrument modules changed since: sunWidgets.js x1
- `twelve-nights`: #1007 (Spanish). Instrument modules changed since: observingWidgets.js x2
- `two-clusters-two-ages`: #945 (Spanish); #1032 (Spanish); #1041 (Spanish). Notes: changed by the second review (#1032 or #1041). Instrument modules changed since: clusterFitWidgets.js x1, stellarEvolutionWidgets.js x1
- `two-greenhouse-models`: #1007 (Spanish). Notes: reason or walk text written in this change (not a full re-read). Instrument modules changed since: atmosphereWidgets.js x1
- `two-periodograms`: #1007 (Spanish)
- `two-stars-eclipsing`: #1007 (Spanish). Notes: named in record section 5.2. Instrument modules changed since: eclipseWidgets.js x2
- `two-telescopes-one-question`: #1041 (Spanish). Notes: changed by the second review (#1032 or #1041). Instrument modules changed since: surveyDesignWidgets.js x1
- `wanderers-on-the-sky`: #945 (Spanish). Instrument modules changed since: skyWidgets.js x2
- `weighing-the-stars-for-real`: #1007 (Spanish); #1050 (Spanish). Notes: row text edited since: #1050 (leak, step_revisions). Instrument modules changed since: massesWidgets.js x2
- `what-a-telescope-resolves`: #989 (Spanish); #1041 (Spanish). Notes: changed by the second review (#1032 or #1041); named in record section 5.2; reason or walk text written in this change (not a full re-read). Instrument modules changed since: telescopeWidgets.js x2
- `what-gaia-does-not-see`: #945 (Spanish); #1050 (Spanish). Notes: walk VERIFIED over changed sources; row text edited since: #1050 (leak, step_revisions); reason or walk text written in this change (not a full re-read). Instrument modules changed since: gaiaWidgets.js x1
- `what-kinds-of-planets-exist`: #1007 (Spanish); #1032 (Spanish); #1041 (Spanish); #1049 (Spanish). Notes: changed by the second review (#1032 or #1041); named in record section 5.2. Instrument modules changed since: jointWidgets.js x1, occurrenceWidgets.js x1
- `when-a-star-explodes`: #945 (Spanish). Instrument modules changed since: remnantsWidgets.js x1
- `when-orbits-lock`: #1032 (Spanish). Notes: changed by the second review (#1032 or #1041). Instrument modules changed since: resonanceWidgets.js x1
- `which-instrument-for-which-question`: #945 (Spanish); #949 (Spanish); #1032 (Spanish). Notes: changed by the second review (#1032 or #1041). Instrument modules changed since: exposureWidgets.js x1
- `which-kind-of-variable`: #1007 (Spanish). Notes: row text edited since: #1050 (reason); its reason carries the hash-only sentence. Instrument modules changed since: variableWidgets.js x1, variablesIIWidgets.js x2
- `why-the-period-is-wrong`: #1007 (Spanish); #1041 (Spanish). Notes: changed by the second review (#1032 or #1041); named in record section 5.2. Instrument modules changed since: strategyWidgets.js x2
- `why-venus-is-hot`: #1007 (Spanish). Notes: reason or walk text written in this change (not a full re-read). Instrument modules changed since: atmosphereWidgets.js x1

## Browser re-walk owed

Rows that said `walk: VERIFIED` over steps that changed afterwards. The ledger text now says what the walk covered and that the steps changed since; the browser walk of these lessons was run on 2026-12-18 in English at desktop (1440x900) and phone (Pixel 7 profile) width with `e2e/authorWalk.spec.js`, one lesson at a time, and every walked lesson passed at both widths. The walk has no Spanish mode, so the Spanish walk and the keyboard and screen reader passes are still NOT RUN and the rows stay `NOT VERIFIED`. Each walked row's re-read note says what was seen at its opening step.

- `a-lens-passing-by`: re-walk owed; steps changed since the walk: two-masses-one-crossing-time, read-both-fits, the-truth-of-the-event; walked 2026-12-18 en desktop and phone: passed, Spanish not walked
- `bending-light`: re-walk owed; steps changed since the walk: predict-the-far-ray, predict-ten-times-the-mass, what-1919-showed, read-the-slope, where-the-rays-cross; walked 2026-12-18 en desktop and phone: passed, Spanish not walked
- `einstein-rings-and-arcs`: re-walk owed; steps changed since the walk: find-the-lens, predict-the-ring, a-star-ring, a-galaxy-ring; walked 2026-12-18 en desktop and phone: passed, Spanish not walked
- `how-far-and-how-sure`: no re-walk owed: the walked steps did not change in substance; the walk stays VERIFIED
- `how-many-earths`: re-walk owed; steps changed since the walk: read-the-efficiency, how-many-it-lists, what-you-can-now-say, read-a-rate; walked 2026-12-18 en desktop and phone: passed, Spanish not walked
- `ios-fire`: re-walk owed; steps changed since the walk: a-moon-that-melts, what-heat-is; walked 2026-12-18 en desktop and phone: passed, Spanish not walked
- `lagrange-points`: no re-walk owed: the walked steps did not change in substance; the walk stays VERIFIED
- `measuring-the-moon`: no re-walk owed: the walked steps did not change in substance; the walk stays VERIFIED
- `planning-a-transit-campaign`: no re-walk owed: the walked steps did not change in substance; the walk stays VERIFIED
- `tides-that-move-the-moon`: re-walk owed; steps changed since the walk: the-bulge-ahead, what-the-model-leaves-out; walked 2026-12-18 en desktop and phone: passed, Spanish not walked
- `what-gaia-does-not-see`: re-walk owed; steps changed since the walk: cuts-overlap, which-way-it-pushes, the-zero-point-under-cuts, the-velocity-scatter, answer-a-colleague, far-stars-need-to-be-bright, the-diagram-changes-shape, what-the-pack-already-cut, a-pack-that-gives-no-distance, say-what-the-sample-is; walked 2026-12-18 en desktop and phone: passed, Spanish not walked

## Cells found false or out of date while writing the reasons (not fixed here)

Each line names a cell the read of the lesson showed to be false or out of date. The row's real re-read should correct it.

- `a-binary-stars-orbit`: step_revisions: lists only eight-epochs as reworded; from-arcseconds-to-au and the-mass-by-hand also changed (they no longer print 0.908, 9.08 au or 14.13 years) and have no entry.
- `a-night-at-the-telescope`: reason (old text): its walk list 'the crossing, the gap, ... the goal sweep' names steps of Coordinates and Time at Depth and From Photons to a Number, not of this lesson; replaced in the new reason.
- `a-night-at-the-telescope`: open_items is empty although D-R4-408-02 calls the unconverted quantitative steps 'an open item'; if the item stays, add {ref D-R4-408-02, owner 408, note: a-moonlit-night and two-exposures stay numeric on the prepared plan}.
- `a-night-at-the-telescope`: step_revisions: station-expose is listed as 'taken from the panel rows' only; its opening on the planner's defaults (start: {}, D-R4-412-22) is not mentioned.
- `a-night-at-the-telescope`: leak L2: says only the choice step opens on a default; station-expose also does since D-R4-412-22.
- `a-variable-star-from-frames`: step_revisions[predict-the-curve] says 'Presentation only: same ids, tasks and answers', but predict-the-amplitude is a new step id and task, and the entry does not list it as INSERTED.
- `a-variable-star-from-frames`: step_revisions[predict-the-curve] 'one Spanish message key replaced': the Spanish messages file is new in the tree (17 lines, not in v3.0), so a replaced key cannot be seen in the diff.
- `how-far-is-that-star`: task_rule_items T5: 'feedback unchanged for the existing wrong options' is out of date: the 'exact' and 'mixed-units' feedback of what-the-interval-says was reworded (the 1.53 is gone; 'exact' now says to compare the interval on each side).
- `how-far-is-that-star`: step_revisions: no entry for the-distance-by-hand and fewer-epochs-wider, whose bodies now use the panel's parallax and the student's own fewest count.
- `how-many-earths`: leak L5: 'UNCHANGED (397): readout and instructor text revised only for the merged step' is out of date: the instructor key concept and summary line were reworded to multiply by the reliability (D-R4-AUD2-12) and the readout ranges and plurals were localized (D-R4-AUD2-24).
- `inside-a-star`: step_revisions: the last entry has no step id (shows as undefined); its text (weight-and-pressure and predict-the-center withhold the central density) matches the source, only the step key is missing.
- `ios-fire`: step_revisions: no entry for the new core step two-interiors-one-heat (short answer with a rubric; seven core steps now), nor for how-far-from-the-maximum (deeper; now names the row to read and carries a decides).
- `measuring-the-moon`: step_revisions: 'a-diameter-with-the-squeeze ... answer 660, tolerance 4' omits that the value is held to 634-664 (valueWithin) and the uncertainty to 25-60; add the range if the row is edited.
- `measuring-the-moon`: leak L5: 'the readout rows ... carry no held answer' while open_items says the readout lists the foreshortening row on every step, which includes the answer of squeezed-at-the-plain (96 percent) on earlier steps; the two sentences disagree.
- `scaling-the-main-sequence`: step_revisions: the last entry has no step id (shows as undefined); its text (stars-as-scaled-copies and predict-the-slope withhold the exponents) matches the source, only the step key is missing.
- `signal-noise-and-exposure`: open_items[1] '...the validators’ feedback messages are English in both languages': the tree now has Spanish message files js/data/investigations/messages/signal-noise-and-exposure.js and depth/signal-noise-and-exposure.js; coverage not checked, so that clause looks out of date.
- `standard-candles`: task_rule_items 'Consolidation: D-R4-375-09 is KEEP...': says the degeneracy-check overlap belongs to the next piece of work; the-shape-of-expansion has since replaced the-degeneracy-check with scan-at-a-shift, so the sentence is out of date.
- `standard-candles`: Lesson text, not a cell: a-candle-and-its-distance says the shift control will be used 'two steps from now', but it is first used in a-calibration-shift, three steps on (after the-sample and predict-what-calibration-moves).
- `the-expanding-universe`: leak L3: says the readout's own sentence is withheld 'on every step up to and including why-it-changes', but hubbles-slope (HUBBLE(OPENING)) and does-it-need-the-origin (HUBBLE_1929) carry no withhold.
- `the-saturated-star`: open_items[0] 'the validators’ feedback messages are English in both languages': the tree now has js/data/investigations/messages/saturated-star-sequence.js (Spanish for the check messages), loaded by the Spanish module; coverage not checked, so this sentence looks out of date.
- `tides-that-move-the-moon`: source: lists js/data/investigations/depth/ios-fire.js, which holds only Io's Fire deeper steps; no step of this lesson is in it (its deeper steps are TIDES_DEEPER in depth/satellite-sequence.js).
- `two-greenhouse-models`: questions Q4: 'a value that is not the one the temperature was taken at is refused' - the two search validators return level 'warn' for it, not 'error'; say 'warned' or confirm that a warning blocks the step.
- `what-gaia-does-not-see`: step_revisions 'what-the-pack-already-cut' and 'a-pack-that-gives-no-distance': say 'not shown in this lesson'; the steps now say 'this investigation' (English and Spanish).
- `what-gaia-does-not-see`: step_revisions 'cuts-overlap': labelled REWORDED, but the change was an order change only ('after' now the-distance-moves); the label and the nine steps chained after it are not named.
- `what-is-a-measurement`: step_revisions (twenty-marks): 'so no deeper step comes before predict-more-marks' is false at the tip: the deeper step a-position-with-an-error-bar is laid after the-standard-error, which is before predict-more-marks for a quantitative-depth reader (only marks-for-a-target was moved).
- `what-is-a-measurement`: leak (L3): 'the summary no longer says the error halves' does not match what-you-worked-out, which still says 'four times the marks halve it' (after the prediction, so not a leak, but the sentence reads false).
- `what-is-a-measurement`: The lead's note that twenty-marks is in no `retired` map is out of date at the tip: the lesson-level `retired` map in measurement-claims.js holds it (successor marks-to-a-target, release 3.1, both languages), added by 17aacd77c (D-R4-REPAIR-RETIRE-01). docs/catalog-reconciliation.md (R-1) still says it is in no map. Not fixed.
- `what-is-a-measurement`: step_revisions (predict-the-marks): says the hint and feedback changed but not that a-star-on-a-frame and predict-the-marks now open on one mark (n 5 to 1 after the 3.0 review landing); an omission, not a false sentence.
- `what-is-it-made-of`: leak L3: 'The distractor text of what-the-density-says is the open question below' and 'the deeper steps hang after what-the-density-says': that step is retired; the deeper steps now follow what-this-density-needs.
- `what-is-it-made-of`: leak L5: 'SCIENCE QUESTION, for the maintainer: what-the-density-says keys volatile-rich, below 1.8...': that step is retired and what-this-density-needs says water ice is about 0.92 g/cm³ and the planet needs a large envelope of hydrogen and helium, so the question is answered.
- `what-is-it-made-of`: questions Q1: 'says what a density below 1.8 g/cm³ can and cannot say': the core step now asks what 0.365 g/cm³ needs (a large envelope of hydrogen and helium; the density cannot say how much heavy material is inside).
- `what-is-it-made-of`: task_rule_items T5: 'authored feedback on ... what-the-density-says (hydrogen)': the step is retired; the authored answers are now on what-this-density-needs (only-gas, ice).
- `when-the-method-must-refuse`: step_revisions (the-95-percent-bound-by-hand): the retired entry sits only in the deeper file's retired map (depth/measurement-claims.js); D-R4-REPAIR-RETIRE-01 records that such deeper-file maps are read by nothing, so the lesson has no lesson-level entry for it (not checked further here).
- `why-two-lines-become-one`: does-more-r-always-help (explanation, spectrograph-sequence.js): the English gives 16.2, 17.6 and 16.6 and says the signal to noise 'barely moves'; the Spanish gives only 17.6 and 16.2 and says it settles near its limit ('se estabiliza cerca de su límite'). The two versions do not say the same thing; not fixed here.
- `why-venus-is-hot`: questions Q5 ends '(open: it is unrelated to the search ...)' but open_items is empty; D-R4-387-01 names it 'Q5 open' with a question for the maintainer, so open_items should list how-thick-is-venus (ref D-R4-387-01, owner 387).
