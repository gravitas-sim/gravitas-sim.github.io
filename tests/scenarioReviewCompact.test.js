// The compact-object review's record, against the claims committed before it
// was measured (tests/fixtures/scenario-review/compact-claims.json). This does
// not re-run the long simulations: it checks that the record answers every
// claim at every rate and seed, that no bound moved, that every pass flag
// follows from its own value and the committed tolerance, and that each
// member's suggested verdict follows from its rows. Two cheap start-of-run
// readings are rebuilt from the engine and compared with the record, so a
// record cannot drift from the code. tools/scenario-review-compact.mjs writes
// the record (node tools/scenario-review-compact.mjs --write). A change that
// corrects a member flips its own rows in its own change.
import { describe, test, expect } from '@jest/globals';
import { readFileSync } from 'node:fs';
import { URL } from 'node:url';
import * as physics from '../js/physics.js';
import { SOLAR_MASS_UNIT } from '../js/constants.js';
import { buildAt } from '../tools/scenario-review.mjs';
import { supernovaHolds } from '../tools/scenario-review-compact.mjs';

const read = name =>
  JSON.parse(
    readFileSync(
      new URL(`./fixtures/scenario-review/${name}`, import.meta.url),
      'utf8'
    )
  );
const CLAIMS = read('compact-claims.json');
const RECORD = read('compact-record.json');
const RATES = [30, 60, 120];
const AUDIT = ['audit', 'audit-2'];
const BOUND_KEYS = [
  'value',
  'values',
  'unit',
  'tolerance',
  'bound',
  'threshold',
  'what',
];
const within = (m, v, tol) => Math.abs(m - v) <= tol * Math.abs(v);
const NINE = [
  'gw150914',
  'binary-bh',
  'triple-bh-system',
  'neutron-star-collision',
  'white-dwarf-binary',
  'pulsar-system',
  'millisecond-pulsar',
  'black-hole-lab',
  'tidal-disruption-event',
];

describe('the record follows the committed claims', () => {
  test('format, source and the nine members', () => {
    expect(RECORD.format).toBe('gravitas.scenario-record/1');
    expect(RECORD.claims).toBe(
      'tests/fixtures/scenario-review/compact-claims.json'
    );
    expect(Object.keys(CLAIMS.members)).toEqual(NINE);
    expect(Object.keys(RECORD.members)).toEqual(NINE);
  });

  test('every member states a discovery sentence and an expectation', () => {
    for (const id of NINE) {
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
        // The tidal debris claim has one more row per seed: the spread over
        // the three rates, at rate 0.
        const extra = id === 'tidal-disruption-event' ? rec.seeds.length : 0;
        expect(rec.rows).toHaveLength(
          spec.claims.length * RATES.length * rec.seeds.length + extra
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

      test('a rate or a seed never changes whether a claim holds, except the tidal debris count', () => {
        for (const claim of spec.claims) {
          const st = new Set(
            rec.rows.filter(r => r.claim === claim.id).map(r => r.status)
          );
          if (id === 'tidal-disruption-event' && claim.id === 'debris')
            continue;
          expect(st.size).toBe(1);
        }
      });

      test('steps per period is recorded at 60 frames a second', () => {
        expect(rec.stepsPerPeriod.minimum).toBe(200);
        expect(rec.stepsPerPeriod.finding).toBe(
          !(rec.stepsPerPeriod.stepsPerPeriod >= 200)
        );
      });
    });
  }
});

describe('two start-of-run readings rebuilt from the engine', () => {
  const at60 = (id, claim) =>
    RECORD.members[id].rows.find(
      r =>
        r.claim === claim &&
        r.rate === 60 &&
        r.seed === RECORD.members[id].seeds[0]
    );

  test('black-hole-lab: the hole is 10 solar masses and its drawn radius is the recorded multiple of its horizon', () => {
    buildAt('black-hole-lab', 1);
    const [hole] = physics.bh_list;
    expect(hole.mass / SOLAR_MASS_UNIT).toBeCloseTo(10, 9);
    expect(at60('black-hole-lab', 'mass').value).toBeCloseTo(10, 4);
    const rs = (2 * 6.6743e-11 * 10 * 1.98847e30) / 299792458 ** 2;
    const drawn = (hole.radius * 1.495978707e11) / 100 / rs;
    expect(drawn / at60('black-hole-lab', 'drawn-disc').value).toBeCloseTo(
      1,
      2
    );
  });

  test('gw150914: two holes of 36 and 29 solar masses', () => {
    buildAt('gw150914', 1);
    expect(physics.bh_list.map(b => b.mass / SOLAR_MASS_UNIT)).toEqual(
      at60('gw150914', 'masses').value
    );
  });
});

describe('the white-dwarf supernova row', () => {
  test('fails only when a merger leaves a neutron star', () => {
    expect(supernovaHolds(0)).toBe(true);
    expect(supernovaHolds(1)).toBe(false);
  });
});
