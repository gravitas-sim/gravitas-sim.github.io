// =============================================================================
// One vocabulary across the student interface
// -----------------------------------------------------------------------------
// tools/interface-vocabulary.json is the table: each row is one thing, the word
// that names it in English and in Spanish, the keys that say it and the words
// the row retires. A key that leaves its row's word, or brings back a retired
// one, fails here in the language where it happens. INTERFACE_VOCABULARY.md is
// the same table for readers and must list every row.
// =============================================================================

import { describe, expect, test } from '@jest/globals';
import { readFileSync } from 'node:fs';

const table = JSON.parse(
  readFileSync('tools/interface-vocabulary.json', 'utf8')
);
const doc = readFileSync('INTERFACE_VOCABULARY.md', 'utf8');

const catalogs = {};
async function text(lang, ref) {
  const [file, key] = ref.split(':');
  const path =
    file === 'js' ? `../js/i18n/${lang}.js` : `../js/i18n/${lang}.${file}.js`;
  catalogs[path] ||= await import(path);
  for (const value of Object.values(catalogs[path])) {
    if (value && typeof value === 'object' && key in value) return value[key];
  }
  return undefined;
}

describe('the interface vocabulary table', () => {
  test('row ids are unique and each is in the readers\u2019 table', () => {
    const ids = table.rows.map(r => r.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(doc).toContain(`\`${id}\``);
  });

  for (const row of table.rows) {
    for (const [lang, has, not] of [
      ['en', 'enHas', 'enNot'],
      ['es', 'esHas', 'esNot'],
    ]) {
      test(`${row.id}: every key says ${row[lang]} in ${lang}`, async () => {
        const wrong = [];
        for (const ref of row.keys) {
          const value = await text(lang, ref);
          if (typeof value !== 'string') wrong.push(`${ref}: missing`);
          else if (!new RegExp(row[has], 'i').test(value))
            wrong.push(`${ref}: no "${row[lang]}": ${value}`);
          else if (new RegExp(row[not], 'i').test(value))
            wrong.push(`${ref}: retired word: ${value}`);
        }
        expect(wrong).toEqual([]);
      });
    }
  }
});
