#!/usr/bin/env node
// =============================================================================
// A fingerprint of everything the English checks say
// -----------------------------------------------------------------------------
// Runs every validate() of every lesson, deeper steps laid in, over empty,
// not-a-number, zero, one, a half, 42, 1234.5, -19 and the answer each field
// wants, and hashes each answer (message and level) with its step and its inputs.
// Two trees that print the same hash say the same thing in English at every
// one of those runs. It is how the change that put the Spanish of the checks
// beside them was shown to leave English alone: the hash of the tree before and
// the tree after were equal.
//
//   node tools/english-checks-hash.mjs [root]    root: a checkout (default: this one)
//
// Nothing here is part of the published site.
// =============================================================================

import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const root = path.resolve(process.argv[2] ?? here);
const load = file => import(pathToFileURL(path.join(root, file)).href);

const { loadInvestigation } = await load('js/data/investigations/loaders.js');
const { withDepth } = await load('js/investigations/depth.js');
const { emptyProbeContext } = await load('js/authoring/rules.js');
const { lessonIds } = await import(
  pathToFileURL(path.join(here, 'tools/lesson-messages.mjs')).href
);

/** Values to run a step's check over. */
const valuesOf = step => {
  const fields = step.fields ?? [];
  const want = Object.fromEntries(
    fields.map(f => [
      f.id,
      Number(String(f.want ?? '').replace(/[^0-9eE+\-.]/g, '')),
    ])
  );
  const all = n => Object.fromEntries(fields.map(f => [f.id, n]));
  return [
    {},
    all(NaN),
    all(0),
    all(1),
    all(0.5),
    all(42),
    all(1234.5),
    all(-19),
    want,
  ];
};

const hash = createHash('sha256');
let handlers = 0;
let runs = 0;
let answers = 0;
const ids = lessonIds();
for (const id of ids) {
  const en = await withDepth(await loadInvestigation(id, 'en'), 'en');
  // An English lesson has no `says`: the Spanish layer is not on it.
  hash.update(`${id}:${en.says === undefined}:${en.steps.length}\n`);
  for (const step of en.steps) {
    if (!step.validate) continue;
    handlers++;
    for (const values of valuesOf(step)) {
      let verdict;
      try {
        verdict = step.validate(values, emptyProbeContext(), undefined);
      } catch (err) {
        verdict = `THROW ${err.message}`;
      }
      runs++;
      if (verdict) answers++;
      hash.update(
        `${step.sid}${JSON.stringify(values, (k, x) => (Number.isNaN(x) ? 'NaN' : x))}${JSON.stringify(verdict)}\n`
      );
    }
  }
}
console.log(
  JSON.stringify({
    lessons: ids.length,
    handlers,
    runs,
    answers,
    sha256: hash.digest('hex'),
  })
);
