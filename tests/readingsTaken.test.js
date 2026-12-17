// What a press takes from an instrument row is the number the row shows, to
// the digit: a reading printed to the place its uncertainty sets is taken at
// that place, in either language (the decimal comma included).
import './galacticFetch.js';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readFileSync } from 'node:fs';
import { describe, test, expect } from '@jest/globals';
import { setLocale } from '../js/i18n/index.js';
import { numberText } from '../js/investigations/figures.js';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const galacticFetch = globalThis.fetch;
globalThis.fetch = async url =>
  String(url).includes('cosmology') || String(url).includes('/data/')
    ? {
        ok: true,
        json: async () =>
          JSON.parse(
            readFileSync(path.join(REPO, String(url).slice(1)), 'utf8')
          ),
      }
    : galacticFetch(url);

const { GALACTIC_WIDGETS, galacticReady } =
  await import('../js/galacticWidgets.js');
const COS = await import('../js/cosmologyWidgets.js');
const { LENSING_WIDGETS } = await import('../js/lensingWidgets.js');
await galacticReady;
await COS.cosmologyReady;

const widget = (list, id) => list.find(w => w.id === id);
const readout = (w, values) =>
  w.readout({
    ...Object.fromEntries(w.controls.map(c => [c.id, c.value])),
    ...values,
  });

/** Panels and the control settings that show every row that has `text`. */
const CASES = [
  [
    'galactic solar-motion',
    widget(GALACTIC_WIDGETS, 'solar-motion'),
    [{}, { frame: 1 }, { frame: 2 }, { maxPc: 100 }],
    ['U', 'V', 'W'],
  ],
  [
    'galactic rotating-disk',
    widget(GALACTIC_WIDGETS, 'rotating-disk'),
    [{}],
    ['A', 'B'],
  ],
  [
    'hubble-law',
    widget(COS.COSMOLOGY_WIDGETS, 'hubble-law'),
    [{}, { sample: 1, zmax: 0.3 }],
    ['h0'],
  ],
  [
    'lens-passing',
    widget(LENSING_WIDGETS, 'lens-passing'),
    [{ data: 1 }, { data: 1, u0: 0.3 }],
    ['TE', 'U0'],
  ],
];

describe.each(['en', 'es'])('displayed equals taken (%s)', locale => {
  test.each(CASES)('%s', async (_name, w, variants, ids) => {
    await setLocale(locale, { persist: false });
    const seen = new Set();
    for (const v of variants)
      for (const row of readout(w, v)) {
        // Only the rows that print "value ± error" are in question here.
        if (row.text === undefined || !String(row.value).includes('±'))
          continue;
        // What the row takes is what it prints, from the first character.
        expect(String(row.value).startsWith(row.text)).toBe(true);
        expect(numberText(row)).toBe(row.text);
        for (const id of ids) if (String(row.id).endsWith(id)) seen.add(id);
      }
    expect([...seen].sort()).toEqual([...ids].sort());
  });
});
