// The planetary-system review's record, against the claims committed before it
// was measured (tests/fixtures/scenario-review/planetary-claims.json). This
// does not re-run the long simulations: it checks that the record answers
// every claim at every rate and seed, that no bound moved, that every pass flag
// follows from its own value and the committed tolerance, and that each
// member's suggested verdict follows from its rows. Two cheap start-of-run
// readings are rebuilt from the engine and compared with the record, so a
// record cannot drift from the code. tools/scenario-review-planetary.mjs
// writes the record (node tools/scenario-review-planetary.mjs --write). A
// change that corrects a member flips its own rows in its own change.
import { describe, test, expect } from '@jest/globals';
import { readFileSync } from 'node:fs';
import { URL } from 'node:url';
import * as physics from '../js/physics.js';
import { AU_METERS, SIM_UNITS_PER_AU } from '../js/constants.js';
import { buildAt } from '../tools/scenario-review.mjs';

const read = name =>
  JSON.parse(
    readFileSync(
      new URL(`./fixtures/scenario-review/${name}`, import.meta.url),
      'utf8'
    )
  );
const CLAIMS = read('planetary-claims.json');
const RECORD = read('planetary-record.json');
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
  'exceptions',
];
const within = (m, v, tol) => Math.abs(m - v) <= tol * Math.abs(v);
const ELEVEN = [
  'solar-system',
  'retrograde-mars',
  'keplers-2nd-law',
  'habitable-zone-lab',
  'interstellar-visitor',
  'trappist-1-system',
  'kuiper-belt',
  'orbital-transfer-lab',
  'transit-lab',
  'exoplanet-characterization-lab',
  'blended-binary',
];

describe('the record follows the committed claims', () => {
  test('format, source and the eleven members', () => {
    expect(RECORD.format).toBe('gravitas.scenario-record/1');
    expect(RECORD.claims).toBe(
      'tests/fixtures/scenario-review/planetary-claims.json'
    );
    expect(Object.keys(CLAIMS.members)).toEqual(ELEVEN);
    expect(Object.keys(RECORD.members)).toEqual(ELEVEN);
  });

  test('every member states a discovery sentence and an expectation', () => {
    for (const id of ELEVEN) {
      expect(CLAIMS.members[id].discovery.length).toBeGreaterThan(20);
      expect(CLAIMS.members[id].expected).toMatch(/^(KEEP|REFRAME|CORRECT)/);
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
        for (const claim of spec.claims.filter(c => c.kind === 'recorded'))
          for (const r of rec.rows.filter(x => x.claim === claim.id))
            expect(r.status).toBe('recorded');
      });

      test('card numbers and counts pass exactly when they are within the committed tolerance', () => {
        for (const claim of spec.claims) {
          for (const r of rec.rows.filter(x => x.claim === claim.id)) {
            if (r.status === 'NOT RUN') continue;
            if (
              claim.kind === 'cardNumber' &&
              typeof claim.values !== 'string'
            ) {
              const got = Array.isArray(r.value) ? r.value : [r.value];
              const want = claim.values ?? got.map(() => claim.value);
              const skip = new Set((claim.exceptions || []).map(x => x.index));
              const ok =
                got.length === want.length &&
                got.every(
                  (m, i) => skip.has(i) || within(m, want[i], claim.tolerance)
                );
              expect(r.pass).toBe(ok);
            } else if (claim.kind === 'count' && typeof r.value === 'number') {
              expect(r.pass).toBe(r.value === claim.value);
            }
          }
        }
      });

      test('the verdict follows from the rows', () => {
        const judged = spec.claims.filter(c => c.kind !== 'recorded');
        const failing = judged
          .filter(c => rec.rows.some(r => r.claim === c.id && r.pass === false))
          .map(c => c.id);
        const notRun = judged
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

      test('the scene at open names every body the card names, at both viewports', () => {
        expect(Object.keys(rec.scene.viewports)).toEqual([
          '1366x800',
          '375x812',
        ]);
        for (const vp of Object.values(rec.scene.viewports)) {
          expect(vp.rows).toHaveLength(vp.named);
          expect(vp.findable).toBe(vp.rows.filter(r => r.findable).length);
          for (const r of vp.rows) {
            expect(r.built).toBe(true);
            expect(r.findable).toBe(r.onCanvas && r.nearestNamedPx >= 4);
          }
        }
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

  test('transit-lab: the radius ratio is the recorded percentage', () => {
    buildAt('transit-lab', 1);
    const star = physics.stars[0];
    const planet = physics.planets[0];
    const ratio =
      ((planet.radiusInJupiters * 0.102763) / star.radiusInSuns) * 100;
    expect(ratio).toBeCloseTo(at60('transit-lab', 'radius-ratio').value, 3);
  });

  test("exoplanet-characterization-lab: the star's orbit radius is the recorded figure, ten times the card's", () => {
    buildAt('exoplanet-characterization-lab', 1);
    const [star] = physics.stars;
    const [planet] = physics.gas_giants;
    const M = star.mass + planet.mass;
    const cx = (star.mass * star.pos.x + planet.mass * planet.pos.x) / M;
    const cy = (star.mass * star.pos.y + planet.mass * planet.pos.y) / M;
    const au = Math.hypot(star.pos.x - cx, star.pos.y - cy) / SIM_UNITS_PER_AU;
    expect(AU_METERS).toBeGreaterThan(0);
    expect(
      au / at60('exoplanet-characterization-lab', 'star-orbit-radius').value
    ).toBeCloseTo(1, 3);
    expect(au / 2.7e-6).toBeGreaterThan(9.9);
  });
});

describe('the kuiper-belt Pluto period', () => {
  const row = (claim, rate, seed) =>
    RECORD.members['kuiper-belt'].rows.find(
      r => r.claim === claim && r.rate === rate && r.seed === seed
    );

  test('is the Kepler period of the distance recorded beside it, in the years the page shows', () => {
    // The page's time unit follows G (units.js timeUnitSeconds), so a body at
    // a AU about one solar mass shows a period of a^1.5 years at any G; the
    // record once multiplied it by sqrt(G) and quoted 3.42 for 3.26.
    const { seeds, rates } = RECORD.members['kuiper-belt'];
    for (const seed of seeds)
      for (const rate of rates) {
        const a = row('distances', rate, seed).value[1];
        const period = row('pluto-period', rate, seed).value;
        // Within 1 percent (the 30 frames a second row is 0.6 percent long);
        // the sqrt(1.1) it once carried is 4.9 percent.
        expect(Math.abs(period / a ** 1.5 - 1)).toBeLessThan(0.01);
      }
  });
});
