#!/usr/bin/env node
// =============================================================================
// Splitting the Jest run into shards of equal duration, and putting it back
// -----------------------------------------------------------------------------
// One CI job ran every Jest suite, about 1,100 seconds of a 1,300-second job,
// and on a slow runner it passed the thirty-minute limit (D-CI-08). The run is
// now split across `jest` matrix jobs and put back together by `jest-report`.
//
// Jest's own `--shard=i/n` splits the list of files into n runs of equal FILE
// COUNT, by file size. The files are not alike: tests/detection.test.js alone
// is more than the whole of a hundred small ones. So the split is by measured
// DURATION instead, the way tools/e2e-shards.mjs splits the browser suite:
//
//   the listing    the suites Jest would run (the sequencer is handed it)
//   the timings    tools/jest-timings.json, seconds per suite from a full run
//                  with four workers, which is what a CI runner has
//
// The listing decides WHAT runs; the timings only decide WHERE. A suite the
// timings have never seen is still planned, at the median of the suites they
// have, so a new suite can make a shard slower than predicted and can never
// make itself disappear. Every shard computes the same plan from the same two
// inputs, so no job hands a plan to another: tools/jest-sequencer.mjs calls
// planShards() from Jest's own `--shard` hook.
//
// The plan is a longest-first assignment: each suite, slowest first, goes to
// the shard with the least summed suite time so far, so every shard gets a
// share of the heavy suites and of the light ones. The predicted wall time of
// a shard (four workers, slowest suites started first, as the sequencer orders
// them) is reported beside it and is not what is balanced; see planShards. Nothing is
// pinned: the physics validation suite (tests/physicsValidation.test.js, which
// runs tools/validate-physics.mjs and writes the report the documentation step
// reads) lands where the balance puts it, so it is a suite among the others
// and not the last one to start.
//
// What stands between the plan and a silent gap
// -----------------------------------------------------------------------------
// A shard that is lost, run twice, or planned wrongly would leave the counts
// short or double and a suite unrun with nothing red. `merge`, run by the
// `jest-report` job over every shard's report, refuses unless
//
//   a report is present for every shard from 1 to n, and no other;
//   every suite Jest lists is in exactly one report, and no report names a
//   suite Jest does not list;
//   exactly one report carries the physics validation report.
//
// It then writes one report in Jest's own `--json` shape whose totals are the
// SUM over the shards, which is what tools/observability.mjs jest-summary and
// tools/docs-facts.mjs read, and which equals what one full run reports
// (tests/jestShards.test.js proves the sums and the partition; the pull request
// that introduced this compared the whole suite once against the shards once).
//
//   node tools/jest-shards.mjs preview --of 3
//   node tools/jest-shards.mjs merge --of 3 --dir shard-reports \
//        --out .facts/jest.json --physics-out .facts/physics.json
//   node tools/jest-shards.mjs record report.json
//
// `--root <dir>` names the checkout a report was written in, for a report
// downloaded from CI and read somewhere else.
// =============================================================================

import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const TIMINGS_FILE = path.join(REPO, 'tools', 'jest-timings.json');

/** Workers per shard: jest.config.js gives CI all four cores of a runner. */
export const WORKERS = 4;

/**
 * A suite's path as the plan and the timings spell it.
 *
 * @param {string} file - An absolute path, or one already relative
 * @param {string} [root] - The repository root
 * @returns {string} Relative to the root, with forward slashes
 */
export function relativeSuite(file, root = REPO) {
  const rel = path.isAbsolute(file) ? path.relative(root, file) : file;
  return rel.split(path.sep).join('/');
}

/**
 * The timings file, read.
 *
 * @param {string} [file] - Where it is
 * @returns {Record<string, number>} Seconds per suite, by relative path
 */
export function readTimings(file = TIMINGS_FILE) {
  if (!existsSync(file)) return {};
  return JSON.parse(readFileSync(file, 'utf8')).suites || {};
}

/**
 * The median of the timings: what a suite the timings have not seen costs.
 *
 * @param {Record<string, number>} timings - Seconds per suite
 * @returns {number} Seconds, or 1 when there are no timings at all
 */
export function medianSeconds(timings) {
  const values = Object.values(timings).sort((a, b) => a - b);
  if (!values.length) return 1;
  const mid = values.length >> 1;
  return values.length % 2 ? values[mid] : (values[mid - 1] + values[mid]) / 2;
}

/**
 * How long a shard takes: the suites handed out slowest first to whichever of
 * the workers is free first, which is what the sequencer and Jest do.
 *
 * @param {number[]} seconds - Each suite's seconds
 * @param {number} [workers] - Workers
 * @returns {number} Seconds until the last suite finishes
 */
export function shardSpan(seconds, workers = WORKERS) {
  const free = new Array(workers).fill(0);
  for (const s of [...seconds].sort((a, b) => b - a)) {
    let k = 0;
    for (let i = 1; i < free.length; i++) if (free[i] < free[k]) k = i;
    free[k] += s;
  }
  return Math.max(...free);
}

/**
 * Plan the shards: which suites each one runs.
 *
 * Deterministic: the same files and timings give the same plan in every job.
 *
 * @param {string[]} files - Every suite, relative
 * @param {Record<string, number>} timings - Seconds per suite
 * @param {number} count - How many shards
 * @param {number} [workers] - Workers per shard
 * @returns {Array<{files: string[], seconds: number[], span: number, work: number}>}
 *   One entry per shard: its suites, their seconds, its predicted wall time
 *   and its summed suite time
 */
export function planShards(files, timings, count, workers = WORKERS) {
  if (!Number.isInteger(count) || count < 1) {
    throw new Error(`The shard count must be a whole number, got ${count}.`);
  }
  const fallback = medianSeconds(timings);
  const secondsOf = f => (Number.isFinite(timings[f]) ? timings[f] : fallback);
  const order = [...new Set(files)].sort(
    (a, b) => secondsOf(b) - secondsOf(a) || (a < b ? -1 : 1)
  );
  const shards = Array.from({ length: count }, () => ({
    files: [],
    seconds: [],
    span: 0,
    work: 0,
  }));
  for (const f of order) {
    const s = secondsOf(f);
    // The shard with the least work so far; then the one that would finish
    // soonest; then the earlier one, so a tie is never decided by chance.
    // Balancing the SUM of suite time, not a simulated wall time, is
    // deliberate. The heavy suites start child processes and compete for the
    // runner's four cores, so a suite takes longer beside other heavy ones
    // (physics validation took 223 s among a mixed shard and 335 s among
    // heavy ones, in two CI runs). A plan that balanced simulated wall time
    // put every heavy suite in two shards and every light one in the third;
    // balancing the sum gives each shard a share of both.
    let best = null;
    let bestSpan = 0;
    for (const shard of shards) {
      const span = shardSpan([...shard.seconds, s], workers);
      if (
        best === null ||
        shard.work < best.work ||
        (shard.work === best.work && span < bestSpan)
      ) {
        best = shard;
        bestSpan = span;
      }
    }
    best.files.push(f);
    best.seconds.push(s);
    best.span = bestSpan;
    best.work += s;
  }
  for (const shard of shards) {
    // Keep each shard's list in the order it will run in.
    const paired = shard.files
      .map((f, i) => [f, shard.seconds[i]])
      .sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1));
    shard.files = paired.map(p => p[0]);
    shard.seconds = paired.map(p => p[1]);
  }
  return shards;
}

/**
 * Every suite Jest would run, asked of Jest.
 *
 * @param {string} [root] - The repository root
 * @returns {string[]} Relative paths, sorted
 */
export function listSuites(root = REPO) {
  const out = execFileSync('npx', ['jest', '--listTests', '--json'], {
    cwd: root,
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
    env: { ...process.env, NODE_OPTIONS: '--experimental-vm-modules' },
    stdio: ['ignore', 'pipe', 'ignore'],
  });
  return JSON.parse(out)
    .map(f => relativeSuite(f, root))
    .sort();
}

/** The numeric totals of a Jest `--json` report that add up across shards. */
const SUMMED = [
  'numFailedTestSuites',
  'numFailedTests',
  'numPassedTestSuites',
  'numPassedTests',
  'numPendingTestSuites',
  'numPendingTests',
  'numRuntimeErrorTestSuites',
  'numTodoTests',
  'numTotalTestSuites',
  'numTotalTests',
];

/**
 * A suite's seconds in a Jest report.
 *
 * @param {object} result - One entry of a report's testResults
 * @returns {number} Seconds, 0 when the report has no timing for it
 */
function suiteSeconds(result) {
  // The `--json` reporter gives each suite its start and end in milliseconds.
  if (Number.isFinite(result.startTime) && Number.isFinite(result.endTime)) {
    return (result.endTime - result.startTime) / 1000;
  }
  return 0;
}

/**
 * Put the shards' reports back together, or say what is wrong with them.
 *
 * @param {Array<{shard: number, report: object, physics: ?object}>} parts
 *   One per shard report found
 * @param {{of: number, listed: string[], root?: string}} expect - How many
 *   shards there should be and every suite Jest lists
 * @returns {{merged: ?object, physics: ?object, problems: string[],
 *   shards: Array<{shard: number, suites: number, tests: number, seconds: number}>}}
 *   The report in Jest's own shape, the one physics report, the problems
 *   (merged is null when there are any structural ones) and a line per shard
 */
export function mergeReports(parts, { of, listed, root = REPO }) {
  const problems = [];
  const byShard = new Map();
  for (const part of parts) {
    if (byShard.has(part.shard)) {
      problems.push(`shard ${part.shard} has more than one report`);
    }
    byShard.set(part.shard, part);
  }
  for (let i = 1; i <= of; i++) {
    if (!byShard.has(i)) problems.push(`shard ${i} of ${of} left no report`);
  }
  for (const n of byShard.keys()) {
    if (!Number.isInteger(n) || n < 1 || n > of) {
      problems.push(`a report names shard ${n}, outside 1 to ${of}`);
    }
  }

  const seen = new Map();
  const shards = [];
  for (const [n, { report }] of [...byShard].sort((a, b) => a[0] - b[0])) {
    let seconds = 0;
    for (const r of report.testResults || []) {
      const file = relativeSuite(r.name, root);
      if (seen.has(file)) {
        problems.push(
          `${file} ran in shard ${seen.get(file)} and again in shard ${n}`
        );
      } else {
        seen.set(file, n);
      }
      seconds += suiteSeconds(r);
    }
    shards.push({
      shard: n,
      suites: report.numTotalTestSuites,
      tests: report.numTotalTests,
      seconds: Math.round(seconds),
    });
  }
  const listedSet = new Set(listed);
  for (const f of listed) {
    if (!seen.has(f)) problems.push(`${f} is listed and ran in no shard`);
  }
  for (const f of seen.keys()) {
    if (!listedSet.has(f)) problems.push(`${f} ran but Jest does not list it`);
  }

  const withPhysics = parts.filter(p => p.physics);
  if (withPhysics.length !== 1) {
    problems.push(
      `${withPhysics.length} shards carry the physics report; exactly one must` +
        (withPhysics.length
          ? ` (shards ${withPhysics.map(p => p.shard).join(', ')})`
          : '')
    );
  }
  const physics = withPhysics.length === 1 ? withPhysics[0].physics : null;

  if (problems.length) return { merged: null, physics, problems, shards };

  const ordered = [...byShard.values()].sort((a, b) => a.shard - b.shard);
  const merged = {};
  for (const key of SUMMED) {
    merged[key] = ordered.reduce((n, p) => n + (p.report[key] || 0), 0);
  }
  merged.numTotalTestSuites = seen.size;
  merged.success = ordered.every(p => p.report.success === true);
  merged.wasInterrupted = ordered.some(p => p.report.wasInterrupted === true);
  merged.startTime = Math.min(...ordered.map(p => p.report.startTime));
  merged.testResults = ordered.flatMap(p => p.report.testResults);
  merged.openHandles = ordered.flatMap(p => p.report.openHandles || []);
  merged.gravitasShards = shards;
  return { merged, physics, problems, shards };
}

/**
 * Read every shard's report out of the directory download-artifact filled.
 *
 * @param {string} dir - Holds one `jest-report-<n>` folder per shard
 * @param {number} of - How many shards there should be
 * @returns {Array<{shard: number, report: object, physics: ?object}>} Parts
 */
export function readParts(dir, of) {
  const parts = [];
  // One past `of`, so a stray extra folder is found and reported.
  for (let n = 1; n <= of + 1; n++) {
    const base = path.join(dir, `jest-report-${n}`);
    const reportFile = path.join(base, 'jest.json');
    if (!existsSync(reportFile)) continue;
    const physicsFile = path.join(base, 'physics.json');
    parts.push({
      shard: n,
      report: JSON.parse(readFileSync(reportFile, 'utf8')),
      physics: existsSync(physicsFile)
        ? JSON.parse(readFileSync(physicsFile, 'utf8'))
        : null,
    });
  }
  return parts;
}

/**
 * Write the timings from a report: each suite's seconds, to a tenth.
 *
 * @param {object} report - A Jest `--json` report
 * @param {{root?: string, file?: string}} [options]
 * @returns {object} What was written
 */
export function recordTimings(report, options = {}) {
  const root = options.root || REPO;
  const suites = {};
  for (const r of report.testResults || []) {
    suites[relativeSuite(r.name, root)] = Math.round(suiteSeconds(r) * 10) / 10;
  }
  const sorted = Object.fromEntries(
    Object.entries(suites).sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1))
  );
  const out = {
    schema: 'gravitas.jest-timings/1',
    note:
      'Seconds per suite from one full run with four workers (a CI runner). ' +
      'They decide only which shard a suite goes to; the listing decides what ' +
      'runs. Refresh with: node tools/jest-shards.mjs record <jest --json report>.',
    suites: sorted,
  };
  writeFileSync(
    options.file || TIMINGS_FILE,
    JSON.stringify(out, null, 2) + '\n'
  );
  return out;
}

const option = (argv, name) => {
  const i = argv.indexOf(name);
  return i >= 0 ? argv[i + 1] : undefined;
};

function main(argv) {
  const [command, ...rest] = argv;
  const of = Number(option(rest, '--of'));
  if (command === 'preview') {
    const files = listSuites();
    const plan = planShards(files, readTimings(), of);
    for (const [i, s] of plan.entries()) {
      console.log(
        `shard ${i + 1}/${of}: ${String(s.files.length).padStart(3)} suites, ` +
          `${Math.round(s.work)} s of work, about ${Math.round(s.span)} s with ${WORKERS} workers`
      );
    }
    return 0;
  }
  if (command === 'merge') {
    const dir = option(rest, '--dir');
    const out = option(rest, '--out');
    const physicsOut = option(rest, '--physics-out');
    if (!Number.isInteger(of) || of < 1 || !dir || !out || !physicsOut) {
      console.error(
        'Usage: merge --of <n> --dir <dir> --out <file> --physics-out <file>'
      );
      return 2;
    }
    const { merged, physics, problems, shards } = mergeReports(
      readParts(dir, of),
      { of, listed: listSuites(), root: option(rest, '--root') || REPO }
    );
    for (const s of shards) {
      console.log(
        `shard ${s.shard}/${of}: ${s.suites} suites, ${s.tests} tests, ${s.seconds} s of suite time`
      );
    }
    if (problems.length) {
      for (const p of problems) console.error(`::error::${p}`);
      return 1;
    }
    mkdirSync(path.dirname(path.resolve(out)), { recursive: true });
    writeFileSync(out, JSON.stringify(merged));
    writeFileSync(physicsOut, JSON.stringify(physics));
    console.log(
      `${of} shards, ${merged.numTotalTestSuites} suites, ${merged.numTotalTests} tests: ` +
        'every listed suite ran in exactly one shard.'
    );
    return 0;
  }
  if (command === 'record') {
    const file = rest.find(a => !a.startsWith('--'));
    if (!file) {
      console.error('Usage: record <jest --json report> [--root <dir>]');
      return 2;
    }
    const out = recordTimings(JSON.parse(readFileSync(file, 'utf8')), {
      root: option(rest, '--root') || REPO,
    });
    console.log(`Recorded ${Object.keys(out.suites).length} suites.`);
    return 0;
  }
  console.error('Use preview, merge or record.');
  return 2;
}

if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  process.exit(main(process.argv.slice(2)));
}
