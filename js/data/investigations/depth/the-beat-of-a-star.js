// =============================================================================
// The Beat of a Star, deeper
// -----------------------------------------------------------------------------
// The same instrument. Quantitative: the width of a search peak from the length
// of the run, the phase a two-percent error piles up, and the alias periods by
// hand. Advanced: the search peak against the refined period as a share of the
// peak's width, and the bootstrap error against the published period. A
// quantitative step puts the alias rule to a cadence the instrument cannot set.
// Every expected value is recomputed in tests/variableInvestigations.test.js.
// =============================================================================

const FOLD = (values = {}) => ({ id: 'variable-fold', values });

export default {
  id: 'the-beat-of-a-star',
  steps: [
    {
      sid: 'the-width-from-the-run',
      decides:
        'whether the run’s length, not the star, sets how wide a search peak is',
      after: 'the-first-period',
      depth: 'quantitative',
      type: 'question',
      kind: 'numeric',
      title: 'The width from the length of the run',
      body: `The width of a period-search peak is about P² ÷ T, where P is the
             period and T the length of the run. SU Draconis’s run holds 39.4
             cycles of 0.66041 days (the instrument lists both), so
             T = 39.4 × 0.66041 days. Work out P² ÷ T and compare it with the width
             you read.`,
      prompt: 'P² ÷ T for SU Draconis, in days',
      unit: 'd',
      answer: 0.0168,
      tolerance: 0.0008,
      hints: ['T = 39.4 × 0.66041 = 26.0 days. P² = 0.436 days².'],
      worked:
        'T = 26.02 days and P² = 0.4361 days², so P² ÷ T = 0.0168 days, against 0.0167 read from the search. The width is set by how long you watch, not by the star: double the run and the peak is half as wide.',
      feedback: {
        close: 'Close. Check T = cycles × period, then square the period.',
        'wrong-order-of-magnitude':
          'A power of ten out: P² is 0.44 days², and T is 26 days, so the ratio is a few hundredths.',
        off: '(0.66041)² ÷ (39.4 × 0.66041), which is 0.66041 ÷ 39.4.',
      },
      tool: FOLD({ star: 0, view: 1, multiple: 1, offset: 0 }),
    },
    {
      sid: 'the-drift-by-hand',
      decides:
        'whether a drift of most of a cycle spoils the fold, and so how small the period’s error must be',
      after: 'a-slightly-wrong-period',
      depth: 'quantitative',
      type: 'question',
      kind: 'numeric',
      title: 'How far out of step',
      body: `A fold period that is 2 percent too long is wrong by 0.02 of a
             cycle every cycle. Over the 39.4 cycles of the run those errors
             add up. Give the total drift of the last cycle against the first,
             in cycles.`,
      prompt: 'Drift over the whole run, in cycles',
      unit: '',
      answer: 0.77,
      tolerance: 0.04,
      hints: [
        'Cycles in the run times the share of a cycle lost per cycle: 39.4 × 0.02. Strictly the fold period is 1.02 times too long, which changes the third figure.',
      ],
      worked:
        '39.4 cycles × 0.02 is 0.79 cycles, or 0.77 with the fold period (1.02 P) used exactly. Either way the end of the run is out of step by most of a cycle, which is why the folded points spread into a band. A drift of a tenth of a cycle would still look like a curve; this is why the error on the period must be well below 1 ÷ 39.4, 2.5 percent.',
      feedback: {
        close: 'Close. Multiply the cycles by the error per cycle.',
        'wrong-order-of-magnitude':
          'A power of ten out: 39 cycles at 0.02 each is under one cycle.',
        off: '39.4 × 0.02, then allow for the fold period being 1.02 P, not P.',
      },
      tool: FOLD({ star: 0, view: 2, multiple: 1, offset: 2 }),
    },
    {
      sid: 'the-alias-by-hand',
      decides:
        'that the sampling frequency is subtracted in frequency, not in days, and what to do with the period that is left',
      after: 'which-peaks-vanish',
      depth: 'quantitative',
      type: 'question',
      kind: 'numeric',
      title: 'An alias by hand',
      body: `Take the true frequency, 1 ÷ 0.66041 days, and subtract one cycle
             per day, the sampling frequency of a once-a-night observer. The
             period of what is left is the longer alias. Compare it with the
             first alias the instrument lists.`,
      prompt: 'The longer alias period, in days',
      unit: 'd',
      answer: 1.945,
      tolerance: 0.01,
      hints: ['1 ÷ 0.66041 = 1.5142 per day. Subtract 1, then invert.'],
      worked:
        '1.5142 − 1 = 0.5142 per day, and 1 ÷ 0.5142 = 1.945 days. Add one cycle per day instead and you get 2.5142 per day, or 0.3977 days. A true frequency f is mistaken for |f − n| for every whole n, so each star has infinitely many aliases and the nightly observer sees the strongest few.',
      feedback: {
        close: 'Close. Work in frequency, subtract 1 per day, then invert.',
        'wrong-order-of-magnitude':
          'A power of ten out: subtract in frequency (per day), not in days.',
        off: '1 ÷ (1 ÷ 0.66041 − 1).',
      },
      tool: FOLD({ star: 0, view: 1, multiple: 1, offset: 0 }),
    },
    {
      sid: 'predict-the-alias-at-1-5-days',
      decides:
        'whether a slower sampling pushes the false period out or brings it in, before computing it',
      after: 'the-alias-by-hand',
      depth: 'quantitative',
      type: 'predict',
      reveal: 'the-alias-at-1-5-days',
      title: 'An observer who looks every 1.5 days',
      body: `Another observer can look at SU Draconis only once every 1.5 days,
             not once a day. The rule that gave the longer alias for a visit
             every day still holds: a true frequency is mistaken for that
             frequency minus the sampling frequency. The instrument cannot
             change the cadence, so this is worked on paper.`,
      prompt:
        'Compared with the longer alias of the nightly observer, this observer’s longer alias will be&hellip;',
      options: [
        'longer: looking less often pushes the false period out',
        'shorter: looking less often brings it in',
        'the same, because the star’s true period is the same',
        'absent: a visit every 1.5 days can tell the star from any alias',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'slower-pushes-out',
          option: 0,
          say: 'A slower sampling is a smaller frequency to subtract, so more of the star’s own frequency is left, and a larger frequency is a shorter period. Looking less often brings the alias in.',
        },
        {
          id: 'same-for-any-cadence',
          option: 2,
          say: 'The star’s period is the same, but the alias depends on the sampling too: it is the true frequency minus the sampling frequency, so a different cadence gives a different alias.',
        },
      ],
      hints: [
        'The alias frequency is the true frequency minus the sampling frequency. Is the sampling frequency larger or smaller for a visit every 1.5 days than for one every day?',
      ],
      because:
        'Shorter. A visit every 1.5 days is a sampling frequency of two thirds of a cycle per day, smaller than one per day, so less is subtracted from the star’s frequency, the alias frequency is larger and its period shorter. The next step computes it.',
      tool: FOLD({ star: 0, view: 1, multiple: 1, offset: 0 }),
    },
    {
      sid: 'the-alias-at-1-5-days',
      decides:
        'which frequency to subtract, and whether the result is a period the nightly observer could not have found',
      after: 'predict-the-alias-at-1-5-days',
      depth: 'quantitative',
      type: 'question',
      kind: 'numeric',
      title: 'The same rule at another cadence',
      body: `A visit every 1.5 days is a sampling frequency of 1 ÷ 1.5 per
             day. Take the true frequency, 1 ÷ 0.66041 days, subtract the
             sampling frequency and give the period of what is left: the
             longer alias of this observer. Compare it with the one the
             instrument lists for a visit every day.`,
      prompt: 'The longer alias period at a visit every 1.5 days, in days',
      unit: '',
      answer: 1.18,
      tolerance: 0.01,
      hints: ['1 ÷ 0.66041 = 1.5142 per day, and 1 ÷ 1.5 = 0.6667 per day.'],
      worked:
        '1.5142 − 0.6667 = 0.8475 per day, and 1 ÷ 0.8475 = 1.180 days: shorter than the 1.945 days of a visit every day, as predicted. The same star puts its false peaks at different periods for different observers, and the rule is the same: the alias is the true frequency minus the sampling frequency.',
      feedback: {
        close:
          'Close. Subtract in frequency, the sampling frequency 1 ÷ 1.5, then invert.',
        'wrong-order-of-magnitude':
          'A power of ten out: both frequencies are per day, and the period left is of the order of a day.',
        off: '1 ÷ (1 ÷ 0.66041 − 1 ÷ 1.5).',
      },
      tool: FOLD({ star: 0, view: 1, multiple: 1, offset: 0 }),
    },
    {
      sid: 'the-honest-error',
      decides:
        'whether a shift of an eighth of the peak’s width is a refinement or a different answer',
      after: 'a-second-star',
      depth: 'advanced',
      type: 'question',
      kind: 'numeric',
      title: 'The peak and the refined period',
      body: `For Eta Aquilae the highest search peak is at 7.502 days, and the
             refined period is 7.226 days. Their difference, divided by the
             peak’s width of 2.12 days, tells how much of the peak’s width
             the refinement moved the answer.`,
      prompt: 'The shift as a fraction of the peak’s width',
      unit: '',
      answer: 0.13,
      tolerance: 0.01,
      hints: ['(7.502 − 7.226) ÷ 2.12.'],
      worked:
        '0.276 ÷ 2.12 = 0.13. The refinement moved the answer by an eighth of the width: well inside the peak, so it is a refinement and not a different answer. Notice the shift (0.28 days) is nine times the bootstrap error (0.030 days): the bootstrap measures how the answer wobbles with the noise, not how well the method places the period.',
      feedback: {
        close:
          'Close. Subtract the two periods first, then divide by the width.',
        'wrong-order-of-magnitude':
          'A power of ten out: the difference is 0.28 days and the width 2.12.',
        off: '(7.502 − 7.226) ÷ 2.12.',
      },
      tool: FOLD({ star: 1, view: 1, multiple: 1, offset: 0 }),
    },
    {
      sid: 'the-sigma-count',
      decides:
        'whether a difference of under two bootstrap errors counts as agreement, given that the bootstrap error is a floor',
      after: 'why-the-error-is-bigger',
      depth: 'advanced',
      type: 'question',
      kind: 'numeric',
      title: 'How many sigma from the catalog',
      body: `The General Catalogue of Variable Stars gives Eta Aquilae’s period
             as 7.1766 days, from decades of observation. The run measured
             7.226 ± 0.030 days. Express the difference in units of the
             bootstrap error.`,
      prompt: 'The difference in bootstrap errors',
      unit: '',
      answer: 1.7,
      tolerance: 0.15,
      hints: ['(7.226 − 7.1766) ÷ 0.030.'],
      worked:
        '0.0498 ÷ 0.030 = 1.7. A 1.7σ difference is ordinary, but the bootstrap treats the points as independent and a smooth light curve’s neighbors are not, so its error is a floor and the true uncertainty is larger. The honest statement is that the run agrees with the catalog and could not have done better with 3.7 cycles.',
      feedback: {
        close: 'Close. Divide the difference by 0.030, not by the period.',
        'wrong-order-of-magnitude':
          'A power of ten out: the difference is 0.05 days and σ is 0.03.',
        off: '(7.226 − 7.1766) ÷ 0.030.',
      },
      tool: FOLD({ star: 1, view: 1, multiple: 1, offset: 0 }),
    },
  ],
};
