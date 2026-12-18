// =============================================================================
// The Expanding Universe, deeper (Prompt 91)
// -----------------------------------------------------------------------------
// The same instrument. Quantitative: the Hubble time from a slope, what the slope's
// error does to it, and a velocity at a distance beyond Hubble’s table and inside the supernovae’s. Advanced: a
// slope's error as a share of the slope, how many of those errors separate the near
// sample from the far one, and whether that number is credible when the samples
// overlap.
// Every expected value is recomputed in tests/cosmologyInvestigations.test.js.
// =============================================================================

const HUBBLE = (values = {}) => ({ id: 'hubble-law', values });

export default {
  id: 'the-expanding-universe',
  steps: [
    {
      sid: 'the-hubble-time',
      decides:
        'what a slope that is too large does to the age it implies, before the next step asks what the slope’s error does to it',
      after: 'hubbles-slope',
      depth: 'quantitative',
      type: 'question',
      kind: 'numeric',
      title: 'The Hubble time',
      body: `If galaxies had always moved at their present speeds, a galaxy at distance d would have set out when d ÷ v = 1 ÷ H<sub>0</sub> ago. With H<sub>0</sub> in kilometers per second per megaparsec, 1 ÷ H<sub>0</sub> is 977.8 ÷ H<sub>0</sub> billion years. Use Hubble’s slope of 424.`,
      prompt: 'The time 1 ÷ H₀ for Hubble’s slope, in billion years',
      unit: 'Gyr',
      answer: 2.31,
      tolerance: 0.05,
      hints: ['977.8 ÷ 424.'],
      worked:
        '977.8 ÷ 424 = 2.31 billion years: an age of the universe younger than the Earth, which Hubble’s contemporaries noticed. With 66.3 the same estimate is 14.7 billion years. A slope that was too large made a universe that was too young.',
      feedback: {
        close: 'Close. Divide 977.8 by the slope.',
        'wrong-order-of-magnitude':
          'A power of ten out: a slope of several hundred gives a time of a few billion years.',
        off: '977.8 ÷ the slope in km/s/Mpc.',
      },
      tool: HUBBLE({ sample: 0, zmax: 0.1 }),
    },
    {
      sid: 'the-age-and-its-error',
      decides:
        'whether the slope’s error carries over to the age as the same number or as the same fraction of the value',
      after: 'the-hubble-time',
      depth: 'quantitative',
      type: 'question',
      kind: 'choice',
      title: 'What the slope’s error does to the age',
      body: `Hubble’s slope is 424 ± 42 kilometers per second per megaparsec, and the time 1 ÷ H<sub>0</sub> from it is 2.31 billion years. The error of 42 is about a tenth of the slope.`,
      prompt: 'What does the slope’s error do to that age?',
      options: [
        'It makes the age uncertain by about a tenth of itself, about 0.2 billion years: a slope uncertain by a tenth gives a time uncertain by a tenth, the other way',
        'It makes the age uncertain by about 42 billion years, the size of the error in the slope',
        'Nothing: the age uses only the slope’s value, and its error is a separate matter',
        'It makes the age uncertain by about a hundredth of itself, because inverting a number makes its error smaller',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'error-in-wrong-units',
          option: 1,
          say: 'The 42 is in kilometers per second per megaparsec, not in years. Ask what fraction of the slope it is, and the age carries that same fraction.',
        },
        {
          id: 'error-shrinks',
          option: 3,
          say: 'A fractional error is not changed by inverting a number: if the slope is uncertain by a tenth, so is its reciprocal.',
        },
      ],
      hints: [
        'Write the error as a fraction of the slope, then ask what the same fraction of 2.31 billion years is.',
      ],
      because:
        'About a tenth of the age, 2.31 ± 0.23 billion years. A fractional error in a slope is the same fractional error in 1 ÷ H₀. Even so, it is the scale that matters more: the whole range of the slope’s error leaves an age younger than the Earth, so the error cannot rescue a slope that is six times too large.',
      tool: HUBBLE({ sample: 0, zmax: 0.1 }),
    },
    {
      sid: 'a-velocity-at-a-new-distance',
      decides:
        'which of two slopes to trust for a galaxy far beyond the distances either sample reached, and so which velocity to predict',
      after: 'a-modern-sample',
      depth: 'quantitative',
      type: 'question',
      kind: 'numeric',
      title: 'A velocity at a new distance',
      body: `A galaxy lies 150 megaparsecs away, far beyond Hubble’s own nebulae, which stop at 2. The line through the origin says v = H<sub>0</sub> d, and you have two slopes for it: Hubble’s own, and the one from the supernovae out to z ≤ 0.10. Decide which you trust at 150 megaparsecs and work out the recession velocity it predicts. Then check your number against the plot: find 150 on the distance axis and see where the supernovae lie there.`,
      prompt:
        'The velocity you predict at 150 megaparsecs, in kilometers per second',
      unit: 'km/s',
      answer: 9950,
      tolerance: 100,
      misconceptions: [
        {
          id: 'hubbles-own-slope',
          equals: 63600,
          say: 'That is Hubble’s slope, 424, times 150. Look at the plot at 150 megaparsecs: the supernovae are nowhere near that velocity. His slope came from nebulae within 2 megaparsecs, with distances that were too small.',
        },
      ],
      hints: [
        'Compare each slope’s velocity at 150 megaparsecs with where the points lie on the plot there, then keep the slope whose line goes through them.',
      ],
      worked:
        '66.33 × 150 = 9,950 kilometers per second, a redshift of 0.033. On the plot the supernovae near 150 megaparsecs lie close to 9,000 to 10,000 kilometers per second, on the line. Hubble’s slope would put the galaxy at 424 × 150 = 63,600, a redshift of 0.21, far off the points. A slope fitted to galaxies out to 2 megaparsecs, with distances that were too small, does not carry out to 150; a slope fitted to supernovae near the distance you want does.',
      feedback: {
        close: 'Close. Multiply the slope you trust by 150.',
        'wrong-order-of-magnitude':
          'A power of ten out: 66 for each of 150 megaparsecs is about ten thousand.',
        off: 'slope × distance, with the slope you trust at 150 megaparsecs.',
      },
      tool: HUBBLE({ sample: 1, zmax: 0.1 }),
    },
    {
      sid: 'the-slopes-error',
      decides:
        'whether an error of a third of one percent is the whole uncertainty of the Hubble constant from these supernovae',
      after: 'a-modern-sample',
      depth: 'advanced',
      type: 'question',
      kind: 'numeric',
      title: 'The error as a share of the slope',
      body: `A slope of 66.33 ± 0.24 km/s/Mpc. The relative error is the error over the slope. Use the instrument’s unrounded 0.245.`,
      prompt: 'The slope’s error, in percent',
      unit: '%',
      answer: 0.37,
      tolerance: 0.03,
      hints: ['100 × 0.245 ÷ 66.33.'],
      worked:
        '100 × 0.245 ÷ 66.33 = 0.37 percent. A third of one percent, from 197 supernovae, which is the statistical error alone: the systematic errors of the distance scale are far larger, as the next investigation makes plain.',
      feedback: {
        close: 'Close. Divide the error by the slope and multiply by 100.',
        'wrong-order-of-magnitude':
          'A power of ten out: a quarter of a unit in 66 is a fraction of one percent.',
        off: '100 × error ÷ slope.',
      },
      tool: HUBBLE({ sample: 1, zmax: 0.1 }),
    },
    {
      sid: 'how-many-errors-apart',
      decides:
        'which two readings to compare and how to combine their errors before asking whether the difference is a fluctuation',
      after: 'scan-the-range',
      depth: 'advanced',
      type: 'question',
      kind: 'numeric',
      title: 'How many errors apart',
      body: `The near sample gives 66.33 ± 0.245 and the far one 59.35 ± 0.196. For two independent estimates, the difference over the square root of the sum of the squared errors is the number of standard deviations between them.`,
      prompt: 'The number of standard deviations between the two slopes',
      unit: '',
      answer: 22.3,
      tolerance: 0.8,
      hints: [
        'The difference is 6.98. The combined error is sqrt(0.245² + 0.196²).',
      ],
      worked:
        '6.98 ÷ sqrt(0.0600 + 0.0384) = 6.98 ÷ 0.3137 = 22.3. The samples overlap (the near sample is in the far one), so the true number is not quite this, but a slope that changes by twenty standard deviations is not noise. The sample out to z = 0.5 is the wrong shape for a line.',
      feedback: {
        close:
          'Close. Divide the difference by the combined error, not by either one alone.',
        'wrong-order-of-magnitude':
          'A power of ten out: the difference is several times the error of each slope, not hundreds of times.',
        off: '(66.33 − 59.35) ÷ sqrt(0.245² + 0.196²).',
      },
      tool: HUBBLE({ sample: 1, zmax: 0.5 }),
    },
    {
      sid: 'are-the-samples-independent',
      decides:
        'whether the formula’s assumption of independent estimates holds for two samples that share their nearest supernovae, and what follows for the 22',
      after: 'how-many-errors-apart',
      depth: 'advanced',
      type: 'question',
      kind: 'choice',
      title: 'Is 22 a credible number',
      body: `The formula for the number of standard deviations assumes the two slopes come from different supernovae. Every supernova out to z = 0.1 is also in the sample out to z = 0.5, and the 197 nearest make up a fifth of the 955.`,
      prompt:
        'Is 22 a credible number of standard deviations for the gap between the slopes?',
      options: [
        'Exactly 22: the formula holds for any two estimates',
        'Not exactly: the samples share their nearest supernovae, so their errors are not independent and 22 is only an estimate of the size; but no reasonable allowance for the overlap brings a gap this many errors wide down to a fluctuation',
        'No: because the samples overlap, the two slopes cannot differ at all',
        'No: any number of standard deviations above 5 must be a mistake in the arithmetic',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'formula-always-holds',
          option: 0,
          say: 'The formula needs independent estimates, and these two share a fifth of their supernovae. The shared part is what the formula leaves out.',
        },
        {
          id: 'overlap-means-equal',
          option: 2,
          say: 'Sharing some supernovae makes the two slopes related, not equal: the far sample also holds 758 supernovae the near one lacks, and those are what pull its slope down.',
        },
      ],
      hints: [
        'Ask whether the two slopes were found from different supernovae, then ask how much an allowance for the overlap could change a number as large as 22.',
      ],
      because:
        'The number is only an estimate of the size, because the two samples are not independent. But the conclusion does not rest on its exact value: an allowance for the overlap changes it by a factor of order one, and a gap of tens of standard deviations is far from a fluctuation. The shape of the relation, not noise, is what moves the slope.',
      tool: HUBBLE({ sample: 1, zmax: 0.5 }),
    },
  ],
};
