#!/usr/bin/env node
// =============================================================================
// The sandbox workspace's states: captures and measurements, at both widths
// -----------------------------------------------------------------------------
// Development only, outside the gate (a browser run). It opens the scene record
// of Prompt 445 (solar-system, midnight, full tier, the record's seed and clock)
// at 1366x800 and at 375x812, and for each state the sandbox's panels can be in
// (the ledger's sandbox rows) it opens the state the way a person does (the Menu
// drawer first on a phone), takes a screenshot and measures it:
//
//   panel          the state's own panel: its box, and whether any open surface
//                  lies over the selected body (a card must not cover it)
//   scene          the share of the canvas still visible beside every open panel
//   targets        pressable controls inside the panel under 24 px (the rule of
//                  tools/touch-targets.json) and under 44 px (recorded)
//   clipped        labels in the panel whose text is cut off, and a panel wider
//                  than the screen
//
//   node tools/workspace-states.mjs --out <dir outside the repo>
//        [--lang en|es|both] [--width 1366|375|both] [--only id,id]
//        [--label before|after] [--no-shots]
//
// It writes <dir>/<label>/<id>-<width>-<lang>.png and states.<label>.json. The
// pictures are an output, not a fixture. The record is one machine, one tree.
// =============================================================================

import { mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { launch, openPage, applyScene } from './scene-capture.mjs';
import { loadRecord } from './scene-record.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > 0 ? process.argv[i + 1] : fallback;
};
const OUT = arg('out', null);
const LANG = arg('lang', 'both');
const WIDTH = arg('width', 'both');
const ONLY = arg('only', '').split(',').filter(Boolean);
const LABEL = arg('label', 'before');
const SHOTS = !process.argv.includes('--no-shots');
if (!OUT) {
  console.error('--out <dir outside the repository> is required');
  process.exit(2);
}

const MENU = '#mobileMenuToggle';

/**
 * One state: `via` is how a person reaches it (a rail control, which on a phone
 * is behind the Menu drawer), `select` selects a body first, `panel` is the
 * element that is the state, `then` is a step inside it.
 */
export const STATES = [
  { id: 'first-screen', panel: null },
  { id: 'rail', rail: true, panel: '.ui-container' },
  { id: 'inspector', select: true, panel: '#objectInspector' },
  {
    id: 'inspector-energy',
    select: true,
    then: '#inspectorTabEnergy',
    panel: '#objectInspector',
  },
  {
    id: 'inspector-edit',
    select: true,
    then: '#bodyEditToggle',
    panel: '#objectInspector',
  },
  { id: 'gallery', via: '#loadScenarioBtn', panel: '#scenarioListContent' },
  { id: 'settings', via: '#settingsBtn', panel: '#settingsPanel' },
  {
    id: 'settings-more',
    via: '#settingsBtn',
    then: '#settingsPanel details.more > summary',
    panel: '#settingsPanel',
  },
  { id: 'builder', via: '#systemBuilderBtn', panel: '[role=dialog]:visible' },
  { id: 'share', via: '#shareBtn', panel: '#shareContent' },
  {
    id: 'tools-light-curve',
    via: '#toggleLightCurve',
    panel: '#lightCurveContainer',
  },
  {
    id: 'tools-radial-velocity',
    via: '#toggleRadialVelocity',
    panel: '#radialVelocityContainer',
  },
  {
    id: 'tools-rotation-curve',
    via: '#toggleRotationCurve',
    panel: '#rotationCurveContainer',
  },
  {
    id: 'tools-astrometry',
    via: '#toggleAstrometry',
    panel: '#astrometryContainer',
  },
  {
    id: 'tools-pause-at-event',
    via: '#togglePauseAtEvent',
    panel: '#pauseAtEventContainer',
  },
  {
    id: 'tools-experiments',
    via: '#toggleExperiments',
    panel: '#experimentsContainer',
  },
  { id: 'tools-notebook', via: '#toggleNotebook', panel: '#notebookContainer' },
  { id: 'sound', hud: '#sonificationToggle', panel: '#soundPanel' },
  {
    id: 'lecture-sequence',
    via: '#lectureBtn',
    panel: '#lectureSequenceDialog',
  },
];

/** Runs in the page: boxes and findings for the state. */
function measure({ panelSel, selected }) {
  const vis = el => {
    if (!el) return false;
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden';
  };
  const box = el => {
    const r = el.getBoundingClientRect();
    return {
      x: Math.round(r.left),
      y: Math.round(r.top),
      w: Math.round(r.width),
      h: Math.round(r.height),
    };
  };
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  let panel = null;
  if (panelSel) {
    panel =
      [...document.querySelectorAll(panelSel.replace(':visible', ''))].find(
        vis
      ) || null;
  }
  const surfaces = [];
  for (const el of document.querySelectorAll(
    '#objectInspector, #settingsPanel, #lightCurveContainer, #radialVelocityContainer, #rotationCurveContainer, #astrometryContainer, #pauseAtEventContainer, #experimentsContainer, #notebookContainer, #scenarioInfoBox, #soundPanel, .ui-container, #lessonPanel, #investigationPanel'
  )) {
    if (vis(el))
      surfaces.push({
        id: el.classList.contains('ui-container') ? 'rail' : el.id,
        ...box(el),
      });
  }
  const out = {
    viewport: { w: vw, h: vh },
    panelFound: !!panel,
    panel: panel ? box(panel) : null,
    surfaces,
    overflowX: document.documentElement.scrollWidth > vw + 1,
  };
  const inside = (s, x, y) =>
    x >= s.x && x <= s.x + s.w && y >= s.y && y <= s.y + s.h;
  if (selected) {
    out.selected = selected;
    out.coveredBy = surfaces
      .filter(s => !(s.id === 'rail' && vw < 768))
      .filter(s => inside(s, selected.x, selected.y))
      .map(s => s.id);
  }
  const canvas = document.getElementById('simulationCanvas');
  if (canvas) {
    const cb = canvas.getBoundingClientRect();
    let free = 0;
    let total = 0;
    const step = 8;
    for (let y = cb.top + step / 2; y < Math.min(cb.bottom, vh); y += step)
      for (let x = cb.left + step / 2; x < Math.min(cb.right, vw); x += step) {
        total++;
        const hidden = surfaces.some(
          s => !(s.id === 'rail' && vw < 768) && inside(s, x, y)
        );
        if (!hidden) free++;
      }
    out.sceneVisible = total ? Math.round((free / total) * 100) : null;
  }
  if (panel) {
    const small = [];
    const under44 = [];
    const clipped = [];
    const pressable = panel.querySelectorAll(
      'button, a[href], input:not([type=hidden]), select, summary, [role=button], [role=tab]'
    );
    const label = el =>
      (el.id || el.getAttribute('aria-label') || el.textContent || el.tagName)
        .trim()
        .replace(/\s+/g, ' ')
        .slice(0, 40);
    for (const el of pressable) {
      if (!vis(el)) continue;
      const r = el.getBoundingClientRect();
      const slider = el.type === 'range';
      const h = Math.round(r.height);
      const w = Math.round(r.width);
      if (slider ? h < 24 : w < 24 || h < 24)
        small.push({ name: label(el), w, h });
      else if (!slider && (w < 44 || h < 44))
        under44.push({ name: label(el), w, h });
    }
    for (const el of panel.querySelectorAll('*')) {
      if (!vis(el)) continue;
      const cs = getComputedStyle(el);
      const clips =
        cs.overflowX !== 'visible' || cs.textOverflow === 'ellipsis';
      if (clips && el.scrollWidth > el.clientWidth + 1 && el.clientWidth > 0) {
        const own = [...el.childNodes].some(
          n => n.nodeType === 3 && n.textContent.trim()
        );
        if (own || el.tagName === 'BUTTON')
          clipped.push({
            name: label(el),
            over: el.scrollWidth - el.clientWidth,
          });
      }
    }
    const pb = panel.getBoundingClientRect();
    out.panelOffscreen =
      pb.left < -1 || pb.right > vw + 1 || pb.top < -1 || pb.bottom > vh + 1;
    out.smallTargets = small;
    out.under44 = under44.length;
    out.under44List = under44.slice(0, 12);
    out.clipped = clipped.slice(0, 12);
  }
  return out;
}

async function openRail(page, phone) {
  if (!phone) return;
  const open = await page.evaluate(() =>
    document.getElementById('controlRail')?.classList.contains('is-open')
  );
  if (!open) await page.locator(MENU).click();
  await page.waitForTimeout(250);
}

async function run() {
  const widths = WIDTH === 'both' ? [1366, 375] : [Number(WIDTH)];
  const langs = LANG === 'both' ? ['en', 'es'] : [LANG];
  const rig = await launch();
  const results = [];
  try {
    for (const width of widths) {
      const phone = width < 768;
      const record = loadRecord(
        join(
          ROOT,
          `tests/fixtures/scene-records/solar-system-midnight-${width}.json`
        )
      );
      for (const lang of langs) {
        for (const st of STATES) {
          if (ONLY.length && !ONLY.includes(st.id)) continue;
          const page = await openPage(rig.browser, rig.origin, record, {
            reducedMotion: true,
          });
          const row = { id: st.id, width, lang, error: null };
          try {
            if (lang !== 'en') {
              await page.evaluate(
                l => localStorage.setItem('gravitas_locale', l),
                lang
              );
              await page.reload({ waitUntil: 'load' });
              await page.waitForFunction(
                () => window.splashScreenEnded === true
              );
            }
            await applyScene(page, record);
            let selected = null;
            if (st.select) {
              selected = await page.evaluate(async () => {
                const p = await import('/js/physics.js');
                const ui = await import('/js/ui.js');
                const planet = (p.planets || []).find(b => b.alive !== false);
                const pick = planet || p.stars.find(b => b.alive !== false);
                const hit = p.findObjectAtPosition(pick.pos);
                ui.showObjectInspector(hit.object, hit.type);
                const c = document.getElementById('simulationCanvas');
                const s = p.world_to_screen(pick.pos);
                const cb = c.getBoundingClientRect();
                return {
                  name: pick.name ?? pick.id,
                  x: Math.round(cb.left + (s.x * cb.width) / c.width),
                  y: Math.round(cb.top + (s.y * cb.height) / c.height),
                };
              });
              await page.waitForTimeout(400);
            }
            if (st.rail) await openRail(page, phone);
            if (st.via) {
              await openRail(page, phone);
              // A press on a section's heading is the step a person takes to
              // reach a control in a closed section (one section open on a
              // phone, js/controls.js).
              await page.evaluate(sel => {
                const el = document.querySelector(sel);
                const body = el?.closest('.rail-section');
                const toggle = body
                  ? document.getElementById(
                      body.getAttribute('aria-labelledby')
                    )
                  : null;
                if (toggle && toggle.getAttribute('aria-expanded') !== 'true')
                  toggle.click();
              }, st.via);
              await page.waitForTimeout(200);
              await page.locator(st.via).first().click({ timeout: 5000 });
              await page.waitForTimeout(500);
            }
            if (st.hud) {
              await page.locator(st.hud).first().click({ timeout: 5000 });
              await page.waitForTimeout(400);
            }
            if (st.then) {
              await page.locator(st.then).first().click({ timeout: 5000 });
              await page.waitForTimeout(500);
            }
            Object.assign(
              row,
              await page.evaluate(measure, { panelSel: st.panel, selected })
            );
            if (SHOTS) {
              const dir = join(OUT, LABEL);
              mkdirSync(dir, { recursive: true });
              await page.screenshot({
                path: join(dir, `${st.id}-${width}-${lang}.png`),
              });
            }
          } catch (e) {
            row.error = String(e.message).split('\n')[0];
          }
          results.push(row);
          const flag = row.error
            ? `ERROR ${row.error}`
            : [
                row.panelFound || !st.panel ? '' : 'no-panel',
                row.coveredBy?.length ? `covers:${row.coveredBy}` : '',
                row.smallTargets?.length
                  ? `small:${row.smallTargets.length}`
                  : '',
                row.clipped?.length ? `clipped:${row.clipped.length}` : '',
                row.overflowX ? 'overflowX' : '',
                row.panelOffscreen ? 'offscreen' : '',
                row.sceneVisible != null ? `scene:${row.sceneVisible}%` : '',
              ]
                .filter(Boolean)
                .join(' ');
          console.log(`${st.id.padEnd(24)} ${width} ${lang}  ${flag}`);
          await page.close();
        }
      }
    }
  } finally {
    await rig.close();
  }
  mkdirSync(OUT, { recursive: true });
  writeFileSync(
    join(OUT, `states.${LABEL}.json`),
    JSON.stringify({ label: LABEL, results }, null, 1) + '\n'
  );
}

run().catch(e => {
  console.error(e);
  process.exit(1);
});
