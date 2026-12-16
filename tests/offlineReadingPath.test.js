// =============================================================================
// Every module a lesson's Take reading loads is in the precache
// -----------------------------------------------------------------------------
// Offline after the first load, Take reading on Kepler's Laws did nothing on the
// published sources: it selects an object and reads the object inspector, and
// the inspector imports the scene's words, the source names and the two-body
// model, which were kept out of every tier (an import that answers 504 offline
// leaves the button with nothing to write). This walks the module graph from the
// modules that button and the inspector run, following every static import and
// every dynamic import written with a string literal, and asks the precache
// lists the build declares (tools/build-service-worker.mjs, not the committed
// sw-manifest.js, which the merge queue regenerates) whether each reached file
// is held in some tier.
//
// What the walk does not enter, on purpose: the imports behind a student's
// separate, opt-in action, each of which handles its own failure offline (see
// OPT_IN below). A module fetched with a computed specifier is not seen by a
// text walk; the lesson data loaders are the one family that does that, and
// they are not on this path.
// =============================================================================
import { describe, test, expect } from '@jest/globals';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

import { precacheLists } from '../tools/build-service-worker.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');

// The modules the reading runs: the lesson's reading buttons, the object
// inspector the reading selects an object in, its orbit rows, and the canvas
// description that fetches the scene's words.
const ROOTS = [
  'js/investigations/figures.js',
  'js/inspectorView.js',
  'js/inspectorOrbit.js',
  'js/canvasSummary.js',
];

// Imports a student reaches by a separate choice, not by taking a reading. Each
// stays kept-after-first-use, and each says so to the student offline.
const OPT_IN = new Map([
  [
    'js/investigations/plotView.js',
    'the plot of a step that declares one; not the reading buttons',
  ],
  [
    'js/investigations/pointing.js',
    'the ring a step draws round an object, for steps that point at one',
  ],
  [
    'js/plot/seriesTable.js',
    'the table of the points a chart draws, opened from the chart disclosure by a press',
  ],
  [
    'js/orbitGeometryOverlay.js',
    'the orbit geometry toggle in the inspector, an explicit click',
  ],
  [
    'js/sizeStatement.js',
    'the Sizes button in the readout, an explicit click that says "needs a connection" offline',
  ],
]);

const IMPORT =
  /(?:^|[^\w.$])(?:import|export)\s*(?:[\w*{}\s,$]*?\s*from\s*)?['"](\.[^'"]+)['"]|(?:^|[^\w.$])import\(\s*['"](\.[^'"]+)['"]\s*\)/g;

/** Every file the roots reach, with the edge it was reached by. */
function reach(roots) {
  const seen = new Map();
  const walk = (rel, via) => {
    if (seen.has(rel) || OPT_IN.has(rel) || !existsSync(path.join(ROOT, rel)))
      return;
    seen.set(rel, via);
    const src = readFileSync(path.join(ROOT, rel), 'utf8');
    for (const m of src.matchAll(IMPORT)) {
      const spec = m[1] ?? m[2];
      walk(
        path.posix.normalize(path.posix.join(path.posix.dirname(rel), spec)),
        `${m[1] ? 'static' : 'dynamic'} import in ${rel}`
      );
    }
  };
  for (const r of roots) walk(r, 'a root');
  return seen;
}

describe('the modules a lesson reading loads are precached', () => {
  test('the walk reaches the inspector, the scene words and the two-body model', () => {
    const files = [...reach(ROOTS).keys()];
    for (const f of [
      'js/sceneStatement.js',
      'js/engine/sources.js',
      'js/twoBodyModel.js',
      'js/twoBodySettings.js',
      'js/i18n/en.scene.js',
      'js/i18n/es.scene.js',
    ])
      expect(files).toContain(f);
    expect(files.length).toBeGreaterThan(50);
  });

  test('every module reached is in a precache tier', async () => {
    const { core, optional, idle } = await precacheLists();
    const held = new Set([...core, ...optional, ...idle]);
    const missing = [...reach(ROOTS)]
      .filter(([f]) => !held.has(f))
      .map(([f, via]) => `${f} (${via})`);
    expect(missing).toEqual([]);
  });

  test('each opt-in exception exists and is imported by a module on the path', () => {
    const reached = [...reach(ROOTS).keys()];
    for (const f of OPT_IN.keys()) {
      expect(existsSync(path.join(ROOT, f))).toBe(true);
      const name = path.posix.basename(f);
      expect(
        reached.some(r =>
          readFileSync(path.join(ROOT, r), 'utf8').includes(`/${name}'`)
        )
      ).toBe(true);
    }
  });
});
