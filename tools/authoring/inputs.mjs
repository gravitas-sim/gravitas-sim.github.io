// =============================================================================
// Everything the authoring checks read
// -----------------------------------------------------------------------------
// Gathered in one place so that the rules themselves are a pure function of
// their inputs, and so that the CLI, the Jest suite and the browser walker all
// look at exactly the same catalog.
//
// All of this imports in Node. The lessons are content modules with no imports
// at all, the widget registry is arithmetic and canvas-drawing closures that
// are never called here, and js/answerCheck.js was already extracted precisely
// so that a build script could judge an answer the way the site does. The one
// thing that does need a browser - js/investigations.js, the lesson engine - is
// deliberately not imported: what it does is covered by the browser walker.
// =============================================================================

import './variableData.mjs';
import './cosmologyData.mjs';
import './galacticData.mjs';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

import { INVESTIGATIONS } from '../../js/data/investigations.js';
import { withAllDepths } from '../../js/investigations/depthAll.js';
import { MANIFEST as MANIFEST_EN } from '../../js/data/investigations/manifest.js';
import { MANIFEST as MANIFEST_ES } from '../../js/data/investigations/manifest.es.js';
import { INSTRUCTOR_CONTENT } from '../../js/data/instructorContent.js';
import { SCENARIO_INFO, scenarioId } from '../../js/data/scenarioInfo.js';
import { DEFAULT_SETTINGS } from '../../js/appState.js';
import { allWidgets, whenWidgetsReady } from '../../js/widgets.js';
import { expectationsFor } from '../../js/instructorExpectations.js';
import { flowFor } from '../../js/instructorFlow.js';
import { gradedSteps } from '../../js/data/investigations/catalog.js';
import { cueFindings } from './cueRules.mjs';
import { retiredFindings as retired } from './retiredRules.mjs';
import {
  DEPTH_LESSONS,
  loadDepthSteps,
} from '../../js/investigations/depth.js';
import { autoArmFindings } from './autoArmRules.mjs';

export const LESSON_DIR = 'js/data/investigations';
export const LOCALES = ['es'];

/**
 * Read every input the rules need.
 *
 * @returns {Promise<object>} The catalog and everything it is checked against
 */
export async function loadAuthoringInputs() {
  const translations = {};
  for (const locale of LOCALES) {
    translations[locale] = {};
    const dir = path.posix.join(LESSON_DIR, locale);
    let entries = [];
    try {
      entries = await readdir(dir);
    } catch {
      continue;
    }
    for (const name of entries) {
      if (!name.endsWith('.js')) continue;
      const id = name.replace(/\.js$/, '');
      const mod = await import(`../../${dir}/${name}`);
      // A file that holds several lessons' shadows, keyed by lesson id
      // (D-R10-67), is read through the per-lesson re-exports beside it.
      const keys = Object.keys(mod.default ?? {});
      if (keys.length && keys.every(k => INVESTIGATIONS.some(i => i.id === k)))
        continue;
      translations[locale][id] = { data: mod.default, file: `${dir}/${name}` };
    }
  }

  const sources = {};
  for (const inv of INVESTIGATIONS) {
    const file = `${LESSON_DIR}/${inv.id}.js`;
    try {
      sources[inv.id] = { file, text: await readFile(file, 'utf8') };
    } catch {
      sources[inv.id] = { file, text: null };
    }
  }

  // allWidgets() lists only the families fetched so far; the rules check
  // every tool id against the whole catalog, lazily loaded families included.
  await whenWidgetsReady();
  // The moons' fit reads two packs the page fetches; from disk, so its rows exist to be checked.
  try {
    const jovian = await import('../../js/jovianWidgets.js');
    const { openGalilean } = await import('../../js/satellites/galilean.js');
    const pack = async f => JSON.parse(await readFile(`sky/${f}.json`, 'utf8'));
    jovian.provideModel(
      openGalilean(await pack('galilean-moons'), await pack('ephemeris'))
    );
  } catch {
    /* a copy of the tools without the packs: the rows are not checked */
  }
  // The crater instruments read their regions from a file the page fetches; from disk, so their rows exist to be checked.
  try {
    const craters = await import('../../js/craterWidgets.js');
    craters.provideRegions(
      JSON.parse(await readFile('frames/craters-regions.json', 'utf8'))
    );
  } catch {
    /* a copy of the tools without the regions: the rows are not checked */
  }
  // The small-body catalog is fetched by URL, which Node cannot do; from disk, so the belt instrument's rows exist to be checked.
  try {
    const belt = await import('../../js/smallBodiesWidgets.js');
    belt.provideBelt(
      JSON.parse(
        await readFile('js/data/smallbodies/numbered-h13.json', 'utf8')
      )
    );
  } catch {
    /* a copy of the tools without the catalog: the rows are not checked */
  }
  // The Sun instruments read their picture record from a file the page fetches; from disk, so their rows exist to be checked.
  try {
    const sun = await import('../../js/sunWidgets.js');
    sun.provideSidecar(
      JSON.parse(await readFile('frames/sun-2024-05.json', 'utf8'))
    );
  } catch {
    /* a copy of the tools without the record: the rows are not checked */
  }
  // The stellar-activity panels read two TESS light curves the page fetches; from disk, so the flare rows exist to be checked.
  try {
    const { activityCurveOf } = await import('../../js/activityData.js');
    const { provideCurves } = await import('../../js/activityField.js');
    const curve = async f =>
      activityCurveOf({
        PACK: JSON.parse(await readFile(`data-packs/${f}.json`, 'utf8')),
        SERIES: JSON.parse(await readFile(`variables/${f}.json`, 'utf8')),
      });
    provideCurves({
      auMic: await curve('tess-au-mic-s1'),
      ekDra: await curve('tess-ek-dra-s16'),
    });
  } catch {
    /* a copy of the tools without the packs: the rows are not checked */
  }
  // A revised step may be succeeded by a deeper one, which the lesson file does not hold.
  const deeper = {};
  for (const inv of INVESTIGATIONS)
    if (inv.retired && DEPTH_LESSONS.includes(inv.id))
      deeper[inv.id] = (await loadDepthSteps(inv.id)).map(s => s.sid);
  const retiredFindings = lesson => retired(lesson, deeper[lesson.id]);
  return {
    investigations: INVESTIGATIONS,
    manifests: { en: MANIFEST_EN, es: MANIFEST_ES },
    instructor: instructorWithExpectations(),
    scenarios: SCENARIO_INFO,
    scenarioId,
    settingKeys: new Set(Object.keys(DEFAULT_SETTINGS)),
    widgets: allWidgets(),
    translations,
    sources,
    gradedSteps,
    cueFindings,
    retiredFindings,
    autoArmFindings,
  };
}

/**
 * The instructor guides with their flow and expectations attached, sid-keyed. The
 * record is its own module (js/data/instructorExpectations.js) so that no
 * route carries it; the rules read it as a guide section as before.
 */
export function instructorWithExpectations() {
  const out = {};
  for (const [id, guide] of Object.entries(INSTRUCTOR_CONTENT)) {
    const inv = INVESTIGATIONS.find(i => i.id === id);
    // An expectation may name a deeper step (the key at that depth prints it).
    // The rule that follows checks the lesson's own steps, so a deeper step's
    // is checked here against the laid lesson and held back from it.
    const deeper = inv
      ? new Set(
          withAllDepths(inv)
            .steps.filter(s => s.depth)
            .map(s => s.sid)
        )
      : null;
    out[id] = inv
      ? {
          ...guide,
          flow: flowFor(inv),
          expectations: Object.fromEntries(
            Object.entries(expectationsFor(inv)).filter(
              ([sid]) => !deeper.has(sid)
            )
          ),
        }
      : guide;
  }
  return out;
}
