// =============================================================================
// What opening one lesson loads, read from the import graph
// -----------------------------------------------------------------------------
// The lesson engine (js/investigations.js) is on every lesson's route. What it
// imports statically is what every lesson downloads before its first step, so
// two groups are held out of that closure and stay out:
//
//   the star model   the stage and the stellar model behind it (js/lessonStage.js,
//                    js/stellarLab.js, the MIST tracks, the population sampler),
//                    fetched when a step that declares a stage is about to be
//                    shown (js/lesson/stageGate.js);
//   the catalogue    the cards of all lessons (the manifest, the browse and
//                    sequence data, the lesson browser itself), fetched when
//                    the browser is first opened (js/investigations/chooser.js)
//                    or when a page that lists lessons asks for them;
//   the answer       the marking, the assignment steps, black-hole facts and
//   modules          the package resolver, fetched by the first press or the
//                    lesson that needs them (js/investigations/engineParts.js);
//   the scenario     the modules the world build reads for some scenarios
//   kits             only, fetched with the world that reads them
//                    (js/world/kits.js).
//
// Static edges only: a dynamic import() is exactly how these arrive later.
// e2e/lazyInstruments.spec.js holds the same from the page.
// =============================================================================

import { describe, test, expect } from '@jest/globals';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { importClosure } from '../tools/source-closure.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { files, dynamic } = importClosure({
  root: ROOT,
  entries: ['js/investigations.js'],
});

const STAR_MODEL = [
  'js/lessonStage.js',
  'js/stellarLab.js',
  'js/stellar/tracks.js',
  'js/stellar/population.js',
  'js/stellar/hr.js',
  'js/lesson/starState.js',
  'js/data/stellar/mistTracks.js',
];
const CATALOGUE = [
  'js/data/investigations/manifest.js',
  'js/data/investigations/registry.js',
  'js/data/investigations/browse.js',
  'js/data/investigations/browseData.js',
  'js/data/investigations/sequences.js',
  'js/investigations/browser.js',
];

const ENGINE_PARTS = [
  'js/answerCheck.js',
  'js/assignments/assignment.js',
  'js/investigations/progressBackup.js',
  'js/blackHolePhysics.js',
  'js/platform/resolver.js',
  'js/platform/builtins.js',
  'js/platform/semver.js',
  'js/platform/migrate.js',
];
const SCENARIO_KITS = [
  'js/binaryOrbits.js',
  'js/gravityAssist.js',
  'js/world/tidalSystems.js',
  'js/world/comets.js',
  'js/world/slingshotStar.js',
  'js/data/exoplanetSystems.js',
  'js/data/trappist1.js',
  'js/resonance/systems.js',
];

describe('the lesson engine statically imports', () => {
  test('nothing of the star model', () => {
    expect(files.filter(f => STAR_MODEL.includes(f))).toEqual([]);
  });

  test('nothing of the catalogue of all lessons', () => {
    expect(files.filter(f => CATALOGUE.includes(f))).toEqual([]);
  });

  test('nothing of the answer modules, which a press or a lesson fetches', () => {
    expect(files.filter(f => ENGINE_PARTS.includes(f))).toEqual([]);
    // Still on the route: they run in the render of every step.
    for (const f of [
      'js/answerParse.js',
      'js/answerFeedback.js',
      'js/platform/catalog.generated.js',
    ])
      expect(files).toContain(f);
  });

  test('nothing of the scenario kits the world build fetches', () => {
    expect(files.filter(f => SCENARIO_KITS.includes(f))).toEqual([]);
    expect(files.filter(f => f === 'js/world/build.js')).toEqual([]);
  });

  test('the doors that fetch the parts and the kits', () => {
    expect(files).toContain('js/investigations/engineParts.js');
    expect(files).toContain('js/world/kits.js');
    for (const part of [
      '../answerCheck.js',
      '../assignments/assignment.js',
      './progressBackup.js',
      '../blackHolePhysics.js',
      '../platform/resolver.js',
    ])
      expect(dynamic).toContain(`js/investigations/engineParts.js -> ${part}`);
    for (const kit of [
      '../binaryOrbits.js',
      '../gravityAssist.js',
      './tidalSystems.js',
      './comets.js',
      './slingshotStar.js',
      '../data/exoplanetSystems.js',
      '../data/trappist1.js',
      '../resonance/systems.js',
    ])
      expect(dynamic).toContain(`js/world/kits.js -> ${kit}`);
  });

  test('the doors that fetch them, and the lesson loaders it does need', () => {
    for (const door of [
      'js/lesson/stageGate.js',
      'js/investigations/chooser.js',
      'js/data/investigations/loaders.js',
    ])
      expect(files).toContain(door);
    expect(dynamic).toContain('js/lesson/stageGate.js -> ../lessonStage.js');
    expect(dynamic).toContain('js/investigations/chooser.js -> ./browser.js');
  });
});
