#!/usr/bin/env node
// =============================================================================
// Input events from the top of the validation and glossary pages to six tasks
// -----------------------------------------------------------------------------
// Development only, outside the gate (a browser run). The same walk as
// tools/model-page-facts.mjs: for each task it counts the input events a reader
// needs from the top of the page until the named element is wholly in view,
// using only the page's visible controls (no browser find), at 1366x800 and
// 375x812, in English and in Spanish. A click or tap on a link or a closed
// disclosure's summary, or one PageDown, is one event; the keyboard count is
// Tab presses to the nearest useful link plus Enter and any PageDowns.
//
//   node tools/reference-page-facts.mjs --label before   record under "before"
//   node tools/reference-page-facts.mjs --label after    record under "after"
//   node tools/reference-page-facts.mjs --print          print, write nothing
//
// The record is docs/reference-page-facts.json: a snapshot of one machine.
// =============================================================================

import { chromium } from 'playwright';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as prettierNamespace from 'prettier';
import { serveStatic } from './static-server.mjs';

const prettier = prettierNamespace.format
  ? prettierNamespace
  : prettierNamespace.default;
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const RECORD = 'docs/reference-page-facts.json';
const LIMIT = 400;

export const VIEWPORTS = [
  { id: '1366x800', width: 1366, height: 800, touch: false },
  { id: '375x812', width: 375, height: 812, touch: true },
];
export const LOCALES = ['en', 'es'];

/** The tasks: a page, the element that must be wholly in view, and the section. */
export const FACTS = [
  {
    id: 'v1',
    page: '/validation/',
    name: 'Reach the area "Eccentric Kepler orbit"',
    section: 'areas',
    target: '#g-eccentric-kepler-orbit h3',
  },
  {
    id: 'v2',
    page: '/validation/',
    name: 'Reach "What this does not establish"',
    section: 'limits',
    target: '#limits',
  },
  {
    id: 'v3',
    page: '/validation/',
    name: 'Reach the control that reruns all checks',
    section: 'valRunBtn',
    target: '#valRunBtn',
  },
  {
    id: 'g1',
    page: '/glossary/',
    name: 'Reach the entry "Roche limit"',
    section: 'terms',
    target: '#t-roche-limit dt',
  },
  {
    id: 'g2',
    page: '/glossary/',
    name: 'Reach "Words we no longer use"',
    section: 'retired',
    target: '#retired-h',
  },
];

/**
 * Runs in the page. Tags the sentence's range and answers geometry questions
 * for the walk. Everything is read from the live DOM at each step.
 */
function installProbe({ target }) {
  const el = [...document.querySelectorAll(target)].find(
    e => e.getClientRects().length > 0
  );
  if (!el) return false;
  const range = document.createRange();
  range.selectNodeContents(el);
  window.__factRange = range;
  return true;
}

/** Per step: the sentence's place and the links that could be used. */
function probeState({ section }) {
  const vh = window.innerHeight;
  const range = window.__factRange;
  const rects = [...range.getClientRects()].filter(r => r.width > 0);
  const top = Math.min(...rects.map(r => r.top));
  const bottom = Math.max(...rects.map(r => r.bottom));
  const inView = top >= 0 && bottom <= vh;
  const docY = top + window.scrollY;
  const closedInside = el => {
    const d = el.closest('details:not([open])');
    return Boolean(d) && !el.closest('summary');
  };
  const shown = el => el.getClientRects().length > 0 && !closedInside(el);
  const links = [];
  for (const a of document.querySelectorAll('a[href^="#"]')) {
    const id = decodeURIComponent(a.getAttribute('href').slice(1));
    const target = id ? document.getElementById(id) : null;
    if (!target || !shown(a) || !shown(target)) {
      // A link inside a closed disclosure: record it with the summary to open.
      const det = a.closest('details:not([open])');
      if (det && target && shown(target)) {
        const r = det.querySelector('summary').getBoundingClientRect();
        links.push({
          id,
          y: target.getBoundingClientRect().top + window.scrollY,
          visible: false,
          summaryX: r.left + Math.min(r.width / 2, 40),
          summaryTop: r.top,
          summaryBottom: r.bottom,
          summaryIndex: [
            ...document.querySelectorAll('a[href], button, summary, select'),
          ].indexOf(det.querySelector('summary')),
        });
      }
      continue;
    }
    // A link that wraps is clicked on its first line: the middle of the whole
    // box can fall in the gap beside it.
    const r = a.getClientRects()[0];
    links.push({
      id,
      y: target.getBoundingClientRect().top + window.scrollY,
      visible: r.top >= 0 && r.bottom <= vh && r.height > 0,
      index: [
        ...document.querySelectorAll('a[href], button, summary, select'),
      ].indexOf(a),
      x: r.left + Math.min(r.width / 2, 40),
      yc: r.top + r.height / 2,
      text: (a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60),
    });
  }
  return {
    inView,
    docY,
    scrollY: window.scrollY,
    vh,
    max: document.documentElement.scrollHeight - vh,
    links,
    section,
    sectionY:
      (
        document.getElementById(section) || document.body
      ).getBoundingClientRect().top + window.scrollY,
  };
}

/** PageDowns (scrolls of the viewport height less 40 px) until the sentence is wholly in view. */
function pageDowns() {
  const range = window.__factRange;
  const vh = window.innerHeight;
  for (let n = 0; n < 400; n++) {
    const rects = [...range.getClientRects()].filter(r => r.width > 0);
    const top = Math.min(...rects.map(r => r.top));
    const bottom = Math.max(...rects.map(r => r.bottom));
    if (top >= 0 && bottom <= vh) return n;
    const before = window.scrollY;
    window.scrollBy(0, vh - 40);
    if (window.scrollY === before) return null;
  }
  return null;
}

async function pointerWalk(page, fact) {
  const route = [];
  await page.evaluate(() => {
    window.scrollTo(0, 0);
    document.activeElement?.blur?.();
  });
  for (let n = 0; n < LIMIT; n++) {
    const s = await page.evaluate(probeState, fact);
    if (s.inView) return { events: n, route };
    // Links that land nearest before the sentence and make progress.
    const lands = l => l.y <= s.docY + 1 && l.y > s.scrollY + s.vh * 0.5;
    const usable = s.links.filter(lands).sort((p, q) => q.y - p.y);
    const best = usable[0];
    if (best && best.visible) {
      await page.mouse.click(best.x, best.yc);
      route.push(`click "${best.text}" (#${best.id})`);
    } else if (best && best.summaryTop >= 0 && best.summaryBottom <= s.vh) {
      await page.mouse.click(
        best.summaryX,
        (best.summaryTop + best.summaryBottom) / 2
      );
      route.push('open the contents disclosure');
    } else {
      await page.mouse.move(5, 5);
      await page.evaluate(() => window.scrollBy(0, window.innerHeight - 40));
      route.push('PageDown');
    }
    await page.waitForTimeout(60);
  }
  return { events: null, route };
}

/** Runs in the page: the cheapest keyboard route to a link that lands before the sentence. */
function keyboardPlan() {
  const range = window.__factRange;
  const rects = [...range.getClientRects()].filter(r => r.width > 0);
  const docY = Math.min(...rects.map(r => r.top)) + window.scrollY;
  const vh = window.innerHeight;
  const stop =
    'a[href], button, summary, select, input, textarea, [tabindex]:not([tabindex="-1"])';
  const rendered = el =>
    el.getClientRects().length > 0 &&
    !(el.closest('details:not([open])') && !el.closest('summary')) &&
    !el.disabled &&
    el.tabIndex >= 0;
  const tabs = [...document.querySelectorAll(stop)].filter(rendered);
  let best = null;
  for (const a of document.querySelectorAll('a[href^="#"]')) {
    const id = decodeURIComponent(a.getAttribute('href').slice(1));
    const target = id ? document.getElementById(id) : null;
    if (!target || target.getClientRects().length === 0) continue;
    const y = target.getBoundingClientRect().top + window.scrollY;
    if (!(y <= docY + 1 && y > vh * 0.5)) continue;
    let cost;
    let how;
    const det = a.closest('details:not([open])');
    // The stop that is the last before the link's own (its summary, for a
    // link in a closed disclosure) and the presses after it.
    let own = a;
    let after = 1;
    if (det) {
      own = det.querySelector('summary');
      // A disclosure that is not drawn at this width (the phone's copy of a
      // list the wide layout shows open) is no route: its summary has no Tab
      // stop, and counting it made the wide figure for the area list 5.
      if (!tabs.includes(own)) continue;
      const inside = [...det.querySelectorAll('a[href], button')];
      after = 1 + inside.indexOf(a) + 1 + 1;
      how = 'Tab to the contents disclosure, Enter, Tab to the link, Enter';
    }
    const iOwn = tabs.indexOf(own);
    if (iOwn < 0) continue;
    cost = iOwn + 1 + after;
    if (!det) how = `Tab x${iOwn + 1}, Enter`;
    // Enter on a link that leads to a place moves the Tab order to that place,
    // so the next Tab is the first stop after it: a task link at the top, then
    // Tab on from where it lands, can be cheaper than Tab from the top to the
    // link itself.
    for (const l of document.querySelectorAll('a[href^="#"]')) {
      // Only the page's own links: the skip link at the top would take the
      // header's stops out of every figure, and the record counts them.
      if (l === a || !tabs.includes(l) || l.closest('summary')) continue;
      if (!l.closest('main')) continue;
      const lid = decodeURIComponent(l.getAttribute('href').slice(1));
      const place = lid ? document.getElementById(lid) : null;
      if (!place || place === target || place.getClientRects().length === 0)
        continue;
      const first = tabs.findIndex(
        el =>
          place === el ||
          place.contains(el) ||
          Boolean(place.compareDocumentPosition(el) & 4 /* following */)
      );
      if (first < 0 || first > iOwn) continue;
      const hop = tabs.indexOf(l) + 1 + 1 + (iOwn - first + 1) + after;
      if (hop < cost) {
        cost = hop;
        how = `Tab x${tabs.indexOf(l) + 1}, Enter "${(l.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 30)}", Tab on x${iOwn - first + 1}${det ? ', Enter, Tab to the link' : ''}, Enter`;
      }
    }
    const entry = {
      id,
      y,
      cost,
      how,
      text: (a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60),
    };
    // The link that lands nearest before the sentence; the cheaper of equals.
    if (
      !best ||
      entry.y > best.y + 1 ||
      (Math.abs(entry.y - best.y) <= 1 && entry.cost < best.cost)
    )
      best = entry;
  }
  return best;
}

async function keyboardWalk(page, fact) {
  await page.evaluate(() => {
    window.scrollTo(0, 0);
    document.activeElement?.blur?.();
    // The pointer walk before this one may have opened a disclosure; the
    // keyboard reader starts from the page as it loads.
    for (const d of document.querySelectorAll('details[open]')) d.open = false;
  });
  const s = await page.evaluate(probeState, fact);
  if (s.inView) return { events: 0, route: [] };
  const plan = await page.evaluate(keyboardPlan);
  let events = 0;
  const route = [];
  if (plan) {
    events += plan.cost;
    route.push(`${plan.how} "${plan.text}" (#${plan.id})`);
    // The link's target is brought to the top of the view.
    await page.evaluate(id => {
      for (const d of document.querySelectorAll('details'))
        if (d.querySelector(`a[href="#${id}"]`)) d.open = true;
      document.getElementById(id).scrollIntoView();
    }, plan.id);
  }
  const k = await page.evaluate(pageDowns);
  if (k === null) return { events: null, route };
  if (k) {
    events += k;
    route.push(`PageDown x${k}`);
  }
  return { events, route };
}

const git = args =>
  execFileSync('git', args, { cwd: ROOT, encoding: 'utf8' }).trim();

async function format(text) {
  const options = JSON.parse(
    readFileSync(path.join(ROOT, '.prettierrc.json'), 'utf8')
  );
  return prettier.format(text, { ...options, parser: 'json' });
}

/** Collapses runs of PageDown in a route for the record. */
function compact(route) {
  const out = [];
  for (const step of route) {
    const last = out[out.length - 1];
    if (step === 'PageDown' && last && /^PageDown/.test(last)) {
      const n = Number(/x(\d+)$/.exec(last)?.[1] ?? 1) + 1;
      out[out.length - 1] = `PageDown x${n}`;
    } else out.push(step);
  }
  return out;
}

async function main(argv) {
  const at = argv.indexOf('--label');
  const label = at >= 0 ? argv[at + 1] : null;
  if (!argv.includes('--print') && !['before', 'after'].includes(label))
    throw new Error('pass --label before, --label after or --print');
  const onlyAt = argv.indexOf('--only');
  const only = onlyAt >= 0 ? argv[onlyAt + 1] : null;
  const server = await serveStatic({ root: ROOT, port: 0 });
  const base = server.url.replace(/\/$/, '');
  const browser = await chromium.launch(
    process.env.CHROMIUM_PATH
      ? { executablePath: process.env.CHROMIUM_PATH }
      : {}
  );
  const version = browser.version();
  const rows = [];
  try {
    for (const viewport of VIEWPORTS) {
      for (const locale of LOCALES) {
        const context = await browser.newContext({
          viewport: { width: viewport.width, height: viewport.height },
          hasTouch: viewport.touch,
          isMobile: viewport.touch,
          deviceScaleFactor: 1,
          serviceWorkers: 'block',
          reducedMotion: 'reduce',
        });
        await context.addInitScript(l => {
          try {
            window.localStorage.setItem('gravitas_locale', l);
          } catch {
            /* storage unavailable */
          }
        }, locale);
        for (const fact of FACTS) {
          if (only && !`${fact.id} ${viewport.id} ${locale}`.includes(only))
            continue;
          const page = await context.newPage();
          const row = {
            fact: fact.id,
            viewport: viewport.id,
            locale,
          };
          try {
            await page.goto(`${base}${fact.page}`, { waitUntil: 'load' });
            await page.waitForSelector('main', { state: 'visible' });
            await page.waitForLoadState('networkidle').catch(() => {});
            await page.waitForTimeout(200);
            row.height_vh = await page.evaluate(
              () =>
                Math.round(
                  (document.documentElement.scrollHeight / window.innerHeight) *
                    10
                ) / 10
            );
            const ok = await page.evaluate(installProbe, fact);
            if (!ok) throw new Error('the sentence is not on the page');
            const p = await pointerWalk(page, fact);
            const k = await keyboardWalk(page, fact);
            row.pointer_events = p.events;
            row.keyboard_events = k.events;
            row.pointer_route = compact(p.route);
            row.keyboard_route = compact(k.route);
          } catch (err) {
            row.error = String(err.message || err)
              .split('\n')[0]
              .slice(0, 300);
          }
          await page.close();
          rows.push(row);
          if (only) console.error(JSON.stringify(row, null, 1));
          process.stderr.write(
            `${row.error ? 'x' : '.'} ${fact.id} ${viewport.id} ${locale} pointer ${row.pointer_events} keyboard ${row.keyboard_events}${row.error ? ` ${row.error}` : ''}\n`
          );
        }
        await context.close();
      }
    }
  } finally {
    await browser.close();
    server.close();
  }
  const measured = {
    commit: git(['rev-parse', '--short=8', 'HEAD']),
    treeClean: git(['status', '--porcelain', '--untracked-files=no']) === '',
    date: new Date().toISOString().slice(0, 10),
    node: process.version,
    chromium: version,
    rows,
  };
  if (argv.includes('--print')) {
    process.stdout.write(JSON.stringify(measured, null, 2));
    return 0;
  }
  const file = path.join(ROOT, RECORD);
  const record = existsSync(file)
    ? JSON.parse(readFileSync(file, 'utf8'))
    : {
        format: 'gravitas.reference-page-facts/1',
        facts: FACTS.map(f => ({
          id: f.id,
          name: f.name,
          section: f.section,
          sentence: f.sentence,
        })),
        conditions: {
          viewports: VIEWPORTS.map(v => v.id),
          locales: LOCALES,
          serviceWorkers: 'blocked',
          motion:
            'reduced, so a link jumps and a count is not a scroll animation',
          server: 'tools/static-server.mjs: no compression, no caching',
          event:
            'a click or tap, a Tab or Enter press, or one PageDown (a scroll of the viewport height less 40 px, the usual page step); the sentence counts when its whole range is inside the viewport',
          limit: `a walk that has not finished in ${LIMIT} events is recorded as null`,
        },
      };
  record[label] = measured;
  writeFileSync(file, await format(JSON.stringify(record)));
  console.log(`wrote ${RECORD} (${label}): ${rows.length} rows`);
  return 0;
}

if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  process.exit(await main(process.argv.slice(2)));
}
