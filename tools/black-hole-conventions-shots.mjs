#!/usr/bin/env node
// =============================================================================
// Captures of the black-hole scenes, for the conventions work
// -----------------------------------------------------------------------------
// Development only. Builds the reference cases from the committed black-hole-lab
// scene record (tests/fixtures/scene-records), changing only what a case names:
// the scenario, the zoom, the viewport, the pixel ratio and the quality tier.
// Every case is then run to the record's simulated time on the fake clock
// (tools/scene-capture.mjs), so a before and an after of the same case differ
// only in what the change did.
//
//   node tools/black-hole-conventions-shots.mjs --out <dir outside the repo> --tag before
//   node tools/black-hole-conventions-shots.mjs --out <dir> --tag after
//   node tools/black-hole-conventions-shots.mjs --set decision --out <dir>
//        the pictures put to the maintainer: the tint kept and removed, and the
//        compressed and to-scale disc, one view each
//
// The reference set is five views (black-hole-lab at zoom 1.5 and 6, binary-bh,
// tidal-disruption-event, gw150914) at 1366x800 and 375x812, pixel ratio 1 and 2,
// on the low and full tiers.
//
// Options, applied after the world is built and before the shot:
//   tint=on|off          SETTINGS.dynamic_object_properties
//   disc=compressed|toScale   the disc-scale choice (js/blackHole/conventions.js)
//   explain=on|off       the "Explain this view" overlay
//
// Writes <tag>-<case>-<viewport>-r<ratio>-<tier>[-<option tag>].png and an
// index.json with a hash and the hole's drawn radius in pixels for each. The
// images are an output and not a fixture: outside the checkout unless --set
// decision, whose few pictures are the ones kept in docs/captures.
// =============================================================================

import { mkdirSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { launch, openPage, applyScene } from './scene-capture.mjs';
import { loadRecord } from './scene-record.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const BASE = join(
  ROOT,
  'tests/fixtures/scene-records/black-hole-lab-midnight-1366.json'
);

/** The views, each at its scenario's own zoom unless the case names another. */
const CASES = [
  { id: 'black-hole-lab-z1_5', scenario: 'black-hole-lab', zoom: 1.5 },
  { id: 'black-hole-lab-z6', scenario: 'black-hole-lab', zoom: 6 },
  { id: 'binary-bh', scenario: 'binary-bh', zoom: 1.5 },
  {
    id: 'tidal-disruption-event',
    scenario: 'tidal-disruption-event',
    zoom: 0.7,
  },
  { id: 'gw150914', scenario: 'gw150914', zoom: 1.7 },
];
/** Extra views for the tint, where a large hole's reach is widest. */
const TINT_CASES = [
  { id: 'supermassive-bh', scenario: 'supermassive-bh', zoom: 1.5 },
  { id: 'galactic-collision', scenario: 'galactic-collision', zoom: 1.5 },
];
const VIEWPORTS = [
  { id: '1366x800', width: 1366, height: 800 },
  { id: '375x812', width: 375, height: 812 },
];

const args = process.argv.slice(2);
const arg = (name, fallback) =>
  args.includes(name) ? args[args.indexOf(name) + 1] : fallback;
const OUT = resolve(arg('--out', ''));
const TAG = arg('--tag', 'shot');
const SET = arg('--set', 'reference');
const ONLY = arg('--only', '');
if (!arg('--out')) {
  console.error('usage: --out <dir> [--tag name] [--set reference|decision]');
  process.exit(2);
}

/** The jobs: a case, a viewport, a ratio, a tier and the options. */
function jobs() {
  if (SET === 'decision') {
    const v = VIEWPORTS[0];
    const out = [];
    for (const c of [CASES[0], CASES[1], CASES[2], ...TINT_CASES]) {
      for (const tint of ['on', 'off']) {
        out.push({
          c,
          v,
          ratio: 1,
          tier: 'full',
          opts: { tint },
          tag: `tint-${tint}`,
        });
      }
    }
    for (const c of [CASES[1], CASES[3]]) {
      for (const disc of ['compressed', 'toScale']) {
        out.push({
          c,
          v,
          ratio: 1,
          tier: 'full',
          opts: { disc, explain: 'on' },
          tag: `disc-${disc}`,
        });
      }
    }
    out.push({
      c: CASES[0],
      v,
      ratio: 1,
      tier: 'low',
      opts: { explain: 'on' },
      tag: 'low-tier-notice',
    });
    return out;
  }
  const out = [];
  for (const c of CASES)
    for (const v of VIEWPORTS)
      for (const ratio of [1, 2])
        for (const tier of ['low', 'full'])
          out.push({ c, v, ratio, tier, opts: {}, tag: '' });
  return out;
}

const sha = buf => createHash('sha256').update(buf).digest('hex').slice(0, 16);
mkdirSync(OUT, { recursive: true });

const base = loadRecord(BASE);
const L = await launch();
const index = [];
try {
  for (const job of jobs()) {
    const name = [TAG, job.c.id, job.v.id, `r${job.ratio}`, job.tier, job.tag]
      .filter(Boolean)
      .join('-');
    if (ONLY && !name.includes(ONLY)) continue;
    const record = JSON.parse(JSON.stringify(base));
    record.id = name;
    record.scenario = job.c.scenario;
    record.viewport = { width: job.v.width, height: job.v.height };
    record.pixelRatio = job.ratio;
    record.qualityTier = job.tier;
    record.camera.zoom = job.c.zoom;
    // The card is a lesson-sized panel on a phone; the capture is of the canvas.
    record.cardOpen = false;
    const page = await openPage(L.browser, L.origin, record, {
      fakeClock: true,
    });
    try {
      const report = await applyScene(page, record, { driven: true });
      const probe = await page.evaluate(
        async ({ opts }) => {
          const ui = await import('/js/ui.js');
          const physics = await import('/js/physics.js');
          // The page's own door to the engine's copy of the settings.
          const patch = {};
          if (opts.tint) patch.dynamic_object_properties = opts.tint === 'on';
          if (opts.explain) patch.bh_explain_view = opts.explain === 'on';
          if (Object.keys(patch).length) {
            const app = await import('/js/appState.js');
            app.commitSettings('apply-panel', patch);
          }
          if (opts.disc) {
            try {
              const m = await import('/js/blackHole/conventions.js');
              m.setDiscScale(opts.disc);
            } catch {
              return { error: 'no conventions module on this tree' };
            }
          }
          const holes = physics.bh_list.map(b => ({
            mass: b.mass,
            modelRadius: b.radius,
            drawnPx: b.radius * ui.state.zoom,
          }));
          return { zoom: ui.state.zoom, holes };
        },
        { opts: job.opts }
      );
      // The paused loop redraws at 10 Hz; give it its redraws.
      await page.clock.runFor(700);
      const png = await page.locator('#simulationCanvas').screenshot();
      writeFileSync(join(OUT, `${name}.png`), png);
      index.push({
        name,
        sha: sha(png),
        simTime: report.simTime,
        clockOk: report.withinTolerance,
        canvas: report.canvas,
        ...probe,
      });
      console.log(`  ${name}  ${sha(png)}`);
    } finally {
      await page.close();
    }
  }
} finally {
  writeFileSync(
    join(OUT, `${TAG}-index.json`),
    `${JSON.stringify(index, null, 2)}\n`
  );
  await L.close();
}
