// The black-hole population review's record, against the claims committed
// before it was measured (tests/fixtures/scenario-review/populations-claims.json).
// This does not re-run the long simulations: it checks that the record answers
// every claim at every rate and seed, that no bound moved, that every pass flag
// follows from its own value and the committed tolerance, and that each
// member's suggested verdict follows from its rows. A few start-of-run readings
// are rebuilt from the engine and compared with the record, so a record cannot
// drift from the code. tools/scenario-review-populations.mjs writes the record
// (node tools/scenario-review-populations.mjs --jobs 4 --write). A change that
// corrects a member flips its own rows in its own change.
import { describe, test, expect } from '@jest/globals';
import { readFileSync } from 'node:fs';
import { URL } from 'node:url';
import * as physics from '../js/physics.js';
import { SOLAR_MASS_UNIT } from '../js/constants.js';
import { buildAt, allBodies } from '../tools/scenario-review.mjs';

const read = name =>
  JSON.parse(
    readFileSync(
      new URL(`./fixtures/scenario-review/${name}`, import.meta.url),
      'utf8'
    )
  );
const CLAIMS = read('populations-claims.json');
const RECORD = read('populations-record.json');
const RATES = [30, 60, 120];
const AUDIT = ['audit', 'audit-2'];
const BOUND_KEYS = [
  'value',
  'values',
  'unit',
  'tolerance',
  'bound',
  'range',
  'threshold',
  'what',
];
const within = (m, v, tol) => Math.abs(m - v) <= tol * Math.abs(v);
const TWELVE = [
  'supermassive-bh',
  'intermediate-mass-bh',
  'sagittarius-a',
  'galactic-center',
  'quasar-cannon',
  'stellar-graveyard',
  'compact-object-zoo',
  'supernova-remnant',
  'micro-bh-swarm',
  'hungry-hungry-holes',
  'black-hole-billiards',
  'exoplanet-lab',
];

describe('the record follows the committed claims', () => {
  test('format, source and the twelve members', () => {
    expect(RECORD.format).toBe('gravitas.scenario-record/1');
    expect(RECORD.claims).toBe(
      'tests/fixtures/scenario-review/populations-claims.json'
    );
    expect(Object.keys(CLAIMS.members)).toEqual(TWELVE);
    expect(Object.keys(RECORD.members)).toEqual(TWELVE);
  });

  test('the scene at open is recorded as not run, with its reason', () => {
    expect(RECORD.scene.status).toBe('NOT RUN');
    expect(RECORD.scene.reason.length).toBeGreaterThan(40);
  });

  test('every member states a discovery sentence and an expectation', () => {
    for (const id of TWELVE) {
      expect(CLAIMS.members[id].discovery.length).toBeGreaterThan(20);
      expect(['KEEP', 'REFRAME', 'CORRECT']).toContain(
        CLAIMS.members[id].expected
      );
    }
  });

  for (const [id, spec] of Object.entries(CLAIMS.members)) {
    describe(id, () => {
      const rec = RECORD.members[id];

      test('seeds and rates', () => {
        expect(rec.rates).toEqual(RATES);
        expect([[1], AUDIT]).toContainEqual(rec.seeds);
      });

      test('every claim has one row at every rate and seed, with its committed bound', () => {
        expect(rec.rows).toHaveLength(
          spec.claims.length * RATES.length * rec.seeds.length
        );
        for (const claim of spec.claims) {
          for (const rate of RATES) {
            for (const seed of rec.seeds) {
              const rows = rec.rows.filter(
                r => r.claim === claim.id && r.rate === rate && r.seed === seed
              );
              expect(rows).toHaveLength(1);
              const bound = rows[0].bound;
              for (const k of BOUND_KEYS) {
                if (claim[k] === undefined) expect(bound[k]).toBeUndefined();
                else expect(bound[k]).toEqual(claim[k]);
              }
              expect(bound.measure).toBe(claim.measure);
            }
          }
        }
        const ids = new Set(spec.claims.map(c => c.id));
        for (const r of rec.rows) expect(ids.has(r.claim)).toBe(true);
      });

      test('a pass flag, a status and a note that agree', () => {
        for (const r of rec.rows) {
          if (r.status === 'NOT RUN') {
            expect(r.pass).toBeNull();
            expect(r.note.length).toBeGreaterThan(10);
          } else if (r.pass === true) expect(r.status).toBe('pass');
          else if (r.pass === false) expect(r.status).toBe('fail');
          else expect(r.status).toBe('recorded');
        }
      });

      test('card numbers and counts pass exactly when they are within the committed tolerance', () => {
        for (const claim of spec.claims) {
          for (const r of rec.rows.filter(x => x.claim === claim.id)) {
            if (r.status === 'NOT RUN' || claim.measure) continue;
            if (claim.kind === 'cardNumber') {
              const got = Array.isArray(r.value) ? r.value : [r.value];
              const want = claim.values ?? got.map(() => claim.value);
              const ok =
                got.length === want.length &&
                got.every((m, i) => within(m, want[i], claim.tolerance));
              expect(r.pass).toBe(ok);
            } else if (claim.kind === 'count') {
              expect(r.pass).toBe(r.value === claim.value);
            }
          }
        }
      });

      test('the verdict follows from the rows', () => {
        const failing = spec.claims
          .filter(c => rec.rows.some(r => r.claim === c.id && r.pass === false))
          .map(c => c.id);
        const notRun = spec.claims
          .filter(
            c =>
              !failing.includes(c.id) &&
              rec.rows.some(r => r.claim === c.id && r.status === 'NOT RUN')
          )
          .map(c => c.id);
        const v = rec.verdictSuggested;
        expect(v.failing).toEqual(failing);
        expect(v.notRun).toEqual(notRun);
        expect(v.verdict).toBe(
          failing.length === 0 && notRun.length === 0
            ? 'KEEP'
            : 'REFRAME or CORRECT'
        );
      });

      test('steps per period is recorded at 60 frames a second', () => {
        expect(rec.stepsPerPeriod.minimum).toBe(200);
        expect(rec.stepsPerPeriod.finding).toBe(
          !(rec.stepsPerPeriod.stepsPerPeriod >= 200)
        );
      });

      test('the run summary says what the world did', () => {
        expect(rec.run.bodiesStart).toBeGreaterThan(0);
        expect(rec.run.stepsRun).toBeGreaterThan(1000);
      });
    });
  }
});

describe('start-of-run readings rebuilt from the engine', () => {
  const row = (id, claim, rate = 60, seedIndex = 0) =>
    RECORD.members[id].rows.find(
      r =>
        r.claim === claim &&
        r.rate === rate &&
        r.seed === RECORD.members[id].seeds[seedIndex]
    );
  const overlaps = () => {
    const bodies = allBodies();
    let n = 0;
    for (let i = 0; i < bodies.length; i++)
      for (let j = i + 1; j < bodies.length; j++)
        if (
          Math.hypot(
            bodies[i].pos.x - bodies[j].pos.x,
            bodies[i].pos.y - bodies[j].pos.y
          ) <
          bodies[i].radius + bodies[j].radius
        )
          n++;
    return n;
  };

  test('start overlaps, counted by collision radius, are the recorded figures', () => {
    for (const id of TWELVE) {
      const rec = RECORD.members[id];
      for (const [k, seed] of rec.seeds.entries()) {
        buildAt(id, seed);
        expect(overlaps()).toBe(row(id, 'start-overlaps', 60, k).value);
      }
    }
  });

  test('supermassive-bh: the hole is the card number of solar masses', () => {
    buildAt('supermassive-bh', 'audit');
    expect(physics.bh_list[0].mass / SOLAR_MASS_UNIT).toBeCloseTo(
      row('supermassive-bh', 'hole-mass').value,
      6
    );
  });

  test('micro-bh-swarm: the holes weigh what the record says', () => {
    buildAt('micro-bh-swarm', 'audit');
    expect(physics.bh_list.map(b => b.mass / SOLAR_MASS_UNIT)).toEqual(
      row('micro-bh-swarm', 'hole-masses').value.map(v => expect.closeTo(v, 5))
    );
  });

  test('exoplanet-lab: the planets, giants and compact objects counted at t = 0', () => {
    buildAt('exoplanet-lab', 'audit');
    expect(row('exoplanet-lab', 'exoplanets').value).toBe(
      physics.planets.length
    );
    expect(row('exoplanet-lab', 'hosts').value).toBe(physics.stars.length);
  });
});
