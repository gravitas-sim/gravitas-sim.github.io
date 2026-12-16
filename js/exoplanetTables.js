// The folded light curve of the transit-noise panel and the tables of what two exoplanet panels draw (instrument access).
import { t } from './i18n/index.js';
import { gaussianAt } from './rvSurvey.js';

/** How many binned points to draw across the folded light curve. */
const LC_BINS = 60;

/**
 * The binned points of the folded light curve and the box they scatter about:
 * each bin carries the total noise, and the middle of the window is transit.
 */
export const foldedCurve = (v, c) => {
  const seed = Math.round(v.depth + v.white * 7 + v.ntransits * 13);
  return Array.from({ length: LC_BINS }, (_, i) => {
    const truth = i >= LC_BINS * 0.35 && i < LC_BINS * 0.65 ? c.depth : 0;
    return {
      phase: i / (LC_BINS - 1),
      truth,
      ppm: truth + gaussianAt(seed, i) * c.total,
    };
  });
};

const one = (caption, pairs) => [
  { caption, columns: pairs.map(([name, v]) => ({ name, values: [v] })) },
];

export const tables = {
  noise: (v, c) => {
    const lc = foldedCurve(v, c);
    const col = (name, key) => ({ name, values: lc.map(p => p[key]) });
    return [
      {
        caption: t('exoW.whatSwampsATransit'),
        columns: [
          col(t('exoW.phaseAxis'), 'phase'),
          col(t('exoW.ppmAxis'), 'ppm'),
          col(`${t('exoW.transitDepth')} (ppm)`, 'truth'),
        ],
      },
    ];
  },
  planet: c =>
    one(t('exoW.whatDoWeActuallyKnow'), [
      [`${t('exoW.radiusFromTheTransit')} (R⊕)`, c.radiusEarth],
      [`${t('exoW.massFromRadialVelocity')} (M⊕)`, c.massEarth],
      [`${t('exoW.bulkDensity')} (g/cm³)`, c.density.gramsPerCm3],
      [`${t('exoW.starlightReceived')} (× Earth)`, c.flux],
    ]),
};
