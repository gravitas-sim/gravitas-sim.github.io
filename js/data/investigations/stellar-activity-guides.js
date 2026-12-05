// =============================================================================
// How Fast Does the Star Spin? and Flares: the instructor's guides
// -----------------------------------------------------------------------------
// What the instructor modules read (js/data/instructorContent.js, instructorFlow.js,
// instructorExpectations.js, instructorTimeBands.js) for the two stellar-activity
// lessons, kept beside js/data/investigations/stellar-activity-sequence.js so that file
// holds only what a student reads, and the Spanish lessons by id (what instructorLocale.js
// spreads). The Spanish text itself is in es/ beside each lesson.
// =============================================================================

import SPIN_ES from './es/how-fast-does-the-star-spin.js';
import FLARES_ES from './es/flares.js';

const CONTENT = {
  'how-fast-does-the-star-spin': {
    topic:
      'How a spotted star’s light gives its rotation period: a spot dims the star once a turn, a periodogram finds the period of the dimming (4.00 days for the model star, 4.86 for AU Microscopii, 2.56 for EK Draconis) with an interval, two opposite spots make the light repeat at half the rotation period so the period found is one answer and twice it the other, a baseline of fewer than two cycles cannot test the longer one, and a star that turns unevenly shows the period of its spots’ latitude.',
    difficulty:
      'Introductory (the dimming repeats once a turn, the period read from a periodogram, a second period left open by two spots); majors (a second real star and the width of the interval, the fold at twice the period); advanced (an alias the baseline cannot test, the equatorial period behind a spot’s period)',
    placement:
      'In a survey course after the unit on the Sun (the investigation The Turning Sun gives the Sun’s own rotation from its spots) or the unit on stellar properties, and beside the periodogram investigations Why the Period Is Wrong and Variable Stars from Frames; in a majors course with time-series analysis. It supports OpenStax Astronomy 2e chapter 16 (the Sun). It needs no mathematics beyond a ratio at the survey depth.',
    overview:
      'Students read the period (4.00 days) and the dimming (2.7 percent) of a one-spot star from its periodogram, predict how many dips it shows in the stretch of days the panel records, and check by counting; see that two opposite spots move the peak to 2.00 days and leave 4.00 days as a second period the light cannot exclude; and read the period of AU Microscopii (4.86 days, with 9.71 days not excluded). They then predict what tipping the spin axis does, and change one setting at a time (the tilt alone, then the spot’s latitude alone, with differential rotation on), taking the dimming and the period each time: the period holds when the tilt moves and changes when the spot does, and the dimming alone cannot say tilt, size or brightness apart. They choose a latitude and a differential rotation themselves and read the spot’s period against the equator’s (4.00 days). At depth they read EK Draconis (2.555 days, 2.532 to 2.579), say what widens the interval, fold AU Microscopii at twice its period, see why an alias cannot be tested with fewer than two cycles, and say why a period from spots does not give the equator’s. A reading step says why no age is stated.',
    priorKnowledge: [
      'A light curve as brightness against time, and a period as the time for a pattern to repeat',
      'That sunspots are cooler and darker than the Sun’s surface, and that the Sun turns',
      'The idea of a rotation period and of a ratio, such as half or double a period',
    ],
    keyConcepts: [
      {
        heading: 'A spot dims the star once a turn',
        body: 'A dark spot reduces the light while it faces us and not while it is on the far side, so the light repeats with the star’s rotation. The period of the repeat is what a periodogram finds.',
      },
      {
        heading: 'The light can leave a second period open',
        body: 'Two like spots on opposite sides make the light repeat at half the rotation period. The period found is the period of the dimming; twice it can be the rotation period, and the light alone does not always exclude it. The panel reports it as not excluded or untestable.',
      },
      {
        heading: 'One setting at a time',
        body: 'Tipping the axis moves the dimming and leaves the period; moving the spot toward a pole of a star that turns unevenly moves the period. Because each pair of readings is taken with one setting changed from the opening state, the change is the setting’s. The dimming alone does not separate tilt, spot size and spot brightness.',
      },
      {
        heading: 'A period from spots is the spots’ period',
        body: 'A star that turns unevenly has a different period at each latitude, and the light shows the period of its spots, not the equator’s: P(lat) = P(equator) / (1 − k sin² lat).',
      },
    ],
    features: [
      {
        name: 'The activity panels (activity-spots and activity-period)',
        text: 'The synthetic spotted star with its spot latitude, size, brightness, the tilt of its axis, an optional second spot and a differential rotation, with the light curve, the periodogram and two folds; and two real TESS light curves (AU Microscopii, EK Draconis) with the period, its interval, the other periods it could be, the false-alarm probability and the published value.',
      },
      {
        name: 'Depth',
        text: 'Quantitative: a second real star, the width of the interval, the fold at twice the period. Advanced: an alias the data cannot test and the equator behind a spot’s period.',
      },
      {
        name: 'Synthetic and real data, stated',
        text: 'The spotted star is a model with a seeded noise draw and its truth stated in the panel; the two real curves are TESS two-minute and 30-minute light curves of the pipeline’s PDCSAP flux, loaded as files when the panel opens.',
      },
    ],
    misconceptions: [
      {
        claim: 'The period of the peak is always the rotation period.',
        response:
          'It is the period of the dimming. Two like spots on opposite sides make the dimming repeat twice a turn, so the rotation period may be twice it; only something beyond the light curve can choose.',
      },
      {
        claim:
          'A star’s light curve gives one rotation period for the whole star.',
        response:
          'It gives the period of its spots. A star that turns faster at the equator than near the poles shows the period of the latitude its spots are at.',
      },
      {
        claim: 'A spin period gives a star’s age.',
        response:
          'A period and a color have been used to estimate the age of young stars, but the relations hold only for the stars and ages they were calibrated on and scatter widely. Gravitas states no age.',
      },
      {
        claim: 'If the periodogram has a strong peak, the period is certain.',
        response:
          'A strong peak says there is a repeating signal, not which of its multiples is the rotation period, and the interval states only how well the peak’s position is known.',
      },
    ],
    teachingNotes: [
      'The model star is made with P = 4.00 days, a spot of 15 degrees radius at 30 degrees latitude, an axis tilt of 70 degrees and noise of 0.04 percent; the periodogram returns 4.0005 days with an interval of 3.999 to 4.002.',
      'AU Microscopii (TESS sector 1, 27 days, the SPOC two-minute light curve, binned to 30 minutes for the fit) gives 4.856 days with an interval of 4.849 to 4.863 and the factor-two alias not excluded; the published value from all sectors is 4.85 ± 0.03. EK Draconis (sector 16, 30-minute bins) gives 2.555 days with an interval of 2.532 to 2.579.',
      'The method is checked against an independent routine and an ensemble for the coverage of the interval (STELLAR_ACTIVITY.md). Two legs of the committed contract fail and are recorded there: the periodogram’s sinusoid peak is biased relative to the harmonic fit (the panel uses the harmonic fit), and a double-dip curve of unequal spots returns the period of the larger rather than half of it.',
      'Gyrochronology ages were gated and the verdict is C (ACTIVITY_AGES_GATE.md): the coverage of the interval on a synthetic sample, scored with refused draws counted as misses, was 0.909 against a bar of 0.93; scored on answered draws only it would have been 0.959, which is a question for the maintainer and is not used. The reading step says no age is stated.',
    ],
    discussion: [
      'A star shows two equal dips per cycle in its light. What would you need to measure to decide whether it turns in the time between dips or twice that?',
      'The Sun at 60 degrees turns more slowly than at the equator. If you saw the Sun as a distant star with spots only at high latitudes, what period would you find, and how would you misjudge its rotation?',
      'Why might a period from one sector of 27 days be less sure for a star whose spots change quickly than for one whose spots last for months?',
    ],
    extensions: [
      'Find a second tilt that gives the same dimming as the opening tilt (the model gives the same at 50 and 70 degrees), and say what that means for reading a tilt from a dimming.',
      'Change the spot radius alone and then the spot brightness alone, and say which of the two readings moves and which does not.',
    ],
    modelNotes:
      'js/kernels/activity/spots.js (the spot model), js/kernels/activity/rotation.js (the period, its interval and the alias test over js/kernels/variables/period.js), js/activityField.js, js/activityWidgets.js, STELLAR_ACTIVITY.md.',
  },
  flares: {
    topic:
      'How the flares of a red dwarf are found and counted: a flare is a fast rise and a slower fall, a rule finds the points above the star’s quiet level, the equivalent duration is the time the quiet star would need to give out the light the flare added (118 s for the second largest flare of AU Microscopii), 76 flares in 24.6 days of data are found (3.1 a day), and the counts by size fall on a power law of slope 1.92 (1.62 to 2.28) above the completeness limit, a slope that depends on where the fit starts.',
    difficulty:
      'Introductory (what a flare looks like, an equivalent duration, a count and a rate); majors (the power-law slope with its interval, the floor, a synthetic star with a known slope); advanced (a floor chosen after looking, how many flares a slope needs)',
    placement:
      'In a survey course after the unit on the Sun (solar flares) or on stellar activity and habitability around red dwarfs; in a majors course with statistics of power laws. It supports OpenStax Astronomy 2e chapter 16 (the Sun). It needs no mathematics beyond a ratio at the survey depth.',
    overview:
      'Students predict, from a day of the star’s light and before any close-up, whether a flare rises or falls faster, read the second largest flare of AU Microscopii (equivalent duration 118 s, peak 3.5 percent, width at half peak 29 minutes), say what an equivalent duration is, and count the flares (76 in 24.6 days, 3.1 a day). At depth they read the power-law slope (1.92, 1.62 to 2.28, 29 flares), predict which way the slope moves as the floor rises, choose three floors of their own and take the slope at each (from the completeness limit up the slopes agree within their intervals, a plateau; a slope taken below the limit is refused in words), see why including the smallest flares flattens it, check a fit on a synthetic star whose slope is known (1.80, returned as 1.74 with 1.55 to 1.96), say why a floor chosen after looking is not a better measurement, and work out how many flares halve the interval. A reading step says why no flare energy is stated.',
    priorKnowledge: [
      'A light curve as brightness against time',
      'That solar flares are sudden releases of magnetic energy',
      'Reading a value off a logarithmic axis, where equal steps are equal factors',
    ],
    keyConcepts: [
      {
        heading: 'A flare is a fast rise and a slow fall',
        body: 'Flares share a shape, a rise in minutes and a two-part decay, which is why a standard shape can be fitted to find a flare’s size.',
      },
      {
        heading: 'The equivalent duration is a time',
        body: 'It is the integral of the flare’s extra light over the quiet light: the time the quiet star would take to give out the same light, in the telescope’s band. It is not an energy.',
      },
      {
        heading: 'Counts by size follow a power law above a floor',
        body: 'The number of flares at least a given size falls as a power law whose slope the panel fits by maximum likelihood with an exact interval; below the completeness limit flares are missed and the counts bend, so the slope depends on where the fit starts.',
      },
    ],
    features: [
      {
        name: 'The flare panels (activity-flares and activity-ffd)',
        text: 'A day of AU Microscopii (TESS sector 1, two-minute cadence) with each flare marked, one flare close up with its equivalent duration, uncertainty, peak, width and the fit to the standard shape; and the counts of flares by size on logarithmic axes with the power-law fit above the completeness limit, the best-fitting floor or every flare, for AU Microscopii or a synthetic star made with a known slope.',
      },
      {
        name: 'Depth',
        text: 'Quantitative: the slope with its interval, the floor, a fit with a known truth. Advanced: a floor chosen after looking and the number of flares a slope needs.',
      },
      {
        name: 'Real and synthetic data, stated',
        text: 'The AU Microscopii flares are found by the kernel’s rule on the real light curve; the synthetic star’s light curve is a spotted star with flares of the standard shape injected from a named random stream, the same rule and fit run on it.',
      },
    ],
    misconceptions: [
      {
        claim: 'The equivalent duration is how long a flare lasts.',
        response:
          'It is a measure of how much light the flare adds, written as a time: the time the quiet star would need to give out that light.',
      },
      {
        claim: 'The equivalent duration is the flare’s energy.',
        response:
          'It is in the telescope’s band. An energy needs the star’s luminosity in the band and a correction for the rest of the spectrum, which depends on the flare’s temperature; Gravitas states none.',
      },
      {
        claim: 'A best-fitting floor gives the best slope.',
        response:
          'A floor chosen by how well it fits uses the data it is then applied to, so the interval understates the uncertainty; the completeness limit comes from an injection test and does not depend on this light curve.',
      },
      {
        claim:
          'The more flares a star has, the more active it is, whatever the telescope.',
        response:
          'The count depends on the telescope’s noise, its cadence and the rule: faint and short flares are found only in part, so counts from different instruments are compared above a size they both find completely.',
      },
    ],
    teachingNotes: [
      'The rule is the form of Chang and colleagues’ three criteria (three standard deviations, two, three points in a row) after a detrend by a harmonic series at the rotation period and a 0.25-day running median; the equivalent duration is a fit of the standard flare shape of Davenport and colleagues with a free local baseline, and its uncertainty is from a parametric bootstrap, widened by the factor 1.35 the validation found.',
      'On AU Microscopii the kernel finds 76 flares against 69 for an independent routine, 86 percent and 93 percent of the two lists matching within two minutes, with a median difference in equivalent duration of 0.08; the slope above the completeness limit is 1.92 (1.62 to 2.28) from 29 flares. The published rate quoted in the contract is lower (1.86 a day), and the contract allows a factor of two either way because rules differ.',
      'The coverage of the equivalent duration’s uncertainty on injected flares is 0.937 and the completeness limit is from an injection-recovery table (STELLAR_ACTIVITY.md). The panel states no flare energy: the bolometric correction was gated and the verdict is C.',
      'Inherited limits: flares that overlap count as one, the threshold rule misses faint flares, and complex flares with several peaks are fitted by the standard shape anyway (the largest flare of AU Microscopii has a chi-square of 984 for 234 degrees of freedom, and the second largest, the one the investigation reads, has 27,026 for 418: a long tail the standard shape does not follow, with the panel showing the quiet level it was measured against below the tail; its equivalent duration is the fit’s, 118 seconds, against 132 seconds for the plain sum of the excess over its 4.2-hour window, a difference the quoted uncertainty of 4 seconds does not cover, which is the model’s limit and not the star’s).',
    ],
    discussion: [
      'A planet around a red dwarf receives flares of a given size a few times a day. What would you want to know about the flares before saying what they do to its atmosphere?',
      'Why does the number of flares found depend on the telescope and the rule, and how would you compare two stars observed by different telescopes?',
      'A student fits the slope above the floor that gives the smallest misfit. What is wrong with quoting the interval?',
    ],
    extensions: [
      'Open the five largest flares one by one and say which look like the standard shape and which do not.',
      'Compare the slope with the floor at the completeness limit, at the best-fitting floor and at every flare, and say which you would publish.',
      'Take the slope at the 25-second floor and say whether the interval still holds the slope from the completeness limit, and what it cost to drop the flares.',
    ],
    modelNotes:
      'js/kernels/activity/flares.js (the template, the rule, the equivalent duration and the slope), js/activityField.js, js/activityWidgets.js, STELLAR_ACTIVITY.md.',
  },
};

const FLOW = {
  'how-fast-does-the-star-spin': [
    {
      from: 'a-spot-turns-with-the-star',
      to: 'how-many-dips',
      text: 'A dark spot turning with a star, the period read from the periodogram, and the prediction of how many dips the record shows before the light curve is opened.',
    },
    {
      from: 'the-dips-counted',
      to: 'two-spots',
      text: 'The dips counted against the prediction, then a second spot and the second period the light leaves open.',
    },
    {
      from: 'a-real-star',
      to: 'a-real-star',
      text: 'A real star, AU Microscopii: its rotation period and the period it could also be.',
    },
    {
      from: 'predict-the-amplitude',
      to: 'what-the-light-recovers',
      text: 'A prediction about tipping the axis, one setting changed at a time, and what the period and the dimming each recover.',
    },
    {
      from: 'choose-the-latitude-and-shear',
      to: 'why-no-age',
      text: 'A star that turns unevenly shows its spots’ period at a latitude and differential rotation the student chose; and what a period does not give, which is an age.',
    },
  ],
  flares: [
    {
      from: 'a-flare-is-a-spike',
      to: 'rise-or-fall',
      text: 'Flares marked in a day of a red dwarf’s light, and the prediction of which part of a flare is quicker.',
    },
    {
      from: 'read-a-flare',
      to: 'what-is-an-equivalent-duration',
      text: 'One flare read close up, and what its equivalent duration means.',
    },
    {
      from: 'count-the-flares',
      to: 'count-the-flares',
      text: 'The flares of the whole sector counted: how many, and how often.',
    },
    {
      from: 'a-time-not-an-energy',
      to: 'a-time-not-an-energy',
      text: 'Why the measure stays a time in the telescope’s band and no energy is stated.',
    },
  ],
};

const EXPECTATIONS = {
  'how-fast-does-the-star-spin': {
    'read-the-period':
      'The period found 4.00 days (within 0.05) and the dimming about 2.7 percent (within 0.3), with the panel’s default one-spot star.',
    'a-real-star':
      'The rotation period of AU Microscopii about 4.86 days (within 0.05) and the other period it could be about 9.71 days (within 0.1).',
    'which-changes-the-period':
      'Four readings from the panel that opens with the spot at 30 degrees, the axis at 70 and differential rotation 0.20: after tipping only the axis to 30 degrees or less, a dimming of 1.6 to 2.2 percent and a period of 4.21 days (within 0.05); after moving only the spot to 60 degrees or more, a dimming of 0.8 to 1.9 percent and a period of 4.7 to 5.0 days. A pair taken with a second setting moved is refused in words.',
    'choose-the-latitude-and-shear':
      'Any latitude from 15 to 80 degrees and differential rotation from 0.05 to 0.40: the equatorial period 4.00 days (within 0.05) and the spot’s period 4.00 divided by (1 minus k times the sine of the latitude squared), within 0.06.',
  },
  flares: {
    'read-a-flare':
      'The second largest flare of AU Microscopii: an equivalent duration about 118 s (within 6), a peak about 3.5 percent (within 0.2) and a width at half peak about 29 minutes (within 3).',
    'count-the-flares':
      '76 flares (within 1) and about 3.1 a day (within 0.15) from the frequency panel on AU Microscopii.',
  },
};

const BANDS = {
  'how-fast-does-the-star-spin': {
    core: 'medium',
    quantitative: 'medium',
    advanced: 'long',
  },
  flares: { core: 'medium', quantitative: 'long', advanced: 'long' },
};

/** The guides, flows, expectations and time bands of the lessons above. */
export const INSTRUCTOR = {
  content: CONTENT,
  flow: FLOW,
  expectations: EXPECTATIONS,
  bands: BANDS,
};

/** The Spanish shadows by lesson id (what instructorLocale.js spreads). */
export const SHADOWS = {
  'how-fast-does-the-star-spin': SPIN_ES,
  flares: FLARES_ES,
};
