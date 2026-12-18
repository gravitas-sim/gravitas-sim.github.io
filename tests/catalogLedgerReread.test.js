// A closed catalog row goes back to green only through its words or a named
// re-read stamp, never through a hash recorded alone.
//
// Two kinds of test. The helpers that decide what counts as a change in the
// words (rowText, hashOnlyChanges, planRecord, rereadProblem; the same
// functions `--record` and `--reread` use) are tested on small hand-built rows.
// The last group compares the committed docs/catalog-ledger.json with the one
// on the base branch and fails when a closed row changed its hash and nothing
// else; it needs git history and a base branch, and is skipped, with the
// reason in its name, when it has neither.
import { describe, test, expect } from '@jest/globals';
import { readFileSync } from 'node:fs';
import {
  baseLedger,
  hashOnlyChanges,
  planRecord,
  rereadProblem,
  rowText,
  REREAD_NOTE_MIN,
} from '../tools/catalog-ledger.mjs';

const closed = (id, over = {}) => ({
  id,
  kind: 'investigation',
  source: ['a.js'],
  shadows: [],
  instrument_files: [],
  depths: { core: 3 },
  owner: 330,
  editorial: 'REVISED',
  redesign: 'REVIEWED CLEAR',
  reason: '',
  walk: 'NOT RUN',
  hash: 'old',
  ...over,
});

describe('what counts as a change in a row’s words', () => {
  test('the hash and the derived fields are not words', () => {
    const a = closed('investigation:a');
    const b = {
      ...a,
      hash: 'new',
      source: ['a.js', 'b.js'],
      depths: { core: 4 },
      title: 'Renamed',
    };
    expect(rowText(b)).toBe(rowText(a));
  });

  test('a written field, and a re-read stamp, are words', () => {
    const a = closed('investigation:a');
    expect(
      rowText({ ...a, reason: 'Step two now asks for the period.' })
    ).not.toBe(rowText(a));
    expect(
      rowText({ ...a, reread: { date: '2026-12-18', note: 'x'.repeat(30) } })
    ).not.toBe(rowText(a));
    expect(rowText({ ...a, walk: 'VERIFIED' })).not.toBe(rowText(a));
  });

  test('the order of the keys does not matter', () => {
    expect(rowText({ b: 1, a: 2, id: 'x' })).toBe(
      rowText({ id: 'x', a: 2, b: 1 })
    );
  });
});

describe('a hash recorded alone', () => {
  const base = { rows: [closed('investigation:a'), closed('investigation:b')] };

  test('is found when a closed row changed its hash and nothing else', () => {
    const head = {
      rows: [
        closed('investigation:a', { hash: 'new' }),
        closed('investigation:b'),
      ],
    };
    expect(hashOnlyChanges(base, head)).toEqual(['investigation:a']);
  });

  test('a changed hash with changed words, or with a re-read stamp, is not found', () => {
    const head = {
      rows: [
        closed('investigation:a', { hash: 'new', reason: 'Step two changed.' }),
        closed('investigation:b', {
          hash: 'new',
          reread: { date: '2026-12-18', note: 'read the changed steps' },
        }),
      ],
    };
    expect(hashOnlyChanges(base, head)).toEqual([]);
  });

  test('a row that is new, open or unchanged is not found', () => {
    const head = {
      rows: [
        closed('investigation:a'),
        closed('investigation:c', { hash: 'new' }),
        closed('investigation:b', {
          editorial: 'OPEN',
          redesign: 'OPEN',
          hash: null,
        }),
      ],
    };
    expect(hashOnlyChanges(base, head)).toEqual([]);
  });
});

describe('--record and the rows it refuses', () => {
  const base = { rows: [closed('investigation:a'), closed('investigation:b')] };
  const verdict = (rows, current, withBase = base) =>
    Object.fromEntries(
      planRecord({
        rows,
        current: new Map(Object.entries(current)),
        base: withBase,
      }).map(v => [v.id, v.action])
    );

  test('refuses a closed row whose files changed and whose words did not', () => {
    expect(
      verdict([closed('investigation:a')], { 'investigation:a': 'now' })
    ).toEqual({ 'investigation:a': 'refuse' });
  });

  test('records it when the words changed, or when it carries a new stamp', () => {
    expect(
      verdict([closed('investigation:a', { reason: 'Step two changed.' })], {
        'investigation:a': 'now',
      })
    ).toEqual({ 'investigation:a': 'record' });
    expect(
      verdict(
        [
          closed('investigation:b', {
            reread: { date: '2026-12-18', note: 'read the two changed steps' },
          }),
        ],
        { 'investigation:b': 'now' }
      )
    ).toEqual({ 'investigation:b': 'record' });
  });

  test('leaves a row whose files did not change alone, and records a first hash', () => {
    expect(
      verdict([closed('investigation:a', { hash: 'now' })], {
        'investigation:a': 'now',
      })
    ).toEqual({ 'investigation:a': 'unchanged' });
    expect(
      verdict([closed('investigation:a', { hash: null })], {
        'investigation:a': 'now',
      })
    ).toEqual({ 'investigation:a': 'record' });
  });

  test('refuses when git cannot give a base to compare with', () => {
    expect(
      verdict([closed('investigation:a')], { 'investigation:a': 'now' }, null)
    ).toEqual({ 'investigation:a': 'refuse' });
  });
});

describe('the re-read stamp', () => {
  test('is a date and a note that names what was read', () => {
    expect(
      rereadProblem({
        date: '2026-12-18',
        note: 'read steps 3 to 6 and the Spanish',
      })
    ).toBeNull();
    expect(rereadProblem({ date: 'yesterday', note: 'n'.repeat(40) })).toMatch(
      /date/
    );
    expect(rereadProblem({ date: '2026-12-18', note: 'checked' })).toMatch(
      new RegExp(`${REREAD_NOTE_MIN}`)
    );
    expect(rereadProblem('read')).toMatch(/map/);
  });
});

// The committed ledger against the base branch.
const base = baseLedger();
const skipReason = base.ledger
  ? null
  : `skipped: ${base.reason}; this compares the ledger with the base branch and needs git history`;
const ifBase = skipReason ? test.skip : test;

describe('the committed ledger against the base branch', () => {
  ifBase(
    skipReason
      ? `no closed row records a new hash and nothing else (${skipReason})`
      : `no closed row records a new hash and nothing else (against ${base.ref})`,
    () => {
      const head = JSON.parse(readFileSync('docs/catalog-ledger.json', 'utf8'));
      expect(hashOnlyChanges(base.ledger, head)).toEqual([]);
    }
  );
});
