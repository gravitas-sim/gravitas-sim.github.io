// =============================================================================
// The three measurement and claim investigations, deeper
// -----------------------------------------------------------------------------
// The deeper steps of the three lessons of ../measurement-claims.js, moved out of
// measurement-sequence.js (which re-exports them) so that file stays under its
// line ceiling. Quantitative steps do by hand what the instrument reads;
// advanced steps state the limits of the claim. Every expected value is
// recomputed (tests/claimInvestigations.test.js).
// =============================================================================

const FM = (values = {}, hide = ['offset', 'truth']) => ({
  id: 'frame-marks',
  values,
  hide,
});
const CR = (values = {}, hide = ['case', 'form', 'rate', 'repeats']) => ({
  id: 'coverage-repeats',
  values,
  hide,
});
const PR = (values = {}, hide = ['terms']) => ({
  id: 'profile-refusal',
  values,
  hide,
});
/** A field read from the instrument row `tool` by Take reading (a reading with its provenance, not a typed number). */
const TAKE = (id, label, tool, extra = {}) => ({
  id,
  label,
  source: { tool },
  ...extra,
});
/** Standard error of x for 2 to 30 marks at a width of 4 pixels (the same table as the lesson file; tests/claimInvestigations.test.js recomputes it). */
const SE4 = [
  null,
  null,
  0.243,
  0.178,
  0.31,
  0.357,
  0.36,
  0.306,
  0.266,
  0.238,
  0.26,
  0.246,
  0.227,
  0.244,
  0.226,
  0.211,
  0.197,
  0.2,
  0.188,
  0.178,
  0.174,
  0.168,
  0.173,
  0.165,
  0.158,
  0.152,
  0.146,
  0.141,
  0.149,
  0.146,
  0.141,
];

export const WHAT_IS_A_MEASUREMENT_DEEPER = {
  id: 'what-is-a-measurement',
  retired: {
    'how-many-marks-by-hand': {
      to: 'marks-for-a-target',
      release: '3.1',
      was: {
        en: 'Work out, from a spread of 0.8 pixel given in the step, how many marks a standard error of 0.1 pixel needs (64).',
        es: 'Calcular, a partir de una dispersión de 0,8 píxeles dada en el paso, cuántas marcas necesita un error estándar de 0,1 píxeles (64).',
      },
    },
    'a-pointer-offset': {
      to: 'the-offset-pointer',
      release: '3.1',
      was: {
        en: 'Set an offset of 1.0 pixel, take 30 marks and read the standard error of x and the error of the mean in standard errors.',
        es: 'Poner un desplazamiento de 1,0 píxel, tomar 30 marcas y leer el error estándar de x y el error de la media en errores estándar.',
      },
    },
  },
  steps: [
    {
      sid: 'a-position-with-an-error-bar',
      after: 'the-standard-error',
      depth: 'quantitative',
      type: 'question',
      kind: 'numeric',
      uncertainty: true,
      title: 'The position with its error bar',
      body: `A result is reported as a value, then ±, then its uncertainty. Report
             the mean x position of the five marks with its standard error, as your
             own panel gives them.
             \n\nIt counts as right when the range you give overlaps the range
             the marks allow, and is no wider than a few standard errors, because an
             uncertainty large enough to overlap anything has told nobody anything.`,
      prompt: 'The mean x position, with its uncertainty',
      unit: 'px',
      placeholder: 'a value, then ± its uncertainty',
      answer: 31.1,
      tolerance: 0.1,
      maxUncertainty: 0.8,
      hints: ['Write the mean, then ±, then the standard error of x.'],
      because:
        'The mean is 31.10 pixels and its standard error 0.36, so the position is 31.10 ± 0.36 pixels: a range that sits around the marks and, as the next steps show, around the truth.',
      tool: FM({ n: 5, blur: 4 }),
    },
    {
      sid: 'marks-for-a-target',
      after: 'a-position-with-an-error-bar',
      depth: 'quantitative',
      type: 'measure',
      title: 'How many marks for a target?',
      body: `Your own five marks gave the spread of one mark in x. You want the
             standard error of x to be <strong>0.15&nbsp;px</strong>. From that spread, work out how
             many marks that needs, set <strong>How many marks</strong> to your count
             (the frame allows 30) and read the standard error you get.`,
      fields: [
        {
          id: 'n',
          label: 'The number of marks you chose',
          unit: '',
          want: '28',
        },
        TAKE('sex', 'Standard error of x at that number', 'seX', {
          unit: 'px',
          want: '0.15',
        }),
      ],
      validate: v => {
        if (![v.n, v.sex].every(Number.isFinite)) return null;
        const n = Math.round(v.n);
        if (n < 25 || n > 30 || n !== v.n) {
          return {
            level: 'error',
            message:
              'Divide the spread of one mark by the standard error you want, and square it. The frame allows 30 marks, so choose a count from 25 to 30 and set “How many marks” to it.',
          };
        }
        if (Math.abs(v.sex - SE4[n]) > 0.01) {
          return {
            level: 'error',
            message:
              'Set “How many marks” to your count and “Width of the star” to 4 pixels, then read “Standard error of x”.',
          };
        }
        if (v.sex > 0.155) {
          return {
            level: 'warn',
            message:
              'That count does not reach 0.15 pixel. Square the ratio of the spread to the standard error you want.',
          };
        }
        return {
          level: 'ok',
          message:
            'The count you worked out brings the standard error to about the target. The count is the square of the spread over the target, so a target half as large costs four times the marks, which is why the frame’s 30 marks stop short of 0.1 pixel.',
        };
      },
      tool: FM({ n: 5, blur: 4 }),
    },
    {
      sid: 'the-offset-pointer',
      after: 'a-blurrier-star',
      depth: 'advanced',
      type: 'measure',
      title: 'What more marks cannot fix',
      body: `A new instrument places every mark <strong>1.0 pixel</strong> too far
             right: the cross sits where the cursor's hot spot is, and nobody has
             checked it. Set <strong>Offset of every mark</strong> to 1.0, take 30 marks, and show
             the truth. Read the mean x position, its standard error and the error of the
             mean in standard errors.`,
      fields: [
        TAKE('mean', 'Mean x position, 30 marks', 'meanX', {
          unit: 'px',
          want: '32.27',
        }),
        TAKE('sex', 'Standard error of x, 30 marks', 'seX', {
          unit: 'px',
          want: '0.14',
        }),
        TAKE('inse', 'Error of the mean in standard errors', 'errSe', {
          unit: '',
          want: '6.2',
        }),
      ],
      validate: v => {
        if (![v.mean, v.sex, v.inse].every(Number.isFinite)) return null;
        if (
          Math.abs(v.mean - 32.27) <= 0.05 &&
          Math.abs(v.sex - 0.14) <= 0.02 &&
          Math.abs(v.inse - 6.2) <= 0.6
        ) {
          return {
            level: 'ok',
            message:
              'The standard error is small, 0.14 pixel, and the mean is six of them from the truth. More marks made the standard error smaller and left the offset exactly where it was.',
          };
        }
        return {
          level: 'error',
          message:
            'Set the offset to 1.0, the number of marks to 30 and show the truth, then read the three rows.',
        };
      },
      tool: FM({ n: 30, blur: 4, offset: 1, truth: 1 }, []),
    },
    {
      sid: 'what-the-standard-error-leaves-out',
      after: 'the-offset-pointer',
      depth: 'advanced',
      type: 'question',
      kind: 'choice',
      title: 'What the plus-or-minus is a statement about',
      body: `A report states the star's x position as 32.27 ± 0.14 pixels, from 30
             marks.`,
      prompt: 'What does the ± 0.14 describe?',
      options: [
        'How the mean of these marks would scatter if the marking were repeated, assuming the marks scatter at random about one center',
        'How far the mean is from the true position',
        'How well the instrument has been calibrated',
        'The size of every error in the measurement, random and systematic together',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'standard-error-is-total-error',
          option: 3,
          say: 'The standard error counts the scatter of the marks. An offset that is the same in every mark is not scatter, so it is not in it, however many marks are made.',
        },
      ],
      hints: ['Which kind of error does taking more marks reduce?'],
      because:
        'The scatter of the mean under repetition, on an assumption about the marks. A systematic offset, the same in every mark, is outside it, and so is anything the marks share. Stating both, the random part and what was done to check the systematic part, is the full claim.',
      tool: FM({ n: 30, blur: 4, offset: 1, truth: 1 }, []),
    },
  ],
};

export const WHAT_DOES_PLUS_MINUS_CLAIM_DEEPER = {
  id: 'what-does-plus-minus-claim',
  steps: [
    {
      sid: 'the-ensemble-wobbles',
      after: 'coverage-at-two-sigma',
      depth: 'quantitative',
      type: 'measure',
      title: 'The count is itself uncertain',
      body: `The coverage was counted from a finite number of repeats, so it
             carries an uncertainty of its own. Set <strong>Repeats</strong> to 100 and
             the interval to ±1 σ. Read the coverage and its own uncertainty.`,
      fields: [
        { id: 'share', label: 'Coverage', unit: '%', want: '70.0' },
        {
          id: 'se',
          label: 'Uncertainty of the coverage',
          unit: '%',
          want: '4.6',
        },
      ],
      validate: v => {
        if (![v.share, v.se].every(Number.isFinite)) return null;
        if (Math.abs(v.share - 70) <= 1.5 && Math.abs(v.se - 4.6) <= 0.5) {
          return {
            level: 'ok',
            message:
              'Seventy percent, give or take four and a half: a count of a hundred repeats cannot tell 68 from 72. A coverage check is a measurement, with its own error bar.',
          };
        }
        return {
          level: 'error',
          message:
            'Set “Repeats” to 100 and the interval to ±1 σ, then read “Coverage” and its uncertainty.',
        };
      },
      tool: CR({ case: 0, k: 1, repeats: 100 }, ['case', 'form', 'rate']),
    },
    {
      sid: 'the-binomial-by-hand',
      after: 'the-ensemble-wobbles',
      depth: 'quantitative',
      type: 'question',
      kind: 'numeric',
      title: 'The uncertainty of a coverage, by hand',
      body: `Each repeat holds the truth or does not, with probability p. For R
             repeats the share that do has a standard deviation √(p(1 − p) ÷ R). Take
             p = 0.68 and R = 2000.`,
      prompt: 'The uncertainty of the share, in percent',
      unit: '%',
      answer: 1.04,
      tolerance: 0.1,
      hints: [
        'Compute 0.68 × 0.32 first, divide by 2000, take the square root, then express it as a percentage.',
      ],
      worked:
        '0.68 × 0.32 = 0.2176; divided by 2000 is 0.0001088; the square root is 0.01043, which is 1.04 percent. With 2000 repeats a coverage is good to about one percentage point.',
      feedback: {
        close: 'Close. Take the square root at the end.',
        'wrong-order-of-magnitude':
          'A power of ten out. Give the answer in percent, and divide by R before the square root.',
        off: 'The spread is the square root of p times the chance of missing, divided by R.',
      },
      tool: CR({ case: 0, k: 1, repeats: 2000 }),
    },
    {
      sid: 'the-bias-by-hand',
      after: 'biased-coverage',
      depth: 'quantitative',
      type: 'question',
      kind: 'numeric',
      title: 'The biased coverage, by hand',
      body: `Each reading is the truth plus 0.4 plus a random error of scatter 0.3. A
             ±0.3 interval holds the truth when that random error lies between −0.7 and
             −0.1 about the center, that is between −2.33 and −0.33 scatters. The
             normal curve has 0.0099 of its area below −2.33 and 0.3707 below
             −0.33.`,
      prompt: 'The share of intervals that hold the truth, in percent',
      unit: '%',
      answer: 36.1,
      tolerance: 1.5,
      hints: [
        'Subtract the smaller area from the larger and give it as a percentage.',
      ],
      worked:
        '0.3707 − 0.0099 = 0.3608, 36.1 percent. The ensemble reads 36.3, within what 2000 repeats allow. A claim of two in three, held a little over one time in three.',
      feedback: {
        close: 'Close. Subtract the two areas.',
        off: 'Share = area below −0.33 minus area below −2.33.',
      },
      tool: CR({ case: 1, k: 1, repeats: 2000 }, [
        'case',
        'form',
        'rate',
        'repeats',
      ]),
    },
    {
      sid: 'the-zero-count-limit',
      after: 'upper-limit-coverage',
      depth: 'quantitative',
      type: 'question',
      kind: 'numeric',
      title: 'The limit from a count of zero',
      body: `An experiment sees no events. The 95 percent upper limit on the rate is
             the rate λ at which seeing none has a chance of only 5 percent. The
             chance of seeing none, when the mean is λ, is e<sup>−λ</sup>.`,
      prompt: 'The 95 percent upper limit on the rate, in events',
      unit: '',
      answer: 3,
      tolerance: 0.05,
      hints: [
        'Solve e raised to −λ equal to 0.05 for λ, using a natural logarithm.',
      ],
      worked:
        'λ = −ln(0.05) = 2.996, close to 3. So a count of zero says the rate is below about three events at 95 percent, which is why “nothing seen” is a limit and not zero.',
      feedback: {
        close: 'Close. Use the natural logarithm, and a minus sign.',
        off: 'λ = −ln(0.05).',
      },
      tool: CR({ case: 3, repeats: 2000, rate: 3 }, [
        'case',
        'k',
        'form',
        'repeats',
      ]),
    },
    {
      sid: 'why-a-real-claim-cannot-be-counted',
      after: 'the-symmetric-shortcut',
      depth: 'advanced',
      type: 'question',
      kind: 'choice',
      title: 'What this check cannot do',
      body: `In this instrument the true value was known, and the coverage was a
             count.`,
      prompt: 'Why can a real measurement’s coverage not be counted this way?',
      options: [
        'The truth is not known, so the claim can only be checked against repeats, a calibration or an independent method',
        'Real measurements have no stated uncertainty',
        'Real instruments never have bias',
        'A real coverage is always exactly the stated one',
      ],
      answer: 0,
      hints: ['What did the count need that a real star does not supply?'],
      because:
        'The count needed the truth. A real claim is tested against repeats of the measurement, against a calibration source of known value, or against an independent method, and each of those is a check of one thing only. This investigation shows what a check is, and a real one is rarely so complete.',
      tool: CR({ case: 2, k: 1, repeats: 2000, form: 1 }, [
        'case',
        'rate',
        'repeats',
      ]),
    },
    {
      sid: 'why-not-exactly-95',
      after: 'upper-limit-coverage',
      depth: 'advanced',
      type: 'question',
      kind: 'choice',
      title: 'Why an upper limit does not hit its level',
      body: `At a true rate of 3.0 the limits held 95.6 percent, and at 4.0 they held
             98.7. Counts of events are whole numbers.`,
      prompt: 'What does the jump between the two coverages show?',
      options: [
        'A count can only take whole values, so the limit takes a few discrete values and the coverage cannot be tuned to exactly 95 percent; it is at least 95 by construction',
        'The instrument is broken at a rate of 4.0',
        'The 2000 repeats are too few to measure any coverage',
        'An upper limit has no coverage',
      ],
      answer: 0,
      hints: ['How many different limits can a count produce?'],
      because:
        'The limit is a step function of the count, so the coverage is a staircase in the rate, never below 95 and touching it only at the steps. A conservative claim is a legitimate one; a claim of exactly 95 percent would need a randomised procedure.',
      tool: CR({ case: 3, repeats: 2000, rate: 4 }, [
        'case',
        'k',
        'form',
        'repeats',
      ]),
    },
  ],
};

export const WHEN_THE_METHOD_MUST_REFUSE_DEEPER = {
  id: 'when-the-method-must-refuse',
  retired: {
    'the-95-percent-bound-by-hand': {
      to: 'the-99-percent-bound-by-hand',
      release: '3.1',
      was: {
        en: 'Work out the smallest mass inside a 95 percent two-sided range by hand, 0.85 − 1.96 × 0.06 = 0.732, the value the profile’s own rise of 3.84 had already given.',
        es: 'Calcular a mano la masa más pequeña dentro de un intervalo bilateral del 95 por ciento, 0,85 − 1,96 × 0,06 = 0,732, el valor que ya había dado la subida de 3,84 del perfil.',
      },
    },
  },
  steps: [
    {
      sid: 'the-99-percent-bound-by-hand',
      after: 'the-lower-limit',
      depth: 'quantitative',
      type: 'question',
      kind: 'numeric',
      title: 'A bound at 99 percent, by hand',
      body: `The profile drew the lines for a rise of 1 and of 3.84. A stricter
             claim asks for a <strong>99 percent</strong> two-sided range. For masses
             below the product the best fit has the tilt at its limit of 1, so the
             chi-square is ((m − 0.85) ÷ 0.06)². A two-sided 99 percent range is
             where that has risen by 6.63, which is 2.576 standard errors.`,
      prompt: 'The smallest mass inside a 99 percent range, in Jupiter masses',
      unit: 'M_J',
      answer: 0.695,
      tolerance: 0.005,
      hints: [
        'Subtract 2.576 times the error of the product from the product.',
      ],
      worked:
        '0.85 − 2.576 × 0.06 = 0.85 − 0.1546 = 0.695 Jupiter masses. Setting the trial mass to 0.695 in the instrument gives a chi-square of 6.6, the rise the range stands for. A stricter claim moves the bound further down, and there is still no upper bound, whatever the confidence level.',
      feedback: {
        close: 'Close. The bound is below the product, not above it.',
        off: 'm = 0.85 − 2.576 × 0.06.',
      },
      tool: PR({ case: 0, mass: 2 }),
    },
    {
      sid: 'degrees-of-freedom',
      after: 'fit-the-line',
      depth: 'quantitative',
      type: 'question',
      kind: 'numeric',
      title: 'The degrees of freedom of the line',
      body: `The reduced chi-square is the chi-square divided by the number of
             degrees of freedom: the number of points minus the number of
             parameters fitted. The line has two parameters, an intercept and a
             slope, and there are six points.`,
      prompt: 'The degrees of freedom',
      unit: '',
      answer: 4,
      tolerance: 0.1,
      hints: ['Six points, two parameters fitted.'],
      worked:
        'Six points minus two parameters is four. With four degrees of freedom the chi-square of a model that fits is about 4, and the 30.5 the line gives is nearly eight times that.',
      feedback: {
        close: 'Close. Count the points and subtract the fitted parameters.',
        off: 'Degrees of freedom = points − parameters.',
      },
      tool: PR({ case: 1, terms: 2 }, ['case', 'mass', 'terms']),
    },
    {
      sid: 'what-a-prior-would-add',
      after: 'what-to-report',
      depth: 'advanced',
      type: 'question',
      kind: 'choice',
      title: 'What a prior on the tilt would add',
      body: `A different analysis assumes orbits are tilted at random, with no
             direction preferred, and reports a median mass with an interval.`,
      prompt: 'What does that number carry that the profile does not?',
      options: [
        'An assumption about the tilt, which the data do not contain: the interval is partly the prior’s, and it should be reported with the prior named',
        'More information from the data about the tilt',
        'A smaller uncertainty, which is always better',
        'A way to measure the mass without the product',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'prior-is-data',
          option: 1,
          say: 'The data fix the product and no more. Whatever the tilt prior contributes is the prior’s, and a different prior gives a different interval from the same data.',
        },
      ],
      hints: [
        'The data fix only the product. Where does the rest of the interval come from?',
      ],
      because:
        'An assumption. A prior can be reasonable, and with random tilts it gives a definite interval, but the interval then answers "given this assumption". The profile keeps the two apart: what the data fix, and what is assumed.',
      tool: PR({ case: 0, mass: 2 }),
    },
    {
      sid: 'what-a-fitting-model-does-not-prove',
      after: 'a-model-that-fits',
      depth: 'advanced',
      type: 'question',
      kind: 'choice',
      title: 'What a model that fits does not prove',
      body: `The parabola has a reduced chi-square below 1 and a p-value near 0.8, from
             six points.`,
      prompt: 'What may be said of the parabola?',
      options: [
        'It describes these six points within their errors; it is not shown to be the true curve, and six points cannot rule out others with as many parameters',
        'It is the true curve, because the p-value is high',
        'It is certainly wrong, because a high p-value is suspicious',
        'Its coefficients are measured exactly',
      ],
      answer: 0,
      hints: [
        'What does a model with three parameters leave open, fitted to six points?',
      ],
      because:
        'It is not rejected. A model that fits is one the data cannot reject, which is weaker than one the data support over every alternative. Whether more terms, other shapes or a physical reason for the curve fit as well is the next question, and the reduced chi-square cannot answer it.',
      tool: PR({ case: 1, terms: 3 }, ['case', 'mass']),
    },
  ],
};

// =============================================================================
// The instructor side of the three investigations (Prompt 190)
// -----------------------------------------------------------------------------
// Merged by js/data/instructorContent.js, instructorFlow.js,
// instructorExpectations.js and instructorTimeBands.js into the registries the
// instructor documents read. They live in this file, and not in those four
// (which are idle-tier files with 11 bytes of room), because the idle tier of
// the offline install is a data-budget ceiling this change does not raise; this
// file is not installed ahead of use (D-R10-67). English only, as every guide is.
// =============================================================================
