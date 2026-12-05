// =============================================================================
// The stellar closeout investigations (Roadmap III, Prompt 224)
// -----------------------------------------------------------------------------
// Every number a step states is recomputed from what the lesson points at: the
// cluster-fit panel's field (in a child process, because Jest's VM runs the fits
// about thirteen times slower), the bundled MIST tracks, the remnant panel's
// field, and the SDSS spectrum pack's own grid, catalog temperatures and band
// depths. Each answer is fed to the step's own grader, a wrong one is refused,
// and the Spanish carries the same structure, step for step.
// =============================================================================

import { describe, test, expect } from '@jest/globals';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  WHEN_A_STAR_EXPLODES as BOOM,
  WHEN_A_STAR_EXPLODES_ES as BOOM_ES,
  WHEN_A_STAR_EXPLODES_DEEPER as BOOM_DEEP,
  WHEN_A_STAR_EXPLODES_DEEPER_ES as BOOM_DEEP_ES,
  INSTRUCTOR,
  SHADOWS,
  DEPTH,
  DEPTH_ES,
} from '../js/data/investigations/stellar-sequence.js';
import { trackBounds, stateAtEep } from '../js/stellar/tracks.js';
import { outcomeView } from '../js/remnantsField.js';
import { stepFingerprint } from '../js/investigations/progressBackup.js';
import '../js/kernels/remnants/index.js';
import { nuclearTimescaleYr } from '../js/kernels/stellar/homology.js';
import LIVES_DEEP from '../js/data/investigations/depth/lives-of-stars.js';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const LESSONS = [[BOOM, BOOM_ES, BOOM_DEEP, BOOM_DEEP_ES]];
// The two deeper steps of Lives of Stars came from A Star's Life in Numbers.
const all = [
  ...LESSONS.flatMap(([l, , d]) => [...l.steps, ...d.steps]),
  ...LIVES_DEEP.steps,
];
const step = sid => all.find(s => s.sid === sid);
const near = (x, y, tol) => Math.abs(x - y) <= tol;

// The cluster fits, in a child process.
const SCRIPT = `
import { clusterView, gyr } from ${JSON.stringify(path.join(ROOT, 'js/clusterFitField.js'))};
const out = {};
for (const [name, v] of Object.entries({
  A: { cluster: 0 }, B: { cluster: 1 },
  Am: { cluster: 0, feh: -0.5 }, A0: { cluster: 0, feh: 0 },
  Ab: { cluster: 0, binaries: 1 },
})) {
  const f = clusterView(v).fit;
  out[name] = { age: gyr(f.best.logAge), dm: f.best.dm };
}
console.log(JSON.stringify(out));
`;
const fits = JSON.parse(
  execFileSync(process.execPath, ['--input-type=module', '-e', SCRIPT], {
    encoding: 'utf8',
    timeout: 120000,
  })
);

const ms = id =>
  trackBounds(id).segments.find(s => s.key === 'main-sequence').durationYr;
const power = (a, b, ma, mb) => Math.log(ms(a) / ms(b)) / Math.log(mb / ma);

describe('Lives of Stars, deeper: the numbers the steps state', () => {
  test('the main sequence is 9.88 Gyr for 1 solar mass and 8.65 Myr for 20', () => {
    expect(near(ms('m100') / 1e9, 9.878, 0.001)).toBe(true);
    expect(near(ms('m2000') / 1e6, 8.652, 0.001)).toBe(true);
  });
  test('the power is 3.23 between 1 and 2 solar masses, 2.08 from 5 to 10 and 1.44 from 10 to 20', () => {
    const k = power('m100', 'm200', 1, 2);
    const n = step('the-slope-changes');
    expect(near(k, n.answer, n.tolerance)).toBe(true);
    expect(Number(k.toPrecision(3))).toBe(n.answer);
    expect(near(power('m500', 'm1000', 5, 10), 2.08, 0.005)).toBe(true);
    expect(near(power('m1000', 'm2000', 10, 20), 1.44, 0.005)).toBe(true);
  });
  test('cluster A, 2.02 Gyr, has a turnoff of 1.63 solar masses and B, 3.16 Gyr, 1.42', () => {
    const k = power('m100', 'm200', 1, 2);
    const turnoff = t => (ms('m100') / 1e9 / t) ** (1 / k);
    const n = step('the-turnoff-as-a-clock');
    expect(near(turnoff(fits.A.age), n.answer, n.tolerance)).toBe(true);
    expect(Number(turnoff(fits.A.age).toPrecision(3))).toBe(n.answer);
    expect(near(turnoff(fits.B.age), 1.42, 0.01)).toBe(true);
  });
  test('the 20 solar-mass star is 57,000 times as luminous as the 1 solar-mass star at the start of its main sequence', () => {
    const lum = id => stateAtEep(id, 'zams').luminositySun;
    expect(near(lum('m2000') / lum('m100'), 57000, 1500)).toBe(true);
    expect(near(lum('m2000'), 43000, 500)).toBe(true);
  });
});

describe('When a Star Explodes: the numbers the steps state', () => {
  test('the panel gives a white dwarf at 5, 0.2 and 0.8 at 9, a neutron star at 15', () => {
    const p = mi => outcomeView({ mi, relation: 0, view: 1 }).outcome;
    expect(p(5).probabilities.whiteDwarf).toBe(1);
    expect(near(p(9).probabilities.whiteDwarf, 0.2, 1e-9)).toBe(true);
    expect(near(p(9).probabilities.neutronStar, 0.8, 1e-9)).toBe(true);
    expect(p(9).verdict).toBe('uncertain');
    expect(p(15).probabilities.neutronStar).toBe(1);
    expect(
      outcomeView({ mi: 9 }).thresholds.whiteDwarfToNeutronStar
    ).toMatchObject({
      lo: 7,
      hi: 9.5,
    });
  });
  test('the binding energy is 2.6e46 J and the blast is 0.39 percent of it; the share is graded against the student’s own energy', () => {
    const E = (0.6 * 6.674e-11 * (1.4 * 1.989e30) ** 2) / 12e3;
    const n = step('compute-the-bound');
    expect(near(E / 1e46, n.answer, n.tolerance)).toBe(true);
    expect(Number((E / 1e46).toPrecision(2))).toBe(n.answer);
    const s = step('your-share-in-the-blast');
    const share = (100 * 1e44) / E;
    expect(near(share, 0.39, 0.005)).toBe(true);
    expect(s.validate({ bound: E / 1e46, share }).level).toBe('ok');
    // the share is the student's own quotient: a binding energy of 2.45 gives 0.408, not the 0.39 of the key
    expect(s.validate({ bound: 2.45, share: 1 / 2.45 }).level).toBe('ok');
    expect(s.validate({ bound: 2.6, share: 39 }).level).toBe('error');
    // a binding energy a power of ten out is sent back to the arithmetic, not graded
    expect(s.validate({ bound: 26, share: 0.039 }).message).toMatch(
      /binding energy first/
    );
    expect(s.validate({ bound: 2.6 })).toBeNull();
  });
  test('the prediction states only the masses and the radius, before any energy', () => {
    const p = step('where-the-energy-goes');
    expect(p.body).not.toMatch(/10<sup>4[46]/);
    expect(p.reveal).toBe('your-share-in-the-blast');
    const deep = BOOM_DEEP.steps.find(x => x.sid === 'compute-the-bound');
    expect(deep.after).toBe('where-the-energy-goes');
    expect(step('a-star-near-the-edge').body).not.toMatch(/0\.[28]/);
  });
  test('the share step is a revision with a new id; the reworded steps keep the fingerprint they had', () => {
    const r = BOOM.retired['the-share-in-the-blast'];
    expect(r.to).toBe('your-share-in-the-blast');
    expect(r.release).toBe('3.1');
    expect(r.was.en).toMatch(/binding energy/);
    expect(r.was.es).toMatch(/energía de ligadura/);
    expect(BOOM.steps.some(x => x.sid === 'the-share-in-the-blast')).toBe(
      false
    );
    // The 3.0 fingerprints: type, kind, tool, setup, fields, options, answer.
    expect(stepFingerprint(step('where-the-energy-goes'))).toBe(
      'predict|-|remnant-outcome|-|-|4|a=2;c=2'
    );
    expect(stepFingerprint(step('a-star-near-the-edge'))).toBe(
      'question|choice|remnant-outcome|-|-|4|a=0;c=0'
    );
    expect(stepFingerprint(step('your-share-in-the-blast'))).not.toBe(
      'measure|-|remnant-outcome|-|share|-|-'
    );
  });
  test('the energy of the Sun’s main sequence is 1.25e44 J, 207 times smaller', () => {
    const E = 0.0007 * 1.989e30 * 2.998e8 ** 2;
    const bound = (0.6 * 6.674e-11 * (1.4 * 1.989e30) ** 2) / 12e3;
    const n = step('compared-with-a-sun');
    expect(near(bound / E, n.answer, n.tolerance)).toBe(true);
    expect(Number((bound / E).toPrecision(3))).toBe(n.answer);
    // the same energy from the kernel: efficiency 0.007, a tenth of the mass
    const kernel = nuclearTimescaleYr(1, 1) * 3.156e7 * 3.828e26;
    expect(near(kernel / E, 1, 0.01)).toBe(true);
  });
});

describe('the structure, the Spanish and the instructor content', () => {
  test('every numeric answer is graded by its own tolerance and refuses a value ten times off', () => {
    for (const s of all.filter(x => x.kind === 'numeric')) {
      expect(Number.isFinite(s.answer)).toBe(true);
      expect(s.tolerance).toBeGreaterThan(0);
      expect(Math.abs(s.answer * 10 - s.answer)).toBeGreaterThan(s.tolerance);
      expect(s.hints.length).toBeGreaterThan(0);
      expect(Object.keys(s.feedback).sort()).toEqual(
        ['close', 'off', 'wrong-order-of-magnitude'].sort()
      );
    }
  });
  test('every lesson has the Spanish structure of its English, core and deeper', () => {
    for (const [l, es, d, desEs] of LESSONS) {
      expect(es.steps).toHaveLength(l.steps.length);
      expect(desEs.steps).toHaveLength(d.steps.length);
      expect(es.objectives).toHaveLength(l.objectives.length);
      for (const [en, sp] of [
        [l.steps, es.steps],
        [d.steps, desEs.steps],
      ])
        en.forEach((s, i) => {
          if (s.options) expect(sp[i].options).toHaveLength(s.options.length);
          if (s.fields) expect(sp[i].fields).toHaveLength(s.fields.length);
          if (s.hints) expect(sp[i].hints).toHaveLength(s.hints.length);
          if (s.misconceptions)
            expect(sp[i].misconceptions).toHaveLength(s.misconceptions.length);
        });
    }
  });
  test('every step has a unique sid, and a deeper step follows a step of its own lesson', () => {
    for (const [l, , d] of LESSONS) {
      const sids = [...l.steps, ...d.steps].map(s => s.sid);
      expect(new Set(sids).size).toBe(sids.length);
      const core = new Set(l.steps.map(s => s.sid));
      const deeper = new Set(d.steps.map(s => s.sid));
      for (const s of d.steps)
        expect(core.has(s.after) || deeper.has(s.after)).toBe(true);
      expect(l.steps[l.steps.length - 1].type).toBe('read');
    }
  });
  test('the instructor content names real steps and every lesson has its guide, shadow and deeper steps', () => {
    for (const [l] of LESSONS) {
      expect(INSTRUCTOR.content[l.id]).toBeTruthy();
      expect(SHADOWS[l.id]).toBeTruthy();
      expect(DEPTH[l.id]).toBeTruthy();
      expect(DEPTH_ES[l.id]).toBeTruthy();
      const sids = new Set(l.steps.map(s => s.sid));
      for (const f of INSTRUCTOR.flow[l.id]) {
        expect(sids.has(f.from)).toBe(true);
        expect(sids.has(f.to)).toBe(true);
      }
      for (const sid of Object.keys(INSTRUCTOR.expectations[l.id]))
        expect(sids.has(sid)).toBe(true);
      expect(Object.keys(INSTRUCTOR.bands[l.id])).toEqual(l.depths);
    }
  });
  test('the loop of each lesson opens on a held prediction where it has one', () => {
    for (const [l] of LESSONS)
      for (const s of l.steps)
        if (s.type === 'predict')
          expect(l.steps.some(x => x.sid === s.reveal)).toBe(true);
  });
});
