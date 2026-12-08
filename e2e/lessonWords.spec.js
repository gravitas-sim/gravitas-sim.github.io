// =============================================================================
// A lesson link downloads the words its first screen reads, and the rest after
// -----------------------------------------------------------------------------
// The deferred half of the message catalog (every panel's and page's prose) is
// two files a language: the opening part, which the lesson panel reads, and
// the rest (js/i18n/deferredMessages.js). A
// lesson link asks for the opening part before its first step and for the rest
// once that step is on screen and the page is idle; an instrument asks for the
// rest itself, with its code. These tests hold what a reader can see of that,
// in both languages, by what is on the wire: a string that is in the rest of
// the catalog and nowhere else, and one that is in the opening part and nowhere
// else. They read response bodies, so they hold for the sources and for dist/.
// =============================================================================

import { test, expect } from './fixtures.js';
import { writeProgress } from '../js/investigations/progressSchema.js';

/** In the opening part (inv.tool.start) only, per language. */
const OPENING = {
  en: 'Return the instrument to its starting position',
  es: 'Devolver el instrumento a su posición inicial',
};
/** In the rest only (rvfit.reveal), per language. */
const REST = {
  en: 'Reveal simulation truth',
  es: 'Revelar la verdad de la simulación',
};

/** Which of the strings have come over the wire as JavaScript, so far. */
function watchWords(page) {
  const seen = { opening: false, rest: false };
  const reads = [];
  page.on('response', response => {
    const url = response.url();
    if (!/\.js(\?|$)/.test(url)) return;
    reads.push(
      response
        .text()
        .then(body => {
          for (const lang of ['en', 'es']) {
            if (body.includes(OPENING[lang])) seen.opening = lang;
            if (body.includes(REST[lang])) seen.rest = lang;
          }
        })
        .catch(() => {})
    );
  });
  return { seen, settle: () => Promise.all(reads) };
}

async function openLesson(page, locale, id = 'keplers-laws', resume = null) {
  await page.addInitScript(
    ([l, key, saved]) => {
      try {
        localStorage.setItem('gravitas_welcome_seen_v1', '1');
        localStorage.setItem('gravitas_locale', l);
        if (saved) localStorage.setItem(key, saved);
      } catch {
        /* the lesson still opens */
      }
    },
    [
      locale,
      `gravitas_investigation_${id}`,
      resume ? JSON.stringify(writeProgress(resume)) : null,
    ]
  );
  await page.goto(`/#investigation=${id}`, { waitUntil: 'domcontentloaded' });
  await expect(page.locator('#investigationNext')).toBeVisible({
    timeout: 60_000,
  });
}

for (const locale of ['en', 'es']) {
  test.describe(`a lesson link in ${locale}`, () => {
    test('has the opening words when its first step is up, and the rest after', async ({
      page,
    }) => {
      const words = watchWords(page);
      await openLesson(page, locale);
      await words.settle();
      // The first step is on screen. The panel's words came; the other panels'
      // prose, which nothing on this screen reads, did not.
      expect(words.seen.opening).toBe(locale);
      expect(words.seen.rest).toBe(false);
      // The panel reads in the language asked for.
      if (locale === 'es')
        await expect(page.locator('#investigationNext')).not.toHaveText(
          /^\s*Next\s*$/
        );
      // After an idle moment the rest arrives, so a panel opened next has its
      // words.
      await expect
        .poll(async () => (await words.settle(), words.seen.rest), {
          timeout: 30_000,
        })
        .toBe(locale);
    });

    test('the first instrument of a lesson has its labels, not their ids', async ({
      page,
    }) => {
      // Io's Fire, reopened where its instrument is on screen at once.
      await openLesson(page, locale, 'ios-fire', {
        lesson: { id: 'ios-fire' },
        stepSid: 'heating-at-two-eccentricities',
        visited: ['a-moon-that-melts', 'double-predict'],
      });
      await expect(page.locator('#invTool-k2')).toBeVisible({
        timeout: 60_000,
      });
      const text = await page.locator('#investigationTool').innerText();
      // A label read before its catalog arrived comes back as its own id.
      expect(text).not.toMatch(/\b[a-z]+[A-Za-z]*\.[a-z][A-Za-z]*\.[a-z]\w*/);
    });
  });
}
