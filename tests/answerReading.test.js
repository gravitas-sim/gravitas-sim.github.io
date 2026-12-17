import { describe, test, expect, beforeAll, afterAll } from '@jest/globals';
import { parseNumber } from '../js/answerParse.js';
import { readings } from '../js/investigations/separatorHint.js';
import { part } from '../js/investigations/engineParts.js';
import { stepMarkup } from '../js/investigations/stepView.js';
import { loadInvestigation } from '../js/data/investigations/registry.js';
import { EN_OPENING } from '../js/i18n/en.opening.js';
import { ES_OPENING } from '../js/i18n/es.opening.js';
import { registerMessages, setLocale } from '../js/i18n/index.js';

// =============================================================================
// How a typed number was read, and the words that follow a wrong one
// =============================================================================

describe('a number typed with a mark before an exponent', () => {
  test.each(['en', 'es'])('1.234e-5 and 1,234e-5 are decimals in %s', loc => {
    expect(parseNumber('1.234e-5', loc).value).toBe(1.234e-5);
    expect(parseNumber('1,234e-5', loc).value).toBe(1.234e-5);
  });
});

describe('a space is a group of three or the number is retyped', () => {
  test.each(['1 2', '12 3456', '1 23', '0 123', '1 234 56'])('%p', text => {
    expect(parseNumber(text, 'en')).toMatchObject({
      ok: false,
      reason: 'ambiguousSeparator',
    });
  });
  test.each([
    ['1 234', 1234],
    ['12 345,6', 12345.6],
    ['1 234 567', 1234567],
  ])('%p reads %p', (text, value) => {
    expect(parseNumber(text, 'es').value).toBe(value);
  });
});

const html = (step, saved, locale) => {
  const inv = { id: 'x', steps: [step] };
  return stepMarkup(step, {
    id: 'x:n',
    saved,
    active: inv,
    responses: { 'x:n': saved, 'x:n:locale': locale },
    visited: new Set(),
    shown: () => inv.steps,
    predictionAnsweredHere: () => false,
    recomputeFields: () => {},
  }).join('');
};
const said = h => /<p class="inv-feedback[^>]*>.*?<\/p>/s.exec(h)?.[0] ?? '';

describe('the wrong answer says how it was read, in both languages', () => {
  beforeAll(async () => {
    await part('answer');
    registerMessages('en', EN_OPENING, true);
    registerMessages('es', ES_OPENING, true);
  });
  afterAll(() => setLocale('en'));

  const step = {
    type: 'question',
    kind: 'numeric',
    sid: 'n',
    title: 'N',
    body: 'B',
    prompt: 'The period, in hours',
    unit: 'h',
    answer: 2.93,
    tolerance: 0.1,
    feedback: { 'wrong-order-of-magnitude': 'far out', off: 'off words' },
  };

  test('Spanish 2.930 is read as 2930, and the key is not said', async () => {
    await setLocale('es');
    const h = said(html(step, '2.930', 'es'));
    expect(h).toContain('Leído como 2930.');
    expect(h).toContain('separador');
    expect(h).not.toContain('2,93');
  });

  test('English 7,000 is read as 7000 beside the author’s words', async () => {
    await setLocale('en');
    const h = said(html(step, '7,000', 'en'));
    expect(h).toContain('far out');
    expect(h).toContain('Read as 7000.');
  });

  test('an unambiguous wrong number adds nothing', () => {
    setLocale('en');
    expect(said(html(step, '7.5', 'en'))).not.toContain('Read as');
  });

  test('a measurement error says how a typed field was read', async () => {
    await setLocale('es');
    const fields = [{ id: 'z' }, { id: 'k' }];
    const vals = { z: 24803, z_text: '24.803', k: 0.213, k_text: '0,213' };
    expect(readings({ level: 'error' }, { fields }, vals)).toBe(
      ' Leído como 24803.'
    );
    expect(readings({ level: 'ok' }, { fields }, vals)).toBe('');
    expect(readings(null, { fields }, vals)).toBe('');
  });

  test('the number fields name their question and unit', () => {
    const h = html(step, undefined, 'en');
    expect(h).toContain('id="invNumPrompt"');
    expect(h).toContain('aria-labelledby="invNumPrompt invNumUnit"');
  });
});

describe('Spanish numeric feedback and hints, in the renderer', () => {
  beforeAll(async () => {
    await part('answer');
    registerMessages('en', EN_OPENING, true);
    registerMessages('es', ES_OPENING, true);
    await setLocale('es');
  });
  afterAll(() => setLocale('en'));

  const cases = [
    ['which-instrument-for-which-question', 'how-much-longer', '21.5', '2'],
    ['the-sky-background', 'sky-against-the-star', '2', '0.1'],
    ['a-night-at-the-telescope', 'station-weather', '90', '2'],
    ['from-photons-to-a-number', 'adding-in-quadrature', '0.022', '0.5'],
  ];
  test.each(cases)('%s / %s', async (lesson, sid, near, scale) => {
    const en = (await loadInvestigation(lesson, 'en')).steps.find(
      s => s.sid === sid
    );
    const step = (await loadInvestigation(lesson, 'es')).steps.find(
      s => s.sid === sid
    );
    for (const typed of [near, scale, '1000000']) {
      const h = said(html(step, typed, 'es'));
      expect(h).toContain('Todavía no');
      for (const text of Object.values(en.feedback))
        if (/[A-Za-z]{4}/.test(text.replace(/<[^>]+>/g, '')))
          expect(h).not.toContain(text);
    }
    const hints = [].concat(Object.values(en.hints));
    hints.forEach((text, i) =>
      expect(
        step.hints[Array.isArray(step.hints) ? i : Object.keys(step.hints)[i]]
      ).not.toBe(text)
    );
  });
});
