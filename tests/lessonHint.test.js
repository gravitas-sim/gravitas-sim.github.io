// =============================================================================
// The lesson hint (tools/modulepreload.mjs, docs/LOADING_III.md)
// -----------------------------------------------------------------------------
// A `#investigation=<id>` address links the lesson engine's modules at low
// priority from the head of the application page, and the entry scripts sit in
// the head too. The list is computed, never kept by hand, so this fails when the
// engine gains an import, and holds the script to the same address test and the
// same language choice the application makes once it runs.
// =============================================================================

import { describe, test, expect } from '@jest/globals';
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

import { withPolicy } from '../tools/csp.mjs';
import {
  HINT_BEGIN,
  HINT_END,
  HINT_ROOT,
  closureLevels,
  lessonHintFiles,
  lessonHintRegion,
  lessonHintScript,
  pageEntries,
  withLessonHint,
  withoutLessonHint,
} from '../tools/modulepreload.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = f => readFileSync(path.join(ROOT, f), 'utf8');
const html = read('index.html');

/** The inline script of the region, as the page carries it. */
const pageScript = () =>
  html
    .split(HINT_BEGIN)[1]
    .split(HINT_END)[0]
    .split(/<\/?script>/)[1];

/**
 * Run the page's hint against a stand-in document, and return the links it made.
 * `storage` is what localStorage holds (or a function that throws).
 */
function run({ hash, storage = {}, language = 'en-US' }) {
  const links = [];
  const head = { append: l => links.push(l) };
  const document = {
    head,
    createElement: tag => {
      const attrs = {};
      return {
        tag,
        attrs,
        setAttribute: (k, v) => (attrs[k] = v),
      };
    },
  };
  const localStorage =
    typeof storage === 'function'
      ? new Proxy({}, { get: storage })
      : new Proxy({}, { get: (_, k) => storage[k] });
  vm.runInNewContext(pageScript(), {
    document,
    location: { hash },
    localStorage,
    navigator: { language },
    String,
  });
  return links;
}

describe('the page', () => {
  test('carries exactly the region the tool writes, and the policy that hashes it', () => {
    expect(withPolicy('index.html', withLessonHint('index.html', html))).toBe(
      html
    );
    expect(withoutLessonHint(html)).not.toContain(HINT_BEGIN);
  });

  test('is its own fixed point, and the region comes off whole', () => {
    const once = withLessonHint('index.html', html);
    expect(withLessonHint('index.html', once)).toBe(once);
    expect(withLessonHint('teaching/index.html', 'x')).toBe('x');
    expect(withLessonHint('index.html', withoutLessonHint(html))).toBe(
      withLessonHint('index.html', html)
    );
  });

  test('names its entry scripts in the head, in the order they run', () => {
    const [head, body] = html.split('</head>');
    const tags = [...head.matchAll(/<script type="module" src="([^"]+)">/g)];
    expect(tags.map(m => m[1])).toEqual(
      [
        'utils',
        'physics',
        'render',
        'ui',
        'lightCurve',
        'radialVelocity',
        'astrometry',
        'main',
      ].map(n => `js/${n}.js`)
    );
    expect(body).not.toMatch(/<script type="module" src=/);
    // The hint follows them, so the browser has met every entry first.
    expect(head.indexOf(HINT_BEGIN)).toBeGreaterThan(
      head.indexOf('src="js/main.js"')
    );
  });
});

describe('the list', () => {
  const files = lessonHintFiles(html);

  test('starts at the engine and is what the start-up graph does not bring', () => {
    expect(files[0]).toBe(HINT_ROOT);
    const started = new Set(
      closureLevels(pageEntries('index.html', html)).flat()
    );
    expect(files.filter(f => started.has(f))).toEqual([]);
    const engine = closureLevels([HINT_ROOT]).flat();
    expect(new Set(files)).toEqual(
      new Set(engine.filter(f => !started.has(f)))
    );
    expect(new Set(files).size).toBe(files.length);
    for (const f of files) expect(existsSync(path.join(ROOT, f))).toBe(true);
  });

  test('is the list the page carries (the engine gaining an import fails here until the tool is run)', () => {
    expect(pageScript()).toBe(lessonHintScript(files));
    expect(html).toContain(lessonHintRegion(files));
  });

  test('names no module that is imported dynamically only', () => {
    // A lazy family stays lazy: the closure follows static imports alone.
    expect(files).not.toContain('js/investigations/figures.js');
    expect(files).not.toContain('js/lessonCanvas.js');
  });
});

describe('the script', () => {
  const hrefs = links => links.map(l => l.href);

  test('links nothing for an address that is not a lesson', () => {
    for (const hash of [
      '',
      '#home',
      '#investigation=',
      '#investigation=a b',
      '#investigation=tides/x/y',
      '#a1zabc',
      '?investigation=tides',
    ])
      expect({ hash, links: run({ hash }) }).toEqual({ hash, links: [] });
  });

  test('takes the same addresses as the application does', () => {
    const loader = read('js/investigationsLoader.js');
    const app =
      /lessonInHash = \(\) =>\s*(\/\^#investigation[^\n]+\/)\.test/.exec(
        loader
      );
    expect(app).not.toBeNull();
    const mine = /if\((\/\^#investigation.*?\/)\.test\(location\.hash\)/.exec(
      pageScript()
    );
    expect(mine && mine[1]).toBe(app[1]);
    for (const hash of [
      '#investigation=tides',
      '#investigation=keplers-laws/guided',
      '#investigation=x_y',
    ])
      expect(run({ hash }).length).toBeGreaterThan(0);
  });

  test('links the engine closure, the opening words and the markup, at low priority', () => {
    const links = run({ hash: '#investigation=keplers-laws' });
    const files = lessonHintFiles(html);
    expect(hrefs(links)).toEqual([
      ...files,
      'js/i18n/en.opening.js',
      'js/fragments/lesson.html',
    ]);
    for (const l of links) expect(l.attrs.fetchpriority).toBe('low');
    const fragment = links.at(-1);
    expect(fragment.rel).toBe('preload');
    expect(fragment.as).toBe('fetch');
    expect(fragment.crossOrigin).toBe('');
    for (const l of links.slice(0, -1)) expect(l.rel).toBe('modulepreload');
  });

  test('names the lesson file neither in the id nor by guessing: an unknown id costs no request', () => {
    const links = run({ hash: '#investigation=no-such-lesson' });
    expect(hrefs(links).some(h => h.includes('no-such-lesson'))).toBe(false);
  });

  test("reads the language as the application's own choice does", () => {
    const opening = ({ storage, language }) =>
      hrefs(run({ hash: '#investigation=tides', storage, language })).find(h =>
        h.includes('.opening.js')
      );
    expect(opening({ storage: {} })).toBe('js/i18n/en.opening.js');
    expect(opening({ storage: { gravitas_locale: 'es' } })).toBe(
      'js/i18n/es.opening.js'
    );
    // Nothing stored: the browser's language decides.
    expect(opening({ storage: {}, language: 'es-MX' })).toBe(
      'js/i18n/es.opening.js'
    );
    // The stored language wins over the browser's.
    expect(
      opening({ storage: { gravitas_locale: 'en' }, language: 'es-MX' })
    ).toBe('js/i18n/en.opening.js');
    // A language with no words of its own is English.
    expect(opening({ storage: { gravitas_locale: 'fr' } })).toBe(
      'js/i18n/en.opening.js'
    );
    // Storage that throws (a blocked profile) falls back to English.
    expect(
      opening({
        storage: () => {
          throw new Error('blocked');
        },
      })
    ).toBe('js/i18n/en.opening.js');
  });

  test('chooses the same language as js/i18n/deferredMessages.js', () => {
    const src = read('js/i18n/deferredMessages.js');
    expect(src).toMatch(/localStorage\.getItem\(KEY_LOCALE\)/);
    expect(src).toMatch(/\.slice\(0, 2\)/);
    expect(read('js/names.js')).toMatch(
      /export const KEY_LOCALE = 'gravitas_locale';/
    );
    expect(src).toMatch(/en: \[\(\) => import\('\.\/en\.opening\.js'\)/);
    expect(src).toMatch(/es: \[\(\) => import\('\.\/es\.opening\.js'\)/);
  });
});

describe('the build', () => {
  test('removes the region, which names files the bundle does not have', () => {
    const build = read('build.js');
    expect(build).toMatch(/withoutLessonHint\(withoutPreload\(html\)\)/);
    expect(withoutLessonHint(html)).not.toMatch(/lesson-hint/);
  });
});
