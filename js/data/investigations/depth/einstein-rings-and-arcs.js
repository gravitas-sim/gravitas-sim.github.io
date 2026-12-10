// =============================================================================
// Einstein Rings and Arcs, deeper
// -----------------------------------------------------------------------------
// The same instrument. Quantitative: the mass inside the student's own ring, and
// what the instrument's Euclidean assumption costs. Advanced: the speed spread of
// the galaxy that makes a ring. Every expected value is recomputed in
// tests/lensingInvestigations.test.js.
// =============================================================================

const LP = (values = {}, more = {}) => ({ id: 'lens-plane', values, ...more });
const GALAXY = { kind: 0, logM: 11, logD: 6, y: 0, size: 0.1 };

/** The mass a source k times as far as the lens needs, against one twice as far: M goes as D_s ÷ D_ls = k ÷ (k - 1). */
const massRatio = k => k / (k - 1) / 2;

export default {
  id: 'einstein-rings-and-arcs',
  steps: [
    {
      sid: 'weigh-your-own-ring',
      decides:
        'How the mass from a ring depends on the source distance, so that a change in the assumed distance can be turned into a change in the mass.',
      after: 'weigh-the-lens',
      depth: 'quantitative',
      type: 'measure',
      title: 'What the Euclidean assumption costs',
      body: `The mass inside a ring is M = θ<sub>E</sub>² c² D<sub>l</sub>D<sub>s</sub>
             ÷ (4G D<sub>ls</sub>), so it depends on the distances only through
             D<sub>l</sub>D<sub>s</sub> ÷ D<sub>ls</sub>. The instrument puts
             the source at exactly twice the lens distance, with Euclidean
             distances. Above is the mass you found from your own ring. Suppose the
             lens distance and the ring are the same but the source is really
             <strong>2.4</strong> times as far as the lens (D<sub>s</sub> = 2.4
             D<sub>l</sub>, so D<sub>ls</sub> = 1.4 D<sub>l</sub>). Work out the mass the same ring
             would then mean.`,
      fields: [
        {
          id: 'mine',
          label:
            'The mass you found, with the source at twice the lens distance',
          unit: '10^11 solar masses',
          decimals: 2,
          compute: (v, e) => (e ? e('weigh-the-lens', 'mass') : NaN),
        },
        {
          id: 'other',
          label: 'The mass for a source at 2.4 times the lens distance',
          unit: '10^11 solar masses',
          hint: 'the same ring, the same lens distance',
        },
      ],
      tool: LP(GALAXY, { presets: false, rows: ['mass', 'thetaArcsec'] }),
      validate: v => {
        if (!Number.isFinite(v.mine)) {
          return {
            level: 'warn',
            message:
              'This step starts from the mass you found in “Weigh a galaxy with its ring”. Answer that step first.',
          };
        }
        if (!Number.isFinite(v.other)) return null;
        const want = v.mine * massRatio(2.4);
        if (Math.abs(v.other - want) <= 0.03 * v.mine) {
          return {
            level: 'ok',
            message:
              'About 14 percent less. A source 20 percent farther than the instrument assumes moves the mass by 14 percent: the mass from a ring is only as good as the distances behind it, and the instrument’s Euclidean figures at a gigaparsec are rough.',
          };
        }
        if (Math.abs(v.other - v.mine * 1.2) <= 0.03 * v.mine) {
          return {
            level: 'error',
            message:
              'That scales the mass with D_s alone. The mass depends on D_s ÷ D_ls, and D_ls changes too.',
          };
        }
        return {
          level: 'error',
          message:
            'Compare D_s ÷ D_ls for the two cases: 2 ÷ 1 for the instrument’s source and 2.4 ÷ 1.4 for this one. The mass goes in proportion to it.',
        };
      },
    },
    {
      sid: 'the-speed-spread',
      decides:
        'Which quantities to use and in which units, to turn a ring into the speed spread of the galaxy that makes it.',
      after: 'an-isothermal-galaxy',
      depth: 'advanced',
      type: 'question',
      kind: 'numeric',
      title: 'The speed spread of a lens',
      body: `An isothermal galaxy has an Einstein radius
             θ<sub>E</sub> = 4π (σ ÷ c)² D<sub>ls</sub> ÷ D<sub>s</sub>, where σ is
             the one-dimensional speed spread of its stars. Take
             θ<sub>E</sub> = 1.0 arcsecond and D<sub>ls</sub> ÷ D<sub>s</sub> = 0.5, as in the
             instrument. The speed of light is 299,792 km/s.`,
      prompt: 'The speed spread that makes a one-arcsecond ring',
      unit: 'km/s',
      answer: 263,
      tolerance: 3,
      hints: [
        'σ = c √(θ_E D_s ÷ (4π D_ls)), with θ_E in radians and D_s ÷ D_ls = 2.',
      ],
      worked:
        'σ = 299,792 × √(4.848 × 10⁻⁶ × 2 ÷ (4π)) = 299,792 × 8.78 × 10⁻⁴ = 263 km/s: a typical speed spread for a massive elliptical galaxy, which is why such galaxies are the common lenses. The instrument lists the speed spread for its own ring.',
      feedback: {
        close: 'Close. The ratio D_s ÷ D_ls is 2, and θ_E is in radians.',
        'wrong-order-of-magnitude':
          'A power of ten out: the speed spread of a galaxy is a few hundred kilometers per second.',
        off: 'σ = c √(θ_E ÷ (4π × 0.5)), with θ_E = 4.848 × 10⁻⁶.',
      },
      tool: LP({ ...GALAXY, kind: 1, logM: 11.4 }),
    },
  ],
};
