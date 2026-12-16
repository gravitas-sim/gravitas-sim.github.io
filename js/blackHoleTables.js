// The black-hole instruments' ladders and bars, and the tables of what they draw (instrument access).
// A table reads the same arrays the drawing does; one row, a column for each mark.
import { t } from './i18n/index.js';
import {
  AGE_OF_UNIVERSE_YEARS,
  CMB_TEMPERATURE_K,
  blackHoleFacts,
} from './blackHolePhysics.js';

const L = (key, value) => ({
  get label() {
    return t(key);
  },
  ...value,
});

export const REFERENCE_LENGTHS = [
  L('bhW.acrossTheEventHorizon', { m: null }),
  L('bhW.aMarathon', { m: 42195 }),
  L('bhW.manhattanEndToEnd', { m: 21600 }),
];

export const DENSITY_LADDER = [
  L('bhW.airAtSeaLevel', { value: 1.2 }),
  L('bhW.water', { value: 1000 }),
  L('bhW.aWhiteDwarf', { value: 1e9 }),
  L('bhW.anAtomicNucleus', { value: 2.3e17 }),
];

export const TEMPERATURE_LADDER = [
  L('bhW.theSunSSurface', { value: 5772 }),
  L('bhW.theMicrowaveBackground', { value: CMB_TEMPERATURE_K }),
  L('bhW.theColdestLabExperiment', { value: 3.8e-11 }),
];

/** The four bars of the zeros panel for a multiplier of 10^n. */
export const blockRows = n => [
  L('bhW.mass', { zeros: n, up: true }),
  L('bhW.horizonRadius', { zeros: n, up: true }),
  L('bhW.volumeInsideIt', { zeros: 3 * n, up: true }),
  L('bhW.averageDensity', { zeros: 2 * n, up: false }),
];

/** The three bars of the lifetime panel: two fixed spans, then the hole's. */
export const lifetimeBars = f => [
  L('bhW.ageOfTheUniverse', {
    years: AGE_OF_UNIVERSE_YEARS,
    text: '13.8 billion years',
  }),
  L('bhW.untilTheLastStarsBurn', { years: 1e14, text: '100 trillion years' }),
  L('bhW.thisBlackHoleEvaporates', { years: f.lifetimeYears }),
];

const one = (caption, pairs) => [
  {
    caption,
    columns: pairs.map(([name, v]) => ({ name, values: [v] })),
  },
];
const mark = (unit, m) => [`${m.label} (${unit})`, m.value];

export const tables = {
  horizon(v, _ctx, spec = {}) {
    const f = blackHoleFacts(v.mass);
    const bars = spec.compare === false ? [] : REFERENCE_LENGTHS;
    return one(t('bhW.oneBlackHoleDrawnTo'), [
      [`${t('bhW.schwarzschildRadiusR')} (km)`, f.rsKm],
      ...bars.map(r => mark('km', { ...r, value: (r.m ?? 2 * f.rsM) / 1000 })),
    ]);
  },
  scaling: points => {
    if (!points.length) return [];
    const col = (name, key) => ({ name, values: points.map(p => p[key]) });
    return [
      {
        caption: t('bhW.massAgainstHorizonSize'),
        columns: [
          col(`${t('bhW.mass')} (M☉)`, 'mass'),
          col(`${t('bhW.schwarzschildRadiusR')} (km)`, 'rsKm'),
        ],
      },
    ];
  },
  density(v) {
    const f = blackHoleFacts(10 ** v.logm);
    return one(t('bhW.averageDensityOnALadder'), [
      ...DENSITY_LADDER.map(m => mark('kg/m³', m)),
      [`${t('bhW.averageDensityOnThisScale')} (kg/m³)`, f.density],
    ]);
  },
  blocks: v =>
    one(
      t('bhW.countingTheZeros'),
      blockRows(v.zeros).map(r => [r.label, r.zeros])
    ),
  thermo(v) {
    const f = blackHoleFacts(10 ** v.logm);
    return one(t('bhW.howColdIsIt'), [
      ...TEMPERATURE_LADDER.map(m => mark('K', m)),
      [`${t('bhW.hawkingTemperature')} (K)`, f.temperature],
    ]);
  },
  lifetime(v) {
    const bars = lifetimeBars(blackHoleFacts(10 ** v.logm));
    const cols = (unit, fn) =>
      bars.map(b => ({ name: `${b.label}${unit}`, values: [fn(b.years)] }));
    return [
      {
        caption: t('bhW.zerosInThatNumber'),
        columns: cols('', Math.log10),
      },
      {
        caption: t('bhW.howLongWillItLast'),
        columns: cols(' (years)', y => y),
      },
    ];
  },
  lineup(hole, spec = {}) {
    const c = hole.compare;
    const rsM = blackHoleFacts(hole.mass).rsM;
    return one(spec.named ? hole.real : hole.name, [
      [`${t('bhW.mass')} (M☉)`, hole.mass],
      [`${t('bhW.horizonRadius')} (km)`, rsM / 1000],
      mark('km', { ...c, value: c.m / 1000 }),
    ]);
  },
};
