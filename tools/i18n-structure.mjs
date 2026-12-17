#!/usr/bin/env node
// =============================================================================
// Structure diff: does a Spanish step ask what the English step asks?
// -----------------------------------------------------------------------------
// `npm run i18n:check` compares message keys and `i18n:freshness` compares age.
// Neither reads a lesson. This does: for every lesson and depth file that has a
// Spanish source under lesson-text/, and for each step id, it lays the Spanish
// step over the English step and lists every difference in what the step is:
//
//   order     the Spanish steps are not in the English sid order
//   array     an options, hints, fields, misconceptions or checklist list has a
//             different length (a shorter list translates a prefix and leaves
//             the rest in English; a longer list is dropped by the merge)
//   shape     a value is a string in one language and a list or object in the other
//   machinery a key the merge never takes from a shadow (id, field, unit, tool,
//             type, kind, scenario...) is in the Spanish and differs
//   extra     a key the Spanish has and the English step does not
//   markup    the multiset of tags or glossary marks differs, so the Spanish
//             may carry an input, a link or a term the English does not
//   feedback  a numeric-feedback text the English step authors and the Spanish
//             step lacks (the student would read English after a wrong number)
//   untranslated  words in the English step with no Spanish counterpart
//
//   node tools/i18n-structure.mjs                 print the summary
//   node tools/i18n-structure.mjs --details       and every difference
//   node tools/i18n-structure.mjs --check         fail on a difference that is
//                                                 not on the intended list
//   node tools/i18n-structure.mjs --json <file>   write the full record
//
// A difference that is intended is listed in tools/i18n-structure-intended.json
// (a rule by kind and key suffix, or an entry by lesson, step and path) with the reason. Nothing here translates anything: it reads.
// =============================================================================

import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const href = f => pathToFileURL(path.join(ROOT, f)).href;
const INTENDED_FILE = path.join(ROOT, 'tools/i18n-structure-intended.json');

const { STRUCTURAL } = await import(href('js/data/investigations/i18n.js'));
const reg = await import(href('js/data/investigations/registry.js'));
const depthApi = await import(href('js/investigations/depth.js'));

// Strings under these keys name a body, a planet, a compute recipe or a mode: an
// identifier the lesson's own logic reads, or instructor-only text that has its
// own Spanish edition (rubric). They are not words a student reads here.
const IDENT = new Set([
  'want',
  'source',
  'decides',
  'requires',
  'withhold',
  'expect',
  'bind',
  'stage',
  'pauseAt',
  'wedgeOf',
  'compute',
  'rubric',
  'plan',
  'inner',
  'outer',
  'secondary',
  'argument',
  'case',
]);
const isWordKey = k => !STRUCTURAL.has(k) && !IDENT.has(k);
/** Emphasis (em, strong, i, b) is wording; every other tag or mark is structure. */
const tagsOf = s =>
  [...String(s).matchAll(/<\/?([a-z][a-z0-9]*)/gi)]
    .filter(m => !/^<\/?(em|strong|i|b)$/i.test(m[0]))
    .map(m => m[0].toLowerCase())
    .concat([...String(s).matchAll(/\[\[/g)].map(() => '[['))
    .sort()
    .join(' ');

/** Every difference between one English step and its Spanish step. */
export function diffStep(en, es) {
  const out = [];
  let untranslated = 0;
  let words = 0;
  const gaps = [];
  const add = (kind, at, note) => out.push({ kind, at, note });
  const walk = (e, s, at, key, ident = false) => {
    ident ||= IDENT.has(key);
    if (typeof e === 'function') return;
    if (typeof e === 'string') {
      if (ident) return;
      if (!isWordKey(key)) {
        if (s !== undefined && s !== e) add('machinery', at, `${e} -> ${s}`);
        return;
      }
      words++;
      if (s === undefined || s === null || s === '') {
        untranslated++;
        gaps.push(at);
        return;
      }
      if (typeof s !== 'string') {
        add('shape', at, 'string in English, not in Spanish');
        return;
      }
      if (tagsOf(e) !== tagsOf(s))
        add('markup', at, `en [${tagsOf(e)}] es [${tagsOf(s)}]`);
      return;
    }
    if (Array.isArray(e)) {
      if (s === undefined || s === null) {
        e.forEach((x, i) => walk(x, undefined, `${at}.${i}`, key, ident));
        return;
      }
      if (!Array.isArray(s)) {
        add('shape', at, 'list in English, not in Spanish');
        return;
      }
      if (s.length !== e.length)
        add('array', at, `English ${e.length}, Spanish ${s.length}`);
      e.forEach((x, i) => walk(x, s[i], `${at}.${i}`, key, ident));
      return;
    }
    if (e && typeof e === 'object') {
      if (s === undefined || s === null) {
        for (const k of Object.keys(e))
          walk(e[k], undefined, `${at}.${k}`, k, ident);
        return;
      }
      if (typeof s !== 'object' || Array.isArray(s)) {
        add('shape', at, 'object in English, not in Spanish');
        return;
      }
      for (const k of Object.keys(s))
        if (!Object.hasOwn(e, k)) add('extra', `${at}.${k}`, 'not in English');
      for (const k of Object.keys(e)) walk(e[k], s[k], `${at}.${k}`, k, ident);
      return;
    }
    // number, boolean, null: answers and tolerances; the Spanish may not set one
    if (s !== undefined && s !== e && typeof s !== 'object')
      add('machinery', at, `${e} -> ${s}`);
  };
  walk(en, es, '', '');
  // Numeric feedback is what a student reads after a wrong number. A step that
  // authors it in English and has no Spanish counterpart would show English.
  if (en?.feedback && typeof en.feedback === 'object')
    for (const [k, v] of Object.entries(en.feedback))
      if (typeof v === 'string' && v && !es?.feedback?.[k])
        add('feedback', `.feedback.${k}`, 'authored feedback, no Spanish');
  return { diffs: out, untranslated, words, gaps };
}

/** Every export of the Spanish sources that holds a step map, with its kind. */
async function sourceMaps() {
  const out = [];
  for (const [dir, depthDir] of [
    ['es', false],
    ['depth-es', true],
    ['sequences', null],
  ]) {
    const full = path.join(ROOT, 'lesson-text', dir);
    for (const f of readdirSync(full).filter(x => x.endsWith('.js'))) {
      const mod = await import(href(`lesson-text/${dir}/${f}`));
      for (const [name, v] of Object.entries(mod))
        if (v?.steps)
          out.push({
            name,
            depth: depthDir ?? /DEEPER/.test(name),
            file: `lesson-text/${dir}/${f}${name === 'default' ? '' : ` ${name}`}`,
            map: v.steps,
          });
    }
  }
  return out;
}

/** Walk every lesson and depth file; return the record. */
export async function structure() {
  const rows = [];
  const seqs = await sourceMaps();
  for (const id of reg.investigationIds()) {
    const lesson = await reg.loadInvestigation(id, 'en');
    const parts = [{ depth: false, steps: lesson.steps }];
    if (depthApi.DEPTH_LESSONS.includes(id)) {
      const d = await depthApi.depthSources(id);
      parts.push({ depth: true, steps: d.steps });
    }
    for (const p of parts) {
      const label = `${id}${p.depth ? ':depth' : ''}`;
      const sids = p.steps.map(s => s.sid);
      const found = seqs
        .filter(q => q.depth === p.depth)
        .map(q => ({
          q,
          n: Object.keys(q.map).filter(k => sids.includes(k)).length,
        }))
        .filter(x => x.n > 0)
        .sort((a, b) => b.n - a.n)[0]?.q;
      if (!found) {
        rows.push({
          lesson: label,
          file: null,
          missingFile: true,
          steps: sids.length,
          diffs: [],
          untranslated: 0,
          words: 0,
        });
        continue;
      }
      const map = found.map;
      const keys = Object.keys(map);
      const row = {
        lesson: label,
        file: found.file,
        steps: sids.length,
        diffs: [],
        untranslated: 0,
        words: 0,
        stepsWithoutSpanish: 0,
      };
      const present = keys.filter(k => sids.includes(k));
      if (present.join() !== sids.filter(s => keys.includes(s)).join())
        row.diffs.push({
          sid: '*',
          kind: 'order',
          at: '',
          note: 'Spanish steps are not in the English order',
        });
      for (const k of keys)
        if (!sids.includes(k))
          row.diffs.push({
            sid: k,
            kind: 'extra',
            at: '',
            note: 'Spanish step names no English step',
          });
      for (const step of p.steps) {
        const es = map[step.sid];
        if (!es) {
          row.stepsWithoutSpanish++;
          row.diffs.push({
            sid: step.sid,
            kind: 'missing',
            at: '',
            note: 'no Spanish step',
          });
          continue;
        }
        const r = diffStep(step, es);
        row.untranslated += r.untranslated;
        row.words += r.words;
        for (const g of r.gaps) (row.gaps ??= []).push(`${step.sid}${g}`);
        for (const d of r.diffs) row.diffs.push({ sid: step.sid, ...d });
      }
      rows.push(row);
    }
  }
  return rows;
}

const keyOf = (lesson, d) => `${lesson}|${d.sid}|${d.kind}|${d.at}`;

async function main() {
  const args = process.argv.slice(2);
  const rows = await structure();
  const intended = existsSync(INTENDED_FILE)
    ? JSON.parse(readFileSync(INTENDED_FILE, 'utf8'))
    : { rules: [], entries: [] };
  const rules = intended.rules ?? [];
  const ok = new Set(
    (intended.entries ?? []).map(i => `${i.lesson}|${i.sid}|${i.kind}|${i.at}`)
  );
  const byRule = {};
  const explainedQuiet = (lesson, d) =>
    ok.has(keyOf(lesson, d)) ||
    rules.some(
      x => x.kind === d.kind && (!x.atSuffix || d.at.endsWith(x.atSuffix))
    );
  const explained = (lesson, d) => {
    if (ok.has(keyOf(lesson, d))) return true;
    const r = rules.find(
      x => x.kind === d.kind && (!x.atSuffix || d.at.endsWith(x.atSuffix))
    );
    if (r) byRule[r.id] = (byRule[r.id] ?? 0) + 1;
    return Boolean(r);
  };
  const total = {
    lessons: rows.length,
    steps: 0,
    diffs: 0,
    unexplained: 0,
    untranslated: 0,
    words: 0,
    missingFiles: 0,
  };
  const bad = [];
  for (const r of rows) {
    total.steps += r.steps;
    total.untranslated += r.untranslated;
    total.words += r.words;
    if (r.missingFile) total.missingFiles++;
    for (const d of r.diffs) {
      total.diffs++;
      if (!explained(r.lesson, d)) {
        total.unexplained++;
        bad.push({ lesson: r.lesson, ...d });
      }
    }
  }
  if (args.includes('--json')) {
    const out = args[args.indexOf('--json') + 1];
    writeFileSync(out, JSON.stringify({ total, rows }, null, 1) + '\n');
  }
  console.log(JSON.stringify(total));
  console.log('explained by rule:', JSON.stringify(byRule));
  const byKind = {};
  for (const b of bad) byKind[b.kind] = (byKind[b.kind] ?? 0) + 1;
  console.log('unexplained by kind:', JSON.stringify(byKind));
  if (args.includes('--details'))
    for (const b of bad)
      console.log(`${b.lesson} ${b.sid} ${b.kind} ${b.at} ${b.note}`);
  const gone = [...ok].filter(
    k => !rows.some(r => r.diffs.some(d => keyOf(r.lesson, d) === k))
  );
  if (gone.length)
    console.log(`intended entries no longer needed: ${gone.length}`);
  const record = {
    format: 'gravitas.i18n-structure/1',
    note: 'One row per lesson and depth file: the Spanish steps compared with the English steps by step id. differences are the ones tools/i18n-structure-intended.json explains; unexplained is the count it does not. The review is an automated structure diff and an internal read; no fluent reader of Spanish has reviewed these texts (UNKNOWN). Generated by tools/i18n-structure.mjs --write.',
    review:
      'automated structure diff and an internal read; fluent reader: UNKNOWN',
    lessons: rows.map(r => ({
      lesson: r.lesson,
      steps: r.steps,
      spanishSteps: r.steps - (r.stepsWithoutSpanish ?? 0),
      differences: r.diffs.length,
      unexplained: r.diffs.filter(d => !explainedQuiet(r.lesson, d)).length,
      untranslatedWords: r.untranslated,
    })),
  };
  const recordText = JSON.stringify(record, null, 2) + '\n';
  const RECORD = path.join(ROOT, 'docs/i18n-structure.json');
  if (args.includes('--write')) writeFileSync(RECORD, recordText);
  const recordStale =
    args.includes('--check') &&
    (!existsSync(RECORD) || readFileSync(RECORD, 'utf8') !== recordText);
  if (recordStale)
    console.log(
      'docs/i18n-structure.json is stale: node tools/i18n-structure.mjs --write'
    );
  if (args.includes('--check') && (bad.length || gone.length || recordStale))
    process.exit(1);
}

if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
)
  await main();
