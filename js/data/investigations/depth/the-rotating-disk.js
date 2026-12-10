// =============================================================================
// The Rotating Disk, deeper
// -----------------------------------------------------------------------------
// The same instrument. Quantitative: the mass inside two radii the student
// chooses, and whether it should still be growing. Advanced: the halo's share
// of the force at the Sun under two assumptions about the disk, what range to
// report, and why the disk is bounded. The values the checks accept are
// recomputed from the model (tools/authoring/galacticModels.mjs).
// =============================================================================

const RD = (values = {}) => ({ id: 'rotating-disk', values });

export default {
  id: 'the-rotating-disk',
  steps: [
    {
      sid: 'mass-at-two-radii',
      after: 'the-rotation-curve',
      depth: 'quantitative',
      type: 'measure',
      decides:
        'Which two radii to read the circular speed at, and how closely to read it from the plotted points.',
      title: 'The mass inside two radii',
      body: `Gravity must supply the circular motion, so the mass inside a radius
             is M = v² r ÷ G. In units of kiloparsecs, km/s and solar masses,
             G = 4.30 × 10<sup>−6</sup>. Choose two radii for yourself, the
             second well beyond the first and both where there are points, and
             read the measured circular speed at each from the plot. The page
             works out the mass inside each, in 10<sup>10</sup> solar masses. It
             assumes the mass is spherical, which a disk is not: treat it as an
             estimate.`,
      fields: [
        {
          id: 'r1',
          label: 'Inner radius you chose',
          unit: 'kpc',
        },
        {
          id: 'v1',
          label: 'Circular speed there, read from the points',
          unit: 'km/s',
        },
        {
          id: 'r2',
          label: 'Outer radius you chose',
          unit: 'kpc',
        },
        {
          id: 'v2',
          label: 'Circular speed there, read from the points',
          unit: 'km/s',
        },
        {
          id: 'm1',
          label:
            'Mass inside the inner radius, in 10¹⁰ solar masses, worked out by the page',
          unit: '',
          compute: v => (v.v1 * v.v1 * v.r1) / 4.3e-6 / 1e10,
          decimals: 1,
        },
        {
          id: 'm2',
          label:
            'Mass inside the outer radius, in 10¹⁰ solar masses, worked out by the page',
          unit: '',
          compute: v => (v.v2 * v.v2 * v.r2) / 4.3e-6 / 1e10,
          decimals: 1,
        },
      ],
      validate: v => {
        if (![v.r1, v.v1, v.r2, v.v2].every(Number.isFinite)) return null;
        if (v.r1 < 2.5 || v.r2 > 18.7 || v.r2 < 2.5 || v.r1 > 18.7)
          return {
            level: 'error',
            message:
              'The plotted points run from about 2.6 kpc to about 18.6 kpc: choose radii inside them, where there is something to read.',
          };
        if (v.r2 < 1.5 * v.r1)
          return {
            level: 'error',
            message:
              'Choose an outer radius at least half as far again as the inner one, so the two masses can differ.',
          };
        if (v.v1 < 180 || v.v1 > 340 || v.v2 < 180 || v.v2 > 340)
          return {
            level: 'error',
            message:
              'Read the speed off the vertical axis at your radius: the points sit between about 200 and 330 km/s.',
          };
        return {
          level: 'ok',
          message:
            'Both masses are estimates, as the page’s rows say: the speeds are read from points with their own scatter, and a disk is not spherical.',
        };
      },
      tool: RD({ view: 1, fit: 0 }),
    },
    {
      sid: 'should-it-still-grow',
      after: 'mass-at-two-radii',
      depth: 'quantitative',
      type: 'question',
      kind: 'choice',
      decides:
        'Whether the mass inside should still be growing where the speed stays flat, and what that says about where the mass is.',
      title: 'Should the mass still be growing?',
      body: `You have the mass inside two radii. The measured speed at your outer
             radius is about the same as at your inner one.`,
      prompt:
        'If the circular speed stays flat beyond your outer radius, what happens to the mass inside larger radii?',
      options: [
        'It keeps growing in proportion to the radius, so mass lies beyond your outer radius',
        'It stops growing: all the mass is inside your outer radius',
        'It falls, because the speed has stopped rising',
        'Nothing: the mass depends on the speed alone',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'mass-stops',
          option: 1,
          say: 'In M = v² r ÷ G, a flat v leaves M growing with r. Mass that stopped growing would make the speed fall with radius, as it does in the Solar System.',
        },
      ],
      hints: [
        'In M = v² r ÷ G, what happens to M when r doubles and v stays the same?',
      ],
      because:
        'It keeps growing in proportion to the radius. With v constant, M = v² r ÷ G rises with r, so a flat curve out to the last point asks for mass at every radius it reaches: the halo. The estimate treats the mass as spherical, which a disk is not, so read it as a sign, not a total.',
      tool: RD({ view: 1, fit: 0 }),
    },
    {
      sid: 'halo-share-two-disks',
      after: 'where-the-halo-matters',
      depth: 'advanced',
      type: 'measure',
      decides:
        'How light a disk to try, how closely to refit the halo around it, and whether the fit is good enough for its halo share to mean anything.',
      title: 'The halo’s share under two disks',
      body: `Speeds from different components add in quadrature, so a component’s
             share of the force is its speed squared over the total speed
             squared. Set <strong>Model parameters</strong> to <strong>best fit,
             with a halo</strong> and take the halo’s share of v² at 8.3 kpc. That
             fit sets the disk at its bound. Now set <strong>Model
             parameters</strong> to <strong>from my sliders</strong>, choose a
             lighter disk with <strong>Disk mass</strong>, and move
             <strong>Halo speed, far out</strong>, <strong>Halo core
             radius</strong> and <strong>Disk scale length</strong> until the
             reduced χ² is as low as you can make it. Take the reduced χ² and the
             halo’s share.`,
      fields: [
        {
          id: 'shareFit',
          label: 'Halo’s share of v² at 8.3 kpc, best fit with a halo',
          unit: '%',
          want: '43.5',
          source: { tool: 'share' },
        },
        {
          id: 'chiLight',
          label: 'Reduced χ² of your lighter-disk model',
          unit: '',
          source: { tool: 'reduced' },
        },
        {
          id: 'shareLight',
          label: 'Halo’s share of v² at 8.3 kpc, your lighter-disk model',
          unit: '%',
          source: { tool: 'share' },
        },
      ],
      validate: (v, ctx, rd) => {
        if (![v.shareFit, v.chiLight, v.shareLight].every(Number.isFinite))
          return null;
        if (rd?.shareFit?.s && rd.shareFit.s.fit !== 1)
          return {
            level: 'error',
            message:
              'The first share was not taken from the best fit with a halo. Choose “best fit, with a halo” and take it again.',
          };
        if (rd?.shareLight?.s && rd.shareLight.s.fit !== 0)
          return {
            level: 'error',
            message:
              'The second share should come from your own sliders: set Model parameters to “from my sliders” and take it again.',
          };
        if (Math.abs(v.shareFit - 43.5) > 3)
          return {
            level: 'error',
            message:
              'Check the first share: it comes from “best fit, with a halo”, in the row “Halo’s share of v² at 8.3 kpc”.',
          };
        if (v.chiLight > 15)
          return {
            level: 'error',
            message:
              'That model fits the points too poorly for its halo share to mean anything. Keep adjusting the halo sliders until the reduced χ² comes down.',
          };
        if (v.shareLight <= v.shareFit + 1)
          return {
            level: 'error',
            message:
              'Check the disk mass you set: it should be lighter than the disk of the best fit, which the row “Disk mass” gives.',
          };
        return {
          level: 'ok',
          message:
            'The share is not one number: it depends on what you assume about the disk, and the fit cannot tell the assumptions apart.',
        };
      },
      tool: {
        ...RD({ view: 1, fit: 1 }),
        start: { view: 1, fit: 0 },
      },
    },
    {
      sid: 'halo-share-range',
      after: 'halo-share-two-disks',
      depth: 'advanced',
      type: 'question',
      kind: 'short',
      decides:
        'How wide a range of halo shares to report, and whether the range comes from the disk assumption or from the data.',
      rubric:
        'Full credit for a range that spans the student’s two shares (or is wider) and not a single value, saying the range comes from the unmeasured assumption about the disk’s mass and not from the points’ error bars, and naming what would narrow it, such as an independent estimate of the Galaxy’s stellar mass. Credit saying that a still lighter disk would widen the range, and that both models fit about equally well so the fit cannot choose. Do not credit one value presented without the disk assumption.',
      title: 'What range to report',
      body: `You now have the halo’s share of the force at the Sun under two
             assumptions about the disk.`,
      prompt:
        'What range of the halo’s share would you report for the Sun, what is it a range of, and what would narrow it?',
      tool: RD({ view: 1, fit: 1 }),
    },
    {
      sid: 'why-bound-the-disk',
      after: 'halo-share-range',
      depth: 'advanced',
      type: 'question',
      kind: 'choice',
      decides:
        'Whether bounding the disk keeps the comparison honest or tunes the result toward a halo.',
      title: 'Why the disk is bounded',
      body: `The fits bound the disk at 8 × 10<sup>10</sup> solar masses. Without
             a bound, a disk can be made massive enough to fit the curve with no
             halo, and the fit would say nothing about a halo.`,
      prompt:
        'Why is bounding the disk honest rather than a thumb on the scale?',
      options: [
        'The bound comes from independent estimates of the Galaxy’s stellar mass, so the fit asks whether the stars we count can do it',
        'It makes the halo fit look better',
        'A disk cannot have mass above 8 × 10¹⁰ in any galaxy',
        'The data forbid a heavier disk',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'bound-is-tuning',
          option: 1,
          say: 'The bound applies to the stars-only fit too, and it is what makes that fit fail. It is set before the fit, from the stars we can count.',
        },
      ],
      hints: ['What question is the comparison meant to answer?'],
      because:
        'The question is whether the stars and gas we can count are enough. An unbounded disk would answer a different question (could some disk do it?) and the answer would be uninformative. The bound states the question; a different bound is a different, stated assumption.',
      tool: RD({ view: 1, fit: 2 }),
    },
  ],
};
