/**
 * @jest-environment jsdom
 */
// =============================================================================
// The power-law instruments speak both languages
// -----------------------------------------------------------------------------
// js/powerLawWidgets.js and js/powerLawLab.js carried English only: a Spanish
// student was told to read the row "Measured precession" and found it in
// English beside Spanish prose. The words are in js/i18n/en.powerLaw.js and
// es.powerLaw.js now. These checks read what the instruments print under each
// locale and hold the Spanish lesson's own quoted row names to the rows.
// =============================================================================

import { describe, test, expect, beforeAll, afterAll } from '@jest/globals';
import { setLocale } from '../js/i18n/index.js';
import { POWER_LAW_WIDGETS } from '../js/powerLawWidgets.js';
import ES_LESSON from '../js/data/investigations/es/power-law-gravity.js';

const widget = id => POWER_LAW_WIDGETS.find(w => w.id === id);
const labelsOf = () =>
  POWER_LAW_WIDGETS.flatMap(w =>
    w.readout({ n: 2.2 }, undefined, {}).map(r => r.label)
  );

/** Every string in the Spanish lesson that names a row: "Lee la fila «...»". */
const quotedRows = node => {
  const found = [];
  const walk = x => {
    if (typeof x === 'string')
      for (const m of x.matchAll(/fila «([^»]+)»/g)) found.push(m[1]);
    else if (x && typeof x === 'object') Object.values(x).forEach(walk);
  };
  walk(node);
  return found;
};

afterAll(() => setLocale('en', { persist: false }));

describe('in English', () => {
  beforeAll(() => setLocale('en', { persist: false }));
  test('the instruments keep their English words', () => {
    expect(widget('power-law-precession').title).toBe(
      'Does the ellipse close?'
    );
    expect(labelsOf()).toContain('Measured precession');
    expect(labelsOf()).toContain('Spread across all four');
    expect(labelsOf()).toContain('Measured slope of log P against log r');
  });
});

describe('in Spanish', () => {
  beforeAll(() => setLocale('es', { persist: false }));
  test('every title, note and control is Spanish', () => {
    for (const w of POWER_LAW_WIDGETS) {
      expect(w.title).not.toMatch(/^plW\./);
      expect(w.note).not.toMatch(/^plW\./);
      expect(w.controls[0].label).toBe('Exponente n de la ley de fuerza');
      for (const p of w.presets) expect(p.note).not.toMatch(/^plW\./);
    }
    expect(widget('power-law-precession').title).toBe('¿Se cierra la elipse?');
    expect(widget('power-law-precession').note).toMatch(/unidades de longitud/);
  });
  test('no row label or value is left in English or as a bare id', () => {
    for (const w of POWER_LAW_WIDGETS)
      for (const r of w.readout({ n: 2.2 }, undefined, {})) {
        expect(r.label).not.toMatch(/^plW\./);
        expect(String(r.value)).not.toMatch(/^plW\.|simulation|Newtonian/);
      }
  });
  test('the table captions and column names are Spanish', () => {
    const [refinement] = widget('power-law-refinement').table({ n: 2.2 });
    expect(refinement.caption).toBe('Exponente n de la ley de fuerza = 2.2');
    expect(refinement.columns.map(c => c.name)).toEqual([
      'Paso temporal dt',
      'Precesión medida (°)',
    ]);
    const [bars] = widget('power-law-conservation').table({ n: 2.2 });
    expect(bars.caption).toMatch(
      /^Barras de arriba abajo: Desviación del momento/
    );
    expect(bars.columns.map(c => c.name)).toEqual([
      'Barra, de arriba abajo',
      'Desviación',
    ]);
  });
  test('the rows the Spanish lesson tells the student to read exist under those names', () => {
    const names = quotedRows(ES_LESSON);
    expect(names.length).toBe(3);
    const labels = labelsOf();
    for (const name of names) expect(labels).toContain(name);
  });
});
