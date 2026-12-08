// =============================================================================
// The plot against time: the sampling rule, the table, the numbers
// -----------------------------------------------------------------------------
// The buffer is bounded and follows the simulation's clock, not the frame
// rate; the quantities are the engine's (separation, relative speed, the
// two-body elements, the pair's energy); the interval statistic is the
// lessons' own; and a circular case plotted over time gives the period the
// formula gives.
// =============================================================================
import { describe, test, expect, beforeEach } from '@jest/globals';
import {
  CAPACITY,
  COLUMNS,
  QUANTITIES,
  SeriesBuffer,
  clockToDays,
  errorPlaces,
  sampleOf,
  seriesData,
  spanStats,
} from '../js/sandboxSeries.js';
import { spanStats as lessonSpanStats } from '../js/investigations/figures.js';
import {
  StarObject,
  Planet,
  stars,
  planets,
  bh_list,
  setStateReference,
  updatePhysicsSettings,
  bumpWorldGeneration,
  resetPhysicsObjectCounter,
  updatePhysics,
  getSimulationTime,
  setSimulationTime,
  onPhysicsStep,
} from '../js/physics.js';
import { timeUnitSeconds } from '../js/units.js';
import { AU_METERS } from '../js/constants.js';

const view = { zoom: 1, pan: { x: 0, y: 0 }, frameOffset: { x: 0, y: 0 } };

/** A star of mass 1000 at the origin and a light planet on an orbit of semi-major axis a. */
const system = (a = 100, e = 0) => {
  stars.length = 0;
  planets.length = 0;
  bh_list.length = 0;
  resetPhysicsObjectCounter();
  bumpWorldGeneration();
  setSimulationTime(0);
  const s = new StarObject({ x: 0, y: 0 }, { x: 0, y: 0 }, 1);
  s.mass = 1000;
  s.radius = 5;
  s.persistent = true;
  stars.push(s);
  const rp = a * (1 - e);
  const vp = Math.sqrt((1000 / a) * ((1 + e) / (1 - e)));
  const p = new Planet({ x: rp, y: 0 }, { x: 0, y: vp }, 1);
  p.mass = 1e-9;
  p.radius = 1;
  p.persistent = true;
  planets.push(p);
  return { s, p, period: 2 * Math.PI * Math.sqrt(a ** 3 / 1000) };
};

beforeEach(() => {
  setStateReference(view);
  updatePhysicsSettings({
    gravitational_constant: 1,
    mutual_gravity: false,
    star_only_gravity: true,
    min_interaction_distance: 1e-6,
  });
});

describe('the sampling rule', () => {
  test('keeps every step at first, never more than the capacity, and halves', () => {
    const buf = new SeriesBuffer(8);
    for (let i = 1; i <= 8; i++) buf.offer(i * 0.5, 0.5, () => ({ v: i }));
    expect(buf.length).toBe(8);
    expect(buf.rule().interval).toBe(0.5);
    // The ninth point overflows: every second point goes and the interval doubles.
    buf.offer(4.5, 0.5, () => ({ v: 9 }));
    expect(buf.length).toBeLessThanOrEqual(8);
    expect(buf.rule().interval).toBe(1);
    for (let i = 10; i <= 400; i++) buf.offer(i * 0.5, 0.5, () => ({ v: i }));
    expect(buf.length).toBeLessThanOrEqual(8);
    expect(buf.t[0]).toBe(0.5);
  });

  test('points follow the clock and the steps, not how many frames drew them', () => {
    // The same 3,000 steps, offered one at a time or in bursts as a fast frame
    // loop would, give the same points.
    const run = burst => {
      const buf = new SeriesBuffer(64);
      let n = 0;
      while (n < 3000) {
        for (let k = 0; k < burst && n < 3000; k++, n++)
          buf.offer((n + 1) * 0.01, 0.01, () => ({}));
      }
      return buf.t.slice();
    };
    expect(run(1)).toEqual(run(7));
    expect(run(1)).toEqual(run(120));
  });

  test('a value is computed only for a kept step', () => {
    const buf = new SeriesBuffer(CAPACITY);
    let computed = 0;
    for (let i = 1; i <= 5000; i++)
      buf.offer(i * 0.01, 0.01, () => (computed++, {}));
    expect(computed).toBeLessThan(5000);
    expect(buf.length).toBeLessThanOrEqual(CAPACITY);
    expect(buf.steps).toBe(5000);
  });

  test('a point is the first step at or past the lattice time (steps of unequal length)', () => {
    const buf = new SeriesBuffer(64);
    buf.offer(1, 1, () => ({}));
    // The interval is 1 (the first step); a step landing at 1.4 is not yet
    // a second point, the one at 2.2 is the first at or past 2.
    expect(buf.offer(1.4, 0.4, () => ({}))).toBe(false);
    expect(buf.offer(2.2, 0.8, () => ({}))).toBe(true);
    expect(buf.t).toEqual([1, 2.2]);
  });
});

describe('the quantities', () => {
  test('separation, speed and the elements of a circular orbit match the setup', () => {
    const a = 100;
    const { s, p } = system(a, 0);
    const c = sampleOf(p, s);
    const unitM = AU_METERS / 100;
    expect(c.sep).toBeCloseTo((a * unitM) / AU_METERS, 9);
    const vUnits = Math.sqrt(1000 / a);
    const msPerUnit = unitM / timeUnitSeconds();
    expect(c.speed).toBeCloseTo((vUnits * msPerUnit) / 1000, 6);
    expect(c.a).toBeCloseTo(a / 100, 6);
    expect(c.e).toBeLessThan(1e-6);
  });

  test('the pair energy is kinetic plus potential and is negative for a bound pair', () => {
    const { s, p } = system(100, 0.3);
    const c = sampleOf(p, s);
    expect(c.total).toBeCloseTo(c.ke + c.pe, 3);
    expect(c.total).toBeLessThan(0);
  });

  test('every column of a quantity has a unit and a table column', () => {
    for (const q of Object.values(QUANTITIES))
      for (const id of q.columns)
        expect(COLUMNS.find(c => c.id === id)).toBeDefined();
  });
});

describe('the table is the plot', () => {
  test('seriesData rows are the buffer rows, in days, column by column', () => {
    const { s, p } = system(100, 0.3);
    const buf = new SeriesBuffer(16);
    const off = onPhysicsStep((dt, clock) =>
      buf.offer(clock, dt, () => sampleOf(p, s))
    );
    for (let i = 0; i < 200; i++) updatePhysics(0.5);
    off();
    expect(buf.length).toBeGreaterThan(4);
    const d = seriesData(buf, 'energy');
    expect(d.columns.map(c => c.id)).toEqual(['ke', 'pe', 'total']);
    expect(d.days).toEqual(buf.t.map(clockToDays));
    d.columns.forEach(col =>
      expect(col.values).toEqual(buf.v.map(v => v[col.id]))
    );
  });

  test('energy of a two-body case is flat to the integrator’s accuracy', () => {
    const { s, p, period } = system(100, 0.3);
    const buf = new SeriesBuffer(CAPACITY);
    const off = onPhysicsStep((dt, clock) =>
      buf.offer(clock, dt, () => sampleOf(p, s))
    );
    const dt = period / 4000;
    for (let i = 0; i < 4000 * 2; i++) updatePhysics(dt);
    off();
    const total = seriesData(buf, 'energy').columns.find(
      c => c.id === 'total'
    ).values;
    const e0 = total[0];
    for (const v of total) expect(Math.abs(v / e0 - 1)).toBeLessThan(1e-3);
  });
});

describe('a plotted period', () => {
  test('the interval between successive separation minima is 2 pi sqrt(a^3 / mu)', () => {
    const a = 100;
    const { s, p, period } = system(a, 0.3);
    const buf = new SeriesBuffer(CAPACITY);
    const off = onPhysicsStep((dt, clock) =>
      buf.offer(clock, dt, () => sampleOf(p, s))
    );
    const dt = period / 3000;
    for (let i = 0; i < 3000 * 3; i++) updatePhysics(dt);
    off();
    const sep = seriesData(buf, 'separation').columns[0].values;
    const minima = [];
    for (let i = 1; i < sep.length - 1; i++)
      if (sep[i] < sep[i - 1] && sep[i] <= sep[i + 1]) minima.push(buf.t[i]);
    expect(minima.length).toBeGreaterThanOrEqual(2);
    // The tolerance is the table's own resolution: the buffer's interval.
    const found = minima[1] - minima[0];
    expect(Math.abs(found - period)).toBeLessThanOrEqual(
      1.5 * buf.rule().interval
    );
    expect(getSimulationTime()).toBeGreaterThan(0);
  });

  test('the plotted semi-major axis of a circular case is its radius', () => {
    const a = 100;
    const { s, p, period } = system(a, 0);
    const buf = new SeriesBuffer(64);
    const off = onPhysicsStep((dt, clock) =>
      buf.offer(clock, dt, () => sampleOf(p, s))
    );
    for (let i = 0; i < 1000; i++) updatePhysics(period / 1000);
    off();
    for (const v of seriesData(buf, 'a').columns[0].values)
      expect(v).toBeCloseTo(a / 100, 4);
  });
});

describe('the interval reading', () => {
  test('is the lessons’ arithmetic: the same mean, n and standard error', () => {
    const x = [0, 1, 2, 3, 4, 5, 6, 7];
    const y = [2, 4, 4, 4, 5, 5, 7, 9];
    for (const [a, b] of [
      [0, 7],
      [3, 6],
      [6, 3],
      [-5, 100],
      [3, 3.5],
    ])
      expect(spanStats(x, y, a, b)).toEqual(lessonSpanStats(x, y, a, b));
    expect(spanStats(x, y, 0, 7).se).toBeCloseTo(0.7559289, 6);
  });

  test('prints a standard error to two figures', () => {
    expect(errorPlaces(0.7559)).toBe(2);
    expect(errorPlaces(12.3)).toBe(0);
    expect(errorPlaces(0)).toBe(4);
  });
});

describe('the export header block', () => {
  test('is comment lines beside an unchanged table, naming scenario, seed and the rule', async () => {
    const { headerBlock, liveFacts, settingsThatDiffer } =
      await import('../js/exportHeader.js');
    const facts = liveFacts({ clockOrigin: 'a clock', sampling: 'a rule' });
    const block = headerBlock(facts);
    const lines = block.trimEnd().split('\n');
    expect(lines.every(l => l.startsWith('# '))).toBe(true);
    expect(lines[1]).toMatch(/comment='#'/);
    expect(block).toMatch(/# scenario: /);
    expect(block).toMatch(/# seed: [0-9a-z]+/);
    expect(block).toMatch(/# units: .*AU/);
    expect(block).toMatch(/# clock: a clock/);
    expect(block).toMatch(/# sampling: a rule/);
    expect(block).toMatch(/# gravitas build: /);
    // A setting changed by hand is listed, with what it was.
    const live = {
      ...JSON.parse(
        JSON.stringify((await import('../js/appState.js')).DEFAULT_SETTINGS)
      ),
    };
    live.gravitational_constant = 123.5;
    const d = settingsThatDiffer(live, null);
    expect(d.rows.find(r => r.key === 'gravitational_constant')).toMatchObject({
      value: 123.5,
    });
  });
});
