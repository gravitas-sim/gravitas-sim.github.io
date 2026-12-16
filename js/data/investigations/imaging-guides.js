// =============================================================================
// The instructor's guide to the two direct-imaging investigations
// -----------------------------------------------------------------------------
// Why We Cannot See Earth From Here and Architectures (imaging-sequence.js): the guides, flows, expectations
// and time bands, keyed by lesson id and step sid. Moved here from imaging-sequence.js, which had reached its
// line ceiling; only the instructor modules import it, so the lesson route does not fetch it. No imports. Every file under
// js/data/investigations/ is in the instructor bundle's closure.
// =============================================================================

const CONTENT = {
  'why-we-cannot-see-earth': {
    topic:
      'Direct imaging needs two separate things: a separation on the sky (an angle, the semi-major axis over the distance times the sine of the phase angle) and a contrast (the planet’s light over the star’s, a thermal term and a reflected term); the telescope’s diffraction scale λ/D is a third quantity, and a coronagraph’s inner working angle is an instrument-specific number that λ/D does not give; a planet inside the stated working angle, or fainter than the contrast floor, is not observable with that instrument',
    difficulty:
      'Introductory (angle and contrast kept apart, Earth at ten parsecs, λ/D against an inner working angle, the infrared trade); majors (read Earth’s reflected contrast, the phase trade between brightness and separation, a young giant’s separation in diffraction scales); upper-level (why a young giant can be imaged: its own heat against the irradiation equilibrium, and what a blackbody at the stated temperature leaves out)',
    placement:
      'In a unit on exoplanets after What a Telescope Resolves and Transit Photometry, as the other way to find a planet; before Architectures, which draws the planets found this way. It pairs with the detector and exposure investigations, which supply the diffraction scale and the noise this panel leaves out.',
    overview:
      'Students place Earth ten parsecs away and predict its angle from the Sun, find that a 6 m telescope can tell it apart in angle but not in contrast, see that a 2.4 m telescope’s example inner working angle excludes it although it is outside λ/D, and move to the infrared to see one problem traded for the other. At the deeper depths they read the contrast and the phase trade, read a young giant’s separation in diffraction scales, and explain why its own heat makes it imageable.',
    priorKnowledge: [
      'The small-angle relation: one AU seen from one parsec is one arcsecond',
      'That a telescope blurs a point of light on a scale of λ/D (What a Telescope Resolves)',
      'That a warm body radiates a spectrum that peaks at a wavelength set by its temperature',
    ],
    keyConcepts: [
      {
        heading: 'Two problems, one planet',
        body: 'The angle (is the planet far enough from its star?) and the contrast (is it bright enough against the star?) are independent; a telescope can solve one and not the other. Earth at ten parsecs is 0.1 arcsecond from its star, about 5 λ/D for a 6 m telescope, and about 10⁻¹⁰ of its star’s light.',
      },
      {
        heading: 'λ/D is not an inner working angle',
        body: 'λ/D is the scale on which a telescope blurs a point; a coronagraph’s inner working angle is where its suppression of starlight begins to work, set by the mask and the wavefront control, and stated for the instrument. The panel never derives one from the other and refuses a verdict when none is stated.',
      },
      {
        heading: 'The wavelength trades the problems',
        body: 'Earth is only about twelve million times fainter than its star at 10 micrometres, against about eight and a half billion at 0.55, but λ/D grows with the wavelength, so the angle problem worsens in step. A planet that shines by its own heat, a young giant, has a contrast of 10⁻⁶ to 10⁻³ and is imaged.',
      },
    ],
    features: [
      {
        name: 'The contrast panel (imaging-contrast)',
        text: 'Four planets (Earth, Jupiter, a young giant and a hot Jupiter, the last two stand-ins), a distance of 1 to 100 parsecs, four teaching instruments, a phase angle and the wavelength (the instrument’s own or 10 micrometres): the separation, λ/D and the separation in λ/D, the example inner working angle, the contrast as reflected, thermal and total, the verdict with its reason, the temperature note, and a chart of the contrast against wavelength.',
      },
      {
        name: 'Depth',
        text: 'Quantitative: read Earth’s contrast, the phase trade, the young giant’s separation in λ/D. Advanced: the young giant’s own heat and what a blackbody leaves out (a rubric with three criteria).',
      },
      {
        name: 'A model, checked against an independent implementation',
        text: 'The contrast and angles are checked against closed forms and an independent numpy, scipy and astropy implementation (IMAGING.md). The four instruments are teaching examples whose working angles and contrast floors are not cited specifications.',
      },
    ],
    misconceptions: [
      {
        claim:
          'A telescope that resolves the planet from its star will see it.',
        response:
          'Resolving the angle is half the problem. The planet’s light is about 10⁻¹⁰ of the star’s for an Earth, and the star’s light is in the same image; the contrast has to be overcome as well.',
      },
      {
        claim: 'λ/D is the smallest angle a coronagraph can see.',
        response:
          'λ/D is a property of the telescope. A coronagraph’s inner working angle is a separate number, stated for the instrument, usually a few times λ/D and not derivable from it.',
      },
      {
        claim: 'A bigger telescope solves the contrast problem.',
        response:
          'A bigger telescope shrinks λ/D and collects more light, from the star as well. The ratio of planet to star is unchanged; the star’s light must be suppressed.',
      },
      {
        claim: 'Imaged planets are cold like Earth.',
        response:
          'The planets that can be imaged so far are young giants that radiate their own stored heat at hundreds to thousands of kelvin; starlight alone would heat them to a few tens of kelvin at their distances.',
      },
    ],
    teachingNotes: [
      'The contrast is the planet’s flux over the star’s: a thermal term (Rp over R*)² B(Tp)/B(T*), both bodies blackbodies, and a reflected term A_g (Rp over a)² Φ(α) with a Lambert-sphere phase function. IMAGING.md states the equations and the validation: closed forms, an independent implementation (numpy, scipy, astropy constants), and refusals; thresholds were committed before the kernel.',
      'The separation of a planet on a circular orbit at phase angle α is a sin α, so a planet at full phase (α 0) is behind its star. Reflected light is brightest there and the separation zero; quadrature (90 degrees) is the greatest elongation and the Lambert phase function is 1/π.',
      'The four instruments are teaching examples. Their inner working angles (3, 3, 2 and 3 λ/D) and contrast floors are chosen for the investigation; no published coronagraph specification was supplied. The 6 m example’s floor of 10⁻¹⁰ is set just below Earth’s contrast so that it is a thought experiment about what a telescope would have to do, not a statement about any mission.',
      'The young giant and the hot Jupiter are stand-ins, not catalog planets. The young giant is drawn as a blackbody at the stated 1500 K (starlight alone would give 25 K); that is a crude spectrum: no molecular bands, clouds or cooling with age. Subtraction of the star’s point-spread function, its throughput and orbit fitting belong to a later part (Part B) of this work and are not here.',
    ],
    discussion: [
      'The 6 m example sees Earth only because its floor sits just below Earth’s contrast. What would you want to know about a real instrument before believing the same sentence about it?',
      'At 10 micrometres Earth is about twelve million times fainter than its star, not eight and a half billion. Why is that not a way to see it?',
      'Why can a planet at 30 AU that is only 25 kelvin from starlight be imaged?',
    ],
    extensions: [
      'Move Jupiter to 20 parsecs and say which of the four instruments could see it, and which problem stops each of the others.',
      'Find the distance at which the hot Jupiter’s separation reaches the 8 m instrument’s working angle, and say why that is not a distance anyone observes from.',
    ],
    assessment:
      'Core: the prediction of Earth’s angle, Earth’s separation in λ/D and the inner working angle for the 2.4 m and the 6 m (about 2.1 and 5.3 λ/D; 3 λ/D both), λ/D against a working angle, and the direction of the angle and of the contrast at 10 micrometres. Quantitative: Earth’s reflected contrast (1.18 × 10⁻¹⁰, within 0.05), the phase trade, and the young giant’s separation (70.5 λ/D, within 1). Advanced: the written account of the young giant against Earth, what the panel assumes, and what a blackbody leaves out.',
    modelNotes:
      'js/kernels/imaging/ (contrast.js, geometry.js), js/directImagingField.js, js/directImagingWidgets.js, IMAGING.md. The thresholds are tests/fixtures/imaging/thresholds.json, committed before the kernel; the oracle is tools/imaging-oracle/oracle.py (numpy, scipy, astropy constants).',
  },
  architectures: {
    topic:
      'The planets found by direct imaging (the NASA Exoplanet Archive’s imaged planets) and the planets of the Solar System on a log diagram of semi-major axis against mass, and of angle on the sky against mass: the imaged planets are wide, massive and young because those are the planets an instrument can separate and see, so the sample is selected by the method and says little about the planets that exist',
    difficulty:
      'Introductory (read the diagram, predict where the imaged planets sit, why they are wide and heavy, the Solar System seen from ten parsecs); majors (count the planets outside an example working angle, read the medians); upper-level (a population claim needs the stars searched, the detection probability and a rate with its uncertainty)',
    placement:
      'After Why We Cannot See Earth From Here, in a unit on exoplanets; before the occurrence-rate work, whose survey logic it motivates. It pairs with the transit and radial-velocity investigations, which find the planets that imaging cannot.',
    overview:
      'Students predict where the imaged planets sit against the Solar System, read the median imaged planet (about 170 AU and 12 Jupiter masses), explain why the sample is selected by what an instrument can see, and find that even our own inner planets would be inside an example working angle at ten parsecs. At the deeper depths they count the planets outside an instrument’s working angle, read the medians, and say what a claim that the Solar System is unusual would need.',
    priorKnowledge: [
      'A log scale, and reading a point on a log-log plot',
      'The angle and the contrast as two separate problems (Why We Cannot See Earth From Here)',
      'The semi-major axis and mass of the Solar System’s planets',
    ],
    keyConcepts: [
      {
        heading: 'A method’s sample',
        body: 'The imaged planets are outside a working angle and above a contrast floor, which favors wide, massive, young planets. 70 of the 94 with an axis and a mass lie beyond 30 AU and 93 are heavier than Jupiter.',
      },
      {
        heading: 'Angle and axis',
        body: 'The angle on the sky is the semi-major axis over the distance. A planet’s place on the angle plot depends on how far away the star is as well as on its orbit; the Solar System at ten parsecs puts its inner planets inside 0.1 arcsecond.',
      },
      {
        heading: 'A population needs a survey',
        body: 'A claim about how common or unusual planets are needs the stars searched, the planets that could have been found, the detection probability across orbit and mass, and a rate with its uncertainty. A list of discoveries has none of those.',
      },
    ],
    features: [
      {
        name: 'The architectures panel (imaging-architectures)',
        text: 'The eight planets of the Solar System and the archive’s imaged planets on a log plot of semi-major axis against mass or of angle against mass, an example instrument and the distance the Solar System is seen from: the table counts, the medians, the Solar System’s angles, how many of each lie outside the example working angle (separation only), and the source line.',
      },
      {
        name: 'Depth',
        text: 'Quantitative: the count outside a working angle and the medians. Advanced: is the Solar System unusual (a rubric with three criteria).',
      },
      {
        name: 'Data',
        text: 'The imaged planets are the NASA Exoplanet Archive’s Planetary Systems Composite Parameters rows with discovery method Imaging, retrieved 2026-10-31 (98 rows; a public archive, credit requested; the per-planet references were not retrieved and the archive’s terms page was not read). The Solar System’s values are the planet table of the simulation’s world builder.',
      },
    ],
    misconceptions: [
      {
        claim:
          'The Solar System is unusual because no imaged planet resembles its planets.',
        response:
          'The imaged sample is selected by what instruments can see; the same instruments could not have imaged most of the Solar System’s planets. The diagram says what imaging finds, not what exists.',
      },
      {
        claim: 'Planets beyond 100 AU are common.',
        response:
          'They are common among the planets that were imaged, which is a different statement. How many stars were searched, and with what sensitivity, is what a rate needs.',
      },
      {
        claim:
          'Every planet in the table is as well measured as a Solar System planet.',
        response:
          'The archive’s imaged planets have masses that are often model-dependent estimates and semi-major axes that are projected or assumed; the diagram draws them as points without their uncertainties, which the archive gives for some and not for others.',
      },
      {
        claim: 'A log plot hides nothing.',
        response:
          'A log plot gives a factor of ten the same room everywhere, which is why Mercury and a planet at 500 AU fit; it also makes a difference of a factor of two look small. Read the numbers, not only the picture.',
      },
    ],
    teachingNotes: [
      'The semi-major axis and mass come from the archive’s composite table as retrieved; masses are in Jupiter masses as the archive lists them (some are model-dependent estimates for young objects near the planet/brown-dwarf boundary, which the panel does not discuss). The angle is the semi-major axis over the distance, not any epoch’s projected separation; 88 of the 94 have a distance.',
      'The panel judges separation only: the example working angles are 3, 3, 2 and 3 λ/D for instruments of 0.25 m, 2.4 m, 8 m and 6 m, teaching values and not specifications. Contrast is Why We Cannot See Earth From Here’s subject; here every planet is given a contrast of one so that only the angle decides.',
      'The Solar System values are those of the world builder’s planet table (masses in Earth masses over 317.8 per Jupiter mass; axes in AU). A test holds them equal to it. No per-planet reference for the imaged planets is given: the reference columns could not be retrieved, and the terms page was not read.',
      'Occurrence rates were not available when this was built; the investigation says what a rate needs and does not give one.',
    ],
    discussion: [
      'If you could only image planets beyond 30 AU, what would you conclude about planets from the sample, and what would you not?',
      'Why does the Solar System at ten parsecs fall mostly inside the working angle of a 2.4 m example?',
      'What would a survey have to publish for you to say that planets like the imaged ones are rare?',
    ],
    extensions: [
      'Set the Solar System at 30 parsecs and say which instrument still sees any of its planets by angle alone.',
      'Find the nearest imaged planet’s host in the table and compute its angle and distance by hand.',
    ],
    assessment:
      'Core: the prediction of where the imaged planets sit, the median planet (about 170 AU and 12 Jupiter masses, taken from the panel and set beside the prediction), why the sample is selected, and five of the eight Solar System planets outside the 2.4 m example’s working angle. Quantitative: 49 of 88 outside the 0.25 m example’s working angle. Advanced: the written account of why the diagram cannot support that the Solar System is unusual, and what a survey would report.',
    modelNotes:
      'js/directImagingField.js, js/directImagingWidgets.js, js/data/imagedPlanets.js (generated by tools/imaging-table.mjs from the pinned CSV, SHA-256 in the file), js/kernels/imaging/, IMAGING.md.',
  },
};

const FLOW = {
  'why-we-cannot-see-earth': [
    {
      from: 'two-problems',
      to: 'read-the-separation',
      text: 'A seeing problem has two parts, an angle and a contrast. The prediction of Earth’s angle at ten parsecs is made with no panel on screen and then read from the panel (0.1 arcsecond), with the reading’s source recorded.',
    },
    {
      from: 'predict-the-ratio',
      to: 'separation-by-telescope',
      text: 'The students predict how Earth’s separation in λ/D changes from a 2.4 m to a 6 m telescope, then change only the instrument and take the separation and the inner working angle for each (about 2.1 and 5.3 λ/D; 3 λ/D both times).',
    },
    {
      from: 'verdict-and-its-floor',
      to: 'verdict-and-its-floor',
      text: 'λ/D against an instrument’s inner working angle: a separate number that belongs to the instrument, here excluding Earth for the 2.4 m example. The panel’s inner working angles and contrast floors are chosen for the teaching panel, so its verdicts follow from them.',
    },
    {
      from: 'predict-the-band',
      to: 'what-it-would-take',
      text: 'The students predict the direction of the angle and of the contrast, then change only the wavelength: the infrared trades one problem for the other. Closing thought experiment: a working angle under 0.1 arcsecond and a suppression that reaches the planet’s contrast.',
    },
  ],
  architectures: [
    {
      from: 'where-do-they-sit',
      to: 'two-kinds-of-system',
      text: 'The prediction of where the imaged planets sit is made before any diagram is on screen (the instrument has no control that hides the imaged group, so the step carries no tool); then the Solar System and the imaged planets on one log diagram.',
    },
    {
      from: 'read-the-median-planet',
      to: 'read-the-median-planet',
      text: 'The median imaged planet is about 170 AU out and about 12 Jupiter masses, taken from the panel with its source recorded and set beside the prediction at the next step.',
    },
    {
      from: 'why-so-wide',
      to: 'why-so-wide',
      text: 'The sample is selected by what an instrument can see: wide, massive and young planets.',
    },
    {
      from: 'our-system-from-afar',
      to: 'what-the-diagram-says',
      text: 'The Solar System seen from ten parsecs is mostly inside a 2.4 m example’s working angle, and a method’s sample is not a population: a rate needs the stars searched and the planets that could have been found.',
    },
  ],
};

// The expectations are the core steps' checked numbers; the deeper steps' are in `assessment`.
const EXPECTATIONS = {
  'why-we-cannot-see-earth': {
    'separation-by-telescope':
      'Changing only the instrument, Earth’s separation is about 2.1 λ/D for the 2.4 m and 5.3 λ/D for the 6 m (a ratio of 2.5), and the inner working angle is 3 λ/D for both.',
    'read-the-separation':
      'Earth is about 0.100 arcsecond from its star at ten parsecs and a phase angle of 90 degrees (one AU at ten parsecs), taken from the panel after the prediction.',
    'verdict-and-its-floor':
      'The 2.4 m example says not observable with this instrument: Earth is 2.1 λ/D out, inside the example’s 3 λ/D inner working angle, a number that belongs to the instrument and is separate from λ/D.',
    'read-the-contrast':
      'Earth, phase angle 90 degrees, the 6 m visible instrument: reflected contrast 1.18 × 10⁻¹⁰ (within 0.05 in those units). A reading taken at other settings draws a warning to take it again.',
  },
  architectures: {
    'read-the-median-planet':
      'The median imaged planet is about 170 AU from its star and about 12 Jupiter masses (94 planets with an axis and a mass).',
    'our-system-from-afar':
      'Five of the eight Solar System planets lie outside the 2.4 m example’s 0.142 arcsecond working angle at ten parsecs; Mercury, Venus and Earth do not.',
  },
};

const BANDS = {
  'why-we-cannot-see-earth': {
    core: 'short',
    quantitative: 'short',
    advanced: 'short',
  },
  architectures: {
    core: 'short',
    quantitative: 'short',
    advanced: 'short',
  },
};

/** The guides, flows, expectations and time bands of the lessons above. */
export const INSTRUCTOR = {
  content: CONTENT,
  flow: FLOW,
  expectations: EXPECTATIONS,
  bands: BANDS,
};
