// =============================================================================
// How far, and how sure? and What Gaia does not see (Prompt 233, Part B)
// -----------------------------------------------------------------------------
// Two investigations at three depths, in one module that also carries their Spanish words,
// their deeper steps and their instructor content: this is the one closure file the prompt
// adds (D-R10-233-08), because the shared sequence files sit at their line ceilings. The
// per-lesson path every loader builds from an id is a one-line re-export of a named export
// here, and the instructor modules read INSTRUCTOR. No imports: every number a step states is
// recomputed in tests/gaiaLessons.test.js from the instruments (js/gaiaWidgets.js over
// js/gaiaField.js and the kernel js/kernels/galactic/gaia.js), and every number about NGC 2420
// or the validation is held to tests/fixtures/gaia-workflows/results.json or the dataset.
// Every step carries a `sid`, an opaque stable id that student progress is keyed by.
//
// What they teach is the assumptions: a parallax measures 1 over the distance with an error,
// a prior is a stated option and not a correction, the zero point is a stated offset whose own
// uncertainty is not known here, and a sample is what passed its cuts. The cluster's distance
// is stated with its labels (statistics only, no systematic floor, leg E1 NOT RUN, not validated
// against a published catalog) and no universal correction is applied to anything.
// =============================================================================

const near = (x, target, tolerance) =>
  Number.isFinite(x) && Math.abs(x - target) <= tolerance;

/** The distance panel: plx and err in mas, zp the zero point in mas (0 none), prior 0 none or 1 falling as exp(-r/L), L in kpc, range the plot's far edge in kpc, mu the proper motion in mas/yr (0 none). */
const DIST = (values = {}, start) => ({
  id: 'gaia-distance',
  ...(start && { start }),
  values: {
    plx: 0.4,
    err: 0.05,
    zp: 0,
    prior: 0,
    L: 1,
    range: 10,
    mu: 0,
    ...values,
  },
});
/** Where the distance panel opens when a step asks the student to set it: a parallax of zero, so it reads no distance. */
const NO_PARALLAX = { plx: 0, err: 0.05 };
/** Where the sample panel opens when the step asks the student to add a cut: no cut at all. */
const NO_CUT = { mag: 17.5, poe: 0, ruwe: 1.4 };
/** The sample panel: view 0 color and magnitude, 1 velocities; mag the magnitude limit (17.5 off), poe the parallax-over-error minimum (0 off), ruwe the RUWE limit (1.4 off), zp 1 applies a zero point per star. */
const SAMP = (values = {}, start) => ({
  id: 'gaia-sample',
  ...(start && { start }),
  values: { view: 0, mag: 17.5, poe: 0, ruwe: 1.4, zp: 1, ...values },
});

// ---------------------------------------------------------------------------
// How far, and how sure?
// ---------------------------------------------------------------------------

export const HOW_FAR_AND_HOW_SURE = {
  id: 'how-far-and-how-sure',
  thumbnail: 'images/investigations/how-far-and-how-sure.webp',
  title: 'How far, and how sure?',
  subtitle:
    'A parallax measures one over the distance, with an error: draw the likelihood, see when it gives a distance and when it gives only a limit, and what a prior and a zero point do',
  duration: '8-12 min',
  level: 'Introductory astronomy',
  audience: 'intro',
  textbook: { chapter: 19, section: null },
  courseLevel: 'majors',
  mathematics: 'algebra',
  prerequisites: ['the-suns-motion'],
  tags: ['galaxies', 'stars', 'observing'],
  lock: { placement: true, inspector: true },
  // The panel is the subject: no staged star sits behind it.
  canvas: 'quiet',
  depths: ['core', 'quantitative', 'advanced'],
  objectives: [
    'Turn a parallax and its error into a distance with an interval, and say why the interval is not symmetric',
    'Say when a parallax supports a distance and when it supports only a lower limit or nothing, using the corrected parallax over its error',
    'Say what a negative parallax means and why it is kept, not thrown away',
    'Say what a prior adds, what it assumes about the sample, and what the zero point does to a distance',
  ],
  steps: [
    {
      sid: 'a-parallax-is-not-a-distance',
      canvas: 'quiet',
      type: 'read',
      title: 'A parallax is not a distance',
      body: `As the Earth goes round the Sun a nearby star seems to shift against the stars behind it. Half the
             size of that shift is its <strong>parallax</strong>, and in milliarcseconds it is one divided by the
             distance in kiloparsecs.\n\nBut Gaia measures the parallax, not the distance, and it measures it with an
             <strong>error</strong>. So what is known is a likelihood: how well each possible distance agrees with the
             number measured. The panel draws that likelihood for a parallax and an error that you set (they are inputs,
             not a Gaia star). Try the two controls and watch what each does to the curve.`,
      tool: DIST({}, NO_PARALLAX),
    },
    {
      sid: 'commit-to-a-distance',
      type: 'predict',
      reveal: 'read-the-distance',
      title: 'Commit to a distance',
      body: `A star’s parallax is measured as 0.40 mas, with an error of 0.05 mas. Before you set the panel to those
             numbers, say where the likelihood of its distance should peak. The panel is open at a different star, and
             the answer is held until you commit.`,
      prompt: 'Where does the likelihood of the distance peak?',
      options: [
        'At 0.4 kpc, the parallax read as a distance',
        'At 8 kpc, the parallax divided by its error',
        'At 2.5 kpc, one divided by the parallax',
        'At 0.05 kpc, the error read as a distance',
      ],
      answer: 2,
      hints: [
        'A star at 1 kpc has a parallax of 1 mas. What distance has a parallax of 0.4 mas?',
      ],
      because:
        'At 2.5 kpc. A parallax is the inverse of a distance, so the distance that agrees best with 0.40 mas is one divided by 0.40. The error does not move the peak; it sets how wide the likelihood is.',
      tool: DIST({}, NO_PARALLAX),
    },
    {
      sid: 'read-the-distance',
      type: 'measure',
      title: 'Read the distance and its interval',
      body: `Set the panel to a parallax of 0.40 mas and an error of 0.05 mas, with no prior and no zero point. Read
             the distance from the likelihood and the two ends of its 68 percent interval.`,
      fields: [
        {
          id: 'distance',
          label: 'Distance, the maximum of the likelihood',
          unit: 'kpc',
          want: '2.5',
        },
        {
          id: 'lo',
          label: 'Lower end of the interval',
          unit: 'kpc',
          want: '2.22',
        },
        {
          id: 'hi',
          label: 'Upper end of the interval',
          unit: 'kpc',
          want: '2.86',
        },
      ],
      validate: v => {
        if (![v.distance, v.lo, v.hi].every(Number.isFinite)) return null;
        if (
          near(v.distance, 2.5, 0.05) &&
          near(v.lo, 2.22, 0.04) &&
          near(v.hi, 2.86, 0.04)
        ) {
          return {
            level: 'ok',
            message:
              'The distance is 2.5 kpc and the 68 percent interval runs from 2.22 to 2.86 kpc. The interval is the likelihood’s, not a bare 1 divided by the parallax: it is one divided by (parallax plus the error) and one divided by (parallax minus the error).',
          };
        }
        return {
          level: 'error',
          message:
            'Set the parallax to 0.40 and the error to 0.05, prior off, and read the “Distance from the likelihood” line: a distance with an interval from a lower to an upper end.',
        };
      },
      tool: DIST({}, { plx: 0.25, err: 0.1 }),
    },
    {
      sid: 'why-the-interval-leans',
      type: 'question',
      kind: 'choice',
      title: 'An interval that leans',
      body: `The interval runs from 2.22 to 2.86 kpc around 2.5: it reaches 0.28 kpc below and 0.36 above. The error
             in the parallax is the same size on both sides.`,
      prompt: 'Why is the interval longer on the far side?',
      options: [
        'Gaia measures faint, distant stars less well',
        'The error in distance is 1 divided by the parallax error, so it is the same on both sides',
        'Equal steps in parallax are unequal steps in distance: a smaller parallax is a larger distance',
        'The panel is biased toward large distances',
      ],
      answer: 2,
      hints: [
        'Work out the distance at a parallax 0.05 above and 0.05 below 0.40. Are the two steps from 2.5 equal?',
      ],
      because:
        'The parallax is symmetric and the distance is not. A parallax of 0.35 mas is 2.86 kpc, a step of 0.36 from 2.5; a parallax of 0.45 mas is 2.22 kpc, a step of 0.28. Because distance goes as one over parallax, an error of the same size either way is a longer step on the side of the smaller parallax.',
      misconceptions: [
        {
          id: 'faint',
          option: 0,
          say: 'The error is the same 0.05 mas on both sides here. The lean is a property of one divided by the parallax, not of how well Gaia saw the star.',
        },
      ],
      tool: DIST(),
    },
    {
      sid: 'try-the-controls',
      type: 'explore',
      title: 'Make the parallax worse',
      body: `Raise the parallax error and watch the likelihood. Then try the “Low signal” and “Negative parallax”
             buttons. Notice where the likelihood has a maximum, whether it falls to nothing on the far side, and what
             the lines on the right say a parallax supports.`,
      checklist: [
        'The likelihood widens as the error rises, and its peak stays at one divided by the parallax',
        'With “Low signal”, look at the far side of the likelihood and at what the lines on the right say about the interval',
        'With “Negative parallax”, look at whether the panel gives a distance',
      ],
      tool: DIST({ err: 0.09 }),
    },
    {
      sid: 'when-it-is-too-faint',
      type: 'question',
      kind: 'choice',
      title: 'A parallax as large as its error',
      body: `Press “Low signal”: a parallax of 0.10 mas with an error of 0.10 mas, a corrected parallax equal to its
             error. The panel says what this supports.`,
      prompt: 'What can be said about the distance of this star?',
      options: [
        'It is 10 kpc away, with an uncertainty',
        'It is at least about 5 kpc away, and the data give no upper end',
        'It is at 0.1 kpc',
        'Nothing at all: a parallax this small is not data',
      ],
      answer: 1,
      hints: [
        'Read the interval: it starts at a lower end and says it has no far end.',
      ],
      because:
        'The lower end of the 68 percent interval is 5 kpc and the likelihood does not fall at large distance, so the parallax supports a lower limit, not a measured distance. One divided by 0.10 is 10 kpc, the maximum of the likelihood, but the curve is so wide that any larger distance fits nearly as well.',
      misconceptions: [
        {
          id: 'one-over-p',
          option: 0,
          say: 'One divided by the parallax is where the likelihood peaks, not a distance with an uncertainty here: the curve is open on the far side, so the data cannot say the star is not farther.',
        },
        {
          id: 'nothing',
          option: 3,
          say: 'The parallax does say something: the star is probably not nearer than the lower end. A measurement with a large error is weak evidence, not no evidence.',
        },
      ],
      tool: DIST({ plx: 0.1, err: 0.1, range: 20 }),
    },
    {
      sid: 'a-negative-parallax',
      type: 'question',
      kind: 'choice',
      title: 'A negative parallax',
      body: `Press “Negative parallax”: a measured parallax of −0.10 mas with an error of 0.05 mas. A catalog can
             hold such a number, because a measurement with noise can come out below zero for a faraway star.`,
      prompt: 'What does the panel give for this star, and why?',
      options: [
        'A distance of −10 kpc, which a student should ignore',
        'A distance of zero: the star is at the Sun',
        'The star is rejected as a bad measurement',
        'A likelihood and no distance: the corrected parallax is not positive, so one divided by it is not a distance',
      ],
      answer: 3,
      hints: ['Read the line that says what the parallax supports.'],
      because:
        'A likelihood and no distance. One divided by a negative number is not a distance, so the panel draws the likelihood and says there is nothing to report. The star is not bad: its measurement says only that it is far, or that the noise went the wrong way. Throwing out negative parallaxes would cut the noisy half of a sample and bias what is left.',
      misconceptions: [
        {
          id: 'negative-distance',
          option: 0,
          say: 'There is no such thing as a negative distance. The panel does not invent one: it draws the likelihood and says there is no distance.',
        },
        {
          id: 'reject',
          option: 2,
          say: 'A negative parallax is an honest measurement with noise on it. Rejecting it throws away the information that the star is faint in parallax, and biases the sample.',
        },
      ],
      tool: DIST({ plx: -0.1, err: 0.05, range: 20 }),
    },
    {
      sid: 'what-you-worked-out',
      type: 'read',
      title: 'What you worked out',
      body: `A parallax is one over a distance, measured with an error. What it supports is a likelihood: a maximum at
             one divided by the corrected parallax, an interval that leans toward the far side, a lower limit when the
             parallax is no larger than its error, and nothing but the likelihood when it is not positive. A point
             distance needs a corrected parallax at least five times its error. Nothing here was corrected beyond the
             numbers you set.`,
      tool: DIST(),
    },
  ],
};

export const HOW_FAR_AND_HOW_SURE_DEEPER = {
  id: 'how-far-and-how-sure',
  retired: {
    'where-the-threshold-falls': {
      to: 'find-the-error-that-ends-the-distance',
      release: '3.1',
      was: {
        en: 'Choose, from four options, the error at which a parallax of 0.40 mas stops supporting a point distance.',
        es: 'Elegir, entre cuatro opciones, el error con el que un paralaje de 0,40 mas deja de apoyar una distancia puntual.',
      },
    },
  },
  steps: [
    {
      sid: 'the-relative-error',
      after: 'read-the-distance',
      depth: 'quantitative',
      type: 'measure',
      title: 'The error in the distance',
      body: `For the 0.40 mas parallax with an error of 0.05 mas, the panel says the corrected parallax is a number of
             times its error. The relative error of the distance equals the relative error of the parallax. Give it as a
             percent.`,
      fields: [
        {
          id: 'relative',
          label: 'Error of the parallax as a share of the parallax',
          unit: 'percent',
          want: '12.5',
        },
      ],
      validate: v => {
        if (!Number.isFinite(v.relative)) return null;
        if (near(v.relative, 12.5, 1)) {
          return {
            level: 'ok',
            message:
              '0.05 divided by 0.40 is 12.5 percent, and the interval of 2.22 to 2.86 kpc is about 13 percent either side of 2.5. For a parallax a few times larger than its error the distance’s relative error is the parallax’s, to a good approximation; the approximation fails as the ratio falls, which is why the interval leans.',
          };
        }
        return {
          level: 'error',
          message:
            'Divide the error (0.05) by the parallax (0.40), and give the result in percent. The panel’s “times its error” is the inverse of this.',
        };
      },
      tool: DIST(),
    },
    {
      sid: 'find-the-error-that-ends-the-distance',
      after: 'the-relative-error',
      depth: 'quantitative',
      type: 'measure',
      decides:
        'the error at which to stop reporting a distance, and whether to trust the panel’s line or the look of the curve',
      title: 'Make the star worse',
      body: `A point distance needs a corrected parallax at least five times its error: a stated choice, not a law. The
             panel opens at a parallax of 0.40 mas with a small error. Raise the error one step at a time (the slider
             moves in 0.01 mas) until you would no longer report a distance for this star, and read what the panel
             says it supports at each step. Record the largest error at which it still supports a point distance.`,
      fields: [
        {
          id: 'error',
          label: 'Largest error that still supports a point distance',
          unit: 'mas',
          want: '0.08',
        },
      ],
      validate: v => {
        if (!Number.isFinite(v.error)) return null;
        if (near(v.error, 0.08, 0.005)) {
          return {
            level: 'ok',
            message:
              'At 0.08 mas the corrected parallax is 5 times its error, and at 0.09 the panel changes to low signal. The threshold of five is a stated choice: below it the distance is the maximum of a wide likelihood and not a measurement.',
          };
        }
        if (v.error > 0.08)
          return {
            level: 'error',
            message:
              'Past that error the panel has already changed: read its status line at the value you gave. A point distance needs the parallax to be at least five times the error.',
          };
        return {
          level: 'error',
          message:
            'The panel still supports a point distance at a larger error than that. Keep raising the error by one step and watch for the status line to change.',
        };
      },
      tool: DIST({ err: 0.08 }, { plx: 0.4, err: 0.02 }),
    },
    {
      sid: 'an-interval-with-no-far-end',
      after: 'find-the-error-that-ends-the-distance',
      depth: 'quantitative',
      type: 'measure',
      title: 'An interval with no far end',
      body: `Press “Low signal” (0.10 mas, error 0.10 mas) and read the lower end of the 68 percent interval. Then
             raise the parallax to 0.15 mas and read both ends.`,
      fields: [
        { id: 'lo', label: 'Lower end at 0.10 mas', unit: 'kpc', want: '5.0' },
        { id: 'hi', label: 'Upper end at 0.15 mas', unit: 'kpc', want: '20' },
      ],
      validate: v => {
        if (![v.lo, v.hi].every(Number.isFinite)) return null;
        if (near(v.lo, 5, 0.1) && near(v.hi, 20, 0.5)) {
          return {
            level: 'ok',
            message:
              'At 0.10 mas the interval starts at 5 kpc and has no far end; at 0.15 mas it closes, at 20 kpc. The far end appears only when the corrected parallax exceeds its error: one divided by (parallax minus error) is finite only then.',
          };
        }
        return {
          level: 'error',
          message:
            'With 0.10 mas and an error of 0.10, read the lower end (the interval has no upper one); then set the parallax to 0.15 and read the upper end, one divided by 0.05.',
        };
      },
      tool: DIST({ plx: 0.1, err: 0.1, range: 30 }, { plx: 0.4, err: 0.05 }),
    },
    {
      sid: 'from-parallax-to-speed',
      after: 'an-interval-with-no-far-end',
      depth: 'quantitative',
      type: 'measure',
      title: 'From a parallax to a speed',
      body: `A star’s proper motion is 5 mas/yr. At a distance, that angle per year is a speed across the sky: 4.74 km/s
             for each mas/yr at 1 kpc. Set the parallax to 0.40 mas with an error of 0.05 mas and the proper motion to 5.0
             mas/yr, and read the tangential speed and its interval.`,
      fields: [
        { id: 'speed', label: 'Tangential speed', unit: 'km/s', want: '59.3' },
        {
          id: 'lo',
          label: 'Lower end of the interval',
          unit: 'km/s',
          want: '52.7',
        },
        {
          id: 'hi',
          label: 'Upper end of the interval',
          unit: 'km/s',
          want: '67.7',
        },
      ],
      validate: v => {
        if (![v.speed, v.lo, v.hi].every(Number.isFinite)) return null;
        if (
          near(v.speed, 59.3, 0.5) &&
          near(v.lo, 52.7, 0.6) &&
          near(v.hi, 67.7, 0.6)
        ) {
          return {
            level: 'ok',
            message:
              '4.74 times 5 times 2.5 kpc is 59.3 km/s, and the interval is the distance’s interval multiplied by the same factor, 52.7 to 67.7 km/s. The speed inherits the distance’s lean; and the proper motion’s own error is not in this number.',
          };
        }
        return {
          level: 'error',
          message:
            'Set the proper motion to 5.0 mas/yr and read the “Tangential speed” line: the distance of 2.5 kpc and its interval, each times 4.74 times 5.',
        };
      },
      tool: DIST({ mu: 5 }),
    },
    {
      sid: 'why-one-over-p-is-biased',
      after: 'from-parallax-to-speed',
      depth: 'quantitative',
      type: 'question',
      kind: 'choice',
      title: 'Averaging one over the parallax',
      body: `The validation drew many noisy parallaxes of stars at one true distance and averaged one over each. At a
             parallax five times its error the mean came out 1.043 times the true distance; at ten times, 1.010; at twenty
             times, 1.003. The median of one over the parallax, at twenty times, was 1.00007 of the true distance.`,
      prompt: 'What does this say?',
      options: [
        'Gaia’s parallaxes are biased high',
        'One over the parallax is never a good estimate of the distance',
        'The bias is the zero point',
        'The mean of one over a noisy parallax is biased high, by a share that falls as the parallax grows against its error, and the median, where it was checked, is not',
      ],
      answer: 3,
      hints: [
        'Which of the two, the mean or the median, stayed near 1.000 at twenty times? What does the share do as the ratio rises?',
      ],
      because:
        'The bias is in the average of one over p, not in p. A noisy p sometimes comes out small, and one over a small p is a very large distance; the average is pulled up by those, by 4.3 percent at a ratio of five and 0.25 percent at twenty. The median is not pulled: one over a parallax keeps its order, so the median of one over p is one over the median of p, as the median at twenty times shows (1.00007). It is a property of the inversion, so it is stated and shown, and no blanket correction is applied to any sample.',
      misconceptions: [
        {
          id: 'gaia-biased',
          option: 0,
          say: 'The parallaxes here were drawn with no bias at all. The bias comes from taking one over a noisy number.',
        },
        {
          id: 'zero-point',
          option: 2,
          say: 'The zero point is an offset in the measurement and is a separate matter (later). This bias is there with no zero point at all.',
        },
      ],
      tool: DIST({ plx: 0.4, err: 0.08 }),
    },
    {
      sid: 'justify-a-report',
      after: 'why-one-over-p-is-biased',
      depth: 'quantitative',
      type: 'question',
      kind: 'short',
      title: 'Report a distance',
      body: `A catalog lists a star with a parallax of 0.10 mas and an error of 0.10 mas, and a student writes
             “the star is 10 kpc away”.`,
      prompt:
        'Say what is wrong with the sentence, and write what the parallax supports instead, using numbers from the panel.',
      rubric:
        'Credit for saying that 10 kpc is one over the parallax, the maximum of a very wide likelihood, and not a measured distance; for the lower end of about 5 kpc and the missing far end; and for stating the corrected parallax over its error (1) against the threshold (5). Do not credit an answer that only says the error is large.',
      rubricCriteria: [
        {
          name: 'Says what is wrong with the single number',
          kind: 'correctness',
          levels: [
            {
              label: 'Full',
              points: 3,
              text: 'Says that 10 kpc is only where the likelihood peaks, the curve is open on the far side, and the parallax supports a lower limit.',
            },
            {
              label: 'Partly',
              points: 1,
              text: 'Says the error is large or the number is uncertain, without saying why the far side is open.',
            },
            {
              label: 'Not yet',
              points: 0,
              text: 'Accepts 10 kpc, or replaces it with another single distance.',
            },
          ],
        },
        {
          name: 'Writes the supported statement',
          kind: 'reasoning',
          levels: [
            {
              label: 'Full',
              points: 2,
              text: 'Writes that the star is probably at least 5 kpc away, with no upper end from these data.',
            },
            { label: 'Not yet', points: 0, text: 'Writes no limit.' },
          ],
        },
        {
          name: 'Uses the panel’s numbers',
          kind: 'uncertainty',
          levels: [
            {
              label: 'Full',
              points: 2,
              text: 'Gives the corrected parallax over its error (1) and compares it with the threshold of 5.',
            },
            {
              label: 'Not yet',
              points: 0,
              text: 'Gives no number from the panel.',
            },
          ],
        },
        {
          name: 'Answers the question asked',
          kind: 'completion',
          levels: [
            { label: 'Full', points: 1, text: 'Addresses both parts.' },
            { label: 'Not yet', points: 0, text: 'Addresses one part.' },
          ],
        },
      ],
      tool: DIST({ plx: 0.1, err: 0.1, range: 20 }),
    },
    {
      sid: 'add-a-prior',
      after: 'justify-a-report',
      depth: 'advanced',
      type: 'measure',
      title: 'Add a prior',
      body: `Press “Low signal” and switch the prior on, with a scale length of 1 kpc. The prior says how stars are
             spread along the line of sight: here a space density that falls as exp(−r ÷ L). Read the median of the posterior
             and its 68 percent interval.`,
      fields: [
        { id: 'median', label: 'Posterior median', unit: 'kpc', want: '5.11' },
        { id: 'lo', label: 'Lower end', unit: 'kpc', want: '3.85' },
        { id: 'hi', label: 'Upper end', unit: 'kpc', want: '6.93' },
      ],
      validate: v => {
        if (![v.median, v.lo, v.hi].every(Number.isFinite)) return null;
        if (
          near(v.median, 5.11, 0.1) &&
          near(v.lo, 3.85, 0.1) &&
          near(v.hi, 6.93, 0.15)
        ) {
          return {
            level: 'ok',
            message:
              'The prior closed the interval: from “at least 5 kpc, no far end” to a median of 5.1 kpc between 3.9 and 6.9. That is the prior doing the work, not the parallax, and the panel says so: the status is prior-dominated.',
          };
        }
        return {
          level: 'error',
          message:
            'Set the parallax to 0.10 and the error to 0.10, switch the prior on with a scale length of 1.0, and read the “With the prior” line.',
        };
      },
      tool: DIST({ plx: 0.1, err: 0.1, prior: 1, L: 1, range: 20 }),
    },
    {
      sid: 'double-the-scale-length',
      after: 'add-a-prior',
      depth: 'advanced',
      type: 'question',
      kind: 'choice',
      title: 'Change what the prior says',
      body: `Now change the scale length from 1 to 2 kpc and read the interval again: its upper end moves from 6.93 to 10.81 kpc.
             The validation measured the same thing: with a corrected parallax equal to its error, doubling the scale
             length moved the upper end by a factor of 1.56.`,
      prompt: 'What does this mean for a star with a parallax this weak?',
      options: [
        'The answer is the parallax’s, and the prior only decorates it',
        'The prior should be chosen to make the interval shortest',
        'The answer is the prior’s as much as the parallax’s: it moves when the prior’s scale moves',
        'The scale length of 1 kpc is correct and 2 kpc is wrong',
      ],
      answer: 2,
      hints: ['What changed between the two readings: the data, or the prior?'],
      because:
        'The data did not change; the prior did, and the interval moved by more than half. When the parallax is weak the posterior is mostly the prior, which is why the panel says prior-dominated. Choosing the scale length to give a tidy interval would put the answer in by hand, and neither scale length is known to be right for this star.',
      misconceptions: [
        {
          id: 'decoration',
          option: 0,
          say: 'Compare the two intervals: the upper end moved from 6.93 to 10.81 kpc with the data unchanged. The prior is not a decoration here.',
        },
      ],
      tool: DIST({ plx: 0.1, err: 0.1, prior: 1, L: 2, range: 20 }),
    },
    {
      sid: 'when-the-data-win',
      after: 'double-the-scale-length',
      depth: 'advanced',
      type: 'question',
      kind: 'choice',
      title: 'When the data win',
      body: `Press “Well measured” (0.40 mas, error 0.02 mas, a corrected parallax twenty times its error) and switch the
             prior on. Change the scale length between 1 and 2 kpc and watch the median.`,
      prompt: 'What happens to the posterior median?',
      options: [
        'It barely moves: the likelihood is narrow and the prior is nearly flat across it',
        'It moves by half, as it did for the weak parallax',
        'It moves to the prior’s peak',
        'The prior is ignored and the interval is unchanged to the last digit',
      ],
      answer: 0,
      hints: [
        'Compare the width of the likelihood with the scale over which the prior changes.',
      ],
      because:
        'The median moves from 2.509 to 2.517 kpc, a third of a percent. A narrow likelihood sits where the prior is nearly flat, so any reasonable scale length gives nearly the same answer. A prior matters in proportion to how little the parallax says, which is why a point distance needs five times the error.',
      tool: DIST({ plx: 0.4, err: 0.02, prior: 1, L: 1 }),
    },
    {
      sid: 'what-the-prior-assumes',
      after: 'when-the-data-win',
      depth: 'advanced',
      type: 'question',
      kind: 'choice',
      title: 'What the prior assumes',
      body: `The prior is stated beside the likelihood: the stars sampled have a density that falls as exp(−r ÷ L), and
             the sample is complete over the distances drawn. A student applies it to stars chosen because their
             parallax over error exceeds 5. In the validation a prior with the wrong scale length (1 kpc for stars that
             really fall off over 3) gave 68 percent intervals that covered between 22 and 42 percent of the stars
             (reported with no pass or fail).`,
      prompt: 'What is wrong with applying the prior to that sample?',
      options: [
        'Nothing: a prior is always better than none',
        'The prior is only for stars brighter than a magnitude',
        'It would give the right intervals but the wrong medians',
        'A cut on the parallax thins the sample by distance, so the sample is not complete and the stated prior is not the sample’s',
      ],
      answer: 3,
      hints: [
        'Which stars does a cut on parallax over error remove first, the near ones or the far ones?',
      ],
      because:
        'A cut on parallax over error removes far stars first, so the sample is not the population the prior describes, and the interval’s stated level is no longer what it covers. The validation showed what a wrong prior scale costs: 68 percent intervals that covered 22 to 42 percent. A cut changes the prior; the panel says so, and cannot repair it.',
      misconceptions: [
        {
          id: 'always-better',
          option: 0,
          say: 'A prior that does not describe the sample moves the answer toward something false. In the validation, intervals meant to cover 68 percent covered as few as 22 percent.',
        },
      ],
      tool: DIST({ plx: 0.2, err: 0.04, prior: 1, L: 1 }),
    },
    {
      sid: 'the-zero-point',
      after: 'what-the-prior-assumes',
      depth: 'advanced',
      type: 'measure',
      title: 'The zero point',
      body: `Gaia’s parallaxes have a small offset, the <strong>zero point</strong>, that depends on a star’s magnitude, color
             and sky position; it is negative, so the catalog’s parallax is too small. Press “Well measured”, set the
             zero-point offset to −0.040 mas (a value near what NGC 2420’s stars need, below) and read the new distance.`,
      fields: [
        {
          id: 'distance',
          label: 'Distance with the zero point',
          unit: 'kpc',
          want: '2.27',
        },
      ],
      validate: v => {
        if (!Number.isFinite(v.distance)) return null;
        if (near(v.distance, 2.27, 0.03)) {
          return {
            level: 'ok',
            message:
              'The corrected parallax is 0.44 mas, so the distance is 2.27 kpc, not 2.5. The shift of 0.23 kpc is larger than the 68 percent interval for this error (2.38 to 2.63 kpc); a zero point that is not stated or applied is an error the interval does not contain.',
          };
        }
        return {
          level: 'error',
          message:
            'Set the zero-point offset to −0.040 mas with a parallax of 0.40 and an error of 0.02. The corrected parallax is the observed one minus the offset: 0.44.',
        };
      },
      tool: DIST({ plx: 0.4, err: 0.02, zp: -0.04 }),
    },
    {
      sid: 'the-cluster-and-the-zero-point',
      after: 'the-zero-point',
      depth: 'advanced',
      type: 'measure',
      title: 'A cluster, with and without',
      body: `This step uses a second panel: it holds the 993 Gaia stars of the open cluster NGC 2420 and turns the mean
             parallax of its members (stars whose proper motion alone puts them in the cluster with probability 0.9 or
             more) into one distance. Read the “Distance of the cluster” line with “Zero point per star” on, then switch
             it off and read the line again.`,
      fields: [
        {
          id: 'with',
          label: 'Distance with the zero point',
          unit: 'kpc',
          want: '2.324',
        },
        {
          id: 'without',
          label: 'Distance without it',
          unit: 'kpc',
          want: '2.555',
        },
      ],
      validate: v => {
        if (![v.with, v.without].every(Number.isFinite)) return null;
        if (near(v.with, 2.324, 0.01) && near(v.without, 2.555, 0.01)) {
          return {
            level: 'ok',
            message:
              'With the zero point 2.324 kpc, without it 2.555 kpc: the zero point moves the distance by 0.23 kpc, more than 25 times the half-width of the first interval. The first interval, 2.316 to 2.332 kpc, is statistics only: it carries no systematic floor, because the zero point’s own uncertainty is not known here.',
          };
        }
        return {
          level: 'error',
          message:
            'Read the “Distance of the cluster” line twice: once with “Zero point per star” on and once with it off. The first is the smaller distance.',
        };
      },
      tool: SAMP(),
    },
    {
      sid: 'what-the-interval-leaves-out',
      after: 'the-cluster-and-the-zero-point',
      depth: 'advanced',
      type: 'question',
      kind: 'short',
      title: 'Say what the distance is',
      body: `The cluster’s corrected distance is 2.324 kpc with a statistical interval of 2.316 to 2.332 kpc. That interval
             has no systematic floor. The check of the distance against a published,
             Gaia-based catalog distance was not run: the table it needs, Hunt and Reffert 2023, could not be fetched.
             The literature’s values in the validation range from 2.48 kpc (photometry, converted from a distance
             modulus) to 2.59 (Gaia DR2); one DR3 parallax as printed, with no zero point, gives 2.78 kpc.`,
      prompt:
        'Write the sentence you would put in a report for this distance, with its labels, and say what has not been done.',
      rubric:
        'Credit for 2.324 kpc with the statistical interval 2.316 to 2.332 labelled as statistics only with no systematic floor; for saying the zero point’s own uncertainty is not known here; for saying the distance has not been validated against a published catalog distance (not run) and lies below the literature values listed; and for not calling it an agreement. Do not credit a sentence that gives 2.324 kpc as the cluster’s distance with no label.',
      rubricCriteria: [
        {
          name: 'States the value with its labels',
          kind: 'correctness',
          levels: [
            {
              label: 'Full',
              points: 3,
              text: 'Gives 2.324 kpc, the interval 2.316 to 2.332 kpc as statistics only, and no systematic floor.',
            },
            {
              label: 'Partly',
              points: 1,
              text: 'Gives the value and the interval without saying what the interval leaves out.',
            },
            {
              label: 'Not yet',
              points: 0,
              text: 'Gives the value with no label.',
            },
          ],
        },
        {
          name: 'Says what has not been done',
          kind: 'reasoning',
          levels: [
            {
              label: 'Full',
              points: 2,
              text: 'Says the distance is not validated against a published catalog and that the check was not run.',
            },
            {
              label: 'Not yet',
              points: 0,
              text: 'Claims agreement with the literature.',
            },
          ],
        },
        {
          name: 'Places it among the other values',
          kind: 'uncertainty',
          levels: [
            {
              label: 'Full',
              points: 2,
              text: 'Says it lies below every distance in the listed sources, including the printed DR3 parallax’s lower end (2.38 kpc), and does not call that agreement.',
            },
            { label: 'Not yet', points: 0, text: 'Does not compare it.' },
          ],
        },
        {
          name: 'Writes a sentence for a report',
          kind: 'completion',
          levels: [
            {
              label: 'Full',
              points: 1,
              text: 'Writes a sentence that could stand alone.',
            },
            {
              label: 'Not yet',
              points: 0,
              text: 'Lists points without a sentence.',
            },
          ],
        },
      ],
      tool: SAMP(),
    },
  ],
};

// ---------------------------------------------------------------------------
// What Gaia does not see
// ---------------------------------------------------------------------------

export const WHAT_GAIA_DOES_NOT_SEE = {
  id: 'what-gaia-does-not-see',
  thumbnail: 'images/investigations/what-gaia-does-not-see.webp',
  title: 'What Gaia does not see',
  subtitle:
    'Cuts on magnitude, parallax over error and RUWE decide which stars a Gaia sample holds: watch the color-magnitude diagram and the cluster’s distance change as stars are removed',
  duration: '8-12 min',
  level: 'Introductory astronomy',
  audience: 'intro',
  textbook: { chapter: 22, section: null },
  courseLevel: 'majors',
  mathematics: 'algebra',
  prerequisites: ['cluster-membership', 'how-far-and-how-sure'],
  tags: ['galaxies', 'stars', 'observing'],
  lock: { placement: true, inspector: true },
  // The panel is the subject: no staged star sits behind it.
  canvas: 'quiet',
  depths: ['core', 'quantitative', 'advanced'],
  retired: {
    'a-cut-on-parallax-over-error': {
      to: 'the-distance-before-and-after',
      release: '3.1',
      was: {
        en: 'Say why a cut on parallax over error removes mostly faint stars, from being told how many it removes and the mean magnitudes of the stars removed and kept.',
        es: 'Decir por qué un corte en paralaje sobre error quita sobre todo estrellas débiles, sabiendo cuántas quita y las magnitudes medias de las estrellas quitadas y conservadas.',
      },
    },
  },
  objectives: [
    'Say that a catalog sample is the stars that passed its cuts, and read what each cut removes from NGC 2420’s stars',
    'Say which part of a color-magnitude diagram a magnitude limit and a parallax-over-error cut remove',
    'Say that a cut on the parallax moves a distance taken from the stars that are left, and that the interval does not contain the move',
    'Say what a cut does to a prior’s assumptions, and what the panel’s cuts are not: Gaia’s real selection',
  ],
  steps: [
    {
      sid: 'a-sample-is-what-passed',
      canvas: 'quiet',
      type: 'read',
      title: 'A sample is what passed its cuts',
      body: `No catalog holds every star. NGC 2420 is an old open cluster, and the dataset holds 993 Gaia stars in its
             field: stars brighter than G = 17.5 whose astrometric solution was good enough (RUWE below 1.4; 55 more were dropped by
             that query before you saw anything). Every study then adds cuts of its own, and the stars left are the
             sample.\n\nThe panel lets you add three cuts: a limit on the magnitude, a minimum on the parallax over its
             error, and a limit on RUWE. The diagram shows the stars kept (members in blue, others in gray) and the
             stars removed (orange); the lines on the right say what each cut removed and what is left.`,
      tool: SAMP(),
    },
    {
      sid: 'commit-to-a-cut',
      type: 'predict',
      reveal: 'read-what-is-left',
      title: 'Commit to a cut',
      body: `The panel is open with no cut added. Think about a magnitude limit of G below 16, a cut that keeps only stars
             brighter than magnitude 16. Before you move a slider, say how much of the dataset it removes. You can set the
             limit afterwards to check.`,
      prompt: 'About how much of the dataset does G below 16 remove?',
      options: [
        'About a tenth',
        'About half',
        'About nine tenths',
        'None: every star in the dataset is brighter than 17.5',
      ],
      answer: 1,
      hints: [
        'The dataset runs from G of about 9 to 17.5, and the number of stars rises steeply toward the faint end.',
      ],
      because:
        'About half: 526 of 993. Stars rise in number toward fainter magnitudes, so a cut at 16 removes the faint half of the dataset even though it is 1.5 magnitudes brighter than the limit the dataset was made with.',
      tool: SAMP({ mag: 16 }, NO_CUT),
    },
    {
      sid: 'read-what-is-left',
      type: 'measure',
      title: 'Read what is left',
      body: `Tighten the magnitude limit to G below 15. Read how many stars the cut removes from the dataset and how many
             are left.`,
      fields: [
        {
          id: 'removed',
          label: 'Stars removed by the cut',
          want: '755',
        },
        { id: 'left', label: 'Stars left', want: '238' },
      ],
      validate: v => {
        if (![v.removed, v.left].every(Number.isFinite)) return null;
        if (v.removed === 755 && v.left === 238) {
          return {
            level: 'ok',
            message:
              '755 of 993 stars are removed and 238 left: a limit 2.5 magnitudes brighter than the dataset’s removes three quarters of it. The rows add up: 755 and 238 make 993.',
          };
        }
        return {
          level: 'error',
          message:
            'Set the magnitude limit to 15.0 with every other cut off and read the “Cuts on” and “Stars left” lines; the two numbers add up to 993.',
        };
      },
      tool: SAMP({ mag: 15 }, NO_CUT),
    },
    {
      sid: 'which-stars-go',
      type: 'question',
      kind: 'choice',
      title: 'Which stars go',
      body: `Look at the diagram with G below 15. The orange points are the stars the cut removed.`,
      prompt:
        'Which part of the cluster’s diagram does a magnitude limit take away?',
      options: [
        'The red giants, which are rare',
        'A band of colors, whatever the magnitude',
        'The faint end of the main sequence: the lower-mass stars, which are numerous',
        'Stars at random across the diagram',
      ],
      answer: 2,
      hints: [
        'In this diagram brighter is up. Where do the removed stars sit?',
      ],
      because:
        'The faint end of the main sequence. A magnitude limit is a horizontal line across the diagram, so it removes everything below it: the stars of lowest mass, which are the most numerous. What is left is the turnoff, the giants and the upper main sequence. The diagram of a cut sample is a different diagram.',
      misconceptions: [
        {
          id: 'giants',
          option: 0,
          say: 'The giants are bright: a limit at the faint end cannot remove them first. Look at where the orange points sit.',
        },
      ],
      tool: SAMP({ mag: 15 }),
    },
    {
      sid: 'will-the-distance-move',
      canvas: 'quiet',
      type: 'predict',
      reveal: 'the-distance-before-and-after',
      title: 'Will the distance move?',
      body: `Now add a different kind of cut: keep only the stars whose parallax is at least ten times its error. The
             cluster’s distance is taken from the mean parallax of the stars that are left. Before you move the slider,
             say what happens to that distance.`,
      prompt: 'What does the cut do to the cluster’s distance?',
      options: [
        'It rises: the cut keeps the nearer stars',
        'It falls',
        'It stays: the stars are more precise but the cluster is the same',
        'The panel can no longer give a distance',
      ],
      answer: 1,
      hints: [
        'The cut looks at each star’s measured parallax and its error. Which stars with a large error can still pass it?',
      ],
      because:
        'It falls, from 2.324 to 2.299 kpc. The cut is on the measured parallax over its error, so a faint star with a large error passes only if its parallax came out high; a mean taken over those is a larger parallax, which is a smaller distance. The stars are more precise, but the sample is no longer an even draw from the cluster.',
      misconceptions: [
        {
          id: 'same-cluster',
          option: 2,
          say: 'The cluster is the same, but the sample is not: the cut uses the measured parallax itself to choose stars, and that moves the mean.',
        },
      ],
      tool: SAMP({}, NO_CUT),
    },
    {
      sid: 'the-distance-before-and-after',
      canvas: 'quiet',
      type: 'measure',
      decides:
        'whether a shift in the distance is larger than the interval that was quoted for it',
      title: 'The distance before and after the cut',
      body: `With no cut, read the “Distance of the cluster” line: its distance and the two ends of its interval. Then set
             “Parallax over error: keep at least” to 10 and read the line again. Record the distance with no cut and the lower
             end of its interval, then the distance with the cut and the upper end of its interval.`,
      fields: [
        {
          id: 'before',
          label: 'Distance with no cut',
          unit: 'kpc',
          want: '2.324',
        },
        {
          id: 'beforeLo',
          label: 'Lower end of the interval with no cut',
          unit: 'kpc',
          want: '2.316',
        },
        {
          id: 'after',
          label: 'Distance with the cut',
          unit: 'kpc',
          want: '2.299',
        },
        {
          id: 'afterHi',
          label: 'Upper end of the interval with the cut',
          unit: 'kpc',
          want: '2.308',
        },
      ],
      validate: v => {
        if (![v.before, v.beforeLo, v.after, v.afterHi].every(Number.isFinite))
          return null;
        if (
          near(v.before, 2.324, 0.002) &&
          near(v.beforeLo, 2.316, 0.002) &&
          near(v.after, 2.299, 0.002) &&
          near(v.afterHi, 2.308, 0.002)
        ) {
          return {
            level: 'ok',
            message:
              'The distance falls from 2.324 to 2.299 kpc, and the two intervals do not touch: the cut’s upper end is below the first interval’s lower end. The cut removes mostly faint stars, because parallax errors grow toward faint magnitudes, and it also removes stars whose parallax was measured low.',
          };
        }
        if (near(v.before, v.after, 0.0005))
          return {
            level: 'error',
            message:
              'Your two distances are the same. Set “Parallax over error: keep at least” to 10 for the second reading and leave the other cuts off.',
          };
        return {
          level: 'error',
          message:
            'Read the “Distance of the cluster” line twice, with every cut off and with “Parallax over error: keep at least” at 10, zero point per star on: a distance, then its lower and upper ends.',
        };
      },
      tool: SAMP({}, NO_CUT),
    },
    {
      sid: 'the-distance-moves',
      type: 'question',
      kind: 'choice',
      title: 'The distance moves',
      body: `Look at your two readings: the cluster’s distance with every cut off and with parallax over error at
             least 10, each with its statistical interval. Set the shift between them beside the intervals.`,
      prompt: 'What do the two intervals say?',
      options: [
        'The cut did not matter: the two distances agree',
        'The second distance is better because the stars are more precise',
        'The first distance is wrong and the second is right',
        'The two intervals do not overlap: the cut moved the distance by more than the statistics allow, so a cut changes the answer, not only the number of stars',
      ],
      answer: 3,
      hints: [
        'Compare the upper end of the second interval with the lower end of the first.',
      ],
      because:
        'They do not overlap, 2.308 against 2.316, and the move is 0.025 kpc, three times the half-width of the first interval. Keeping stars by their measured parallax over error favours stars whose parallax came out high, so the distance falls. The cleaner sample is not the better one: it is a different one, and the panel’s intervals do not contain the move.',
      misconceptions: [
        {
          id: 'which-is-right',
          option: 2,
          say: 'Neither distance is wrong: each belongs to a different sample. Judge the shift by the intervals, not by which sample looks cleaner.',
        },
        {
          id: 'more-precise',
          option: 1,
          say: 'Each star is more precise, but the sample was chosen with the parallax itself, which pushes the mean one way. A precise answer to a biased question is still biased.',
        },
        {
          id: 'agree',
          option: 0,
          say: 'Compare the upper end of one interval with the lower end of the other, from your own two readings: do they touch?',
        },
      ],
      tool: SAMP({ poe: 10 }),
    },
    {
      sid: 'not-gaias-selection',
      type: 'question',
      kind: 'choice',
      title: 'What the panel’s cuts are not',
      body: `The panel’s cuts are the three a Gaia table’s rows carry: a magnitude, a parallax over error and RUWE. They
             are applied here to a dataset that already had two cuts of its own.`,
      prompt: 'What do these cuts not tell you?',
      options: [
        'How complete Gaia itself is: how likely a star of a given magnitude, color and place was to be observed and measured at all',
        'Which stars were in the dataset',
        'How many stars a cut removes',
        'What the diagram looks like after a cut',
      ],
      answer: 0,
      hints: ['Which of these four does the panel tell you directly?'],
      because:
        'Gaia’s own completeness. The panel counts what its three cuts remove from the stars in the dataset; it is not a model of how Gaia selects stars (crowding, scanning pattern, the magnitude at which the catalog thins). The dataset’s stars are only the ones Gaia measured, and a study of what Gaia did not see needs that selection, which is not built here.',
      tool: SAMP(),
    },
    {
      sid: 'what-you-worked-out',
      type: 'read',
      title: 'What you worked out',
      body: `A sample is the stars that passed its cuts. A magnitude limit removes the faint end of the diagram; a cut on
             parallax over error removes mostly faint stars too, but also those whose parallax was measured low, so
             the distance taken from what is left moves by more than its statistics. The cuts here are three that a
             table’s rows carry, not a model of Gaia’s own completeness.`,
      tool: SAMP(),
    },
  ],
};

export const WHAT_GAIA_DOES_NOT_SEE_DEEPER = {
  id: 'what-gaia-does-not-see',
  steps: [
    {
      sid: 'cuts-overlap',
      // After the core prediction of the distance and its answer, not before: the deeper steps
      // that follow read and explain which way a cut moves the distance.
      after: 'the-distance-moves',
      depth: 'quantitative',
      type: 'measure',
      title: 'Cuts overlap',
      body: `Switch on all three cuts: G below 16, parallax over error at least 5, and RUWE below 1.1. The panel says what
             each removes alone, and what it removes from the stars the earlier cuts left. Read the parallax-over-error
             cut’s two numbers.`,
      fields: [
        {
          id: 'alone',
          label: 'Removed by parallax over error alone',
          want: '189',
        },
        {
          id: 'after',
          label: 'Removed after the magnitude limit',
          want: '5',
        },
      ],
      validate: v => {
        if (![v.alone, v.after].every(Number.isFinite)) return null;
        if (v.alone === 189 && v.after === 5) {
          return {
            level: 'ok',
            message:
              'Alone it removes 189 stars; after G below 16 only 5. The cut overlaps the magnitude limit almost completely: the stars it would remove are the faint ones the first cut already took. Cuts are not additive, so the order matters for what a cut appears to do.',
          };
        }
        return {
          level: 'error',
          message:
            'Set G below 16, parallax over error at least 5 and RUWE below 1.10 and read the second cut’s line: “removed alone” and “of those the earlier cuts left”.',
        };
      },
      tool: SAMP({ mag: 16, poe: 5, ruwe: 1.1 }),
    },
    {
      sid: 'which-way-it-pushes',
      after: 'cuts-overlap',
      depth: 'quantitative',
      type: 'question',
      kind: 'choice',
      title: 'Which way a cut pushes',
      body: `Read the “Mean parallax of the members” line with every cut off and again with parallax over error at least
             10, and compare the two means.`,
      prompt: 'Why does the mean parallax change when the cut is added?',
      options: [
        'The faint stars are farther away',
        'Brighter stars have larger parallaxes',
        'The zero point was applied twice',
        'The cut keeps the stars whose measured parallax came out high relative to their error, and discards some whose came out low',
      ],
      answer: 3,
      hints: [
        'The members share one true parallax. A cut on the measured parallax over its error treats a low measurement and a high one differently.',
      ],
      because:
        'A star with a large error can pass the cut only if its measured parallax is high; one whose measurement came out low fails it. The stars that remain at the faint end are the high ones, so their mean sits above the cluster’s true parallax. The members are at one distance, so neither brightness nor distance explains it, and the zero point is applied once, per star.',
      misconceptions: [
        {
          id: 'nearer',
          option: 1,
          say: 'A star’s brightness does not make its parallax larger or smaller: the members share one true parallax, and a cut cannot make the cluster nearer or farther. It changes which measurements are kept.',
        },
        {
          id: 'farther',
          option: 0,
          say: 'These stars are members of one cluster, at one distance with one true parallax. A star’s brightness does not change its distance.',
        },
      ],
      tool: SAMP({ poe: 10 }),
    },
    {
      sid: 'the-zero-point-under-cuts',
      after: 'which-way-it-pushes',
      depth: 'quantitative',
      type: 'measure',
      title: 'The zero point depends on the stars kept',
      body: `The zero point is a function of a star’s magnitude, color and latitude, so its mean over the stars kept
             depends on which stars they are. Read the mean zero point with every cut off, then keep only stars with
             parallax over error at least 10 and read it again. Record the second reading.`,
      fields: [
        {
          id: 'zp',
          label: 'Mean zero point of the stars used',
          unit: 'mas',
          want: '-0.0417',
        },
      ],
      validate: v => {
        if (!Number.isFinite(v.zp)) return null;
        if (near(v.zp, -0.0417, 0.0015)) {
          return {
            level: 'ok',
            message:
              'The mean zero point is −0.0417 mas against −0.0368 with no cut: the correction applied to a sample is not a constant but follows the stars that were kept. That is why the correction is per star and why a quoted “−0.017 mas on average” cannot stand in for it.',
          };
        }
        return {
          level: 'error',
          message:
            'Set the parallax-over-error minimum to 10 with the zero point per star on, and read the “Mean parallax of the members” line: its last number is the mean zero point.',
        };
      },
      tool: SAMP({ poe: 10 }),
    },
    {
      sid: 'the-velocity-scatter',
      after: 'the-zero-point-under-cuts',
      depth: 'quantitative',
      type: 'measure',
      title: 'Velocities at the cluster’s distance',
      body: `Switch the picture to velocities. At the cluster’s distance each member’s proper motion is a speed across the
             sky, 4.74 km/s per mas/yr at 1 kpc. With every cut off, read the scatter of the members’ velocities along right
             ascension. It includes the measurement errors, so it is an upper limit on how fast the stars move among themselves.`,
      fields: [
        {
          id: 'scatter',
          label: 'Scatter along right ascension',
          unit: 'km/s',
          want: '1.04',
        },
      ],
      validate: v => {
        if (!Number.isFinite(v.scatter)) return null;
        if (near(v.scatter, 1.04, 0.05)) {
          return {
            level: 'ok',
            message:
              'About 1.04 km/s along right ascension and 0.97 along declination. These include the proper-motion errors, so the stars’ real internal motion is smaller; the cluster hangs together to about a kilometre per second at 2.3 kpc.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose the velocities picture, with every cut off, and read the “Tangential velocities” line: the first of the two scatters.',
        };
      },
      tool: SAMP({ view: 1 }),
    },
    {
      sid: 'answer-a-colleague',
      after: 'the-velocity-scatter',
      depth: 'quantitative',
      type: 'question',
      kind: 'short',
      title: 'A colleague’s advice',
      body: `A colleague says: “use only the stars with parallax over error at least 10, the clean ones, for the
             cluster’s distance.”`,
      prompt:
        'Answer in a few sentences, with the numbers from the panel: what does that cut do to the distance, and why?',
      rubric:
        'Credit for the numbers (2.324 kpc with no cut and 2.299 with the cut; intervals 2.316 to 2.332 and 2.291 to 2.308 that do not overlap); for saying that selecting on the measured parallax over its error keeps high measurements and so lowers the distance; and for saying that a more precise sample is not a better one. Do not credit an answer that says the cut removes noise and so improves the answer.',
      rubricCriteria: [
        {
          name: 'States what the cut does to the distance',
          kind: 'correctness',
          levels: [
            {
              label: 'Full',
              points: 3,
              text: 'Says the distance falls from 2.324 to 2.299 kpc and that the two intervals do not overlap.',
            },
            {
              label: 'Partly',
              points: 1,
              text: 'Says the distance changes, without the numbers.',
            },
            {
              label: 'Not yet',
              points: 0,
              text: 'Says it does not change or that it improves.',
            },
          ],
        },
        {
          name: 'Gives the reason',
          kind: 'reasoning',
          levels: [
            {
              label: 'Full',
              points: 2,
              text: 'Says the cut is on the measured parallax, so it keeps high measurements, and a precise sample can still be biased.',
            },
            {
              label: 'Not yet',
              points: 0,
              text: 'Gives no reason, or says only that noise is removed.',
            },
          ],
        },
        {
          name: 'Uses the intervals correctly',
          kind: 'uncertainty',
          levels: [
            {
              label: 'Full',
              points: 2,
              text: 'Says the statistical intervals do not contain the move, and that there is still no systematic floor.',
            },
            {
              label: 'Not yet',
              points: 0,
              text: 'Treats the intervals as the whole uncertainty.',
            },
          ],
        },
        {
          name: 'Answers the colleague',
          kind: 'completion',
          levels: [
            {
              label: 'Full',
              points: 1,
              text: 'Replies to the advice in a few sentences.',
            },
            { label: 'Not yet', points: 0, text: 'Does not reply.' },
          ],
        },
      ],
      tool: SAMP({ poe: 10 }),
    },
    {
      sid: 'far-stars-need-to-be-bright',
      after: 'answer-a-colleague',
      depth: 'advanced',
      type: 'question',
      kind: 'choice',
      title: 'Far stars need to be bright',
      body: `A magnitude limit passes a star by its apparent brightness. In the validation, a synthetic sample of identical
             stars spread uniformly in space and cut at a magnitude limit gave counts whose logarithm rises with the limit at a slope of
             0.600 per magnitude, the Euclidean value of 0.6.`,
      prompt: 'What does a magnitude limit do to the stars at large distance?',
      options: [
        'Nothing: distance and brightness are unrelated',
        'It keeps only the nearest stars of every kind',
        'It keeps only the intrinsically bright ones: a faint star passes only if it is near, so the sample is not complete in distance',
        'It makes every star in the sample the same brightness',
      ],
      answer: 2,
      hints: [
        'A star twice as far looks four times fainter. Which stars can still pass a fixed limit at twice the distance?',
      ],
      because:
        'Only the luminous ones. At a greater distance a star of a given luminosity is fainter, so past some distance only stars bright enough pass the limit and the sample thins by distance and luminosity together. A prior that assumes the sample is complete over a range of distance, as the one in the first investigation does, does not describe it.',
      tool: SAMP({ mag: 16 }),
    },
    {
      sid: 'the-diagram-changes-shape',
      after: 'far-stars-need-to-be-bright',
      depth: 'advanced',
      type: 'question',
      kind: 'choice',
      title: 'The diagram changes shape',
      body: `Press “Bright stars only” (G below 15). The diagram keeps the turnoff, the giants and the top of the main
             sequence. A student counts stars in magnitude bins on this diagram to find the cluster’s luminosity function.`,
      prompt: 'What is wrong with that?',
      options: [
        'The counts stop at the limit: the faint main sequence is removed by a cut, not absent from the cluster, so the function is truncated',
        'Nothing: the stars left are a fair sample of the cluster',
        'The giants are counted twice',
        'Counting is not allowed on a color-magnitude diagram',
      ],
      answer: 0,
      hints: [
        'Where does the orange band of removed stars lie in the diagram?',
      ],
      because:
        'The faint end is missing because of the cut: 755 of 993 stars are gone. A luminosity function from this diagram falls to zero at the limit and says nothing about stars fainter than it. The shape of a diagram is a property of the sample and its selection as much as of the cluster.',
      tool: SAMP({ mag: 15 }),
    },
    {
      sid: 'what-the-pack-already-cut',
      after: 'the-diagram-changes-shape',
      depth: 'advanced',
      type: 'question',
      kind: 'choice',
      title: 'A cut made before you saw the data',
      body: `The dataset’s own query held 1,048 stars brighter than G = 17.5 in the field and kept the 993 with RUWE below 1.4: it
             had already dropped 55. This investigation does not show those 55 stars, only the figures quoted here. The panel’s
             RUWE slider starts at 1.4, so it does nothing there; moving it to 1.1 removes 168 more.`,
      prompt: 'What does that tell you about a catalog sample?',
      options: [
        'The dataset is not Gaia’s data',
        'RUWE is not a real cut',
        'The panel’s RUWE cut at 1.1 is the first cut ever made on these stars',
        'Cuts accumulate: some were made before a study started, and the stars removed by them cannot be seen or counted here',
      ],
      answer: 3,
      hints: [
        'Which cut is the 55 the result of, and could you undo it in the panel?',
      ],
      because:
        'The first cut was made when the dataset was built. A study works with stars that had already passed several cuts, and the panel can add cuts but never remove one: the 55 with RUWE of 1.4 or more are not in the table. Saying what a sample is means listing every cut, including those made before the data reached you.',
      tool: SAMP({ ruwe: 1.1 }),
    },
    {
      sid: 'a-pack-that-gives-no-distance',
      after: 'what-the-pack-already-cut',
      depth: 'advanced',
      type: 'question',
      kind: 'choice',
      title: 'A dataset that gives no distance',
      body: `Gravitas holds a second Gaia sample, stars near the Sun with radial velocities, but its parallaxes are
             rounded to 0.02 mas. Neither that 1,570-star sample nor the synthetic check of its rounding is shown in this
             investigation; the figures here are quoted. In that check, 80 percent of the stars were rounded by more than a tenth
             of their parallax error (the largest rounding was 0.00999 mas). The panel does not use it.`,
      prompt: 'Why is no distance taken from it?',
      options: [
        'Its stars are too close for parallax',
        'Rounding is a measurement error the catalog’s error does not contain, and for most of its stars it is a visible share of the error',
        'Radial velocities cannot be combined with parallaxes',
        'Its stars are too bright for Gaia',
      ],
      answer: 1,
      hints: [
        'What does rounding to 0.02 mas do to a parallax error of 0.01 mas?',
      ],
      because:
        'The rounding is an error of up to 0.01 mas that the quoted parallax error knows nothing about. For 80 percent of those stars it exceeds a tenth of the error, so a distance taken from the rounded value would carry an error the interval could not state. The cluster dataset is precise; this one is for velocities.',
      tool: SAMP(),
    },
    {
      sid: 'say-what-the-sample-is',
      after: 'a-pack-that-gives-no-distance',
      depth: 'advanced',
      type: 'question',
      kind: 'short',
      title: 'Say what the sample is',
      body: `Write the methods sentence for a distance to NGC 2420 taken from stars with parallax over error at least 10:
             what the stars are and every cut they passed, the zero point, and what the interval does and does not include.`,
      prompt:
        'Write the sentence, with the cuts, the number of stars, the distance and its labels.',
      rubric:
        'Credit for naming the dataset’s own cuts (G below 17.5, RUWE below 1.4, 55 dropped) and the added cut (parallax over error at least 10, 480 of 993 stars left); for the distance 2.299 kpc with a statistical interval of 2.291 to 2.308 labelled as statistics only with no systematic floor; for saying the zero point was applied per star with its own uncertainty not known here; and for saying the distance is not validated against a published catalog distance. Do not credit a sentence with no cuts.',
      rubricCriteria: [
        {
          name: 'Lists every cut',
          kind: 'completion',
          levels: [
            {
              label: 'Full',
              points: 2,
              text: 'Names the dataset’s cuts (G below 17.5, RUWE below 1.4) and the added one (parallax over error at least 10).',
            },
            {
              label: 'Not yet',
              points: 0,
              text: 'Names only the added cut, or none.',
            },
          ],
        },
        {
          name: 'States the distance with its labels',
          kind: 'correctness',
          levels: [
            {
              label: 'Full',
              points: 3,
              text: 'Gives 2.299 kpc, 2.291 to 2.308 as statistics only, no systematic floor.',
            },
            {
              label: 'Partly',
              points: 1,
              text: 'Gives the value without the labels.',
            },
            { label: 'Not yet', points: 0, text: 'Gives no value.' },
          ],
        },
        {
          name: 'Says what was not done',
          kind: 'reasoning',
          levels: [
            {
              label: 'Full',
              points: 2,
              text: 'Says the distance has not been checked against a published catalog distance, and that the zero point’s own uncertainty is not known.',
            },
            {
              label: 'Not yet',
              points: 0,
              text: 'Says nothing about validation.',
            },
          ],
        },
        {
          name: 'Says what the cut did',
          kind: 'uncertainty',
          levels: [
            {
              label: 'Full',
              points: 2,
              text: 'Says the cut moved the distance from 2.324 kpc by more than the statistical interval.',
            },
            { label: 'Not yet', points: 0, text: 'Does not say.' },
          ],
        },
      ],
      tool: SAMP({ poe: 10 }),
    },
  ],
};

// ---------------------------------------------------------------------------
// Español: sombras de las dos investigaciones, alineadas por índice con el inglés
// ---------------------------------------------------------------------------

export const HOW_FAR_AND_HOW_SURE_ES = {
  title: '¿A qué distancia y con cuánta seguridad?',
  subtitle:
    'Una paralaje mide uno entre la distancia, con un error: dibuja la verosimilitud, mira cuándo da una distancia y cuándo solo un límite, y qué hacen una distribución previa y un punto cero',
  objectives: [
    'Convertir una paralaje y su error en una distancia con un intervalo, y decir por qué el intervalo no es simétrico',
    'Decir cuándo una paralaje respalda una distancia y cuándo solo un límite inferior o nada, con la paralaje corregida sobre su error',
    'Decir qué significa una paralaje negativa y por qué se conserva en vez de tirarse',
    'Decir qué añade una distribución previa, qué supone sobre la muestra y qué hace el punto cero a una distancia',
  ],
  steps: [
    {
      title: 'Una paralaje no es una distancia',
      body: `Mientras la Tierra gira alrededor del Sol, una estrella cercana parece desplazarse contra las estrellas del fondo. La mitad de ese desplazamiento es su <strong>paralaje</strong>, y en milisegundos de arco es uno dividido entre la distancia en kiloparsecs.\n\nPero Gaia mide la paralaje, no la distancia, y la mide con un <strong>error</strong>. Lo que se conoce es entonces una verosimilitud: cuánto concuerda cada distancia posible con el número medido. El panel dibuja esa verosimilitud para una paralaje y un error que fijas tú (son datos de entrada, no una estrella de Gaia). Prueba los dos controles y mira qué hace cada uno con la curva.`,
    },
    {
      title: 'Compromete una distancia',
      body: `La paralaje de una estrella se mide como 0,40 mas, con un error de 0,05 mas. Antes de poner el panel en esos números, di dónde debería alcanzar su máximo la verosimilitud de su distancia. El panel está abierto en otra estrella, y la respuesta queda retenida hasta que te comprometas.`,
      prompt: '¿Dónde alcanza su máximo la verosimilitud de la distancia?',
      options: [
        'En 0,4 kpc, la paralaje leída como distancia',
        'En 8 kpc, la paralaje dividida entre su error',
        'En 2,5 kpc, uno dividido entre la paralaje',
        'En 0,05 kpc, el error leído como distancia',
      ],
      hints: [
        'Una estrella a 1 kpc tiene una paralaje de 1 mas. ¿Qué distancia tiene una paralaje de 0,4 mas?',
      ],
      because:
        'En 2,5 kpc. Una paralaje es la inversa de una distancia, así que la distancia que mejor concuerda con 0,40 mas es uno dividido entre 0,40. El error no mueve el máximo; fija lo ancha que es la verosimilitud.',
    },
    {
      title: 'Lee la distancia y su intervalo',
      body: `Pon el panel en una paralaje de 0,40 mas y un error de 0,05 mas, sin distribución previa y sin punto cero. Lee la distancia según la verosimilitud y los dos extremos de su intervalo del 68 por ciento.`,
      fields: [
        { label: 'Distancia, el máximo de la verosimilitud' },
        { label: 'Extremo inferior del intervalo' },
        { label: 'Extremo superior del intervalo' },
      ],
    },
    {
      title: 'Un intervalo que se inclina',
      body: `El intervalo va de 2,22 a 2,86 kpc alrededor de 2,5: llega 0,28 kpc por debajo y 0,36 por encima. El error de la paralaje es del mismo tamaño a ambos lados.`,
      prompt: '¿Por qué el intervalo es más largo en el lado lejano?',
      options: [
        'Gaia mide peor las estrellas débiles y lejanas',
        'El error de la distancia es 1 dividido entre el error de la paralaje, así que es igual a ambos lados',
        'Pasos iguales en paralaje son pasos desiguales en distancia: una paralaje menor es una distancia mayor',
        'El panel está sesgado hacia las distancias grandes',
      ],
      hints: [
        'Calcula la distancia con una paralaje 0,05 por encima y 0,05 por debajo de 0,40. ¿Son iguales los dos pasos desde 2,5?',
      ],
      because:
        'La paralaje es simétrica y la distancia no. Una paralaje de 0,35 mas son 2,86 kpc, un paso de 0,36 desde 2,5; una de 0,45 mas son 2,22 kpc, un paso de 0,28. Como la distancia va como uno entre la paralaje, un error del mismo tamaño a ambos lados es un paso más largo del lado de la paralaje menor.',
      misconceptions: [
        {
          say: 'El error es el mismo, 0,05 mas, a ambos lados. La inclinación es una propiedad de uno dividido entre la paralaje, no de lo bien que Gaia vio la estrella.',
        },
      ],
    },
    {
      title: 'Empeora la paralaje',
      body: `Sube el error de la paralaje y mira la verosimilitud. Luego prueba los botones «Señal baja» y «Paralaje negativa». Fíjate dónde tiene un máximo la verosimilitud, si cae a nada en el lado lejano y qué dicen las líneas de la derecha que respalda una paralaje.`,
      checklist: [
        'La verosimilitud se ensancha al subir el error, y su máximo sigue en uno dividido entre la paralaje',
        'Con «Señal baja», mira el lado lejano de la verosimilitud y qué dicen las líneas de la derecha sobre el intervalo',
        'Con «Paralaje negativa», mira si el panel da una distancia',
      ],
    },
    {
      title: 'Una paralaje tan grande como su error',
      body: `Pulsa «Señal baja»: una paralaje de 0,10 mas con un error de 0,10 mas, una paralaje corregida igual a su error. El panel dice qué respalda esto.`,
      prompt: '¿Qué se puede decir de la distancia de esta estrella?',
      options: [
        'Está a 10 kpc, con una incertidumbre',
        'Está al menos a unos 5 kpc, y los datos no dan un extremo superior',
        'Está a 0,1 kpc',
        'Nada en absoluto: una paralaje tan pequeña no es un dato',
      ],
      hints: [
        'Lee el intervalo: empieza en un extremo inferior y dice que no tiene extremo lejano.',
      ],
      because:
        'El extremo inferior del intervalo del 68 por ciento es 5 kpc y la verosimilitud no cae a distancias grandes, así que la paralaje respalda un límite inferior, no una distancia medida. Uno dividido entre 0,10 son 10 kpc, el máximo de la verosimilitud, pero la curva es tan ancha que cualquier distancia mayor encaja casi igual de bien.',
      misconceptions: [
        {
          say: 'Uno dividido entre la paralaje es donde la verosimilitud alcanza su máximo, no una distancia con una incertidumbre: la curva está abierta por el lado lejano, así que los datos no pueden decir que la estrella no esté más lejos.',
        },
        {
          say: 'La paralaje sí dice algo: la estrella probablemente no está más cerca que el extremo inferior. Una medición con un error grande es una prueba débil, no la ausencia de prueba.',
        },
      ],
    },
    {
      title: 'Una paralaje negativa',
      body: `Pulsa «Paralaje negativa»: una paralaje medida de −0,10 mas con un error de 0,05 mas. Un catálogo puede contener un número así, porque una medición con ruido puede salir por debajo de cero para una estrella lejana.`,
      prompt: '¿Qué da el panel para esta estrella, y por qué?',
      options: [
        'Una distancia de −10 kpc, que un estudiante debe ignorar',
        'Una distancia de cero: la estrella está en el Sol',
        'La estrella se rechaza por mala medición',
        'Una verosimilitud y ninguna distancia: la paralaje corregida no es positiva, así que uno dividido entre ella no es una distancia',
      ],
      hints: ['Lee la línea que dice qué respalda la paralaje.'],
      because:
        'Una verosimilitud y ninguna distancia. Uno dividido entre un número negativo no es una distancia, así que el panel dibuja la verosimilitud y dice que no hay nada que dar. La estrella no es mala: su medición dice solo que está lejos, o que el ruido fue en contra. Tirar las paralajes negativas recortaría la mitad ruidosa de una muestra y sesgaría lo que queda.',
      misconceptions: [
        {
          say: 'No existe una distancia negativa. El panel no la inventa: dibuja la verosimilitud y dice que no hay distancia.',
        },
        {
          say: 'Una paralaje negativa es una medición honesta con ruido. Rechazarla tira la información de que la estrella es débil en paralaje, y sesga la muestra.',
        },
      ],
    },
    {
      title: 'Lo que averiguaste',
      body: `Una paralaje es uno sobre una distancia, medida con un error. Lo que respalda es una verosimilitud: un máximo en uno dividido entre la paralaje corregida, un intervalo que se inclina hacia el lado lejano, un límite inferior cuando la paralaje no es mayor que su error, y nada más que la verosimilitud cuando no es positiva. Una distancia puntual necesita una paralaje corregida de al menos cinco veces su error. Aquí no se corrigió nada más allá de los números que fijaste.`,
    },
  ],
};

export const HOW_FAR_AND_HOW_SURE_DEEPER_ES = {
  steps: [
    {
      title: 'El error de la distancia',
      body: `Para la paralaje de 0,40 mas con un error de 0,05 mas, el panel dice que la paralaje corregida es un número de veces su error. El error relativo de la distancia es igual al error relativo de la paralaje. Dalo en porcentaje.`,
      fields: [{ label: 'Error de la paralaje como parte de la paralaje' }],
    },
    {
      title: 'Empeora la estrella',
      body: `Una distancia puntual necesita una paralaje corregida de al menos cinco veces su error: una elección declarada, no una ley. El panel se abre en una paralaje de 0,40 mas con un error pequeño. Sube el error paso a paso (el deslizador avanza de 0,01 en 0,01 mas) hasta que ya no darías una distancia para esta estrella, y lee en cada paso qué dice el panel que respalda. Anota el mayor error con el que aún respalda una distancia puntual.`,
      fields: [{ label: 'Mayor error que aún respalda una distancia puntual' }],
    },
    {
      title: 'Un intervalo sin extremo lejano',
      body: `Pulsa «Señal baja» (0,10 mas, error 0,10 mas) y lee el extremo inferior del intervalo del 68 por ciento. Luego sube la paralaje a 0,15 mas y lee ambos extremos.`,
      fields: [
        { label: 'Extremo inferior con 0,10 mas' },
        { label: 'Extremo superior con 0,15 mas' },
      ],
    },
    {
      title: 'De una paralaje a una velocidad',
      body: `El movimiento propio de una estrella es de 5 mas/año. A una distancia, ese ángulo por año es una velocidad a través del cielo: 4,74 km/s por cada mas/año a 1 kpc. Pon la paralaje en 0,40 mas con un error de 0,05 mas y el movimiento propio en 5,0 mas/año, y lee la velocidad tangencial y su intervalo.`,
      fields: [
        { label: 'Velocidad tangencial' },
        { label: 'Extremo inferior del intervalo' },
        { label: 'Extremo superior del intervalo' },
      ],
    },
    {
      title: 'Promediar uno entre la paralaje',
      body: `La validación sorteó muchas paralajes con ruido de estrellas a una misma distancia verdadera y promedió uno entre cada una. Con una paralaje cinco veces su error la media salió 1,043 veces la distancia verdadera; con diez veces, 1,010; con veinte, 1,003. La mediana de uno entre la paralaje, con veinte veces, fue 1,00007 de la distancia verdadera.`,
      prompt: '¿Qué dice esto?',
      options: [
        'Las paralajes de Gaia están sesgadas al alza',
        'Uno entre la paralaje nunca es un buen estimador de la distancia',
        'El sesgo es el punto cero',
        'La media de uno entre una paralaje con ruido está sesgada al alza, en una proporción que baja al crecer la paralaje frente a su error, y la mediana, donde se comprobó, no',
      ],
      hints: [
        '¿Cuál de las dos, la media o la mediana, se quedó cerca de 1,000 con veinte veces? ¿Qué hace la proporción al subir el cociente?',
      ],
      because:
        'El sesgo está en el promedio de uno entre p, no en p. Una p con ruido a veces sale pequeña, y uno entre una p pequeña es una distancia enorme; el promedio sube por esas, un 4,3 por ciento con un cociente de cinco y un 0,25 por ciento con veinte. La mediana no sube: uno entre la paralaje conserva el orden, así que la mediana de uno entre p es uno entre la mediana de p, como muestra la mediana con veinte veces (1,00007). Es una propiedad de la inversión, así que se declara y se muestra, y no se aplica ninguna corrección general a ninguna muestra.',
      misconceptions: [
        {
          say: 'Las paralajes aquí se sortearon sin ningún sesgo. El sesgo viene de tomar uno entre un número con ruido.',
        },
        {
          say: 'El punto cero es un desfase de la medición y es otro asunto (más adelante). Este sesgo está ahí sin punto cero alguno.',
        },
      ],
    },
    {
      title: 'Informa una distancia',
      body: `Un catálogo lista una estrella con una paralaje de 0,10 mas y un error de 0,10 mas, y un estudiante escribe «la estrella está a 10 kpc».`,
      prompt:
        'Di qué falla en esa frase, y escribe qué respalda en cambio la paralaje, con números del panel.',
      rubric:
        'Crédito por decir que 10 kpc es uno entre la paralaje, el máximo de una verosimilitud muy ancha, y no una distancia medida; por el extremo inferior de unos 5 kpc y el extremo lejano que falta; y por dar la paralaje corregida sobre su error (1) frente al umbral (5). No se da crédito a una respuesta que solo diga que el error es grande.',
      rubricCriteria: [
        {
          name: 'Dice qué falla en el número único',
          levels: [
            {
              label: 'Completo',
              text: 'Dice que 10 kpc es solo donde la verosimilitud alcanza su máximo, la curva está abierta por el lado lejano y la paralaje respalda un límite inferior.',
            },
            {
              label: 'En parte',
              text: 'Dice que el error es grande o el número incierto, sin decir por qué el lado lejano está abierto.',
            },
            {
              label: 'Aún no',
              text: 'Acepta 10 kpc, o lo sustituye por otra distancia única.',
            },
          ],
        },
        {
          name: 'Escribe lo que se respalda',
          levels: [
            {
              label: 'Completo',
              text: 'Escribe que la estrella probablemente está al menos a 5 kpc, sin extremo superior con estos datos.',
            },
            { label: 'Aún no', text: 'No escribe ningún límite.' },
          ],
        },
        {
          name: 'Usa los números del panel',
          levels: [
            {
              label: 'Completo',
              text: 'Da la paralaje corregida sobre su error (1) y la compara con el umbral de 5.',
            },
            { label: 'Aún no', text: 'No da ningún número del panel.' },
          ],
        },
        {
          name: 'Responde lo que se pide',
          levels: [
            { label: 'Completo', text: 'Atiende las dos partes.' },
            { label: 'Aún no', text: 'Atiende una parte.' },
          ],
        },
      ],
    },
    {
      title: 'Añade una distribución previa',
      body: `Pulsa «Señal baja» y activa la distribución previa, con una longitud de escala de 1 kpc. La previa dice cómo se reparten las estrellas a lo largo de la línea de visión: aquí una densidad espacial que decrece como exp(−r ÷ L). Lee la mediana de la posterior y su intervalo del 68 por ciento.`,
      fields: [
        { label: 'Mediana posterior' },
        { label: 'Extremo inferior' },
        { label: 'Extremo superior' },
      ],
    },
    {
      title: 'Cambia lo que dice la previa',
      body: `Ahora cambia la longitud de escala de 1 a 2 kpc y vuelve a leer el intervalo: su extremo superior pasa de 6,93 a 10,81 kpc. La validación midió lo mismo: con una paralaje corregida igual a su error, duplicar la longitud de escala movió el extremo superior en un factor de 1,56.`,
      prompt:
        '¿Qué significa esto para una estrella con una paralaje tan débil?',
      options: [
        'La respuesta es de la paralaje, y la previa solo adorna',
        'La previa debe elegirse para dar el intervalo más corto',
        'La respuesta es tanto de la previa como de la paralaje: se mueve cuando se mueve la escala de la previa',
        'La longitud de escala de 1 kpc es correcta y la de 2 kpc es errónea',
      ],
      hints: ['¿Qué cambió entre las dos lecturas: los datos o la previa?'],
      because:
        'Los datos no cambiaron; cambió la previa, y el intervalo se movió en más de la mitad. Cuando la paralaje es débil la posterior es sobre todo la previa, por eso el panel dice dominada por la previa. Elegir la longitud de escala para obtener un intervalo ordenado metería la respuesta a mano, y no se sabe que ninguna de las dos sea la correcta para esta estrella.',
      misconceptions: [
        {
          say: 'Compara los dos intervalos: el extremo superior pasó de 6,93 a 10,81 kpc con los datos sin cambiar. Aquí la previa no es un adorno.',
        },
      ],
    },
    {
      title: 'Cuando ganan los datos',
      body: `Pulsa «Bien medida» (0,40 mas, error 0,02 mas, una paralaje corregida veinte veces su error) y activa la distribución previa. Cambia la longitud de escala entre 1 y 2 kpc y mira la mediana.`,
      prompt: '¿Qué le pasa a la mediana posterior?',
      options: [
        'Casi no se mueve: la verosimilitud es estrecha y la previa es casi plana a lo ancho',
        'Se mueve en la mitad, como con la paralaje débil',
        'Se mueve al máximo de la previa',
        'La previa se ignora y el intervalo no cambia ni en la última cifra',
      ],
      hints: [
        'Compara la anchura de la verosimilitud con la escala en que cambia la previa.',
      ],
      because:
        'La mediana pasa de 2,509 a 2,517 kpc, un tercio de uno por ciento. Una verosimilitud estrecha cae donde la previa es casi plana, así que cualquier longitud de escala razonable da casi la misma respuesta. Una previa importa en proporción a lo poco que dice la paralaje, por eso una distancia puntual necesita cinco veces el error.',
    },
    {
      title: 'Qué supone la previa',
      body: `La previa se declara junto a la verosimilitud: las estrellas muestreadas tienen una densidad espacial que decrece como exp(−r ÷ L), y la muestra es completa en las distancias dibujadas. Un estudiante la aplica a estrellas elegidas porque su paralaje sobre error supera 5. En la validación, una previa con la escala equivocada (1 kpc para estrellas que en realidad decrecen en 3) dio intervalos del 68 por ciento que cubrieron entre el 22 y el 42 por ciento de las estrellas (registrado sin aprobado ni suspenso).`,
      prompt: '¿Qué falla al aplicar la previa a esa muestra?',
      options: [
        'Nada: una previa siempre es mejor que ninguna',
        'La previa solo vale para estrellas más brillantes que una magnitud',
        'Daría los intervalos correctos pero las medianas erróneas',
        'Un corte en la paralaje reduce la muestra según la distancia, así que la muestra no es completa y la previa declarada no es la de la muestra',
      ],
      hints: [
        '¿Qué estrellas quita primero un corte en paralaje sobre error, las cercanas o las lejanas?',
      ],
      because:
        'Un corte en paralaje sobre error quita primero las estrellas lejanas, así que la muestra no es la población que describe la previa, y el nivel declarado del intervalo ya no es lo que cubre. La validación mostró lo que cuesta una escala equivocada: intervalos del 68 por ciento que cubrieron del 22 al 42 por ciento. Un corte cambia la previa; el panel lo dice, y no puede repararlo.',
      misconceptions: [
        {
          say: 'Una previa que no describe la muestra mueve la respuesta hacia algo falso. En la validación, intervalos pensados para cubrir el 68 por ciento cubrieron hasta solo el 22 por ciento.',
        },
      ],
    },
    {
      title: 'El punto cero',
      body: `Las paralajes de Gaia tienen un pequeño desfase, el <strong>punto cero</strong>, que depende de la magnitud, el color y la posición en el cielo de una estrella; es negativo, así que la paralaje del catálogo es demasiado pequeña. Pulsa «Bien medida», pon el desfase del punto cero en −0,040 mas (un valor cercano al que necesitan las estrellas de NGC 2420, más abajo) y lee la nueva distancia.`,
      fields: [{ label: 'Distancia con el punto cero' }],
    },
    {
      title: 'Un cúmulo, con y sin',
      body: `Este paso usa un segundo panel: contiene las 993 estrellas de Gaia del cúmulo abierto NGC 2420 y convierte la paralaje media de sus miembros (estrellas cuyo movimiento propio por sí solo las pone en el cúmulo con probabilidad 0,9 o más) en una distancia. Lee la línea «Distancia del cúmulo» con «Punto cero por estrella» activado, luego desactívalo y vuelve a leer la línea.`,
      fields: [
        { label: 'Distancia con el punto cero' },
        { label: 'Distancia sin él' },
      ],
    },
    {
      title: 'Di qué es la distancia',
      body: `La distancia corregida del cúmulo es 2,324 kpc con un intervalo estadístico de 2,316 a 2,332 kpc. Ese intervalo no tiene suelo sistemático. La comprobación de la distancia con la de un catálogo publicado basado en Gaia no se ejecutó: la tabla que necesita, Hunt y Reffert 2023, no pudo obtenerse. Los valores de la literatura en la validación van de 2,48 kpc (fotometría, convertida de un módulo de distancia) a 2,59 (Gaia DR2); una paralaje de DR3 tal como se imprimió, sin punto cero, da 2,78 kpc.`,
      prompt:
        'Escribe la frase que pondrías en un informe para esta distancia, con sus etiquetas, y di qué no se ha hecho.',
      rubric:
        'Crédito por 2,324 kpc con el intervalo estadístico de 2,316 a 2,332 rotulado como solo estadístico y sin suelo sistemático; por decir que aquí no se conoce la incertidumbre del propio punto cero; por decir que la distancia no se ha validado con la de un catálogo publicado (no se ejecutó) y queda por debajo de los valores de la literatura listados; y por no llamarlo concordancia. No se da crédito a una frase que dé 2,324 kpc como la distancia del cúmulo sin etiqueta.',
      rubricCriteria: [
        {
          name: 'Da el valor con sus etiquetas',
          levels: [
            {
              label: 'Completo',
              text: 'Da 2,324 kpc, el intervalo de 2,316 a 2,332 kpc como solo estadístico, y ningún suelo sistemático.',
            },
            {
              label: 'En parte',
              text: 'Da el valor y el intervalo sin decir qué deja fuera el intervalo.',
            },
            { label: 'Aún no', text: 'Da el valor sin etiqueta.' },
          ],
        },
        {
          name: 'Dice qué no se ha hecho',
          levels: [
            {
              label: 'Completo',
              text: 'Dice que la distancia no está validada con un catálogo publicado y que la comprobación no se ejecutó.',
            },
            { label: 'Aún no', text: 'Afirma concordancia con la literatura.' },
          ],
        },
        {
          name: 'La sitúa entre los otros valores',
          levels: [
            {
              label: 'Completo',
              text: 'Dice que queda por debajo de toda distancia de las fuentes listadas, incluido el extremo inferior de la paralaje de DR3 impresa (2,38 kpc), y no lo llama concordancia.',
            },
            { label: 'Aún no', text: 'No la compara.' },
          ],
        },
        {
          name: 'Escribe una frase para un informe',
          levels: [
            {
              label: 'Completo',
              text: 'Escribe una frase que podría valer por sí sola.',
            },
            { label: 'Aún no', text: 'Lista puntos sin una frase.' },
          ],
        },
      ],
    },
  ],
};

export const WHAT_GAIA_DOES_NOT_SEE_ES = {
  title: 'Lo que Gaia no ve',
  subtitle:
    'Los cortes de magnitud, paralaje sobre error y RUWE deciden qué estrellas contiene una muestra de Gaia: mira cómo cambian el diagrama color-magnitud y la distancia del cúmulo al quitar estrellas',
  objectives: [
    'Decir que una muestra de un catálogo son las estrellas que pasaron sus cortes, y leer lo que cada corte quita de las estrellas de NGC 2420',
    'Decir qué parte de un diagrama color-magnitud quitan un límite de magnitud y un corte de paralaje sobre error',
    'Decir que un corte en la paralaje mueve la distancia tomada de las estrellas que quedan, y que el intervalo no contiene ese movimiento',
    'Decir qué hace un corte a los supuestos de una previa, y qué no son los cortes del panel: la selección real de Gaia',
  ],
  steps: [
    {
      title: 'Una muestra es lo que pasó sus cortes',
      body: `Ningún catálogo contiene todas las estrellas. NGC 2420 es un cúmulo abierto viejo, y el paquete contiene 993 estrellas de Gaia en su campo: estrellas más brillantes que G = 17,5 cuya solución astrométrica fue lo bastante buena (RUWE menor que 1,4; esa consulta descartó otras 55 antes de que vieras nada). Luego cada estudio añade cortes propios, y las estrellas que quedan son la muestra.\n\nEl panel te deja añadir tres cortes: un límite de magnitud, un mínimo de paralaje sobre su error y un límite de RUWE. El diagrama muestra las estrellas conservadas (miembros en azul, otras en gris) y las quitadas (naranja); las líneas de la derecha dicen qué quitó cada corte y qué queda.`,
    },
    {
      title: 'Compromete un corte',
      body: `El panel está abierto sin ningún corte. Piensa en un límite de magnitud de G menor que 16, un corte que conserva solo las estrellas más brillantes que la magnitud 16. Antes de mover un deslizador, di cuánto del paquete quita. Puedes fijar el límite después para comprobarlo.`,
      prompt: '¿Cuánto del paquete quita G menor que 16, más o menos?',
      options: [
        'Una décima parte',
        'La mitad',
        'Nueve décimas partes',
        'Nada: toda estrella del paquete es más brillante que 17,5',
      ],
      hints: [
        'El paquete va de G de unos 9 a 17,5, y el número de estrellas crece mucho hacia el extremo débil.',
      ],
      because:
        'La mitad: 526 de 993. Las estrellas aumentan en número hacia las magnitudes más débiles, así que un corte en 16 quita la mitad débil del paquete aunque esté 1,5 magnitudes por encima del límite con el que se hizo.',
    },
    {
      title: 'Lee lo que queda',
      body: `Aprieta el límite de magnitud a G menor que 15. Lee cuántas estrellas quita el corte del paquete y cuántas quedan.`,
      fields: [
        { label: 'Estrellas quitadas por el corte' },
        { label: 'Estrellas que quedan' },
      ],
    },
    {
      title: 'Qué estrellas se van',
      body: `Mira el diagrama con G menor que 15. Los puntos naranja son las estrellas que quitó el corte.`,
      prompt: '¿Qué parte del diagrama del cúmulo quita un límite de magnitud?',
      options: [
        'Las gigantes rojas, que son raras',
        'Una banda de colores, sea cual sea la magnitud',
        'El extremo débil de la secuencia principal: las estrellas de menor masa, que son numerosas',
        'Estrellas al azar por todo el diagrama',
      ],
      hints: [
        'En este diagrama lo más brillante está arriba. ¿Dónde están las estrellas quitadas?',
      ],
      because:
        'El extremo débil de la secuencia principal. Un límite de magnitud es una línea horizontal a través del diagrama, así que quita todo lo que queda debajo: las estrellas de menor masa, que son las más numerosas. Lo que queda es el desvío, las gigantes y la parte alta de la secuencia principal. El diagrama de una muestra recortada es otro diagrama.',
      misconceptions: [
        {
          say: 'Las gigantes son brillantes: un límite en el extremo débil no puede quitarlas primero. Mira dónde están los puntos naranja.',
        },
      ],
    },
    {
      title: '¿Se moverá la distancia?',
      body: `Añade ahora otro tipo de corte: conserva solo las estrellas cuya paralaje es al menos diez veces su error. La distancia del cúmulo se toma de la paralaje media de las estrellas que quedan. Antes de mover el deslizador, di qué pasa con esa distancia.`,
      prompt: '¿Qué hace el corte con la distancia del cúmulo?',
      options: [
        'Sube: el corte conserva las estrellas más cercanas',
        'Baja',
        'Se queda igual: las estrellas son más precisas pero el cúmulo es el mismo',
        'El panel ya no puede dar una distancia',
      ],
      hints: [
        'El corte mira la paralaje medida de cada estrella y su error. ¿Qué estrellas con un error grande pueden aún pasarlo?',
      ],
      because:
        'Baja, de 2,324 a 2,299 kpc. El corte es sobre la paralaje medida sobre su error, así que una estrella débil con un error grande solo pasa si su paralaje salió alta; una media de esas es una paralaje mayor, que es una distancia menor. Las estrellas son más precisas, pero la muestra ya no es un sorteo parejo del cúmulo.',
      misconceptions: [
        {
          say: 'El cúmulo es el mismo, pero la muestra no: el corte usa la propia paralaje medida para elegir estrellas, y eso mueve la media.',
        },
      ],
    },
    {
      title: 'La distancia antes y después del corte',
      body: `Sin ningún corte, lee la línea «Distancia del cúmulo»: su distancia y los dos extremos de su intervalo. Luego pon «Paralaje sobre error: conservar al menos» en 10 y vuelve a leer la línea. Anota la distancia sin corte y el extremo inferior de su intervalo, y luego la distancia con el corte y el extremo superior de su intervalo.`,
      fields: [
        { label: 'Distancia sin corte' },
        { label: 'Extremo inferior del intervalo sin corte' },
        { label: 'Distancia con el corte' },
        { label: 'Extremo superior del intervalo con el corte' },
      ],
    },
    {
      title: 'La distancia se mueve',
      body: `Mira tus dos lecturas: la distancia del cúmulo con todos los cortes desactivados y con paralaje sobre error de al menos 10, cada una con su intervalo estadístico. Compara el desplazamiento entre ellas con los intervalos.`,
      prompt: '¿Qué dicen los dos intervalos?',
      options: [
        'El corte no importó: las dos distancias concuerdan',
        'La segunda distancia es mejor porque las estrellas son más precisas',
        'La primera distancia es errónea y la segunda es correcta',
        'Los dos intervalos no se solapan: el corte movió la distancia más de lo que permite la estadística, así que un corte cambia la respuesta, no solo el número de estrellas',
      ],
      hints: [
        'Compara el extremo superior del segundo intervalo con el inferior del primero.',
      ],
      because:
        'No se solapan, 2,308 frente a 2,316, y el movimiento es de 0,025 kpc, tres veces la semianchura del primer intervalo. Conservar estrellas por su paralaje sobre error medidos favorece a las estrellas cuya paralaje salió alta, así que la distancia baja. La muestra más limpia no es la mejor: es otra, y los intervalos del panel no contienen el movimiento.',
      misconceptions: [
        {
          say: 'Ninguna distancia es errónea: cada una pertenece a una muestra distinta. Juzga el desplazamiento por los intervalos, no por cuál muestra parece más limpia.',
        },
        {
          say: 'Cada estrella es más precisa, pero la muestra se eligió con la propia paralaje, lo que empuja la media en un sentido. Una respuesta precisa a una pregunta sesgada sigue sesgada.',
        },
        {
          say: 'Compara el extremo superior de un intervalo con el inferior del otro, con tus dos lecturas: ¿se tocan?',
        },
      ],
    },
    {
      title: 'Lo que no son los cortes del panel',
      body: `Los cortes del panel son los tres que llevan las filas de una tabla de Gaia: una magnitud, una paralaje sobre error y el RUWE. Se aplican aquí a un paquete que ya tenía dos cortes propios.`,
      prompt: '¿Qué no te dicen estos cortes?',
      options: [
        'Qué tan completo es el propio Gaia: qué probabilidad tenía una estrella de cierta magnitud, color y posición de ser observada y medida',
        'Qué estrellas estaban en el paquete',
        'Cuántas estrellas quita un corte',
        'Cómo queda el diagrama tras un corte',
      ],
      hints: ['¿Cuál de estas cuatro te dice directamente el panel?'],
      because:
        'La completitud del propio Gaia. El panel cuenta lo que sus tres cortes quitan de las estrellas del paquete; no es un modelo de cómo selecciona Gaia las estrellas (aglomeración, patrón de barrido, la magnitud a la que el catálogo se vuelve ralo). Las estrellas del paquete son solo las que Gaia midió, y estudiar lo que Gaia no vio necesita esa selección, que aquí no está construida.',
    },
    {
      title: 'Lo que averiguaste',
      body: `Una muestra son las estrellas que pasaron sus cortes. Un límite de magnitud quita el extremo débil del diagrama; un corte en paralaje sobre error quita también sobre todo estrellas débiles, pero además las de paralaje medida baja, así que la distancia tomada de lo que queda se mueve más que su estadística. Los cortes de aquí son tres que llevan las filas de una tabla, no un modelo de la completitud propia de Gaia.`,
    },
  ],
};

export const WHAT_GAIA_DOES_NOT_SEE_DEEPER_ES = {
  steps: [
    {
      title: 'Los cortes se solapan',
      body: `Activa los tres cortes: G menor que 16, paralaje sobre error de al menos 5 y RUWE menor que 1,1. El panel dice qué quita cada uno por sí solo y qué quita de las estrellas que dejaron los cortes anteriores. Lee los dos números del corte de paralaje sobre error.`,
      fields: [
        { label: 'Quitadas solo por paralaje sobre error' },
        { label: 'Quitadas tras el límite de magnitud' },
      ],
    },
    {
      title: 'En qué sentido empuja un corte',
      body: `Lee la línea «Paralaje media de los miembros» con todos los cortes desactivados y otra vez con paralaje sobre error de al menos 10, y compara las dos medias.`,
      prompt: '¿Por qué cambia la paralaje media al añadir el corte?',
      options: [
        'Las estrellas débiles están más lejos',
        'Las estrellas más brillantes tienen paralajes mayores',
        'El punto cero se aplicó dos veces',
        'El corte conserva las estrellas cuya paralaje medida salió alta respecto de su error, y descarta algunas cuya paralaje salió baja',
      ],
      hints: [
        'Los miembros comparten una paralaje verdadera. Un corte en la paralaje medida sobre su error trata distinto una medición baja y una alta.',
      ],
      because:
        'Una estrella con un error grande solo puede pasar el corte si su paralaje medida es alta; una cuya medición salió baja lo suspende. Las estrellas que quedan en el extremo débil son las altas, así que su media queda por encima de la paralaje verdadera del cúmulo. Los miembros están a una distancia, así que ni el brillo ni la distancia lo explican, y el punto cero se aplica una vez, por estrella.',
      misconceptions: [
        {
          say: 'El brillo de una estrella no hace mayor ni menor su paralaje: los miembros comparten una paralaje verdadera, y un corte no puede acercar ni alejar el cúmulo. Cambia qué mediciones se conservan.',
        },
        {
          say: 'Estas estrellas son miembros de un cúmulo, a una distancia con una paralaje verdadera. El brillo de una estrella no cambia su distancia.',
        },
      ],
    },
    {
      title: 'El punto cero depende de las estrellas que se conservan',
      body: `El punto cero es función de la magnitud, el color y la latitud de una estrella, así que su media sobre las estrellas conservadas depende de cuáles sean. Lee el punto cero medio con todos los cortes desactivados, luego conserva solo las estrellas con paralaje sobre error de al menos 10 y léelo otra vez. Anota la segunda lectura.`,
      fields: [{ label: 'Punto cero medio de las estrellas usadas' }],
    },
    {
      title: 'Velocidades a la distancia del cúmulo',
      body: `Cambia la imagen a velocidades. A la distancia del cúmulo el movimiento propio de cada miembro es una velocidad a través del cielo, 4,74 km/s por mas/año a 1 kpc. Con todos los cortes desactivados, lee la dispersión de las velocidades de los miembros según la ascensión recta. Incluye los errores de medida, así que es un límite superior de la rapidez con que se mueven las estrellas entre sí.`,
      fields: [{ label: 'Dispersión según la ascensión recta' }],
    },
    {
      title: 'El consejo de un colega',
      body: `Un colega dice: «usa solo las estrellas con paralaje sobre error de al menos 10, las limpias, para la distancia del cúmulo».`,
      prompt:
        'Responde en pocas frases, con los números del panel: ¿qué le hace ese corte a la distancia, y por qué?',
      rubric:
        'Crédito por los números (2,324 kpc sin corte y 2,299 con el corte; intervalos de 2,316 a 2,332 y de 2,291 a 2,308 que no se solapan); por decir que seleccionar por la paralaje medida sobre su error conserva mediciones altas y por tanto baja la distancia; y por decir que una muestra más precisa no es una muestra mejor. No se da crédito a una respuesta que diga que el corte quita ruido y por tanto mejora la respuesta.',
      rubricCriteria: [
        {
          name: 'Dice qué hace el corte a la distancia',
          levels: [
            {
              label: 'Completo',
              text: 'Dice que la distancia baja de 2,324 a 2,299 kpc y que los dos intervalos no se solapan.',
            },
            {
              label: 'En parte',
              text: 'Dice que la distancia cambia, sin los números.',
            },
            { label: 'Aún no', text: 'Dice que no cambia o que mejora.' },
          ],
        },
        {
          name: 'Da la razón',
          levels: [
            {
              label: 'Completo',
              text: 'Dice que el corte es en la paralaje medida, así que conserva mediciones altas, y que una muestra precisa puede seguir sesgada.',
            },
            {
              label: 'Aún no',
              text: 'No da razón, o dice solo que se quita ruido.',
            },
          ],
        },
        {
          name: 'Usa bien los intervalos',
          levels: [
            {
              label: 'Completo',
              text: 'Dice que los intervalos estadísticos no contienen el movimiento, y que sigue sin haber suelo sistemático.',
            },
            {
              label: 'Aún no',
              text: 'Trata los intervalos como toda la incertidumbre.',
            },
          ],
        },
        {
          name: 'Responde al colega',
          levels: [
            { label: 'Completo', text: 'Contesta al consejo en pocas frases.' },
            { label: 'Aún no', text: 'No contesta.' },
          ],
        },
      ],
    },
    {
      title: 'Las estrellas lejanas deben ser brillantes',
      body: `Un límite de magnitud deja pasar una estrella por su brillo aparente. En la validación, una muestra sintética de estrellas idénticas repartidas uniformemente en el espacio y recortadas en un límite de magnitud dio recuentos cuyo logaritmo crece con el límite con una pendiente de 0,600 por magnitud, el valor euclídeo de 0,6.`,
      prompt:
        '¿Qué le hace un límite de magnitud a las estrellas a gran distancia?',
      options: [
        'Nada: la distancia y el brillo no están relacionados',
        'Conserva solo las estrellas más cercanas de todo tipo',
        'Conserva solo las intrínsecamente brillantes: una estrella débil pasa solo si está cerca, así que la muestra no es completa en distancia',
        'Hace que toda estrella de la muestra tenga el mismo brillo',
      ],
      hints: [
        'Una estrella al doble de distancia parece cuatro veces más débil. ¿Qué estrellas pueden seguir pasando un límite fijo al doble de distancia?',
      ],
      because:
        'Solo las luminosas. A mayor distancia una estrella de cierta luminosidad es más débil, así que pasada cierta distancia solo pasan el límite las estrellas bastante brillantes y la muestra se vuelve rala por distancia y luminosidad a la vez. Una previa que supone que la muestra es completa en un intervalo de distancias, como la de la primera investigación, no la describe.',
    },
    {
      title: 'El diagrama cambia de forma',
      body: `Pulsa «Solo estrellas brillantes» (G menor que 15). El diagrama conserva el desvío, las gigantes y la parte alta de la secuencia principal. Un estudiante cuenta estrellas por intervalos de magnitud en este diagrama para hallar la función de luminosidad del cúmulo.`,
      prompt: '¿Qué falla en eso?',
      options: [
        'Los recuentos terminan en el límite: la secuencia principal débil la quitó un corte, no falta en el cúmulo, así que la función queda truncada',
        'Nada: las estrellas que quedan son una muestra justa del cúmulo',
        'Las gigantes se cuentan dos veces',
        'No se permite contar en un diagrama color-magnitud',
      ],
      hints: [
        '¿Dónde queda la banda naranja de estrellas quitadas en el diagrama?',
      ],
      because:
        'El extremo débil falta por el corte: se han ido 755 de 993 estrellas. Una función de luminosidad sacada de este diagrama cae a cero en el límite y no dice nada de estrellas más débiles. La forma de un diagrama es una propiedad de la muestra y de su selección tanto como del cúmulo.',
    },
    {
      title: 'Un corte hecho antes de ver los datos',
      body: `La consulta del propio paquete tenía 1.048 estrellas más brillantes que G = 17,5 en el campo y conservó las 993 con RUWE menor que 1,4: ya había descartado 55. Esta investigación no muestra esas 55 estrellas, solo las cifras citadas aquí. El deslizador de RUWE del panel empieza en 1,4, así que ahí no hace nada; llevarlo a 1,1 quita 168 más.`,
      prompt: '¿Qué te dice eso de una muestra de un catálogo?',
      options: [
        'El paquete no es de Gaia',
        'RUWE no es un corte de verdad',
        'El corte de RUWE en 1,1 del panel es el primero que se hace a estas estrellas',
        'Los cortes se acumulan: algunos se hicieron antes de empezar un estudio, y las estrellas que quitaron no pueden verse ni contarse aquí',
      ],
      hints: [
        '¿De qué corte es resultado el 55, y podrías deshacerlo en el panel?',
      ],
      because:
        'El primer corte se hizo al construir el paquete. Un estudio trabaja con estrellas que ya pasaron varios cortes, y el panel puede añadir cortes pero nunca quitar uno: las 55 con RUWE de 1,4 o más no están en la tabla. Decir qué es una muestra supone enumerar todos los cortes, incluidos los hechos antes de que los datos llegaran a ti.',
    },
    {
      title: 'Un paquete que no da distancia',
      body: `Gravitas tiene una segunda muestra de Gaia, estrellas cercanas al Sol con velocidades radiales, pero sus paralajes están redondeadas a 0,02 mas. Ni esa muestra de 1.570 estrellas ni la comprobación sintética de su redondeo se muestran en esta investigación; las cifras se citan. En esa comprobación, el 80 por ciento de las estrellas se redondeó en más de una décima de su error de paralaje (el mayor redondeo fue 0,00999 mas). El panel no la usa.`,
      prompt: '¿Por qué no se toma ninguna distancia de ella?',
      options: [
        'Sus estrellas están demasiado cerca para la paralaje',
        'El redondeo es un error de medida que el error del catálogo no contiene, y para la mayoría de sus estrellas es una parte visible del error',
        'Las velocidades radiales no pueden combinarse con paralajes',
        'Sus estrellas son demasiado brillantes para Gaia',
      ],
      hints: [
        '¿Qué le hace redondear a 0,02 mas a un error de paralaje de 0,01 mas?',
      ],
      because:
        'El redondeo es un error de hasta 0,01 mas del que el error de paralaje citado no sabe nada. Para el 80 por ciento de esas estrellas supera una décima del error, así que una distancia tomada del valor redondeado llevaría un error que el intervalo no podría declarar. El paquete del cúmulo es preciso; este es para velocidades.',
    },
    {
      title: 'Di qué es la muestra',
      body: `Escribe la frase de métodos para una distancia a NGC 2420 tomada de estrellas con paralaje sobre error de al menos 10: qué son las estrellas y cada corte que pasaron, el punto cero y qué incluye y qué no incluye el intervalo.`,
      prompt:
        'Escribe la frase, con los cortes, el número de estrellas, la distancia y sus etiquetas.',
      rubric:
        'Crédito por nombrar los cortes propios del paquete (G menor que 17,5, RUWE menor que 1,4, 55 descartadas) y el corte añadido (paralaje sobre error de al menos 10, quedan 480 de 993 estrellas); por la distancia 2,299 kpc con un intervalo estadístico de 2,291 a 2,308 rotulado como solo estadístico y sin suelo sistemático; por decir que el punto cero se aplicó por estrella con su propia incertidumbre desconocida aquí; y por decir que la distancia no está validada con la de un catálogo publicado. No se da crédito a una frase sin cortes.',
      rubricCriteria: [
        {
          name: 'Enumera todos los cortes',
          levels: [
            {
              label: 'Completo',
              text: 'Nombra los cortes del paquete (G menor que 17,5, RUWE menor que 1,4) y el añadido (paralaje sobre error de al menos 10).',
            },
            {
              label: 'Aún no',
              text: 'Nombra solo el corte añadido, o ninguno.',
            },
          ],
        },
        {
          name: 'Da la distancia con sus etiquetas',
          levels: [
            {
              label: 'Completo',
              text: 'Da 2,299 kpc, de 2,291 a 2,308 como solo estadístico, sin suelo sistemático.',
            },
            { label: 'En parte', text: 'Da el valor sin las etiquetas.' },
            { label: 'Aún no', text: 'No da ningún valor.' },
          ],
        },
        {
          name: 'Dice qué no se hizo',
          levels: [
            {
              label: 'Completo',
              text: 'Dice que la distancia no se ha comprobado con la de un catálogo publicado, y que no se conoce la incertidumbre del punto cero.',
            },
            { label: 'Aún no', text: 'No dice nada de validación.' },
          ],
        },
        {
          name: 'Dice qué hizo el corte',
          levels: [
            {
              label: 'Completo',
              text: 'Dice que el corte movió la distancia desde 2,324 kpc más que el intervalo estadístico.',
            },
            { label: 'Aún no', text: 'No lo dice.' },
          ],
        },
      ],
    },
  ],
};

/** The Spanish shadows by lesson id (what instructorLocale.js spreads). */
export const SHADOWS = {
  'how-far-and-how-sure': HOW_FAR_AND_HOW_SURE_ES,
  'what-gaia-does-not-see': WHAT_GAIA_DOES_NOT_SEE_ES,
};

/** The deeper steps by lesson id (what js/investigations/depth*.js read). */
export const DEPTH = {
  'how-far-and-how-sure': HOW_FAR_AND_HOW_SURE_DEEPER,
  'what-gaia-does-not-see': WHAT_GAIA_DOES_NOT_SEE_DEEPER,
};
export const DEPTH_ES = {
  'how-far-and-how-sure': HOW_FAR_AND_HOW_SURE_DEEPER_ES,
  'what-gaia-does-not-see': WHAT_GAIA_DOES_NOT_SEE_DEEPER_ES,
};

/** The lessons, in catalog order (what js/data/investigations.js spreads). */
export default [HOW_FAR_AND_HOW_SURE, WHAT_GAIA_DOES_NOT_SEE];
