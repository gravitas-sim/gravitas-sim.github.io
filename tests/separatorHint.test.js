import { describe, test, expect, beforeAll } from '@jest/globals';
import { part } from '../js/investigations/engineParts.js';
import { stepMarkup } from '../js/investigations/stepView.js';
import { EN_OPENING } from '../js/i18n/en.opening.js';
import { ES_OPENING } from '../js/i18n/es.opening.js';
import { registerMessages } from '../js/i18n/index.js';

// =============================================================================
// The separator hint on a numeric step, as the student sees it
// -----------------------------------------------------------------------------
// js/answerFeedback.js decides when a wrong answer is a separator slip; this
// holds what the step then shows: the one hint, in the language the answer was
// typed in, and none of the right number.
// =============================================================================

const HINT = { en: EN_OPENING, es: ES_OPENING };

const markup = (answer, saved, locale, extra = {}) => {
  const step = {
    type: 'question',
    kind: 'numeric',
    sid: 'n',
    title: 'N',
    body: 'B',
    prompt: 'P',
    answer,
    tolerance: answer > 100 ? 5 : 0.005,
    ...extra,
  };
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

describe('a wrong answer that is a separator slip says so', () => {
  beforeAll(async () => {
    await part('answer');
    registerMessages('en', EN_OPENING, true);
    registerMessages('es', ES_OPENING, true);
  });

  test.each([
    [1155, '1.155', 'en'],
    [1155, '1,155', 'es'],
    [1.155, '1,155', 'en'],
    [1.155, '1.155', 'es'],
  ])('key %s typed %s as %s shows the hint', (answer, typed, locale) => {
    const html = markup(answer, typed, locale);
    expect(html).toContain('inv-feedback is-wrong');
    expect(html).toContain(HINT.en['inv.answer.separator']);
    // The answer box shows what was typed; the feedback says nothing of the key.
    const said = /<p class="inv-feedback[^>]*>.*?<\/p>/s.exec(html)[0];
    // It says how the typed number was read, never what the key is.
    expect(said).not.toContain(String(answer));
  });

  test('a plain miss and a right answer do not', () => {
    expect(markup(1155, '1,300', 'en')).not.toContain('Check the separator');
    expect(markup(1155, '1155', 'en')).not.toContain('Check the separator');
    expect(markup(1155, '1,155', 'en')).not.toContain('Check the separator');
  });

  test('a named mistake is told first, and the hint never replaces it', () => {
    const html = markup(1155, '1.155', 'en', {
      misconceptions: [{ id: 'k', factor: 0.001, say: 'Kilo mix-up.' }],
    });
    expect(html).toContain('Kilo mix-up.');
    expect(html).not.toContain('Check the separator');
  });
});
