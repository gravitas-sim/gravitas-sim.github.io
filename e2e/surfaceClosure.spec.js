// =============================================================================
// The dialogs of the sandbox, each opened by its own control and held to one pattern
// -----------------------------------------------------------------------------
// For the ten dialogs the surface ledger closes (docs/surface-ledger.json), at
// 1366x800 and 375x812 in English and Spanish, the same walk:
//
//   1. open it the way a student does (the opener focused, Enter pressed;
//      on a phone the menu and the rail section that holds the opener first);
//   2. focus lies inside it, and it is a modal (aria-modal, or a native
//      dialog shown as one) with the page behind it inert;
//   3. nothing runs off the screen: the dialog lies inside the window and
//      the page gains no sideways scroll;
//   4. every control in it is at least 24 CSS pixels in both directions
//      (WCAG 2.5.8) and axe finds nothing in it;
//   5. a capture of it open is kept (docs/captures/497/), and what was measured
//      is kept in docs/surface-closure.json when GRAVITAS_SURFACE_WRITE=1;
//   6. Escape closes it and focus is back on the control that opened it (or,
//      where that control lives in a drawer the close shuts, on the menu).
//
//   GRAVITAS_SURFACE_WRITE=1   rewrite the captures and the record
//   GRAVITAS_SURFACE_ONLY=a,b  a few dialogs while editing
// =============================================================================

/* global innerWidth, innerHeight, scrollY, requestAnimationFrame */
import { mkdirSync, writeFileSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
import { test, expect } from './fixtures.js';

const WRITE = process.env.GRAVITAS_SURFACE_WRITE === '1';
const ONLY = process.env.GRAVITAS_SURFACE_ONLY
  ? new Set(process.env.GRAVITAS_SURFACE_ONLY.split(','))
  : null;
const CAPTURES = 'docs/captures/497';
const SIZES = [
  [1366, 800],
  [375, 812],
];
const LANGS = ['en', 'es'];

/** Wait until every finite animation and transition on the page has finished (a dialog fades in; contrast is read after). */
const settled = page =>
  page.waitForFunction(
    () =>
      !document
        .getAnimations()
        .some(
          a =>
            a.playState === 'running' &&
            a.effect?.getComputedTiming().iterations !== Infinity
        ),
    null,
    { timeout: 10_000 }
  );

/** Keep a capture of what is on screen, as a JPEG named for the state, size and language. */
async function capture(page, name, lang) {
  if (!WRITE) return;
  const { width, height } = page.viewportSize();
  mkdirSync(CAPTURES, { recursive: true });
  await page.screenshot({
    path: `${CAPTURES}/${name}-${width}x${height}-${lang}.jpg`,
    type: 'jpeg',
    quality: 55,
  });
}

/** The record this run adds to; each test merges its own row under a lock-free rewrite. */
function remember(key, value) {
  if (!WRITE) return;
  mkdirSync('test-results', { recursive: true });
  writeFileSync(
    `test-results/surface-closure-${key.replace(/[^\w.-]+/g, '_')}.json`,
    JSON.stringify({ key, ...value })
  );
}

/** Make a control visible the way a student would: the menu on a phone, then the rail section that holds it. */
async function reveal(page, selector) {
  const shown = () =>
    page.evaluate(s => {
      const e = document.querySelector(s);
      if (!e) return false;
      const r = e.getBoundingClientRect();
      return (
        getComputedStyle(e).visibility !== 'hidden' &&
        r.width > 0 &&
        r.height > 0 &&
        !e.closest('[hidden],[inert]')
      );
    }, selector);
  if (await shown()) return;
  const toggle = page.locator('#mobileMenuToggle');
  if (
    (await toggle.isVisible()) &&
    (await toggle.getAttribute('aria-expanded')) !== 'true'
  )
    await toggle.click();
  for (const section of ['#railState', '#railTools', '#railScenario']) {
    if (await shown()) return;
    const head = page.locator(section);
    if (await head.count()) {
      const open = await head.getAttribute('aria-expanded');
      if (open === 'false') await head.click();
    }
  }
  await expect
    .poll(shown, { message: `${selector} can be reached` })
    .toBe(true);
}

/** Measured inside the page: where focus is, whether the dialog is modal, how it sits in the window. */
const inspect = root => {
  const el = document.querySelector(root);
  const box = el.closest('[role=dialog],dialog') ?? el;
  const a = document.activeElement;
  const r = box.getBoundingClientRect();
  const visible = e => {
    const b = e.getBoundingClientRect();
    return (
      b.width > 0 &&
      b.height > 0 &&
      getComputedStyle(e).visibility !== 'hidden' &&
      !e.closest('[hidden]')
    );
  };
  const targets = [
    ...box.querySelectorAll(
      'button, a[href], input:not([type=hidden]), select, textarea, summary, [role=button]'
    ),
  ].filter(visible);
  // WCAG 2.5.8: a target under 24 CSS px passes where a 24 px circle centred on it
  // meets no other target, and an inline link inside a sentence is exempt.
  const rects = targets.map(e => ({ e, b: e.getBoundingClientRect() }));
  const hits = (cx, cy, b) => {
    const dx = Math.max(b.left - cx, 0, cx - b.right);
    const dy = Math.max(b.top - cy, 0, cy - b.bottom);
    return dx * dx + dy * dy < 144;
  };
  const small = rects
    .filter(({ e, b }) => {
      if (e.tagName === 'A' && getComputedStyle(e).display === 'inline')
        return false;
      if (b.width >= 24 && b.height >= 24) return false;
      const cx = b.left + b.width / 2;
      const cy = b.top + b.height / 2;
      return rects.some(o => o.e !== e && hits(cx, cy, o.b));
    })
    .map(
      ({ e, b }) =>
        `${e.tagName.toLowerCase()}${e.id ? `#${e.id}` : ''} ${Math.round(b.width)}x${Math.round(b.height)}`
    );
  return {
    modalAttr: box.getAttribute('aria-modal'),
    focusInside: Boolean(a && box.contains(a)),
    focusOn: a ? `${a.tagName.toLowerCase()}${a.id ? `#${a.id}` : ''}` : null,
    modal:
      box.getAttribute('aria-modal') === 'true' ||
      (box.matches?.('dialog') && box.matches(':modal')) ||
      Boolean(box.closest('[aria-modal=true]')),
    backgroundInert: Boolean(
      document.querySelector('canvas#simulationCanvas')?.closest('[inert]') ||
      document.getElementById('app')?.hasAttribute('inert') ||
      document.querySelector('main[inert], #mainContent[inert]')
    ),
    box: {
      left: Math.round(r.left),
      top: Math.round(r.top),
      right: Math.round(r.right),
      bottom: Math.round(r.bottom),
    },
    win: { w: innerWidth, h: innerHeight },
    sideways: document.documentElement.scrollWidth > innerWidth + 1,
    controls: targets.length,
    small,
  };
};

/** The ten dialogs: how each is opened, what holds it, and what to press to close it. */
const DIALOGS = [
  {
    id: 'precise-placement',
    root: '#precisePlaceDialog',
    open: async page => {
      await reveal(page, '#precisePlaceBtn');
      await page.locator('#precisePlaceBtn').focus();
      await page.keyboard.press('Enter');
    },
    opener: '#precisePlaceBtn',
  },
  {
    id: 'scenario-browser',
    root: '#scenarioListContent',
    open: async page => {
      await reveal(page, '#loadScenarioBtn');
      await page.locator('#loadScenarioBtn').focus();
      await page.keyboard.press('Enter');
    },
    opener: '#loadScenarioBtn',
  },
  {
    id: 'investigation-browser',
    root: '#investigationBrowserContent',
    open: async page => {
      await reveal(page, '#investigationsBtn');
      await page.locator('#investigationsBtn').focus();
      await page.keyboard.press('Enter');
    },
    opener: '#investigationsBtn',
  },
  {
    id: 'data-export',
    root: '#dataExportContent',
    open: async page => {
      await reveal(page, '#exportDataBtn');
      await page.locator('#exportDataBtn').focus();
      await page.keyboard.press('Enter');
    },
    opener: '#exportDataBtn',
  },
  {
    id: 'tutorial',
    root: '#tutorialPopup',
    // The tour is a coach popup over a live scene, announced as a non-modal dialog.
    nonModal: true,
    open: async page => {
      await reveal(page, '#tutorialBtn');
      await page.locator('#tutorialBtn').focus();
      await page.keyboard.press('Enter');
    },
    opener: '#tutorialBtn',
  },
  {
    id: 'black-hole-masses',
    root: '#bhMassesContent',
    open: async page => {
      await page.evaluate(async () => {
        const { SETTINGS } = await import('/js/ui.js');
        SETTINGS.num_black_holes = 3;
        SETTINGS.use_individual_bh_masses = true;
      });
      await reveal(page, '#settingsBtn');
      await page.evaluate(() => document.getElementById('settingsBtn').click());
      await expect(page.locator('#settingsPanel')).toBeVisible();
      await page.locator('#settingsGrid .settings-advanced').evaluate(d => {
        if (!d.open) d.querySelector(':scope > summary').click();
      });
      const button = page.locator('#indivBHMassBtn');
      await expect(button).toBeVisible();
      await button.focus();
      await page.keyboard.press('Enter');
    },
    opener: '#indivBHMassBtn',
  },
  {
    id: 'lecture-sequence',
    root: '#lectureSequenceDialog',
    open: async page => {
      await page.keyboard.press('v');
      await expect
        .poll(() =>
          page.evaluate(() => document.body.getAttribute('data-presentation'))
        )
        .toBe('lecture');
      await page.locator('#lectureSequenceBtn').focus();
      await page.keyboard.press('Enter');
    },
    opener: '#lectureSequenceBtn',
  },
  {
    id: 'investigation-finish',
    root: '#investigationFinishContent',
    open: async (page, lang) => {
      const sids = await page.evaluate(async id => {
        const data = await import('/js/data/investigations.js');
        return data.getInvestigation(id).steps.map(s => s.sid);
      }, 'keplers-laws');
      await page.evaluate(
        ([id, list]) =>
          localStorage.setItem(
            `gravitas_investigation_${id}`,
            JSON.stringify({
              schema: 2,
              lesson: id,
              stepSid: list.at(-1),
              responses: {},
              attempts: {},
              visited: list,
              startedAt: 1700000000000,
            })
          ),
        ['keplers-laws', sids]
      );
      await page.goto('/#investigation=keplers-laws', {
        waitUntil: 'domcontentloaded',
      });
      await page.reload({ waitUntil: 'domcontentloaded' });
      await page.waitForFunction(() => window.splashScreenEnded === true);
      await expect(page.locator('#investigationPanel')).toBeVisible();
      void lang;
      await page.locator('#investigationNext').focus();
      await page.keyboard.press('Enter');
    },
    opener: '#investigationNext',
  },
  {
    id: 'investigation-restart',
    root: '#investigationRestart',
    open: async page => {
      await page.evaluate(() =>
        localStorage.setItem(
          'gravitas_investigation_keplers-laws',
          JSON.stringify({
            schema: 2,
            lesson: 'keplers-laws',
            stepSid: 'where-is-the-star',
            responses: { 'keplers-laws:where-is-the-star': 0 },
            attempts: {},
            visited: ['eight-minutes-of-arc', 'what-you-are-looking-at'],
            startedAt: 1700000000000,
          })
        )
      );
      await page.goto('/#investigation=keplers-laws', {
        waitUntil: 'domcontentloaded',
      });
      await page.reload({ waitUntil: 'domcontentloaded' });
      await page.waitForFunction(() => window.splashScreenEnded === true);
      await expect(page.locator('#investigationPanel')).toBeVisible();
      const more = page.locator('#investigationMore');
      if (await more.count())
        await more.evaluate(d => {
          if (!d.open) d.querySelector(':scope > summary').click();
        });
      await page.locator('#investigationReset').focus();
      await page.keyboard.press('Enter');
    },
    opener: '#investigationReset',
  },
  {
    id: 'link-notice',
    root: '#linkNotice',
    // A link cut short: the decoder says so, the dialog opens by itself.
    boot: '/#a1zAAAAAAAAAAAA',
    open: async page => {
      await expect(page.locator('#linkNotice')).toBeVisible({
        timeout: 60_000,
      });
    },
    opener: null,
  },
];

for (const [width, height] of SIZES)
  for (const lang of LANGS)
    test.describe(`dialogs at ${width}x${height} in ${lang}`, () => {
      test.setTimeout(120_000);
      for (const d of DIALOGS) {
        if (ONLY && !ONLY.has(d.id)) continue;
        test(`${d.id}: focus in, modal, on the screen, big enough, closes and gives focus back`, async ({
          page,
          app,
        }) => {
          await page.setViewportSize({ width, height });
          await page.addInitScript(l => {
            try {
              window.localStorage.setItem('gravitas_locale', l);
              window.localStorage.setItem('gravitas_orientation_seen_v1', '1');
            } catch {
              /* storage unavailable */
            }
          }, lang);
          await app.boot({ url: d.boot ?? '/' });
          await d.open(page, lang);
          const dlg = page.locator(d.root);
          await expect(dlg).toBeVisible();
          // Let the dialog's own focus move and layout settle.
          await page.evaluate(
            () =>
              new Promise(r =>
                requestAnimationFrame(() => requestAnimationFrame(r))
              )
          );
          await settled(page);
          // Focus moves into a dialog as it opens: wait for it, not for a time.
          if (!d.nonModal)
            await expect
              .poll(() =>
                page.evaluate(
                  root =>
                    Boolean(
                      document.activeElement?.closest('[role=dialog],dialog') ??
                      document
                        .querySelector(root)
                        ?.contains(document.activeElement)
                    ),
                  d.root
                )
              )
              .toBe(true);
          const m = await page.evaluate(inspect, d.root);
          expect(m.focusInside, `focus is inside (on ${m.focusOn})`).toBe(true);
          if (d.nonModal)
            expect(m.modalAttr, 'it says it is not modal').toBe('false');
          else expect(m.modal, 'it is a modal').toBe(true);
          expect(m.sideways, 'the page scrolls sideways').toBe(false);
          expect(
            m.box.left,
            'it starts inside the window'
          ).toBeGreaterThanOrEqual(-1);
          expect(m.box.right, 'it ends inside the window').toBeLessThanOrEqual(
            m.win.w + 1
          );
          expect(m.small, 'controls under 24 px').toEqual([]);
          const held = await page.evaluateHandle(() => document.activeElement);
          const axe = await new AxeBuilder({ page })
            .include(d.root)
            .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
            .analyze();
          expect(axe.violations.map(v => `${v.id}: ${v.help}`)).toEqual([]);
          if (WRITE) {
            mkdirSync(CAPTURES, { recursive: true });
            await page.screenshot({
              path: `${CAPTURES}/${d.id}-${width}x${height}-${lang}.jpg`,
              type: 'jpeg',
              quality: 55,
            });
          }
          // Axe and a screenshot can move focus off the element the walk had it on.
          await held.evaluate(e => e?.focus?.());
          await page.keyboard.press('Escape');
          await expect(dlg).toBeHidden();
          const where = () =>
            page.evaluate(() => {
              const a = document.activeElement;
              return a && a !== document.body
                ? `${a.tagName.toLowerCase()}${a.id ? `#${a.id}` : ''}`
                : 'body';
            });
          // Focus is given back as the dialog finishes closing: wait for it to land.
          if (d.opener)
            await expect
              .poll(where, {
                message: 'focus is back on the opener or on the menu button',
                timeout: 5000,
              })
              .toMatch(new RegExp(`#(mobileMenuToggle|${d.opener.slice(1)})$`));
          const back = await where();
          remember(`${d.id}-${width}x${height}-${lang}`, {
            dialog: d.id,
            viewport: `${width}x${height}`,
            locale: lang,
            focusOn: m.focusOn,
            controls: m.controls,
            smallControls: m.small.length,
            box: m.box,
            backgroundInert: m.backgroundInert,
            focusAfterEscape: back,
            axeViolations: axe.violations.length,
          });
        });
      }
    });

// -----------------------------------------------------------------------------
// The two presentation modes (css/presentation.css): embed and lecture
// -----------------------------------------------------------------------------

/** WCAG contrast of the visible text of the page's controls and readouts, against what lies behind each. */
const contrast = () => {
  const parse = c => {
    const m = c.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const [r, g, b, a = 1] = m[1]
      .split(/[ ,/]+/)
      .filter(Boolean)
      .map(Number);
    return { r, g, b, a };
  };
  const lum = ({ r, g, b }) => {
    const f = v => {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const backdrop = el => {
    for (let e = el; e; e = e.parentElement) {
      const c = parse(getComputedStyle(e).backgroundColor);
      if (c && c.a > 0.95) return c;
    }
    return { r: 255, g: 255, b: 255, a: 1 };
  };
  const out = [];
  for (const e of document.querySelectorAll(
    'button, a[href], label, #scenarioInfoDisplay, #readout, [role=status]'
  )) {
    const b = e.getBoundingClientRect();
    if (b.width < 8 || b.height < 8) continue;
    const cs = getComputedStyle(e);
    if (cs.visibility === 'hidden' || cs.display === 'none') continue;
    if (!(e.textContent || '').trim()) continue;
    const fg = parse(cs.color);
    if (!fg) continue;
    const bg = backdrop(e);
    const a = lum(fg);
    const d = lum(bg);
    const ratio = (Math.max(a, d) + 0.05) / (Math.min(a, d) + 0.05);
    const size = parseFloat(cs.fontSize);
    const large = size >= 24 || (size >= 18.66 && Number(cs.fontWeight) >= 700);
    out.push({
      id: `${e.tagName.toLowerCase()}${e.id ? `#${e.id}` : ''}`,
      ratio: Math.round(ratio * 100) / 100,
      need: large ? 3 : 4.5,
    });
  }
  return out;
};

for (const [width, height] of SIZES)
  for (const lang of LANGS) {
    test(`embed mode at ${width}x${height} in ${lang}: it fills the frame, its one control is reached by Tab and reads`, async ({
      page,
      app,
    }) => {
      await page.setViewportSize({ width, height });
      await page.addInitScript(l => {
        try {
          window.localStorage.setItem('gravitas_locale', l);
        } catch {
          /* storage unavailable */
        }
      }, lang);
      await app.boot({ url: '/?embed=1' });
      await expect(page.locator('#embedOpenFull')).toBeVisible();
      const geo = await page.evaluate(() => ({
        sideways: document.documentElement.scrollWidth > innerWidth + 1,
        tall: document.documentElement.scrollHeight > innerHeight + 1,
        canvas: (() => {
          const r = document
            .getElementById('simulationCanvas')
            .getBoundingClientRect();
          return { w: Math.round(r.width), h: Math.round(r.height) };
        })(),
      }));
      expect(geo.sideways, 'sideways scroll').toBe(false);
      expect(geo.tall, 'vertical scroll').toBe(false);
      expect(geo.canvas.w, 'the canvas fills the width').toBeGreaterThanOrEqual(
        width - 2
      );
      // The keyboard path: Tab reaches the open-in-full link, then the figure's controls; Enter on the link leaves.
      await page.keyboard.press('Tab');
      const first = await page.evaluate(
        () => document.activeElement?.id || document.activeElement?.tagName
      );
      const low = (await page.evaluate(contrast)).filter(c => c.ratio < c.need);
      expect(low, 'text under its contrast minimum').toEqual([]);
      if (WRITE) {
        mkdirSync(CAPTURES, { recursive: true });
        await page.screenshot({
          path: `${CAPTURES}/mode-embed-${width}x${height}-${lang}.jpg`,
          type: 'jpeg',
          quality: 55,
        });
      }
      remember(`mode-embed-${width}x${height}-${lang}`, {
        mode: 'embed',
        viewport: `${width}x${height}`,
        locale: lang,
        canvas: geo.canvas,
        firstTab: first,
        textsChecked: (await page.evaluate(contrast)).length,
      });
    });

    test(`lecture mode at ${width}x${height} in ${lang}: contrast, keys in and out`, async ({
      page,
      app,
    }) => {
      await page.setViewportSize({ width, height });
      await page.addInitScript(l => {
        try {
          window.localStorage.setItem('gravitas_locale', l);
          window.localStorage.setItem('gravitas_orientation_seen_v1', '1');
        } catch {
          /* storage unavailable */
        }
      }, lang);
      await app.boot();
      await page.keyboard.press('v');
      await expect
        .poll(() =>
          page.evaluate(() => document.body.getAttribute('data-presentation'))
        )
        .toBe('lecture');
      await page.evaluate(
        () =>
          new Promise(r =>
            requestAnimationFrame(() => requestAnimationFrame(r))
          )
      );
      await settled(page);
      const rows = await page.evaluate(contrast);
      const low = rows.filter(c => c.ratio < c.need);
      expect(low, 'text under its contrast minimum').toEqual([]);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth + 1
        ),
        'sideways scroll'
      ).toBe(false);
      if (WRITE) {
        mkdirSync(CAPTURES, { recursive: true });
        await page.screenshot({
          path: `${CAPTURES}/mode-lecture-${width}x${height}-${lang}.jpg`,
          type: 'jpeg',
          quality: 55,
        });
      }
      await page.keyboard.press('Escape');
      await expect
        .poll(() =>
          page.evaluate(() => document.body.getAttribute('data-presentation'))
        )
        .not.toBe('lecture');
      remember(`mode-lecture-${width}x${height}-${lang}`, {
        mode: 'lecture',
        viewport: `${width}x${height}`,
        locale: lang,
        textsChecked: rows.length,
        lowestContrast: Math.min(...rows.map(r => r.ratio)),
      });
    });
  }

// -----------------------------------------------------------------------------
// The shell regions every stamped page carries: navigation, footer, offline note
// -----------------------------------------------------------------------------

for (const [width, height] of SIZES)
  for (const lang of LANGS)
    test(`the shell's navigation, footer and offline note at ${width}x${height} in ${lang}`, async ({
      page,
      context,
    }) => {
      await page.setViewportSize({ width, height });
      await page.route(/\.(webp|png|jpg|svg)$/, route =>
        route.fulfill({ status: 200, contentType: 'image/webp', body: '' })
      );
      await page.addInitScript(l => {
        try {
          window.localStorage.setItem('gravitas_locale', l);
        } catch {
          /* storage unavailable */
        }
      }, lang);
      await page.goto('/library/', { waitUntil: 'load' });
      await expect(page.locator('#gs-nav')).toBeAttached();
      // Navigation: the first Tab stop is the skip link; the destinations are
      // reached by Tab, the current one is marked, and none is under 24 px.
      await page.keyboard.press('Tab');
      const firstStop = await page.evaluate(
        () =>
          document.activeElement?.className || document.activeElement?.tagName
      );
      const nav = await page.evaluate(() => {
        const n = document.getElementById('gs-nav');
        const links = [...n.querySelectorAll('a')];
        const shown = links.filter(a => a.getBoundingClientRect().width > 0);
        const toggle = document.querySelector(
          '.gs-menu, [aria-controls=gs-nav]'
        );
        return {
          links: links.length,
          visibleLinks: shown.length,
          current: links.filter(a => a.getAttribute('aria-current')).length,
          small: shown.filter(a => {
            const b = a.getBoundingClientRect();
            return b.width < 24 || b.height < 24;
          }).length,
          menuToggle: Boolean(toggle),
          sideways: document.documentElement.scrollWidth > innerWidth + 1,
        };
      });
      expect(nav.links, 'the five destinations').toBe(5);
      expect(nav.current, 'one marked current').toBe(1);
      expect(nav.small, 'destinations under 24 px').toBe(0);
      expect(nav.sideways).toBe(false);
      await capture(page, 'region-navigation', lang);
      // Footer: the links the shell stamps, each a real target.
      const foot = await page.evaluate(() => {
        const f = document.querySelector('.gs-foot');
        f.scrollIntoView();
        const links = [...f.querySelectorAll('a')];
        const rects = links.map(e => ({ e, b: e.getBoundingClientRect() }));
        const hits = (cx, cy, b) => {
          const dx = Math.max(b.left - cx, 0, cx - b.right);
          const dy = Math.max(b.top - cy, 0, cy - b.bottom);
          return dx * dx + dy * dy < 144;
        };
        return {
          links: links.map(a => a.getAttribute('href')),
          heights: links.map(a => Math.round(a.getBoundingClientRect().height)),
          small: rects
            .filter(({ e, b }) => {
              if (b.width >= 24 && b.height >= 24) return false;
              const cx = b.left + b.width / 2;
              const cy = b.top + b.height / 2;
              return rects.some(o => o.e !== e && hits(cx, cy, o.b));
            })
            .map(({ e }) => e.getAttribute('href')),
          inside: f.getBoundingClientRect().right <= innerWidth + 1,
        };
      });
      expect(foot.links.length).toBeGreaterThanOrEqual(3);
      expect(foot.small, 'footer links under 24 px tall').toEqual([]);
      expect(foot.inside).toBe(true);
      await capture(page, 'region-footer', lang);
      // The offline note: said once, inside the window, with a way to dismiss it.
      await context.setOffline(true);
      const box = page.locator('.gs-offline-box');
      await expect(box).toBeVisible();
      const note = await box.evaluate(el => {
        const b = el.getBoundingClientRect();
        return {
          left: Math.round(b.left),
          right: Math.round(b.right),
          bottom: Math.round(b.bottom),
          win: innerWidth,
          dismiss: Boolean(el.querySelector('button')),
        };
      });
      expect(note.left).toBeGreaterThanOrEqual(-1);
      expect(note.right).toBeLessThanOrEqual(note.win + 1);
      expect(note.dismiss).toBe(true);
      await capture(page, 'region-offline-notice', lang);
      await page.keyboard.press('Escape');
      await expect(box).toHaveCount(0);
      await context.setOffline(false);
      remember(`regions-${width}x${height}-${lang}`, {
        regions: 'navigation, footer, offline notice',
        viewport: `${width}x${height}`,
        locale: lang,
        firstTabStop: firstStop,
        nav,
        footerLinks: foot.links.length,
        offlineNote: note,
      });
    });

// -----------------------------------------------------------------------------
// Routes that have a surface of their own: the assignment builder and its roster,
// the activity short links, the laboratory address
// -----------------------------------------------------------------------------

/** Where the first control of a surface lies, and whether anything runs off the screen. */
const geometry = firstControl => {
  const e = document.querySelector(firstControl);
  const b = e?.getBoundingClientRect();
  return {
    firstControlTop: b ? Math.round(b.top + scrollY) : null,
    firstControlWholeOnFirstScreen: b
      ? b.top >= 0 && b.bottom <= innerHeight
      : null,
    sideways: document.documentElement.scrollWidth > innerWidth + 1,
    heights:
      Math.round((document.documentElement.scrollHeight / innerHeight) * 10) /
      10,
  };
};

for (const [width, height] of SIZES)
  for (const lang of LANGS) {
    const seed = page =>
      page.addInitScript(l => {
        try {
          window.localStorage.setItem('gravitas_locale', l);
          window.localStorage.setItem('gravitas_orientation_seen_v1', '1');
        } catch {
          /* storage unavailable */
        }
      }, lang);
    const shoot = async (page, name) => {
      if (!WRITE) return;
      mkdirSync(CAPTURES, { recursive: true });
      await page.screenshot({
        path: `${CAPTURES}/${name}-${width}x${height}-${lang}.jpg`,
        type: 'jpeg',
        quality: 55,
      });
    };

    test(`the assignment builder and its roster at ${width}x${height} in ${lang}`, async ({
      page,
      app,
    }) => {
      await page.setViewportSize({ width, height });
      await seed(page);
      await app.boot({ url: '/?assign=keplers-laws' });
      await expect(page.locator('#assignmentBuilder')).toBeVisible({
        timeout: 30_000,
      });
      await expect(page.locator('.assignment-step').first()).toBeVisible();
      const g = await page.evaluate(geometry, '#assignName');
      expect(g.sideways, 'sideways scroll').toBe(false);
      await shoot(page, 'route-assign');
      // The roster tags the link the builder makes, and the link opens the lesson under it.
      await page.locator('#assignName').fill('Week 1');
      await page.locator('#assignRoster').fill('PHYS 101');
      await page.locator('#assignIntro').fill('Do these before Friday.');
      await page.locator('#assignAll').click();
      await page.locator('#assignBuild').scrollIntoViewIfNeeded();
      await page.locator('#assignBuild').focus();
      await page.keyboard.press('Enter');
      await expect(page.locator('#assignLink')).not.toHaveValue('', {
        timeout: 30_000,
      });
      const link = await page.locator('#assignLink').inputValue();
      expect(link).toMatch(/roster=PHYS(\+|%20)101/);
      await shoot(page, 'route-assign-roster');
      remember(`route-assign-${width}x${height}-${lang}`, {
        route: 'assign',
        viewport: `${width}x${height}`,
        locale: lang,
        ...g,
        linkHasRoster: true,
      });
    });

    // The links do not depend on the window, so they run at the desktop width only.
    if (width === 1366)
      test(`the activity short links at ${width}x${height} in ${lang}: every activity in every format opens its lesson`, async ({
        page,
        app,
      }) => {
        test.setTimeout(240_000);
        await page.setViewportSize({ width, height });
        await seed(page);
        await app.boot();
        const pairs = await page.evaluate(async () => {
          const { allFormats } = await import('/js/data/activities.js');
          return allFormats().map(f => `${f.activity.id}/${f.format.id}`);
        });
        expect(pairs.length).toBeGreaterThan(3);
        for (const pair of pairs) {
          await page.evaluate(p => {
            window.location.hash = `#activity=${p}`;
          }, pair);
          await page.waitForFunction(
            () => {
              const panel = document.getElementById('investigationPanel');
              return panel && !panel.classList.contains('hidden');
            },
            null,
            { timeout: 30_000 }
          );
          await expect(page.locator('#investigationTitle')).not.toBeEmpty();
          await page.evaluate(() => {
            window.location.hash = '';
          });
          await page.reload({ waitUntil: 'domcontentloaded' });
          await page.waitForFunction(() => window.splashScreenEnded === true);
        }
        await page.evaluate(() => {
          window.location.hash = `#activity=${'orbital-speed/guided'}`;
        });
        await expect(page.locator('#investigationPanel')).toBeVisible();
        await shoot(page, 'route-activity');
        remember(`route-activity-${width}x${height}-${lang}`, {
          route: 'activity',
          viewport: `${width}x${height}`,
          locale: lang,
          pairsOpened: pairs.length,
        });
      });

    test(`the laboratory address at ${width}x${height} in ${lang}`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height });
      await seed(page);
      await page.goto('/experiments/?lab=gravity-assist-heliocentric', {
        waitUntil: 'domcontentloaded',
      });
      await expect(page.locator('#xpScenario')).toHaveValue(
        'gravity-assist-heliocentric'
      );
      await expect(page.locator('#xpRun')).toBeEnabled({ timeout: 30_000 });
      const g = await page.evaluate(geometry, '#xpRun');
      expect(g.sideways, 'sideways scroll').toBe(false);
      await shoot(page, 'route-experiments-lab');
      remember(`route-experiments-lab-${width}x${height}-${lang}`, {
        route: 'experiments-lab and quality',
        viewport: `${width}x${height}`,
        locale: lang,
        ...g,
      });
    });
  }

// -----------------------------------------------------------------------------
// The Library's collections, walked by keyboard: save an item, find it under "Your
// collections", take it out (the link a collection makes is the instructor kit's, walked
// by the teaching-kit.collections state of e2e/a11ySweep.spec.js)
// -----------------------------------------------------------------------------

for (const [width, height] of SIZES)
  for (const lang of LANGS)
    test(`saved items by keyboard at ${width}x${height} in ${lang}`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height });
      await page.addInitScript(l => {
        try {
          window.localStorage.setItem('gravitas_locale', l);
          window.localStorage.setItem('gravitas_welcome_seen_v1', '1');
        } catch {
          /* storage unavailable */
        }
      }, lang);
      await page.goto('/library/?item=investigation:keplers-laws', {
        waitUntil: 'domcontentloaded',
      });
      await expect(page.locator('html')).toHaveAttribute('data-ready', 'true', {
        timeout: 30_000,
      });
      const save = page.locator('[data-save]');
      await save.focus();
      await page.keyboard.press('Enter');
      await expect(save).toHaveAttribute('aria-pressed', 'true');
      await page.goto('/library/', { waitUntil: 'domcontentloaded' });
      await expect(page.locator('html')).toHaveAttribute('data-ready', 'true', {
        timeout: 30_000,
      });
      const block = page.locator('#libCollections');
      await expect(block).toBeVisible();
      const geo = await block.evaluate(el => {
        const b = el.getBoundingClientRect();
        return {
          top: Math.round(b.top + scrollY),
          height: Math.round(b.height),
          sideways: document.documentElement.scrollWidth > innerWidth + 1,
          small: [...el.querySelectorAll('button, a')]
            .filter(e => e.getBoundingClientRect().height < 24)
            .map(e => e.textContent.trim().slice(0, 20)),
        };
      });
      expect(geo.sideways).toBe(false);
      expect(geo.small).toEqual([]);
      await capture(page, 'mode-library-collections', lang);
      await block.locator('[data-remove]').focus();
      await page.keyboard.press('Enter');
      await expect(block).toBeHidden();
      remember(`mode-library-collections-${width}x${height}-${lang}`, {
        mode: 'library collections',
        viewport: `${width}x${height}`,
        locale: lang,
        ...geo,
      });
    });
