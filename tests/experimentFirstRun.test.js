import { describe, test, expect } from '@jest/globals';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import {
  FIRST_RUNS,
  FIRST_RUN_COMMON,
  labFromSearch,
} from '../js/experiments/firstRun.js';
import {
  MAX_DURATION,
  MAX_VALUES,
  MIN_DURATION,
  MIN_VALUES,
  SWEEPABLE,
} from '../js/experiments/sweep.js';
import {
  EXPERIMENT_METRICS,
  FORMAT,
  FORMAT_VERSION,
  PLATFORM_RANGE,
  PROFILES,
  defaultLimits,
  estimate,
  planTrials,
  refusals,
  validateExperiment,
} from '../js/experiments/experimentManifest.js';
import { EN_EXPERIMENTS } from '../js/i18n/en.experiments.js';
import { ES_EXPERIMENTS } from '../js/i18n/es.experiments.js';

// =============================================================================
// The first run of each laboratory on /experiments/
// -----------------------------------------------------------------------------
// js/experiments/firstRun.js sets each of the four sweepable laboratories up
// as one experiment. Held here: it is inside the laboratory's own range, it is
// a valid manifest the page would build from its form, it is priced under
// both device profiles (with their cautious fallback figures, so the price
// does not depend on this machine's speed), and it runs, one seed, every trial
// measured, in a fresh realm the way a Worker does. The look-for lines name
// what the first run shows, and a test of each pins that it does.
// =============================================================================

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LABS = Object.keys(SWEEPABLE);

/** The manifest the page's form describes for a laboratory's first run. */
const manifestFor = (
  scenario,
  { frameRate = FIRST_RUN_COMMON.frameRate } = {}
) => {
  const run = FIRST_RUNS[scenario];
  return {
    format: FORMAT,
    formatVersion: FORMAT_VERSION,
    title: scenario,
    model: { scenario, platform: PLATFORM_RANGE },
    initial: { settings: {} },
    seeds: [FIRST_RUN_COMMON.seedBase],
    vary: [
      {
        parameter: run.parameter,
        from: run.from,
        to: run.to,
        count: run.count,
      },
    ],
    observables: {
      metrics: [run.metric],
      roles: SWEEPABLE[scenario].roles,
    },
    stop: { duration: run.duration, events: [] },
    numerics: { frameSeconds: 1 / frameRate, sampleEvery: 1 },
    limits: defaultLimits('desktop', { hardwareConcurrency: 8 }),
    summaries: ['mean', 'min', 'max', 'spread', 'status-counts'],
  };
};

const PRELUDE = `
const load = p => import('${REPO}/' + p);
const m = {
  physics: await load('js/physics.js'),
  build: await load('js/world/build.js'),
  scenarios: await load('js/scenarios.js'),
  appState: await load('js/appState.js'),
  rng: await load('js/rng.js'),
  timestep: await load('js/timestep.js'),
  units: await load('js/units.js'),
};
await (await load('js/world/kits.js')).loadAllKits();
const R = await load('js/experiments/trialRunner.js');
const E = await load('js/experiments/experimentManifest.js');
const out = v => console.log(JSON.stringify(v));
`;

/** Run a snippet in a clean realm and parse the last line it printed. */
const inRealm = body =>
  JSON.parse(
    execFileSync(
      process.execPath,
      ['--input-type=module', '-e', PRELUDE + body],
      { cwd: REPO, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }
    )
      .trim()
      .split('\n')
      .at(-1)
  );

/** Plan the first trial and run every trial of a manifest, in one realm. */
const runAll = manifest =>
  inRealm(`
const manifest = ${JSON.stringify(manifest)};
const trials = E.planTrials(manifest);
const plan = R.planTrial(m, manifest, trials[0]);
delete plan.settings;
const results = trials.map(t => R.runTrial(m, manifest, t));
out({ plan, results });
`);

describe('each laboratory has a first run inside its own range', () => {
  test('there is one for every sweepable laboratory, and nothing else', () => {
    expect(Object.keys(FIRST_RUNS).sort()).toEqual([...LABS].sort());
  });

  test.each(LABS)('%s: setting, values, length and measurement', scenario => {
    const run = FIRST_RUNS[scenario];
    const lab = SWEEPABLE[scenario];
    const p = lab.parameters.find(x => x.key === run.parameter);
    expect(p).toBeDefined();
    expect(run.from).toBeGreaterThanOrEqual(p.min);
    expect(run.to).toBeLessThanOrEqual(p.max);
    expect(run.from).toBeLessThan(run.to);
    // Evenly spaced values must not land in the excluded stretch around zero.
    for (let i = 0; i < run.count; i++) {
      const v = run.from + ((run.to - run.from) * i) / (run.count - 1);
      if (p.exclude)
        expect(v <= p.exclude.from || v >= p.exclude.to).toBe(true);
    }
    expect(run.count).toBeGreaterThanOrEqual(MIN_VALUES);
    expect(run.count).toBeLessThanOrEqual(MAX_VALUES);
    expect(run.duration).toBeGreaterThanOrEqual(MIN_DURATION);
    expect(run.duration).toBeLessThanOrEqual(MAX_DURATION);
    expect(EXPERIMENT_METRICS).toContain(run.metric);
    expect(FIRST_RUN_COMMON.seeds).toBe(1);
    expect(FIRST_RUN_COMMON.spacing).toBe('even');
  });

  test.each(LABS)('%s: a valid experiment of one seed', scenario => {
    const manifest = manifestFor(scenario);
    expect(validateExperiment(manifest)).toEqual([]);
    expect(planTrials(manifest)).toHaveLength(FIRST_RUNS[scenario].count);
    expect(new Set(planTrials(manifest).map(t => t.seed)).size).toBe(1);
  });
});

describe('each first run runs, and is priced under both device profiles', () => {
  // One realm per laboratory: the same trial code a Worker runs.
  test.each(LABS)('%s: every trial is measured', scenario => {
    const manifest = manifestFor(scenario);
    const { plan, results } = runAll(manifest);
    expect(results).toHaveLength(FIRST_RUNS[scenario].count);
    for (const r of results) {
      expect(r.status).toBe('ok');
      expect(Number.isFinite(r.results[FIRST_RUNS[scenario].metric])).toBe(
        true
      );
    }
    // Priced without a timing, on each profile's own cautious figures, so the
    // verdict is the same on any machine: nothing is refused.
    for (const [profile, cores] of [
      ['low-end', 4],
      ['desktop', 16],
    ]) {
      const m = {
        ...manifest,
        limits: defaultLimits(profile, { hardwareConcurrency: cores }),
      };
      const est = estimate(m, plan, profile, m.limits.concurrency);
      expect({ scenario, profile, refused: refusals(est, m, profile) }).toEqual(
        {
          scenario,
          profile,
          refused: [],
        }
      );
      // And well inside the budget, not a hair under it.
      expect(est.wallMs).toBeLessThan(PROFILES[profile].maxWallMs / 4);
    }
  });

  test('the heliocentric check at the finest step is still priced', () => {
    // The guided sweep asks for 1/120 s after the first run's 1/60 s.
    const manifest = manifestFor('gravity-assist-heliocentric', {
      frameRate: 120,
    });
    const { plan, results } = runAll(manifest);
    for (const r of results) expect(r.status).toBe('ok');
    for (const profile of ['low-end', 'desktop']) {
      const m = {
        ...manifest,
        limits: defaultLimits(profile, { hardwareConcurrency: 8 }),
      };
      expect(
        refusals(estimate(m, plan, profile, m.limits.concurrency), m, profile)
      ).toEqual([]);
    }
  });
});

describe('each first run shows what its look-for line says it does', () => {
  const values = ({ results }, metric) => results.map(r => r.results[metric]);

  test('binary-planet-lab: the outer starting orbits leave, the inner ones do not', () => {
    const v = values(
      runAll(manifestFor('binary-planet-lab')),
      'distance_to_primary'
    );
    // 0.05 to 0.4 in steps of 0.05: the last two are far above the rest.
    const settled = v.slice(0, -2);
    expect(Math.max(...settled)).toBeLessThan(10);
    for (const out of v.slice(-2))
      expect(out).toBeGreaterThan(10 * Math.max(...settled));
  });

  test('circumbinary-planet-lab: the inner starts leave the steady line', () => {
    const v = values(
      runAll(manifestFor('circumbinary-planet-lab')),
      'distance_to_primary'
    );
    // 2.0 and 2.5 separations against a line that grows with the start.
    expect(v[0]).toBeGreaterThan(3 * v[2]);
    expect(v[1]).toBeGreaterThan(2 * v[2]);
    for (let i = 3; i < v.length; i++) expect(v[i]).toBeGreaterThan(v[i - 1]);
  });

  test('gravity-assist-lab: the side of the planet changes the mean speed', () => {
    const v = values(runAll(manifestFor('gravity-assist-lab')), 'speed');
    // Values run from -90 to 90 in eight steps: the first four are one side.
    const behind = v.slice(0, 4);
    const ahead = v.slice(4);
    expect(Math.min(...ahead)).toBeGreaterThan(Math.max(...behind));
  });

  test('gravity-assist-heliocentric: halving the step leaves the table alone', () => {
    const coarse = values(
      runAll(manifestFor('gravity-assist-heliocentric')),
      'speed'
    );
    const fine = values(
      runAll(manifestFor('gravity-assist-heliocentric', { frameRate: 120 })),
      'speed'
    );
    expect(Math.max(...coarse) - Math.min(...coarse)).toBeGreaterThan(0.5);
    coarse.forEach((c, i) =>
      expect(Math.abs(c - fine[i]) / c).toBeLessThan(1e-3)
    );
  });
});

describe('the address names a laboratory, or none', () => {
  test('a laboratory with a first run is read; anything else is not', () => {
    expect(labFromSearch('?lab=binary-planet-lab')).toBe('binary-planet-lab');
    expect(labFromSearch('?x=1&lab=gravity-assist-heliocentric')).toBe(
      'gravity-assist-heliocentric'
    );
    expect(labFromSearch('')).toBeNull();
    expect(labFromSearch('?lab=constructor')).toBeNull();
    expect(labFromSearch('?lab=nope')).toBeNull();
  });
});

describe('every laboratory states a question and what to look for, in both languages', () => {
  test.each(LABS)('%s', scenario => {
    for (const kind of ['question', 'look']) {
      const id = `exp.${kind}.${scenario}`;
      expect(EN_EXPERIMENTS[id]).toMatch(/\S{3}/);
      expect(ES_EXPERIMENTS[id]).toMatch(/\S{3}/);
      expect(ES_EXPERIMENTS[id]).not.toBe(EN_EXPERIMENTS[id]);
    }
    expect(EN_EXPERIMENTS[`exp.question.${scenario}`]).toMatch(/\?$/);
    expect(ES_EXPERIMENTS[`exp.question.${scenario}`]).toMatch(/^¿.*\?$/);
  });

  test('a question states no number', () => {
    // The look-for lines say what to read, never how it comes out.
    for (const lang of [EN_EXPERIMENTS, ES_EXPERIMENTS])
      for (const scenario of LABS)
        expect(lang[`exp.question.${scenario}`]).not.toMatch(/\d/);
  });

  test('the Library summary of each laboratory is its question', () => {
    const library = JSON.parse(
      readFileSync(path.join(REPO, 'library/library.json'), 'utf8')
    );
    for (const scenario of LABS) {
      const entry = library.entries.find(
        e => e.id === `experiment:${scenario}`
      );
      expect(entry.summary).toEqual({
        en: EN_EXPERIMENTS[`exp.question.${scenario}`],
        es: ES_EXPERIMENTS[`exp.question.${scenario}`],
      });
    }
  });
});
