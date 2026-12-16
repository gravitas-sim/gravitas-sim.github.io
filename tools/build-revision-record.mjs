#!/usr/bin/env node
// =============================================================================
// The revision record: what changed in each investigation since the baseline
// -----------------------------------------------------------------------------
// One JSON, docs/revision-record.json, read by the instructor's change guide
// (js/instructorChangeGuide.js). It is worked out from the lessons and guides
// themselves, never typed per investigation:
//
//   - every `retired` map (the task-change contract) of a lesson and of a
//     guide of the 3-D lab, the mission lab and the Observatory: the old step
//     id, its successor or none, the version, and the task the old step set;
//   - the baseline's lessons and guides, read from git at the pinned commit:
//     the time band before, the depths before, the steps added or removed, the
//     steps reworded in place and the steps whose instrument or scene setup
//     changed;
//   - the consolidation record (js/data/retiredInvestigations.js) and the
//     sequence renames (js/data/sequenceAliases.js);
//   - the Library's sequence order (library/library.json).
//
//   node tools/build-revision-record.mjs --write [--base <sha>]
//       reads the baseline from git and writes the record
//   node tools/build-revision-record.mjs --check
//       works the record out again from the tree and the recorded baseline's
//       facts; exits 1 on a difference (tests/revisionRecord.test.js)
//
// Nothing here builds the instructor bundle or reads its passphrase.
// =============================================================================

import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import {
  existsSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import process from 'node:process';
import { INVESTIGATIONS } from '../js/data/investigations.js';
import { withAllDepths } from '../js/investigations/depthAll.js';
import { plainText } from '../js/answerKey.js';
import { RETIRED_INVESTIGATIONS } from '../js/data/retiredInvestigations.js';
import { RETIRED_INVESTIGATION_WORDS } from '../js/data/retiredInvestigationWords.js';
import { SEQUENCE_ALIASES } from '../js/data/sequenceAliases.js';
import { ACTIVITIES } from '../js/data/activities.js';
import { GUIDES as LAB3D } from '../js/lab3d/guides/curriculum.js';
import { GUIDES as MISSION } from '../js/mission/lab/curriculum.js';
import { GUIDES as EXOPLANET } from '../js/observatory/guides/exoplanet.js';
import { GUIDES as POPULATIONS } from '../js/observatory/guides/populations.js';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const RECORD = join(ROOT, 'docs/revision-record.json');
export const FORMAT = 'gravitas.revision-record/1';
/** The baseline the key coverage record already pins. */
export const DEFAULT_BASE = '614298d0';

/** The four suites of guided investigations, by the title their documents carry. */
export const SUITES = [
  { id: 'lab3d', title: 'Orbits in Three Dimensions', guides: LAB3D },
  { id: 'mission', title: 'A Mission to Mars', guides: MISSION },
  { id: 'exoplanet', title: 'The Exoplanet Observatory', guides: EXOPLANET },
  {
    id: 'populations',
    title: 'Stars and Their Populations',
    guides: POPULATIONS,
  },
];

const SUITE_FILES = {
  lab3d: ['js/lab3d/guides/curriculum.js'],
  mission: ['js/mission/lab/curriculum.js'],
  exoplanet: ['js/observatory/guides/exoplanet.js'],
  populations: ['js/observatory/guides/populations.js'],
};

const LEVELS = ['core', 'quantitative', 'advanced'];

/** What a student reads of a step as the task: the words the reader sees. */
const hash = text => createHash('sha1').update(text).digest('hex').slice(0, 8);

const fingerprint = s =>
  hash(
    JSON.stringify([
      s.title,
      s.prompt,
      s.body,
      s.answer,
      s.options,
      s.tolerance,
      s.unit,
      s.rubric,
    ])
  );

/** Instrument and scene setup of a lesson step, as the page applies it. */
const setupOf = s =>
  hash(
    JSON.stringify(
      [s.bind ?? null, s.setup ?? null, s.tool ?? null, s.canvas ?? null],
      (k, v) => (typeof v === 'function' ? String(v) : v)
    )
  );

const plain = v => (v == null ? '' : plainText(v));

/** The depths a lesson's own steps print at. */
const depthsOf = l => {
  const set = new Set(l.steps.map(s => s.depth || 'core'));
  return LEVELS.filter(d => set.has(d));
};

/** Lesson facts from one tree's lesson, in the shape the diff reads. */
function lessonFacts(l) {
  return {
    duration: l.duration ?? null,
    depths: depthsOf(l),
    steps: new Map(
      l.steps.map(s => [s.sid, { f: fingerprint(s), setup: setupOf(s) }])
    ),
  };
}

/** Guide facts from one tree's guide. */
function guideFacts(g) {
  return {
    minutes: g.minutes ?? null,
    depths: g.depths ?? null,
    steps: new Map((g.steps ?? []).map(s => [s.id, { f: '', setup: '' }])),
  };
}

async function baselineTree(baseSha) {
  const dir = mkdtempSync(join(tmpdir(), 'revision-record-'));
  execFileSync(
    'sh',
    [
      '-c',
      `git -C "${ROOT}" archive ${baseSha} js package.json | tar -x -C "${dir}"`,
    ],
    { stdio: 'inherit' }
  );
  symlinkSync(join(ROOT, 'node_modules'), join(dir, 'node_modules'));
  return dir;
}

/** The baseline's facts per lesson id and per suite/guide id (null when absent). */
async function baselineFacts(baseSha) {
  const dir = await baselineTree(baseSha);
  try {
    const url = `${pathToFileURL(`${dir}/`).href}`;
    const inv = await import(`${url}js/data/investigations.js`);
    const depth = await import(`${url}js/investigations/depthAll.js`);
    const lessons = {};
    for (const l of inv.INVESTIGATIONS.map(depth.withAllDepths))
      lessons[l.id] = lessonFacts(l);
    const guides = {};
    for (const s of SUITES) {
      let list = null;
      try {
        list = (await import(`${url}${SUITE_FILES[s.id][0]}`)).GUIDES;
      } catch {
        list = null;
      }
      for (const g of list ?? []) guides[`${s.id}/${g.id}`] = guideFacts(g);
    }
    return { lessons, guides };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

/** Serialisable form of the baseline's facts, which is what --check compares to. */
const freezeFacts = f => ({
  duration: f.duration ?? null,
  minutes: f.minutes ?? null,
  depths: f.depths ?? null,
  steps: Object.fromEntries(
    [...f.steps].map(([k, v]) => [k, `${v.f}${v.setup}`])
  ),
});

const thaw = f => ({
  ...f,
  steps: new Map(
    Object.entries(f.steps).map(([k, v]) => [
      k,
      { f: v.slice(0, 8), setup: v.slice(8) },
    ])
  ),
});

/** The Library's order: each sequence's entries, then anything unplaced. */
function libraryOrder() {
  const lib = JSON.parse(
    readFileSync(join(ROOT, 'library/library.json'), 'utf8')
  );
  const order = new Map();
  const seqOf = new Map();
  for (const q of lib.sequences)
    for (const entry of q.entries) {
      const id = entry.replace(/^investigation:/, '');
      if (!order.has(id)) {
        order.set(id, order.size);
        seqOf.set(id, { id: q.id, title: q.title.en });
      }
    }
  const titles = lib.sequences.map(q => ({ id: q.id, title: q.title.en }));
  return { order, seqOf, titles };
}

const kindOf = s => (s.type === 'predict' ? 'prediction' : s.type);

/**
 * One investigation's row from the tree and the baseline's facts for it.
 * @returns {object} The row
 */
function rowOf({
  id,
  kind,
  title,
  suite,
  before,
  after,
  retired,
  stepList,
  seq,
}) {
  const steps = new Map(stepList.map(s => [s.id, s]));
  const row = {
    id,
    kind,
    title,
    ...(suite ? { suite } : {}),
    sequence: seq?.id ?? null,
    status: before ? 'existing' : 'new',
    time: {
      before: before ? (before.duration ?? before.minutes ?? null) : null,
      after: after.duration ?? after.minutes ?? null,
    },
    depths: {
      before: before ? (before.depths ?? null) : null,
      after: after.depths ?? null,
    },
    revised: [],
    retired: [],
    added: [],
    removed: [],
    reworded: [],
    setupChanged: [],
  };
  const retiredIds = new Set(Object.keys(retired));
  for (const [old, r] of Object.entries(retired)) {
    const now = r.to ? steps.get(r.to) : null;
    const entry = {
      from: old,
      to: r.to ?? null,
      release: r.release,
      was: plain(r.was?.en),
    };
    if (now) {
      entry.nowTitle = plain(now.title);
      entry.nowKind = now.kind;
      row.revised.push(entry);
    } else row.retired.push(entry);
  }
  const successors = new Set(
    Object.values(retired)
      .map(r => r.to)
      .filter(Boolean)
  );
  if (before) {
    for (const [sid, s] of steps) {
      const old = before.steps.get(sid);
      if (!old) {
        if (!successors.has(sid))
          row.added.push({ id: sid, title: plain(s.title), kind: s.kind });
        continue;
      }
      if (s.f && old.f && s.f !== old.f) row.reworded.push(sid);
      if (s.setup && old.setup && s.setup !== old.setup)
        row.setupChanged.push({
          id: sid,
          title: plain(s.title),
          kind: s.kind,
        });
    }
    for (const sid of before.steps.keys())
      if (!steps.has(sid) && !retiredIds.has(sid))
        row.removed.push({ id: sid });
  }
  for (const k of ['revised', 'retired'])
    row[k].sort((a, b) => a.from.localeCompare(b.from));
  row.added.sort((a, b) => a.id.localeCompare(b.id));
  row.removed.sort((a, b) => a.id.localeCompare(b.id));
  row.reworded.sort();
  row.setupChanged.sort((a, b) => a.id.localeCompare(b.id));
  return row;
}

/**
 * The record from the tree and the baseline's facts.
 * @param {{lessons: object, guides: object}} base - Frozen baseline facts
 * @param {string} baseSha - The pinned commit
 */
export async function build(base, baseSha) {
  const { order, seqOf, titles } = libraryOrder();
  const lessons = INVESTIGATIONS.map(withAllDepths);
  const rows = [];
  for (const l of lessons) {
    rows.push(
      rowOf({
        id: l.id,
        kind: 'investigation',
        title: plain(l.title),
        before: base.lessons[l.id] ? thaw(base.lessons[l.id]) : null,
        after: lessonFacts(l),
        retired: l.retired ?? {},
        stepList: l.steps.map(s => ({
          id: s.sid,
          title: s.title,
          kind: kindOf(s),
          f: fingerprint(s),
          setup: setupOf(s),
        })),
        seq: seqOf.get(l.id),
      })
    );
    const r = rows[rows.length - 1];
    r.movedInto = Object.keys(RETIRED_INVESTIGATIONS)
      .filter(old => RETIRED_INVESTIGATIONS[old].to === l.id)
      .sort();
    r.activities = ACTIVITIES.filter(a => a.lesson === l.id)
      .map(a => a.id)
      .sort();
  }
  rows.sort(
    (a, b) =>
      (order.get(a.id) ?? 1e6) - (order.get(b.id) ?? 1e6) ||
      lessons.findIndex(l => l.id === a.id) -
        lessons.findIndex(l => l.id === b.id)
  );
  const guideRows = [];
  for (const s of SUITES)
    for (const g of s.guides) {
      const key = `${s.id}/${g.id}`;
      const row = rowOf({
        id: g.id,
        kind: 'guide',
        title: g.id,
        suite: s.title,
        before: base.guides[key] ? thaw(base.guides[key]) : null,
        after: guideFacts(g),
        retired: g.retired ?? {},
        stepList: (g.steps ?? []).map(st => ({
          id: st.id,
          title: st.id,
          kind: st.kind,
          f: '',
          setup: '',
        })),
        seq: null,
      });
      row.movedInto = [];
      row.activities = [];
      guideRows.push(row);
    }
  const retiredInvestigations = Object.keys(RETIRED_INVESTIGATIONS)
    .sort()
    .map(id => ({
      id,
      title: plain(RETIRED_INVESTIGATION_WORDS[id]?.title?.en),
      to: RETIRED_INVESTIGATIONS[id].to,
      release: RETIRED_INVESTIGATIONS[id].release,
    }));
  const sequenceRenames = Object.keys(SEQUENCE_ALIASES)
    .sort()
    .map(old => ({ from: old, to: SEQUENCE_ALIASES[old] }));
  return {
    format: FORMAT,
    base: baseSha,
    baseline: {
      lessons: Object.fromEntries(
        Object.entries(base.lessons)
          .sort(([a], [b]) => a.localeCompare(b))
          .map(([k, v]) => [k, v])
      ),
      guides: Object.fromEntries(
        Object.entries(base.guides)
          .sort(([a], [b]) => a.localeCompare(b))
          .map(([k, v]) => [k, v])
      ),
    },
    sequences: titles,
    rows: [...rows, ...guideRows],
    retiredInvestigations,
    sequenceRenames,
  };
}

export function readRecord() {
  return JSON.parse(readFileSync(RECORD, 'utf8'));
}

async function main() {
  const args = process.argv.slice(2);
  const prettier = await import('prettier');
  const fmt = async rec =>
    prettier.format(JSON.stringify(rec), { parser: 'json' });
  if (args.includes('--write')) {
    const at = args.indexOf('--base');
    const sha = at >= 0 ? args[at + 1] : DEFAULT_BASE;
    const facts = await baselineFacts(sha);
    const frozen = {
      lessons: Object.fromEntries(
        Object.entries(facts.lessons).map(([k, v]) => [k, freezeFacts(v)])
      ),
      guides: Object.fromEntries(
        Object.entries(facts.guides).map(([k, v]) => [k, freezeFacts(v)])
      ),
    };
    const rec = await build(frozen, sha);
    writeFileSync(RECORD, await fmt(rec));
    process.stdout.write(
      `Wrote docs/revision-record.json: ${rec.rows.length} rows.\n`
    );
    return;
  }
  if (!existsSync(RECORD)) {
    process.stderr.write('docs/revision-record.json is missing: run --write\n');
    process.exit(1);
  }
  const recorded = readRecord();
  const now = await build(recorded.baseline, recorded.base);
  if ((await fmt(now)) !== (await fmt(recorded))) {
    process.stderr.write(
      'docs/revision-record.json is stale: run node tools/build-revision-record.mjs --write\n'
    );
    process.exit(1);
  }
  process.stdout.write(
    `Revision record is current: ${recorded.rows.length} rows.\n`
  );
}

if (
  process.argv[1] &&
  pathToFileURL(process.argv[1]).href === import.meta.url
) {
  await main();
}
