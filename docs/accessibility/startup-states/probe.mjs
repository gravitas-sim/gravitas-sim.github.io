// The startup-state probe of docs/accessibility/startup-states-audit.md.
//
//   node docs/accessibility/startup-states/probe.mjs <cases.json> <out.json>
//
// It reads a list of cases (cases.mjs writes them), opens each in a fresh
// browser context, and records from navigation: a frame sampler for the brand
// link and the two shell selects (and any `watch` selectors), axe-core run back
// to back (`axe`), the browser's own accessibility tree (`cdp`), keyboard
// focus (`keys`) and accessibility snapshots (`snaps`). A case is
//   { id, base, route, viewport:[w,h], theme, lang, until, axe, axeUntil,
//     reduced, motion, skip, load:'slow', cpu, delayCatalogue, failCatalogue,
//     watch:{key:selector}, keys, snaps:[ms], snapSel, cdp:false }
// It changes nothing in the repository and needs a served site.
import { chromium } from 'playwright';
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
import process from 'node:process';

const AXE = readFileSync(
  createRequire(import.meta.url).resolve('axe-core/axe.min.js'),
  'utf8'
);
const TAGS = [
  'wcag2a',
  'wcag2aa',
  'wcag21a',
  'wcag21aa',
  'wcag22aa',
  'best-practice',
];

const PAGE_SCRIPT = cfg => `
(() => {
  const CFG = ${JSON.stringify(cfg)};
  const S = (window.__probe = { samples: [], axe: [], events: [] });
  const SEL = { brand: '.gs-brand', lang: '[data-gs-lang]', theme: '[data-gs-theme]' };
  const vis = el => {
    try { return el.checkVisibility({ checkVisibilityCSS: true, visibilityProperty: true }); } catch { return null; }
  };
  const hiddenByAncestor = el => {
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
      if (n.getAttribute('aria-hidden') === 'true') return 'aria-hidden';
      if (n.hasAttribute('inert')) return 'inert';
    }
    return '';
  };
  const textFrom = (n, skip) => {
    if (n === skip) return '';
    if (n.nodeType === 3) return n.nodeValue;
    if (n.nodeType !== 1) return '';
    const cs = getComputedStyle(n);
    if (cs.display === 'none' || cs.visibility === 'hidden') return '';
    if (n.getAttribute('aria-hidden') === 'true') return '';
    let s = '';
    for (const c of n.childNodes) s += textFrom(c, skip);
    return s;
  };
  const nameOf = el => {
    if (el.getAttribute('aria-label')) return el.getAttribute('aria-label');
    if (el.tagName === 'SELECT') {
      return [...(el.labels || [])].map(l => textFrom(l, el)).join(' ').replace(/\\s+/g, ' ').trim();
    }
    return textFrom(el).replace(/\\s+/g, ' ').trim();
  };
  const WATCH = CFG.watch || {};
  const one = (key) => {
    const el = document.querySelector(SEL[key] || WATCH[key]);
    if (!el) return null;
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    const v = vis(el);
    return {
      visible: v, visibility: cs.visibility, display: cs.display,
      w: Math.round(r.width), h: Math.round(r.height),
      ariaHidden: hiddenByAncestor(el),
      name: nameOf(el),
      focused: document.activeElement === el,
      tab: el.tabIndex >= 0 && !el.disabled,
    };
  };
  const sample = () => {
    const de = document.documentElement;
    if (!de) return;
    const sp = document.getElementById('splash');
    S.samples.push({
      t: Math.round(performance.now()),
      rs: document.readyState,
      startup: de.dataset.startup || '',
      lang: de.getAttribute('lang'),
      theme: de.getAttribute('data-theme') || '',
      splash: sp ? { op: getComputedStyle(sp).opacity, disp: getComputedStyle(sp).display } : null,
      ready: de.dataset.ready || (document.body && document.body.dataset.ready) || '',
      active: document.activeElement && document.activeElement !== document.body
        ? (document.activeElement.id || document.activeElement.className || document.activeElement.tagName).toString().slice(0, 40) : '',
      brand: one('brand'), langSel: one('lang'), themeSel: one('theme'), w: Object.fromEntries(Object.keys(WATCH).map(k => [k, one(k)])),
    });
  };
  S.sample = sample;
  let lastSig = '', lastT = -1e9;
  const gated = () => {
    const n = S.samples.length; sample();
    if (S.samples.length === n) return;
    const s = S.samples[S.samples.length - 1];
    const sig = JSON.stringify([s.startup, s.lang, s.splash && s.splash.disp, [s.brand, s.langSel, s.themeSel, ...Object.values(s.w || {})].map(x => x && [x.visible, x.visibility, x.name])]);
    if (sig === lastSig && s.t - lastT < 100) S.samples.pop(); else { lastSig = sig; lastT = s.t; s.frame = (S.frames = S.frames || 0); }
  };
  const loop = () => { S.frames = (S.frames || 0) + 1; gated(); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
  setInterval(gated, 25);
  addEventListener('DOMContentLoaded', () => S.events.push(['DOMContentLoaded', Math.round(performance.now())]));
  addEventListener('load', () => S.events.push(['load', Math.round(performance.now())]));
  const sum = r => r.map(v => ({
    id: v.id, impact: v.impact,
    nodes: v.nodes.map(n => ({
      target: n.target.join(' '), html: (n.html || '').slice(0, 160),
      data: (n.any.concat(n.all, n.none).find(c => c.data && c.data.contrastRatio !== undefined) || {}).data || null,
      msg: (n.any.concat(n.all, n.none)[0] || {}).message || '',
    })),
  }));
  if (CFG.axe) {
    const go = async () => {
      while (!document.body) await new Promise(r => setTimeout(r, 5));
      const end = CFG.axeUntil || 6000;
      while (performance.now() < end) {
        const t0 = Math.round(performance.now());
        let rec;
        try {
          const res = await axe.run(document, { runOnly: { type: 'tag', values: ${JSON.stringify(TAGS)} }, resultTypes: ['violations', 'incomplete'] });
          rec = { t0, t1: Math.round(performance.now()), startup: document.documentElement.dataset.startup || '', v: sum(res.violations), inc: sum(res.incomplete).filter(x => x.id === 'color-contrast').map(x => ({ id: x.id, n: x.nodes.length })) };
        } catch (e) { rec = { t0, err: String(e).slice(0, 200) }; }
        S.axe.push(rec);
        await new Promise(r => setTimeout(r, CFG.axeGap || 0));
      }
      S.axeDone = true;
    };
    go();
  }
})();
`;

async function cdpSampler(cdp, out, stop, cdpGap = 60) {
  while (!stop.v) {
    const t = Date.now();
    try {
      const { root } = await cdp.send('DOM.getDocument', { depth: 0 });
      const rec = { t };
      for (const [k, sel] of [
        ['brand', '.gs-brand'],
        ['lang', '[data-gs-lang]'],
        ['theme', '[data-gs-theme]'],
      ]) {
        try {
          const { nodeId } = await cdp.send('DOM.querySelector', {
            nodeId: root.nodeId,
            selector: sel,
          });
          if (!nodeId) {
            rec[k] = null;
            continue;
          }
          const { node } = await cdp.send('DOM.describeNode', { nodeId });
          const { nodes } = await cdp.send('Accessibility.getPartialAXTree', {
            backendNodeId: node.backendNodeId,
            fetchRelatives: false,
          });
          const n = nodes[0];
          rec[k] = n
            ? {
                ignored: !!n.ignored,
                role: n.role?.value,
                name: n.name?.value ?? null,
              }
            : null;
        } catch (e) {
          rec[k] = { err: String(e).slice(0, 60) };
        }
      }
      out.push(rec);
    } catch {
      /* no document yet */
    }
    await new Promise(r => setTimeout(r, cdpGap ?? 60));
  }
}

export async function runCase(browser, c) {
  const vp = c.viewport || [1280, 900];
  const ctx = await browser.newContext({
    viewport: { width: vp[0], height: vp[1] },
    reducedMotion: c.reduced ? 'reduce' : 'no-preference',
    serviceWorkers: 'block',
  });
  const page = await ctx.newPage();
  const store = {};
  if (c.theme && c.theme !== 'midnight') store.gravitas_theme = c.theme;
  if (c.lang === 'es') store.gravitas_locale = 'es';
  if (c.motion) store.gravitas_motion = c.motion;
  await ctx.addInitScript(
    ([s, first]) => {
      try {
        for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v);
        if (!first) {
          /* leave welcome unseen: a genuine first visit */
        }
      } catch {
        /* none */
      }
    },
    [store, true]
  );
  if (c.skip) {
    // an internal navigation: the session token is already there
    await ctx.addInitScript(() => {
      try {
        sessionStorage.setItem('gravitas_visit', '1');
      } catch {
        /* none */
      }
    });
  }
  await ctx.addInitScript({
    content:
      (c.axe ? AXE : '') +
      PAGE_SCRIPT({
        axe: !!c.axe,
        axeUntil: c.axeUntil,
        every: c.every,
        axeGap: c.axeGap,
        watch: c.watch,
      }),
  });
  const cdp = await ctx.newCDPSession(page);
  await cdp.send('Accessibility.enable').catch(() => {});
  await cdp.send('DOM.enable').catch(() => {});
  const log = { requests: 0, failed: [] };
  page.on('requestfailed', r => log.failed.push(r.url().slice(-80)));
  page.on('console', m => {
    if (m.type() === 'error') (log.console ||= []).push(m.text().slice(0, 120));
  });
  page.on('pageerror', e =>
    (log.pageerror ||= []).push(String(e).slice(0, 120))
  );
  if (c.load === 'slow') {
    await cdp.send('Network.enable');
    await cdp.send('Network.emulateNetworkConditions', {
      offline: false,
      latency: 400,
      downloadThroughput: (1.6 * 1024 * 1024) / 8,
      uploadThroughput: (0.75 * 1024 * 1024) / 8,
    });
  }
  if (c.cpu) await cdp.send('Emulation.setCPUThrottlingRate', { rate: c.cpu });
  if (c.delayCatalogue) {
    await page.route(
      c.catalogueRe
        ? new RegExp(c.catalogueRe)
        : /\/js\/i18n\/es\.js|chunk-HN5NEECY/,
      async route => {
        await new Promise(r => setTimeout(r, c.delayCatalogue));
        if (c.failCatalogue) return route.abort();
        return route.continue();
      }
    );
  }
  const cdpOut = [];
  const stop = { v: false };
  const sampler =
    c.cdp === false
      ? Promise.resolve()
      : cdpSampler(cdp, cdpOut, stop, c.cdpGap ?? 60);
  const keys = [];
  const url = c.base + c.route;
  const t0 = Date.now();
  const nav = page
    .goto(url, { waitUntil: 'commit' })
    .catch(e => (log.navError = String(e).slice(0, 120)));
  await nav;
  const until = c.until || 3200;
  const snaps = [];
  let nextKey = 0;
  while (Date.now() - t0 < until) {
    const now = Date.now() - t0;
    if (c.keys && now >= nextKey) {
      nextKey = now + 150;
      try {
        await page.keyboard.press('Tab');
        const a = await page.evaluate(() => {
          const e = document.activeElement;
          return {
            t: Math.round(performance.now()),
            tag: e?.tagName,
            cls: (e?.className || '').toString().slice(0, 30),
            id: e?.id || '',
            inHeader: !!e?.closest?.('.gs-shell'),
            data: e?.hasAttribute?.('data-gs-lang')
              ? 'lang'
              : e?.hasAttribute?.('data-gs-theme')
                ? 'theme'
                : e?.classList?.contains('gs-brand')
                  ? 'brand'
                  : '',
          };
        });
        keys.push(a);
      } catch {
        /* navigating */
      }
    }
    if (c.snaps && c.snaps.length && now >= c.snaps[0]) {
      c.snaps.shift();
      try {
        const s = await page
          .locator(c.snapSel || 'header.gs-shell')
          .first()
          .ariaSnapshot({ timeout: 500 });
        snaps.push({ at: now, snap: s.slice(0, c.snapLen || 500) });
      } catch (e) {
        snaps.push({ at: now, snap: 'ERR ' + String(e).slice(0, 80) });
      }
    }
    await new Promise(r => setTimeout(r, 30));
  }
  if (c.axe) {
    const waitEnd = Date.now() + 15000;
    while (Date.now() < waitEnd) {
      const done = await page
        .evaluate(() => !!window.__probe?.axeDone)
        .catch(() => false);
      if (done) break;
      await new Promise(r => setTimeout(r, 200));
    }
  }
  stop.v = true;
  await sampler;
  const probe = await page
    .evaluate(() => ({
      ...window.__probe,
      origin: performance.timeOrigin,
      finalStartup: document.documentElement.dataset.startup,
    }))
    .catch(e => ({ err: String(e) }));
  const finalHeader = await page
    .evaluate(
      () => document.querySelector('header.gs-shell')?.outerHTML.length || 0
    )
    .catch(() => -1);
  await ctx.close();
  // map cdp timestamps to page time
  if (probe.origin)
    for (const r of cdpOut) r.t = Math.round(r.t - probe.origin);
  delete probe.sample;
  return { case: c, probe, cdp: cdpOut, keys, snaps, log, finalHeader };
}

if (process.argv[1].endsWith('probe.mjs')) {
  const cases = JSON.parse(readFileSync(process.argv[2], 'utf8'));
  const browser = await chromium.launch();
  const results = [];
  for (const c of cases) {
    const r = await runCase(browser, c);
    results.push(r);
    console.error('done', c.id);
  }
  console.error('chromium', browser.version());
  writeFileSync(
    process.argv[3],
    JSON.stringify({ chromium: browser.version(), results })
  );
  await browser.close();
}
