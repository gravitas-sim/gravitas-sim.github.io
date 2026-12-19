#!/usr/bin/env node
/**
 * Production build.
 *
 * The site is a static GitHub Pages deployment with no server-side step, so
 * the build writes a self-contained `dist/` that can be published as-is.
 *
 *   node build.js          bundle + minify into dist/
 *   node build.js --watch  rebuild on change
 *
 * The unbundled sources still run directly from the repo root (`npm run dev`),
 * so debugging never requires a build.
 */

import * as esbuild from 'esbuild';
import { readFile, writeFile, mkdir, cp, rm } from 'node:fs/promises';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import path from 'node:path';
import { stripRuntimeImports } from './tools/strip-runtime-imports.mjs';
import { keyGroupsPlugin } from './tools/key-groups.mjs';
import { proseWhitespacePlugin } from './tools/prose-whitespace.mjs';
import { threeShadersPlugin } from './tools/three-shaders.mjs';
import { withoutLessonHint, withoutPreload } from './tools/modulepreload.mjs';

const OUT = 'dist';

/**
 * Every bundle's entries, with the outputs each one loads and the source
 * modules those outputs were built from, for tools/route-overlay.mjs: a page
 * published from the build replaces exactly the sources only it uses, and no
 * others. Collected from esbuild's own metafile, so it is the import graph the
 * bundler followed (static and dynamic imports alike), not a guess at it.
 */
const ENTRIES = {};
/** Each output's own source modules, by its path under dist/. */
const OUTPUTS = {};

/** esbuild.build, recording the entries' closures (above). */
async function bundle(options) {
  const result = await esbuild.build({ ...options, metafile: true });
  const outputs = result.metafile.outputs;
  // Before anything below reads the imports (tools/strip-runtime-imports.mjs).
  stripRuntimeImports(outputs);
  const rel = f => path.relative(OUT, f);
  for (const [file, out] of Object.entries(outputs))
    if (file.endsWith('.js'))
      OUTPUTS[rel(file)] = {
        inputs: Object.keys(out.inputs || {})
          .filter(i => !i.includes(':'))
          .sort(),
        static: (out.imports || [])
          .filter(i => !i.external && i.kind === 'import-statement')
          .map(i => rel(i.path)),
      };
  for (const [file, out] of Object.entries(outputs)) {
    if (!out.entryPoint) continue;
    const seen = new Set();
    const queue = [file];
    while (queue.length) {
      const next = queue.pop();
      if (seen.has(next) || !outputs[next]) continue;
      seen.add(next);
      for (const imp of outputs[next].imports || [])
        if (!imp.external) queue.push(imp.path);
    }
    ENTRIES[out.entryPoint] = [...seen].map(rel).sort();
  }
  return result;
}
const watch = process.argv.includes('--watch');

// Files copied verbatim. Test harnesses, coverage reports and package metadata
// are deliberately excluded: publishing the repo root shipped all of them.
const STATIC_FILES = [
  'favicon.ico',
  'favicon.png',
  'CNAME',
  'Gravitas_User_Manual.pdf',
  'robots.txt',
  'sitemap.xml',
  'social-card.png',
  // The curated catalog's index; its archives are in catalog/packages below.
  'catalog/catalog.json',
  // The Library's index (LIBRARY.md), which /library/ and Home read.
  'library/library.json',
  // The Sky Lab's star table (data-packs/sky-bright-stars.json): fetched by
  // /sky/ at run time, so no bundle holds it.
  'sky/bright-stars.json',
  // The Sky Lab's planet positions (ephemeris-packs/solar-system-2025-2045.json,
  // Prompt 106): the mission lab's pack as a JSON copy, fetched by /sky/.
  'sky/ephemeris.json',
  // Jupiter's moons (ephemeris-packs/galilean-2025-11.json, Prompt 193): the
  // pack the moon instruments fetch when a Jupiter lesson opens, never precached.
  'sky/galilean-moons.json',
  // The galactic tables' rows (data-packs/gaia-dr3-*.json and
  // milky-way-rotation-curve.json), fetched by the galactic instruments and
  // the Observatory.
  'gaia/solar-neighbourhood.json',
  'gaia/ngc2420.json',
  'gaia/milky-way-rotation-curve.json',
  'frames/tess-hd209458-s56-frame.json',
  'frames/sdo-hmi-continuum-20240510.json',
  'frames/galileo-moon-19921207.json',
  'frames/hirise-cerberus-fossae.json',
  // The crater regions (Prompt 195 part 2, CRATER_COUNTING.md): four cropped
  // display frames and the regional lists, fetched on demand; in no precache tier.
  'frames/craters-moon-highland.json',
  'frames/craters-moon-mare.json',
  'frames/craters-mars-highland.json',
  'frames/craters-mars-plains.json',
  'frames/craters-regions.json',
  // The Sun's 14-day sequence (Prompt 194 part 2, SUN_KERNEL.md): the sidecar here and
  // the fourteen browse pictures (frames/sun/, a directory below), fetched on demand
  // by the Sun instruments; in no precache tier.
  'frames/sun-2024-05.json',
  // The variable-star tables' rows (data-packs/tess-su-dra-s15.json and two
  // more, Roadmap II Prompt 96), fetched by the variable-star instruments.
  'variables/tess-su-dra-s15.json',
  'variables/tess-eta-aql-s81.json',
  'variables/shoes-r22-cepheids.json',
  // The stellar-activity light curves (Prompt 220): AU Mic at 2-minute cadence and EK Dra
  // binned; fetched on demand by the activity instruments, in no precache tier.
  'variables/tess-au-mic-s1.json',
  'variables/tess-ek-dra-s16.json',
  // The NANOGrav 15-year pulsars' table (Prompt 240): fetched on demand, in no precache tier.
  'radio/nanograv-15yr-pulsars.json',
  // The synthetic labelled sample of the classification instrument.
  'variables/class-sample.json',
  // The cosmology tables' rows (data-packs/hubble-1929-table1.json and three
  // more, Roadmap II Prompt 91), fetched by the cosmology instruments.
  'cosmology/hubble-1929-table1.json',
  'cosmology/des-sn5yr-hd.json',
  'cosmology/pantheon-plus-hd.json',
  'cosmology/sdss-dr18-redshift-slice.json',
  'cosmology/coma-cluster-quoted.json',
  // The numbered-asteroid catalog (Prompt 198 part 2, D-R10-198-02): the gap
  // instrument fetches it at its own repository path when The Gaps in the Belt
  // opens, so no bundle holds it; in no precache tier.
  'js/data/smallbodies/numbered-h13.json',
];

// Directories copied whole. Lesson figures are photographs used under licenses
// that require them to be redistributed with the page, not hot-linked.
// vendor/ carries the self-hosted fonts and the two bundled libraries. It is
// copied rather than processed: css/app.css refers to the fonts by a relative
// ../vendor/fonts/ path, which resolves the same in dist/ as it does in the
// repository, and the library bundles are already built.
// catalog/packages: the curated archives the catalog page installs from
// (CATALOG.md). The page itself is a document page, built below.
// js/fragments: the panels' markup, fetched by each family as it mounts
// (INDEX_DECOMPOSITION.md). HTML the bundler never sees, so it is copied, to
// the path the page asks for.
const STATIC_DIRS = [
  'images',
  'notebooks',
  'vendor',
  'catalog/packages',
  'js/fragments',
  // The Sun's fourteen browse pictures (frames/sun-2024-05.json lists them with their SHA-256).
  'frames/sun',
  // The compute page's reviewed notebooks and their example inputs, fetched
  // by /compute/ when a run is asked for (COMPUTE.md).
  'compute/notebooks',
  'compute/inputs',
];

// Static document pages outside the single-page app.
//
// A page missing from this list is built in development and absent in
// production: its bundle is emitted by the entries below, its stylesheet is
// built, and only the HTML that loads them never arrives. /evaluation/ shipped
// that way - linked from the instructor dashboard and the teaching page,
// 404 on the deployed site - and /instructors/submissions/ shipped that way
// too, unnoticed because nothing links to it by href; it is reached by pasting
// a submission token URL, which is precisely the case a link checker cannot
// see. So the list is held to the tree by tests/docPages.test.js: every
// tracked `*/index.html` outside the app's own must appear here.
const DOC_PAGES = [
  'model',
  'instructors',
  'instructors/submissions',
  'validation',
  'glossary',
  'teaching',
  'teaching/find',
  'teaching/alignment',
  'teaching/adopt',
  'teaching/kit',
  'evaluation',
  'figure',
  'experiments',
  'observatory',
  'catalog',
  'library',
  'my-work',
  'studio',
  'studio/lesson',
  'studio/course',
  'course',
  'studio/course/packs',
  'lab3d',
  'mission',
  'mission/lab',
  '3d',
  'sky',
  'compute',
];

/**
 * The adoption pages (ADOPTION.md): one directory per investigation and per
 * activity, written by tools/build-adoption-pages.mjs, so they are read from
 * the tree rather than listed here by hand. tests/docPages.test.js holds this
 * to the tree like the list above.
 */
const adoptionDirs = () =>
  ['investigation', 'activity'].flatMap(kind =>
    existsSync(`teaching/${kind}`)
      ? readdirSync(`teaching/${kind}`).map(d => `teaching/${kind}/${d}`)
      : []
  );

// Archival pages: copied byte for byte, and never processed.
//
// history/original/ is the first Gravitas, the single index.html that commit
// a5d08fc put online in July 2025, and one unexplained word at the end of
// /model/'s footer is the only way in. It is kept as it was, quirks included,
// except that Save State and Load State are unwired. So it gets none of what
// DOC_PAGES get - no stylesheet collapse, no revision stamp, no formatter -
// and tests/historyOriginal.test.js holds it to that commit's blob, less the
// two lines that wired those buttons. A page listed here satisfies
// tests/docPages.test.js in place of DOC_PAGES.
//
// Nothing else fetches it. tools/build-service-worker.mjs precaches only the
// directories it names, so the page is downloaded when somebody follows the
// link and at no other time.
const ARCHIVAL_PAGES = ['history/original'];

/**
 * Stylesheets that belong to one document page and to nothing else.
 *
 * css/app.css is the initial download of the simulation itself, and the budget
 * on that number is the tightest one this project has. A showcase page's grids
 * have no business in it, so they are built to their own file and linked only
 * from the page that needs them.
 *
 * css/page.css joined them for the same reason and after the same argument.
 * It defines `doc-`, `portal-`, `res-` and `val-` rules for /model/,
 * /instructors/, /validation/ and /teaching/, and index.html links none of it -
 * the simulation does not draw a single one of those elements. It was
 * nonetheless concatenated into app.css, so 28 KB of document-page styling was
 * part of what a first-time visitor to the sandbox waited for, and a usability
 * fix to the instructor dashboard was what finally pushed the initial download
 * past the limit then in force. Deferring the sheet is what that
 * budget asks for; raising the limit for a stylesheet the sandbox never reads
 * would have been the wrong half of the trade.
 */
const PAGE_STYLESHEETS = ['css/teaching.css', 'css/page.css', 'css/shell.css'];

async function buildCss() {
  // tokens → styles → components → page, matching the cascade-layer order.
  const parts = [];
  for (const f of [
    // @font-face first: the faces have to be declared before the rules that
    // ask for them, and this file is generated by tools/vendor-deps.mjs.
    'css/fonts.css',
    'css/tokens.css',
    'css/styles.css',
    'css/components.css',
    // Presentation shells last of the component-layer files: embed and lecture
    // layer over the normal chrome and have to win on source order within the
    // layer rather than on !important.
    'css/presentation.css',
    // The chrome rework - readout, control rail, bottom dock - is last of the
    // component-layer files so it can restate what the older sheets set for
    // the same elements without reaching for !important.
    'css/chrome.css',
    // The icon set: one class per picture, drawn as a mask in the text color.
    'css/icons.css',
    // The shared shell's header, which the application carries too; folded in
    // here so the initial download counts it (index.html links it by the
    // absolute path every other page uses, collapsed below).
    'css/shell.css',
  ]) {
    parts.push(`/* ${f} */`, await readFile(f, 'utf8'));
  }
  const combined = parts.join('\n');
  const result = await esbuild.transform(combined, {
    loader: 'css',
    minify: true,
    legalComments: 'none',
  });
  await writeFile(path.join(OUT, 'css', 'app.css'), result.code);

  // Built here because this is where CSS is minified, and deliberately NOT
  // added to the number returned. What this function reports is the initial
  // download's stylesheet, which the budget is set against; a sheet that only
  // one document page links cannot make a first-time visitor to the simulation
  // wait, and counting it would say it does.
  for (const file of PAGE_STYLESHEETS) {
    if (!existsSync(file)) continue;
    const one = await esbuild.transform(await readFile(file, 'utf8'), {
      loader: 'css',
      minify: true,
      legalComments: 'none',
    });
    await writeFile(path.join(OUT, file), one.code);
  }

  return result.code.length;
}

async function buildJs() {
  const result = await bundle({
    entryPoints: [{ in: 'js/main.js', out: 'app' }],
    bundle: true,
    minify: true,
    // Names may be minified here. physics.js tells its body classes apart by
    // the `kind` string each carries, and nothing the application bundles
    // reads a function's name; tests/buildIntegrity.test.js holds both.
    // Keeping them cost the deferred budget 63 KB.
    keepNames: false,
    format: 'esm',
    target: ['es2022'],
    // Split, so the dynamic imports in the source become their own chunks
    // rather than being inlined back into the entry. The guided-lesson system
    // is half the application by weight and almost nobody opens one on a first
    // visit; loading it when it is asked for is the single largest saving
    // available on the start-up path.
    outdir: path.join(OUT, 'js'),
    splitting: true,
    chunkNames: 'chunk-[hash]',
    // External: the maps are written but the chunks do not end in a
    // sourceMappingURL comment, an incompressible hash on every one of them
    // (D-BUDGET-27).
    sourcemap: 'external',
    metafile: true,
    // Emit non-ASCII characters as themselves. esbuild's default writes each
    // as an escape (\xE9 for e-acute, \u2014 for an em dash), four to six
    // bytes where UTF-8 takes two or three, and the Spanish catalogs and
    // lesson shadows are full of them. Module scripts are always decoded as
    // UTF-8, so the program is the same one; only the bytes are fewer.
    charset: 'utf8',
    // Message catalogs write a shared key prefix once (tools/key-groups.mjs).
    plugins: [keyGroupsPlugin(), proseWhitespacePlugin(), threeShadersPlugin()],
    // NOTE: three is not external. It is imported by relative path from
    // vendor/, so esbuild follows it into the deferred chunks for the 3-D
    // view. See tools/vendor-deps.mjs.
    legalComments: 'none',
  });

  // The physics worker is instantiated with `new Worker(new URL(...))`, so it
  // needs its own bundle rather than being inlined into the main graph.
  await bundle({
    // The experiment runner's realm (js/experiments/experimentWorker.js) is
    // the same kind of thing: started with `new Worker(new URL(...))` from its
    // page, and carrying its own copy of the engine. So is the inference
    // core's (js/inference/inferenceWorker.js), which carries no engine at
    // all, only the models it fits. The 3-D kernel's realm
    // (js/lab3d/worker.js, LAB3D.md) is the only place that kernel runs, and
    // the mission core's (js/mission/worker.js, MISSION.md) the only place a
    // transfer is solved.
    entryPoints: [
      'js/physicsWorker.js',
      'js/chartWorker.js',
      'js/experiments/experimentWorker.js',
      'js/inference/inferenceWorker.js',
      'js/lab3d/worker.js',
      'js/mission/worker.js',
      'js/mission/labWorker.js',
      // The image reader (Prompt 188): started by the Observatory's import.
      'js/dataKinds/fitsWorker.js',
    ],
    bundle: true,
    minify: true,
    // As for the application: nothing a worker bundles reads a function's name.
    keepNames: false,
    format: 'esm',
    target: ['es2022'],
    outdir: path.join(OUT, 'js'),
    legalComments: 'none',
  });

  return summarizeBundle(result.metafile);
}

/**
 * What the browser actually downloads before the app can run.
 *
 * Splitting moves shared code into chunks, so the entry file's own size says
 * almost nothing on its own: what matters is the entry plus everything
 * reachable from it through static imports. Anything reachable only through a
 * dynamic import is deferred, which is the point of splitting and the number
 * worth watching.
 *
 * This also settles a long-standing lie in the build output: it used to sum
 * every output, source map included, and reported 2.8MB for a 703KB bundle.
 *
 * @param {Object} metafile - esbuild metafile
 * @returns {Object} initial and deferred byte totals
 */
function summarizeBundle(metafile) {
  const outputs = Object.fromEntries(
    Object.entries(metafile.outputs).filter(([f]) => f.endsWith('.js'))
  );
  const entryFile = Object.keys(outputs).find(f => f.endsWith('/app.js'));

  const eager = new Set();
  const walk = file => {
    if (!file || eager.has(file) || !outputs[file]) return;
    eager.add(file);
    for (const imp of outputs[file].imports || []) {
      if (imp.kind === 'import-statement') walk(imp.path);
    }
  };
  walk(entryFile);

  const size = f => outputs[f].bytes;

  // `node build.js --eager` lists what is actually in the start-up download,
  // largest first, with the biggest source module inside each chunk. The
  // budget says how much room is left; this says where it went, which is the
  // question you have when there is none.
  if (process.argv.includes('--eager')) {
    const rows = [...eager]
      .map(f => {
        const inputs = Object.entries(outputs[f].inputs || {})
          .map(([name, v]) => ({ name, bytes: v.bytesInOutput || 0 }))
          .sort((a, b) => b.bytes - a.bytes);
        return { file: f, bytes: size(f), top: inputs.slice(0, 4) };
      })
      .sort((a, b) => b.bytes - a.bytes);
    console.log('\nEager chunks, largest first:');
    for (const r of rows.slice(0, 12)) {
      console.log(`  ${(r.bytes / 1024).toFixed(1).padStart(8)} KB  ${r.file}`);
      for (const i of r.top) {
        console.log(
          `             ${(i.bytes / 1024).toFixed(1).padStart(7)} KB  ${i.name}`
        );
      }
    }
  }

  const deferred = Object.keys(outputs).filter(f => !eager.has(f));
  // What a reader's browser actually transfers for the deferred chunks: each
  // file gzipped on its own, as a static host serves it, at zlib's default
  // level. The bundle budget judges this rather than the raw bytes (Carl,
  // 2026-10-09), because shortening identifiers and key prefixes saves far
  // more raw bytes than it saves on the wire. Node 20 and Node 24 ship
  // different zlib builds and land a few hundred bytes apart on this total,
  // which is why no documentation fact quotes it.
  const gzipped = f => gzipSync(readFileSync(f)).length;
  return {
    initial: [...eager].reduce((a, f) => a + size(f), 0),
    initialFiles: eager.size,
    deferred: deferred.reduce((a, f) => a + size(f), 0),
    deferredGzip: deferred.reduce((a, f) => a + gzipped(f), 0),
    deferredFiles: deferred.length,
    total: Object.keys(outputs).reduce((a, f) => a + size(f), 0),
  };
}

async function buildHtml() {
  let html = await readFile('index.html', 'utf8');

  // Collapse the development stylesheet links into the single built file.
  //
  // Matched one at a time rather than as one long sequence: the previous form
  // required the exact set in the exact order, so adding a fourth stylesheet
  // left its link in the built page pointing at a file the build does not
  // emit - a 404 on every production page load. This form cannot go stale.
  const DEV_STYLESHEETS = [
    'fonts.css',
    'tokens.css',
    'styles.css',
    'components.css',
    'presentation.css',
    'chrome.css',
    'icons.css',
  ];
  let replacedFirst = false;
  for (const name of DEV_STYLESHEETS) {
    const link = new RegExp(
      `\\s*<link rel="stylesheet" href="css/${name.replace('.', '\\.')}[^"]*" />`
    );
    if (!link.test(html)) continue;
    html = html.replace(
      link,
      replacedFirst ? '' : '\n    <link rel="stylesheet" href="css/app.css" />'
    );
    replacedFirst = true;
  }

  // The shell's stylesheet is inside app.css in the build.
  html = html.replace(
    /\s*<link rel="stylesheet" href="\/css\/shell\.css" \/>/,
    ''
  );

  // Only main.js is needed once bundled; the other module tags were loading
  // the same graph a second time.
  html = html.replace(
    /\s*<script type="module" src="js\/utils\.js"><\/script>[\s\S]*?<script type="module" src="js\/main\.js"><\/script>/,
    '\n    <script type="module" src="js/app.js"></script>'
  );

  // The unbundled tree's early module fetches, and the lesson hint that names
  // the engine's modules, name files the bundle does not have
  // (tools/modulepreload.mjs).
  html = withoutLessonHint(withoutPreload(html));

  await writeFile(path.join(OUT, 'index.html'), html);
  return html.length;
}

/**
 * The document pages: /model/ and /instructors/.
 *
 * These are ordinary static pages rather than part of the app bundle, so they
 * are copied with their stylesheet links collapsed onto the built CSS. The
 * instructor portal is a module of its own; it is bundled separately because it
 * shares the lesson data with the app but none of the simulation.
 */
async function buildDocPages() {
  for (const dir of [...DOC_PAGES, ...adoptionDirs()]) {
    if (!existsSync(dir)) continue;
    await mkdir(path.join(OUT, dir), { recursive: true });
    let html = await readFile(path.join(dir, 'index.html'), 'utf8');
    // The four dev stylesheets collapse into the one built file, exactly as
    // they do for the app's own page.
    // The three shared sheets collapse into the built app.css; page.css is
    // built on its own now and keeps its own link, because it is the document
    // pages' stylesheet and not the simulation's.
    html = html.replace(
      /\s*<link rel="stylesheet" href="\/css\/tokens\.css" \/>\s*<link rel="stylesheet" href="\/css\/styles\.css" \/>\s*<link rel="stylesheet" href="\/css\/components\.css" \/>\s*<link rel="stylesheet" href="\/css\/page\.css" \/>/,
      '\n    <link rel="stylesheet" href="/css/app.css" />' +
        '\n    <link rel="stylesheet" href="/css/page.css" />'
    );
    html = withoutPreload(html);
    await writeFile(path.join(OUT, dir, 'index.html'), html);
  }

  // The portal's own bundle. Kept out of the app bundle because nothing in the
  // simulation imports it and nothing it imports needs the simulation.
  if (existsSync('js/instructorPortal.js')) {
    await bundle({
      entryPoints: ['js/instructorPortal.js'],
      bundle: true,
      minify: true,
      // No keepNames: nothing this bundle includes reads a function's name.
      // physics.js tells its body classes apart by their `kind` strings, which
      // minification cannot rename (tests/buildIntegrity.test.js).
      keepNames: false,
      format: 'esm',
      target: ['es2022'],
      outfile: path.join(OUT, 'js', 'instructorPortal.js'),
      legalComments: 'none',
    });
  }

  // The validation page's committed results. Regenerated by
  // `npm run validation:data`, and committed rather than produced here because
  // running the suite takes ten seconds and GitHub Pages runs no build at all.
  if (existsSync('validation/data.json')) {
    await cp('validation/data.json', path.join(OUT, 'validation', 'data.json'));
  } else {
    console.warn(
      '\n  ! validation/data.json is missing. Run "npm run validation:data",\n' +
        '    or the validation page will have no results to show until a\n' +
        '    visitor presses Run.\n'
    );
  }

  // The worker that lets the validation page re-run the suite in the browser.
  // Bundled rather than copied: it imports the checks from tools/, which is a
  // development directory and is not part of the deployed site.
  if (existsSync('js/validationWorker.js')) {
    await bundle({
      entryPoints: ['js/validationWorker.js'],
      bundle: true,
      minify: true,
      // No keepNames: nothing this bundle includes reads a function's name.
      // physics.js tells its body classes apart by their `kind` strings, which
      // minification cannot rename (tests/buildIntegrity.test.js).
      keepNames: false,
      format: 'esm',
      target: ['es2022'],
      outfile: path.join(OUT, 'js', 'validationWorker.js'),
      legalComments: 'none',
    });
  }

  // The showcase page's own bundle, for the same reason as the portal's: it
  // shares the lesson manifest with the application and none of the simulation,
  // and a marketing page must not be able to grow the start-up download.
  if (existsSync('js/teachingPage.js')) {
    await bundle({
      entryPoints: ['js/teachingPage.js'],
      bundle: true,
      minify: true,
      // No keepNames: nothing on this page reads a function's name (physics.js,
      // which did, is not in it), and its helper would be one more request.
      keepNames: false,
      format: 'esm',
      target: ['es2022'],
      // Split, so the Spanish strings and lesson catalog stay chunks of their
      // own that only a Spanish reader fetches (js/teaching/i18n.js).
      outdir: path.join(OUT, 'js'),
      splitting: true,
      chunkNames: 'teaching-[hash]',
      legalComments: 'none',
    });
  }

  // The shared shell's module, for the pages that load it by URL rather
  // than through a bundle of their own (/model/, /validation/).
  if (existsSync('js/shell.js')) {
    await bundle({
      entryPoints: ['js/shell.js'],
      bundle: true,
      minify: true,
      format: 'esm',
      target: ['es2022'],
      outfile: path.join(OUT, 'js', 'shell.js'),
      legalComments: 'none',
    });
  }

  // The filters on /teaching/find/ (ADOPTION.md): a module of its own that the
  // generated page loads by URL, and nothing else imports.
  if (existsSync('js/teach/find.js')) {
    await bundle({
      entryPoints: ['js/teach/find.js'],
      bundle: true,
      minify: true,
      format: 'esm',
      target: ['es2022'],
      outfile: path.join(OUT, 'js', 'teach', 'find.js'),
      legalComments: 'none',
    });
  }

  // The checks line above the three Studio builders (/studio/, /studio/lesson/,
  // /studio/course/): a module of its own that those pages load by URL, so the
  // three page entries do not grow, and nothing else imports it.
  if (existsSync('js/authoring/checksLine.js')) {
    await bundle({
      entryPoints: ['js/authoring/checksLine.js'],
      bundle: true,
      minify: true,
      format: 'esm',
      target: ['es2022'],
      outfile: path.join(OUT, 'js', 'authoring', 'checksLine.js'),
      legalComments: 'none',
    });
  }

  // The distribution kit (/teaching/kit/, INSTRUCTOR_FLOW.md): an entry of its
  // own, split so the registry it loads to read an activity's step titles, and
  // the QR encoder, arrive only when a link is given, and nothing else imports it.
  if (existsSync('js/teach/kit.js')) {
    await bundle({
      entryPoints: ['js/teach/kit.js'],
      bundle: true,
      minify: true,
      keepNames: false,
      format: 'esm',
      target: ['es2022'],
      outdir: path.join(OUT, 'js'),
      outbase: 'js',
      splitting: true,
      chunkNames: 'kit-[hash]',
      legalComments: 'none',
    });
  }

  // Investigations in a course (/studio/course/packs/, REMIX.md): an entry of
  // its own. It opens an instructor's investigation as the application does
  // and judges it, which needs the lesson checker the course builder's route
  // has no room for; nothing else imports it.
  if (existsSync('js/course/packsPage.js')) {
    await bundle({
      entryPoints: ['js/course/packsPage.js'],
      bundle: true,
      minify: true,
      keepNames: false,
      format: 'esm',
      target: ['es2022'],
      outdir: path.join(OUT, 'js'),
      outbase: 'js',
      splitting: true,
      chunkNames: 'course-packs-[hash]',
      legalComments: 'none',
    });
  }

  // The instructor submission review page. Its own entry for the same reason
  // the teaching and validation pages have theirs: it imports the answer
  // checker and the lesson data, which is most of the application, and none of
  // that may reach the start-up download for a page almost nobody opens.
  // The classroom evidence kit. Its own entry for the same reason every other
  // document page has one: it imports the instrument definitions and nothing
  // from the simulation, and a page most visitors never open may not grow the
  // start-up download.
  if (existsSync('js/evaluationKit.js')) {
    await bundle({
      entryPoints: ['js/evaluationKit.js'],
      bundle: true,
      minify: true,
      // No keepNames: nothing here reads a function's name, and each wrapper
      // is bytes on a page the budget holds to 11.7 KB.
      keepNames: false,
      format: 'esm',
      target: ['es2022'],
      outfile: path.join(OUT, 'js', 'evaluationKit.js'),
      legalComments: 'none',
    });
  }

  // The Scenario Studio. Its own entry for the same reason as the figure
  // builder below: it reads the engine, the scenario catalog and both base
  // catalogs of strings, and a page only an author opens may not grow
  // anybody's start-up download or the application's deferred bundle.
  if (existsSync('js/studioPage.js')) {
    await bundle({
      entryPoints: ['js/studioPage.js'],
      bundle: true,
      minify: true,
      // No keepNames: nothing this page bundles reads a function's name (the
      // engine compares classes by identity, tests/buildIntegrity.test.js), and
      // the helper would be a chunk of its own beside the lazy chunks: one more
      // request on the route (tools/route-budgets.json).
      keepNames: false,
      format: 'esm',
      target: ['es2022'],
      outdir: path.join(OUT, 'js'),
      splitting: true,
      chunkNames: 'studio-[hash]',
      legalComments: 'none',
    });
  }

  // The Investigation Composer (/studio/lesson/), the Studio's second page:
  // its own entry, for the same reason. It reads the lesson checker, the
  // answer parser and, on request, the lab report; none of that may reach
  // anybody's start-up download.
  if (existsSync('js/composerPage.js')) {
    await bundle({
      entryPoints: ['js/composerPage.js'],
      bundle: true,
      minify: true,
      // No keepNames: nothing this page bundles reads a function's name (the
      // engine compares classes by identity, tests/buildIntegrity.test.js), and
      // the helper would be a chunk of its own beside the lazy chunks: one more
      // request on the route (tools/route-budgets.json).
      keepNames: false,
      format: 'esm',
      target: ['es2022'],
      outdir: path.join(OUT, 'js'),
      splitting: true,
      chunkNames: 'composer-[hash]',
      legalComments: 'none',
    });
  }

  // The course-pack builder (/studio/course/), the Studio's third page, and
  // the course home (/course/) a student opens: an entry each, for the same
  // reason. The builder loads the lessons a course names to pin them; the
  // course home reads only the pack, the lesson cards and the link encoder.
  for (const [entry, chunks] of [
    ['js/coursePage.js', 'course-builder-[hash]'],
    ['js/courseHome.js', 'course-home-[hash]'],
  ]) {
    if (!existsSync(entry)) continue;
    await bundle({
      entryPoints: [entry],
      bundle: true,
      minify: true,
      // No keepNames: nothing this page bundles reads a function's name (the
      // engine compares classes by identity, tests/buildIntegrity.test.js), and
      // the helper would be a chunk of its own beside the lazy chunks: one more
      // request on the route (tools/route-budgets.json).
      keepNames: false,
      format: 'esm',
      target: ['es2022'],
      outdir: path.join(OUT, 'js'),
      splitting: true,
      chunkNames: chunks,
      legalComments: 'none',
    });
  }

  // The mission-design diagnostics page (/mission/): its own entry. It reads
  // the bodies' constants and the plan file's format, never a solver, which
  // run in the mission Worker (built with the others above).
  if (existsSync('js/missionPage.js')) {
    await bundle({
      entryPoints: ['js/missionPage.js'],
      bundle: true,
      minify: true,
      // No keepNames: nothing in this page reads a function's name, and the
      // helper would be a chunk of its own once Spanish is lazy (one request).
      keepNames: false,
      format: 'esm',
      target: ['es2022'],
      outdir: path.join(OUT, 'js'),
      splitting: true,
      chunkNames: 'mission-[hash]',
      legalComments: 'none',
    });
  }

  // The mission lab (/mission/lab/, MISSION_LAB.md): its own entry. The
  // ephemeris pack and the solvers are the lab Worker's (built above).
  if (existsSync('js/missionLabPage.js')) {
    await bundle({
      entryPoints: ['js/missionLabPage.js'],
      bundle: true,
      minify: true,
      // No keepNames: nothing in this page reads a function's name, and the
      // helper would be a chunk of its own once Spanish is lazy (one request).
      keepNames: false,
      format: 'esm',
      target: ['es2022'],
      outdir: path.join(OUT, 'js'),
      splitting: true,
      chunkNames: 'mission-lab-[hash]',
      legalComments: 'none',
    });
  }

  // The mission lab's evidence panel and its address reader
  // (js/mission/lab/evidencePanel.js and address.js, Prompt 106): a bundle of
  // its own each, at the same path, which the lab loads by URL (the evidence
  // panel when a reader presses its button, the address reader only when the
  // address asks for a figure, a saved mission or a plan in the link). Built
  // apart, each carries its own copy of what it needs and costs only the
  // readers who use it. The panel carries the notebook writer and the My work
  // writer, which a reader of the lab never downloads.
  for (const file of [
    'js/mission/lab/evidencePanel.js',
    'js/mission/lab/address.js',
  ]) {
    if (!existsSync(file)) continue;
    await bundle({
      entryPoints: [file],
      bundle: true,
      minify: true,
      keepNames: false,
      format: 'esm',
      target: ['es2022'],
      outfile: path.join(OUT, file),
      legalComments: 'none',
    });
  }

  // The Sky Lab (/sky/, SKY_LAB.md): its own entry. The instruments, the
  // evidence writer and the constellation figures are lazy chunks; the star
  // table is a JSON file the page fetches (STATIC_FILES), so no bundle holds it.
  if (existsSync('js/skyPage.js')) {
    await bundle({
      entryPoints: ['js/skyPage.js'],
      bundle: true,
      minify: true,
      keepNames: false,
      format: 'esm',
      target: ['es2022'],
      outdir: path.join(OUT, 'js'),
      splitting: true,
      chunkNames: 'sky-[hash]',
      legalComments: 'none',
    });
  }

  // The compute page (/compute/, COMPUTE.md): its own entry, opt-in, online
  // only, and kept out of the precache (tools/build-service-worker.mjs). It
  // runs no Python itself; the frame and the runtime are another origin's.
  if (existsSync('js/computePage.js')) {
    await bundle({
      entryPoints: ['js/computePage.js'],
      bundle: true,
      minify: true,
      keepNames: false,
      format: 'esm',
      target: ['es2022'],
      outdir: path.join(OUT, 'js'),
      splitting: true,
      chunkNames: 'compute-[hash]',
      legalComments: 'none',
    });
  }

  // The 3-D dynamics diagnostics page (/lab3d/): its own entry. It reads the
  // 3-D kernel's state checks and reference problems, never the kernel,
  // which runs in its Worker (built with the others above).
  if (existsSync('js/lab3dPage.js')) {
    await bundle({
      entryPoints: ['js/lab3dPage.js'],
      bundle: true,
      minify: true,
      // No keepNames: nothing in this page reads a function's name, and the
      // helper would be a chunk of its own once Spanish is lazy (one request).
      keepNames: false,
      format: 'esm',
      target: ['es2022'],
      outdir: path.join(OUT, 'js'),
      splitting: true,
      chunkNames: 'lab3d-[hash]',
      legalComments: 'none',
    });
  }

  // The 3-D lab (/3d/): its own entry, with three.js from the lab's own
  // vendored build (vendor/three/lab3d.module.js), so the application's 3-D
  // view and every other page are untouched. Like the diagnostics page it
  // never integrates: its live runs are the same Worker's.
  if (existsSync('js/lab3dLab.js')) {
    await bundle({
      entryPoints: ['js/lab3dLab.js'],
      bundle: true,
      minify: true,
      // No keepNames: nothing in it reads a function's name, and the helper
      // is a chunk of its own beside the lazy Spanish catalog (one request).
      keepNames: false,
      format: 'esm',
      target: ['es2022'],
      outdir: path.join(OUT, 'js'),
      splitting: true,
      chunkNames: 'lab3d-lab-[hash]',
      legalComments: 'none',
    });
  }

  // The lab's guide panel (js/lab3d/view/guidePanel.js, Prompt 37): a bundle
  // of its own at the same path, which the lab loads by URL when a guide
  // opens. Were it a lazy chunk of the lab's bundle, esbuild would split out
  // what the two share, and every reader of the lab would download those
  // chunks; built apart, it carries its own copy and costs only a guide.
  if (existsSync('js/lab3d/view/guidePanel.js')) {
    await bundle({
      entryPoints: ['js/lab3d/view/guidePanel.js'],
      bundle: true,
      minify: true,
      // No keepNames: nothing in it reads a function's name, and the helper
      // is a chunk of its own beside the lazy Spanish catalog (one request).
      keepNames: false,
      format: 'esm',
      target: ['es2022'],
      outfile: path.join(OUT, 'js/lab3d/view/guidePanel.js'),
      legalComments: 'none',
    });
  }

  // The lab's evidence and observing panel (js/lab3d/view/evidencePanel.js,
  // Prompt 105): a bundle of its own at the same path, for the reason the
  // guide panel is. It carries the forward models, the notebook writer and the
  // observation exporter, which a reader of the lab never downloads.
  if (existsSync('js/lab3d/view/evidencePanel.js')) {
    await bundle({
      entryPoints: ['js/lab3d/view/evidencePanel.js'],
      bundle: true,
      minify: true,
      keepNames: false,
      format: 'esm',
      target: ['es2022'],
      outfile: path.join(OUT, 'js/lab3d/view/evidencePanel.js'),
      legalComments: 'none',
    });
  }

  // The lab's orbit editor and sky view (js/lab3d/view/orbitPanel.js) and the
  // run modes it and a guide use (js/lab3d/runModes.js: Kepler-only and
  // precomputed sessions, Prompt 271): each a bundle of its own at the same
  // path, loaded by URL, for the reason the guide panel is. The orbital layer
  // rides in the panel's bundle and no reader of the lab downloads it unasked.
  for (const lazy of ['js/lab3d/view/orbitPanel.js', 'js/lab3d/runModes.js']) {
    if (!existsSync(lazy)) continue;
    await bundle({
      entryPoints: [lazy],
      bundle: true,
      minify: true,
      keepNames: false,
      format: 'esm',
      target: ['es2022'],
      outfile: path.join(OUT, lazy),
      legalComments: 'none',
    });
  }

  // The 3-D lab's embed (js/lab3d/embed.js, Prompt 105): by URL, only when
  // `embed=1` is asked for.
  if (existsSync('js/lab3d/embed.js')) {
    await bundle({
      entryPoints: ['js/lab3d/embed.js'],
      bundle: true,
      minify: true,
      keepNames: false,
      format: 'esm',
      target: ['es2022'],
      outfile: path.join(OUT, 'js/lab3d/embed.js'),
      legalComments: 'none',
    });
  }

  // The figure builder. Its own entry for the reason the other document pages
  // have theirs: it reads the scenario catalog and the share encoder, and a
  // page only an author opens may not grow anybody's start-up download.
  if (existsSync('js/figureBuilder.js')) {
    await bundle({
      entryPoints: ['js/figureBuilder.js'],
      bundle: true,
      minify: true,
      keepNames: false,
      format: 'esm',
      target: ['es2022'],
      outdir: path.join(OUT, 'js'),
      splitting: true,
      chunkNames: 'figure-[hash]',
      legalComments: 'none',
    });
  }

  // The experiment runner. Its own entry, as the figure builder is: nothing
  // in the simulation imports it, and it never loads the engine itself - its
  // Workers do, from their own bundle above.
  if (existsSync('js/experimentsPage.js')) {
    await bundle({
      entryPoints: ['js/experimentsPage.js'],
      bundle: true,
      minify: true,
      // No keepNames: nothing this page bundles reads a function's name (the
      // engine compares classes by identity, tests/buildIntegrity.test.js), and
      // the helper would be a chunk of its own beside the lazy chunks: one more
      // request on the route (tools/route-budgets.json).
      keepNames: false,
      format: 'esm',
      target: ['es2022'],
      outdir: path.join(OUT, 'js'),
      splitting: true,
      chunkNames: 'experiments-[hash]',
      legalComments: 'none',
    });
  }

  // The observatory. Its own entry, as the experiment runner is: nothing in
  // the simulation imports it, and each observation it opens is a chunk of
  // its own, fetched when opened.
  if (existsSync('js/observatoryPage.js')) {
    await bundle({
      entryPoints: ['js/observatoryPage.js'],
      bundle: true,
      minify: true,
      // No keepNames: nothing the observatory bundles reads a function's name
      // (physics.js, which does, is not in it), and the helper that keeps them
      // was a request of its own and the room the shared shell needed.
      keepNames: false,
      format: 'esm',
      target: ['es2022'],
      outdir: path.join(OUT, 'js'),
      splitting: true,
      chunkNames: 'observatory-[hash]',
      legalComments: 'none',
    });
  }

  // The catalog: its own entry, like the observatory. Nothing in the
  // simulation imports it.
  if (existsSync('js/catalogPage.js')) {
    await bundle({
      entryPoints: ['js/catalogPage.js'],
      bundle: true,
      minify: true,
      // No keepNames: nothing in this page reads a function's name, and the
      // helper would be a chunk of its own once Spanish is lazy (one request).
      keepNames: false,
      format: 'esm',
      target: ['es2022'],
      outdir: path.join(OUT, 'js'),
      splitting: true,
      chunkNames: 'catalog-[hash]',
      legalComments: 'none',
    });
  }

  // The Library: its own entry, like the catalog. Nothing in the simulation
  // imports it, and its index is a JSON file it fetches (LIBRARY.md).
  if (existsSync('js/libraryPage.js')) {
    await bundle({
      entryPoints: ['js/libraryPage.js'],
      bundle: true,
      minify: true,
      // Split, so Spanish is a chunk of its own that only a Spanish reader
      // fetches (js/library/i18n.js). No keepNames: nothing here reads a
      // function's name, and the helper would be one more request.
      keepNames: false,
      format: 'esm',
      target: ['es2022'],
      outdir: path.join(OUT, 'js'),
      splitting: true,
      chunkNames: 'library-[hash]',
      legalComments: 'none',
    });
  }

  // My work: its own entry, like the Library. It is the only page that reads
  // the storage module, so that module is this bundle's and nothing else's.
  if (existsSync('js/myWorkPage.js')) {
    await bundle({
      entryPoints: ['js/myWorkPage.js'],
      bundle: true,
      minify: true,
      keepNames: false,
      format: 'esm',
      target: ['es2022'],
      outdir: path.join(OUT, 'js'),
      splitting: true,
      chunkNames: 'my-work-[hash]',
      legalComments: 'none',
    });
  }

  if (existsSync('js/submissionReview.js')) {
    await bundle({
      entryPoints: ['js/submissionReview.js'],
      bundle: true,
      minify: true,
      // No keepNames: nothing this bundle includes reads a function's name.
      // physics.js tells its body classes apart by their `kind` strings, which
      // minification cannot rename (tests/buildIntegrity.test.js).
      keepNames: false,
      format: 'esm',
      target: ['es2022'],
      outfile: path.join(OUT, 'js', 'submissionReview.js'),
      legalComments: 'none',
      splitting: false,
    });
  }

  if (existsSync('js/validationPage.js')) {
    await bundle({
      entryPoints: ['js/validationPage.js'],
      bundle: true,
      minify: true,
      // No keepNames: nothing this bundle includes reads a function's name.
      // physics.js tells its body classes apart by their `kind` strings, which
      // minification cannot rename (tests/buildIntegrity.test.js).
      keepNames: false,
      format: 'esm',
      target: ['es2022'],
      outfile: path.join(OUT, 'js', 'validationPage.js'),
      legalComments: 'none',
    });
  }

  // The encrypted materials. Absent when the build has not been run, which is
  // a warning rather than a failure: the rest of the site is unaffected.
  const payload = 'instructors/materials.enc.json';
  if (existsSync(payload)) {
    await cp(payload, path.join(OUT, payload));
  } else {
    console.warn(
      `\n  ! ${payload} is missing. Run "npm run build:instructors" first,\n` +
        '    or the instructor area will have nothing to unlock.\n'
    );
  }
}

async function copyStatic() {
  for (const f of STATIC_FILES) {
    if (existsSync(f)) await cp(f, path.join(OUT, f));
  }
  for (const d of STATIC_DIRS) {
    if (existsSync(d)) await cp(d, path.join(OUT, d), { recursive: true });
  }
  for (const dir of ARCHIVAL_PAGES) {
    const page = path.join(dir, 'index.html');
    if (!existsSync(page)) continue;
    await mkdir(path.join(OUT, dir), { recursive: true });
    await cp(page, path.join(OUT, page));
  }
  // GitHub Pages otherwise runs the output through Jekyll
  await writeFile(path.join(OUT, '.nojekyll'), '');
}

// What the finished build is for. dist/ is a bundled variant that is tested and
// previewed, never published: it has no sw.js or sw-manifest.js (the root tree
// supplies those), and the release job publishes the committed tree instead.
// The CI build (npm run build:ci) also carries a throwaway-key instructor bundle
// marked `unpublishable`, which nobody can decrypt.
function buildScopeMessage() {
  let throwaway = false;
  try {
    const bundle = JSON.parse(
      readFileSync(path.join(OUT, 'instructors', 'materials.enc.json'), 'utf8')
    );
    throwaway = bundle.unpublishable === true;
  } catch {
    // Absent or unreadable bundle: the warning above has already said so.
  }
  return [
    `Built to ${OUT}/ (${throwaway ? 'CI build, throwaway instructor key' : 'bundled preview'}). This is not a publishable site.`,
    `  ${OUT}/ has no sw.js or sw-manifest.js${throwaway ? ', and its instructor bundle cannot be opened' : ''}.`,
    `  Preview it with: npm run serve:dist`,
    '  Publishable bytes come from the release job in .github/workflows/ci.yml,',
    '  which publishes the committed root tree. See RELEASE.md.',
  ].join('\n');
}

async function run() {
  await rm(OUT, { recursive: true, force: true });
  await mkdir(path.join(OUT, 'js'), { recursive: true });
  await mkdir(path.join(OUT, 'css'), { recursive: true });

  const [css, js] = await Promise.all([buildCss(), buildJs()]);
  await buildHtml();
  await buildDocPages();
  await copyStatic();

  const kb = n => `${(n / 1024).toFixed(1)} KB`;
  console.log(`\nCSS                ${kb(css).padStart(9)}`);
  console.log(
    `JS at start-up     ${kb(js.initial).padStart(9)}   ${js.initialFiles} file(s)`
  );
  console.log(
    `JS on demand       ${kb(js.deferred).padStart(9)}   ${js.deferredFiles} chunk(s), ${kb(js.deferredGzip)} gzipped`
  );
  console.log(`\nInitial download   ${kb(css + js.initial).padStart(9)}`);

  // The same numbers, for tools/bundle-budget.mjs to judge. Written rather
  // than recomputed so that the budget and the build report cannot disagree
  // about what "initial" means - which chunks are eager is a property of the
  // import graph, and summarizeBundle() above is the one place that walks it.
  //
  // Every bundle's entries, outputs and source modules, as esbuild followed
  // them, for tools/route-overlay.mjs. Inside dist/, which is not published
  // from, so that the build job's dist artifact carries it to the deploy.
  await writeFile(
    path.join(OUT, 'build-inputs.json'),
    `${JSON.stringify({ generated: new Date().toISOString(), entries: ENTRIES, outputs: OUTPUTS })}\n`
  );

  // Outside dist/, because dist/ is what gets published and a build report is
  // not part of the site.
  await writeFile(
    '.build-report.json',
    `${JSON.stringify(
      {
        generated: new Date().toISOString(),
        cssBytes: css,
        initialJsBytes: js.initial,
        initialFiles: js.initialFiles,
        deferredJsBytes: js.deferred,
        deferredJsGzipBytes: js.deferredGzip,
        deferredChunks: js.deferredFiles,
        initialDownloadBytes: css + js.initial,
      },
      null,
      2
    )}\n`
  );

  // The same figures as a machine-readable file, because the README quotes
  // them and tools/docs-facts.mjs holds it to what the build actually
  // produced. Written into dist/, which is not published from - it is
  // regenerated by every build and read by `npm run docs:sync`.
  // Whole kilobytes, not the tenths the console prints: these numbers are
  // quoted in the README, and a documentation check that fails because a
  // comment changed length by 100 bytes is a check people learn to ignore.
  const wholeKB = n => Math.round(n / 1024);
  await writeFile(
    path.join(OUT, 'build-summary.json'),
    JSON.stringify(
      {
        cssKB: wholeKB(css),
        startupKB: wholeKB(js.initial),
        startupFiles: js.initialFiles,
        deferredKB: wholeKB(js.deferred),
        deferredChunks: js.deferredFiles,
        initialKB: wholeKB(css + js.initial),
        builtAt: new Date().toISOString(),
      },
      null,
      2
    ) + '\n'
  );

  console.log(buildScopeMessage());
}

if (watch) {
  const ctx = await esbuild.context({
    entryPoints: ['js/main.js'],
    bundle: true,
    format: 'esm',
    target: ['es2022'],
    outfile: path.join(OUT, 'js', 'app.js'),
  });
  await ctx.watch();
  console.log('watching…');
} else {
  await run();
}

// End of the site build script.
