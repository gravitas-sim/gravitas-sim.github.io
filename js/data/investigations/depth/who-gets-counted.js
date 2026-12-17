// =============================================================================
// Who Gets Counted, deeper (Prompt 93)
// -----------------------------------------------------------------------------
// The same instrument. Quantitative: the distance a star can be seen to, by
// hand, and how the volume grows with the limit. Advanced: the same drift of
// brightness with distance in a real Gaia catalog. Every expected value is
// recomputed (tools/authoring/surveyModels.mjs, tests/surveyInvestigations.test.js).
// =============================================================================

const SC = (values = {}) => ({ id: 'survey-counts', values });
const OC = (values = {}) => ({ id: 'occurrence-grid', values });

const gone = (to, en, es) => ({ to, release: '3.1', was: { en, es } });

export default {
  id: 'who-gets-counted',
  retired: {
    'how-far-can-it-see': gone(
      'reach-of-your-limit',
      'Set the limit to 14 and read how far a star like the Sun (711 pc) and a red dwarf (63 pc) can be and still be counted.',
      'Poner el límite en 14 y leer hasta qué distancia puede estar una estrella como el Sol (711 pc) y una enana roja (63 pc) y seguir contándose.'
    ),
    'the-average-star': gone(
      'read-the-two-means',
      'At a limit of 14, read the mean absolute magnitude of every star in the cone and of the stars the survey counted.',
      'Con un límite de 14, leer la magnitud absoluta media de todas las estrellas del cono y de las estrellas que el sondeo contó.'
    ),
    'limit-distance-by-hand': gone(
      'reach-of-your-limit',
      'Work out by hand the distance at which a Sun-like star (M = 4.74) reaches a limit of 14 (711 pc).',
      'Calcular a mano la distancia a la que una estrella como el Sol (M = 4,74) alcanza un límite de 14 (711 pc).'
    ),
    'volume-per-magnitude': gone(
      'volume-from-two-limits',
      'Cube the factor 1.585 that one magnitude of depth gives the distance, to find the factor for the volume.',
      'Elevar al cubo el factor 1,585 que una magnitud de profundidad da a la distancia, para hallar el factor del volumen.'
    ),
  },
  steps: [
    {
      sid: 'volume-from-two-limits',
      after: 'reach-of-your-limit',
      depth: 'quantitative',
      type: 'question',
      kind: 'numeric',
      title: 'What one magnitude buys',
      body: `Raise the limit by one magnitude from the one you used (keep it at 14
             or deeper) and read the distance for a star like the Sun again.
             Stars are spread evenly, so the number inside a distance grows as
             the <em>cube</em> of the distance.`,
      prompt:
        'By what factor does the volume, and so the number of such stars, grow for the one magnitude?',
      unit: '',
      answer: 3.98,
      tolerance: 0.15,
      hints: [
        'Divide the new distance by the one you read before, then cube the ratio.',
      ],
      worked:
        'The distance grows by 10^0.2 = 1.585 for each magnitude whatever the limit, and 1.585³ = 3.98: about four times the stars of any given brightness for each magnitude of depth. That is why a deeper survey is so much more expensive than it looks, and why the count keeps rising until the cone, or the population, runs out.',
      feedback: {
        close: 'Close. The volume goes as the distance cubed.',
        off: 'Volume factor = (new distance ÷ old distance)³.',
      },
      tool: { ...SC({ limit: 14, view: 0 }), withhold: ['meanCounted'] },
    },
    {
      sid: 'real-drift',
      after: 'the-two-means-compared',
      depth: 'advanced',
      type: 'question',
      kind: 'numeric',
      title: 'The same drift in real stars',
      body: `The solar-neighbourhood table (1,570 Gaia DR3 stars with radial
             velocities, a real sample limited by what Gaia's spectrometer can
             measure, about G = 14 to 15) lets you ask the same question of
             data. Taking each star's absolute magnitude from its parallax,
             the mean M<sub>G</sub> is <strong>8.80</strong> for the 485 stars
             closer than 100&nbsp;pc and <strong>4.23</strong> for the 686
             stars from 500 to 1,000&nbsp;pc. (Parallaxes are used as
             given, with no zero-point correction.)`,
      prompt:
        'How much brighter, on average, are the far stars than the near ones?',
      unit: 'mag',
      answer: 4.56,
      tolerance: 0.1,
      hints: ['Subtract the far mean from the near mean.'],
      worked:
        '8.80 − 4.23 = 4.56 magnitudes, a factor of about 67 in luminosity. The real sample drifts as the synthetic one does, and for the same reason: a flux limit admits only the bright stars from far away. Nothing about the stars changed with distance; the selection did.',
      feedback: {
        close: 'Close. Near mean minus far mean, in magnitudes.',
        off: 'Difference of the two means: 8.80 and 4.23.',
      },
      tool: SC({ limit: 16, view: 0 }),
    },
    {
      sid: 'what-the-real-sample-cannot-say',
      after: 'real-drift',
      depth: 'advanced',
      type: 'question',
      kind: 'choice',
      title: 'What the real sample cannot say',
      body: `The Gaia sample is a subset: its nearer stars are one in
             273 of those that pass the cuts, its far ones are sampled more
             densely, and it keeps only stars with a radial velocity. In the
             synthetic survey we knew every star that was missed.`,
      prompt:
        'What can the real sample not tell you that the synthetic one does?',
      options: [
        'How many stars of each brightness were missed, because the true population is not known',
        'The mean brightness of the stars it does contain',
        'The distance of its stars',
        'Whether brighter stars are rarer',
      ],
      answer: 0,
      hints: ['Which numbers needed us to know every star in the cone?'],
      because:
        'The missed stars. With a real catalog the denominator is unknown, so a correction needs a model of the selection (its limit and completeness) and a stated assumption about what is there. That is the work of the third investigation, and the reason the synthetic surveys exist: to test the correction where the answer is known.',
      tool: SC({ limit: 16, view: 0 }),
    },
    {
      sid: 'the-same-question-for-planets',
      after: 'what-the-real-sample-cannot-say',
      depth: 'advanced',
      type: 'read',
      title: 'The same question for planets',
      body: `The panel below holds one synthetic survey of planets. You pick a bin of planet radius and a bin of orbital period, and it lists the planets found in that bin and how many of that kind the survey could have found. A survey of planets has the same problem with two more causes of a miss. A planet is only seen if its orbit crosses our line of
             sight, which is a matter of geometry and is rarer the wider the orbit, and only if the search can pick its dip out of the
             star&rsquo;s noise, which depends on the star and on how many transits its span holds. The completeness of a bin is
             the two chances multiplied and added over the stars, and a rate is the listings divided by it, which is the correction of
             the second investigation done for planets. The survey is of 2000 stars.`,
      tool: OC({ seed: 1, radius: 1, period: 3 }),
    },
    {
      sid: 'what-the-count-becomes',
      after: 'the-same-question-for-planets',
      depth: 'advanced',
      type: 'question',
      kind: 'choice',
      title: 'What the count becomes',
      body: `The bin of 1 to 2 Earth radii and 8 to 16 days lists 10 planets, and the survey lists 82 planets for every planet per star
             there. Set the <strong>radius bin</strong> to 0.5 to 1 and the <strong>period bin</strong> to 128 to 256 to see a bin the
             survey could hardly see.`,
      prompt:
        'What does a survey of planets need that a survey of stars did not?',
      options: [
        'Nothing: divide the count by the completeness',
        'The chance of a transit as well as the chance of a detection, and a refusal for bins it could hardly see',
        'More stars',
        'A brighter limit',
      ],
      answer: 1,
      hints: [
        'Read the completeness row of the two bins, and the rate row of the second.',
      ],
      because:
        'The count is divided by a completeness that has two parts, the geometry and the search, and where it falls below 5 planets listed for every planet per star the survey cannot constrain the bin at all: the panel gives neither a rate nor a limit. A count of what was found is not a census of what is there, for planets as for stars.',
      tool: OC({ seed: 1, radius: 0, period: 7 }),
    },
  ],
};
