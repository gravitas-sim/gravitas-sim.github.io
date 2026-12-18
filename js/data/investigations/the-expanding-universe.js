// =============================================================================
// The Expanding Universe
// -----------------------------------------------------------------------------
// Content only, no imports: every step that needs a live number is handed a
// `ctx` by the engine. The card paragraph is written once in summaries.js (and
// summaries.es.js). Every step carries a `sid`, an opaque stable id that student
// progress is keyed by (js/investigations/progressSchema.js): reword a step,
// move it, translate it, never change its sid.
//
// The instrument is the cosmology family's "hubble-law" tool (js/cosmologyWidgets.js
// over js/kernels/cosmology/fit.js): Hubble's own 24 nebulae (1929, Table 1) and
// the Dark Energy Survey supernovae out to a redshift the student sets, with the
// straight-line slope through the origin. The supernova distances are on the
// release's scale (H0 = 70), so the modern slope shows how the line changes with
// the sample and is not a measurement of the scale. The numbers a student reads
// are checked by tests/cosmologyInvestigations.test.js.
//
// The student takes the slope from the readout with Take reading (the rows of the
// instrument carry ids, so a reading keeps the sample and the range it was taken
// at), and scans the range of the supernova sample for the slope's drift. The
// instrument opens each step at a range that is not one the step asks for, and a
// step that holds a prediction withholds the readout's own explanation.
// =============================================================================

/** `withhold: ['how']` keeps the readout's own explanation from the steps that hold an answer. */
const HUBBLE = (values = {}, withhold) => ({
  id: 'hubble-law',
  values,
  ...(withhold ? { withhold } : {}),
});
const HUBBLE_1929 = { sample: 0, zmax: 0.1 };
/** The opening state of the supernova steps: a range between the two the lesson reads, so no step opens on its answer. */
/** A number to hundredths as the author writes it in a message (no trailing zeros). */
const hundredths = x => Math.round(x * 100) / 100;
const OPENING = { sample: 1, zmax: 0.25 };
const HOW = ['how'];
/** The step this lesson replaced, with its successor and what it asked, in both languages. */
const WAS = (to, en, es) => ({ to, release: '3.1', was: { en, es } });

const THE_EXPANDING_UNIVERSE = {
  id: 'the-expanding-universe',
  thumbnail: 'images/investigations/the-expanding-universe.webp',
  title: 'The Expanding Universe',
  subtitle:
    'Hubble’s line of 1929, and how its slope changes with the range you take',
  duration: '12-20 min',
  level: 'Introductory astronomy',
  audience: 'intro',
  textbook: { chapter: 26, section: '26.5' },
  courseLevel: 'majors',
  depths: ['core', 'quantitative', 'advanced'],
  mathematics: 'algebra',
  prerequisites: [],
  tags: ['galaxies', 'observing'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  retired: {
    'predict-further-out': WAS(
      'predict-the-trend',
      'Fitting the straight line to all the supernovae out to z = 0.5, would the slope stay at about 66, rise well above 66, fall well below 66 or become impossible to fit?',
      'Al ajustar la recta a todas las supernovas hasta z = 0,5, ¿la pendiente se quedaría en unos 66, subiría muy por encima de 66, bajaría muy por debajo de 66 o sería imposible de ajustar?'
    ),
    'further-out': WAS(
      'scan-the-range',
      'Set the range to z ≤ 0.50 and read the number of objects and the slope again (955 objects, 59.35).',
      'Lleva el intervalo a z ≤ 0,50 y lee otra vez el número de objetos y la pendiente (955 objetos, 59,35).'
    ),
    'a-velocity-from-a-distance': WAS(
      'a-velocity-at-a-new-distance',
      'Use the slope of the supernovae out to z = 0.1, 66.33, for a galaxy at a distance of 100 megaparsecs: the velocity, in kilometers per second (6,633).',
      'Usa la pendiente de las supernovas hasta z = 0,1, 66,33, para una galaxia a 100 megapársecs: la velocidad, en kilómetros por segundo (6.633).'
    ),
  },
  objectives: [
    'Fit a straight line through the origin to velocity against distance and read its slope as the Hubble constant',
    'Say why Hubble’s own slope was about six times too large, and what the slope depends on',
    'Scan the range of a supernova sample and show that the slope changes with how far out the sample reaches, then say which range you would quote for a single number called the Hubble constant',
    'Say what a straight line describes well, and where it stops describing the supernovae',
  ],
  steps: [
    {
      sid: 'a-line-through-the-origin',
      type: 'read',
      title: 'A line through the origin',
      body: `In 1929 Edwin Hubble plotted the speed at which 24 nebulae recede from
             us against their distances, and the points lay near a straight line
             through the origin: a galaxy twice as far goes twice as fast. The slope
             of that line, in kilometers per second for each megaparsec, is the
             <strong>Hubble constant</strong>, H<sub>0</sub>.
             \n\nThe instrument opens on a modern sample, the <strong>authentic</strong>
             Type Ia supernovae of the Dark Energy Survey, each with a velocity from
             its redshift and a distance from its brightness. The warm line is the
             best straight line through the origin, and its slope is in the readout.
             The <strong>Sample</strong> control also holds Hubble’s own table, which
             you will choose when a step asks, and <strong>Supernovae out to</strong>
             sets how far out the supernovae reach.`,
      tool: HUBBLE(OPENING, HOW),
    },
    {
      sid: 'predict-the-slope',
      type: 'predict',
      reveal: 'hubbles-slope',
      title: 'How steep is it',
      body: `The slope on the screen is the slope of modern supernovae. Hubble’s
             own nebulae are the other choice of the Sample control, and his
             distances came from the brightness of single stars. Do not change the
             instrument yet.`,
      prompt:
        'Compared with the slope on the screen, Hubble’s own slope will be&hellip;',
      options: [
        'close to it, because the universe has not changed',
        'about half of it',
        'several times larger',
        'zero, because his points scatter too much for a line',
      ],
      answer: 2,
      hints: [
        'A slope is a speed divided by a distance. In 1929 the speeds came from spectra and the distances from the apparent brightness of single stars whose true brightness was not yet known. Which measurement was the less sure, and which way would it push the ratio?',
      ],
      because:
        'It will be several times larger, about six. The speeds are measured well; the distances were not, and a slope is speed divided by distance, so distances that are too small make a slope that is too large. The next step reads it.',
      tool: HUBBLE(OPENING, HOW),
    },
    {
      sid: 'hubbles-slope',
      type: 'measure',
      title: 'Hubble’s slope',
      body: `Choose <strong>Hubble’s 24 nebulae</strong> with the Sample control.
             Then take the <strong>slope through the origin</strong> and its
             <strong>error</strong> from the readout.`,
      fields: [
        {
          id: 'h0',
          label: 'Slope',
          unit: 'km/s/Mpc',
          want: '424',
          source: { tool: 'h0' },
        },
        {
          id: 'sigma',
          label: 'Its error',
          unit: 'km/s/Mpc',
          want: '42',
          source: { tool: 'sigma' },
        },
      ],
      validate: (v, _ctx, got = {}) => {
        if (![v.h0, v.sigma].every(Number.isFinite)) return null;
        if (Math.abs(v.h0 - 424) <= 3 && Math.abs(v.sigma - 42) <= 2.5) {
          return {
            level: 'ok',
            message:
              '424 ± 42 kilometers per second per megaparsec from 24 nebulae, 6.1 times the modern 70. Hubble himself quoted about 500. The line is a good fit to his points, but the scale is wrong: his distances were too small, mostly because the brightness of the stars he used as yardsticks was not yet calibrated.',
          };
        }
        if (got.h0?.s && got.h0.s.sample !== 0) {
          return {
            level: 'error',
            message:
              'That reading was taken from the supernovae. Choose Hubble’s 24 nebulae with the Sample control, then take the slope and its error again.',
          };
        }
        return {
          level: 'error',
          message:
            'With Hubble’s 24 nebulae chosen, read “Slope through the origin (Hubble constant)” and “Error on the slope”.',
        };
      },
      // The readout's own explanation holds the answer of predict-the-trend (and, for Hubble's table, this step's slope), so it is held here.
      tool: HUBBLE(OPENING, HOW),
    },
    {
      sid: 'does-it-need-the-origin',
      type: 'question',
      kind: 'choice',
      title: 'Does the line need to pass through zero',
      body: `The instrument also lists the slope when the line is free to miss the
             origin: 454 ± 75, against 424 ± 42 through it.`,
      prompt: 'What do the two slopes say?',
      options: [
        'They differ by 30, well inside their errors: the data do not need a line that misses the origin, and the simpler line is enough',
        'They differ, so one of the two fits must be wrong',
        'The free line is better because its slope is larger',
        'A slope with a bigger error is the more accurate one',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'differ-means-wrong',
          option: 1,
          say: 'Two estimates of one quantity always differ a little. What matters is the difference against the errors: 30 against 42 and 75 is a fraction of one error.',
        },
        {
          id: 'bigger-better',
          option: 2,
          say: 'A larger slope is not a better one. The free line has more freedom and so a larger error, and the data cannot tell the two apart.',
        },
      ],
      hints: [
        'Compare the difference of the slopes with the errors, not with the slopes themselves.',
      ],
      because:
        'The difference, 30, is smaller than either error. A line through the origin is also what an expanding universe predicts: at zero distance the recession is zero. The simpler line loses nothing here.',
      tool: HUBBLE(HUBBLE_1929),
    },
    {
      sid: 'a-modern-sample',
      type: 'measure',
      title: 'A modern sample',
      body: `Now choose the <strong>Dark Energy Survey supernovae</strong> and set
             <strong>Supernovae out to</strong> to <strong>z ≤ 0.10</strong>. These
             are Type Ia supernovae, each with a distance from its brightness and a
             velocity from its redshift. Take the <strong>number of objects</strong>
             and the <strong>slope</strong>.`,
      fields: [
        {
          id: 'n',
          label: 'Objects in the fit',
          want: '197',
          source: { tool: 'n' },
        },
        {
          id: 'h0',
          label: 'Slope',
          unit: 'km/s/Mpc',
          want: '66.3',
          source: { tool: 'h0' },
        },
      ],
      validate: (v, _ctx, got = {}) => {
        if (![v.n, v.h0].every(Number.isFinite)) return null;
        if (v.n === 197 && Math.abs(v.h0 - 66.33) <= 0.3) {
          return {
            level: 'ok',
            message:
              '197 supernovae and a slope of 66.33 ± 0.24: about 70, with an error of a third of one percent. The scale of these distances is fixed by the survey’s release, so the instrument is showing how the slope depends on the sample, not measuring the scale. The scale comes from the distance ladder.',
          };
        }
        if (got.h0?.s && got.h0.s.sample !== 1) {
          return {
            level: 'error',
            message:
              'That reading was taken from Hubble’s nebulae. Choose “Dark Energy Survey supernovae” with the Sample control, set Supernovae out to z ≤ 0.10, and take the two readings again.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose “Dark Energy Survey supernovae”, set Supernovae out to z ≤ 0.10, and take “Objects in the fit” and the slope through the origin.',
        };
      },
      tool: HUBBLE(OPENING, HOW),
    },
    {
      sid: 'predict-the-trend',
      type: 'predict',
      reveal: 'scan-the-range',
      title: 'Going further out',
      body: `You have the slope for supernovae out to z ≤ 0.10. The
             <strong>Supernovae out to</strong> control goes from z ≤ 0.05 to
             z ≤ 0.50, where the farthest light has traveled for about five
             billion years. Do not change the instrument yet.`,
      prompt:
        'As you widen the range from z ≤ 0.05 to z ≤ 0.50, the slope through the origin will&hellip;',
      options: [
        'stay at about the same value',
        'rise steadily',
        'fall steadily',
        'wander up and down with no trend',
      ],
      answer: 2,
      hints: [
        'Think about whether the far supernovae lie above or below an extension of the line that the near ones make.',
      ],
      because:
        'It falls, and keeps falling. The far supernovae lie below the straight line the near ones make, so the best line through the origin tilts down as they join the sample. The next step scans it.',
      tool: HUBBLE(OPENING, HOW),
    },
    {
      sid: 'scan-the-range',
      type: 'measure',
      title: 'Scan the range',
      body: `Keep the Sample on the Dark Energy Survey supernovae. Set
             <strong>Supernovae out to</strong> to a range of your choice and take
             the slope; then change the range and take it again. Do this at five
             different ranges, and spread them: one near the low end of the
             control, one near the high end, and three between. Watch the warm line
             and the points as the far ones join.`,
      fields: [
        {
          id: 's1',
          label: 'Slope at the first range',
          unit: 'km/s/Mpc',
          source: { tool: 'h0' },
        },
        {
          id: 's2',
          label: 'Slope at the second range',
          unit: 'km/s/Mpc',
          source: { tool: 'h0' },
        },
        {
          id: 's3',
          label: 'Slope at the third range',
          unit: 'km/s/Mpc',
          source: { tool: 'h0' },
        },
        {
          id: 's4',
          label: 'Slope at the fourth range',
          unit: 'km/s/Mpc',
          source: { tool: 'h0' },
        },
        {
          id: 's5',
          label: 'Slope at the fifth range',
          unit: 'km/s/Mpc',
          source: { tool: 'h0' },
        },
      ],
      validate: (v, _ctx, got = {}) => {
        const ids = ['s1', 's2', 's3', 's4', 's5'];
        if (!ids.every(id => Number.isFinite(v[id]))) return null;
        const z = ids.map(id => got[id]?.s?.zmax);
        const known = z.every(Number.isFinite);
        let lo = Math.min(...ids.map(id => v[id]));
        let hi = Math.max(...ids.map(id => v[id]));
        let first = null;
        let last = null;
        if (known) {
          if (ids.some(id => got[id].s.sample !== 1)) {
            return {
              level: 'error',
              message:
                'A reading was taken from Hubble’s nebulae, which have no range to scan. Choose “Dark Energy Survey supernovae” with the Sample control and take that slope again.',
            };
          }
          const keys = z.map(x => Math.round(x * 100));
          if (new Set(keys).size < 5) {
            return {
              level: 'error',
              message:
                'Two of your readings were taken at the same range. Change Supernovae out to before each reading, so that the five are five different ranges.',
            };
          }
          const nearest = Math.min(...z);
          const farthest = Math.max(...z);
          if (farthest - nearest < 0.25) {
            return {
              level: 'error',
              message: `Your five ranges run only from z ≤ ${hundredths(nearest)} to z ≤ ${hundredths(farthest)}. A scan that stays in one part of the control cannot show a trend: take one near the low end, z ≤ 0.10 or less, and one near the high end, z ≤ 0.40 or more, and three between.`,
            };
          }
          const order = z.map((x, i) => i).sort((a, b) => z[a] - z[b]);
          first = { z: z[order[0]], h: v[ids[order[0]]] };
          last = { z: z[order[4]], h: v[ids[order[4]]] };
        } else if (hi - lo < 3) {
          return {
            level: 'error',
            message:
              'Your five slopes are almost the same, so the five ranges cannot have been spread across the control. Take one near z ≤ 0.05, one near z ≤ 0.50 and three between, and look at how the slope changes.',
          };
        }
        const text = first
          ? `Your nearest range, z ≤ ${hundredths(first.z)}, gave ${first.h} and your farthest, z ≤ ${hundredths(last.z)}, gave ${last.h} kilometers per second per megaparsec.`
          : `Your slopes run from ${hi} to ${lo} kilometers per second per megaparsec.`;
        const falling = first ? last.h < first.h - 3 : true;
        if (!falling) {
          return {
            level: 'warn',
            message: `${text} The slope did not fall as the range grew. Check that each reading was taken after the range was changed, and that the farthest range is near the top of the control.`,
          };
        }
        return {
          level: 'ok',
          message: `${text} The same supernovae, measured the same way, give a slope that depends on how far out you look: the slope falls as the range reaches farther.`,
        };
      },
      tool: HUBBLE(OPENING, HOW),
    },
    {
      sid: 'which-range-to-quote',
      type: 'question',
      kind: 'choice',
      title: 'Which range gives the Hubble constant',
      body: `Your scan gave a different slope at every range, and the error beside
             each one is only a few tenths. The Hubble constant is one number.
             Look at where your readings stay close together and where they
             drift.`,
      prompt:
        'Which would you quote as the Hubble constant from these supernovae?',
      options: [
        'The farthest range, because it holds the most supernovae and so has the smallest error',
        'The average of your five slopes, because each is a measurement of the same constant',
        'A near range, but not the very nearest: the slope there changes little with the range, and each supernova is far enough that its own motion through space is small beside the expansion',
        'None of them: the slopes disagree, so the supernovae cannot give a Hubble constant at all',
      ],
      answer: 2,
      misconceptions: [
        {
          id: 'smallest-error',
          option: 0,
          say: 'A small error says how tightly the line fits that sample, not how close the slope is to the constant. Your own scan shows the slope falling by many of those errors as the range grows.',
        },
        {
          id: 'average-of-ranges',
          option: 1,
          say: 'The five readings are not five measurements of one thing: each is a fit to a sample of a different reach, and the farthest ones pull the slope down. An average blends the near slope with the far one.',
        },
        {
          id: 'none',
          option: 3,
          say: 'Look at the near end of your scan: there the readings agree to within a fraction of a unit. It is further out that they depart, so the data do say something; they say it for a range.',
        },
      ],
      hints: [
        'Compare your readings at the two lowest ranges. Where does the slope stop changing much?',
      ],
      because:
        'A near range. At the near end your readings agree closely and further out they drift down: a straight line describes the nearby universe, and that is where one Hubble constant is defined. The very nearest galaxies are no better, because each one’s own motion through space is a large part of its speed, which matters below z of about 0.02 and is left out here.',
      tool: HUBBLE(OPENING, HOW),
    },
    {
      sid: 'why-it-changes',
      type: 'question',
      kind: 'choice',
      title: 'Why the slope changes',
      body: `Your scan found the slope falling as the range reached farther out:
             about 66 for the nearest ranges and about 59 out to z = 0.5. Both ends
             are one kind of supernova, measured the same way.`,
      prompt: 'Which explanation fits what you saw?',
      options: [
        'The far supernovae were measured badly, and the error pulls the line down',
        'Past a small redshift, velocity against distance is no longer a straight line, because the expansion rate was not the same in the past; a line through the origin is the wrong shape there',
        'The Hubble constant really is 59 for distant galaxies and 66 for near ones, at the same time',
        'Light from far galaxies is absorbed, which lowers their velocities',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'bad-data',
          option: 0,
          say: 'The error bars are no larger for the far supernovae in a way that matters, and the slope fell by many times its error: a systematic shape, not noise.',
        },
        {
          id: 'two-constants',
          option: 2,
          say: 'There is one expansion rate today. The far supernovae show the universe as it was, and the expansion rate then was different; a straight line has one slope and cannot follow that.',
        },
      ],
      hints: [
        'A line through the origin is the shape at small redshift. Ask what changes for light that has traveled a long time.',
      ],
      because:
        'The relation is a line only for small redshifts, where the light has traveled a short time. Farther out the distance depends on how the expansion rate changed along the way, and the line bends. The Hubble constant is the slope at zero distance, which a fit to the whole sample misses; the next investigations ask what the bend itself says.',
      tool: HUBBLE(OPENING, HOW),
    },
    {
      sid: 'what-you-worked-out',
      type: 'read',
      title: 'What you worked out',
      body: `Hubble’s 24 nebulae give a slope of 424 ± 42 kilometers per second
             per megaparsec, six times the modern value, because his distances
             were too small. Modern supernovae out to z = 0.1 give 66.33 ± 0.24 on
             a distance scale fixed by their release, and out to z = 0.5 they give
             59.35 ± 0.20. You scanned the range yourself and saw the slope fall
             as it widened, and you chose a near range to quote: a straight line
             through the origin is only right nearby.
             \n\nNot done here: the distance scale itself, which comes from the
             rungs of the distance ladder; the supernovae’s errors are
             statistical only; and the fit does not allow for the supernovae’s own
             peculiar velocities, which matter below z of about 0.02. The bend of
             the relation is the subject of <em>The Shape of Expansion</em>.`,
      tool: HUBBLE({ sample: 1, zmax: 0.5 }),
    },
  ],
};

export default THE_EXPANDING_UNIVERSE;
