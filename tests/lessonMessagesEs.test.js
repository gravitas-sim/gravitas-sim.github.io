import { describe, test, expect, beforeAll } from '@jest/globals';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { registerMessages, setLocale } from '../js/i18n/index.js';
import { ES_REST } from '../js/i18n/es.rest.js';
import { ES_LENSING } from '../js/i18n/es.lensing.js';
import { ES_JOINT } from '../js/i18n/es.joint.js';
import { ES_CLAIMSENTENCES } from '../js/i18n/es.claimSentences.js';
import { lessonText } from '../js/i18n/lesson.js';
import {
  COMPUTING_ES,
  computingMessage,
  templateKey as computingKey,
} from '../js/i18n/computingMessagesEs.js';
import { templateKey, translate } from '../js/i18n/messageSpeech.js';
import { loadInvestigation } from '../js/data/investigations/loaders.js';
import { withDepth } from '../js/investigations/depth.js';
import { emptyProbeContext } from '../js/authoring/rules.js';
import {
  MESSAGES,
  catalogueOf,
  keyOf,
  lessonIds,
  modulesOf,
  modulesWithChecks,
  numbersIn,
  readModule,
} from '../tools/lesson-messages.mjs';

// =============================================================================
// What a Spanish student reads when a check answers
// -----------------------------------------------------------------------------
// A step's validate() builds its message inside a function, so neither the
// lesson's Spanish shadow nor `npm run i18n:check` can see it: a lesson could
// say everything in Spanish and still answer every wrong number in English, and
// 198 of 210 checks of the rewritten lessons did (D-R4-401-05).
//
// This test reads each module of lesson code that has checks
// (tools/lesson-messages.mjs lists every sentence its validate() functions can
// return, with the numbers cut out), opens each lesson in Spanish and holds
// every sentence its modules can return to a Spanish translation, naming the
// lesson and the sentence when there is none. It then holds each catalogue
// (js/data/investigations/messages/) to its module: no sentence missing, none
// that the module no longer returns, every number of the English back in the
// Spanish, the markup kept, and the word "lección" not used where the
// lessons say "investigación".
//
// tests/fixtures/lessonMessagesPending.json lists the lessons not yet done;
// each must really be incomplete, so the list cannot go stale, and it is empty
// when every lesson answers in Spanish.
// =============================================================================

const PENDING = JSON.parse(
  readFileSync(
    new URL('./fixtures/lessonMessagesPending.json', import.meta.url),
    'utf8'
  )
);

const ids = lessonIds();
const sentencesOf = new Map(modulesWithChecks().map(f => [f, readModule(f)]));
const rel = f => path.relative(path.dirname(MESSAGES), f);

/** A verdict as a check would return it, with a message. */
const verdict = message => ({ level: 'warn', message });

/** Whether a Spanish student would read `text` in Spanish from this lesson. */
function covered(es, text) {
  const v = verdict(text);
  if (es.says && es.says(v) !== v) return true;
  if (computingMessage(text)) return true;
  return lessonText(text) !== text;
}

beforeAll(async () => {
  // The keyed catalogues that lessons register when their widgets load.
  for (const part of [ES_REST, ES_LENSING, ES_JOINT, ES_CLAIMSENTENCES])
    registerMessages('es', part, true);
  await setLocale('es', { persist: false });
});

describe('the checks of every lesson answer in Spanish', () => {
  const opened = {};
  beforeAll(async () => {
    // The English lesson first: Jest links a module graph once, and the loader
    // asks for a lesson and its Spanish shadow together, which can share modules.
    for (const id of ids) {
      await loadInvestigation(id, 'en');
      opened[id] = await loadInvestigation(id, 'es');
    }
  });

  test('every lesson is covered by the generated list of its modules', () => {
    expect(ids.length).toBeGreaterThan(100);
    for (const id of ids)
      for (const f of modulesOf(id)) expect(sentencesOf.has(f)).toBe(true);
  });

  test('every sentence of every lesson has a Spanish translation', () => {
    const missing = [];
    for (const id of ids) {
      if (PENDING.includes(id)) continue;
      for (const f of modulesOf(id))
        for (const s of sentencesOf.get(f).sentences)
          if (!covered(opened[id], s.text))
            missing.push(`${id}: ${rel(f)}:${s.line}: ${s.text}`);
    }
    expect(missing).toEqual([]);
  });

  test('a lesson listed as pending has a sentence with no Spanish', () => {
    const done = PENDING.filter(
      id =>
        !modulesOf(id).some(f =>
          sentencesOf.get(f).sentences.some(s => !covered(opened[id], s.text))
        )
    );
    expect(done).toEqual([]);
    for (const id of PENDING) expect(ids).toContain(id);
  });

  test('nothing a check can say is beyond the list (no unresolved sentence)', () => {
    const open = [];
    for (const [f, { unresolved }] of sentencesOf)
      for (const u of unresolved)
        open.push(`${rel(f)}:${u.line}: ${u.why}: ${u.source}`);
    expect(open).toEqual([]);
  });
});

describe('what the checks really return', () => {
  /** Values to run a step's check over: nothing, nothing sensible, and the answer each field wants. */
  const valuesOf = step => {
    const fields = step.fields ?? [];
    const want = Object.fromEntries(
      fields.map(f => [
        f.id,
        Number(String(f.want ?? '').replace(/[^0-9eE+\-.]/g, '')),
      ])
    );
    const all = n => Object.fromEntries(fields.map(f => [f.id, n]));
    return [{}, all(NaN), all(0), all(1), all(0.5), all(42), all(1234.5), want];
  };

  test('every sentence a check of a finished lesson returns on those values has its Spanish', async () => {
    await setLocale('es', { persist: false });
    const missing = [];
    for (const id of ids) {
      if (PENDING.includes(id)) continue;
      // The English checks say it in English; the Spanish lesson is asked for the rest.
      const en = await withDepth(await loadInvestigation(id, 'en'), 'en');
      const es = await withDepth(await loadInvestigation(id, 'es'), 'es');
      for (const step of en.steps) {
        if (!step.validate) continue;
        for (const values of valuesOf(step)) {
          let got;
          try {
            got = step.validate(values, emptyProbeContext(), undefined);
          } catch {
            continue;
          }
          const text = got?.message;
          // A sample that made a number blank or not-a-number is no student's reading.
          if (
            typeof text === 'string' &&
            text &&
            !/NaN|Infinity|\s{2}/.test(text) &&
            !covered(es, text)
          )
            missing.push(`${id}: ${step.sid}: ${text}`);
        }
      }
    }
    expect([...new Set(missing)]).toEqual([]);
  });
});

describe('the catalogues of Spanish check messages', () => {
  const catalogues = new Map();
  beforeAll(async () => {
    for (const f of modulesWithChecks()) {
      const file = catalogueOf(f);
      if (existsSync(file)) catalogues.set(f, (await import(file)).default);
    }
  });

  test('a module is not left with no catalogue once its lessons are done', () => {
    const lacking = [];
    for (const [f, { sentences }] of sentencesOf) {
      if (catalogues.has(f) || !sentences.length) continue;
      const users = ids.filter(id => modulesOf(id).includes(f));
      // Words in the keyed catalogue (js/i18n/lesson.js) or the computing one cover it.
      const uncovered = sentences.filter(
        s => !computingMessage(s.text) && lessonText(s.text) === s.text
      );
      if (uncovered.length && users.some(id => !PENDING.includes(id)))
        lacking.push(rel(f));
    }
    expect(lacking).toEqual([]);
  });

  test('every key is a sentence its module still returns, with a Spanish that keeps its numbers and markup', () => {
    const problems = [];
    for (const [f, catalogue] of catalogues) {
      const { sentences } = sentencesOf.get(f);
      const byKey = new Map(sentences.map(s => [s.key, s]));
      for (const [key, es] of Object.entries(catalogue)) {
        const en = byKey.get(key);
        if (!en) {
          problems.push(
            `${rel(f)}: key ${key} is no sentence of the module: ${es}`
          );
          continue;
        }
        const n = numbersIn(en.text);
        const used = [...es.matchAll(/\{(\d+)\}/g)].map(m => Number(m[1]));
        for (let i = 0; i < n; i++)
          if (!used.includes(i))
            problems.push(
              `${rel(f)}: {${i}} missing from the Spanish of: ${en.text}`
            );
        for (const i of used)
          if (i >= n)
            problems.push(
              `${rel(f)}: {${i}} has no number to take, in: ${en.text}`
            );
        // A numeral typed into the Spanish would not follow the English.
        if (/\d/.test(es.replace(/\{\d+\}/g, '')))
          problems.push(
            `${rel(f)}: a numeral typed into the Spanish of: ${en.text}`
          );
        const tags = t => (t.match(/<\/?[a-z]+[^>]*>/g) ?? []).sort().join();
        if (tags(en.text) !== tags(es))
          problems.push(
            `${rel(f)}: markup differs in the Spanish of: ${en.text}`
          );
        if (/\blecci(ón|ones)\b/i.test(es))
          problems.push(
            `${rel(f)}: "lección" where the lessons say "investigación": ${es}`
          );
        if (es === en.text)
          problems.push(`${rel(f)}: the Spanish is the English: ${en.text}`);
      }
    }
    expect(problems).toEqual([]);
  });

  test('every sentence of a module with a catalogue has its key', () => {
    const missing = [];
    for (const [f, catalogue] of catalogues)
      for (const s of sentencesOf.get(f).sentences)
        if (
          !(s.key in catalogue) &&
          !computingMessage(s.text) &&
          lessonText(s.text) === s.text
        )
          missing.push(`${rel(f)}:${s.line}: ${s.text}`);
    expect(missing).toEqual([]);
  });
});

describe('English is untouched', () => {
  test('an English lesson is the module itself, with no `says` and its own checks', async () => {
    for (const id of ids) {
      const en = await loadInvestigation(id, 'en');
      const again = (await import(`../js/data/investigations/${id}.js`))
        .default;
      expect(en).toBe(again);
      expect(en.says).toBeUndefined();
    }
  });

  test('the Spanish `says` leaves what it has no translation for exactly as it came', async () => {
    await setLocale('es', { persist: false });
    const es = await loadInvestigation(
      ids.find(id => !PENDING.includes(id)) ?? 'black-holes',
      'es'
    );
    const v = verdict('A sentence that no lesson has ever said, 12.5 times.');
    expect(es.says?.(v) ?? v).toBe(v);
    expect(es.says?.(null) ?? null).toBeNull();
  });
});

describe('a translated sentence takes its numbers the Spanish way', () => {
  test('decimal comma, a point between thousands, each number where the Spanish puts it', () => {
    const catalogue = {
      [keyOf('You have # of # in #.')]: 'Tienes {1} de {0} en {2}.',
    };
    expect(translate(catalogue, 'You have 3.5 of 12,000 in 0.25.')).toBe(
      'Tienes 12.000 de 3,5 en 0,25.'
    );
  });
});

describe('the key of a sentence', () => {
  test('is the one the catalogue of the five computing lessons uses', () => {
    for (const [key, es] of Object.entries(COMPUTING_ES).slice(0, 40)) {
      expect(typeof es).toBe('string');
      expect(key).toMatch(/^[0-9a-z]+$/);
    }
    for (const text of ['A # of #', 'Row # has a distance', 'x'])
      expect(templateKey(text)).toBe(computingKey(text));
  });
});
