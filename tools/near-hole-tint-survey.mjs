#!/usr/bin/env node
// =============================================================================
// Which bodies the near-hole color shift reaches, before and after the rule
// -----------------------------------------------------------------------------
// Development only. Builds each scene that has a black hole and, for every body
// the shift applies to (planets and giants, neutron stars, white dwarfs), asks
// both rules how strong the shift is: the one in force before (a fixed distance
// in world units: 300 for planets, giants and neutron stars, 200 for white
// dwarfs) and the one in js/utils.js now (20 model radii of the nearest hole,
// the same for every kind of body). It counts the bodies the two disagree about
// and the largest difference. A body beyond both reaches is drawn as it always
// was (its shift is zero under both rules, so its color string is the same).
//
//   node tools/near-hole-tint-survey.mjs [--json]
// =============================================================================

import { chromium } from 'playwright';
import { serveStatic } from './static-server.mjs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SCENES = [
  'black-hole-lab',
  'binary-bh',
  'gw150914',
  'supermassive-bh',
  'triple-bh-system',
  'tidal-disruption-event',
  'compact-object-zoo',
  'galactic-collision',
  'stellar-graveyard',
];

const server = await serveStatic({ root: ROOT, port: 0 });
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.goto(`http://localhost:${server.address().port}/`, {
    waitUntil: 'load',
  });
  await page.waitForFunction(() => window.splashScreenEnded === true, {
    timeout: 20000,
  });
  const rows = await page.evaluate(async scenes => {
    const ui = await import('/js/ui.js');
    const physics = await import('/js/physics.js');
    const { nearHoleTint } = await import('/js/utils.js');
    const out = [];
    for (const scene of scenes) {
      ui.SETTINGS.preset_scenario = scene;
      ui.initialize_simulation({ seed: 'r4-before' });
      const holes = physics.bh_list;
      const kinds = [
        ['planet', physics.planets, 300],
        ['giant', physics.gas_giants, 300],
        ['neutron star', physics.neutron_stars, 300],
        ['white dwarf', physics.white_dwarfs, 200],
      ];
      for (const [kind, list, threshold] of kinds) {
        let n = 0;
        let changed = 0;
        let before = 0;
        let after = 0;
        let worst = 0;
        let beyond = 0;
        for (const b of list) {
          if (!b.pos) continue;
          n++;
          let dmin = Infinity;
          let fNew = 0;
          for (const h of holes) {
            const d = Math.hypot(b.pos.x - h.pos.x, b.pos.y - h.pos.y);
            dmin = Math.min(dmin, d);
            fNew = Math.max(fNew, nearHoleTint(d, h.radius));
          }
          const fOld = Math.max(0, Math.min(1, (threshold - dmin) / threshold));
          if (fOld > 0) before++;
          if (fNew > 0) after++;
          if (Math.abs(fOld - fNew) > 1e-9) changed++;
          if (fOld === 0 && fNew === 0) beyond++;
          worst = Math.max(worst, Math.abs(fOld - fNew));
        }
        if (n)
          out.push({ scene, kind, n, before, after, beyond, changed, worst });
      }
    }
    return out;
  }, SCENES);
  if (process.argv.includes('--json'))
    console.log(JSON.stringify(rows, null, 2));
  else {
    console.log(
      'scene | body | bodies | tinted before | tinted now | beyond both reaches | differ | largest difference'
    );
    for (const r of rows)
      console.log(
        `${r.scene} | ${r.kind} | ${r.n} | ${r.before} | ${r.after} | ${r.beyond} | ${r.changed} | ${r.worst.toFixed(2)}`
      );
  }
} finally {
  await browser.close();
  server.close();
}
