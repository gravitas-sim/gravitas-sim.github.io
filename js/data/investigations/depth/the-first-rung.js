// =============================================================================
// The First Rung, deeper
// -----------------------------------------------------------------------------
// The same instrument. Quantitative: the Cloud's distance from its modulus by
// hand, and the budget added in quadrature. Advanced: the error this rung passes
// on to the Hubble constant, and what averaging ten hosts does to a budget whose
// terms are not all the same kind. Every expected value is recomputed in
// tests/variableInvestigations.test.js.
// =============================================================================

const LEAVITT = (values = {}) => ({ id: 'leavitt-law', values });

export default {
  id: 'the-first-rung',
  retired: {
    'from-modulus-to-distance': {
      to: 'the-clouds-distance',
      release: '3.1',
      was: {
        en: 'Use NGC 4258’s distance modulus of 29.403 to work out its distance in megaparsecs and check the instrument’s figure.',
        es: 'Usar el módulo de distancia de NGC 4258, 29,403, para calcular su distancia en megaparsecs y comprobar la cifra del instrumento.',
      },
    },
    'the-error-in-percent': {
      to: 'from-the-rung-to-the-hubble-constant',
      release: '3.1',
      was: {
        en: 'Take NGC 4258’s total error of 0.051 magnitudes and give the distance’s error in percent.',
        es: 'Tomar el error total de NGC 4258, 0,051 magnitudes, y dar el error de la distancia en porcentaje.',
      },
    },
    'ten-hosts': {
      to: 'the-ten-host-mean',
      release: '3.1',
      was: {
        en: 'For ten galaxies like NGC 4258 calibrated on the same Cloud, divide the host term by √10, keep the calibration and the Cloud’s distance as they are, and add the three in quadrature to find the error of the mean modulus.',
        es: 'Para diez galaxias como NGC 4258 calibradas con la misma Nube, dividir el término del anfitrión por √10, dejar la calibración y la distancia de la Nube como están y sumar los tres en cuadratura para hallar el error del módulo medio.',
      },
    },
  },
  steps: [
    {
      sid: 'the-clouds-distance',
      decides:
        'which form of the modulus relation to use, and the unit its answer comes out in',
      after: 'a-maser-galaxy',
      depth: 'quantitative',
      type: 'question',
      kind: 'numeric',
      title: 'The distance of the Cloud',
      body: `The distance modulus is μ = 5 log₁₀(d ÷ 10 pc), so
             d = 10<sup>(μ+5)/5</sup> parsecs, which is 10<sup>(μ−25)/5</sup>
             megaparsecs. The Large Magellanic Cloud’s own modulus, the anchor
             of the slide, is a published value, 18.477 (Pietrzyński and
             others, 2019). Work out its distance, in kiloparsecs.`,
      prompt: 'The distance of the Large Magellanic Cloud, in kiloparsecs',
      unit: '',
      answer: 49.6,
      tolerance: 0.4,
      hints: [
        '(18.477 − 25) ÷ 5 = −1.3046. Then 10 to that power, in megaparsecs, and a thousand kiloparsecs to the megaparsec.',
      ],
      worked:
        '(18.477 − 25) ÷ 5 = −1.3046, and 10^−1.3046 = 0.0496 megaparsecs, or 49.6 kiloparsecs: about 160,000 light-years. Each magnitude of modulus is a factor of 10^0.2 = 1.58 in distance, so the 10.9-magnitude slide to NGC 4258 is a factor of 153.',
      feedback: {
        close:
          'Close. Subtract 25 before dividing by 5, then convert to kiloparsecs.',
        'wrong-order-of-magnitude':
          'A power of ten out: with μ in magnitudes, 10 to the (μ − 25) ÷ 5 gives megaparsecs, and a megaparsec is a thousand kiloparsecs.',
        off: '1000 × 10^((18.477 − 25) ÷ 5).',
      },
      tool: LEAVITT({ host: 0 }),
    },
    {
      sid: 'the-budget-in-quadrature',
      decides:
        'whether the four terms add plainly or in quadrature, and so which of them matter',
      after: 'the-budget',
      depth: 'quantitative',
      type: 'question',
      kind: 'numeric',
      title: 'The budget in quadrature',
      body: `Independent errors add as the square root of the sum of their
             squares. Take the four terms for NGC 4258: 0.043, 0.0048, 0.00015 and
             0.026 magnitudes. Add them in quadrature.`,
      prompt: 'The total error, in magnitudes',
      unit: 'mag',
      answer: 0.0505,
      tolerance: 0.0015,
      hints: [
        '0.043² = 0.00185; 0.026² = 0.00068; the other two are 0.00002 and nothing.',
      ],
      worked:
        '0.00185 + 0.00002 + 0.00000 + 0.00068 = 0.00255, whose square root is 0.0505, the instrument’s 0.051. Adding the four plainly would give 0.074, far too much: errors that are independent partly cancel.',
      feedback: {
        close: 'Close. Square each term, add, then take the square root.',
        'wrong-order-of-magnitude':
          'A power of ten out: the total is a little more than the largest term, 0.043.',
        off: 'sqrt(0.043² + 0.0048² + 0.00015² + 0.026²).',
      },
      tool: LEAVITT({ host: 1 }),
    },
    {
      sid: 'from-the-rung-to-the-hubble-constant',
      decides:
        'how a fractional error in distance carries into the Hubble constant, and which error is left over',
      after: 'what-limits-it',
      depth: 'advanced',
      type: 'question',
      kind: 'numeric',
      title: 'From the rung to the Hubble constant',
      body: `A distance error is a fraction of the distance: Δd ÷ d =
             (ln 10 ÷ 5) Δμ = 0.4605 Δμ. A Hubble constant is a speed over a
             distance, so a distance scale that is wrong by a fraction is wrong
             by the same fraction in the constant. Suppose supernovae
             calibrated on NGC 4258 give H<sub>0</sub> = 70 km/s/Mpc, and the
             only error is this rung’s, 0.051 magnitudes in the modulus.
             <em>Standard Candles</em> shows the same arithmetic on the
             supernovae.`,
      prompt: 'The error this rung passes on to H₀, in km/s/Mpc',
      unit: 'km/s/Mpc',
      answer: 1.64,
      tolerance: 0.05,
      hints: ['70 × 0.4605 × 0.051.'],
      worked:
        '0.4605 × 0.051 = 0.0235, 2.35 percent of the distance, and 70 × 0.0235 = 1.64 km/s/Mpc: a Hubble constant of 70 ± 1.6 from this one rung, before any supernova error. Averaging many galaxies would not reduce it far, because the Cloud’s distance in it is shared by every galaxy.',
      feedback: {
        close:
          'Close. Multiply 70 by the fractional error in distance, 0.4605 times 0.051.',
        'wrong-order-of-magnitude':
          'A power of ten out: two percent of a number near seventy is a little over one.',
        off: '70 × (0.4605 × 0.051).',
      },
      tool: LEAVITT({ host: 1 }),
    },
    {
      sid: 'predict-ten-hosts',
      decides:
        'whether averaging over galaxies shrinks every term of the budget or only some',
      after: 'another-galaxy',
      depth: 'advanced',
      type: 'predict',
      reveal: 'the-ten-host-mean',
      title: 'Ten galaxies',
      body: `Suppose ten galaxies like NGC 4258 were each calibrated on the same
             Magellanic Cloud, each with the four error terms of the budget, and
             you took the mean of their ten distance moduli. Do not change the
             instrument yet.`,
      prompt: 'Compared with one galaxy, the error of the mean will&hellip;',
      options: [
        'be one over the square root of ten of it: every term shrinks that way',
        'fall, but by less than that, because some terms are the same for every galaxy',
        'fall to a tenth of it',
        'not fall at all: more galaxies cannot help',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'every-term-shrinks',
          option: 0,
          say: 'Dividing every term by √10 treats each galaxy’s error as independent of the others. Two of the four terms are not: each came from a number all ten galaxies share, and a shared error is the same in the mean as in each galaxy.',
        },
        {
          id: 'tenth',
          option: 2,
          say: 'Averaging ten independent errors divides them by the square root of ten, about 3.2, not by ten, and only the independent terms.',
        },
      ],
      hints: [
        'For each term of the budget, ask whether it is different for each galaxy, or the same for all of them.',
      ],
      because:
        'It falls, but by less than one over √10: only the terms that differ from galaxy to galaxy average down. The next step puts a number on it.',
      tool: LEAVITT({ host: 1 }),
    },
    {
      sid: 'the-ten-host-mean',
      decides:
        'which terms of the budget are shared by all ten galaxies and so do not average down, before adding what is left in quadrature',
      after: 'predict-ten-hosts',
      depth: 'advanced',
      type: 'question',
      kind: 'numeric',
      title: 'The error of ten galaxies’ mean',
      body: `Take ten galaxies like NGC 4258, each calibrated on the same Cloud,
             with the four terms NGC 4258 has: 0.043, 0.0048, 0.00015 and
             0.026 magnitudes. Work out the error of the mean of their ten
             distance moduli.`,
      prompt: 'The error of the ten-galaxy mean modulus, in magnitudes',
      unit: '',
      answer: 0.0297,
      tolerance: 0.002,
      misconceptions: [
        {
          id: 'all-terms',
          equals: 0.016,
          say: 'That is the whole single-galaxy error divided by √10, as if every term were independent from galaxy to galaxy. The calibration and the Cloud’s distance are the same for all ten, so they do not average down.',
        },
      ],
      hints: [
        'Ten independent galaxies divide a term by √10 only if the term differs from galaxy to galaxy. Then add the terms in quadrature.',
      ],
      worked:
        'The galaxy’s own scatter is independent from galaxy to galaxy: 0.043 ÷ √10 = 0.0136. The calibration (0.0048) and the Cloud’s distance (0.026) are shared, and the slope term is negligible: sqrt(0.0136² + 0.0048² + 0.026²) = sqrt(0.000185 + 0.000023 + 0.000676) = 0.0297 magnitudes. Ten galaxies cut the error from 0.051 to 0.030, not to 0.016: the shared terms do not average away. This is why the anchor’s distance is the limiting error of the whole ladder, and why that distance is the most studied number in it.',
      feedback: {
        close:
          'Close. Divide only the terms that differ from galaxy to galaxy by √10, then add in quadrature.',
        'wrong-order-of-magnitude':
          'A power of ten out: the answer lies between the Cloud’s 0.026 and the single-galaxy 0.051.',
        off: 'sqrt((0.043 ÷ √10)² + 0.0048² + 0.026²).',
      },
      tool: LEAVITT({ host: 1 }),
    },
  ],
};
