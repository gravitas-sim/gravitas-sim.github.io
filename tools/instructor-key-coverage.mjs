#!/usr/bin/env node
// =============================================================================
// The instructor key coverage of the steps revised since the task-change
// contract
// -----------------------------------------------------------------------------
// For every lesson step that was added, revised under a new id (the successor
// of a `retired` entry) or reworded since the baseline commit, and for every
// guide step of the 3-D lab, the mission lab and the Observatory, this records
// what the instructor's key holds: the depths it prints at, the rule a marker
// applies, what the step assesses, the misconception ids its feedback covers,
// the rubric of a written answer, and what is still open. docs/instructor-key-
// coverage.json is that record; the counts in INSTRUCTOR_MATERIALS.md are read
// from it, never typed.
//
//   node tools/instructor-key-coverage.mjs --write [--base <sha>]
//       the set of steps is found from git (the baseline's lessons against the
//       tree's), then every fact is worked out from the lesson sources
//   node tools/instructor-key-coverage.mjs --check
//       every fact again from the sources, for the pinned set; exits 1 on a
//       difference (tests/instructorKeyCoverage.test.js holds the same)
//
// Nothing here builds the instructor bundle or reads its passphrase.
// =============================================================================

import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, symlinkSync } from 'node:fs';
import { writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import process from 'node:process';
import { entryFor } from '../js/answerKey.js';
import { assessedLine } from '../js/assignments/assessed.js';
import { expectationsFor } from '../js/instructorExpectations.js';
import { criteriaOf } from '../js/rubric.js';
import { INVESTIGATIONS } from '../js/data/investigations.js';
import { withAllDepths } from '../js/investigations/depthAll.js';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const RECORD = join(ROOT, 'docs/instructor-key-coverage.json');
export const FORMAT = 'gravitas.instructor-key-coverage/1';
export const DEFAULT_BASE = '614298d0';

const LEVELS = ['core', 'quantitative', 'advanced'];

/** The depths whose key prints a step: its own and every deeper one. */
const depthsPrinted = step =>
  LEVELS.slice(Math.max(0, LEVELS.indexOf(step.depth || 'core')));

/**
 * What the key holds for one lesson step, worked out from the sources the
 * instructor build reads.
 */
export async function factsOf(lesson, step, index, tools) {
  const { entryFor, assessedLine, expectationsFor, criteriaOf } = tools;
  const e = entryFor(step, index);
  const expectation = Boolean(expectationsFor(lesson)[step.sid]);
  const assessed = assessedLine(step, lesson.id, 'en');
  const kind = `${step.type}/${step.kind || '-'}`;
  const mistakes = (e.mistakes || []).map(m => m.id);
  let rule = 'none';
  if (step.type === 'measure')
    rule = e.plan ? 'plan' : expectation ? 'expectation' : 'none';
  else if (step.kind === 'numeric')
    rule = e.answerFormula !== undefined ? 'formula' : 'value-and-range';
  else if (step.kind === 'estimate') rule = 'held-estimate';
  else if (step.kind === 'choice' || step.type === 'predict') rule = 'option';
  else if (step.kind === 'short') rule = e.rubric ? 'rubric' : 'none';
  else if (step.type === 'read') rule = 'text';
  const open = [];
  if (step.type === 'measure' && rule === 'none') open.push('no-rule');
  if (step.kind === 'short' && !e.rubric && !e.reflect) open.push('no-rubric');
  if (step.kind === 'numeric' && !mistakes.length)
    open.push('numeric-without-misconception');
  if (assessed.assesses === null) open.push('assesses-not-recorded');
  return {
    kind,
    depths: depthsPrinted(step),
    rule,
    assesses: assessed.assesses,
    marking: assessed.marking,
    decides: Boolean(step.decides),
    misconceptions: mistakes,
    feedbackClasses: (e.feedback || []).map(f => f.class),
    criteria: criteriaOf({ rubricCriteria: e.criteria }).length,
    open,
  };
}

const TOOLS = { entryFor, assessedLine, expectationsFor, criteriaOf };

async function lessons(root) {
  if (root === ROOT) return INVESTIGATIONS.map(withAllDepths);
  const base = pathToFileURL(`${root}/`).href;
  const inv = await import(`${base}js/data/investigations.js`);
  const depth = await import(`${base}js/investigations/depthAll.js`);
  return inv.INVESTIGATIONS.map(depth.withAllDepths);
}

const fingerprint = s =>
  JSON.stringify([
    s.title,
    s.prompt,
    s.body,
    s.answer,
    s.options,
    s.tolerance,
    s.unit,
    s.rubric,
  ]);

/** The pinned set: added, successor, reworded, from the baseline's lessons. */
async function pinSet(baseSha) {
  const dir = mkdtempSync(join(tmpdir(), 'key-coverage-'));
  try {
    execFileSync(
      'sh',
      [
        '-c',
        `git -C "${ROOT}" archive ${baseSha} js package.json | tar -x -C "${dir}"`,
      ],
      { stdio: 'inherit' }
    );
    symlinkSync(join(ROOT, 'node_modules'), join(dir, 'node_modules'));
    const before = new Map(
      (await lessons(dir)).map(l => [
        l.id,
        new Map(l.steps.map(s => [s.sid, fingerprint(s)])),
      ])
    );
    const pinned = {};
    for (const l of await lessons(ROOT)) {
      const was = before.get(l.id);
      if (!was) continue;
      const successors = new Set(
        Object.values(l.retired || {})
          .map(r => r.to)
          .filter(Boolean)
      );
      for (const s of l.steps) {
        const old = was.get(s.sid);
        const tag = !old
          ? successors.has(s.sid)
            ? 'revised'
            : 'added'
          : old !== fingerprint(s)
            ? 'reworded'
            : null;
        if (tag) (pinned[l.id] ??= {})[s.sid] = tag;
      }
    }
    return pinned;
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

const count = (rows, f) => rows.filter(f).length;

/** Every guide step on the advanced path, from the committed keys. */
async function guideFacts() {
  const out = {};
  const suites = [
    [
      'lab3d',
      '../js/data/lab3dAnswerKey.js',
      'LAB3D_KEY',
      '../js/lab3dGuideDocs.js',
    ],
    [
      'mission',
      '../js/data/missionLabKey.js',
      'MISSION_LAB_KEY',
      '../js/missionLabDocs.js',
    ],
    [
      'exoplanet',
      '../js/data/exoplanetAnswerKey.js',
      'EXOPLANET_KEY',
      '../js/exoplanetGuideDocs.js',
    ],
    [
      'populations',
      '../js/data/populationsAnswerKey.js',
      'POPULATIONS_KEY',
      '../js/populationsGuideDocs.js',
    ],
  ];
  for (const [name, keyFile, keyName, docsFile] of suites) {
    const rows = (await import(keyFile))[keyName].filter(
      r => r.path === 'advanced'
    );
    const docs = (await import(docsFile)).DOCS;
    const explain = rows.filter(r => r.kind === 'explain');
    out[name] = {
      steps: rows.length,
      byKind: Object.fromEntries(
        [...new Set(rows.map(r => r.kind))]
          .sort()
          .map(k => [k, count(rows, r => r.kind === k)])
      ),
      // A prediction is recorded and never marked; an answer reads as its
      // reference value and tolerance, which the page applies to the student's
      // own reading.
      predictions: count(rows, r => r.kind === 'choose' && r.expected === null),
      answersWithTolerance: count(rows, r => r.tolerance !== undefined),
      reflections: explain.length,
      reflectionsWithRubric: count(
        explain,
        r =>
          docs.rubrics?.[`${r.guide}.${r.step}`] ||
          docs.messages?.[`gd.${r.guide}.${r.step}.rubric`]
      ),
    };
  }
  return out;
}

/** The facts for the pinned set, from the tree. */
export async function build(pinned) {
  const tools = TOOLS;
  const rows = [];
  for (const l of await lessons(ROOT)) {
    for (const [index, s] of l.steps.entries()) {
      const tag = pinned[l.id]?.[s.sid];
      if (!tag) continue;
      rows.push({
        lesson: l.id,
        step: s.sid,
        tag,
        ...(await factsOf(l, s, index, tools)),
      });
    }
  }
  const withCriteria = (await lessons(ROOT))
    .filter(l => l.steps.some(s => s.rubricCriteria))
    .map(l => l.id)
    .sort();
  const revisedLessons = [...new Set(rows.map(r => r.lesson))].sort();
  const openOf = tag => rows.filter(r => r.open.includes(tag));
  return {
    format: FORMAT,
    base: pinned.__base ?? DEFAULT_BASE,
    summary: {
      steps: rows.length,
      lessons: revisedLessons.length,
      byTag: Object.fromEntries(
        ['added', 'revised', 'reworded'].map(t => [
          t,
          count(rows, r => r.tag === t),
        ])
      ),
      byKind: Object.fromEntries(
        [...new Set(rows.map(r => r.kind))]
          .sort()
          .map(k => [k, count(rows, r => r.kind === k)])
      ),
      byRule: Object.fromEntries(
        [...new Set(rows.map(r => r.rule))]
          .sort()
          .map(k => [k, count(rows, r => r.rule === k)])
      ),
      decidesNamed: count(rows, r => r.decides),
      withMisconceptions: count(rows, r => r.misconceptions.length),
      writtenAnswers: count(rows, r => r.kind === 'question/short'),
      writtenWithRubric: count(
        rows,
        r => r.kind === 'question/short' && r.rule === 'rubric'
      ),
      open: Object.fromEntries(
        [
          'no-rule',
          'no-rubric',
          'numeric-without-misconception',
          'assesses-not-recorded',
        ].map(t => [t, openOf(t).length])
      ),
    },
    // Lessons that carry a criteria table at this commit; the rest keep their
    // one-sentence rubric.
    criteriaTables: {
      lessons: withCriteria,
      revisedWithWrittenAnswerAndNoTable: revisedLessons.filter(
        id =>
          rows.some(r => r.lesson === id && r.kind === 'question/short') &&
          !withCriteria.includes(id)
      ),
    },
    guides: await guideFacts(),
    rows,
  };
}

export function readRecord() {
  return JSON.parse(readFileSync(RECORD, 'utf8'));
}

/** The pinned set held by a record. */
export const pinnedOf = record => {
  const pinned = {};
  for (const r of record.rows) (pinned[r.lesson] ??= {})[r.step] = r.tag;
  pinned.__base = record.base;
  return pinned;
};

async function main() {
  const args = process.argv.slice(2);
  const prettier = await import('prettier');
  const fmt = async rec =>
    prettier.format(JSON.stringify(rec), { parser: 'json' });
  if (args.includes('--write')) {
    const at = args.indexOf('--base');
    const base = at >= 0 ? args[at + 1] : DEFAULT_BASE;
    const pinned = await pinSet(base);
    pinned.__base = base;
    const rec = await build(pinned);
    writeFileSync(RECORD, await fmt(rec));
    process.stdout.write(
      `Wrote docs/instructor-key-coverage.json: ${rec.rows.length} steps.\n`
    );
    return;
  }
  const recorded = readRecord();
  const now = await build(pinnedOf(recorded));
  if ((await fmt(now)) !== (await fmt(recorded))) {
    process.stderr.write(
      'docs/instructor-key-coverage.json is stale: run node tools/instructor-key-coverage.mjs --write\n'
    );
    process.exit(1);
  }
  process.stdout.write(
    `Key coverage record is current: ${recorded.rows.length} steps.\n`
  );
}

if (
  process.argv[1] &&
  pathToFileURL(process.argv[1]).href === import.meta.url
) {
  await main();
}
