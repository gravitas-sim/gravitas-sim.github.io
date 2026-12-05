// =============================================================================
// Why Rings?, deeper (Prompt 204 part 2)
// -----------------------------------------------------------------------------
// The deeper steps of "Why Rings?", in a file of their own so that the shared
// satellite file stays inside its line ceiling (see ../why-rings.js). The same
// instruments. Every expected value is recomputed (tests/tidesLessons.test.js).
// =============================================================================

const RO = (values = {}, hide = []) => ({ id: 'tides-roche', values, hide });
const RS = (values = {}, hide = []) => ({
  id: 'tides-resonance',
  values,
  hide,
});

export default {
  id: 'why-rings',
  steps: [
    {
      sid: 'saturn-ice-limit',
      after: 'phobos-where',
      depth: 'quantitative',
      type: 'question',
      kind: 'numeric',
      title: 'Ice about Saturn',
      body: `The limit comes from the two densities: d = 2.44 R (ρ<sub>planet</sub> /
             ρ<sub>satellite</sub>)<sup>1/3</sup> for a body that can deform. Saturn has a
             radius of 60,268 km and a mean density of 687 kg/m&sup3;, and ice is about 900
             kg/m&sup3;.`,
      prompt:
        'What is the fluid Roche limit of ice about Saturn, in thousand km?',
      unit: '',
      answer: 134.4,
      tolerance: 0.6,
      hints: [
        '(687 / 900) to the one third is 0.914; multiply by 2.44 and by 60,268 km.',
      ],
      worked:
        '2.44 × 60,268 × (687/900)^(1/3) = 2.44 × 60,268 × 0.9139 = 134,400 km: 134.4 thousand km. The B ring’s outer edge is at 117,580 km, inside it.',
      feedback: {
        close:
          'Close. The satellite’s density is in the denominator, inside the cube root.',
        'wrong-order-of-magnitude':
          'A power of ten out: the radii in the step are in kilometers and this answer is in thousand km.',
        off: '2.44 R (ρ planet / ρ satellite)^(1/3).',
      },
      tool: RO({ system: 3, own: 1 }),
    },
    {
      sid: 'what-the-formula-assumes',
      after: 'saturn-ice-limit',
      depth: 'quantitative',
      type: 'question',
      kind: 'choice',
      title: 'What the formula assumes',
      decides:
        'Which assumptions of the formula a loose rock pile breaks, and so where it comes apart',
      body: `The fluid limit, d = 2.44 R (&rho;<sub>planet</sub> / &rho;<sub>satellite</sub>)<sup>1/3</sup>,
             has two densities in it and nothing else: no strength and no size. A loose pile of
             rock, with gaps between the pieces, is held together only by its own gravity and by
             the friction between its pieces.`,
      prompt:
        'What does the formula assume about the satellite, and what does a loose rock pile change?',
      options: [
        'A solid rock of any strength; a rock pile changes only its density',
        'One uniform body that deforms freely and has no strength of its own; a rock pile has a little strength from friction, so it comes apart between the two limits',
        'One uniform body held together as a rigid piece; a rock pile has gaps, so it comes apart at the rigid limit',
        'A body whose size matters most; a rock pile is small, so it comes apart closer to the planet',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'solid-rock',
          option: 0,
          say: 'The fluid limit is the one for a body with no strength at all. A solid rock, with strength, is the other limit, the rigid one.',
        },
        {
          id: 'pile-is-rigid',
          option: 2,
          say: 'The rigid limit is for a solid body. Friction gives a loose pile some strength, but far less than a solid rock has, and the gaps are already counted in its bulk density.',
        },
        {
          id: 'size-matters',
          option: 3,
          say: 'Size is not in the formula: only the two densities are. A small pile and a large pile of the same bulk density come apart at the same distance.',
        },
      ],
      hints: [
        'Look at what is in the formula, and at what is missing from it.',
      ],
      because:
        'The formula takes the bulk density, with the gaps counted in, and treats the satellite as one uniform body that deforms freely. A loose pile is not that: friction between its pieces gives it some strength, which a fluid does not have, and far less than a solid rock. So it comes apart between the rigid and the fluid limit, and those two limits bracket the real answer for a real body.',
    },
    {
      sid: 'mimas-3-to-1',
      after: 'where-the-gap-falls',
      depth: 'quantitative',
      type: 'question',
      kind: 'numeric',
      title: 'Mimas’s other resonances',
      body: `The p:q resonance lies at a<sub>m</sub> (q/p)<sup>2/3</sup>, with a<sub>m</sub> =
             185,540 km for Mimas. The 3:1 resonance, where a particle goes round three times
             for every orbit of Mimas, lies much deeper in.`,
      prompt:
        'Where is the 3:1 resonance of Mimas, in thousand km from Saturn’s center?',
      unit: '',
      answer: 89.2,
      tolerance: 0.4,
      hints: ['(1/3) to the two thirds is 0.4807.'],
      worked:
        '185,540 × (1/3)^(2/3) = 185,540 × 0.4807 = 89,200 km: 89.2 thousand km.',
      feedback: {
        close: 'Close. The exponent is 2/3, and the ratio is q/p = 1/3.',
        'wrong-order-of-magnitude':
          'A power of ten out: it is a little under a hundred thousand km.',
        off: 'a (q/p)^(2/3) with q = 1 and p = 3.',
      },
      tool: RS({ moon: 0, p: 3, q: 1 }),
    },
    {
      sid: 'why-two-limits',
      after: 'the-ring-after-the-run',
      canvas: 'quiet',
      depth: 'advanced',
      type: 'question',
      kind: 'short',
      rubric:
        'Full credit for saying that a rigid body has strength against being pulled apart and a fluid one has none, so a fluid body breaks farther out; that the real limit for a real body lies between the two; and that the limit depends on the densities and not on the satellite’s size. Partial credit for one of the three.',
      title: 'Two limits for one pair',
      body: `For Phobos and Mars the rigid limit is 5,466 km and the fluid limit 10,585 km:
             almost a factor of two apart (2.44 against 1.26). Phobos orbits at 9,376 km.`,
      prompt:
        'In two or three sentences: why are there two limits, and where does a real moon’s lie?',
      tool: RO({ system: 0, own: 1 }),
    },
  ],
};
