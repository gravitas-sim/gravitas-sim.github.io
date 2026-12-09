// The surveyed startup states, as assertions (docs/accessibility/startup-states-audit.md).
//
// It is run against a served build, normally the production-CI build:
//   GRAVITAS_STARTUP_BASE=http://localhost:4312 \
//     node_modules/.bin/playwright test -c docs/accessibility/startup-states/playwright.config.js
//
// It lives beside the record, not in e2e/, so the repository's suite does not
// run it. It asserts what the record states, no more:
//   1. a settled page has no axe finding (every tag the accessibility spec uses);
//   2. during the front page's splash, every finding is confined to the splash
//      itself and is `region` or `color-contrast`;
//   3. the shell's brand link and two selects have a name from the first frame
//      they are exposed, except for a few frames after the splash ends under
//      reduced motion, which is bounded here (and is stated, not fixed).
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const TAGS = [
  'wcag2a',
  'wcag2aa',
  'wcag21a',
  'wcag21aa',
  'wcag22aa',
  'best-practice',
];
const THEMES = ['midnight', 'deep', 'observatory', 'daylight'];
const LANGS = ['en', 'es'];
const PAGES = [
  ['front page', '/'],
  ['3-D kernel diagnostics', '/lab3d/'],
  ['3-D lab', '/3d/?system=R3'],
  ['scenario studio', '/studio/'],
];

const preset = ([t, l, m]) => {
  try {
    if (t !== 'midnight') localStorage.setItem('gravitas_theme', t);
    if (l === 'es') localStorage.setItem('gravitas_locale', 'es');
    if (m) localStorage.setItem('gravitas_motion', m);
  } catch {
    /* none */
  }
};

/** One entry per animation frame that changes how the three controls read. */
const FRAME_SAMPLER = `(() => {
  const S = (window.__frames = []);
  const text = (n, skip) => {
    if (n === skip) return '';
    if (n.nodeType === 3) return n.nodeValue;
    if (n.nodeType !== 1) return '';
    const cs = getComputedStyle(n);
    if (cs.display === 'none' || cs.visibility === 'hidden') return '';
    if (n.getAttribute('aria-hidden') === 'true') return '';
    return [...n.childNodes].map(c => text(c, skip)).join('');
  };
  const read = sel => {
    const el = document.querySelector(sel);
    if (!el) return null;
    const name = el.tagName === 'SELECT'
      ? [...el.labels].map(l => text(l, el)).join(' ').trim()
      : text(el).trim();
    return { exposed: el.checkVisibility({ checkVisibilityCSS: true, visibilityProperty: true }), name };
  };
  let last = '';
  const tick = () => {
    const now = [read('.gs-brand'), read('[data-gs-lang]'), read('[data-gs-theme]')];
    const sig = JSON.stringify(now);
    if (sig !== last) { last = sig; S.push({ t: Math.round(performance.now()), now }); }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();`;

async function settled(page) {
  await page.evaluate(async () => {
    const finite = document
      .getAnimations()
      .filter(a => (a.effect?.getTiming?.().iterations ?? 1) !== Infinity);
    await Promise.race([
      Promise.all(finite.map(a => a.finished.catch(() => {}))),
      new Promise(r => setTimeout(r, 3000)),
    ]);
  });
}

/** The windows in which a control was exposed with no name: [start, end] in ms. */
function unnamedWindows(frames) {
  const out = [];
  for (let k = 0; k < 3; k++) {
    const i = frames.findIndex(f => f.now[k]?.exposed && f.now[k].name === '');
    if (i < 0) continue;
    const j = frames.findIndex(
      (f, n) => n > i && f.now[k]?.exposed && f.now[k].name !== ''
    );
    out.push({ control: k, from: frames[i].t, to: j < 0 ? null : frames[j].t });
  }
  return out;
}

for (const [name, path] of PAGES) {
  for (const theme of THEMES) {
    for (const lang of LANGS) {
      test(`${name}, ${theme}, ${lang}: settled, no axe finding`, async ({
        page,
      }) => {
        await page.addInitScript(preset, [theme, lang, null]);
        await page.goto(path, { waitUntil: 'domcontentloaded' });
        if (path === '/') {
          await page.waitForFunction(
            () => window.splashScreenEnded === true,
            null,
            { timeout: 15_000 }
          );
        } else {
          await page.waitForLoadState('load');
        }
        await settled(page);
        await page.waitForTimeout(400);
        const r = await new AxeBuilder({ page }).withTags(TAGS).analyze();
        expect(
          r.violations.map(
            v => `${v.id}: ${v.nodes.map(n => n.target.join(' ')).join(', ')}`
          )
        ).toEqual([]);
      });
    }
  }
}

test('front page, genuine startup: findings during the splash are confined to the splash', async ({
  page,
}) => {
  await page.addInitScript(preset, ['midnight', 'en', null]);
  await page.goto('/', { waitUntil: 'commit' });
  const seen = new Set();
  const start = Date.now();
  while (Date.now() - start < 3300) {
    if (
      await page
        .evaluate(() => window.splashScreenEnded === true)
        .catch(() => true)
    )
      break;
    const exposed = await page
      .evaluate(
        () =>
          document
            .querySelector('.gs-brand')
            ?.checkVisibility({
              checkVisibilityCSS: true,
              visibilityProperty: true,
            }) ?? false
      )
      .catch(() => false);
    expect(exposed, 'the shell is not exposed while the splash is up').toBe(
      false
    );
    const r = await new AxeBuilder({ page })
      .withTags(TAGS)
      .analyze()
      .catch(() => null);
    for (const v of r?.violations ?? [])
      for (const n of v.nodes) seen.add(`${v.id} ${n.target.join(' ')}`);
  }
  const allowed = new Set([
    'region #splash',
    'color-contrast .splash-wordmark',
  ]);
  expect([...seen].filter(s => !allowed.has(s))).toEqual([]);
});

for (const motion of ['standard', 'system', 'setting']) {
  test(`front page, ${motion} motion: the controls are named from the first frame they are exposed (bounded)`, async ({
    browser,
  }) => {
    const ctx = await browser.newContext({
      reducedMotion: motion === 'system' ? 'reduce' : 'no-preference',
      serviceWorkers: 'block',
    });
    const page = await ctx.newPage();
    await page.addInitScript(preset, [
      'midnight',
      'en',
      motion === 'setting' ? 'reduce' : null,
    ]);
    await page.addInitScript({ content: FRAME_SAMPLER });
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => window.splashScreenEnded === true, null, {
      timeout: 15_000,
    });
    await page.waitForTimeout(600);
    const frames = await page.evaluate(() => window.__frames);
    const last = frames.at(-1).now;
    expect(last.map(c => c.name)).toEqual([
      'Gravitas home',
      'Language',
      'Theme',
    ]);
    const windows = unnamedWindows(frames);
    for (const w of windows) {
      expect(w.to, 'the window closes').not.toBeNull();
      expect(
        w.to - w.from,
        'and does so within a quarter of a second'
      ).toBeLessThan(250);
    }
    if (motion === 'standard') expect(windows).toEqual([]);
    await ctx.close();
  });
}
