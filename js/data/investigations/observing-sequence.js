// =============================================================================
// The observing closeout investigations (Prompt 216)
// -----------------------------------------------------------------------------
// The connecting investigations of the observational unit (Prompts 208 to 215),
// in one module that also carries their Spanish words, their deeper steps and
// their instructor content: the one closure file the closeout adds
// (D-R10-216-01, approved by the coordinator), because the shared sequence files
// sit at their line ceilings. The per-lesson path every loader builds from an id
// is a one-line re-export of a named export here (English, `_ES` for the Spanish,
// `_DEEPER` and `_DEEPER_ES` for the deeper steps), and the instructor modules
// read INSTRUCTOR.
//
// Content, no imports: every number a step states is recomputed in
// tests/observingCloseout.test.js from the instruments and kernels the lesson
// points at (the exposure planner, the calibration panel, the sky panels and the
// instrument library). Every step carries a `sid`, an opaque stable id that
// student progress is keyed by: reword a step, move it, translate it, never
// change its sid.
//
// What the five investigations are, and are not (D-R10-216-02):
// - Every frame and every night behind them is synthetic and says so; the
//   facility values are the instrument library's (cited, Prompt 209) and the
//   throughput, dark current and extinction the exposure planner supplies are
//   teaching values it labels as supplied.
// - The library has no urban or suburban site, so no investigation invents one:
//   "the sky background" uses the panel's "sky brighter by" control as a stated
//   exercise offset, and says so.
// - Nothing here is a measurement of the sky's real brightness, moonlight or
//   pointing: they are predictions under stated assumptions.
// =============================================================================

const near = (x, target, tolerance) =>
  Number.isFinite(x) && Math.abs(x - target) <= tolerance;

/** The exposure planner: Las Cumbres 1.0 m in V, a 22nd-magnitude star, a signal-to-noise of 20, one exposure. */
const EXP = (values = {}) => ({
  id: 'exposure-planner',
  values: {
    setup: 1,
    kind: 0,
    mag: 22,
    aperture: 1.5,
    patch: 3,
    exposures: 1,
    target: 20,
    airmass: 1,
    moon: 0,
    ...values,
  },
});
/** The sky panels: the turning sky (a star's rise, crossing and set) and the night planner. */
const TURN = (values = {}) => ({
  id: 'sky-turning',
  values: { lat: 40, nights: 0, star: 0, ...values },
});
const NIGHT = (values = {}) => ({
  id: 'sky-plan',
  values: { lat: 30, day: 28, airmassMax: 2, moonSep: 30, ...values },
});
/** The calibration panel on its clear night. */
const CAL = (values = {}) => ({
  id: 'photometric-calibration',
  values: { night: 0, airmass: 1.1, ...values },
});

// -----------------------------------------------------------------------------
// 1. Which instrument for which question?
// -----------------------------------------------------------------------------
export const WHICH_INSTRUMENT_FOR_WHICH_QUESTION = {
  id: 'which-instrument-for-which-question',
  thumbnail: 'images/investigations/which-instrument-for-which-question.webp',
  title: 'Which Instrument for Which Question?',
  subtitle:
    'Five facilities from the instrument library, the same faint star, and what decides the choice: light, sampling, field and wavelength',
  duration: '10-15 min',
  level: 'Majors and upper-level astronomy',
  audience: 'intro',
  textbook: { chapter: 6, section: null },
  courseLevel: 'majors',
  mathematics: 'algebra',
  prerequisites: ['plan-an-exposure'],
  tags: ['observing'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  depths: ['core', 'quantitative'],
  retired: {
    'your-own-question': {
      to: 'a-faint-star',
      release: '3.1',
      was: {
        en: 'Pick a question of your own about the sky, then say in free text which instrument in the library you would start with, which of its properties decides the choice, and name one that would not do.',
        es: 'Elige una pregunta propia sobre el cielo y di en texto libre con qué instrumento de la biblioteca empezarías, qué propiedad suya decide la elección y nombra uno que no serviría.',
      },
    },
    'survey-speed': {
      to: 'survey-speed-from-your-runs',
      release: '3.1',
      was: {
        en: 'Given Rubin’s effective collecting area (33.2 square meters) and field (9.6 square degrees) and the 1.0 m telescope’s (0.785 and 0.195), work out how many times larger Rubin’s product of area and field is (about 2079).',
        es: 'Dados el área colectora efectiva de Rubin (33,2 metros cuadrados) y su campo (9,6 grados cuadrados) y los del telescopio de 1,0 m (0,785 y 0,195), calcula cuántas veces mayor es el producto de área y campo de Rubin (cerca de 2079).',
      },
    },
  },
  objectives: [
    'Compare facilities by what the instrument library states (collecting area, pixel scale, field, wavelength) and by the exposure each needs for one star',
    'Say which property of an instrument decides which question it can answer: light for faint sources, sampling for sharp images, field for large objects and wavelength for the physics',
    'Say why the fastest instrument for one star is not always the right one',
    'Choose an instrument for a stated question and give the reason in the library’s own numbers',
  ],
  steps: [
    {
      sid: 'a-question-first',
      type: 'read',
      title: 'A question first, an instrument second',
      body: `Gravitas’s <strong>instrument library</strong> holds five facilities, every
             value cited to a paper or a facility page and every missing value left
             missing: two small Las Cumbres telescopes, Rubin, the TESS camera and the
             Green Bank Telescope. A telescope is not good or bad; it is good for a
             question. This investigation puts one question to them in turn, a faint star,
             and then three other questions that the same table answers differently.
             \n\nThe <strong>exposure planner</strong> beside the text reads the library: the
             collecting area, the pixel scale, the read noise, the sky and the seeing of a
             site. Every frame is synthetic. The share of light the system delivers and the
             dark current are teaching values the planner labels as supplied, because the
             library does not state them.`,
      tool: EXP(),
    },
    {
      sid: 'the-same-star-three-ways',
      type: 'measure',
      title: 'One star, three facilities',
      body: `A star of magnitude <strong>22</strong>, a signal-to-noise of
             <strong>20</strong>, one exposure, seen at the zenith. Choose each facility in
             turn (<strong>Las Cumbres 0.35 m, V</strong>, <strong>Las Cumbres 1.0 m, V</strong>
             and <strong>Rubin, r</strong>) and press <strong>Take reading</strong> beside the
             <strong>total exposure</strong> each asks. Rubin’s band is r and the others’ V; the star is the same brightness in
             each.`,
      fields: [
        {
          id: 't035',
          label: 'Las Cumbres 0.35 m',
          unit: 's',
          want: '12070',
          source: { tool: 'exposure' },
        },
        {
          id: 't1m',
          label: 'Las Cumbres 1.0 m',
          unit: 's',
          want: '602',
          source: { tool: 'exposure' },
        },
        {
          id: 'trub',
          label: 'Rubin',
          unit: 's',
          want: '15.2',
          source: { tool: 'exposure' },
        },
      ],
      validate: v => {
        if (![v.t035, v.t1m, v.trub].every(Number.isFinite)) return null;
        if (
          near(v.t035, 12070.7, 250) &&
          near(v.t1m, 602.2, 12) &&
          near(v.trub, 15.2, 0.6)
        ) {
          return {
            level: 'ok',
            message:
              '12,070 seconds (3.4 hours), 602 seconds (10 minutes) and 15 seconds: the same star at the same signal-to-noise takes 800 times longer on the smallest telescope than on Rubin. All three are sky-limited at this brightness, so the time is set by how much light the aperture gathers against how much sky it sees.',
          };
        }
        return {
          level: 'error',
          message:
            'Set the brightness to 22, the target signal-to-noise to 20 and the exposures to 1, then read “Total exposure” for each of the three facility choices in turn.',
        };
      },
      tool: EXP(),
    },
    {
      sid: 'how-much-longer',
      type: 'question',
      kind: 'numeric',
      title: 'Why the small telescope needs so much longer',
      body: `The 1.0 m telescope collects 0.785 square meters of light; the 0.35 m one,
             with its central obstruction, 0.066: 11.9 times less. Divide the exposure the
             small telescope needs by the one the larger asks.`,
      prompt:
        'How many times longer does the 0.35 m telescope need than the 1.0 m one for this star?',
      unit: '',
      answer: 20.04,
      tolerance: 0.6,
      hints: [
        'Divide the first exposure you read by the second.',
        'It is more than the 11.9 of the collecting areas. Choose each telescope in turn and compare the planner’s “From the instrument library” rows: which inputs differ?',
      ],
      worked:
        '12,070.7 ÷ 602.2 = 20.0. The 11.9 of the collecting area is the first factor; the rest (about 1.7) comes from the other rows: the smaller telescope’s site has seeing of 1.3 arcseconds against 0.9, so its aperture holds more sky for the same star, partly offset by a slightly darker sky (22.1 against 22.0 magnitudes per square arcsecond) and a lower read noise (3.3 against 7.75 electrons), and its dark current is higher. The planner does not separate the shares: the exposure of a sky-limited plan grows as the sky in the aperture divided by the star’s light, and the seeing is the largest of these inputs.',
      feedback: {
        close: 'Close. Divide the 0.35 m exposure by the 1.0 m exposure.',
        'wrong-order-of-magnitude':
          'A factor of tens, not hundreds or a few: both exposures are in the hundreds to thousands of seconds.',
        off: 'exposure of the 0.35 m telescope ÷ exposure of the 1.0 m telescope.',
      },
      tool: EXP(),
    },
    {
      sid: 'what-the-time-leaves-out',
      type: 'question',
      kind: 'choice',
      title: 'Is the fastest instrument the right one?',
      body: `Rubin needs 15 seconds for a star the 1.0 m telescope needs ten minutes for. A
             student concludes that Rubin should be used for every faint star.`,
      prompt: 'What is the best thing to say about that conclusion?',
      options: [
        'It is right: the faster telescope is the better one for every question',
        'The time is one cost. The question also needs the field, the pixels, the wavelength and a way to point the instrument where and when the question needs, and the library says nothing about the last',
        'It is wrong because a larger telescope is less accurate',
        'It is right for faint stars and for nothing else, because only faint stars are limited by light',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'fastest',
          option: 0,
          say: 'The time to a signal-to-noise answers one question: how long to collect enough light. A question about a 40-arcminute galaxy or a 21 centimeter line has a different deciding property.',
        },
        {
          id: 'accuracy',
          option: 2,
          say: 'Size sets how much light is collected, not how accurate a measurement is; an accurate measurement still needs sampling, calibration and a stable instrument.',
        },
        {
          id: 'only-faint',
          option: 3,
          say: 'Light is the deciding property for faint sources and not for large ones, bright ones or other wavelengths: the next three steps show each.',
        },
      ],
      hints: [
        'Look at the rows the library gives besides the collecting area: pixel scale, field, wavelength range.',
      ],
      because:
        'The exposure time is one cost among several. The library also holds the pixel scale, the field of view and the wavelength range; whether an observer can point the instrument at a chosen target on a chosen night (a survey follows its own schedule) is a fact the library does not hold and the comparison leaves out.',
      tool: EXP(),
    },
    {
      sid: 'pixels-across-the-seeing',
      type: 'measure',
      title: 'Do the pixels sample the blur?',
      body: `Choose <strong>Las Cumbres 0.35 m, V</strong>. The planner’s row “From the
             instrument library” gives the <strong>pixel scale</strong> and the
             <strong>seeing</strong> of its site, both in arcseconds. Type them, and the
             instrument divides: the number of pixels across the blur (its full width at half
             maximum). A common rule is at least two.`,
      fields: [
        { id: 'pix', label: 'Pixel scale', unit: 'arcsec', want: '0.73' },
        { id: 'see', label: 'Seeing (FWHM)', unit: 'arcsec', want: '1.3' },
        {
          id: 'across',
          label: 'Pixels across the FWHM',
          unit: '',
          compute: v => v.see / v.pix,
          decimals: 2,
        },
      ],
      validate: v => {
        if (![v.pix, v.see].every(Number.isFinite)) return null;
        if (near(v.pix, 0.73, 0.02) && near(v.see, 1.3, 0.05)) {
          return {
            level: 'ok',
            message:
              '1.3 ÷ 0.73 = 1.8 pixels across the blur, a little under the two the rule asks: a star’s center will be found less well than the signal-to-noise alone promises. The 1.0 m telescope has 2.3 and Rubin 3.3 in their own seeing.',
          };
        }
        return {
          level: 'error',
          message:
            'Read the pixel scale (0.73) and the seeing (1.3) of the 0.35 m telescope in the “From the instrument library” row.',
        };
      },
      tool: EXP({ setup: 0 }),
    },
    {
      sid: 'the-field',
      type: 'question',
      kind: 'numeric',
      title: 'How much sky one frame holds',
      body: `The 0.35 m telescope’s camera sees a field of 1.9 by 1.2 degrees (2.28 square
             degrees). The 1.0 m telescope’s camera sees 26.5 arcminutes on a side
             (26.5 ÷ 60 = 0.442 degrees; 0.195 square degrees).`,
      prompt:
        'How many frames of the 1.0 m camera does it take to cover the field of one frame of the 0.35 m camera?',
      unit: '',
      answer: 11.7,
      tolerance: 0.4,
      hints: ['Divide the two areas in square degrees.'],
      worked:
        '2.28 ÷ 0.195 = 11.7: about twelve pointings of the larger telescope to cover what the smaller one sees at once. That is what the field is worth, and it is why the larger telescope is not simply better.',
      feedback: {
        close: 'Close. Divide the larger area by the smaller.',
        'wrong-order-of-magnitude':
          'About ten, not a hundred or one: the two fields differ by a factor of around twelve.',
        off: 'field of the 0.35 m camera in square degrees ÷ field of the 1.0 m camera.',
      },
      tool: EXP({ setup: 1 }),
    },
    {
      sid: 'a-big-galaxy',
      type: 'question',
      kind: 'choice',
      title: 'A galaxy forty arcminutes across',
      body: `A student wants one frame of a galaxy 40 arcminutes across. Each option gives the
             field the instrument library states for the camera.`,
      prompt: 'Which of these cannot hold the galaxy in one frame?',
      options: [
        'Las Cumbres 0.35 m: 114 by 72 arcminutes',
        'Las Cumbres 1.0 m: 26.5 by 26.5 arcminutes',
        'Rubin: 9.6 square degrees',
        'A TESS camera: 24 by 24 degrees',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'bigger-is-wider',
          option: 2,
          say: 'A bigger mirror does not mean a smaller field: Rubin’s is the widest of the three ground telescopes, because its optics were designed for a wide field.',
        },
        {
          id: 'small-is-narrow',
          option: 0,
          say: 'The 0.35 m telescope has the wider field of the two Las Cumbres ones: its camera is a large sensor behind a fast, short telescope.',
        },
      ],
      hints: ['Compare 40 arcminutes with each field’s shorter side.'],
      because:
        'The 1.0 m camera holds only 26.5 arcminutes on a side, so the galaxy would need a mosaic. The others each hold it, and the choice among those is then a question of resolution and light, not of field: TESS’s pixels are 21 arcseconds, which would show the galaxy as a blob.',
      tool: EXP({ setup: 1 }),
    },
    {
      sid: 'the-wrong-wavelength',
      type: 'question',
      kind: 'choice',
      title: 'The 21 centimeter line',
      body: `A student wants to map the neutral hydrogen of a nearby galaxy, which radiates
             at a wavelength of 21 centimeters.`,
      prompt: 'Which facility in the library can take this observation?',
      options: [
        'Rubin, because it is the largest',
        'Any of the optical telescopes, with a long enough exposure',
        'The Green Bank Telescope: its receiver covers 1.15 to 1.73 GHz and its beam at 1420 MHz is 9.1 arcminutes',
        'TESS, because it is above the atmosphere',
      ],
      answer: 2,
      misconceptions: [
        {
          id: 'long-enough',
          option: 1,
          say: 'An optical detector does not respond to radio waves at any exposure: the wavelength is a hard limit, not a cost.',
        },
        {
          id: 'largest',
          option: 0,
          say: 'Rubin’s camera records the optical and near-infrared bands u to y. The size of a mirror does not move the wavelength it can detect.',
        },
      ],
      hints: [
        'Compare 21 centimeters with the wavelength each instrument’s row in the library covers.',
      ],
      because:
        'Only the Green Bank receiver covers the line’s frequency. The comparison is no longer about time at all, which is the point: before any exposure is planned, the wavelength decides whether an instrument is a candidate. The beam of 9.1 arcminutes is also the angular resolution of the map.',
      tool: EXP(),
    },
    {
      sid: 'a-faint-star',
      type: 'question',
      kind: 'choice',
      title: 'Question 1: a faint star',
      body: `A star of magnitude <strong>25</strong> in the r band is to be measured to a
             signal-to-noise of <strong>20</strong> in one exposure. Use the planner to try
             facilities before you choose: set the brightness to 25, one exposure and a target
             of 20, and read what each facility says.`,
      prompt:
        'Which instrument would you start with, and which property decides the choice?',
      options: [
        'Las Cumbres 1.0 m: its pixels sample the blur well',
        'Rubin: it gathers the most light of the facilities that can plan this star',
        'The TESS camera: it has the widest field',
        'The Green Bank Telescope: it is the largest dish',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'pixels',
          option: 0,
          say: 'Good sampling does not supply light. Set the planner to the 1.0 m telescope: it says the target is not reachable, and reports the signal-to-noise four hours would reach.',
        },
        {
          id: 'field',
          option: 2,
          say: 'A wide field helps a question about a large region, not about one faint star, and TESS’s 21 arcsecond pixels and small aperture are the wrong tools for magnitude 25.',
        },
        {
          id: 'size',
          option: 3,
          say: 'A large dish gathers radio waves; it cannot detect an optical star at all. The wavelength rules it out before the size matters.',
        },
      ],
      hints: [
        'Set the planner to each Las Cumbres telescope and to Rubin in turn, and read the “Result” row.',
      ],
      because:
        'Rubin: the star needs 2,794 seconds, under 47 minutes, and the 1.0 m telescope cannot reach the target in the four-hour limit. For a faint star the deciding property is the light the aperture gathers; the others are the properties of other questions.',
      tool: EXP({ setup: 1, mag: 25, exposures: 1 }),
    },
    {
      sid: 'a-large-field',
      type: 'question',
      kind: 'choice',
      title: 'Question 2: a large field',
      body: `Every star down to magnitude 24 in a region of sky 3 degrees across is to be
             measured, in as few frames as possible.`,
      prompt:
        'Which instrument would you start with, and which property decides the choice?',
      options: [
        'Las Cumbres 0.35 m: its 114 by 72 arcminute field is large for a small telescope',
        'Las Cumbres 1.0 m: its pixels sample the blur well',
        'Rubin: its field of 9.6 square degrees holds the region in one frame, and it reaches the faint stars',
        'The TESS camera: its 24 by 24 degree field is the widest, so one frame is enough',
      ],
      answer: 2,
      misconceptions: [
        {
          id: 'small-field',
          option: 0,
          say: 'A 114 by 72 arcminute field is under 2 degrees on its longer side: the region needs several frames, and the telescope is far too small for magnitude 24.',
        },
        {
          id: 'pixels-2',
          option: 1,
          say: 'The 1.0 m camera holds 26.5 arcminutes on a side, so the region would take dozens of frames: sampling is not the property that decides a large field.',
        },
        {
          id: 'widest',
          option: 3,
          say: 'Its field would hold the region, but one pixel is 21 arcseconds and the aperture is small: the faint stars are lost and the others blend. The field is only one of the two properties this question needs.',
        },
      ],
      hints: [
        'Two properties decide this question. Which instruments hold the region in a frame or two, and which of those reach magnitude 24?',
      ],
      because:
        'Rubin: a circle about 3.5 degrees across holds the region, and its aperture reaches the stars. This question is decided by field and light together; either alone would send you to the wrong facility.',
      tool: EXP({ setup: 3, mag: 24, exposures: 1 }),
    },
    {
      sid: 'a-wavelength-no-row-covers',
      type: 'question',
      kind: 'choice',
      title: 'Question 3: a wavelength',
      body: `A student wants to measure how bright a star is at a wavelength of <strong>3
             millimeters</strong> (a frequency of about 100 GHz). The library’s row for the
             Green Bank Telescope lists its L-band receiver, 1.15 to 1.73 GHz.`,
      prompt:
        'Which instrument in the library would you start with, and which property decides the choice?',
      options: [
        'Rubin: it reaches the faintest stars',
        'The Green Bank Telescope: it is the library’s radio telescope, so any radio wavelength is within its reach',
        'The TESS camera: it observes from above the atmosphere',
        'None of them: no row of the library covers that wavelength, and wavelength rules out every instrument before any exposure is planned',
      ],
      answer: 3,
      misconceptions: [
        {
          id: 'radio',
          option: 1,
          say: 'A receiver covers a band of frequencies, not all radio: the library’s row for this telescope stops at 1.73 GHz, far below 100 GHz.',
        },
        {
          id: 'faintest',
          option: 0,
          say: 'Rubin records the optical and near-infrared bands, which are about a thousand times shorter in wavelength. Faintness is a property for a different question.',
        },
        {
          id: 'above-air',
          option: 2,
          say: 'Being above the atmosphere helps the bands the air blocks, but the TESS camera records 600 to 1000 nanometers; it does not reach millimeters.',
        },
      ],
      hints: [
        'Compare 3 millimeters, as a frequency, with the wavelength range or frequency range in each facility’s row.',
      ],
      because:
        'None of the library’s rows covers it, so the library cannot answer the question, and an observer would look beyond it. The library holds one receiver of the Green Bank Telescope, not all of its receivers: it is a few cited facilities, not the sky’s instruments.',
    },
    {
      sid: 'what-you-worked-out',
      type: 'read',
      title: 'What you worked out',
      body: `For one magnitude-22 star at a signal-to-noise of 20 the three ground
             facilities needed 12,070, 602 and 15 seconds: the light each gathers sets most of
             that, and the seeing of its site the rest. But a time is an answer to one
             question. A galaxy 40 arcminutes across is the field’s question, and the
             1.0 m camera cannot hold it; a 21 centimeter line is the wavelength’s, and only
             the radio telescope can take it; and the 0.35 m telescope’s pixels, 1.8 across a
             blur of 1.3 arcseconds, are the sampling’s.
             \n\nThe library is a few cited facilities, not the sky’s instruments, and the
             comparison leaves out what no table has: who may point the instrument, when, and
             at what cost.`,
      tool: EXP(),
    },
  ],
};

export const WHICH_INSTRUMENT_FOR_WHICH_QUESTION_DEEPER = {
  id: 'which-instrument-for-which-question',
  steps: [
    {
      sid: 'survey-speed-from-your-runs',
      after: 'the-field',
      depth: 'quantitative',
      decides:
        'Which two of the student’s own readings to divide by each field: the exposure each telescope needed for the same star, so that the speed is a rate of sky covered and not a ratio of apertures.',
      type: 'question',
      kind: 'numeric',
      title: 'Light times field',
      body: `For many pointings the quantity that matters is how much sky a telescope surveys in
             the time it spends: the field it sees at once, divided by the exposure one field
             needs. Use the exposures you took for the 1.0 m telescope and for Rubin in
             <em>One star, three facilities</em>. The fields are the library’s: Rubin
             9.6 square degrees, the 1.0 m telescope 0.195.
             \n\n<em>Deep or Wide?</em> takes the same idea on to the choice between a deep
             survey and a wide one.`,
      prompt:
        'How many times faster does Rubin survey the sky than the 1.0 m telescope, to the same depth?',
      unit: '',
      answer: 1944,
      tolerance: 70,
      hints: [
        'Work out, for each telescope, the square degrees covered per second of exposure.',
        'Divide Rubin’s rate by the 1.0 m telescope’s.',
      ],
      worked:
        '(9.6 ÷ 15.25) ÷ (0.195 ÷ 602.2) = 0.630 ÷ 0.000324 = 1944. For one star Rubin is about 40 times faster (15 seconds against 602); for a field it is about 2000 times faster, because it also sees 49 times more sky at once. The area ratio alone would give 2079: the exposures you took also carry the sites’ seeing, which is why the number is yours and not the table’s.',
      feedback: {
        close:
          'Close. Divide each field by the exposure you took for it, then divide Rubin’s rate by the 1.0 m telescope’s.',
        'wrong-order-of-magnitude':
          'Thousands, not tens: the ratio of exposures and the ratio of fields multiply.',
        off: '(Rubin’s field ÷ its exposure) ÷ (the 1.0 m field ÷ its exposure).',
      },
      tool: EXP({ setup: 3 }),
    },
    {
      sid: 'one-star-or-a-field',
      after: 'survey-speed-from-your-runs',
      depth: 'quantitative',
      decides:
        'Which of the two ratios the student has read includes the field, and so which question each one answers: one object or a population.',
      type: 'question',
      kind: 'choice',
      title: 'One star, or a whole field?',
      body: `For one star, Rubin’s exposure compared with the 1.0 m telescope’s gives one
             ratio. For a whole field, your last step gave a much larger one.`,
      prompt: 'Why are the two ratios so different?',
      options: [
        'Because the second is a mistake',
        'Because one star uses a fraction of Rubin’s field, and a survey fills all of it: the larger field is worth nothing for a single star and everything for a million',
        'Because Rubin has better pixels',
        'Because the sky is brighter over a wide field',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'pixels',
          option: 2,
          say: 'Rubin’s pixels are finer (0.2 arcsecond against 0.389), which helps sampling but is not what separates the two ratios; the field is.',
        },
      ],
      hints: [
        'One of the two numbers includes the field and the other does not.',
      ],
      because:
        'One star lights up a small part of any frame, so only the collecting area helps; a survey of a whole region uses every pixel of the field. A question about one object and a question about a population are different questions, and the same instrument is a hundred times better at one than at the other.',
      tool: EXP({ setup: 3 }),
    },
  ],
};

// -----------------------------------------------------------------------------
// 2. The sky background
// -----------------------------------------------------------------------------
export const THE_SKY_BACKGROUND = {
  id: 'the-sky-background',
  thumbnail: 'images/investigations/the-sky-background.webp',
  title: 'The Sky Background',
  subtitle:
    'The sky is a light of its own: how bright it is inside a star’s aperture, what a brighter sky costs in exposure, and when the Moon matters',
  duration: '12-18 min',
  level: 'Majors and upper-level astronomy',
  audience: 'intro',
  textbook: { chapter: 6, section: null },
  courseLevel: 'majors',
  mathematics: 'algebra',
  prerequisites: ['plan-an-exposure'],
  tags: ['observing'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  depths: ['core', 'quantitative'],
  retired: {
    'sky-in-the-aperture': {
      to: 'sky-against-the-star',
      release: '3.1',
      was: {
        en: 'Given the circle’s radius, its area and the sky’s surface brightness of 21.2, work out the magnitude of all the sky inside the aperture (about 20.0).',
        es: 'Dados el radio del círculo, su área y el brillo superficial del cielo de 21,2, calcula la magnitud de todo el cielo dentro de la abertura (cerca de 20,0).',
      },
    },
    'sky-over-the-star': {
      to: 'sky-against-the-star',
      release: '3.1',
      was: {
        en: 'Given the star’s magnitude of 23 and the sky in the aperture as bright as a star of magnitude 20.01, work out how many times more light the sky gives than the star (about 15.7).',
        es: 'Dadas la magnitud 23 de la estrella y el cielo en la abertura tan brillante como una estrella de magnitud 20,01, calcula cuántas veces más luz da el cielo que la estrella (cerca de 15,7).',
      },
    },
    'a-sky-limited-plan': {
      to: 'the-best-aperture',
      release: '3.1',
      was: {
        en: 'With Rubin r, magnitude 23, a target of 20 and 2 exposures, type the total exposure (about 80 s) and the sky’s share of the noise squared (about 87 percent).',
        es: 'Con Rubin r, magnitud 23, un objetivo de 20 y 2 exposiciones, escribe la exposición total (cerca de 80 s) y la parte del ruido al cuadrado que es del cielo (cerca de 87 por ciento).',
      },
    },
    'the-moon-and-a-bright-star': {
      to: 'the-moon-on-two-stars',
      release: '3.1',
      was: {
        en: 'On Las Cumbres 1.0 m, V, type the total exposure for a star of magnitude 20 and one of 17, each on the dark sky and with the sky 3 magnitudes brighter.',
        es: 'En Las Cumbres 1,0 m, V, escribe la exposición total para una estrella de magnitud 20 y otra de 17, cada una con el cielo oscuro y con el cielo 3 magnitudes más brillante.',
      },
    },
    'a-redder-sky': {
      to: 'sky-in-g-and-i',
      release: '3.1',
      was: {
        en: 'Given Rubin’s sky brightness in g (22.26), r (21.20) and i (20.48), work out how many times more light a square arcsecond of sky gives in i than in g (about 5.15).',
        es: 'Dado el brillo del cielo de Rubin en g (22,26), r (21,20) e i (20,48), calcula cuántas veces más luz da un segundo de arco cuadrado de cielo en i que en g (cerca de 5,15).',
      },
    },
    'a-wider-aperture': {
      to: 'the-best-aperture',
      release: '3.1',
      was: {
        en: 'With the aperture radius at 2.5 times the seeing, work out the magnitude of the sky inside it (about 18.9).',
        es: 'Con el radio de la abertura en 2,5 veces el seeing, calcula la magnitud del cielo dentro de ella (cerca de 18,9).',
      },
    },
    'the-moon-up-hours': {
      to: 'choose-the-night',
      release: '3.1',
      was: {
        en: 'On the night planner at latitude 30 degrees north, type the hours the Moon is up in the dark for the new Moon night (0) and the full Moon night (10.8).',
        es: 'En el planificador de noche a latitud 30 grados norte, escribe las horas que la Luna está sobre el horizonte en la oscuridad para la noche de Luna nueva (0) y de Luna llena (10,8).',
      },
    },
  },
  objectives: [
    'Turn a sky brightness in magnitudes per square arcsecond into the sky inside a star’s aperture, and compare it with the star',
    'Say how the exposure for a fixed signal-to-noise grows with a brighter sky, and why a sky-limited exposure grows as the sky’s light and not its square root',
    'Say when the Moon matters (faint sources) and when it hardly does (bright ones), and read the hours it is up from a night plan',
    'Say what the library knows about the sky (dark sites, band by band) and what it does not (a city, the Moon’s changing light)',
  ],
  steps: [
    {
      sid: 'the-brightest-thing',
      type: 'read',
      title: 'The brightest thing in the frame',
      body: `Between the stars the sky is not black. Air glows, scattered moonlight and
             city light add to it, and what it adds is measured as a
             <strong>surface brightness</strong>: magnitudes per square arcsecond. A faint
             star has to be measured on top of that sky, and the sky’s own photons are the
             noise.
             \n\nThe <strong>exposure planner</strong> reads Rubin’s site from the instrument
             library: in the r band the sky is <strong>21.2</strong> magnitudes per square
             arcsecond and the seeing <strong>0.65</strong> arcseconds. Every frame is
             synthetic. The library holds dark sites only; it has no city, so nothing here is
             about a real light-polluted site.`,
      tool: EXP({ setup: 3, mag: 23, exposures: 2 }),
    },
    {
      sid: 'sky-against-the-star',
      type: 'question',
      kind: 'numeric',
      title: 'The sky against the star',
      body: `The planner measures a star in a circle whose radius is the <strong>Aperture
             radius</strong> control times the seeing. Read the sky’s brightness (magnitudes per
             square arcsecond) and the seeing in the row “From the instrument library”, and the
             aperture radius in the control. The star is magnitude 23.
             \n\nA magnitude per square arcsecond is the brightness of one square arcsecond;
             the whole circle holds more of it.`,
      prompt:
        'How many times more light does the sky inside the aperture give than the star?',
      unit: '',
      answer: 15.7,
      tolerance: 0.8,
      hints: [
        'Find the circle’s area in square arcseconds, then say how much brighter the whole circle is than one square arcsecond.',
        'A difference of m magnitudes is a ratio of light of 10 to the power 0.4 m.',
      ],
      worked:
        'The circle has radius 1.5 × 0.65 = 0.975 arcseconds, an area of 2.99 square arcseconds, so the sky in it is 21.2 − 2.5 log₁₀(2.99) = 20.01 magnitudes. Against the star, 10^(0.4 × (23 − 20.01)) = 15.7. The star is a sixteenth of the light in its own aperture; its signal is a small bump on the sky, and the sky’s noise is what the exposure has to beat.',
      feedback: {
        close:
          'Close. Raise 10 to 0.4 times the difference between the star and the sky in the whole circle.',
        'wrong-order-of-magnitude': 'About sixteen, not a hundred or three.',
        off: '10^(0.4 × (star magnitude − sky magnitude in the aperture)); the sky in the aperture is the surface brightness less 2.5 × log₁₀(area).',
      },
      tool: EXP({ setup: 3, mag: 23, exposures: 2 }),
    },
    {
      sid: 'the-best-aperture',
      type: 'measure',
      title: 'Choose the aperture',
      body: `With <strong>Rubin, r</strong>, a magnitude of <strong>23</strong>, a target of
             <strong>20</strong> and <strong>2</strong> exposures, the plan depends on the circle
             the photometry measures: a wide one holds more sky, a narrow one loses some of the
             star.
             \n\nPress <strong>Take reading</strong> beside the total exposure at the opening
             radius. Then try other values of <strong>Aperture radius</strong>, which runs from
             0.5 to 2.5 times the seeing in steps of 0.25, and choose the radius that needs the
             least exposure. Type that radius and take the exposure at it.`,
      fields: [
        {
          id: 'opening',
          label: 'Total exposure at the opening radius',
          unit: 's',
          want: '79.8',
          source: { tool: 'exposure' },
        },
        {
          id: 'radius',
          label: 'The radius you chose (times the seeing)',
          unit: '×',
          want: '0.75',
        },
        {
          id: 'chosen',
          label: 'Total exposure at that radius',
          unit: 's',
          want: '35.4',
          source: { tool: 'exposure' },
        },
      ],
      validate: v => {
        if (![v.opening, v.radius, v.chosen].every(Number.isFinite))
          return null;
        // The planner's own totals for this star, by radius (tests recompute them).
        const TOTAL = {
          0.5: 40.2,
          0.75: 35.4,
          1: 42.5,
          1.25: 57.6,
          1.5: 79.8,
          1.75: 109,
          2: 145.6,
          2.25: 190.6,
          2.5: 245.4,
        };
        if (!near(v.opening, 79.84, 1.5)) {
          return {
            level: 'error',
            message:
              'Set Rubin r, magnitude 23, two exposures, a target of 20 and the aperture radius at its opening value, 1.5, then take the total exposure.',
          };
        }
        const row = TOTAL[Math.round(v.radius * 4) / 4];
        if (row === undefined || !near(v.chosen, row, row * 0.03)) {
          return {
            level: 'warn',
            message:
              'The radius you typed and the exposure you took do not belong together: set the control to the radius you chose, in quarter steps from 0.5 to 2.5, and take the total exposure there.',
          };
        }
        if (v.chosen >= v.opening - 1) {
          return {
            level: 'error',
            message:
              'That radius needs as long as the opening one, or longer. A wider circle holds more sky and the star gains little: look at smaller radii.',
          };
        }
        if (v.chosen > 36.5) {
          return {
            level: 'error',
            message:
              'Shorter than at the opening radius, but not the shortest: the exposure falls and then rises again as the circle narrows, so try the radii around yours.',
          };
        }
        return {
          level: 'ok',
          message:
            'About 35 seconds at 0.75 times the seeing, against 80 at the opening radius: less than half. A smaller circle holds less sky, until it starts to cut away the star itself. This is the best of the control’s quarter steps for this star, this sky and a point-source circle; it is not a general optimum, and a brighter star, a read-limited plan or a different seeing moves it.',
        };
      },
      tool: EXP({ setup: 3, mag: 23, exposures: 2 }),
    },
    {
      sid: 'predict-the-moon',
      type: 'predict',
      reveal: 'two-magnitudes-brighter',
      title: 'A brighter sky',
      body: `A bright Moon makes the sky brighter. Suppose the sky were <strong>2
             magnitudes</strong> brighter. Do not set the control yet.`,
      prompt:
        'The exposure for the same star and signal-to-noise will be&hellip;',
      options: [
        'The same: the star has not changed',
        'About 2.5 times longer, because 2 magnitudes is a factor of 2.5',
        'A little less than the factor by which the sky’s light grew: nearly as much as the sky, not as little as its square root',
        'About 2.5 times longer, because noise grows as the square root of the sky',
      ],
      answer: 2,
      hints: [
        'Say what happens to the star’s signal, and to the noise, when the exposure is doubled.',
      ],
      because:
        'About 5.6 times longer, a little less than the 6.3 times as much sky light. The signal grows as the time and the noise as its square root, so to keep the ratio the time must grow as the sky’s light; the star’s own photons and the read noise do not grow, which is the small difference.',
      tool: EXP({ setup: 3, mag: 23, exposures: 2 }),
    },
    {
      sid: 'two-magnitudes-brighter',
      type: 'measure',
      title: 'Two magnitudes of Moon',
      body: `Take the total exposure on the dark sky, then set <strong>Sky brighter by</strong>
             to <strong>2</strong> magnitudes and take the new total exposure. The instrument
             divides the second by the first. Compare the result with the factor you chose.`,
      fields: [
        {
          id: 'dark',
          label: 'Total exposure, dark sky',
          unit: 's',
          want: '79.8',
          source: { tool: 'exposure' },
        },
        {
          id: 'moon',
          label: 'Total exposure, sky 2 mag brighter',
          unit: 's',
          want: '443',
          source: { tool: 'exposure' },
        },
        {
          id: 'ratio',
          label: 'Times longer',
          unit: '',
          compute: v => v.moon / v.dark,
          decimals: 2,
        },
      ],
      validate: v => {
        if (![v.dark, v.moon].every(Number.isFinite)) return null;
        if (near(v.dark, 79.84, 1.5) && near(v.moon, 443.2, 8)) {
          return {
            level: 'ok',
            message:
              '443 seconds against 80: 5.6 times longer, for 6.3 times the sky’s light. The sky’s share of the noise went from 87 to 99 percent, so the exposure is now almost entirely paying for the sky.',
          };
        }
        return {
          level: 'error',
          message:
            'Take the dark-sky exposure with the sky brighter by 0, then set the sky brighter by 2 magnitudes with the rest unchanged and take “Total exposure”: about 80 and 443 seconds.',
        };
      },
      tool: EXP({ setup: 3, mag: 23, exposures: 2 }),
    },
    {
      sid: 'three-magnitudes-brighter',
      type: 'question',
      kind: 'numeric',
      title: 'Three magnitudes',
      body: `Set <strong>Sky brighter by</strong> to <strong>3</strong>, the sky of a place
             16 times brighter than a dark site, and read the total exposure.`,
      prompt:
        'How many times longer is the exposure than on the dark sky (79.8 seconds)?',
      unit: '',
      answer: 13.84,
      tolerance: 0.5,
      hints: ['Divide the new total exposure by 79.8.'],
      worked:
        '1105 ÷ 79.8 = 13.8, for 15.8 times the sky’s light. Each magnitude of sky costs about 2.5 times the exposure: the star is the same, the plan is 18 minutes instead of 80 seconds.',
      feedback: {
        close: 'Close. New total exposure ÷ 79.8.',
        'wrong-order-of-magnitude': 'More than ten times, less than a hundred.',
        off: 'exposure at 3 magnitudes brighter ÷ exposure at the dark sky.',
      },
      tool: EXP({ setup: 3, mag: 23, exposures: 2, moon: 3 }),
    },
    {
      sid: 'time-follows-the-sky',
      type: 'question',
      kind: 'choice',
      title: 'Why the exposure follows the sky’s light',
      body: `A student says: “The noise only grows as the square root of the sky’s photons,
             so a sky 16 times brighter should cost only 4 times the exposure.”`,
      prompt: 'What is wrong with that?',
      options: [
        'Nothing: the exposure grows as the square root of the sky',
        'The noise does grow as the square root, but the signal grows only as the time, so to keep the signal-to-noise the exposure must grow as the sky’s light itself',
        'The sky’s light grows as the square of the magnitude',
        'The detector saturates at four times the exposure',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'sqrt',
          option: 0,
          say: 'The square root is in the noise. The signal-to-noise is the signal over the noise, and the signal grows as the time, so the time needed goes as the noise squared, which is the sky’s light.',
        },
      ],
      hints: [
        'Write the signal-to-noise as the star’s electrons over the square root of the sky’s: how does each depend on the exposure t?',
      ],
      because:
        'Signal ∝ t and noise ∝ √(sky · t), so the signal-to-noise ∝ √t · (star ÷ √sky), and the exposure for a fixed value ∝ the sky’s light. The measured 13.8 against the 15.8 is the star’s own photons and the read noise, which do not scale with the sky.',
      tool: EXP({ setup: 3, mag: 23, exposures: 2, moon: 3 }),
    },
    {
      sid: 'predict-the-moon-cost',
      type: 'predict',
      reveal: 'the-moon-on-two-stars',
      title: 'Which star pays for the Moon?',
      body: `On the 1.0 m telescope, a bright Moon makes the sky <strong>3 magnitudes</strong>
             brighter. Two stars are to be measured to the same signal-to-noise of 20: a faint one
             (magnitude 20) and a bright one (magnitude 17). Do not set anything yet.`,
      prompt: 'The Moon will lengthen the exposure…',
      options: [
        'Of the faint star much more than of the bright one',
        'Of the bright star much more than of the faint one, because it is brighter',
        'Of both stars by the same factor, because the sky is the same for both',
        'Of neither star: the Moon changes the sky, not the stars',
      ],
      answer: 0,
      hints: [
        'In each exposure, compare the star’s own light with the sky’s light in the same circle.',
      ],
      because:
        'Of the faint star. A faint star’s signal is a small bump on the sky, so its noise is the sky’s and a brighter sky costs it nearly in full; a bright star’s noise is mostly its own light, so the sky is a small term even when it is much brighter.',
    },
    {
      sid: 'the-moon-on-two-stars',
      type: 'measure',
      title: 'When the Moon does not matter',
      body: `Choose <strong>Las Cumbres 1.0 m, V</strong>, one exposure, a target of
             <strong>20</strong>. For a star of magnitude <strong>20</strong> and for one of
             magnitude <strong>17</strong>, take the total exposure on the dark sky and with the
             sky <strong>3 magnitudes</strong> brighter. The instrument divides each pair. Set
             your choice beside the two ratios.`,
      fields: [
        {
          id: 'f0',
          label: 'Magnitude 20, dark sky',
          unit: 's',
          want: '43.1',
          source: { tool: 'exposure' },
        },
        {
          id: 'f3',
          label: 'Magnitude 20, sky 3 mag brighter',
          unit: 's',
          want: '204',
          source: { tool: 'exposure' },
        },
        {
          id: 'b0',
          label: 'Magnitude 17, dark sky',
          unit: 's',
          want: '2.3',
          source: { tool: 'exposure' },
        },
        {
          id: 'b3',
          label: 'Magnitude 17, sky 3 mag brighter',
          unit: 's',
          want: '2.7',
          source: { tool: 'exposure' },
        },
        {
          id: 'faintRatio',
          label: 'Faint star: times longer',
          unit: '',
          compute: v => v.f3 / v.f0,
          decimals: 1,
        },
        {
          id: 'brightRatio',
          label: 'Bright star: times longer',
          unit: '',
          compute: v => v.b3 / v.b0,
          decimals: 1,
        },
      ],
      validate: v => {
        if (![v.f0, v.f3, v.b0, v.b3].every(Number.isFinite)) return null;
        if (
          near(v.f0, 43.07, 1.5) &&
          near(v.f3, 203.8, 6) &&
          near(v.b0, 2.26, 0.15) &&
          near(v.b3, 2.72, 0.15)
        ) {
          return {
            level: 'ok',
            message:
              'The faint star’s exposure grows 4.7 times (43 to 204 seconds); the bright one’s grows 1.2 times (2.3 to 2.7 seconds). For a bright star the exposure is set by its own light and the camera’s read noise, and the sky is a small term even when it is 16 times brighter. A faint-source program asks for a dark night; a bright-star program can observe under the Moon.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose “Las Cumbres 1.0 m, V”, one exposure, a target of 20 and take “Total exposure” for each of the four cases (magnitude 20 and 17; sky brighter by 0 and 3).',
        };
      },
      tool: EXP({ setup: 1, mag: 20 }),
    },
    {
      sid: 'sky-in-g-and-i',
      type: 'question',
      kind: 'numeric',
      title: 'The sky is brighter in the red',
      body: `The air’s own glow is stronger at longer wavelengths. Choose <strong>Rubin, g</strong>
             and then <strong>Rubin, i</strong>, and read the sky’s brightness, in magnitudes per
             square arcsecond, in the row “From the instrument library” for each.`,
      prompt:
        'How many times more light does a square arcsecond of sky give in i than in g?',
      unit: '',
      answer: 5.15,
      tolerance: 0.15,
      hints: [
        'The brighter sky has the smaller magnitude. Turn the difference of the two readings into a ratio of light.',
      ],
      worked:
        'The library states 22.26 in g and 20.48 in i (the dark-sky model of the reference design): 10^(0.4 × (22.26 − 20.48)) = 10^0.712 = 5.15. The same star costs more exposure in i than in g not only because the filters differ, but because the sky behind it is five times brighter.',
      feedback: {
        close: 'Close. The brighter sky has the smaller magnitude.',
        'wrong-order-of-magnitude': 'A factor of about five.',
        off: '10 to the power 0.4 times the difference of the two magnitudes.',
      },
      tool: EXP({ setup: 3, mag: 23, exposures: 2 }),
    },
    {
      sid: 'a-sky-the-library-does-not-have',
      type: 'question',
      kind: 'short',
      reflect: true,
      title: 'A sky the library does not have',
      body: `The library holds three dark sites and no city. The “sky brighter by” control is
             an exercise offset, not a measurement: the real light of a Moon depends on its
             phase, its height and how far it is from the target, and none of that is
             modeled.`,
      prompt:
        'If your campus sky were three magnitudes brighter than a dark site, what would you change about an observing plan, and what would you have to measure first?',
    },
    {
      sid: 'what-you-worked-out',
      type: 'read',
      title: 'What you worked out',
      body: `On Rubin’s dark sky (21.2 magnitudes per square arcsecond) the sky inside a
             star’s aperture is as bright as a star of magnitude 20, sixteen times a
             magnitude-23 star. A plan for it took 80 seconds, and narrowing the aperture to
             0.75 times the seeing cut it to 35. A sky 2 magnitudes brighter cost 5.6 times the exposure and one 3 magnitudes
             brighter 13.8 times, because the exposure follows the sky’s light and not its
             square root. A bright star hardly cares (1.2 times); a faint one pays in full
             (4.7 times). And the sky is five times brighter in i than in g.
             \n\nThe numbers are a model: dark sites, a stated offset for a brighter sky, no
             moonlight geometry. A real night adds the Moon’s phase and position, clouds and
             twilight, and an observer measures the sky in the frame rather than trusting a
             table.`,
      tool: EXP({ setup: 3, mag: 23, exposures: 2 }),
    },
  ],
};

export const THE_SKY_BACKGROUND_DEEPER = {
  id: 'the-sky-background',
  steps: [
    {
      sid: 'choose-the-night',
      after: 'time-follows-the-sky',
      depth: 'quantitative',
      decides:
        'Which night to observe a faint-source program on, judged from the hours of dark and the hours the Moon is up in it, and why the nights with the Moon up are given up.',
      type: 'question',
      kind: 'choice',
      title: 'Choosing the night',
      body: `A faint-source program needs 8 hours of astronomical dark with no Moon up, at a
             site at latitude 30° north in January 2025. The night planner shows the hours of dark
             and the hours the Moon is up in it. Set <strong>Date (noon UT)</strong> to 2025-01-13,
             2025-01-21 and 2025-01-29 in turn, and read <strong>Astronomical dark</strong> and
             <strong>Hours the Moon is up in the dark</strong> for each.`,
      prompt: 'Which night gives the program its 8 hours, and why?',
      options: [
        '13 January (full Moon): the Moon lights the whole night, and more light is better for faint sources',
        '21 January (about half the Moon lit): the Moon is up for part of the dark, and the program only needs the rest',
        '29 January (new Moon): the Moon is not up at any time in the dark, so the sky is at its darkest for all of it',
        'Any of them: the Moon changes the sky, not the star, so the exposure is the same',
      ],
      answer: 2,
      misconceptions: [
        {
          id: 'more-light',
          option: 0,
          say: 'The Moon’s light is sky, and the sky is the noise for a faint source: a full Moon is the worst night for it, not the best.',
        },
        {
          id: 'half-moon',
          option: 1,
          say: 'Subtract the hours the Moon is up from the hours of dark: what is left is under 8, so the program is short of its time.',
        },
        {
          id: 'same',
          option: 3,
          say: 'The star does not change but the sky behind it does, and the previous steps showed a faint star’s exposure growing with the sky’s light.',
        },
      ],
      hints: [
        'For each night, subtract the hours the Moon is up from the hours of dark.',
      ],
      because:
        '29 January: no hours of Moon in 10.5 hours of dark. On 21 January the Moon is up about 5 of 10.7 hours, leaving under 6 without it, and on 13 January it is up all of the dark (10.8 of 10.8 hours). A bright-star program could use the full Moon, which the previous steps showed costs it little.',
      tool: NIGHT({ day: 12 }),
    },
  ],
};

// -----------------------------------------------------------------------------
// 3. Coordinates and time at depth
// -----------------------------------------------------------------------------
export const COORDINATES_AND_TIME = {
  id: 'coordinates-and-time',
  thumbnail: 'images/investigations/coordinates-and-time.webp',
  title: 'Coordinates and Time at Depth',
  subtitle:
    'Sidereal time and the hour angle, the minute a star crosses the meridian, and what precession does to a catalog position',
  duration: '8-14 min',
  level: 'Majors and upper-level astronomy',
  audience: 'intro',
  textbook: { chapter: 2, section: null },
  courseLevel: 'majors',
  mathematics: 'algebra',
  prerequisites: ['the-turning-sky'],
  tags: ['observing'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  depths: ['core', 'quantitative'],
  retired: {
    'a-day-that-is-short': {
      to: 'the-short-day',
      release: '3.1',
      was: {
        en: 'Turn 23 h 56 min 4.09 s into seconds and give, in seconds, how much shorter a sidereal day is than a solar day of 86,400 s (about 235.9).',
        es: 'Convierte 23 h 56 min 4,09 s en segundos y da, en segundos, cuánto más corto es un día sidéreo que un día solar de 86 400 s (cerca de 235,9).',
      },
    },
    'from-sidereal-time-to-crossing': {
      to: 'compute-the-crossing',
      release: '3.1',
      was: {
        en: 'Type the panel’s sidereal time at midnight (6.792 h) and Sirius’s right ascension (6.752 h); the instrument gives the crossing, about 717.6 minutes after noon.',
        es: 'Escribe el tiempo sidéreo a medianoche del panel (6,792 h) y la ascensión recta de Sirio (6,752 h); el instrumento da el cruce, cerca de 717,6 minutos tras el mediodía.',
      },
    },
    'the-panel-is-later': {
      to: 'the-gap-to-the-panel',
      release: '3.1',
      was: {
        en: 'Give by how many minutes the panel’s crossing (718.7) is later than the one computed from the catalog (717.6): about 1.1.',
        es: 'Da cuántos minutos más tarde es el cruce del panel (718,7) que el calculado con el catálogo (717,6): cerca de 1,1.',
      },
    },
    'ra-shift': {
      to: 'years-to-half-the-frame',
      release: '3.1',
      was: {
        en: 'Give the change in Sirius’s right ascension over 25 years from the first-order formula, in seconds of time (about 67.1).',
        es: 'Da el cambio de la ascensión recta de Sirio en 25 años con la fórmula de primer orden, en segundos de tiempo (cerca de 67,1).',
      },
    },
    'dec-shift': {
      to: 'years-to-half-the-frame',
      release: '3.1',
      was: {
        en: 'Give the change in Sirius’s declination over 25 years from the first-order formula, in arcseconds with its sign (about −99.5).',
        es: 'Da el cambio de la declinación de Sirio en 25 años con la fórmula de primer orden, en segundos de arco con su signo (cerca de −99,5).',
      },
    },
    'pointing-in-pixels': {
      to: 'will-it-be-on-the-frame',
      release: '3.1',
      was: {
        en: 'Divide the declination shift (99.5 arcseconds) by the 0.389 arcsecond pixel: about 256 pixels.',
        es: 'Divide el cambio de declinación (99,5 segundos de arco) entre el píxel de 0,389 segundos de arco: cerca de 256 píxeles.',
      },
    },
  },
  objectives: [
    'Say why the sky comes ahead of the clock by 3 minutes 56 seconds a day, and measure it from the meridian crossings of a star',
    'Find the time a star crosses the meridian from the sidereal time at midnight and the star’s right ascension, and the hour angle at any clock time',
    'Say why a catalog position carries an epoch, and find the shift precession makes to a position over 25 years in right ascension and declination',
    'Say what an uncorrected catalog position does to where a telescope points, in arcseconds and in pixels',
  ],
  steps: [
    {
      sid: 'two-clocks',
      type: 'read',
      title: 'Two clocks',
      body: `A day on the clock is the time the Sun takes to come back to the same place in
             the sky. The stars come back sooner, because in that time the Earth has also moved
             a degree along its orbit: a <strong>sidereal day</strong> is the time the stars
             take to return, <strong>23 hours 56 minutes 4.09 seconds</strong> of clock time.
             Observatories keep both. The <strong>sidereal time</strong> at a place is the
             right ascension that is on its meridian now.
             \n\nThe <strong>turning sky</strong> panel from the survey investigation
             <em>The Turning Sky</em> gives, for a star and a night, the sidereal time at the
             midnight that ends the date, and when the star rises, crosses the meridian and
             sets. Every number is computed from the Sky Lab kernel, a model of the sky and not
             an observation.`,
      tool: TURN(),
    },
    {
      sid: 'earlier-each-night',
      type: 'measure',
      title: 'Measuring the gain from the sky',
      body: `Choose <strong>Sirius</strong> at latitude 40°. Press <strong>Take reading</strong>
             beside each field while the panel’s <strong>Crosses the meridian</strong> row shows the
             crossing on the first night (<strong>0</strong> nights from 2025-01-01) and thirty
             nights later. The instrument divides the difference by 30.`,
      fields: [
        {
          id: 't0',
          label: 'Crossing, night 0',
          unit: 'min',
          want: '718.7',
          source: { tool: 'transit' },
        },
        {
          id: 't30',
          label: 'Crossing, night 30',
          unit: 'min',
          want: '600.8',
          source: { tool: 'transit' },
        },
        {
          id: 'gain',
          label: 'Earlier each night',
          unit: 'min',
          compute: v => (v.t0 - v.t30) / 30,
          decimals: 2,
        },
      ],
      validate: v => {
        if (![v.t0, v.t30].every(Number.isFinite)) return null;
        if (near(v.t0, 718.7, 0.6) && near(v.t30, 600.8, 0.6)) {
          return {
            level: 'ok',
            message:
              '117.9 minutes over 30 nights, 3.93 minutes a night: 3 minutes 56 seconds, the figure of the sidereal day. The panel finds it from the sky’s turning, with no clock in the sum.',
          };
        }
        return {
          level: 'error',
          message:
            'Set the star to Sirius and the latitude to 40, then take the “Crosses the meridian” row (minutes after noon) at 0 and at 30 nights.',
        };
      },
      tool: TURN(),
    },
    {
      sid: 'the-short-day',
      type: 'read',
      title: 'A day that is short',
      body: `The gain you measured is the sidereal day showing in the sky. A solar day is 24
             hours, 86,400 seconds; a sidereal day is 23 hours 56 minutes 4.09 seconds,
             86,164.09 seconds, which is 235.9 seconds shorter, or 3 minutes 55.9 seconds. A
             star that crosses the meridian at one clock time crosses 3 minutes 56 seconds
             earlier the next night, and the panel found it from the sky alone.`,
      tool: TURN(),
    },
    {
      sid: 'compute-the-crossing',
      type: 'measure',
      title: 'When does it cross? Work it out',
      body: `A star crosses the meridian when the sidereal time equals its right ascension, and
             the sidereal time runs 1.0027379 hours for each hour of clock. So the star
             crosses, in clock hours, the difference of the two divided by 1.0027379 away from
             the midnight that ends the date: before midnight when the right ascension is the
             smaller. Midnight is 720 minutes after noon.
             \n\nChoose a <strong>star</strong> and a number of <strong>nights</strong> on the panel.
             Press <strong>Take reading</strong> for the sidereal time at midnight and for the
             star’s right ascension, then work out the crossing yourself and type it, in minutes
             after noon. The panel prints a crossing of its own in another row; this step is
             about yours.`,
      fields: [
        {
          id: 'lst',
          label: 'Sidereal time at midnight',
          unit: 'h',
          source: { tool: 'lst' },
        },
        {
          id: 'ra',
          label: 'Right ascension of the star',
          unit: 'h',
          source: { tool: 'ra' },
        },
        {
          id: 'cross',
          label: 'Your crossing, minutes after noon',
          unit: 'min',
        },
      ],
      validate: v => {
        if (![v.lst, v.ra, v.cross].every(Number.isFinite)) return null;
        let d = (v.lst - v.ra) % 24;
        if (d > 12) d -= 24;
        if (d < -12) d += 24;
        const mine = 720 - (60 * d) / 1.0027379;
        const off = Math.abs(v.cross - mine);
        if (off <= 0.6) {
          return {
            level: 'ok',
            message:
              'That follows from your two readings. A telescope’s control system does exactly this arithmetic to know what is on the meridian. The panel’s own crossing row is a different number for the same star: the next step finds by how much.',
          };
        }
        if (off <= 4) {
          return {
            level: 'error',
            message:
              'Close, but not what the two readings give. If you copied the panel’s own crossing row, that is the panel’s number for where the star is on the date; this step asks for the crossing the sidereal time and the catalog right ascension give.',
          };
        }
        return {
          level: 'error',
          message:
            'Work it out from your two readings: how many clock hours from midnight until the sidereal time equals the right ascension, then to minutes after noon. Mind the sign: before midnight is fewer than 720.',
        };
      },
      tool: TURN(),
    },
    {
      sid: 'the-gap-to-the-panel',
      type: 'measure',
      title: 'Your crossing against the panel’s',
      body: `Keep the same star and night. Press <strong>Take reading</strong> for the panel’s
             <strong>Crosses the meridian</strong> row, and type the crossing you worked out in
             the last step. The instrument subtracts.`,
      fields: [
        {
          id: 'panel',
          label: 'The panel’s crossing',
          unit: 'min',
          source: { tool: 'transit' },
        },
        { id: 'mine', label: 'Your crossing', unit: 'min' },
        {
          id: 'gap',
          label: 'The panel is later by',
          unit: 'min',
          compute: v => v.panel - v.mine,
          decimals: 1,
        },
      ],
      validate: v => {
        if (![v.panel, v.mine].every(Number.isFinite)) return null;
        const gap = v.panel - v.mine;
        if (Math.abs(gap) > 8) {
          return {
            level: 'error',
            message:
              'The two should be within a few minutes. Check that both are for the same star and night, and that yours is the crossing you worked out in minutes after noon.',
          };
        }
        if (Math.abs(gap) < 0.15) {
          return {
            level: 'error',
            message:
              'No gap: yours is the panel’s own number. Use the crossing you worked out from the sidereal time and the right ascension.',
          };
        }
        return {
          level: 'ok',
          message:
            'The panel crosses the star a little later than the catalog arithmetic says (about 1.1 minutes for Sirius on the first night). The catalog’s right ascension is for a fixed reference, J2000.0; the panel crosses the star where it is on the date. The next step says why the two differ.',
        };
      },
      tool: TURN(),
    },
    {
      sid: 'why-later',
      type: 'question',
      kind: 'choice',
      title: 'Why the panel is later',
      body: `The catalog gives each star’s right ascension for a fixed reference, the equator and
             equinox of the year 2000 (J2000.0). Your crossing used that number. The panel’s
             crossing is later than yours by the gap you found: for Sirius, 1.1 minutes.`,
      prompt: 'What is the main reason?',
      options: [
        'The panel’s clock runs slow',
        'The Earth’s axis precesses: the equator and equinox the catalog refers to (J2000.0) have moved, so the star’s right ascension of date is larger by about a minute of time',
        'Sirius is moving through space so fast that its right ascension grows by a minute in 25 years',
        'Refraction lifts the star so it crosses later',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'proper-motion',
          option: 2,
          say: 'Sirius’s own motion changes its position by about 1.3 arcseconds a year, about a second of time over 25 years: the minute is precession, which moves every star.',
        },
        {
          id: 'refraction',
          option: 3,
          say: 'Refraction changes the apparent height of a star, not the time it is on the meridian: a star on the meridian has no refraction in azimuth.',
        },
      ],
      hints: [
        'The catalog’s coordinates have an epoch. What does the Earth’s axis do over 25 years?',
      ],
      because:
        'Precession: the Earth’s axis traces a cone in 25,800 years, moving the equinox along the equator by 50 arcseconds a year, so every right ascension grows, by about 3 seconds of time a year near the equator. In 25 years that is a minute: the panel uses the star’s place for the night, the catalog’s number is for 2000.',
      tool: TURN(),
    },
    {
      sid: 'in-your-words',
      type: 'question',
      kind: 'short',
      reflect: true,
      title: 'In your own words',
      body: `You have found the same thing two ways: a star comes 3 minutes 56 seconds
             earlier each night, and the sidereal time at midnight rises by about 3.9
             minutes of clock each day.`,
      prompt:
        'Explain, as you would to a friend, why the stars rise earlier each night, and what the sidereal time of a place tells an observer.',
    },
    {
      sid: 'what-you-worked-out',
      type: 'read',
      title: 'What you worked out',
      body: `A sidereal day is 235.9 seconds short of a solar day, which the panel showed as
             3.93 minutes earlier each night for Sirius. From the sidereal time at midnight
             and the right ascension of a star you chose, you worked out the minute it crosses
             the meridian, and found that the panel’s crossing is later by about a minute
             because a catalog position carries an epoch: the right ascension of date has moved
             since 2000. A telescope’s pointing model does this arithmetic for every target.
             \n\nThe panel is a model of the sky, computed from the Sky Lab kernel. It uses
             the star’s apparent place, with precession, nutation and aberration; this
             investigation separated the first, the largest, and left the others for
             a deeper look.`,
      tool: TURN(),
    },
  ],
};

export const COORDINATES_AND_TIME_DEEPER = {
  id: 'coordinates-and-time',
  steps: [
    {
      sid: 'will-it-be-on-the-frame',
      after: 'why-later',
      depth: 'quantitative',
      type: 'predict',
      reveal: 'years-to-half-the-frame',
      title: 'Will the star still be on the frame?',
      body: `A telescope is pointed at Sirius with its J2000.0 catalog position and no
             precession correction. The camera on the 1.0 m telescope sees a field
             26.5 arcminutes wide, and the panel’s date is 25 years after J2000.0. Do not
             work it out yet.`,
      prompt:
        'Pointed at the catalog position, after 25 years the star will be…',
      options: [
        'Near the centre of the frame: the shift is a few arcseconds',
        'On the frame, but out toward its edge',
        'Off the frame altogether',
        'Impossible to say without the star’s own motion',
      ],
      answer: 2,
      misconceptions: [
        {
          id: 'small',
          option: 0,
          say: 'A shift of a few arcseconds would be a few pixels, and precession is not that small: it moves every right ascension by a minute of time in a quarter of a century.',
        },
        {
          id: 'proper-motion',
          option: 3,
          say: 'Sirius’s own motion is about 1.3 arcseconds a year and is a small part of this; precession moves every star, by an amount fixed by where it is on the sky.',
        },
      ],
      hints: [
        'Compare the width of the frame with how far the catalog right ascension has moved in 25 years, which the minute you found already measures.',
      ],
      because:
        'The star has left the frame. In 25 years Sirius’s right ascension has moved by about 67 seconds of time, which is 16 arcminutes on the sky at this declination: more than half the frame’s 26.5 arcminutes, so the catalog position points somewhere the star no longer is. Pointing models always apply precession.',
    },
    {
      sid: 'years-to-half-the-frame',
      after: 'will-it-be-on-the-frame',
      depth: 'quantitative',
      type: 'question',
      kind: 'numeric',
      title: 'How long until the catalog position is off by half the frame?',
      body: `To first order, precession changes a position each year by <em>m</em> +
             <em>n</em> sin α tan δ seconds of time in right ascension, with <em>m</em> = 3.075 s
             and <em>n</em> = 1.336 s, and by 20.04 cos α arcseconds in declination. Sirius is at
             α = 101.29° (6.752 h) and δ = −16.72°. A second of time in right ascension is 15
             arcseconds on the equator, and 15 cos δ on the sky at this declination.
             \n\nThe camera’s field is 26.5 arcminutes wide. A telescope pointed with the
             catalog position loses the star when it is more than half of that from the centre.`,
      prompt:
        'After how many years is the catalog position off by half the frame (13.25 arcminutes)?',
      unit: 'years',
      answer: 20.5,
      tolerance: 0.6,
      misconceptions: [
        {
          id: 'no-cos-dec',
          equals: 19.7,
          say: 'A second of time in right ascension is 15 arcseconds on the equator, but on the sky it is 15 cos δ: the lines of right ascension crowd together away from the equator.',
        },
        {
          id: 'arcsec-as-seconds',
          equals: 296,
          say: 'The shift in right ascension is in seconds of time and the frame in arcminutes; turn one into the other (a second of time is 15 arcseconds) before you divide.',
        },
      ],
      hints: [
        'Turn each yearly shift into arcseconds on the sky, add the two as the sides of a right triangle, and divide the half-frame, in arcseconds, by that.',
      ],
      worked:
        'Right ascension: 3.075 + 1.336 × 0.9806 × (−0.3008) = 2.681 s a year, × 15 × cos(−16.72°) = 38.5 arcseconds on the sky. Declination: 20.04 × (−0.196) = −3.9 arcseconds. Together 38.7 arcseconds a year, so 795 arcseconds (13.25 arcminutes) take 20.5 years. The kernel’s rigorous precession gives 38.8 arcseconds a year, the same to the precision of the answer. The panel’s date is 25 years out: the star is already off the frame.',
      feedback: {
        close:
          'Close. The half-frame in arcseconds over the yearly shift on the sky.',
        'wrong-order-of-magnitude':
          'Tens of years, not a handful or thousands.',
        off: 'The half-frame in arcseconds divided by the yearly shift on the sky, with both parts of the shift.',
      },
      tool: TURN(),
    },
  ],
};

// 4. A night at the telescope, end to end
// -----------------------------------------------------------------------------
/** The strategy planner on its stated defaults: a fortnight of nights with a weather chain. */
const PLAN14 = () => ({ id: 'strategy-plan', values: {} });
/** The exposure planner as the night uses it: a 19th-magnitude star on the 1.0 m telescope at airmass 1.1. */
const NIGHT_EXP = (values = {}) =>
  EXP({ setup: 1, mag: 19, target: 50, exposures: 1, airmass: 1.1, ...values });

export const A_NIGHT_AT_THE_TELESCOPE = {
  id: 'a-night-at-the-telescope',
  thumbnail: 'images/investigations/a-night-at-the-telescope.webp',
  title: 'A Night at the Telescope, End to End',
  subtitle:
    'Plan, expose, calibrate, measure and report one star, with a prepared plan: five stations, each with the number it hands to the next',
  duration: '15-25 min',
  level: 'Majors and upper-level astronomy',
  audience: 'intro',
  textbook: { chapter: 6, section: null },
  courseLevel: 'majors',
  mathematics: 'algebra',
  prerequisites: ['plan-an-exposure', 'counts-to-magnitudes'],
  tags: ['observing'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  depths: ['core', 'quantitative'],
  retired: {
    'station-measure': {
      to: 'take-your-frame',
      release: '3.1',
      was: {
        en: 'Return to the prepared plan (magnitude 19, signal-to-noise 50, one exposure, airmass 1.1) and type the predicted and the measured signal-to-noise of its frame (about 49.5 and 49.9).',
        es: 'Vuelve al plan preparado (magnitud 19, señal a ruido 50, una exposición, masa de aire 1,1) y escribe la señal a ruido predicha y la medida de su imagen (cerca de 49,5 y 49,9).',
      },
    },
    'station-report': {
      to: 'take-your-frame',
      release: '3.1',
      was: {
        en: 'Combine 0.0217 magnitude from the star’s photons with the calibration’s 0.008 in quadrature: about 0.0231 magnitude.',
        es: 'Combina 0,0217 magnitudes de los fotones de la estrella con los 0,008 de la calibración en cuadratura: cerca de 0,0231 magnitudes.',
      },
    },
  },
  objectives: [
    'Follow one observation through its five stations (plan, expose, calibrate, measure, report) and name what each hands to the next',
    'Read the usable hours and the best airmass from a night plan, and say what a plan assumes about the weather',
    'Choose a target and a signal-to-noise goal, plan the exposure, calibrate against standard stars, check a synthetic frame against the prediction, and combine the uncertainties in quadrature',
    'Say which term of the final uncertainty is largest and what would improve the number most',
  ],
  steps: [
    {
      sid: 'five-stations',
      type: 'read',
      title: 'Five stations',
      body: `Can you take one star from a plan to a magnitude you can report, and say how good it
             is? An observation is a chain. A <strong>plan</strong> says when a target is up and
             dark; an <strong>exposure</strong> is long enough to reach a signal-to-noise; a
             <strong>calibration</strong> turns counts into a magnitude; a
             <strong>measurement</strong> reads the counts from the frame; and a
             <strong>report</strong> gives the number with what it is good to. Each station is
             an instrument you have met, and each hands the next station one number.
             \n\nThe first stations run on a prepared night: 2025-01-29 (a new Moon), from a site
             at latitude 30° north, with a star of magnitude 19 on the Las Cumbres 1.0 m
             telescope. Then you choose your own target and signal-to-noise goal and carry them
             to the report. Every frame and every night of standard stars is
             <strong>synthetic</strong>, and the facility’s values are the instrument
             library’s; nobody has observed this. The first station is the night planner.`,
      tool: NIGHT(),
    },
    {
      sid: 'station-when',
      type: 'measure',
      title: 'Station 1: when is it up?',
      body: `The planner stands <strong>Regulus</strong> in for the field’s position. Read
             the <strong>hours of astronomical dark</strong> that night, and for Regulus the
             <strong>hours usable</strong> (above an airmass of 2, in the dark) and the
             <strong>best airmass</strong> it reaches.`,
      fields: [
        {
          id: 'dark',
          label: 'Hours of astronomical dark',
          unit: 'h',
          want: '10.5',
        },
        {
          id: 'usable',
          label: 'Regulus, hours usable',
          unit: 'h',
          want: '8.08',
        },
        {
          id: 'airmass',
          label: 'Regulus, best airmass',
          unit: '',
          want: '1.05',
        },
      ],
      validate: v => {
        if (![v.dark, v.usable, v.airmass].every(Number.isFinite)) return null;
        if (
          near(v.dark, 10.53, 0.15) &&
          near(v.usable, 8.08, 0.15) &&
          near(v.airmass, 1.05, 0.03)
        ) {
          return {
            level: 'ok',
            message:
              '10.5 hours of dark, 8.1 of them with Regulus below an airmass of 2, and 1.05 at best: the plan hands the next station an airmass of about 1.1, which is the one the exposure will use. With the Moon down all night, nothing adds to the sky.',
          };
        }
        return {
          level: 'error',
          message:
            'Set the latitude to 30° and the night to 2025-01-29, then read “Astronomical dark” and the row for Regulus: “hours usable; best airmass”.',
        };
      },
      tool: NIGHT(),
    },
    {
      sid: 'station-weather',
      type: 'question',
      kind: 'numeric',
      title: 'A plan assumes clear nights',
      body: `A plan for one night says nothing about clouds. The <strong>strategy planner</strong>
             of the observing-strategy investigations spreads three visits a night over a
             fortnight and draws the weather from a stated chain (60 percent of nights clear,
             with persistence). Read its <strong>Visits</strong> row: how many visits were
             executed of how many planned.`,
      prompt:
        'What share of the planned visits did the weather take, in percent?',
      unit: '%',
      answer: 42.9,
      tolerance: 1,
      hints: ['Visits lost = planned − executed; divide by planned.'],
      worked:
        '(42 − 24) ÷ 42 = 42.9 percent. The planner draws whole nights lost to a seeded weather chain; the real fraction at a real site is a climate statistic the library does not hold, so the number is an example about plans, not a forecast.',
      feedback: {
        close: 'Close. (planned − executed) ÷ planned, in percent.',
        'wrong-order-of-magnitude': 'Tens of percent, not a few or all.',
        off: 'visits lost ÷ visits planned, × 100.',
      },
      tool: PLAN14(),
    },
    {
      sid: 'predict-the-limit',
      type: 'predict',
      reveal: 'station-expose',
      title: 'Station 2: what limits the exposure?',
      body: `The prepared star is magnitude 19 and the 1.0 m telescope’s dark sky is 22
             magnitudes per square arcsecond. We want a signal-to-noise of 50 in one exposure at
             an airmass of 1.1. Do not read the planner yet.`,
      prompt: 'The largest term of the noise budget will be&hellip;',
      options: [
        'The star’s own photons',
        'The sky’s photons in the aperture',
        'The dark current',
        'The read noise of the camera',
      ],
      answer: 0,
      hints: [
        'Set the star’s brightness beside the sky’s, which is spread over the square arcseconds the star’s aperture holds, and ask which sends more light into the aperture.',
      ],
      because:
        'The star’s own photons, 49 percent, with the read noise 28 and the sky 23. A star this bright against a dark sky is limited by itself, not by the sky as the faintest stars are.',
    },
    {
      sid: 'station-expose',
      type: 'measure',
      title: 'Station 2: how long to expose the prepared star?',
      body: `Use the <strong>exposure planner</strong>: Las Cumbres 1.0 m in V, a brightness of
             <strong>19</strong>, a target signal-to-noise of <strong>50</strong>, one exposure
             and an airmass of <strong>1.1</strong> (the plan’s). Press <strong>Take
             reading</strong> for the <strong>total exposure</strong> and for the percent of the
             noise squared that comes from the <strong>target’s own photons</strong>.`,
      fields: [
        {
          id: 'total',
          label: 'Total exposure',
          unit: 's',
          want: '59.3',
          source: { tool: 'exposure' },
        },
        {
          id: 'source',
          label: 'Share from the target’s photons',
          unit: '%',
          want: '49',
          source: { tool: 'budget-source' },
        },
      ],
      validate: v => {
        if (![v.total, v.source].every(Number.isFinite)) return null;
        if (near(v.total, 59.3, 1.2) && near(v.source, 49.0, 2)) {
          return {
            level: 'ok',
            message:
              'About 59 seconds, with half the noise squared the star’s own. The exposure hands the next station a frame, and the plan a cost of a minute of telescope time. Now the same station with a target and a goal of your own.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose “Las Cumbres 1.0 m, V”, brightness 19, a target of 50, one exposure and an airmass of 1.1, then take “Total exposure” and “Noise budget: the target’s photons”.',
        };
      },
      tool: NIGHT_EXP(),
    },
    {
      sid: 'choose-and-expose',
      type: 'measure',
      title: 'Station 2 again: choose your target and your goal',
      body: `Now the observation is yours. In the <strong>exposure planner</strong> choose a
             <strong>Las Cumbres</strong> telescope in <strong>V</strong> (the standard stars of
             the next station are in V), a <strong>brightness</strong> between 15 and 21 for your
             target, and a <strong>target signal-to-noise</strong> between 20 and 100 as your
             goal, with one exposure and an airmass of 1.1. Faint targets and high goals cost
             exposure time; if the plan cannot be reached in the limit the planner says so and
             shows no exposure.
             \n\nType the brightness and the goal you chose, then press <strong>Take
             reading</strong> for the <strong>total exposure</strong> it asks.`,
      fields: [
        { id: 'mag', label: 'Your target’s brightness', unit: 'mag' },
        { id: 'goal', label: 'Your signal-to-noise goal', unit: '×' },
        {
          id: 'total',
          label: 'Total exposure for your plan',
          unit: 's',
          source: { tool: 'exposure' },
        },
      ],
      validate: v => {
        if (![v.mag, v.goal, v.total].every(Number.isFinite)) return null;
        if (v.mag < 15 || v.mag > 21)
          return {
            level: 'error',
            message:
              'Choose a brightness between 15 and 21 so the star can be calibrated against the standards of the next station.',
          };
        if (v.goal < 20 || v.goal > 100)
          return {
            level: 'error',
            message:
              'Choose a goal between 20 and 100: the chain below is built on goals the frame can check.',
          };
        if (v.total <= 0)
          return {
            level: 'error',
            message:
              'Take the total exposure from the planner row once your plan is set.',
          };
        return {
          level: 'ok',
          message:
            'Your plan is set: the exposure above is the cost of your goal on your star. The calibration comes next; then a frame of exactly your plan tests it against the goal.',
        };
      },
      tool: {
        ...EXP({ setup: 3, mag: 24, target: 20, exposures: 2, airmass: 1 }),
      },
    },
    {
      sid: 'station-calibrate',
      type: 'measure',
      title: 'Station 3: what is a count worth?',
      body: `The <strong>calibration</strong> panel is a synthetic night of standard stars
             whose magnitudes are known: it fits the zero point, the extinction of the air and
             a color term to them, and says what the night leaves unknown about a target.
             Read the <strong>zero point at airmass 1</strong>, the <strong>extinction</strong>
             and the one-sigma uncertainty of the <strong>calibrated magnitude of the target
             star</strong>. The panel’s instrument is its own synthetic one; what carries
             over to the chain is the size of the uncertainty a night of fourteen standards
             leaves.`,
      fields: [
        {
          id: 'z',
          label: 'Zero point at airmass 1',
          unit: 'mag',
          want: '24.803',
        },
        {
          id: 'k',
          label: 'Extinction of the air, k',
          unit: 'mag/airmass',
          want: '0.213',
        },
        {
          id: 'sigma',
          label: 'Uncertainty of the calibrated target',
          unit: 'mag',
          want: '0.008',
        },
      ],
      validate: v => {
        if (![v.z, v.k, v.sigma].every(Number.isFinite)) return null;
        if (
          near(v.z, 24.803, 0.01) &&
          near(v.k, 0.213, 0.01) &&
          near(v.sigma, 0.008, 0.0015)
        ) {
          return {
            level: 'ok',
            message:
              'A zero point of 24.803 and an extinction of 0.213 magnitudes per airmass, each to three thousandths, and a calibrated target good to 0.008 magnitude. The calibration station hands the report one uncertainty: 0.008.',
          };
        }
        return {
          level: 'error',
          message:
            'On the clear night read “Zero point at airmass 1”, “Extinction of the air” and the “±” after the calibrated magnitude in “Target star”.',
        };
      },
      tool: CAL(),
    },
    {
      sid: 'predict-the-measure',
      type: 'predict',
      kind: 'estimate',
      unit: '×',
      range: true,
      reveal: 'which-term-dominates',
      title: 'What your frame will measure',
      body: `A synthetic frame of exactly your plan comes with the planner, and aperture
             photometry will measure its signal-to-noise. The planner is not shown on this step:
             estimate first.
             \n\nGive a range you would bet the measured value falls in, given your goal.`,
      prompt: 'The signal-to-noise measured on your frame will be between',
    },
    {
      sid: 'take-your-frame',
      type: 'measure',
      title: 'Stations 4 and 5: your frame, and your number',
      body: `Set the planner back to your plan: the same Las Cumbres telescope in V, brightness,
             goal, one exposure and an airmass of 1.1. Press <strong>Take reading</strong> for the
             signal-to-noise <strong>predicted</strong> for the frame’s aperture and the
             <strong>measured</strong> one. Type your goal and the calibration’s uncertainty
             you read at station 3. The instrument turns the predicted signal-to-noise into the
             star’s photon uncertainty in magnitudes (1.0857 ÷ the signal-to-noise) and adds the
             calibration in quadrature, the root of the sum of the squares.`,
      fields: [
        { id: 'goal', label: 'Your signal-to-noise goal', unit: '×' },
        {
          id: 'pred',
          label: 'Predicted signal-to-noise',
          unit: '×',
          source: { tool: 'frame' },
        },
        {
          id: 'meas',
          label: 'Measured signal-to-noise',
          unit: '×',
          source: { tool: 'measured' },
        },
        {
          id: 'sigcal',
          label: 'Calibration uncertainty (station 3)',
          unit: 'mag',
        },
        {
          id: 'photon',
          label: 'The star’s photon uncertainty',
          unit: 'mag',
          compute: v => 1.0857 / v.pred,
          decimals: 4,
        },
        {
          id: 'total',
          label: 'Total one-sigma uncertainty of the report',
          unit: 'mag',
          compute: v => Math.hypot(1.0857 / v.pred, v.sigcal),
          decimals: 4,
        },
      ],
      validate: v => {
        if (![v.goal, v.pred, v.meas, v.sigcal].every(Number.isFinite))
          return null;
        if (
          near(v.pred, v.goal, 0.1 * v.goal) &&
          near(v.sigcal, 0.008, 0.0015)
        ) {
          return {
            level: 'ok',
            message:
              'The chain closes at your goal: the frame’s predicted signal-to-noise sits within a tenth of it, and the measured one is a single draw of the noise around the prediction. The report reads the magnitude with the total uncertainty above, which is the photon term and the calibration added in quadrature.',
          };
        }
        if (!near(v.pred, v.goal, 0.1 * v.goal)) {
          return {
            level: 'error',
            message:
              'The frame’s predicted signal-to-noise is not near your goal. Set the planner to the plan you chose at station 2 (the telescope, brightness, goal, one exposure and an airmass of 1.1), then take the “Predicted for the frame’s own aperture” row again.',
          };
        }
        return {
          level: 'error',
          message:
            'Type the uncertainty of the calibrated target you read at station 3, in magnitudes.',
        };
      },
      tool: {
        ...EXP({ setup: 3, mag: 24, target: 20, exposures: 2, airmass: 1 }),
      },
    },
    {
      sid: 'which-term-dominates',
      type: 'question',
      kind: 'choice',
      title: 'What would improve your number most?',
      body: `Your report combines the star’s photon term and the calibration’s. Their values and
             your total are beside this step, with the range you gave for the measured
             signal-to-noise.`,
      evidence: [
        { step: 'take-your-frame', field: 'goal' },
        { step: 'take-your-frame', field: 'pred' },
        { step: 'take-your-frame', field: 'meas' },
        { step: 'take-your-frame', field: 'photon' },
        { step: 'take-your-frame', field: 'sigcal' },
        { step: 'take-your-frame', field: 'total' },
      ],
      compare:
        'Set your range beside the measured value: did it fall inside, and which way did the frame miss the prediction, if it did?',
      prompt: 'Which change would improve the final uncertainty most?',
      options: [
        'Calibrate better: halve the calibration’s term',
        'Collect more light from the star: a longer exposure or a larger telescope',
        'Use a different filter',
        'Nothing: this is as good as photometry gets',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'calibrate',
          option: 0,
          say: 'Halving the calibration’s term lowers the total by only a small fraction when the star’s photon term is the larger: in a quadrature sum the larger term is nearly all of it.',
        },
        {
          id: 'floor',
          option: 3,
          say: 'Photometry reaches 0.01 magnitude and better for bright stars; a floor from flat fielding sits near one percent, and the next investigation, From Photons to a Number, finds where it takes over.',
        },
      ],
      hints: ['In a sum of squares the larger term dominates.'],
      because:
        'For goals up to 100 the star’s photon term is the larger one, so more light is what helps: doubling the signal-to-noise halves it. The calibration is already small, and improving it further changes little until the photon noise is brought down.',
    },
    {
      sid: 'what-could-go-wrong',
      type: 'question',
      kind: 'short',
      reflect: true,
      title: 'What could go wrong',
      body: `The chain gave a number, and every station assumed something: a clear night, a
             calibration that holds for the whole night, a frame free of defects.`,
      prompt:
        'Name one assumption at one station that could fail on a real night, say what you would see if it did, and what you would do about it.',
    },
    {
      sid: 'what-you-worked-out',
      type: 'read',
      title: 'What you worked out',
      body: `Station 1 found 8.1 usable hours at an airmass of 1.05 on a new-Moon night, and the
             strategy planner showed that a plan across nights loses 43 percent of its visits to
             a stated weather chain. Station 2 asked 59 seconds for a signal-to-noise of 50 on the
             prepared star, limited by its own photons, and then the exposure for the target and
             the goal you chose. Station 3 calibrated against standards to 0.008 magnitude.
             Stations 4 and 5 took a frame of your plan, checked that its predicted
             signal-to-noise closed at your goal, and combined the star’s photon term with the
             calibration in quadrature into one uncertainty for your report. The larger term, the
             star’s photons, is the one to improve.
             \n\nEvery frame and night here is synthetic and the facility’s values are the
             library’s; the chain is a prediction under stated assumptions, and it leaves out
             flat-field and sky-subtraction error, crowding, cloud and a changing
             atmosphere. For the prepared star the same arithmetic gives 0.0234 magnitude from
             the planner’s predicted 49.45; the next investigation, <em>From Photons to a
             Number</em>, traces it through and finds where a flat-field floor takes over.`,
    },
  ],
};

export const A_NIGHT_AT_THE_TELESCOPE_DEEPER = {
  id: 'a-night-at-the-telescope',
  steps: [
    {
      sid: 'a-moonlit-night',
      after: 'station-expose',
      depth: 'quantitative',
      type: 'question',
      kind: 'numeric',
      title: 'The same plan with a bright Moon',
      body: `Suppose the Moon were up and made the sky <strong>2 magnitudes</strong> brighter
             (set <strong>Sky brighter by</strong> to 2: an exercise offset, not a moonlight
             model). Read the new total exposure.`,
      prompt:
        'How many times longer is the exposure than on the dark sky (59.3 seconds)?',
      unit: '',
      answer: 2.08,
      tolerance: 0.08,
      hints: ['Divide the new total exposure by 59.3.'],
      worked:
        '123.3 ÷ 59.3 = 2.08. The sky is 6.3 times brighter but the exposure only doubles, because half the noise was the star’s own photons, which the sky does not touch: for a bright target the Moon is a small cost, for a faint one (the sky-background investigation) it is the whole exposure.',
      feedback: {
        close: 'Close. The new total exposure ÷ 59.3.',
        'wrong-order-of-magnitude': 'About two, not six or one.',
        off: 'exposure with the brighter sky ÷ 59.3.',
      },
      tool: NIGHT_EXP({ moon: 2 }),
    },
    {
      sid: 'two-exposures',
      after: 'a-moonlit-night',
      depth: 'quantitative',
      type: 'question',
      kind: 'numeric',
      title: 'Splitting the exposure',
      body: `Return the sky to the dark and set the number of <strong>exposures</strong> to 2
             (a telescope may not be able to take one long frame). Read the total.`,
      prompt:
        'How many times longer is the total than for one exposure (59.3 seconds)?',
      unit: '',
      answer: 1.19,
      tolerance: 0.04,
      hints: ['Divide the two-exposure total by 59.3.'],
      worked:
        '70.5 ÷ 59.3 = 1.19. Each frame pays the camera’s read noise once, so two frames carry twice the read noise, and the star’s and the sky’s photons are collected the same however the time is split.',
      feedback: {
        close: 'Close. Divide the new total by 59.3.',
        'wrong-order-of-magnitude': 'A little more than one, not two.',
        off: 'exposure of two frames ÷ exposure of one.',
      },
      tool: NIGHT_EXP({ exposures: 2 }),
    },
  ],
};

// -----------------------------------------------------------------------------
// 5. From photons to a number
// -----------------------------------------------------------------------------
export const FROM_PHOTONS_TO_A_NUMBER = {
  id: 'from-photons-to-a-number',
  thumbnail: 'images/investigations/from-photons-to-a-number.webp',
  title: 'From Photons to a Number',
  subtitle:
    'The whole chain as one traced calculation: electrons, noise, signal-to-noise, magnitude, calibration, and the uncertainty carried at each step',
  duration: '12-18 min',
  level: 'Majors and upper-level astronomy',
  audience: 'intro',
  textbook: { chapter: 6, section: null },
  courseLevel: 'upper',
  mathematics: 'algebra',
  prerequisites: ['a-night-at-the-telescope'],
  tags: ['observing'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  depths: ['core', 'quantitative'],
  retired: {
    'the-counts': {
      to: null,
      release: '3.1',
      was: {
        en: 'Type the electrons the star puts in the aperture (5101) and their noise (103) from the planner’s predicted row; the instrument forms the signal-to-noise.',
        es: 'Escribe los electrones que la estrella pone en la abertura (5101) y su ruido (103) de la fila predicha del planificador; el instrumento forma la señal a ruido.',
      },
    },
    'a-flat-field-floor': {
      to: 'sweep-the-goal',
      release: '3.1',
      was: {
        en: 'Add a 1 percent flat-field floor (0.0109 magnitude) to the photon term and the calibration in quadrature: about 0.0258 magnitude.',
        es: 'Suma un suelo de aplanado del 1 por ciento (0,0109 magnitudes) al término de fotones y a la calibración en cuadratura: cerca de 0,0258 magnitudes.',
      },
    },
    'where-the-floor-wins': {
      to: 'sweep-the-goal',
      release: '3.1',
      was: {
        en: 'Give the signal-to-noise at which the photon term equals a floor of 1 percent: 100.',
        es: 'Da la señal a ruido a la que el término de fotones iguala un suelo del 1 por ciento: 100.',
      },
    },
  },
  objectives: [
    'Trace a magnitude through the arithmetic of a measurement: electrons, noise, signal-to-noise, magnitude uncertainty, instrumental magnitude and calibrated magnitude',
    'Carry an uncertainty through each step and combine independent ones in quadrature',
    'Say how long it takes to halve the uncertainty, and why it is not always four times',
    'Find where a systematic floor (flat-field error) overtakes photon noise',
  ],
  steps: [
    {
      sid: 'a-number-from-photons',
      type: 'read',
      title: 'One number, traced',
      body: `The previous investigation, <em>A Night at the Telescope</em>, ran the stations of a
             night and left the arithmetic to the instruments. This one writes out the arithmetic
             of the last four as a single trace: the <strong>electrons</strong> the
             star puts in its aperture, the <strong>noise</strong> on them, the
             <strong>signal-to-noise</strong> and the magnitude uncertainty it implies, the
             star’s <strong>magnitude</strong> from its rate, and the <strong>calibration</strong>
             added in quadrature.
             \n\nThe exposure planner gives the electrons and the noise for a magnitude-19 star
             on the Las Cumbres 1.0 m telescope at an airmass of 1.1, a signal-to-noise of 50
             and one exposure. Every frame is synthetic; the planner’s zero point is a
             throughput model with a supplied throughput of 0.5, a teaching value, not the
             telescope’s.`,
      tool: NIGHT_EXP(),
    },
    {
      sid: 'the-magnitude-uncertainty',
      type: 'question',
      kind: 'numeric',
      title: 'Step 2: the uncertainty of a magnitude',
      body: `The row <strong>Predicted for the frame’s own aperture</strong> in the planner gives the
             star’s electrons, their noise and the signal-to-noise. A fractional uncertainty in
             the flux δF ÷ F is an uncertainty in the magnitude of 2.5 ÷ ln 10 = 1.0857 times
             that. The fractional uncertainty is the inverse of the signal-to-noise.`,
      prompt:
        'What is the one-sigma uncertainty of the instrumental magnitude, from the planner’s predicted signal-to-noise, in magnitudes?',
      unit: 'mag',
      answer: 0.02195,
      tolerance: 0.0008,
      hints: ['1.0857 divided by the signal-to-noise.'],
      worked:
        '1.0857 ÷ 49.45 = 0.02195 magnitude. A rule to carry in the head: a signal-to-noise of 100 is 0.011 magnitude, of 20 is 0.054.',
      feedback: {
        close: 'Close. 1.0857 ÷ the signal-to-noise.',
        'wrong-order-of-magnitude': 'A couple of hundredths of a magnitude.',
        off: '1.0857 ÷ 49.45.',
      },
      tool: NIGHT_EXP(),
    },
    {
      sid: 'the-rate-to-a-magnitude',
      type: 'question',
      kind: 'numeric',
      title: 'Step 3: from electrons to a magnitude',
      body: `The exposure was 59.3 seconds, so the star delivered 5101 ÷ 59.3 = 86.0 electrons
             a second. A star of magnitude 0 gives, in this setup, <strong>3.50 × 10⁹</strong>
             electrons a second at the zenith (the 1.0 m aperture through V with the supplied
             throughput). The observed magnitude is −2.5 log₁₀ of the ratio. At an airmass of
             1.1 the air has dimmed the star by 0.2 × 0.1 = 0.02 magnitude, which is taken back
             off.`,
      prompt: 'What magnitude does the trace give the star?',
      unit: 'mag',
      answer: 19.0,
      tolerance: 0.03,
      hints: [
        'The observed magnitude is −2.5 log₁₀ of the rate over the zero point.',
        'Then take back the extinction the air added.',
      ],
      worked:
        '−2.5 log₁₀(86.0 ÷ 3.50×10⁹) = 19.02 observed; minus 0.02 for the air is 19.00 above the atmosphere: the magnitude the plan started from. The trace closes the loop: the counts hold the magnitude, to the uncertainty of the previous step.',
      feedback: {
        close: 'Close. Remember the 0.02 magnitude the air added.',
        'wrong-order-of-magnitude':
          'A faint star: a magnitude 0 star gives a billion electrons a second, and this one gives about a hundred.',
        off: '−2.5 log₁₀(rate ÷ zero point), minus the extinction.',
      },
      tool: NIGHT_EXP(),
    },
    {
      sid: 'the-calibration-term',
      type: 'measure',
      title: 'Step 4: what the calibration adds',
      body: `The calibration panel’s synthetic night leaves a calibrated target good to some
             small uncertainty (it is a different instrument from the planner’s; only the size of
             the uncertainty a night of fourteen standards leaves carries over). Read the
             <strong>zero point at airmass 1</strong> with its uncertainty, and the
             uncertainty of the calibrated <strong>target star</strong>.`,
      fields: [
        {
          id: 'sigz',
          label: 'Zero point uncertainty',
          unit: 'mag',
          want: '0.003',
        },
        {
          id: 'sigt',
          label: 'Calibrated target uncertainty',
          unit: 'mag',
          want: '0.008',
        },
      ],
      validate: v => {
        if (![v.sigz, v.sigt].every(Number.isFinite)) return null;
        if (near(v.sigz, 0.003, 0.0012) && near(v.sigt, 0.008, 0.0015)) {
          return {
            level: 'ok',
            message:
              'The zero point is known to 0.003 magnitude and the calibrated target to 0.008: the target’s figure includes the extinction, the color term and the standards’ own scatter. The trace uses the larger, 0.008.',
          };
        }
        return {
          level: 'error',
          message:
            'On the clear night read the “±” after “Zero point at airmass 1” and after the calibrated magnitude in “Target star”.',
        };
      },
      tool: CAL(),
    },
    {
      sid: 'adding-in-quadrature',
      type: 'question',
      kind: 'numeric',
      title: 'Step 5: the total',
      body: `Two independent uncertainties: the star’s photon term from step 2 and the
             calibration’s from step 4.`,
      prompt:
        'What is the total one-sigma uncertainty of the calibrated magnitude?',
      unit: 'mag',
      answer: 0.0234,
      tolerance: 0.0012,
      hints: ['The square root of the sum of the squares.'],
      worked:
        '√(0.02195² + 0.008²) = √(0.000482 + 0.000064) = 0.0234 magnitude, from the planner’s predicted signal-to-noise of 49.45 unrounded: the night lesson’s report for the same star gives the same value. The report: V = 19.00 ± 0.02 (the second decimal is the last the uncertainty supports).',
      feedback: {
        close: 'Close. Square, add, root.',
        'wrong-order-of-magnitude': 'About two hundredths of a magnitude.',
        off: '√(0.02195² + 0.008²).',
      },
      tool: NIGHT_EXP(),
    },
    {
      sid: 'which-term-wins',
      type: 'question',
      kind: 'choice',
      title: 'Where the uncertainty comes from',
      body: `The trace carried two terms and a total of 0.0234 magnitude.`,
      prompt: 'Which statement does the trace support?',
      options: [
        'The star’s photon noise supplies about 88 percent of the variance, so more light improves the number most',
        'The calibration supplies most of the variance, so better standards improve it most',
        'The two contribute equally',
        'The uncertainty is dominated by the atmosphere’s extinction',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'calibration',
          option: 1,
          say: 'The calibration’s variance is 0.000064 against the star’s 0.000482: 12 percent of the total.',
        },
        {
          id: 'extinction',
          option: 3,
          say: 'The extinction is inside the calibration’s 0.008, which is the smaller term.',
        },
      ],
      hints: ['Compare the two variances, not the two uncertainties.'],
      because:
        'Variances add: 0.000482 of 0.000546 is 88 percent, from the star. Reading the shares off the variances, not the uncertainties, is the quick way to see which term to attack.',
      tool: NIGHT_EXP(),
    },
    {
      sid: 'halve-it',
      type: 'measure',
      title: 'Halving the uncertainty',
      body: `Twice the signal-to-noise halves the photon term. Press <strong>Take reading</strong>
             for the total exposure at a target signal-to-noise of <strong>50</strong> and at
             <strong>100</strong> (the rest unchanged); the instrument divides.`,
      fields: [
        {
          id: 't50',
          label: 'Total exposure, signal-to-noise 50',
          unit: 's',
          want: '59.3',
          source: { tool: 'exposure' },
        },
        {
          id: 't100',
          label: 'Total exposure, signal-to-noise 100',
          unit: 's',
          want: '191',
          source: { tool: 'exposure' },
        },
        {
          id: 'ratio',
          label: 'Times longer',
          unit: '',
          compute: v => v.t100 / v.t50,
          decimals: 2,
        },
      ],
      validate: v => {
        if (![v.t50, v.t100].every(Number.isFinite)) return null;
        if (near(v.t50, 59.3, 1.2) && near(v.t100, 191.4, 4)) {
          return {
            level: 'ok',
            message:
              '3.2 times longer, not 4. Where the star’s photons dominate the signal-to-noise grows as the square root of the time, so doubling it costs 4; but part of the noise is read noise, which does not grow with time, so each extra second buys a little more than the square root says.',
          };
        }
        return {
          level: 'error',
          message:
            'Keep the facility, brightness 19, one exposure and airmass 1.1; set the target to 50, then to 100, and take “Total exposure”.',
        };
      },
      tool: NIGHT_EXP({ target: 100 }),
    },
    {
      sid: 'the-number-you-would-report',
      type: 'question',
      kind: 'short',
      reflect: true,
      title: 'The number you would report',
      body: `The trace ends with a magnitude and an uncertainty: 19.00 ± 0.02.`,
      prompt:
        'Write the result as a sentence for a report: the number with its uncertainty, the band, what it is calibrated to, and one thing it assumes.',
    },
    {
      sid: 'what-you-worked-out',
      type: 'read',
      title: 'What you worked out',
      body: `A magnitude-19 star gave 5101 electrons with a noise of 103: a signal-to-noise of
             49.5, which is 0.022 magnitude. Its rate, 86 electrons a second, gave 19.02
             magnitudes observed and 19.00 above the atmosphere. The calibration added 0.008,
             in quadrature: a total of 0.023 magnitude, 88 percent of the variance from the
             star’s photons. Halving the uncertainty cost 3.2 times the exposure, not 4,
             because part of the noise is the camera’s.
             \n\nThe trace is a prediction under stated assumptions. The planner’s zero point is
             a supplied throughput and the calibration’s instrument is its own: the chain
             shows the arithmetic, not a real telescope. It leaves out flat-field error,
             crowding and the changing sky.`,
      tool: NIGHT_EXP(),
    },
  ],
};

export const FROM_PHOTONS_TO_A_NUMBER_DEEPER = {
  id: 'from-photons-to-a-number',
  steps: [
    {
      sid: 'sweep-the-goal',
      after: 'which-term-wins',
      depth: 'quantitative',
      type: 'measure',
      title: 'Where to stop raising the goal',
      body: `The photon term falls as the goal rises, and a flat field is never perfect: part
             of the error stays whatever the exposure. Raise the <strong>target
             signal-to-noise</strong> in steps and watch the planner’s <strong>Warnings</strong>
             row and its <strong>total exposure</strong>. Press <strong>Take reading</strong> for
             the exposure at a goal of 50. Then find the lowest goal at which the Warnings row
             names flat fielding, type it, and take the exposure there.
             \n\nThe decision is where to stop: a goal beyond that point costs exposure and, the
             warning says, buys little the planner can promise.`,
      fields: [
        {
          id: 't50',
          label: 'Total exposure, goal 50',
          unit: 's',
          want: '59.3',
          source: { tool: 'exposure' },
        },
        {
          id: 'floor',
          label: 'Lowest goal with the flat-field warning',
          unit: '',
        },
        {
          id: 'tfloor',
          label: 'Total exposure at that goal',
          unit: 's',
          source: { tool: 'exposure' },
        },
        {
          id: 'cost',
          label: 'Times longer than for goal 50',
          unit: '',
          compute: v => v.tfloor / v.t50,
          decimals: 1,
        },
      ],
      validate: v => {
        if (![v.t50, v.floor, v.tfloor].every(Number.isFinite)) return null;
        if (!near(v.t50, 59.3, 1.2))
          return {
            level: 'error',
            message:
              'Keep the Las Cumbres 1.0 m in V, brightness 19, one exposure and an airmass of 1.1, set the goal to 50 and take “Total exposure”.',
          };
        if (v.floor < 105 - 2 || v.floor > 105 + 2)
          return {
            level: 'error',
            message:
              'Step the goal up one notch at a time and read the Warnings row after each: the lowest goal at which it names flat fielding is the one to type, and the exposure to take is the one at that goal.',
          };
        if (!near(v.tfloor, 209.1, 6))
          return {
            level: 'error',
            message:
              'Take the total exposure at the goal you typed: set the planner to that goal first.',
          };
        return {
          level: 'ok',
          message:
            'The warning begins just above a goal of 100, where the star’s photon term, one over the signal-to-noise, falls to the 1 percent a flat field delivers. Beyond it the exposure keeps growing while the floor does not shrink: that is where to stop.',
        };
      },
      tool: { ...NIGHT_EXP({ target: 20 }) },
    },
  ],
};

// =============================================================================
// Spanish shadows: aligned by index with the English steps
// =============================================================================

export const WHICH_INSTRUMENT_FOR_WHICH_QUESTION_ES = {
  title: '¿Qué instrumento para qué pregunta?',
  subtitle:
    'Cinco instalaciones de la biblioteca de instrumentos, la misma estrella débil y lo que decide la elección: luz, muestreo, campo y longitud de onda',
  objectives: [
    'Comparar instalaciones por lo que declara la biblioteca de instrumentos (área colectora, escala de píxel, campo, longitud de onda) y por la exposición que cada una necesita para una estrella',
    'Decir qué propiedad de un instrumento decide qué pregunta puede responder: la luz para las fuentes débiles, el muestreo para las imágenes nítidas, el campo para los objetos grandes y la longitud de onda para la física',
    'Decir por qué el instrumento más rápido para una estrella no siempre es el adecuado',
    'Elegir un instrumento para una pregunta dada y justificarlo con los números de la biblioteca',
  ],
  steps: [
    {
      title: 'Primero una pregunta, después un instrumento',
      body: 'La <strong>biblioteca de instrumentos</strong> de Gravitas contiene cinco instalaciones, cada valor con su cita en un artículo o en la página de la instalación y cada valor que falta dejado sin rellenar: dos telescopios pequeños de Las Cumbres, Rubin, la cámara de TESS y el Green Bank Telescope. Un telescopio no es bueno ni malo: es bueno para una pregunta. Esta investigación plantea una pregunta a todos ellos, una estrella débil, y luego otras tres que la misma tabla responde de otra manera.\n\nEl <strong>planificador de exposición</strong> junto al texto lee la biblioteca: el área colectora, la escala de píxel, el ruido de lectura, el cielo y el seeing de un sitio. Todas las imágenes son sintéticas. La parte de la luz que entrega el sistema y la corriente oscura son valores didácticos que el planificador marca como aportados, porque la biblioteca no los declara.',
    },
    {
      title: 'Una estrella, tres instalaciones',
      body: 'Una estrella de magnitud <strong>22</strong>, una señal a ruido de <strong>20</strong>, una exposición, vista en el cenit. Elige cada instalación por turno (<strong>Las Cumbres 0,35 m, V</strong>, <strong>Las Cumbres 1,0 m, V</strong> y <strong>Rubin, r</strong>) y pulsa <strong>Tomar la lectura</strong> junto a la <strong>exposición total</strong> que pide cada una. La banda de Rubin es r y la de las otras V; la estrella tiene el mismo brillo en cada una.',
      fields: [
        { label: 'Las Cumbres 0,35 m' },
        { label: 'Las Cumbres 1,0 m' },
        { label: 'Rubin' },
      ],
    },
    {
      title: 'Por qué el telescopio pequeño necesita tanto más',
      body: 'El telescopio de 1,0 m recoge 0,785 metros cuadrados de luz; el de 0,35 m, con su obstrucción central, 0,066: 11,9 veces menos. Divide la exposición que necesita el pequeño entre la que pide el mayor.',
      prompt:
        '¿Cuántas veces más tiempo necesita el telescopio de 0,35 m que el de 1,0 m para esta estrella?',
      hints: [
        'Divide la primera exposición que leíste entre la segunda.',
        'Es más que el 11,9 de las áreas colectoras. Elige cada telescopio por turno y compara las filas «De la biblioteca de instrumentos» del planificador: ¿qué datos de entrada difieren?',
      ],
      worked:
        '12 070,7 ÷ 602,2 = 20,0. El 11,9 del área colectora es el primer factor; el resto (cerca de 1,7) viene de las otras filas: el sitio del telescopio pequeño tiene un seeing de 1,3 segundos de arco frente a 0,9, así que su abertura contiene más cielo para la misma estrella, compensado en parte por un cielo algo más oscuro (22,1 frente a 22,0 magnitudes por segundo de arco cuadrado) y un ruido de lectura menor (3,3 frente a 7,75 electrones), y su corriente oscura es mayor. El planificador no separa los repartos: una exposición limitada por el cielo crece como el cielo en la abertura dividido entre la luz de la estrella, y el seeing es el mayor de esos datos.',
    },
    {
      title: '¿Es el más rápido el instrumento adecuado?',
      body: 'Rubin necesita 15 segundos para una estrella que el telescopio de 1,0 m tarda diez minutos en medir. Un estudiante concluye que Rubin debería usarse para toda estrella débil.',
      prompt: '¿Qué es lo mejor que se puede decir de esa conclusión?',
      options: [
        'Es correcta: el telescopio más rápido es el mejor para toda pregunta',
        'El tiempo es un coste. La pregunta también necesita el campo, los píxeles, la longitud de onda y una forma de apuntar el instrumento donde y cuando la pregunta lo pida, y la biblioteca no dice nada de lo último',
        'Es errónea porque un telescopio mayor es menos exacto',
        'Es correcta para las estrellas débiles y para nada más, porque solo las estrellas débiles están limitadas por la luz',
      ],
      misconceptions: [
        {
          say: 'El tiempo hasta una señal a ruido responde a una pregunta: cuánto tardo en recoger suficiente luz. Una pregunta sobre una galaxia de 40 minutos de arco o sobre una línea de 21 centímetros tiene otra propiedad decisiva.',
        },
        {
          say: 'El tamaño fija cuánta luz se recoge, no lo exacta que es una medida; una medida exacta sigue necesitando muestreo, calibración y un instrumento estable.',
        },
        {
          say: 'La luz decide para las fuentes débiles y no para las grandes, las brillantes ni otras longitudes de onda: los tres pasos siguientes muestran cada caso.',
        },
      ],
      hints: [
        'Mira las filas que da la biblioteca además del área colectora: escala de píxel, campo, rango de longitudes de onda.',
      ],
      because:
        'El tiempo de exposición es un coste entre varios. La biblioteca también contiene la escala de píxel, el campo de visión y el rango de longitudes de onda; que un observador pueda apuntar el instrumento a un objetivo elegido en una noche elegida (un sondeo sigue su propio calendario) es un dato que la biblioteca no contiene y la comparación omite.',
    },
    {
      title: '¿Los píxeles muestrean el desenfoque?',
      body: 'Elige <strong>Las Cumbres 0,35 m, V</strong>. La fila «De la biblioteca de instrumentos» del planificador da la <strong>escala de píxel</strong> y el <strong>seeing</strong> de su sitio, ambos en segundos de arco. Escríbelos y el instrumento divide: el número de píxeles a través del desenfoque (su anchura a media altura). Una regla común pide al menos dos.',
      fields: [
        { label: 'Escala de píxel' },
        { label: 'Seeing (FWHM)' },
        { label: 'Píxeles a través de la FWHM' },
      ],
    },
    {
      title: 'Cuánto cielo contiene una imagen',
      body: 'La cámara del telescopio de 0,35 m ve un campo de 1,9 por 1,2 grados (2,28 grados cuadrados). La cámara del telescopio de 1,0 m ve 26,5 minutos de arco por lado (26,5 ÷ 60 = 0,442 grados; 0,195 grados cuadrados).',
      prompt:
        '¿Cuántas imágenes de la cámara de 1,0 m hacen falta para cubrir el campo de una imagen de la cámara de 0,35 m?',
      hints: ['Divide las dos áreas en grados cuadrados.'],
      worked:
        '2,28 ÷ 0,195 = 11,7: unos doce apuntados del telescopio mayor para cubrir lo que el pequeño ve de una vez. Eso es lo que vale el campo, y por eso el telescopio mayor no es simplemente mejor.',
    },
    {
      title: 'Una galaxia de cuarenta minutos de arco',
      body: 'Un estudiante quiere una sola imagen de una galaxia de 40 minutos de arco. Cada opción da el campo que declara la biblioteca de instrumentos para la cámara.',
      prompt: '¿Cuál de estas no puede contener la galaxia en una imagen?',
      options: [
        'Las Cumbres 0,35 m: 114 por 72 minutos de arco',
        'Las Cumbres 1,0 m: 26,5 por 26,5 minutos de arco',
        'Rubin: 9,6 grados cuadrados',
        'Una cámara de TESS: 24 por 24 grados',
      ],
      misconceptions: [
        {
          say: 'Un espejo mayor no implica un campo menor: el de Rubin es el más ancho de los tres telescopios de tierra, porque su óptica se diseñó para un campo amplio.',
        },
        {
          say: 'El telescopio de 0,35 m tiene el campo más ancho de los dos de Las Cumbres: su cámara es un sensor grande detrás de un telescopio corto y luminoso.',
        },
      ],
      hints: ['Compara 40 minutos de arco con el lado menor de cada campo.'],
      because:
        'La cámara de 1,0 m solo abarca 26,5 minutos de arco por lado, así que la galaxia necesitaría un mosaico. Las demás la contienen, y la elección entre ellas es entonces cuestión de resolución y de luz, no de campo: los píxeles de TESS son de 21 segundos de arco y mostrarían la galaxia como una mancha.',
    },
    {
      title: 'La línea de 21 centímetros',
      body: 'Un estudiante quiere cartografiar el hidrógeno neutro de una galaxia cercana, que radia a una longitud de onda de 21 centímetros.',
      prompt: '¿Qué instalación de la biblioteca puede hacer esta observación?',
      options: [
        'Rubin, porque es la mayor',
        'Cualquiera de los telescopios ópticos, con una exposición suficientemente larga',
        'El Green Bank Telescope: su receptor cubre de 1,15 a 1,73 GHz y su haz a 1420 MHz es de 9,1 minutos de arco',
        'TESS, porque está por encima de la atmósfera',
      ],
      misconceptions: [
        {
          say: 'Un detector óptico no responde a las ondas de radio con ninguna exposición: la longitud de onda es un límite duro, no un coste.',
        },
        {
          say: 'La cámara de Rubin registra las bandas ópticas y del infrarrojo cercano de u a y. El tamaño de un espejo no mueve la longitud de onda que puede detectar.',
        },
      ],
      hints: [
        'Compara 21 centímetros con el rango de longitudes de onda que cubre la fila de cada instrumento en la biblioteca.',
      ],
      because:
        'Solo el receptor de Green Bank cubre la frecuencia de la línea. La comparación ya no trata del tiempo, y ese es el punto: antes de planificar una exposición, la longitud de onda decide si un instrumento es candidato. El haz de 9,1 minutos de arco es también la resolución angular del mapa.',
    },
    {
      title: 'Pregunta 1: una estrella débil',
      body: 'Una estrella de magnitud <strong>25</strong> en la banda r se va a medir con una señal a ruido de <strong>20</strong> en una exposición. Usa el planificador para probar instalaciones antes de elegir: pon el brillo en 25, una exposición y un objetivo de 20, y lee qué dice cada instalación.',
      prompt:
        '¿Con qué instrumento empezarías, y qué propiedad decide la elección?',
      options: [
        'Las Cumbres 1,0 m: sus píxeles muestrean bien el desenfoque',
        'Rubin: recoge más luz que las demás instalaciones que pueden planificar esta estrella',
        'La cámara de TESS: tiene el campo más ancho',
        'El Green Bank Telescope: es el plato más grande',
      ],
      misconceptions: [
        {
          say: 'Un buen muestreo no aporta luz. Pon el planificador en el telescopio de 1,0 m: dice que el objetivo no se alcanza, e informa de la señal a ruido que alcanzarían cuatro horas.',
        },
        {
          say: 'Un campo ancho ayuda a una pregunta sobre una región grande, no sobre una estrella débil, y los píxeles de 21 segundos de arco y la pequeña abertura de TESS son las herramientas equivocadas para la magnitud 25.',
        },
        {
          say: 'Un plato grande recoge ondas de radio; no puede detectar una estrella óptica. La longitud de onda lo descarta antes de que importe el tamaño.',
        },
      ],
      hints: [
        'Pon el planificador en cada telescopio de Las Cumbres y en Rubin por turno, y lee la fila «Resultado».',
      ],
      because:
        'Rubin: la estrella necesita 2794 segundos, menos de 47 minutos, y el telescopio de 1,0 m no alcanza el objetivo dentro del límite de cuatro horas. Para una estrella débil la propiedad que decide es la luz que recoge la abertura; las otras son propiedades de otras preguntas.',
    },
    {
      title: 'Pregunta 2: un campo grande',
      body: 'Hay que medir toda estrella hasta la magnitud 24 en una región del cielo de 3 grados de ancho, con el menor número posible de imágenes.',
      prompt:
        '¿Con qué instrumento empezarías, y qué propiedad decide la elección?',
      options: [
        'Las Cumbres 0,35 m: su campo de 114 por 72 minutos de arco es grande para un telescopio pequeño',
        'Las Cumbres 1,0 m: sus píxeles muestrean bien el desenfoque',
        'Rubin: su campo de 9,6 grados cuadrados contiene la región en una imagen, y alcanza las estrellas débiles',
        'La cámara de TESS: su campo de 24 por 24 grados es el más ancho, así que basta una imagen',
      ],
      misconceptions: [
        {
          say: 'Un campo de 114 por 72 minutos de arco tiene menos de 2 grados en su lado mayor: la región necesita varias imágenes, y el telescopio es demasiado pequeño para la magnitud 24.',
        },
        {
          say: 'La cámara de 1,0 m abarca 26,5 minutos de arco por lado, así que la región necesitaría decenas de imágenes: el muestreo no es la propiedad que decide un campo grande.',
        },
        {
          say: 'Su campo contendría la región, pero un píxel mide 21 segundos de arco y la abertura es pequeña: las estrellas débiles se pierden y las demás se mezclan. El campo es solo una de las dos propiedades que pide esta pregunta.',
        },
      ],
      hints: [
        'Deciden dos propiedades. ¿Qué instrumentos contienen la región en una imagen o dos, y cuáles de ellos alcanzan la magnitud 24?',
      ],
      because:
        'Rubin: un círculo de unos 3,5 grados contiene la región, y su abertura alcanza las estrellas. Esta pregunta la deciden el campo y la luz juntos; cualquiera de los dos solo te llevaría a la instalación equivocada.',
    },
    {
      title: 'Pregunta 3: una longitud de onda',
      body: 'Un estudiante quiere medir cuánto brilla una estrella a una longitud de onda de <strong>3 milímetros</strong> (una frecuencia de unos 100 GHz). La fila de la biblioteca para el Green Bank Telescope lista su receptor de banda L, de 1,15 a 1,73 GHz.',
      prompt:
        '¿Con qué instrumento de la biblioteca empezarías, y qué propiedad decide la elección?',
      options: [
        'Rubin: alcanza las estrellas más débiles',
        'El Green Bank Telescope: es el radiotelescopio de la biblioteca, así que cualquier longitud de onda de radio está a su alcance',
        'La cámara de TESS: observa desde encima de la atmósfera',
        'Ninguno: ninguna fila de la biblioteca cubre esa longitud de onda, y la longitud de onda descarta todos los instrumentos antes de planificar ninguna exposición',
      ],
      misconceptions: [
        {
          say: 'Un receptor cubre una banda de frecuencias, no toda la radio: la fila de la biblioteca para este telescopio termina en 1,73 GHz, muy por debajo de 100 GHz.',
        },
        {
          say: 'Rubin registra las bandas ópticas y del infrarrojo cercano, que tienen una longitud de onda unas mil veces menor. La debilidad es una propiedad de otra pregunta.',
        },
        {
          say: 'Estar encima de la atmósfera ayuda en las bandas que el aire bloquea, pero la cámara de TESS registra de 600 a 1000 nanómetros; no llega a los milímetros.',
        },
      ],
      hints: [
        'Compara 3 milímetros, como frecuencia, con el rango de longitudes de onda o de frecuencias de la fila de cada instalación.',
      ],
      because:
        'Ninguna fila de la biblioteca la cubre, así que la biblioteca no puede responder la pregunta, y un observador miraría más allá de ella. La biblioteca tiene un receptor del Green Bank Telescope, no todos los suyos: son unas pocas instalaciones con cita, no los instrumentos del cielo.',
    },
    {
      title: 'Lo que averiguaste',
      body: 'Para una estrella de magnitud 22 con una señal a ruido de 20, las tres instalaciones de tierra necesitaron 12 070, 602 y 15 segundos: la luz que recoge cada una fija la mayor parte, y el seeing de su sitio el resto. Pero un tiempo es la respuesta a una sola pregunta. Una galaxia de 40 minutos de arco es la pregunta del campo, y la cámara de 1,0 m no la contiene; una línea de 21 centímetros es la de la longitud de onda, y solo el radiotelescopio puede tomarla; y los píxeles del telescopio de 0,35 m, 1,8 a través de un desenfoque de 1,3 segundos de arco, son los del muestreo.\n\nLa biblioteca son unas pocas instalaciones con cita, no los instrumentos del cielo, y la comparación omite lo que ninguna tabla tiene: quién puede apuntar el instrumento, cuándo y a qué coste.',
    },
  ],
};

export const WHICH_INSTRUMENT_FOR_WHICH_QUESTION_DEEPER_ES = {
  steps: [
    {
      title: 'Luz por campo',
      body: 'Para muchos apuntados, lo que importa es cuánto cielo sondea un telescopio en el tiempo que gasta: el campo que ve de una vez, dividido entre la exposición que necesita un campo. Usa las exposiciones que tomaste para el telescopio de 1,0 m y para Rubin en <em>Una estrella, tres instalaciones</em>. Los campos son los de la biblioteca: Rubin 9,6 grados cuadrados, el telescopio de 1,0 m 0,195.\n\n<em>¿Profundo o ancho?</em> lleva la misma idea a la elección entre un sondeo profundo y uno ancho.',
      prompt:
        '¿Cuántas veces más deprisa sondea el cielo Rubin que el telescopio de 1,0 m, a la misma profundidad?',
      hints: [
        'Calcula, para cada telescopio, los grados cuadrados cubiertos por segundo de exposición.',
        'Divide la tasa de Rubin entre la del telescopio de 1,0 m.',
      ],
      worked:
        '(9,6 ÷ 15,25) ÷ (0,195 ÷ 602,2) = 0,630 ÷ 0,000324 = 1944. Para una estrella Rubin es unas 40 veces más rápido (15 segundos frente a 602); para un campo es unas 2000 veces más rápido, porque además ve 49 veces más cielo de una vez. Solo con el cociente de áreas saldría 2079: las exposiciones que tomaste llevan también el seeing de los sitios, y por eso el número es tuyo y no de la tabla.',
    },
    {
      title: '¿Una estrella o un campo entero?',
      body: 'Para una estrella, la exposición de Rubin comparada con la del telescopio de 1,0 m da un cociente. Para un campo entero, tu último paso dio uno mucho mayor.',
      prompt: '¿Por qué son tan distintos los dos cocientes?',
      options: [
        'Porque el segundo es un error',
        'Porque una estrella usa una fracción del campo de Rubin y un sondeo lo llena entero: el campo mayor no vale nada para una sola estrella y lo vale todo para un millón',
        'Porque Rubin tiene mejores píxeles',
        'Porque el cielo es más brillante en un campo amplio',
      ],
      misconceptions: [
        {
          say: 'Los píxeles de Rubin son más finos (0,2 segundos de arco frente a 0,389), lo que ayuda al muestreo pero no es lo que separa los dos cocientes; el campo sí.',
        },
      ],
      hints: ['Uno de los dos números incluye el campo y el otro no.'],
      because:
        'Una estrella ilumina una parte pequeña de cualquier imagen, así que solo ayuda el área colectora; un sondeo de una región usa cada píxel del campo. Una pregunta sobre un objeto y una sobre una población son preguntas distintas, y el mismo instrumento puede ser cien veces mejor para una que para la otra.',
    },
  ],
};

export const THE_SKY_BACKGROUND_ES = {
  title: 'El fondo de cielo',
  subtitle:
    'El cielo es una luz propia: lo brillante que es dentro de la abertura de una estrella, lo que cuesta un cielo más brillante en exposición y cuándo importa la Luna',
  objectives: [
    'Convertir un brillo de cielo en magnitudes por segundo de arco cuadrado en el cielo dentro de la abertura de una estrella, y compararlo con la estrella',
    'Decir cómo crece la exposición para una señal a ruido fija con un cielo más brillante, y por qué una exposición limitada por el cielo crece como la luz del cielo y no como su raíz cuadrada',
    'Decir cuándo importa la Luna (fuentes débiles) y cuándo apenas (brillantes), y leer las horas que está sobre el horizonte en un plan de noche',
    'Decir qué sabe la biblioteca del cielo (sitios oscuros, banda por banda) y qué no (una ciudad, la luz cambiante de la Luna)',
  ],
  steps: [
    {
      title: 'Lo más brillante de la imagen',
      body: 'Entre las estrellas el cielo no es negro. El aire brilla, la luz de la Luna dispersada y la luz de las ciudades se suman, y lo que suman se mide como un <strong>brillo superficial</strong>: magnitudes por segundo de arco cuadrado. Una estrella débil hay que medirla encima de ese cielo, y los fotones del propio cielo son el ruido.\n\nEl <strong>planificador de exposición</strong> lee el sitio de Rubin en la biblioteca de instrumentos: en la banda r el cielo es de <strong>21,2</strong> magnitudes por segundo de arco cuadrado y el seeing de <strong>0,65</strong> segundos de arco. Todas las imágenes son sintéticas. La biblioteca contiene solo sitios oscuros; no tiene ninguna ciudad, así que nada de aquí trata de un sitio real con contaminación lumínica.',
    },
    {
      title: 'El cielo frente a la estrella',
      body: 'El planificador mide una estrella en un círculo cuyo radio es el control <strong>Radio de la apertura</strong> por el seeing. Lee el brillo del cielo (magnitudes por segundo de arco cuadrado) y el seeing en la fila «De la biblioteca de instrumentos», y el radio de la apertura en el control. La estrella es de magnitud 23.\n\nUna magnitud por segundo de arco cuadrado es el brillo de un segundo de arco cuadrado; el círculo entero contiene más.',
      prompt:
        '¿Cuántas veces más luz da el cielo dentro de la abertura que la estrella?',
      hints: [
        'Halla el área del círculo en segundos de arco cuadrados y di cuánto más brillante es el círculo entero que un segundo de arco cuadrado.',
        'Una diferencia de m magnitudes es un cociente de luz de 10 elevado a 0,4 m.',
      ],
      worked:
        'El círculo tiene radio 1,5 × 0,65 = 0,975 segundos de arco, un área de 2,99 segundos de arco cuadrados, así que el cielo en él es 21,2 − 2,5 log₁₀(2,99) = 20,01 magnitudes. Frente a la estrella, 10^(0,4 × (23 − 20,01)) = 15,7. La estrella es una decimosexta parte de la luz de su propia abertura; su señal es un pequeño bulto sobre el cielo, y el ruido del cielo es lo que la exposición debe vencer.',
    },
    {
      title: 'Elige la abertura',
      body: 'Con <strong>Rubin, r</strong>, una magnitud de <strong>23</strong>, un objetivo de <strong>20</strong> y <strong>2</strong> exposiciones, el plan depende del círculo que mide la fotometría: uno ancho contiene más cielo, uno estrecho pierde parte de la estrella.\n\nPulsa <strong>Tomar la lectura</strong> junto a la exposición total con el radio de apertura con que se abre. Luego prueba otros valores de <strong>Radio de la apertura</strong>, que va de 0,5 a 2,5 veces el seeing en pasos de 0,25, y elige el radio que necesita la menor exposición. Escribe ese radio y toma la exposición con él.',
      fields: [
        { label: 'Exposición total con el radio de apertura inicial' },
        { label: 'El radio que elegiste (veces el seeing)' },
        { label: 'Exposición total con ese radio' },
      ],
    },
    {
      title: 'Un cielo más brillante',
      body: 'Una Luna brillante hace el cielo más brillante. Supón que el cielo fuera <strong>2 magnitudes</strong> más brillante. Todavía no muevas el control.',
      prompt:
        'La exposición para la misma estrella y la misma señal a ruido será&hellip;',
      options: [
        'La misma: la estrella no ha cambiado',
        'Unas 2,5 veces mayor, porque 2 magnitudes son un factor de 2,5',
        'Algo menos que el factor en que creció la luz del cielo: casi tanto como el cielo, no tan poco como su raíz cuadrada',
        'Unas 2,5 veces mayor, porque el ruido crece como la raíz cuadrada del cielo',
      ],
      hints: [
        'Di qué le pasa a la señal de la estrella, y qué al ruido, cuando se duplica la exposición.',
      ],
      because:
        'Unas 5,6 veces mayor, algo menos que las 6,3 veces más luz de cielo. La señal crece como el tiempo y el ruido como su raíz cuadrada, así que para conservar el cociente el tiempo debe crecer como la luz del cielo; los fotones de la propia estrella y el ruido de lectura no crecen, y esa es la pequeña diferencia.',
    },
    {
      title: 'Dos magnitudes de Luna',
      body: 'Toma la exposición total con el cielo oscuro, luego pon <strong>Cielo más brillante en</strong> en <strong>2</strong> magnitudes y toma la nueva exposición total. El instrumento divide la segunda entre la primera. Compara el resultado con el factor que elegiste.',
      fields: [
        { label: 'Exposición total, cielo oscuro' },
        { label: 'Exposición total, cielo 2 mag más brillante' },
        { label: 'Veces mayor' },
      ],
    },
    {
      title: 'Tres magnitudes',
      body: 'Pon <strong>Cielo más brillante en</strong> en <strong>3</strong>, el cielo de un lugar 16 veces más brillante que un sitio oscuro, y lee la exposición total.',
      prompt:
        '¿Cuántas veces mayor es la exposición que con el cielo oscuro (79,8 segundos)?',
      hints: ['Divide la nueva exposición total entre 79,8.'],
      worked:
        '1105 ÷ 79,8 = 13,8, para 15,8 veces la luz del cielo. Cada magnitud de cielo cuesta unas 2,5 veces la exposición: la estrella es la misma, el plan es de 18 minutos en vez de 80 segundos.',
    },
    {
      title: 'Por qué la exposición sigue la luz del cielo',
      body: 'Un estudiante dice: «El ruido solo crece como la raíz cuadrada de los fotones del cielo, así que un cielo 16 veces más brillante debería costar solo 4 veces la exposición».',
      prompt: '¿Qué tiene de erróneo?',
      options: [
        'Nada: la exposición crece como la raíz cuadrada del cielo',
        'El ruido sí crece como la raíz cuadrada, pero la señal crece solo como el tiempo, así que para conservar la señal a ruido la exposición debe crecer como la propia luz del cielo',
        'La luz del cielo crece como el cuadrado de la magnitud',
        'El detector se satura a cuatro veces la exposición',
      ],
      misconceptions: [
        {
          say: 'La raíz cuadrada está en el ruido. La señal a ruido es la señal entre el ruido, y la señal crece como el tiempo, así que el tiempo necesario va como el ruido al cuadrado, que es la luz del cielo.',
        },
      ],
      hints: [
        'Escribe la señal a ruido como los electrones de la estrella entre la raíz de los del cielo: ¿cómo depende cada uno de la exposición t?',
      ],
      because:
        'Señal ∝ t y ruido ∝ √(cielo · t), así que la señal a ruido ∝ √t · (estrella ÷ √cielo), y la exposición para un valor fijo ∝ la luz del cielo. Los 13,8 medidos frente a 15,8 son los fotones de la propia estrella y el ruido de lectura, que no escalan con el cielo.',
    },
    {
      title: '¿Qué estrella paga la Luna?',
      body: 'En el telescopio de 1,0 m, una Luna brillante hace el cielo <strong>3 magnitudes</strong> más brillante. Hay que medir dos estrellas con la misma señal a ruido de 20: una débil (magnitud 20) y una brillante (magnitud 17). Todavía no pongas nada.',
      prompt: 'La Luna alargará la exposición…',
      options: [
        'De la estrella débil mucho más que de la brillante',
        'De la estrella brillante mucho más que de la débil, porque es más brillante',
        'De las dos estrellas en el mismo factor, porque el cielo es el mismo para ambas',
        'De ninguna de las dos: la Luna cambia el cielo, no las estrellas',
      ],
      hints: [
        'En cada exposición, compara la luz de la propia estrella con la luz del cielo en el mismo círculo.',
      ],
      because:
        'De la estrella débil. La señal de una estrella débil es un pequeño bulto sobre el cielo, así que su ruido es el del cielo y un cielo más brillante le cuesta casi por entero; el ruido de una estrella brillante es sobre todo su propia luz, así que el cielo es un término pequeño aunque sea mucho más brillante.',
    },
    {
      title: 'Cuando la Luna no importa',
      body: 'Elige <strong>Las Cumbres 1,0 m, V</strong>, una exposición, un objetivo de <strong>20</strong>. Para una estrella de magnitud <strong>20</strong> y para una de magnitud <strong>17</strong>, toma la exposición total con el cielo oscuro y con el cielo <strong>3 magnitudes</strong> más brillante. El instrumento divide cada pareja. Pon tu elección junto a los dos cocientes.',
      fields: [
        { label: 'Magnitud 20, cielo oscuro' },
        { label: 'Magnitud 20, cielo 3 mag más brillante' },
        { label: 'Magnitud 17, cielo oscuro' },
        { label: 'Magnitud 17, cielo 3 mag más brillante' },
        { label: 'Estrella débil: veces mayor' },
        { label: 'Estrella brillante: veces mayor' },
      ],
    },
    {
      title: 'El cielo es más brillante en el rojo',
      body: 'El brillo propio del aire es más intenso a longitudes de onda mayores. Elige <strong>Rubin, g</strong> y luego <strong>Rubin, i</strong>, y lee el brillo del cielo, en magnitudes por segundo de arco cuadrado, en la fila «De la biblioteca de instrumentos» de cada una.',
      prompt:
        '¿Cuántas veces más luz da un segundo de arco cuadrado de cielo en i que en g?',
      hints: [
        'El cielo más brillante tiene la magnitud menor. Convierte la diferencia de las dos lecturas en un cociente de luz.',
      ],
      worked:
        'La biblioteca declara 22,26 en g y 20,48 en i (el modelo de cielo oscuro del diseño de referencia): 10^(0,4 × (22,26 − 20,48)) = 10^0,712 = 5,15. La misma estrella cuesta más exposición en i que en g no solo porque los filtros difieran, sino porque el cielo detrás es cinco veces más brillante.',
    },
    {
      title: 'Un cielo que la biblioteca no tiene',
      body: 'La biblioteca contiene tres sitios oscuros y ninguna ciudad. El control «cielo más brillante en» es un desplazamiento de ejercicio, no una medida: la luz real de una Luna depende de su fase, de su altura y de lo lejos que esté del objetivo, y nada de eso está modelado.',
      prompt:
        'Si el cielo de tu campus fuera tres magnitudes más brillante que el de un sitio oscuro, ¿qué cambiarías en un plan de observación y qué tendrías que medir primero?',
    },
    {
      title: 'Lo que averiguaste',
      body: 'En el cielo oscuro de Rubin (21,2 magnitudes por segundo de arco cuadrado) el cielo dentro de la abertura de una estrella es tan brillante como una estrella de magnitud 20, dieciséis veces una de magnitud 23. Un plan para ella tardó 80 segundos, y estrechar la abertura a 0,75 veces el seeing lo bajó a 35. Un cielo 2 magnitudes más brillante costó 5,6 veces la exposición y uno 3 magnitudes más brillante 13,8 veces, porque la exposición sigue la luz del cielo y no su raíz cuadrada. Una estrella brillante apenas lo nota (1,2 veces); una débil paga entero (4,7 veces). Y el cielo es cinco veces más brillante en i que en g.\n\nLos números son un modelo: sitios oscuros, un desplazamiento declarado para un cielo más brillante, sin geometría de la luz de la Luna. Una noche real añade la fase y la posición de la Luna, las nubes y el crepúsculo, y un observador mide el cielo en la propia imagen en vez de fiarse de una tabla.',
    },
  ],
};

export const THE_SKY_BACKGROUND_DEEPER_ES = {
  steps: [
    {
      title: 'Elegir la noche',
      body: 'Un programa de fuentes débiles necesita 8 horas de oscuridad astronómica sin la Luna sobre el horizonte, en un sitio a 30° de latitud norte en enero de 2025. El planificador de noche muestra las horas de oscuridad y las horas en que la Luna está sobre el horizonte dentro de ella. Pon <strong>Fecha (mediodía UT)</strong> en 2025-01-13, 2025-01-21 y 2025-01-29 por turno, y lee <strong>Oscuridad astronómica</strong> y <strong>Horas con la Luna en el cielo durante la oscuridad</strong> para cada una.',
      prompt: '¿Qué noche da al programa sus 8 horas, y por qué?',
      options: [
        '13 de enero (Luna llena): la Luna ilumina toda la noche, y más luz es mejor para las fuentes débiles',
        '21 de enero (cerca de media Luna iluminada): la Luna está sobre el horizonte parte de la oscuridad, y el programa solo necesita el resto',
        '29 de enero (Luna nueva): la Luna no está sobre el horizonte en ningún momento de la oscuridad, así que el cielo es lo más oscuro posible durante toda ella',
        'Cualquiera: la Luna cambia el cielo, no la estrella, así que la exposición es la misma',
      ],
      misconceptions: [
        {
          say: 'La luz de la Luna es cielo, y el cielo es el ruido de una fuente débil: una Luna llena es la peor noche para ella, no la mejor.',
        },
        {
          say: 'Resta las horas con la Luna sobre el horizonte de las horas de oscuridad: lo que queda es menos de 8, así que al programa le falta tiempo.',
        },
        {
          say: 'La estrella no cambia, pero el cielo detrás sí, y los pasos anteriores mostraron que la exposición de una estrella débil crece con la luz del cielo.',
        },
      ],
      hints: [
        'Para cada noche, resta las horas con la Luna sobre el horizonte de las horas de oscuridad.',
      ],
      because:
        '29 de enero: ninguna hora de Luna en 10,5 horas de oscuridad. El 21 de enero la Luna está sobre el horizonte unas 5 de 10,7 horas, lo que deja menos de 6 sin ella, y el 13 de enero lo está toda la oscuridad (10,8 de 10,8 horas). Un programa de estrellas brillantes podría usar la Luna llena, que los pasos anteriores mostraron que le cuesta poco.',
    },
  ],
};

export const COORDINATES_AND_TIME_ES = {
  title: 'Coordenadas y tiempo en profundidad',
  subtitle:
    'El tiempo sidéreo y el ángulo horario, el minuto en que una estrella cruza el meridiano y lo que la precesión hace a una posición de catálogo',
  objectives: [
    'Decir por qué el cielo se adelanta al reloj 3 minutos y 56 segundos al día, y medirlo con los cruces del meridiano de una estrella',
    'Hallar la hora en que una estrella cruza el meridiano a partir del tiempo sidéreo a medianoche y la ascensión recta de la estrella, y el ángulo horario a cualquier hora del reloj',
    'Decir por qué una posición de catálogo lleva una época, y hallar el cambio que la precesión causa en una posición en 25 años en ascensión recta y en declinación',
    'Decir qué hace una posición de catálogo sin corregir a dónde apunta un telescopio, en segundos de arco y en píxeles',
  ],
  steps: [
    {
      title: 'Dos relojes',
      body: 'Un día del reloj es el tiempo que tarda el Sol en volver al mismo lugar del cielo. Las estrellas vuelven antes, porque en ese tiempo la Tierra también se ha movido un grado a lo largo de su órbita: un <strong>día sidéreo</strong> es el tiempo que tardan las estrellas en volver, <strong>23 horas 56 minutos 4,09 segundos</strong> de tiempo del reloj. Los observatorios llevan los dos. El <strong>tiempo sidéreo</strong> de un lugar es la ascensión recta que está ahora en su meridiano.\n\nEl panel del <strong>cielo que gira</strong> de la investigación de nivel básico <em>El cielo que gira</em> da, para una estrella y una noche, el tiempo sidéreo a la medianoche que cierra la fecha, y cuándo la estrella sale, cruza el meridiano y se pone. Cada número se calcula con el núcleo del Laboratorio del Cielo, un modelo del cielo y no una observación.',
    },
    {
      title: 'Medir la ganancia en el cielo',
      body: 'Elige <strong>Sirio</strong> a 40° de latitud. Pulsa <strong>Tomar la lectura</strong> junto a cada campo mientras la fila <strong>Cruza el meridiano</strong> del panel muestra el cruce la primera noche (<strong>0</strong> noches desde el 01-01-2025) y treinta noches después. El instrumento divide la diferencia entre 30.',
      fields: [
        { label: 'Cruce, noche 0' },
        { label: 'Cruce, noche 30' },
        { label: 'Antes cada noche' },
      ],
    },
    {
      title: 'Un día que es corto',
      body: 'La ganancia que mediste es el día sidéreo asomando en el cielo. Un día solar son 24 horas, 86 400 segundos; un día sidéreo son 23 horas 56 minutos 4,09 segundos, 86 164,09 segundos, es decir 235,9 segundos más corto, o 3 minutos 55,9 segundos. Una estrella que cruza el meridiano a una hora del reloj lo cruza 3 minutos 56 segundos antes la noche siguiente, y el panel lo halló solo con el cielo.',
    },
    {
      title: '¿Cuándo cruza? Calcúlalo',
      body: 'Una estrella cruza el meridiano cuando el tiempo sidéreo es igual a su ascensión recta, y el tiempo sidéreo avanza 1,0027379 horas por cada hora del reloj. Así que la estrella cruza, en horas del reloj, a la diferencia de las dos dividida entre 1,0027379 de la medianoche que cierra la fecha: antes de la medianoche cuando la ascensión recta es la menor. La medianoche es 720 minutos tras el mediodía.\n\nElige una <strong>estrella</strong> y un número de <strong>noches</strong> en el panel. Pulsa <strong>Tomar la lectura</strong> para el tiempo sidéreo a medianoche y para la ascensión recta de la estrella, calcula tú el cruce y escríbelo, en minutos tras el mediodía. El panel imprime un cruce propio en otra fila; este paso trata del tuyo.',
      fields: [
        { label: 'Tiempo sidéreo a medianoche' },
        { label: 'Ascensión recta de la estrella' },
        { label: 'Tu cruce, minutos tras el mediodía' },
      ],
    },
    {
      title: 'Tu cruce frente al del panel',
      body: 'Conserva la misma estrella y la misma noche. Pulsa <strong>Tomar la lectura</strong> para la fila <strong>Cruza el meridiano</strong> del panel y escribe el cruce que calculaste en el paso anterior. El instrumento resta.',
      fields: [
        { label: 'El cruce del panel' },
        { label: 'Tu cruce' },
        { label: 'El panel es más tardío en' },
      ],
    },
    {
      title: 'Por qué el panel es más tardío',
      body: 'El catálogo da la ascensión recta de cada estrella para una referencia fija, el ecuador y el equinoccio del año 2000 (J2000,0). Tu cruce usó ese número. El cruce del panel es más tardío que el tuyo en la diferencia que hallaste: para Sirio, 1,1 minutos.',
      prompt: '¿Cuál es la razón principal?',
      options: [
        'El reloj del panel va lento',
        'El eje de la Tierra experimenta precesión: el ecuador y el equinoccio a los que se refiere el catálogo (J2000,0) se han movido, así que la ascensión recta de la fecha de la estrella es mayor en cerca de un minuto de tiempo',
        'Sirio se mueve por el espacio tan deprisa que su ascensión recta crece un minuto en 25 años',
        'La refracción eleva la estrella y por eso cruza más tarde',
      ],
      misconceptions: [
        {
          say: 'El movimiento propio de Sirio cambia su posición unos 1,3 segundos de arco al año, cerca de un segundo de tiempo en 25 años: el minuto es precesión, que mueve a todas las estrellas.',
        },
        {
          say: 'La refracción cambia la altura aparente de una estrella, no la hora a la que está en el meridiano: una estrella en el meridiano no tiene refracción en acimut.',
        },
      ],
      hints: [
        'Las coordenadas del catálogo tienen una época. ¿Qué hace el eje de la Tierra a lo largo de 25 años?',
      ],
      because:
        'Precesión: el eje de la Tierra traza un cono en 25 800 años, moviendo el equinoccio a lo largo del ecuador 50 segundos de arco al año, así que toda ascensión recta crece, unos 3 segundos de tiempo al año cerca del ecuador. En 25 años es un minuto: el panel usa el lugar de la estrella para la noche, el número del catálogo es de 2000.',
    },
    {
      title: 'Con tus palabras',
      body: 'Has encontrado lo mismo de dos maneras: una estrella llega 3 minutos 56 segundos antes cada noche, y el tiempo sidéreo a medianoche sube unos 3,9 minutos de reloj cada día.',
      prompt:
        'Explica, como a un amigo, por qué las estrellas salen antes cada noche, y qué le dice a un observador el tiempo sidéreo de un lugar.',
    },
    {
      title: 'Lo que averiguaste',
      body: 'Un día sidéreo es 235,9 segundos más corto que un día solar, lo que el panel mostró como 3,93 minutos antes cada noche para Sirio. Con el tiempo sidéreo a medianoche y la ascensión recta de una estrella que elegiste, calculaste el minuto en que cruza el meridiano, y hallaste que el cruce del panel es más tardío en cerca de un minuto porque una posición de catálogo lleva una época: la ascensión recta de la fecha se ha movido desde 2000. El modelo de apuntado de un telescopio hace esta aritmética para cada objetivo.\n\nEl panel es un modelo del cielo, calculado con el núcleo del Laboratorio del Cielo. Usa el lugar aparente de la estrella, con precesión, nutación y aberración; esta investigación separó la primera, la mayor, y dejó las otras para una mirada más profunda.',
    },
  ],
};

export const COORDINATES_AND_TIME_DEEPER_ES = {
  steps: [
    {
      title: '¿Seguirá la estrella en la imagen?',
      body: 'Se apunta un telescopio a Sirio con su posición de catálogo J2000,0 y sin corrección de precesión. La cámara del telescopio de 1,0 m ve un campo de 26,5 minutos de arco de ancho, y la fecha del panel es 25 años después de J2000,0. Todavía no lo calcules.',
      prompt:
        'Apuntada a la posición de catálogo, tras 25 años la estrella estará…',
      options: [
        'Cerca del centro de la imagen: el desplazamiento es de unos segundos de arco',
        'En la imagen, pero hacia su borde',
        'Fuera de la imagen por completo',
        'Imposible de decir sin el movimiento propio de la estrella',
      ],
      misconceptions: [
        {
          say: 'Un desplazamiento de unos segundos de arco serían unos pocos píxeles, y la precesión no es tan pequeña: mueve toda ascensión recta un minuto de tiempo en un cuarto de siglo.',
        },
        {
          say: 'El movimiento propio de Sirio es de unos 1,3 segundos de arco al año y es una parte pequeña de esto; la precesión mueve a todas las estrellas, en una cantidad fijada por dónde están en el cielo.',
        },
      ],
      hints: [
        'Compara el ancho de la imagen con lo que se ha movido la ascensión recta de catálogo en 25 años, que el minuto que hallaste ya mide.',
      ],
      because:
        'La estrella ha salido de la imagen. En 25 años la ascensión recta de Sirio se ha movido cerca de 67 segundos de tiempo, que son 16 minutos de arco en el cielo a esta declinación: más de la mitad de los 26,5 minutos de arco de la imagen, así que la posición de catálogo apunta a un lugar donde la estrella ya no está. Los modelos de apuntado siempre aplican la precesión.',
    },
    {
      title:
        '¿Cuánto hasta que la posición de catálogo se desvíe media imagen?',
      body: 'A primer orden, la precesión cambia una posición cada año <em>m</em> + <em>n</em> sen α tan δ segundos de tiempo en ascensión recta, con <em>m</em> = 3,075 s y <em>n</em> = 1,336 s, y 20,04 cos α segundos de arco en declinación. Sirio está en α = 101,29° (6,752 h) y δ = −16,72°. Un segundo de tiempo en ascensión recta son 15 segundos de arco en el ecuador, y 15 cos δ en el cielo a esta declinación.\n\nEl campo de la cámara mide 26,5 minutos de arco de ancho. Un telescopio apuntado con la posición de catálogo pierde la estrella cuando está a más de la mitad de eso del centro.',
      prompt:
        '¿Tras cuántos años la posición de catálogo se desvía media imagen (13,25 minutos de arco)?',
      misconceptions: [
        {
          say: 'Un segundo de tiempo en ascensión recta son 15 segundos de arco en el ecuador, pero en el cielo son 15 cos δ: las líneas de ascensión recta se juntan al alejarse del ecuador.',
        },
        {
          say: 'El cambio en ascensión recta está en segundos de tiempo y la imagen en minutos de arco; convierte uno en el otro (un segundo de tiempo son 15 segundos de arco) antes de dividir.',
        },
      ],
      hints: [
        'Convierte cada cambio anual en segundos de arco en el cielo, suma los dos como los lados de un triángulo rectángulo, y divide la media imagen, en segundos de arco, entre eso.',
      ],
      worked:
        'Ascensión recta: 3,075 + 1,336 × 0,9806 × (−0,3008) = 2,681 s al año, × 15 × cos(−16,72°) = 38,5 segundos de arco en el cielo. Declinación: 20,04 × (−0,196) = −3,9 segundos de arco. Juntos, 38,7 segundos de arco al año, así que 795 segundos de arco (13,25 minutos de arco) tardan 20,5 años. La precesión rigurosa del núcleo da 38,8 segundos de arco al año, lo mismo a la precisión de la respuesta. La fecha del panel está 25 años después: la estrella ya está fuera de la imagen.',
      feedback: {
        close:
          'Cerca. La media imagen en segundos de arco entre el cambio anual en el cielo.',
        'wrong-order-of-magnitude': 'Decenas de años, no unos pocos ni miles.',
        off: 'La media imagen en segundos de arco dividida entre el cambio anual en el cielo, con las dos partes del cambio.',
      },
    },
  ],
};

export const A_NIGHT_AT_THE_TELESCOPE_ES = {
  title: 'Una noche en el telescopio, de principio a fin',
  subtitle:
    'Planificar, exponer, calibrar, medir e informar una estrella con un plan preparado: cinco estaciones, cada una con el número que entrega a la siguiente',
  objectives: [
    'Seguir una observación por sus cinco estaciones (plan, exposición, calibración, medida e informe) y nombrar lo que cada una entrega a la siguiente',
    'Leer las horas utilizables y la mejor masa de aire de un plan de noche, y decir qué supone un plan sobre el tiempo',
    'Elegir un objetivo y una meta de señal a ruido, planificar la exposición, calibrar con estrellas patrón, comprobar una imagen sintética con la predicción y combinar las incertidumbres en cuadratura',
    'Decir qué término de la incertidumbre final es el mayor y qué mejoraría más el número',
  ],
  steps: [
    {
      title: 'Cinco estaciones',
      body: '¿Puedes llevar una estrella de un plan a una magnitud que puedas informar, y decir lo buena que es? Una observación es una cadena. Un <strong>plan</strong> dice cuándo un objetivo está alto y a oscuras; una <strong>exposición</strong> es lo bastante larga para alcanzar una señal a ruido; una <strong>calibración</strong> convierte cuentas en una magnitud; una <strong>medida</strong> lee las cuentas de la imagen; y un <strong>informe</strong> da el número con aquello a lo que es bueno. Cada estación es un instrumento que ya conoces, y cada una entrega a la siguiente un número.\n\nLas primeras estaciones usan una noche preparada: el 29-01-2025 (Luna nueva), desde un sitio a 30° de latitud norte, con una estrella de magnitud 19 en el telescopio de 1,0 m de Las Cumbres. Después eliges tu propio objetivo y tu meta de señal a ruido y los llevas hasta el informe. Cada imagen y cada noche de estrellas patrón es <strong>sintética</strong>, y los valores de la instalación son los de la biblioteca de instrumentos; nadie ha observado esto. La primera estación es el planificador de noche.',
    },
    {
      title: 'Estación 1: ¿cuándo está alta?',
      body: 'El planificador usa <strong>Régulo</strong> en lugar de la posición del campo. Lee las <strong>horas de oscuridad astronómica</strong> de esa noche y, para Régulo, las <strong>horas utilizables</strong> (por debajo de una masa de aire de 2, a oscuras) y la <strong>mejor masa de aire</strong> que alcanza.',
      fields: [
        { label: 'Horas de oscuridad astronómica' },
        { label: 'Régulo, horas utilizables' },
        { label: 'Régulo, mejor masa de aire' },
      ],
    },
    {
      title: 'Un plan supone noches despejadas',
      body: 'Un plan para una noche no dice nada de las nubes. El <strong>planificador de estrategia</strong> de las investigaciones de estrategia de observación reparte tres visitas por noche en una quincena y saca el tiempo de una cadena declarada (el 60 por ciento de las noches despejadas, con persistencia). Lee su fila <strong>Visitas</strong>: cuántas visitas se ejecutaron de cuántas planificadas.',
      prompt:
        '¿Qué parte de las visitas planificadas se llevó el tiempo, en por ciento?',
      hints: [
        'Visitas perdidas = planificadas − ejecutadas; divide entre las planificadas.',
      ],
      worked:
        '(42 − 24) ÷ 42 = 42,9 por ciento. El planificador saca noches enteras perdidas de una cadena de tiempo con semilla; la fracción real en un sitio real es una estadística climática que la biblioteca no contiene, así que el número es un ejemplo sobre planes, no un pronóstico.',
    },
    {
      title: 'Estación 2: ¿qué limita la exposición?',
      body: 'La estrella preparada es de magnitud 19 y el cielo oscuro del telescopio de 1,0 m es de 22 magnitudes por segundo de arco cuadrado. Queremos una señal a ruido de 50 en una exposición con una masa de aire de 1,1. Todavía no leas el planificador.',
      prompt: 'El mayor término del presupuesto de ruido será&hellip;',
      options: [
        'Los fotones de la propia estrella',
        'Los fotones del cielo en la abertura',
        'La corriente oscura',
        'El ruido de lectura de la cámara',
      ],
      hints: [
        'Pon el brillo de la estrella junto al del cielo, repartido en los segundos de arco cuadrados que contiene la abertura de la estrella, y pregunta cuál manda más luz a la abertura.',
      ],
      because:
        'Los fotones de la propia estrella, el 49 por ciento, con el ruido de lectura el 28 y el cielo el 23. Una estrella tan brillante contra un cielo oscuro está limitada por sí misma, no por el cielo como las más débiles.',
    },
    {
      title: 'Estación 2: ¿cuánto exponer la estrella preparada?',
      body: 'Usa el <strong>planificador de exposición</strong>: Las Cumbres 1,0 m en V, un brillo de <strong>19</strong>, una señal a ruido objetivo de <strong>50</strong>, una exposición y una masa de aire de <strong>1,1</strong> (la del plan). Pulsa <strong>Tomar la lectura</strong> para la <strong>exposición total</strong> y para el por ciento del ruido al cuadrado que viene de los <strong>fotones del objetivo</strong>.',
      fields: [
        { label: 'Exposición total' },
        { label: 'Parte de los fotones del objetivo' },
      ],
    },
    {
      title: 'Otra vez la estación 2: elige tu objetivo y tu meta',
      body: 'Ahora la observación es tuya. En el <strong>planificador de exposición</strong> elige un telescopio de <strong>Las Cumbres</strong> en <strong>V</strong> (las estrellas patrón de la estación siguiente están en V), un <strong>brillo</strong> entre 15 y 21 para tu objetivo y una <strong>señal a ruido objetivo</strong> entre 20 y 100 como tu meta, con una exposición y una masa de aire de 1,1. Los objetivos débiles y las metas altas cuestan tiempo de exposición; si el plan no se alcanza en el límite el planificador lo dice y no muestra exposición.\n\nEscribe el brillo y la meta que elegiste y pulsa <strong>Tomar la lectura</strong> para la <strong>exposición total</strong> que pide.',
      fields: [
        { label: 'El brillo de tu objetivo' },
        { label: 'Tu meta de señal a ruido', unit: '×' },
        { label: 'Exposición total de tu plan' },
      ],
    },
    {
      title: 'Estación 3: ¿cuánto vale una cuenta?',
      body: 'El panel de <strong>calibración</strong> es una noche sintética de estrellas patrón cuyas magnitudes se conocen: ajusta el punto cero, la extinción del aire y un término de color a ellas, y dice qué deja sin saber la noche sobre un objetivo. Lee el <strong>punto cero a masa de aire 1</strong>, la <strong>extinción</strong> y la incertidumbre de una sigma de la <strong>magnitud calibrada de la estrella objetivo</strong>. El instrumento del panel es uno sintético propio; lo que pasa a la cadena es el tamaño de la incertidumbre que deja una noche de catorce patrones.',
      fields: [
        { label: 'Punto cero a masa de aire 1' },
        { label: 'Extinción del aire, k' },
        { label: 'Incertidumbre del objetivo calibrado' },
      ],
    },
    {
      title: 'Lo que medirá tu imagen',
      body: 'Con el planificador viene una imagen sintética de exactamente tu plan, y la fotometría de abertura medirá su señal a ruido. El planificador no se muestra en este paso: estima primero.\n\nDa un intervalo en el que apostarías que cae el valor medido, dada tu meta.',
      unit: '×',
      prompt: 'La señal a ruido medida en tu imagen estará entre',
    },
    {
      title: 'Estaciones 4 y 5: tu imagen y tu número',
      body: 'Pon el planificador otra vez en tu plan: el mismo telescopio de Las Cumbres en V, brillo, meta, una exposición y una masa de aire de 1,1. Pulsa <strong>Tomar la lectura</strong> para la señal a ruido <strong>predicha</strong> para la abertura de la imagen y la <strong>medida</strong>. Escribe tu meta y la incertidumbre de la calibración que leíste en la estación 3. El instrumento convierte la señal a ruido predicha en la incertidumbre de fotones de la estrella en magnitudes (1,0857 ÷ la señal a ruido) y suma la calibración en cuadratura, la raíz de la suma de los cuadrados.',
      fields: [
        { label: 'Tu meta de señal a ruido', unit: '×' },
        { label: 'Señal a ruido predicha', unit: '×' },
        { label: 'Señal a ruido medida', unit: '×' },
        { label: 'Incertidumbre de la calibración (estación 3)' },
        { label: 'La incertidumbre de fotones de la estrella' },
        { label: 'Incertidumbre total de una sigma del informe' },
      ],
    },
    {
      title: '¿Qué mejoraría más tu número?',
      body: 'Tu informe combina el término de fotones de la estrella y el de la calibración. Sus valores y tu total están junto a este paso, con el intervalo que diste para la señal a ruido medida.',
      compare:
        'Pon tu intervalo junto al valor medido: ¿cayó dentro?, y, si la imagen falló respecto de la predicción, ¿hacia qué lado?',
      prompt: '¿Qué cambio mejoraría más la incertidumbre final?',
      options: [
        'Calibrar mejor: reducir a la mitad el término de la calibración',
        'Recoger más luz de la estrella: una exposición más larga o un telescopio mayor',
        'Usar un filtro distinto',
        'Nada: esto es lo mejor que da la fotometría',
      ],
      misconceptions: [
        {
          say: 'Reducir a la mitad el término de la calibración baja el total solo una pequeña fracción cuando el término de fotones de la estrella es el mayor: en una suma en cuadratura el término mayor es casi todo.',
        },
        {
          say: 'La fotometría llega a 0,01 magnitudes y menos para estrellas brillantes; un suelo del aplanado ronda el uno por ciento, y la investigación siguiente, De fotones a un número, encuentra dónde toma el mando.',
        },
      ],
      hints: ['En una suma de cuadrados domina el término mayor.'],
      because:
        'Para metas de hasta 100 el término de fotones de la estrella es el mayor, así que más luz es lo que ayuda: doblar la señal a ruido lo reduce a la mitad. La calibración ya es pequeña y mejorarla más cambia poco hasta que se reduzca el ruido de fotones.',
    },
    {
      title: 'Qué podría salir mal',
      body: 'La cadena dio un número, y cada estación supuso algo: una noche despejada, una calibración válida toda la noche, una imagen sin defectos.',
      prompt:
        'Nombra una suposición de una estación que podría fallar en una noche real, di qué verías si fallara y qué harías.',
    },
    {
      title: 'Lo que averiguaste',
      body: 'La estación 1 halló 8,1 horas utilizables con una masa de aire de 1,05 en una noche de Luna nueva, y el planificador de estrategia mostró que un plan de varias noches pierde el 43 por ciento de sus visitas con una cadena de tiempo declarada. La estación 2 pidió 59 segundos para una señal a ruido de 50 en la estrella preparada, limitada por sus propios fotones, y luego la exposición para el objetivo y la meta que elegiste. La estación 3 calibró con patrones a 0,008 magnitudes. Las estaciones 4 y 5 tomaron una imagen de tu plan, comprobaron que su señal a ruido predicha cerraba en tu meta y combinaron el término de fotones de la estrella con la calibración en cuadratura en una incertidumbre para tu informe. El término mayor, los fotones de la estrella, es el que hay que mejorar.\n\nCada imagen y noche de aquí es sintética y los valores de la instalación son los de la biblioteca; la cadena es una predicción con suposiciones declaradas, y deja fuera el error de aplanado y de resta de cielo, el amontonamiento, las nubes y una atmósfera cambiante. Para la estrella preparada la misma aritmética da 0,0234 magnitudes con los 49,45 predichos por el planificador; la siguiente investigación, <em>De fotones a un número</em>, la traza y encuentra dónde toma el mando un suelo de aplanado.',
    },
  ],
};

export const A_NIGHT_AT_THE_TELESCOPE_DEEPER_ES = {
  steps: [
    {
      title: 'El mismo plan con una Luna brillante',
      body: 'Supón que la Luna estuviera sobre el horizonte y hiciera el cielo <strong>2 magnitudes</strong> más brillante (pon <strong>Cielo más brillante en</strong> en 2: un desplazamiento de ejercicio, no un modelo de luz lunar). Lee la nueva exposición total.',
      prompt:
        '¿Cuántas veces mayor es la exposición que con el cielo oscuro (59,3 segundos)?',
      hints: ['Divide la nueva exposición total entre 59,3.'],
      worked:
        '123,3 ÷ 59,3 = 2,08. El cielo es 6,3 veces más brillante pero la exposición solo se duplica, porque la mitad del ruido eran los fotones de la propia estrella, que el cielo no toca: para un objetivo brillante la Luna cuesta poco, para uno débil (la investigación del fondo de cielo) es toda la exposición.',
    },
    {
      title: 'Dividir la exposición',
      body: 'Devuelve el cielo a oscuro y pon el número de <strong>exposiciones</strong> en 2 (un telescopio puede no poder tomar una sola imagen larga). Lee el total.',
      prompt:
        '¿Cuántas veces mayor es el total que con una exposición (59,3 segundos)?',
      hints: ['Divide el total de dos exposiciones entre 59,3.'],
      worked:
        '70,5 ÷ 59,3 = 1,19. Cada imagen paga una vez el ruido de lectura de la cámara, así que dos imágenes llevan el doble de ruido de lectura, y los fotones de la estrella y del cielo se recogen igual se divida como se divida el tiempo.',
    },
  ],
};

export const FROM_PHOTONS_TO_A_NUMBER_ES = {
  title: 'De fotones a un número',
  subtitle:
    'La cadena entera como un solo cálculo trazado: electrones, ruido, señal a ruido, magnitud, calibración y la incertidumbre que se arrastra en cada paso',
  objectives: [
    'Trazar una magnitud por la aritmética de una medida: electrones, ruido, señal a ruido, incertidumbre de la magnitud, magnitud instrumental y magnitud calibrada',
    'Arrastrar una incertidumbre por cada paso y combinar las independientes en cuadratura',
    'Decir cuánto cuesta reducir a la mitad la incertidumbre, y por qué no siempre son cuatro veces',
    'Hallar dónde un suelo sistemático (error de aplanado) supera al ruido de fotones',
  ],
  steps: [
    {
      title: 'Un número, trazado',
      body: 'La investigación anterior, <em>Una noche en el telescopio</em>, recorrió las estaciones de una noche y dejó la aritmética a los instrumentos. Esta escribe la aritmética de las cuatro últimas como una sola traza: los <strong>electrones</strong> que la estrella pone en su abertura, el <strong>ruido</strong> sobre ellos, la <strong>señal a ruido</strong> y la incertidumbre de la magnitud que implica, la <strong>magnitud</strong> de la estrella a partir de su tasa y la <strong>calibración</strong> sumada en cuadratura.\n\nEl planificador de exposición da los electrones y el ruido de una estrella de magnitud 19 en el telescopio de 1,0 m de Las Cumbres con una masa de aire de 1,1, una señal a ruido de 50 y una exposición. Todas las imágenes son sintéticas; el punto cero del planificador es un modelo de rendimiento con un rendimiento aportado de 0,5, un valor didáctico, no el del telescopio.',
    },
    {
      title: 'Paso 2: la incertidumbre de una magnitud',
      body: 'La fila <strong>Predicho para la abertura de la propia imagen</strong> del planificador da los electrones de la estrella, su ruido y la señal a ruido. Una incertidumbre fraccionaria del flujo δF ÷ F es una incertidumbre en la magnitud de 2,5 ÷ ln 10 = 1,0857 veces eso. La incertidumbre fraccionaria es la inversa de la señal a ruido.',
      prompt:
        '¿Cuál es la incertidumbre de una sigma de la magnitud instrumental, con la señal a ruido predicha del planificador, en magnitudes?',
      hints: ['1,0857 dividido entre la señal a ruido.'],
      worked:
        '1,0857 ÷ 49,45 = 0,02195 magnitudes. Una regla para llevar en la cabeza: una señal a ruido de 100 son 0,011 magnitudes, y de 20 son 0,054.',
    },
    {
      title: 'Paso 3: de electrones a una magnitud',
      body: 'La exposición fue de 59,3 segundos, así que la estrella entregó 5101 ÷ 59,3 = 86,0 electrones por segundo. Una estrella de magnitud 0 da, en esta configuración, <strong>3,50 × 10⁹</strong> electrones por segundo en el cenit (la abertura de 1,0 m a través de V con el rendimiento aportado). La magnitud observada es −2,5 log₁₀ del cociente. Con una masa de aire de 1,1 el aire ha atenuado la estrella 0,2 × 0,1 = 0,02 magnitudes, que se restituyen.',
      prompt: '¿Qué magnitud da la traza para la estrella?',
      hints: [
        'La magnitud observada es −2,5 log₁₀ de la tasa entre el punto cero.',
        'Luego devuelve la extinción que añadió el aire.',
      ],
      worked:
        '−2,5 log₁₀(86,0 ÷ 3,50×10⁹) = 19,02 observada; menos 0,02 del aire son 19,00 por encima de la atmósfera: la magnitud con la que empezó el plan. La traza cierra el círculo: las cuentas contienen la magnitud, con la incertidumbre del paso anterior.',
    },
    {
      title: 'Paso 4: lo que añade la calibración',
      body: 'La noche sintética del panel de calibración deja un objetivo calibrado con cierta incertidumbre pequeña (es un instrumento distinto del del planificador; solo pasa el tamaño de la incertidumbre que deja una noche de catorce patrones). Lee el <strong>punto cero a masa de aire 1</strong> con su incertidumbre, y la incertidumbre de la <strong>estrella objetivo</strong> calibrada.',
      fields: [
        { label: 'Incertidumbre del punto cero' },
        { label: 'Incertidumbre del objetivo calibrado' },
      ],
    },
    {
      title: 'Paso 5: el total',
      body: 'Dos incertidumbres independientes: el término de fotones de la estrella del paso 2 y el de la calibración del paso 4.',
      prompt:
        '¿Cuál es la incertidumbre total de una sigma de la magnitud calibrada?',
      hints: ['La raíz cuadrada de la suma de los cuadrados.'],
      worked:
        '√(0,02195² + 0,008²) = √(0,000482 + 0,000064) = 0,0234 magnitudes, con los 49,45 predichos por el planificador sin redondear: el informe de la noche para la misma estrella da el mismo valor. El informe: V = 19,00 ± 0,02 (el segundo decimal es el último que sostiene la incertidumbre).',
    },
    {
      title: 'De dónde viene la incertidumbre',
      body: 'La traza llevó dos términos y un total de 0,0234 magnitudes.',
      prompt: '¿Qué afirmación respalda la traza?',
      options: [
        'El ruido de fotones de la estrella aporta cerca del 88 por ciento de la varianza, así que más luz mejora más el número',
        'La calibración aporta la mayor parte de la varianza, así que mejores patrones lo mejoran más',
        'Los dos aportan por igual',
        'La incertidumbre está dominada por la extinción de la atmósfera',
      ],
      misconceptions: [
        {
          say: 'La varianza de la calibración es 0,000064 frente a 0,000482 de la estrella: el 12 por ciento del total.',
        },
        {
          say: 'La extinción está dentro de los 0,008 de la calibración, que es el término menor.',
        },
      ],
      hints: ['Compara las dos varianzas, no las dos incertidumbres.'],
      because:
        'Las varianzas se suman: 0,000482 de 0,000546 es el 88 por ciento, de la estrella. Leer las proporciones en las varianzas, no en las incertidumbres, es la forma rápida de ver qué término atacar.',
    },
    {
      title: 'Reducir a la mitad la incertidumbre',
      body: 'El doble de señal a ruido reduce a la mitad el término de fotones. Pulsa <strong>Tomar la lectura</strong> para la exposición total con una señal a ruido objetivo de <strong>50</strong> y de <strong>100</strong> (lo demás sin cambiar); el instrumento divide.',
      fields: [
        { label: 'Exposición total, señal a ruido 50' },
        { label: 'Exposición total, señal a ruido 100' },
        { label: 'Veces mayor' },
      ],
    },
    {
      title: 'El número que informarías',
      body: 'La traza termina con una magnitud y una incertidumbre: 19,00 ± 0,02.',
      prompt:
        'Escribe el resultado como una frase de informe: el número con su incertidumbre, la banda, a qué está calibrado y una cosa que supone.',
    },
    {
      title: 'Lo que averiguaste',
      body: 'Una estrella de magnitud 19 dio 5101 electrones con un ruido de 103: una señal a ruido de 49,5, que son 0,022 magnitudes. Su tasa, 86 electrones por segundo, dio 19,02 magnitudes observadas y 19,00 por encima de la atmósfera. La calibración añadió 0,008, en cuadratura: un total de 0,023 magnitudes, el 88 por ciento de la varianza de los fotones de la estrella. Reducir a la mitad la incertidumbre costó 3,2 veces la exposición, no 4, porque parte del ruido es de la cámara.\n\nLa traza es una predicción con suposiciones declaradas. El punto cero del planificador es un rendimiento aportado y el instrumento de la calibración es propio: la cadena muestra la aritmética, no un telescopio real. Deja fuera el error de aplanado, el amontonamiento y el cielo cambiante.',
    },
  ],
};

export const FROM_PHOTONS_TO_A_NUMBER_DEEPER_ES = {
  steps: [
    {
      title: 'Dónde dejar de subir la meta',
      body: 'El término de fotones baja al subir la meta, y un aplanado nunca es perfecto: parte del error queda sea cual sea la exposición. Sube la <strong>señal a ruido objetivo</strong> por pasos y observa la fila <strong>Avisos</strong> del planificador y su <strong>exposición total</strong>. Pulsa <strong>Tomar la lectura</strong> para la exposición con una meta de 50. Luego encuentra la meta más baja con la que la fila Avisos nombra el aplanado, escríbela y toma la exposición ahí.\n\nLa decisión es dónde parar: una meta más allá de ese punto cuesta exposición y, dice el aviso, compra poco que el planificador pueda prometer.',
      fields: [
        { label: 'Exposición total, meta 50' },
        { label: 'La meta más baja con el aviso de aplanado' },
        { label: 'Exposición total con esa meta' },
        { label: 'Veces mayor que para la meta 50' },
      ],
    },
  ],
};

// The instructor content (guides, flows, expectations, time bands) is in
// observing-instructor.js, which only the instructor modules import: it is not
// on the student lesson route.

/** The Spanish shadows by lesson id (what instructorLocale.js spreads). */
export const SHADOWS = {
  'which-instrument-for-which-question': WHICH_INSTRUMENT_FOR_WHICH_QUESTION_ES,
  'the-sky-background': THE_SKY_BACKGROUND_ES,
  'coordinates-and-time': COORDINATES_AND_TIME_ES,
  'a-night-at-the-telescope': A_NIGHT_AT_THE_TELESCOPE_ES,
  'from-photons-to-a-number': FROM_PHOTONS_TO_A_NUMBER_ES,
};

/** The deeper steps by lesson id (what js/investigations/depth*.js read). */
export const DEPTH = {
  'which-instrument-for-which-question':
    WHICH_INSTRUMENT_FOR_WHICH_QUESTION_DEEPER,
  'the-sky-background': THE_SKY_BACKGROUND_DEEPER,
  'coordinates-and-time': COORDINATES_AND_TIME_DEEPER,
  'a-night-at-the-telescope': A_NIGHT_AT_THE_TELESCOPE_DEEPER,
  'from-photons-to-a-number': FROM_PHOTONS_TO_A_NUMBER_DEEPER,
};
export const DEPTH_ES = {
  'which-instrument-for-which-question':
    WHICH_INSTRUMENT_FOR_WHICH_QUESTION_DEEPER_ES,
  'the-sky-background': THE_SKY_BACKGROUND_DEEPER_ES,
  'coordinates-and-time': COORDINATES_AND_TIME_DEEPER_ES,
  'a-night-at-the-telescope': A_NIGHT_AT_THE_TELESCOPE_DEEPER_ES,
  'from-photons-to-a-number': FROM_PHOTONS_TO_A_NUMBER_DEEPER_ES,
};

/** The lessons, in catalog order (what js/data/investigations.js spreads). */
// The catalog order is the order the lessons are written in this file: the
// registry generator reads it from the text (tools/capability-registries.mjs).
export default [
  WHICH_INSTRUMENT_FOR_WHICH_QUESTION,
  THE_SKY_BACKGROUND,
  COORDINATES_AND_TIME,
  A_NIGHT_AT_THE_TELESCOPE,
  FROM_PHOTONS_TO_A_NUMBER,
];
