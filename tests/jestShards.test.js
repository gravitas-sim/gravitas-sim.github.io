// =============================================================================
// The Jest run in three shards, and the report that puts them back (D-CI-08)
// -----------------------------------------------------------------------------
// One CI job ran every suite and passed its limit on a slow runner. The run is
// split into `jest` matrix jobs by measured duration (tools/jest-shards.mjs,
// called from Jest's own --shard hook in tools/jest-sequencer.mjs) and merged
// by `jest-report`. What this file pins is what the split must not lose:
//
//   every suite runs in exactly one shard, whatever the shard count;
//   the plan is the same in every job, and balanced by the recorded durations;
//   the merged report's totals are the sums, so the counts the documentation,
//     the cost record and the observability record read are the full run's;
//   a lost, doubled or unlisted shard or suite, or a physics report that is
//     missing or doubled, is refused rather than summed;
//   the aggregate `ci` job requires the whole matrix and the report job, and
//     treats a skipped or cancelled leg as not passing.
// =============================================================================

import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import yaml from 'js-yaml';
import SlowestFirstSequencer from '../tools/jest-sequencer.mjs';
import {
  mergeReports,
  medianSeconds,
  planShards,
  readTimings,
  shardSpan,
} from '../tools/jest-shards.mjs';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const workflow = yaml.load(
  readFileSync(path.join(REPO, '.github', 'workflows', 'ci.yml'), 'utf8')
);

/** Every suite under tests/, as Jest's testMatch lists them. */
function suitesOnDisk(dir = path.join(REPO, 'tests')) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...suitesOnDisk(full));
    else if (entry.name.endsWith('.test.js')) {
      out.push(path.relative(REPO, full).split(path.sep).join('/'));
    }
  }
  return out.sort();
}

describe('planning the shards', () => {
  const timings = readTimings();
  const files = suitesOnDisk();

  test('the timings name real suites and the listing is not empty', () => {
    expect(files.length).toBeGreaterThan(100);
    const known = Object.keys(timings).filter(f => files.includes(f));
    // Most of what is recorded still exists; a few renames are tolerated, a
    // timings file that matches nothing is not.
    expect(known.length).toBeGreaterThan(files.length * 0.8);
  });

  test.each([1, 2, 3, 4, 5, 6])(
    'with %i shards every suite is in exactly one',
    count => {
      const plan = planShards(files, timings, count);
      expect(plan).toHaveLength(count);
      const all = plan.flatMap(s => s.files);
      expect(all.slice().sort()).toEqual(files);
      expect(new Set(all).size).toBe(all.length);
    }
  );

  test('the same inputs make the same plan, whatever order the files arrive in', () => {
    const a = planShards(files, timings, 3);
    const b = planShards([...files].reverse(), timings, 3);
    expect(b.map(s => s.files)).toEqual(a.map(s => s.files));
  });

  test('three shards are balanced by the recorded durations', () => {
    const plan = planShards(files, timings, 3);
    const spans = plan.map(s => s.span);
    expect(Math.max(...spans) / Math.min(...spans)).toBeLessThan(1.1);
    // And the split is the point: the slowest shard is well under the whole.
    const whole = shardSpan(
      files.map(f => timings[f] ?? medianSeconds(timings))
    );
    expect(Math.max(...spans)).toBeLessThan(whole * 0.45);
  });

  test('every shard gets a share of the heaviest suites, which slow each other down', () => {
    // Two CI runs: the heavy suites (child processes on four cores) took
    // about 50 percent longer beside each other than among light ones, and a
    // plan that balanced simulated wall time put them all in two shards.
    const heavy = Object.entries(timings)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 12)
      .map(([f]) => f);
    const plan = planShards(files, timings, 3);
    for (const shard of plan) {
      const n = heavy.filter(f => shard.files.includes(f)).length;
      expect(n).toBeGreaterThanOrEqual(3);
      expect(n).toBeLessThanOrEqual(5);
    }
    // And the summed suite time, which is what is balanced, is even.
    const work = plan.map(s => s.work);
    expect(Math.max(...work) / Math.min(...work)).toBeLessThan(1.02);
  });

  test('the physics suite is a suite among the others, not pinned and not the last started', () => {
    const plan = planShards(files, timings, 3);
    const physics = 'tests/physicsValidation.test.js';
    const shard = plan.find(s => s.files.includes(physics));
    expect(shard).toBeDefined();
    // It starts among the slowest of its shard's suites, so it is never what
    // is still running when the others have finished.
    expect(shard.files.indexOf(physics)).toBeLessThan(10);
    // And it is in the plan once, so the shard that runs it is the one shard
    // that leaves the physics report.
    expect(plan.filter(s => s.files.includes(physics))).toHaveLength(1);
  });

  test('a suite the timings have never seen is planned at the median, not dropped', () => {
    const plan = planShards([...files, 'tests/brandNew.test.js'], timings, 3);
    const all = plan.flatMap(s => s.files);
    expect(all).toContain('tests/brandNew.test.js');
    expect(all).toHaveLength(files.length + 1);
  });

  test('a shard count that is not a whole number is refused', () => {
    expect(() => planShards(files, timings, 0)).toThrow(/whole number/);
    expect(() => planShards(files, timings, 2.5)).toThrow(/whole number/);
  });
});

describe("Jest's own shard hook, as the sequencer answers it", () => {
  const timings = readTimings();
  const files = suitesOnDisk();
  const tests = files.map(f => ({ path: path.join(REPO, f) }));

  test('the three shards partition what Jest found', () => {
    const sequencer = new SlowestFirstSequencer({});
    const parts = [1, 2, 3].map(i =>
      sequencer.shard(tests, { shardIndex: i, shardCount: 3 })
    );
    const all = parts.flat().map(t => path.relative(REPO, t.path));
    expect(all.slice().sort()).toEqual(files);
    expect(new Set(all).size).toBe(all.length);
    // And each is the plan's shard, so the report job's expectation holds.
    const plan = planShards(files, timings, 3);
    parts.forEach((part, i) => {
      expect(part.map(t => path.relative(REPO, t.path)).sort()).toEqual(
        plan[i].files.slice().sort()
      );
    });
  });
});

describe('putting the shards back together', () => {
  const listed = ['tests/a.test.js', 'tests/b.test.js', 'tests/c.test.js'];

  /** A Jest report for the suites it names, as `--json` writes one. */
  const report = (names, extra = {}) => ({
    numTotalTestSuites: names.length,
    numPassedTestSuites: names.length,
    numFailedTestSuites: 0,
    numPendingTestSuites: 0,
    numRuntimeErrorTestSuites: 0,
    numTotalTests: names.length * 10,
    numPassedTests: names.length * 10,
    numFailedTests: 0,
    numPendingTests: 0,
    numTodoTests: 0,
    success: true,
    startTime: 1000,
    wasInterrupted: false,
    openHandles: [],
    testResults: names.map(n => ({
      name: path.join(REPO, n),
      startTime: 0,
      endTime: 2000,
    })),
    ...extra,
  });
  const physics = { checks: [] };
  const parts = () => [
    { shard: 1, report: report(['tests/a.test.js']), physics: null },
    {
      shard: 2,
      report: report(['tests/b.test.js']),
      physics,
    },
    { shard: 3, report: report(['tests/c.test.js']), physics: null },
  ];
  const merge = p => mergeReports(p, { of: 3, listed });

  test('the totals are the sums, and the physics report is the one that was there', () => {
    const { merged, problems, physics: p } = merge(parts());
    expect(problems).toEqual([]);
    expect(merged.numTotalTestSuites).toBe(3);
    expect(merged.numTotalTests).toBe(30);
    expect(merged.numPassedTests).toBe(30);
    expect(merged.numFailedTests).toBe(0);
    expect(merged.testResults).toHaveLength(3);
    expect(merged.success).toBe(true);
    expect(p).toBe(physics);
  });

  test('a failing test in one shard is in the totals and is not success', () => {
    const p = parts();
    p[0].report = report(['tests/a.test.js'], {
      numFailedTests: 2,
      numPassedTests: 8,
      numFailedTestSuites: 1,
      numPassedTestSuites: 0,
      success: false,
    });
    const { merged } = merge(p);
    expect(merged.numFailedTests).toBe(2);
    expect(merged.numFailedTestSuites).toBe(1);
    expect(merged.success).toBe(false);
  });

  test('the counts read what jest-summary and the documentation read', async () => {
    const { jestCounts } = await import('../tools/observability.mjs');
    const { merged } = merge(parts());
    expect(jestCounts(merged)).toEqual({
      suites: 3,
      suitesFailed: 0,
      tests: 30,
      failed: 0,
      skipped: 0,
    });
  });

  test('a shard that left no report is refused', () => {
    const { merged, problems } = merge(parts().slice(0, 2));
    expect(merged).toBeNull();
    expect(problems).toContain('shard 3 of 3 left no report');
    expect(problems.some(m => /tests\/c\.test\.js is listed/.test(m))).toBe(
      true
    );
  });

  test('a suite that ran twice, or in no shard, or that Jest does not list, is refused', () => {
    const doubled = parts();
    doubled[2].report = report(['tests/b.test.js']);
    const a = merge(doubled);
    expect(a.merged).toBeNull();
    expect(
      a.problems.some(m => /ran in shard 2 and again in shard 3/.test(m))
    ).toBe(true);
    expect(a.problems.some(m => /tests\/c\.test\.js is listed/.test(m))).toBe(
      true
    );

    const extra = parts();
    extra[2].report = report(['tests/c.test.js', 'tests/zzz.test.js']);
    const b = merge(extra);
    expect(b.merged).toBeNull();
    expect(b.problems.some(m => /zzz.*does not list it/.test(m))).toBe(true);
  });

  test('a physics report that is missing or doubled is refused', () => {
    const none = parts();
    none[1].physics = null;
    expect(merge(none).problems.join()).toMatch(/0 shards carry the physics/);
    const two = parts();
    two[0].physics = physics;
    expect(merge(two).problems.join()).toMatch(
      /2 shards carry the physics report; exactly one must \(shards 1, 2\)/
    );
    expect(merge(two).merged).toBeNull();
  });

  test('a report from a shard outside the matrix is refused', () => {
    const p = parts();
    p.push({ shard: 4, report: report([]), physics: null });
    expect(merge(p).problems).toContain(
      'a report names shard 4, outside 1 to 3'
    );
  });
});

describe('the workflow wiring', () => {
  const jest = workflow.jobs.jest;
  const jobs = workflow.jobs;

  test('the matrix is three shards, none of which can cancel the others', () => {
    expect(jest.strategy.matrix.shard).toEqual([1, 2, 3]);
    expect(jest.strategy['fail-fast']).toBe(false);
  });

  test('each shard runs `npm test --shard=i/n` with the matrix, never a literal', () => {
    const step = jest.steps.find(s => s.name === 'Unit and integration tests');
    expect(step.run).toMatch(
      /^npm test -- --shard=\$\{\{ matrix\.shard \}\}\/\$\{\{ strategy\.job-total \}\} --json --outputFile=jest-shard\/jest\.json$/
    );
    // Not every shard needs to leave a physics report, and exactly one does:
    // the variable is set on all of them and only the shard that runs the
    // suite writes it, which jest-report checks.
    expect(step.env.GRAVITAS_PHYSICS_REPORT).toBe('jest-shard/physics.json');
    expect(step.if).toBeUndefined();
    expect(step['continue-on-error']).toBeUndefined();
  });

  test('every shard uploads its report whatever the tests did, under its own name', () => {
    const up = jest.steps.find(s => (s.uses || '').includes('upload-artifact'));
    expect(up.if).toBe('${{ !cancelled() }}');
    expect(up.with.name).toBe('jest-report-${{ matrix.shard }}');
    expect(up.with['if-no-files-found']).toBe('error');
    expect(up['continue-on-error']).toBeUndefined();
  });

  test('the report job waits for every shard and is told how many there are', () => {
    const report = jobs['jest-report'];
    expect(report.needs).toEqual(['jest']);
    const merge = report.steps.find(s =>
      (s.run || '').startsWith('node tools/jest-shards.mjs merge')
    );
    expect(merge).toBeDefined();
    expect(merge.if).toBeUndefined();
    expect(merge.run).toContain(`--of ${jest.strategy.matrix.shard.length} `);
    expect(merge.run).toContain('--out .facts/jest.json');
    expect(merge.run).toContain('--physics-out .facts/physics.json');
    // It reads every shard's artifact, and the downloads cannot be partial.
    const down = report.steps.find(s =>
      (s.uses || '').includes('download-artifact')
    );
    expect(down.with.pattern).toBe('jest-report-*');
    expect(down['continue-on-error']).toBeUndefined();
  });

  test('the documentation counts are checked over the merged reports, once', () => {
    const owners = Object.entries(jobs).filter(([, j]) =>
      (j.steps || []).some(s => s.run === 'npm run docs:check:tests')
    );
    expect(owners.map(([name]) => name)).toEqual(['jest-report']);
    const step = jobs['jest-report'].steps.find(
      s => s.run === 'npm run docs:check:tests'
    );
    expect(step.env.GRAVITAS_FACTS_CACHE).toBe('.facts');
    // After the merge, which writes the files it reads.
    const names = jobs['jest-report'].steps.map(s => s.name || s.uses);
    expect(names.indexOf(step.name)).toBeGreaterThan(
      names.indexOf('Every shard ran, and every suite ran once')
    );
  });

  test('the Jest counts for the cost record are the merged ones', () => {
    const steps = jobs['jest-report'].steps;
    const i = steps.findIndex(s =>
      (s.name || '').startsWith('Keep the Jest counts')
    );
    expect(steps[i].run).toMatch(/jest-summary \.facts\/jest\.json/);
    expect(steps[i + 1].with.name).toBe('jest-counts');
  });

  test('nothing but the Jest job runs the suites, and the cheap checks run once', () => {
    for (const [name, j] of Object.entries(jobs)) {
      const runs = (j.steps || []).filter(s => /^npm test\b/.test(s.run || ''));
      expect({ name, n: runs.length }).toEqual({
        name,
        n: name === 'jest' ? 1 : 0,
      });
    }
    // Lint and formatting stay in one job and are not repeated in the shards.
    for (const cmd of ['npm run lint', 'npm run format:check']) {
      const where = Object.entries(jobs)
        .filter(([, j]) => (j.steps || []).some(s => s.run === cmd))
        .map(([name]) => name);
      expect(where).toEqual(['checks']);
    }
  });

  test('the aggregate waits for the matrix and the report, and a skipped leg is not a pass', () => {
    expect(jobs.ci.needs).toEqual(
      expect.arrayContaining(['checks', 'jest', 'jest-report'])
    );
    const script = jobs.ci.steps[0].run;
    // `require` accepts only 'success'; a matrix with a skipped, cancelled or
    // failed leg has a result that is none of those.
    expect(script).toMatch(/require jest\s+"\$\{\{ needs\.jest\.result \}\}"/);
    expect(script).toMatch(
      /require jest-report\s+"\$\{\{ needs\.jest-report\.result \}\}"/
    );
    expect(script).not.toMatch(/optional jest/);
    // The jobs themselves are not skipped on a pull request that is ready, so
    // a skip can only mean something went wrong.
    expect(jest.if).toBe('${{ !github.event.pull_request.draft }}');
    expect(jobs['jest-report'].if).toBe(
      '${{ !cancelled() && !github.event.pull_request.draft }}'
    );
  });

  test('the limits come from the measured durations, and none is above what it was', () => {
    // 175 s, 527 s and 42 s on the measuring run; the old single job had 30
    // minutes, the browser shards keep theirs.
    expect(jobs.checks['timeout-minutes']).toBe(10);
    expect(jest['timeout-minutes']).toBe(15);
    expect(jobs['jest-report']['timeout-minutes']).toBe(5);
    for (const name of ['checks', 'jest', 'jest-report']) {
      expect(jobs[name]['timeout-minutes']).toBeLessThanOrEqual(30);
    }
  });

  test('the pull-request class reads only the job that runs instructors:check', () => {
    expect(jobs['pr-class'].needs).toEqual(['checks']);
    expect(
      jobs.checks.steps.some(s => s.run === 'npm run instructors:check')
    ).toBe(true);
  });

  test('the cost record still waits for the aggregate and for nothing else', () => {
    expect(jobs['ci-cost'].needs).toEqual(['ci']);
  });
});
