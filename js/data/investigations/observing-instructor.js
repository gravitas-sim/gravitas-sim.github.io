// The instructor content of the observing closeout investigations: moved out of
// observing-sequence.js, which sits at its line ceiling. Only the instructor modules
// (js/data/instructor*.js) import it, so it stays off the student lesson route.

// =============================================================================
// Instructor content
// =============================================================================

const GUIDE = (
  topic,
  overview,
  difficulty,
  placement,
  concepts,
  misconceptions,
  notes,
  discussion,
  extensions,
  priorKnowledge
) => ({
  topic,
  difficulty,
  placement,
  overview,
  priorKnowledge,
  keyConcepts: concepts,
  features: [
    {
      name: 'The panels (exposure planner, night planner, turning sky, calibration and strategy panels)',
      text: 'Instruments from the instrument library and the survey-sky investigations, set to a prepared plan. Every number a step states is the instrument’s own, read from the library’s cited table, apart from a throughput and a dark current that the planner labels as supplied.',
    },
    {
      name: 'Depth',
      text: 'Each investigation has deeper steps (quantitative) that add a derived number or a limit; the introductory path follows a prepared plan and never asks a student to design one.',
    },
    {
      name: 'Synthetic, stated',
      text: 'Every frame and night of standards is synthetic and says so; the library has dark sites only, no city and no moonlight model, and the investigations say what they leave out.',
    },
  ],
  misconceptions,
  teachingNotes: notes,
  discussion,
  extensions,
  modelNotes:
    'js/kernels/detector/snr.js (planExposure) through js/exposureWidgets.js and js/instruments/exposure.js over the instrument library (INSTRUMENTS.md); the night and turning-sky panels are js/skyWidgets.js over js/kernels/sky/; the calibration panel is js/photcalWidgets.js over js/kernels/detector/photcal.js; the strategy planner is js/strategyWidgets.js over js/kernels/strategy/.',
});

const CONTENT = {
  'which-instrument-for-which-question': GUIDE(
    'Choosing an instrument by the property that decides the question: light for faint sources, pixels for sampling, field for large objects, wavelength for the physics, read from the instrument library',
    'Students put one faint star to three facilities (12,070, 602 and 15 seconds), say why the small telescope takes 20 times the larger’s time, check the sampling of the 0.35 m pixels (1.8 across the seeing), count the frames of a field, and choose an instrument for a 40-arcminute galaxy and a 21 centimeter line; the deeper steps compute the product of area and field and why it separates one star from a survey.',
    'Majors observing unit (the quantitative depth adds the survey-speed product)',
    'In an observing or instrumentation unit after Plan an Exposure; before the survey-design investigations, whose Two Telescopes, One Question it prepares.',
    [
      {
        heading: 'Light is one cost',
        body: 'The exposure for a signal-to-noise follows the collecting area and the sky in the aperture: the 0.35 m telescope needs 20 times the 1.0 m’s time, 11.9 from the area and the rest from its site’s seeing.',
      },
      {
        heading: 'Sampling, field and wavelength decide other questions',
        body: 'Pixels across the seeing (1.8 for the 0.35 m, 2.3 for the 1.0 m, 3.3 for Rubin), the field (11.7 frames of the 1.0 m cover one of the 0.35 m) and the wavelength range (only the radio receiver takes 21 cm) are properties the library states.',
      },
      {
        heading: 'What the library does not hold',
        body: 'Whether an instrument may be pointed at a chosen target on a chosen night is not a table value; the comparison leaves it out and says so.',
      },
    ],
    [
      {
        claim: 'The fastest telescope is the best for every question.',
        response:
          'It answers how long a star takes; a large object, a radio line or a sharp image is decided by another property.',
      },
      {
        claim: 'A bigger mirror means a smaller field.',
        response:
          'Rubin has the widest ground field of the three; the field is set by the optical design, not the aperture alone.',
      },
      {
        claim:
          'An optical telescope can see anything with a long enough exposure.',
        response:
          'The wavelength is a hard limit: no exposure makes an optical detector respond to a 21 cm line.',
      },
      {
        claim:
          'Two pixels across the seeing is the same as sampled well enough.',
        response:
          'It is a rule of thumb for adequate sampling; below it a star’s center is found less well than its signal-to-noise promises.',
      },
    ],
    [
      'Rubin’s band is r and the Las Cumbres telescopes’ V in step 2; the star is the same brightness in each, and the three are the planner’s facility choices (Rubin g and i are not offered, see the register).',
      'The library holds five facilities and one typical entry; a value a source does not state is absent, and the planner’s throughput, dark current and (for the Las Cumbres telescopes) extinction are labeled as supplied.',
      'The field of the 0.35 m camera (1.9 by 1.2 degrees) and of Sinistro (26.5 arcminutes) are the library’s; Rubin’s 9.6 square degrees is a field area, not a rectangle.',
      'The reflection is not marked: it gives the class a question of its own to carry into the next unit.',
    ],
    [
      'Which property decides the choice for a transiting planet around a bright star, and which instrument in the library would you start with?',
      'Why is a long list of instruments a list of questions, and not a ranking?',
      'What would you need to know that the library does not tell you before you booked time?',
    ],
    [
      'Choose the best facility for each of four questions of your own and say which table row decided each.',
      'Find a facility outside the library whose field and pixel scale you would add, and say what sources you would cite.',
    ],
    [
      'Magnitudes as a logarithmic brightness scale',
      'That a longer exposure reaches fainter sources, and what a signal-to-noise is (Plan an Exposure)',
      'A telescope’s collecting area, field of view and pixel scale',
    ]
  ),
  'the-sky-background': GUIDE(
    'The sky as a source of noise: surface brightness in magnitudes per square arcsecond, the sky inside a star’s aperture, what a brighter sky costs in exposure (it follows the sky’s light), and when the Moon matters',
    'Students turn 21.2 magnitudes per square arcsecond into 20.0 inside an aperture, find the sky is 16 times the star, read a sky-limited plan (80 seconds, 87 percent sky), see a sky 2 and 3 magnitudes brighter cost 5.6 and 13.8 times, compare a faint and a bright star under the Moon (4.7 against 1.2 times), and find the sky five times brighter in i than in g; the deeper steps widen the aperture and read the Moon’s hours from the night planner.',
    'Majors observing unit (the quantitative depth adds the wider aperture and the choice of night)',
    'In an observing unit after Plan an Exposure, before a photometry or survey-design investigation.',
    [
      {
        heading: 'A surface brightness is per square arcsecond',
        body: 'The sky in an aperture is brighter by 2.5 log₁₀ of its area: 21.2 becomes 20.0 in a circle of 1.5 seeing radii.',
      },
      {
        heading: 'The exposure follows the sky’s light',
        body: 'Signal grows as the time and the noise as the root of the sky’s photons times the time, so the exposure for a fixed signal-to-noise is proportional to the sky’s light (13.8 against 15.8 for 3 magnitudes: the star and the camera do not scale).',
      },
      {
        heading: 'The Moon matters for faint sources',
        body: 'A bright star’s exposure is set by its own light and the read noise: the same 3 magnitudes cost 1.2 times at magnitude 17 and 4.7 at magnitude 20.',
      },
    ],
    [
      {
        claim: 'The exposure only grows as the square root of the sky.',
        response:
          'The square root is in the noise; the signal-to-noise needs the signal over it, so the time follows the sky’s light.',
      },
      {
        claim: 'The sky is black between the stars.',
        response:
          'It is about as bright as a magnitude-20 star inside a star’s aperture; the star is a bump on it.',
      },
      {
        claim: 'The Moon matters equally for every target.',
        response:
          'It costs a faint source nearly the full factor and a bright one almost nothing.',
      },
      {
        claim: 'The panel models moonlight.',
        response:
          'It does not: “sky brighter by” is a stated exercise offset, and the library holds dark sites only.',
      },
    ],
    [
      'The planner reads Rubin’s r band: sky 21.2, seeing 0.65, library values; the Rubin g and i settings of the planner are not used (see the register).',
      'The sky of 5.15 times in i against g uses the library’s per-band sky table; the planner is not needed for it.',
      'The aperture of the panel is 1.5 seeing radii (the deeper step uses 2.5), so the sky in it is a function of the seeing, which is itself a table value.',
      'No city, no moonlight geometry and no twilight are modeled; the reflection asks students what they would measure first.',
    ],
    [
      'If your campus sky is 3 magnitudes brighter than a dark site, which programs on your telescope stop being worth doing?',
      'Why do observers pick a new-Moon night for a faint program and not for a bright one?',
      'How would you measure the sky in a frame rather than trust a table?',
    ],
    [
      'Repeat the exposure comparison for the 0.35 m telescope and say whether the Moon matters there.',
      'Compute the sky in the aperture for the 1.0 m telescope at its site (22.0, seeing 0.9) and compare it with Rubin’s.',
    ],
    [
      'Magnitudes and surface brightness',
      'A signal-to-noise and the terms of a noise budget (Plan an Exposure)',
      'Logarithms and powers of ten',
    ]
  ),
  'coordinates-and-time': GUIDE(
    'Sidereal time and the hour angle, the minute a star crosses the meridian, and precession as the reason a catalog position carries an epoch',
    'Students measure 3.93 minutes a night from the meridian crossings of Sirius (the sidereal day, 235.9 seconds short), take the sidereal time at midnight and the right ascension of a star they choose and work out its crossing themselves before comparing it with the panel’s (for Sirius 717.6 minutes after noon against 718.7), and say why the panel is later; the deeper steps predict whether a catalog position is still on a 26.5 arcminute frame after 25 years and find how many years put it off by half the frame (20.5 for Sirius).',
    'Majors observing unit (the quantitative depth adds the precession arithmetic); the existing sky investigations are the survey tier',
    'In an observing unit after The Turning Sky and Plan a Night, before a pointing, a telescope or a catalog investigation.',
    [
      {
        heading: 'Two clocks',
        body: 'A sidereal day is 23 h 56 min 4.09 s, 235.9 seconds shorter than a solar day, so a star crosses the meridian 3.93 minutes earlier each night.',
      },
      {
        heading:
          'A star crosses when the sidereal time equals its right ascension',
        body: 'The sidereal time runs 1.0027379 hours per clock hour; the hour angle is the sidereal time minus the right ascension.',
      },
      {
        heading: 'A catalog position has an epoch',
        body: 'Precession moves the equinox about 50 arcseconds a year: in 25 years Sirius’s right ascension has grown 67 seconds of time and its declination moved −99.5 arcseconds.',
      },
    ],
    [
      {
        claim: 'A star rises at the same clock time every night.',
        response:
          'It rises about four minutes earlier each night, because the sky’s day is the sidereal day.',
      },
      {
        claim: 'The difference of a minute is the star’s own motion.',
        response:
          'Sirius’s proper motion is about 1.3 arcseconds a year; the minute is precession, which moves every star.',
      },
      {
        claim: 'Sidereal time is a different kind of time.',
        response:
          'It is the right ascension on the meridian now: a clock of the sky, with its own length of day.',
      },
      {
        claim:
          'A telescope can be pointed with the catalog’s coordinates unchanged.',
        response:
          'Twenty-five years of precession is 16 arcminutes in right ascension for Sirius: the star would be out of a 26-arcminute frame.',
      },
    ],
    [
      'The panel’s “sidereal time at midnight” is for the midnight that ends the date (00:00 UT on the next day at longitude 0), which is why the arithmetic uses 720 minutes after noon.',
      'The panel crosses the star at its apparent place (precession, nutation, aberration); the investigation separates precession, the largest of the three, and leaves the others.',
      'The first-order formulas are good to a tenth of a second of time and a couple of arcseconds over 25 years at this declination; they fail near the pole.',
      'The reflection is not marked: it asks which of the two clocks a student would trust for a pointing.',
    ],
    [
      'Why do observatories keep sidereal time as well as clock time?',
      'What would the pointing look like after 100 years without a correction?',
      'Which other effects move a catalog position, and which of them can you correct from a catalog alone?',
    ],
    [
      'Find the crossing time of a second star from the panel and from the catalog, and compare the differences.',
      'Compute the shift for a star near the pole, where tan δ is large, and say why the first-order formula needs care.',
    ],
    [
      'The turning sky and the sidereal day (The Turning Sky)',
      'Right ascension and declination',
      'Angles in arcseconds and degrees',
    ]
  ),
  'a-night-at-the-telescope': GUIDE(
    'One observation through its five stations: plan the night, expose to a signal-to-noise, calibrate against standards, measure a frame, and report a magnitude with its uncertainty, all from a prepared plan',
    'Students read 8.1 usable hours at an airmass of 1.05 from the night planner, see the strategy planner lose 43 percent of a fortnight’s visits, predict and read a 59 second exposure limited by the star’s photons for a prepared star, then choose a Las Cumbres telescope, a target magnitude and a signal-to-noise goal of their own, read a calibration good to 0.008 magnitude, estimate and take a frame of their own plan, check that its predicted signal-to-noise closes at their goal and combine the photon term with the calibration in quadrature (0.0234 for the prepared star); the deeper steps add a bright Moon (2.1 times) and a split exposure (1.19 times).',
    'Majors observing unit (introductory path: follows a prepared plan; the quantitative depth changes the plan)',
    'In an observing unit after Plan an Exposure and Counts to Magnitudes; before From Photons to a Number.',
    [
      {
        heading: 'Each station hands on one number',
        body: 'The plan hands an airmass, the exposure a frame, the calibration an uncertainty, the measurement a signal-to-noise, and the report adds them.',
      },
      {
        heading: 'A plan assumes weather',
        body: 'The strategy planner’s seeded chain loses 18 of 42 visits; the number is an example about plans, not a forecast.',
      },
      {
        heading: 'The larger term is the one to improve',
        body: 'Variances add: the star’s photons are 88 percent of the total, so halving the calibration changes the total by under three percent.',
      },
    ],
    [
      {
        claim: 'A plan for one night is a plan for the observation.',
        response:
          'It leaves out the weather; the strategy planner shows how much of a campaign a stated chain removes.',
      },
      {
        claim: 'Uncertainties add as 0.022 + 0.008.',
        response:
          'Independent ones add in quadrature, 0.023, which is smaller.',
      },
      {
        claim: 'Better calibration is always the way to a better number.',
        response:
          'Only when the calibration term is the larger; here the star’s photons are.',
      },
      {
        claim:
          'The measured signal-to-noise should equal the prediction exactly.',
        response:
          'A frame is one draw of the noise: a signal-to-noise of 50 varies by about 1 in 50.',
      },
    ],
    [
      'Regulus stands in for the field’s position; the planner has eight bright stars and no target entry, and the investigation says so.',
      'The calibration panel’s instrument is its own synthetic one: only the size of its uncertainty carries over to the chain, which the step states.',
      'The exposure planner’s zero point is a supplied throughput (0.5), a teaching value; the report is a prediction under stated assumptions.',
      'The reflection is not marked: it asks for one assumption that could fail on a real night.',
    ],
    [
      'Which station would you trust least on a real night, and why?',
      'If the calibration were 0.02 magnitude, which term would dominate and what would you change?',
      'What does a plan across several nights say about asking for time?',
    ],
    [
      'Choose another star from the planner and repeat the first station for another date.',
      'Repeat the report for a star of magnitude 21 and say which term dominates.',
    ],
    [
      'The exposure planner and a signal-to-noise (Plan an Exposure)',
      'Counts and magnitudes (Counts to Magnitudes)',
      'Combining independent uncertainties in quadrature',
    ]
  ),
  'from-photons-to-a-number': GUIDE(
    'The whole chain as one traced calculation: electrons and noise, the signal-to-noise, the magnitude uncertainty (1.0857 over the signal-to-noise), the magnitude from the rate, the calibration added in quadrature, and where a systematic floor wins',
    'Students read the planner’s predicted signal-to-noise (49.45) into a magnitude uncertainty of 0.022, turn 86 electrons a second into magnitude 19.00 after the air’s 0.02, add the calibration’s 0.008 to 0.0234, see the photons are 88 percent of the variance, and find halving the uncertainty costs 3.2 times the exposure; the deeper step has them raise the goal from 20 and find where the planner’s flat-field warning begins (a goal of 105, an exposure of 209 s against 59 s at 50): where to stop.',
    'Upper-level observing unit (introductory path is the trace; the quantitative depth adds the floor)',
    'In an observing unit after A Night at the Telescope; a capstone for the unit’s uncertainty reasoning.',
    [
      {
        heading: 'Every step carries an uncertainty',
        body: 'The signal-to-noise gives the magnitude uncertainty by 1.0857 over its value; independent uncertainties add in quadrature.',
      },
      {
        heading: 'The magnitude is in the counts',
        body: 'The rate over the zero point gives the observed magnitude, and taking back the extinction closes the loop on the input.',
      },
      {
        heading: 'A floor does not shrink with time',
        body: 'A flat-field error of 1 percent equals the photon term at a signal-to-noise of 100, the point where the planner warns; the student finds it by raising the goal.',
      },
    ],
    [
      {
        claim:
          'Doubling the signal-to-noise always costs four times the exposure.',
        response:
          'Only where the star’s or the sky’s photons dominate; part of the noise here is the camera’s, so it cost 3.2.',
      },
      {
        claim: 'A calibrated magnitude has the calibration’s uncertainty only.',
        response:
          'It also has the measurement’s photon noise, usually the larger.',
      },
      {
        claim: 'The zero point is a property of the telescope.',
        response:
          'In this planner it is a supplied throughput model, a teaching value; a real zero point is measured on a night.',
      },
      {
        claim: 'More exposure always improves the number.',
        response:
          'Only until a systematic floor, such as flat-field error, equals the photon term.',
      },
    ],
    [
      'The planner’s zero point (3.50 × 10⁹ electrons a second at magnitude 0) is a supplied throughput of 0.5 over the library’s aperture, not the telescope’s; the step says so.',
      'The calibration panel is a different synthetic instrument: only the size of its uncertainty (0.008) carries into the trace.',
      'The aperture holds 99.8 percent of a star’s light, so the trace recovers 19.00 to within a few thousandths of a magnitude, not exactly.',
      'The reflection is not marked: it asks for the result as a sentence with its uncertainty and one assumption.',
    ],
    [
      'Which step of the trace is most affected by a wrong zero point?',
      'Why do observers combine uncertainties in quadrature and not linearly?',
      'At what brightness does the calibration become the larger term?',
    ],
    [
      'Repeat the trace for a star of magnitude 21 on the same telescope.',
      'Find the signal-to-noise at which the flat-field floor doubles the total uncertainty.',
    ],
    [
      'A signal-to-noise and the CCD equation (Plan an Exposure)',
      'Magnitudes and counts (Counts to Magnitudes)',
      'Logarithms, and combining independent uncertainties',
    ]
  ),
};

const FLOW = {
  'which-instrument-for-which-question': [
    {
      from: 'a-question-first',
      to: 'how-much-longer',
      text: 'A question first, one star on three facilities, and why the small telescope needs 20 times the larger’s time.',
    },
    {
      from: 'what-the-time-leaves-out',
      to: 'the-field',
      text: 'The fastest instrument is not always the right one: the pixels across the seeing and the field.',
    },
    {
      from: 'a-big-galaxy',
      to: 'the-wrong-wavelength',
      text: 'A galaxy 40 arcminutes across, and a line at 21 centimeters.',
    },
    {
      from: 'a-faint-star',
      to: 'what-you-worked-out',
      text: 'Three questions (a faint star, a large field and a wavelength), each answered by naming an instrument and the property that decides it, and the close.',
    },
  ],
  'the-sky-background': [
    {
      from: 'the-brightest-thing',
      to: 'the-best-aperture',
      text: 'The sky as a source, its light inside the aperture against the star, and the aperture radius the student chooses to shorten the plan.',
    },
    {
      from: 'predict-the-moon',
      to: 'two-magnitudes-brighter',
      text: 'The prediction for a brighter sky and the 2-magnitude measurement.',
    },
    {
      from: 'three-magnitudes-brighter',
      to: 'the-moon-on-two-stars',
      text: 'Three magnitudes, why the exposure follows the sky’s light, the prediction of which star the Moon costs more, and the student’s own pair of ratios.',
    },
    {
      from: 'sky-in-g-and-i',
      to: 'what-you-worked-out',
      text: 'The sky in the red, what the library does not have, and the close.',
    },
  ],
  'coordinates-and-time': [
    {
      from: 'two-clocks',
      to: 'the-short-day',
      text: 'Two clocks, the gain measured from the sky, and the 235.9 seconds a sidereal day is short.',
    },
    {
      from: 'compute-the-crossing',
      to: 'the-gap-to-the-panel',
      text: 'The student’s own crossing, worked out from the sidereal time and the right ascension of a star they chose, before the panel’s is read.',
    },
    {
      from: 'why-later',
      to: 'why-later',
      text: 'The gap between the two, and why: a catalog position has an epoch.',
    },
    {
      from: 'in-your-words',
      to: 'what-you-worked-out',
      text: 'The student’s own explanation, and the close.',
    },
  ],
  'a-night-at-the-telescope': [
    {
      from: 'five-stations',
      to: 'station-weather',
      text: 'Five stations, and station 1: the night’s usable hours and the weather a plan assumes.',
    },
    {
      from: 'predict-the-limit',
      to: 'choose-and-expose',
      text: 'Station 2: the prediction of what limits the exposure, the prepared star’s exposure, and the student’s own target and goal.',
    },
    {
      from: 'station-calibrate',
      to: 'take-your-frame',
      text: 'Station 3 to station 5: the calibration, an estimate of the frame’s measured signal-to-noise, and the frame of the student’s own plan with the report’s uncertainty.',
    },
    {
      from: 'which-term-dominates',
      to: 'what-you-worked-out',
      text: 'Which term to improve with the estimate beside the measurement, what could go wrong, and the close.',
    },
  ],
  'from-photons-to-a-number': [
    {
      from: 'a-number-from-photons',
      to: 'the-magnitude-uncertainty',
      text: 'The chain as one trace, the signal and noise, and the magnitude uncertainty.',
    },
    {
      from: 'the-rate-to-a-magnitude',
      to: 'the-calibration-term',
      text: 'From electrons to a magnitude, and what the calibration adds.',
    },
    {
      from: 'adding-in-quadrature',
      to: 'which-term-wins',
      text: 'The total, and which term wins.',
    },
    {
      from: 'halve-it',
      to: 'what-you-worked-out',
      text: 'Halving the uncertainty, the number to report, and the close.',
    },
  ],
};

const EXPECTATIONS = {
  'which-instrument-for-which-question': {
    'the-same-star-three-ways':
      'About 12,070 s (within 250) for the 0.35 m telescope, 602 s (within 12) for the 1.0 m and 15.2 s (within 0.6) for Rubin, for a magnitude-22 star at a signal-to-noise of 20.',
    'how-much-longer':
      'A ratio of 20.0 (within 0.6): the 0.35 m telescope needs 20 times the time of the 1.0 m.',
    'pixels-across-the-seeing':
      'A pixel scale of 0.73 and a seeing of 1.3 arcseconds (1.8 pixels across) for the 0.35 m telescope.',
    'the-field':
      'About 11.7 frames of the 1.0 m camera (within 0.4) cover one frame of the 0.35 m camera.',
  },
  'the-sky-background': {
    'sky-against-the-star':
      'A ratio of 15.7 (within 0.8): the sky in the aperture gives that many times the star’s light.',
    'the-best-aperture':
      'An opening total of 79.8 s (within 1.5) and an aperture radius of 0.75 times the seeing with about 35.4 s, the shortest of the control’s quarter steps from 0.5 to 2.5 (40.2 s at 0.5, 42.5 s at 1.0); a radius at or above the opening one raises the exposure.',
    'two-magnitudes-brighter':
      'About 79.8 s and 443 s (within 8), a ratio of 5.6.',
    'three-magnitudes-brighter':
      'A ratio of 13.84 (within 0.5) of the exposure to the dark-sky 79.8 seconds.',
    'the-moon-on-two-stars':
      'For the 1.0 m telescope: 43 and 204 s at magnitude 20 and 2.3 and 2.7 s at magnitude 17 (dark and 3 magnitudes brighter), ratios of 4.7 and 1.2.',
    'sky-in-g-and-i':
      'A ratio of 5.15 (within 0.15): the sky gives that many times more light in i than in g.',
  },
  'coordinates-and-time': {
    'earlier-each-night':
      'Crossings of 718.7 and 600.8 minutes after noon (each within 0.6), taken from the panel, 3.93 minutes a night.',
    'compute-the-crossing':
      'A crossing within 0.6 minute of 720 minus 60 times (sidereal time minus right ascension) over 1.0027379, for whichever star and night the student chose: 717.6 minutes after noon for Sirius on the first night.',
    'the-gap-to-the-panel':
      'The panel’s crossing taken from its row and the student’s own: a gap of about 1.1 minutes for Sirius on the first night, which is not zero and not many minutes.',
  },
  'a-night-at-the-telescope': {
    'station-when':
      '10.5 hours of dark (within 0.15), 8.08 hours usable (within 0.15) and a best airmass of 1.05 (within 0.03) for Regulus.',
    'station-weather':
      'A share of 42.9 percent (within 1) of the planned visits lost to weather.',
    'station-expose':
      'About 59.3 s (within 1.2), with 49 percent of the noise squared from the target’s photons (within 2).',
    'station-calibrate':
      'A zero point of 24.803 (within 0.01), an extinction of 0.213 (within 0.01) and an uncertainty of 0.008 (within 0.0015).',
    'choose-and-expose':
      'A brightness between 15 and 21, a goal between 20 and 100 and the planner’s total exposure for that plan, taken from its row.',
    'take-your-frame':
      'A predicted signal-to-noise within a tenth of the student’s goal and the calibration’s 0.008 (within 0.0015); the page forms 1.0857 over the predicted value and the total in quadrature (0.0234 for the prepared star’s 49.45).',
  },
  'from-photons-to-a-number': {
    'the-magnitude-uncertainty': '0.02195 magnitude (within 0.0008).',
    'the-rate-to-a-magnitude':
      'A magnitude of 19.00 (within 0.03) from the electrons a second and the zero point.',
    'the-calibration-term':
      'A zero point uncertainty of 0.003 (within 0.0012) and a target uncertainty of 0.008 (within 0.0015).',
    'adding-in-quadrature': 'A total of 0.0234 magnitude (within 0.0012).',
    'halve-it':
      '59.3 s (within 1.2) and 191 s (within 4): 3.2 times longer, not 4.',
    'sweep-the-goal':
      'Las Cumbres 1.0 m, V, brightness 19, one exposure, airmass 1.1. Total exposure at goal 50: 59.3 (within 1.2). Lowest goal at which the Warnings row names flat fielding: 105 (within 2). Total exposure there: 209.1 (within 6). The student’s decision is where to stop raising the goal.',
  },
};

const BANDS = {
  'which-instrument-for-which-question': {
    core: 'short',
    quantitative: 'short',
  },
  'the-sky-background': { core: 'short', quantitative: 'short' },
  'coordinates-and-time': { core: 'short', quantitative: 'short' },
  'a-night-at-the-telescope': { core: 'short', quantitative: 'medium' },
  'from-photons-to-a-number': { core: 'short', quantitative: 'short' },
};

/** The guides, flows, expectations and time bands of the lessons above. */
export const INSTRUCTOR = {
  content: CONTENT,
  flow: FLOW,
  expectations: EXPECTATIONS,
  bands: BANDS,
};
