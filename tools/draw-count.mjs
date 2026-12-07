#!/usr/bin/env node
// =============================================================================
// Canvas calls per frame for a scene record
// -----------------------------------------------------------------------------
// Development only. The frame-time probe (tools/perf-probe.mjs) says how long a
// frame took; this says how many canvas calls it made, which does not depend on
// how busy the machine is, so a before-and-after pair can be compared on a
// loaded one.
//
//   node tools/draw-count.mjs <record.json ...> [--tier low|full] [--frames 120]
//                             [--json out.json]
//
// The record's world is built and run live (tools/scene-capture.mjs applyScene
// with `run: false`); every 2D context method that draws is counted over the
// frames, and the page's animation frames are counted by wrapping
// requestAnimationFrame. The per-frame figure is the mean over those frames.
// =============================================================================

/* global CanvasRenderingContext2D */
import { writeFileSync } from 'node:fs';
import { launch, openPage, applyScene } from './scene-capture.mjs';
import { loadRecord } from './scene-record.mjs';

const args = process.argv.slice(2);
const flag = (name, fallback) =>
  args.includes(name) ? args[args.indexOf(name) + 1] : fallback;
const frames = Number(flag('--frames', 120));
const tier = flag('--tier', null);
const json = flag('--json', null);
const records = args.filter(
  (a, i) =>
    a.endsWith('.json') && args[i - 1] !== '--json' && args[i - 1] !== '--tier'
);

const COUNTED = [
  'beginPath',
  'fill',
  'stroke',
  'arc',
  'ellipse',
  'moveTo',
  'lineTo',
  'fillRect',
  'drawImage',
  'createLinearGradient',
  'createRadialGradient',
  'save',
  'clip',
];

const L = await launch();
const rows = [];
try {
  for (const file of records) {
    const record = loadRecord(file);
    if (tier) record.qualityTier = tier;
    const page = await openPage(L.browser, L.origin, record, {
      reducedMotion: true,
    });
    try {
      const report = await applyScene(page, record, { run: false });
      const counted = await page.evaluate(
        async ({ names, frames }) => {
          const ui = await import('/js/ui.js');
          const counts = Object.fromEntries(names.map(n => [n, 0]));
          const proto = CanvasRenderingContext2D.prototype;
          const originals = {};
          for (const n of names) {
            originals[n] = proto[n];
            proto[n] = function (...a) {
              counts[n]++;
              return originals[n].apply(this, a);
            };
          }
          // Live, so every frame draws every body; fixed frames counted by rAF.
          ui.state.paused = false;
          ui.SETTINGS.paused = false;
          let seen = 0;
          await new Promise(resolve => {
            const tick = () => {
              if (++seen >= frames) resolve();
              else requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
          });
          for (const n of names) proto[n] = originals[n];
          ui.state.paused = true;
          ui.SETTINGS.paused = true;
          return { counts, seen };
        },
        { names: COUNTED, frames }
      );
      const perFrame = Object.fromEntries(
        COUNTED.map(n => [n, +(counted.counts[n] / counted.seen).toFixed(1)])
      );
      const total = COUNTED.reduce((s, n) => s + counted.counts[n], 0);
      const row = {
        record: record.id,
        tier: report.report?.qualityTier ?? record.qualityTier,
        frames: counted.seen,
        callsPerFrame: +(total / counted.seen).toFixed(1),
        perFrame,
      };
      rows.push(row);
      console.log(
        `${record.id} ${row.tier}: ${row.callsPerFrame} canvas calls a frame ` +
          `(${row.perFrame.fill} fills, ${row.perFrame.stroke} strokes, ` +
          `${row.perFrame.createLinearGradient + row.perFrame.createRadialGradient} gradients, ` +
          `${row.perFrame.drawImage} images) over ${row.frames} frames`
      );
    } finally {
      await page.close();
    }
  }
} finally {
  await L.close();
}
if (json) writeFileSync(json, `${JSON.stringify(rows, null, 1)}\n`);
