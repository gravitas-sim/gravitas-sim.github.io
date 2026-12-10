// =============================================================================
// A Lens Passing By, deeper
// -----------------------------------------------------------------------------
// The same instrument. Quantitative: two masses with everything else held, and
// the scaling of the crossing time they give. Advanced: the fit of a synthetic
// event by the inference core's fitter, with the blend held and free, and the
// student's choice of which to believe. The synthetic event is a model curve with
// seeded noise (truth t0 = 0, u0 = 0.15, tE = 25 days, source share 0.6, noise
// 2 percent), which the last advanced step reveals; no authentic light curve
// ships, because its terms of use could not be confirmed (D-LENS-01). Every
// expected value is recomputed in tests/lensingInvestigations.test.js.
// =============================================================================

const LM = (values = {}, more = {}) => ({
  id: 'lens-passing',
  values,
  ...more,
});
const TYPICAL = {
  logM: Math.log10(0.3),
  dl: 6,
  v: 200,
  u0: 0.1,
  fs: 1,
  rho: 0,
  data: 0,
};
/** The same event with a mass the slider can reach, for the steps that fold the presets away. */
const GRID = { ...TYPICAL, logM: -0.5 };
const EVENT_GRID = { ...GRID, v: 130, u0: 0.15, fs: 0.6, data: 1 };

export default {
  id: 'a-lens-passing-by',
  steps: [
    {
      sid: 'two-masses-one-crossing-time',
      decides:
        'Which two masses to run, and what to hold fixed so that the mass is the only thing that moves the crossing time.',
      after: 'a-faster-lens',
      depth: 'quantitative',
      type: 'measure',
      title: 'Two masses, one crossing time',
      body: `Hold the distance, the speed and the closest approach, and change only
             the mass. Run two masses that differ by at least a factor of two, take
             the crossing time of each, and use your two readings to say how the
             crossing time depends on the mass: write the power <em>n</em> in
             t<sub>E</sub> ∝ M<sup><em>n</em></sup>.`,
      fields: [
        {
          id: 'ta',
          label: 'Crossing time, first mass',
          unit: 'd',
          source: { tool: 'tE' },
        },
        {
          id: 'tb',
          label: 'Crossing time, second mass',
          unit: 'd',
          source: { tool: 'tE' },
        },
        {
          id: 'n',
          label: 'The power n in tE ∝ M^n',
          unit: '',
          want: '0.5',
          hint: 'from your two readings',
          misconceptions: [
            {
              id: 'proportional',
              equals: 1,
              say: 'A power of 1 would double the crossing time when you double the mass. Check your two readings: by what factor did the time change when the mass changed by a given factor?',
            },
            {
              id: 'inverse',
              equals: -0.5,
              say: 'A negative power would make a heavier lens cross faster. Compare your two readings: which lens took longer?',
            },
          ],
        },
      ],
      tool: LM(GRID, {
        presets: false,
        rows: ['thetaE', 'radius', 'tE', 'peak'],
      }),
      validate: (v, _ctx, how) => {
        if (![v.ta, v.tb, v.n].every(Number.isFinite)) return null;
        const a = how?.ta?.s;
        const b = how?.tb?.s;
        if (a && b) {
          if (a.dl !== b.dl || a.v !== b.v || a.u0 !== b.u0) {
            return {
              level: 'error',
              message:
                'The two readings differ in more than the mass. Hold the distance, the speed and the closest approach, and change only the mass, so that the mass is the only thing that moves the crossing time.',
            };
          }
          if (Math.abs(a.logM - b.logM) < 0.3) {
            return {
              level: 'error',
              message:
                'The two masses differ by less than a factor of two, so the readings barely differ. Take one at a clearly different mass.',
            };
          }
        }
        if (Math.abs(v.n - 0.5) <= 0.05) {
          return {
            level: 'ok',
            message:
              'A power of one half: four times the mass doubles the crossing time. The Einstein radius grows as the square root of the mass, and the lens moves across it at the same speed.',
          };
        }
        return {
          level: 'error',
          message:
            'Work out n from your readings: n = log(tb ÷ ta) ÷ log(mass b ÷ mass a). Take both logarithms in the same base.',
        };
      },
    },
    {
      sid: 'the-peak-by-hand',
      decides:
        'Whether to trust the formula’s number, by working it out before comparing it with the instrument’s peak for the same pass.',
      after: 'two-masses-one-crossing-time',
      depth: 'quantitative',
      type: 'question',
      kind: 'numeric',
      title: 'The peak by hand',
      body: `The point-lens magnification is A(u) = (u² + 2) ÷ (u √(u² + 4)).
             Take u = 0.5, a pass at half the Einstein radius.`,
      prompt: 'The magnification at u = 0.5',
      unit: '',
      answer: 2.18,
      tolerance: 0.03,
      hints: ['u² + 2 = 2.25 and u² + 4 = 4.25.'],
      worked:
        'A = 2.25 ÷ (0.5 × √4.25) = 2.25 ÷ (0.5 × 2.062) = 2.18. At one Einstein radius it would be 1.34 and at a tenth it is 10; the same number is the sum of the two images of a point lens at offset 0.5 in the lens plane.',
      feedback: {
        close: 'Close. √4.25 is 2.062.',
        off: 'A = (0.25 + 2) ÷ (0.5 × √(0.25 + 4)).',
      },
      tool: LM({ ...TYPICAL, u0: 0.5 }),
    },
    {
      sid: 'read-both-fits',
      decides:
        'Which readings to take from the two fits, so that the comparison between them rests on the same synthetic event.',
      after: 'when-the-star-has-a-size',
      depth: 'advanced',
      type: 'measure',
      title: 'Two fits to the synthetic event',
      body: `The gray points are the synthetic event again: a model curve with 2 percent noise,
             made for this investigation, so a truth exists though you are not told it. The
             instrument fits it twice with the inference core's fitter. In one fit the
             blend is held at none, which assumes all the light is the source's;
             in the other it is free. Take the crossing time and the chi-square per
             point of each.`,
      fields: [
        {
          id: 'free_tE',
          label: 'Blending free: crossing time',
          unit: 'd',
          source: { tool: 'FreeTE' },
        },
        {
          id: 'free_chi',
          label: 'Blending free: chi-square per point',
          unit: '',
          source: { tool: 'FreeChi' },
        },
        {
          id: 'held_tE',
          label: 'No blending: crossing time',
          unit: 'd',
          source: { tool: 'HeldTE' },
        },
        {
          id: 'held_chi',
          label: 'No blending: chi-square per point',
          unit: '',
          source: { tool: 'HeldChi' },
        },
      ],
      tool: LM(EVENT_GRID, {
        presets: false,
        rows: [
          'chi',
          'HeldTE',
          'HeldU0',
          'HeldChi',
          'FreeTE',
          'FreeU0',
          'FreeChi',
          'FreeFs',
        ],
      }),
      validate: v => {
        if (
          ![v.free_tE, v.free_chi, v.held_tE, v.held_chi].every(Number.isFinite)
        )
          return null;
        if (
          Math.abs(v.free_tE - 25.17) <= 0.2 &&
          Math.abs(v.free_chi - 1.01) <= 0.05 &&
          Math.abs(v.held_tE - 17.41) <= 0.2 &&
          Math.abs(v.held_chi - 2.13) <= 0.05
        ) {
          return {
            level: 'ok',
            message:
              'Recorded. Keep the error bars in view: the next step asks which of the two fits to believe.',
          };
        }
        return {
          level: 'error',
          message:
            'Take each number from its own row: “Best fit with blending free” for the first two and “Best fit with no blending” for the other two, with the synthetic event switched on.',
        };
      },
    },
    {
      sid: 'which-fit-to-believe',
      decides:
        'Which of two fits to believe, by weighing a smaller error bar against how well each fit describes the data.',
      after: 'read-both-fits',
      depth: 'advanced',
      type: 'question',
      kind: 'choice',
      title: 'Which fit do you believe?',
      body: `Both fits are in front of you, with the crossing time, its error
             bar and the chi-square per point of each. Decide which crossing time
             you would report, and why.`,
      prompt: 'Which fit do you believe?',
      options: [
        'The free-blend fit: its chi-square per point is about 1, so it describes the data to within the noise, and its larger error bar allows for the unknown blend',
        'The no-blend fit: its error bar is far smaller, so it is the more precise and the more reliable',
        'Either: both are fits to the same points, so they are equally good',
        'Neither: one light curve cannot give a crossing time',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'smaller-bar',
          option: 1,
          say: 'A small error bar says how tightly the noise pins the answer if the assumption is right. Compare the two chi-squares you took: a fit that does not describe the data to within the noise has an error bar that covers only the noise, not the assumption behind it.',
        },
        {
          id: 'equal',
          option: 2,
          say: 'The two fits describe the same points unequally: compare the chi-squares you took, and what each fit assumes about the other light in the pixel.',
        },
        {
          id: 'none',
          option: 3,
          say: 'The crossing time is the one thing a light curve does fix. What one curve leaves open is the mass, the distance and the speed separately.',
        },
      ],
      hints: [
        'Compare the two chi-squares with the value of 1 that means a fit matches the data to within the noise.',
      ],
      because:
        'The no-blend fit assumes all the light is the source’s. It finds a shorter event with a much smaller error bar, but its chi-square per point is about 2, so it does not describe the data to within the noise: its small error bar covers only the noise and not the wrong assumption. The free fit describes the data to within the noise and its larger error bar is the honest one.',
      tool: LM(EVENT_GRID, {
        presets: false,
        rows: ['HeldTE', 'HeldChi', 'FreeTE', 'FreeChi'],
      }),
    },
    {
      sid: 'the-truth-of-the-event',
      after: 'which-fit-to-believe',
      depth: 'advanced',
      type: 'read',
      title: 'What the event was made from',
      body: `The synthetic event was made with a crossing time of <strong>25 days</strong>, a
             closest approach of 0.15 Einstein radii and a source share of 0.6.
             The free fit gave 25.2 ± 0.7 days, which recovers the crossing time within its
             error bar. The no-blend fit gave 17.4 ± 0.06 days: about eight days short,
             a confident wrong answer whose small error bar covers only the noise. A real
             event has no such answer to check against, which is why the chi-square
             and the assumption matter. This was a model curve with
             synthetic noise, so what it shows is how the fit behaves when the truth
             is known, not a result about any real star.`,
      tool: LM(EVENT_GRID, { presets: false, rows: ['HeldTE', 'FreeTE'] }),
    },
    {
      sid: 'what-would-settle-the-blend',
      decides:
        'Which extra observation would settle the blend, by judging which one measures the source’s own light.',
      after: 'the-truth-of-the-event',
      depth: 'advanced',
      type: 'question',
      kind: 'choice',
      title: 'What would settle the blend?',
      body: `A real event has no truth to compare with. Think about what extra
             observation would tell you how much of the pixel’s light is the
             source’s.`,
      prompt: 'Which extra observation would settle the blend, and why?',
      options: [
        'An image sharp enough to separate the source from its neighbors, because it measures the source’s share of the light directly',
        'The same light curve from another telescope with the same blended pixel, because more data always settle an assumption',
        'A fit with a smaller error bar, because a small error bar means the assumption is right',
        'Waiting for the next event, because blending changes from one event to the next',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'same-pixel',
          option: 1,
          say: 'A second telescope with the same crowded pixel sees the same blended light, so it repeats the same ambiguity. What is needed is a measurement that separates the source from its neighbors.',
        },
        {
          id: 'error-bar',
          option: 2,
          say: 'An error bar measures the noise, not the assumption. You saw a fit with a very small error bar and a wrong answer.',
        },
      ],
      hints: [
        'The blend is a statement about which light belongs to the source. Which observation looks at the light of the source on its own?',
      ],
      because:
        'The blend is how much of the baseline light is the source’s. A curve alone cannot separate it from the closest approach, but an image with enough resolution to pick the source out from its neighbors measures the source’s light directly, which fixes the blend and leaves the fit to find the crossing time.',
      tool: LM(EVENT_GRID, {
        presets: false,
        rows: ['HeldTE', 'FreeTE', 'FreeFs'],
      }),
    },
  ],
};
