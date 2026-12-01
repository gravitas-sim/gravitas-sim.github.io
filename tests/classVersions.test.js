/**
 * @jest-environment jsdom
 */
// =============================================================================
// The class summary across a revision: counts by version, never a verdict
// -----------------------------------------------------------------------------
// The fixture is in tests/classVersionsFixtures.js: four students on a lesson
// whose `guess` step was replaced by `guess-2`, two on each version, one of
// them a 3.0 token with no version mark. The figures below are the hand count
// written there, not read back from the code.
// =============================================================================

import { describe, expect, test } from '@jest/globals';
import { webcrypto } from 'node:crypto';

import { classSummary, classSummaryCsv } from '../js/instructorSummary.js';
import { summaryHtml } from '../js/instructorSummaryView.js';
import { EN_CLASSSUMMARY } from '../js/i18n/en.classSummary.js';
import { ES_CLASSSUMMARY } from '../js/i18n/es.classSummary.js';
import { EN_SUBMISSIONS } from '../js/i18n/en.submissions.js';
import { ES_SUBMISSIONS } from '../js/i18n/es.submissions.js';
import { annotate, gradeSubmission } from '../js/submission/results.js';
import { classRecords, make, tides } from './classVersionsFixtures.js';

if (!globalThis.crypto?.subtle)
  Object.defineProperty(globalThis, 'crypto', {
    value: webcrypto,
    configurable: true,
  });

const words = (lang = 'en') => {
  const catalog =
    lang === 'en'
      ? { ...EN_SUBMISSIONS, ...EN_CLASSSUMMARY }
      : { ...ES_SUBMISSIONS, ...ES_CLASSSUMMARY };
  return {
    t: (id, vars) =>
      (catalog[id] ?? `?${id}`).replace(/\{(\w+)\}/g, (w, k) =>
        Object.hasOwn(vars ?? {}, k) ? String(vars[k]) : w
      ),
    number: v => String(v),
    date: '2026-11-30',
    uncertainty: () => '',
    origin: id => id,
  };
};

const stepOf = (r, sid) => tides.steps.find(s => s.sid === sid) ?? null;
const step = (summary, sid) =>
  summary.lessons[0].steps.find(s => s.sid === sid);

describe('the version of each answer', () => {
  test('an answer under a retired id is the earlier version; the rest are current', async () => {
    const records = await classRecords();
    const version = i =>
      Object.fromEntries(records[i].questions.map(q => [q.sid, q.version]));
    expect(version(0)).toMatchObject({
      guess: 'earlier',
      'guess-2': 'current',
    });
    expect(version(1)).toMatchObject({ guess: 'earlier' });
    expect(version(2)).toMatchObject({ 'guess-2': 'current' });
    // the 3.0 token: nothing earlier, no version invented
    expect(records[3].questions.map(q => q.version)).toEqual([
      'current',
      'current',
    ]);
  });

  test('an earlier answer carries no verdict, points or key', async () => {
    const records = await classRecords();
    for (const q of records
      .flatMap(r => r.questions)
      .filter(q => q.version === 'earlier')) {
      expect(q).toMatchObject({
        verdict: 'stale',
        points: null,
        pointsPossible: null,
        earlier: { to: 'guess-2', release: '3.1' },
      });
    }
    // Ben's option 2 and Ada's option 0 would be wrong against the new key;
    // neither is counted as wrong anywhere.
    const s = classSummary(records, { stepOf });
    expect(step(s, 'guess-2')).toMatchObject({ correct: 1, incorrect: 1 });
    expect(
      s.lessons[0].wrong.filter(w => w.sid === 'guess-2').map(w => w.value)
    ).toEqual([0]); // Dev's only
  });
});

describe('the counts by version equal the hand count', () => {
  test('the step replaced: 2 earlier, 2 current, 1 of 2 right (current only)', async () => {
    const s = classSummary(await classRecords(), { stepOf });
    expect(s.reports).toBe(4);
    const g = step(s, 'guess-2');
    expect(g.versions).toEqual({ earlier: 2, current: 2, release: '3.1' });
    expect([g.correct, g.incorrect]).toEqual([1, 1]);
    expect(g.of).toBe(4);
    expect(s.lessons[0].stale).toBe(0);
  });

  test('a step never revised has no earlier answers', async () => {
    const s = classSummary(await classRecords(), { stepOf });
    expect(step(s, 'hold').versions).toEqual({
      earlier: 0,
      current: 3,
      release: '',
    });
    expect([step(s, 'hold').correct, step(s, 'hold').incorrect]).toEqual([
      2, 1,
    ]);
  });

  test('a lesson with only 3.0 tokens has no earlier count and no extra column', async () => {
    const records = (await classRecords()).filter(r => r.nameAsTyped === 'Dev');
    const s = classSummary(records, { stepOf });
    expect(step(s, 'guess-2').versions.earlier).toBe(0);
    const html = summaryHtml(s, words());
    expect(html).not.toContain('the earlier version');
    expect(html).not.toContain('the current one');
  });

  test('the same report answering both versions is counted in both', async () => {
    const records = await classRecords();
    // Ben also answers the current step.
    const ben = records[1];
    const both = {
      ...ben,
      questions: ben.questions.map(q =>
        q.sid === 'guess-2' ? { ...q, verdict: 'correct', response: '1' } : q
      ),
    };
    const s = classSummary([records[0], both, records[2], records[3]], {
      stepOf,
    });
    expect(step(s, 'guess-2').versions).toMatchObject({
      earlier: 2,
      current: 3,
    });
  });
});

describe('what the page and the CSV say', () => {
  test.each([
    [
      'en',
      'Version answered',
      '2 answered the earlier version, 2 the current one',
    ],
    [
      'es',
      'Versión respondida',
      '2 respondieron la versión anterior, 2 la actual',
    ],
  ])(
    '%s: a column of versions and the current-only note',
    async (lang, head, text) => {
      const html = summaryHtml(
        classSummary(await classRecords(), { stepOf }),
        words(lang)
      );
      expect(html).toContain(head);
      expect(html).toContain(text);
      expect(html).toContain(
        'revised in 3.1'.replace(
          'revised in',
          lang === 'en' ? 'revised in' : 'revisada en'
        )
      );
      expect(html).toMatch(/never marked|nunca se califican/);
      expect(html).not.toContain('?sub.');
    }
  );

  test('the CSV has the two counts for the step and says the share is current only', async () => {
    const csv = classSummaryCsv(classSummary(await classRecords(), { stepOf }));
    const rows = csv.split('\r\n').map(l => l.split(','));
    const row = m => rows.find(r => r[4] === 'guess-2' && r[7] === m);
    expect(row('answered_earlier_version')[8]).toBe('2');
    expect(row('answered_current_version')[8]).toBe('2');
    expect(row('correct_share_of_checked')[11]).toBe('current version only');
    // nothing identifies a student
    expect(csv).not.toMatch(/Ada|Ben|Cleo|Dev/);
  });
});

describe('the tries the token records (the held reading of :tries)', () => {
  // Hand count, from the fixture's attempts: guess-2 current: Cleo 1, Dev 6
  // (median 3.5, one over three); guess earlier: Ada 4, Ben 2 (median 3, one
  // over three); hold: Ben 1, Cleo 1, Dev 1 (median 1, none over three).
  test('median and the number over three, by version', async () => {
    const s = classSummary(await classRecords(), { stepOf });
    expect(step(s, 'guess-2').tries).toEqual([
      { version: 'current', n: 2, median: 3.5, over: 1 },
      { version: 'earlier', n: 2, median: 3, over: 1 },
    ]);
    expect(step(s, 'hold').tries).toEqual([
      { version: 'current', n: 3, median: 1, over: 0 },
    ]);
  });

  test('a report with only the :tries record counts what it kept, and no more than eight', async () => {
    const { triedOf } = await import('../js/submission/results.js');
    const sub = {
      b: {
        lesson: { id: 'tides' },
        progress: {
          responses: {
            'tides:hold:tries': '1\n2\n3\n4\n5\n6\n7\n8\n9',
            'tides:guess-2:tries': '5',
            'tides:intro:tries': '',
          },
        },
      },
    };
    expect(triedOf(sub)).toEqual(
      new Map([
        ['hold', 8],
        ['guess-2', 1],
      ])
    );
  });

  test('the table, its note and the CSV rows say it is not a ranking, in both languages', async () => {
    const s = classSummary(await classRecords(), { stepOf });
    for (const [lang, text] of [
      ['en', 'It is not a ranking'],
      ['es', 'No es una clasificación'],
    ]) {
      const html = summaryHtml(s, words(lang));
      expect(html).toContain(text);
      expect(html).not.toContain('?sub.');
    }
    const rows = classSummaryCsv(s)
      .split('\r\n')
      .map(l => l.split(','));
    const row = m => rows.find(r => r[4] === 'guess-2' && r[7] === m);
    expect(row('tries_median')[8]).toBe('3.5');
    expect(row('tries_over_3')[8]).toBe('1');
  });

  test('a tries count is not in any export of the results file', async () => {
    const { resultsJson } = await import('../js/submission/results.js');
    const json = resultsJson(await classRecords(), {
      now: new Date('2026-11-30T00:00:00Z'),
    });
    expect(json).not.toMatch(/"tries"/);
  });
});

describe('the three limits are on the summary itself', () => {
  test.each([
    [
      'en',
      [
        'only where the investigation’s author wrote',
        'not time on task',
        'does not match its digest',
      ],
    ],
    [
      'es',
      [
        'solo cuando quien creó la investigación',
        'no es tiempo de trabajo efectivo',
        'no coincide con su huella',
      ],
    ],
  ])('%s, with reports and with none', async (lang, parts) => {
    const full = summaryHtml(
      classSummary(await classRecords(), { stepOf }),
      words(lang)
    );
    const empty = summaryHtml(classSummary([], { stepOf }), words(lang));
    for (const html of [full, empty])
      for (const p of parts) expect(html).toContain(p);
  });
});

describe('one report, two retired steps, one replacement; a retired step with none', () => {
  // `guess` and `guess-b` were both replaced by `guess-2`; `old` by nothing,
  // and the lesson keeps its words in English only.
  const lesson = {
    ...tides,
    retired: {
      ...tides.retired,
      'guess-b': {
        to: 'guess-2',
        release: '3.1',
        was: { en: 'B', es: 'B es' },
      },
      old: { to: null, release: '3.2', was: { en: 'The old question' } },
    },
  };
  const eli = make({
    name: 'Eli',
    responses: { 'tides:guess': '0', 'tides:guess-b': '1', 'tides:old': '2' },
    attempts: { 'tides:guess': 4, 'tides:guess-b': 7, 'tides:old': 5 },
  });
  const summaryOf = () =>
    classSummary(
      annotate([gradeSubmission(eli, lesson, { kind: 'token', label: 'x' })]),
      { stepOf }
    );

  test('the report counts once, with its highest tries', () => {
    const g = step(summaryOf(), 'guess-2');
    expect(g.versions.earlier).toBe(1);
    expect(g.tries).toEqual([{ version: 'earlier', n: 1, median: 7, over: 1 }]);
  });

  test('a retired step with no successor is a row of its own, titled in the page language', () => {
    const s = summaryOf();
    const old = step(s, 'old');
    expect(old).toMatchObject({
      earlierOnly: true,
      retired: true,
      number: null,
      versions: { earlier: 1, current: 0, release: '3.2' },
    });
    const en = summaryHtml(s, { ...words('en'), lang: 'en' });
    expect(en).toContain('The old question (Earlier version)');
    // No Spanish words kept: the Spanish page does not show English as if it
    // were Spanish; it says what the row is.
    const es = summaryHtml(s, { ...words('es'), lang: 'es' });
    expect(es).not.toContain('The old question');
    expect(es).toContain('Versión anterior');
  });

  test('a retired step the lesson keeps in Spanish is shown in Spanish', () => {
    const l2 = {
      ...lesson,
      retired: {
        ...lesson.retired,
        old: { to: null, release: '3.2', was: { en: 'Old', es: 'La antigua' } },
      },
    };
    const s = classSummary(
      annotate([gradeSubmission(eli, l2, { kind: 'token', label: 'x' })]),
      { stepOf }
    );
    expect(summaryHtml(s, { ...words('es'), lang: 'es' })).toContain(
      'La antigua (Versión anterior)'
    );
  });
});
