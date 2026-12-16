// What the dark-matter instruments draw, as tables (instrument access): the curve samples are the drawing's own.
import { t } from './i18n/index.js';
import { galaxyCurveAt } from './darkMatter.js';
import { mondCurveAt } from './mond.js';

/**
 * The (radius, value) samples a curve is drawn through. A point-mass curve
 * diverges at the origin, so the default starts a hair out: no rotation curve
 * is measured inside a bulge, and a spike against the axis reads as a fault.
 */
export const curvePoints = (rMax, fn, rMin = (rMax * 0.02) / 140) =>
  Array.from({ length: 141 }, (_, i) => {
    const r = rMin + ((rMax - rMin) * i) / 140;
    return [r, fn(r)];
  }).filter(p => Number.isFinite(p[1]));

const speed = () => t('dmW.speedKms');
const radius = () => t('dmW.radiusKpc');

/** One table of curves over a shared radius grid: [[name, fn], ...]. */
const curves = (caption, rMax, rMin, series) => {
  const grid = curvePoints(rMax, r => r, rMin).map(p => p[0]);
  return {
    caption,
    columns: [
      { name: radius(), values: grid },
      ...series.map(([name, fn]) => ({ name, values: grid.map(fn) })),
    ],
  };
};

const observed = data => ({
  caption: t('dmW.syntheticCurve'),
  columns: [
    { name: radius(), values: data.map(p => p.r) },
    { name: speed(), values: data.map(p => p.v) },
    { name: `${t('rv.survey.sigma')} (km/s)`, values: data.map(p => p.err) },
  ],
});

const one = (caption, pairs) => [
  { caption, columns: pairs.map(([name, v]) => ({ name, values: [v] })) },
];

export const tables = {
  shapes: (f, label) => [curves(label, 30, undefined, [[speed(), f.speedAt]])],
  enclosed(f) {
    const mass = `${t('dmW.massThatMustBeInside')} (10¹⁰ M☉)`;
    const seen = (caption, name, fn) => curves(caption, 30, 1, [[name, fn]]);
    return [
      seen(t('dmW.rotationCurve'), speed(), f.speedAt),
      seen(t('dmW.massThatMustBeInside'), mass, rr => f.massAt(rr) / 1e10),
      ...(f.visibleAt
        ? [
            seen(t('dmW.speedTheVisibleDiscAlone'), speed(), f.visibleAt),
            seen(
              t('dmW.ofWhichTheVisibleDisc'),
              mass,
              rr => f.visibleMassAt(rr) / 1e10
            ),
          ]
        : []),
    ];
  },
  fit: (data, m) => [
    observed(data),
    curves(t('dmW.rotationCurve'), 32, 0.5, [
      [`${t('dmW.exponentialDisc')} (km/s)`, r => galaxyCurveAt(r, m).disc],
      ...(m.haloVFlat > 0
        ? [[`${t('dmW.halo')} (km/s)`, r => galaxyCurveAt(r, m).halo]]
        : []),
      [speed(), r => galaxyCurveAt(r, m).total],
    ]),
  ],
  mond: (data, f) => [
    observed(data),
    curves(t('dmW.rotationCurve'), 32, 0.5, [
      [
        `${t('dmW.speedTheVisibleDiscAlone')} (km/s)`,
        r => galaxyCurveAt(r, f.visible).visible,
      ],
      ...(f.usingMond
        ? []
        : [
            [
              `${t('dmW.halo')} (km/s)`,
              r => galaxyCurveAt(r, f.haloModel).halo,
            ],
          ]),
      [
        `${t(f.usingMond ? 'dmW.mondMondOption' : 'dmW.mondHaloOption')} (km/s)`,
        f.usingMond
          ? r => mondCurveAt(r, f.visible).total
          : r => galaxyCurveAt(r, f.haloModel).total,
      ],
    ]),
  ],
  virial: f =>
    one(t('dmW.weighAClusterByHow'), [
      [`${t('dmW.massTheMotionNeeds')} (M☉)`, f.dynamical],
      [`${t('dmW.massInGalaxies')} (M☉)`, f.visible],
      [`${t('dmW.plusHotGasBetweenThem')} (M☉)`, f.baryons],
      ...(f.vsBaryons > 1.2
        ? [[t('dmW.neededEverythingYouCanSee'), f.vsBaryons]]
        : []),
    ]),
};
