// =============================================================================
// The Sun's Motion, deeper
// -----------------------------------------------------------------------------
// The same instrument. Quantitative: the uncertainty of the student's own two
// samples checked against the stars' scatter and counts. Advanced: what the
// choice of frame does to the one sentence a report carries, and what would
// settle the choice. The values the checks accept are recomputed from the model
// (tools/authoring/galacticModels.mjs).
// =============================================================================

const SM = (values = {}) => ({ id: 'solar-motion', values });

export default {
  id: 'the-suns-motion',
  steps: [
    {
      sid: 'size-your-error-bar',
      after: 'which-sample',
      depth: 'quantitative',
      type: 'question',
      kind: 'short',
      decides:
        'Whether the ratio of the two uncertainties the student took matches what the stars’ scatter and counts predict, and what to conclude about the uncertainty when it does not.',
      rubric:
        'Full credit for working the prediction from the student’s own two samples: the uncertainty of a mean is the stars’ scatter divided by the square root of the count, so with similar scatter the ratio of the two uncertainties is the square root of the ratio of the two counts. Credit saying whether the student’s ratio agrees within about ten percent, and, where it differs, naming the scatter σ_U in the list as different between the samples. Credit saying the rule describes the random part of the error only, not a drift of the mean with distance. Do not credit a ratio that is not worked from the student’s own numbers.',
      title: 'Check the uncertainty against your samples',
      body: `The uncertainty of the Sun’s U in each of your samples is the stars’
             scatter divided by the square root of how many stars there are. If the
             scatter were the same in both samples, the ratio of your two
             uncertainties would be the square root of the ratio of your two star
             counts.`,
      prompt:
        'Use the counts and uncertainties you took. Work out the square root of your larger count over your smaller, and the ratio of your two uncertainties. Say whether they agree, and if they do not, what the σ_U row says about why.',
      tool: SM({ maxPc: 250, frame: 0, view: 0 }),
    },
    {
      sid: 'report-sentence',
      after: 'read-both-frames',
      depth: 'advanced',
      type: 'question',
      kind: 'short',
      decides:
        'Which frame to report the Sun’s speed against, and which words of the report sentence have to change when the frame does.',
      rubric:
        'Full credit for a sentence that states the Sun’s speed with its frame and distance limit, using the Speed row in the frame the student chose (about 14.4 km/s in the Strömberg frame and 18.5 km/s in the Schönrich frame at 100 pc), and that says what changed between the frames: only V, so only the speed and the apex, while U and W stay the same. Credit saying that the difference between the two speeds is a consequence of an assumption and not an uncertainty from the stars. Do not credit a speed with no frame.',
      title: 'The sentence that changes',
      body: `At 100&nbsp;pc, read the Sun’s <strong>speed</strong> in the Strömberg
             frame and in the Schönrich frame. U and W are the same in both; only
             V is different.`,
      prompt:
        'Write the one sentence of a report that gives the Sun’s speed. Say which words would have to change if you switched frame, and which would not.',
      tool: SM({ maxPc: 100, frame: 2, view: 0 }),
    },
    {
      sid: 'what-would-settle-it',
      after: 'report-sentence',
      depth: 'advanced',
      type: 'question',
      kind: 'choice',
      decides:
        'Which sample could separate the two published corrections, and why a smaller sample or an average cannot.',
      title: 'What would settle it?',
      body: `Strömberg’s correction treats the lag as set by the dispersion
             alone. Schönrich and colleagues found it depends on metallicity as
             well. Fitting the lag across color bins of this sample is the obvious
             test. But the uncertainty of a mean falls only as the square root of
             how many stars there are, and 1,570 stars split into color bins leave
             few in each: the error bars of such a fit are wide.`,
      prompt: 'What would let a sample decide between the two values?',
      options: [
        'Many more stars with a radial velocity and a measured metallicity, split by both, so the lag can be fitted against each',
        'Using only the nearest 25 stars, where there is no lag',
        'Averaging the two published values',
        'A better parallax zero-point correction',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'average-it',
          option: 2,
          say: 'An average is not a measurement: it would be a third value with no argument behind it.',
        },
      ],
      hints: [
        'What would you need to see the dependence on metallicity separately from the dispersion?',
      ],
      because:
        'More stars with metallicity, split by both. The two corrections differ in what the lag depends on, so only a sample large enough to separate the dependences can choose. Until then the value is an assumption, to be stated with the result.',
      tool: SM({ maxPc: 1000, frame: 1, view: 0 }),
    },
  ],
};
