// The moon, ring and resonance review's record, against the claims committed
// before it was measured (tests/fixtures/scenario-review/moons-claims.json).
// It does not re-run the long simulations: it checks that the record answers
// every claim, that no bound moved, that every pass flag follows from its own
// value and the committed tolerance, that each verdict follows from its rows,
// and that two start-of-run readings rebuilt from the engine match the record.
// tools/scenario-review-moons.mjs writes the record.
import { describe, test, expect } from '@jest/globals';
import { readFileSync } from 'node:fs';
import { URL } from 'node:url';
import * as physics from '../js/physics.js';
import { buildAt } from '../tools/scenario-review.mjs';
import { EN as en } from '../js/i18n/en.js';

const read = name =>
  JSON.parse(
    readFileSync(
      new URL(`./fixtures/scenario-review/${name}`, import.meta.url),
      'utf8'
    )
  );
const CLAIMS = read('moons-claims.json');
const RECORD = read('moons-record.json');
const IDS = [
  'earth-moon-system',
  'galilean-resonance',
  'broken-laplace-resonance',
  'pluto-and-neptune',
  'jupiter-trojans',
  'ring-gap',
  'roche-pass',
];
const STATIC = new Set(['ring-gap', 'roche-pass']);
const RATES = [30, 60, 120];
const AUDIT = ['audit', 'audit-2'];
const BOUND_KEYS = [
  'value',
  'values',
  'unit',
  'tolerance',
  'absolute',
  'bound',
  'range',
  'threshold',
  'what',
  'inside',
  'centerTolDeg',
  'supersedes',
];
const within = (m, v, tol) => Math.abs(m - v) <= tol * Math.abs(v);

describe('the record follows the committed claims', () => {
  test('format, source, and the seven members in the inventory order', () => {
    expect(RECORD.format).toBe('gravitas.scenario-record/1');
    expect(RECORD.claims).toBe(
      'tests/fixtures/scenario-review/moons-claims.json'
    );
    expect(Object.keys(CLAIMS.members)).toEqual(IDS);
    expect(Object.keys(RECORD.members)).toEqual(IDS);
  });

  test('the claims file says its tolerances were committed before any run, and what was added after', () => {
    expect(CLAIMS.committed).toMatch(/precedes tools\/scenario-review-moons/);
    expect(CLAIMS.addenda).toHaveLength(1);
    expect(CLAIMS.addenda[0].what).toMatch(/No tolerance or bound/);
  });

  for (const [id, spec] of Object.entries(CLAIMS.members)) {
    describe(id, () => {
      const rec = RECORD.members[id];
      const rates = STATIC.has(id) ? [60] : RATES;

      test('seeds and rates', () => {
        expect(STATIC.has(id) ? [1] : rec.seeds).toEqual(rec.seeds);
        expect([[1], AUDIT]).toContainEqual(rec.seeds);
      });

      test('every claim has one row at every rate and seed, with its committed bound', () => {
        expect(rec.rows).toHaveLength(
          spec.claims.length * rates.length * rec.seeds.length
        );
        for (const claim of spec.claims)
          for (const rate of rates)
            for (const seed of rec.seeds) {
              const rows = rec.rows.filter(
                r => r.claim === claim.id && r.rate === rate && r.seed === seed
              );
              expect(rows).toHaveLength(1);
              for (const k of BOUND_KEYS) {
                if (claim[k] === undefined)
                  expect(rows[0].bound[k]).toBeUndefined();
                else expect(rows[0].bound[k]).toEqual(claim[k]);
              }
              expect(rows[0].bound.measure).toBe(claim.measure);
            }
      });

      test('a pass flag, a status and a note that agree', () => {
        for (const r of rec.rows) {
          if (r.status === 'NOT RUN') expect(r.pass).toBeNull();
          else if (r.pass === true) expect(r.status).toBe('pass');
          else if (r.pass === false) expect(r.status).toBe('fail');
          else expect(r.status).toBe('recorded');
        }
        for (const claim of spec.claims.filter(c => c.kind === 'recorded'))
          for (const r of rec.rows.filter(x => x.claim === claim.id))
            expect(r.status).toBe('recorded');
      });

      test('card numbers and counts pass exactly when they are within the committed tolerance', () => {
        for (const claim of spec.claims)
          for (const r of rec.rows.filter(x => x.claim === claim.id)) {
            if (r.status === 'NOT RUN') continue;
            if (claim.kind === 'cardNumber' && claim.tolerance !== undefined) {
              const got = Array.isArray(r.value) ? r.value : [r.value];
              const want = claim.values ?? got.map(() => claim.value);
              expect(r.pass).toBe(
                got.every((m, i) => within(Number(m), want[i], claim.tolerance))
              );
            } else if (claim.kind === 'count' && typeof r.value === 'number') {
              expect(r.pass).toBe(r.value === claim.value);
            }
          }
      });

      test('the verdict follows from the rows, a superseded claim not deciding it', () => {
        const judged = spec.claims.filter(c => c.kind !== 'recorded');
        const superseded = spec.claims
          .filter(c => c.supersedes)
          .map(c => c.supersedes);
        const failing = judged
          .filter(c => !superseded.includes(c.id))
          .filter(c => rec.rows.some(r => r.claim === c.id && r.pass === false))
          .map(c => c.id);
        expect(rec.verdictSuggested.failing).toEqual(failing);
        expect(rec.verdictSuggested.verdict).toBe(
          failing.length === 0 ? 'KEEP' : 'REFRAME or CORRECT'
        );
        // a superseded claim keeps its failing rows on the record
        for (const id of superseded)
          expect(rec.rows.some(r => r.claim === id && r.pass === false)).toBe(
            true
          );
      });

      test('a disposition, a discovery sentence and a scene line are recorded', () => {
        expect(rec.disposition.disposition).toMatch(/^(KEEP|REFRAME|CORRECT)$/);
        expect(rec.disposition.status).toMatch(/^(REVIEWED CLEAR|REVISED)$/);
        expect(rec.disposition.reason.length).toBeGreaterThan(40);
        expect(rec.discovery.sentence.length).toBeGreaterThan(20);
        expect(rec.scene.status).toMatch(/^NOT RUN/);
        // KEEP is REVIEWED CLEAR, every claim inside tolerance
        if (rec.disposition.disposition === 'KEEP')
          expect(rec.verdictSuggested.verdict).toBe('KEEP');
      });

      if (!STATIC.has(id))
        test('steps per period is recorded at 60 frames a second', () => {
          expect(rec.stepsPerPeriod.minimum).toBe(200);
          expect(rec.stepsPerPeriod.finding).toBe(
            !(Number(rec.stepsPerPeriod.stepsPerPeriod) >= 200)
          );
        });
    });
  }
});

describe('start-of-run readings rebuilt from the engine', () => {
  const at60 = (id, claim) =>
    RECORD.members[id].rows.find(
      r =>
        r.claim === claim &&
        r.rate === 60 &&
        r.seed === RECORD.members[id].seeds[0]
    );

  test('earth-moon-system: the Moon is 2.9 drawn Earth radii out', () => {
    buildAt('earth-moon-system', 'audit');
    const earth = physics.planets.find(b => b.name === 'Earth');
    const moon = physics.planets.find(b => b.name === 'Luna');
    const d = Math.hypot(moon.pos.x - earth.pos.x, moon.pos.y - earth.pos.y);
    expect(d / earth.radius).toBeCloseTo(
      at60('earth-moon-system', 'separation-radii').value,
      4
    );
  });

  test('galilean-resonance: Europa takes 0.3647% more than two Io years', () => {
    const s = buildAt('galilean-resonance', 1);
    const bodies = [...physics.stars, ...physics.planets];
    const jup = bodies.find(b => b.name === 'Jupiter');
    const P = n => {
      const b = bodies.find(x => x.name === n);
      const rx = b.pos.x - jup.pos.x;
      const ry = b.pos.y - jup.pos.y;
      const vx = b.vel.x - jup.vel.x;
      const vy = b.vel.y - jup.vel.y;
      const mu = s.gravitational_constant * (jup.mass + b.mass);
      const r = Math.hypot(rx, ry);
      const a = -mu / (2 * ((vx * vx + vy * vy) / 2 - mu / r));
      return 2 * Math.PI * Math.sqrt(a ** 3 / mu);
    };
    const excess = (P('Europa') / P('Io') / 2 - 1) * 100;
    expect(excess).toBeCloseTo(
      at60('galilean-resonance', 'europa-excess').value,
      4
    );
  });
});

describe('the revised cards say what their runs showed', () => {
  test('the Galilean card carries the built figure', () => {
    expect(en['scenario.galilean-resonance.summary']).toMatch(
      /Europa takes 0\.36% longer/
    );
  });
  test('the Earth-Moon card says what is not to scale and no longer says accurate mechanics', () => {
    const t = en['scenario.earth-moon-system.summary'];
    expect(t).toMatch(/2\.9 Earth radii/);
    expect(t).toMatch(/60/);
    expect(t).not.toMatch(/accurate/);
  });
  test('the Pluto card says the third body is bound', () => {
    expect(en['scenario.pluto-and-neptune.summary']).toMatch(
      /bound to the Sun/
    );
  });
  test('the Ring Gap card no longer says the shepherd clears a lane', () => {
    const t = en['scenario.ring-gap.summary'];
    expect(t).not.toMatch(/clears a lane/);
    expect(t).toMatch(/no clear lane/);
  });
});
