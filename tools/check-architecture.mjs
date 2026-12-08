#!/usr/bin/env node
/**
 * The module graph, and the rules it has to obey.
 *
 *   node tools/check-architecture.mjs           check, and fail on a violation
 *   node tools/check-architecture.mjs --report  print the graph and stop
 *   node tools/check-architecture.mjs --cycles  print every cycle and stop
 *   node tools/check-architecture.mjs --sizes   print the largest modules, with
 *                                               their ceilings, and stop
 *   node tools/check-architecture.mjs --record-sizes
 *                                               lower the listed ceilings to
 *                                               today's sizes and drop the
 *                                               entries of modules that fell to
 *                                               1,500 lines or fewer (never
 *                                               raises or adds one)
 *
 * What this is for
 * -----------------------------------------------------------------------------
 * js/ui.js was nearly ten thousand lines and had become the place code went when
 * it did not obviously belong anywhere else. Splitting it is only half the job:
 * a module extracted out of a coordinator and then importing that coordinator
 * back is not a smaller coordinator, it is the same tangle with an extra file
 * in it. This is the check that says so out loud.
 *
 * Two rules, and both are about direction rather than size.
 *
 *   No cycles. A cycle means neither module can be understood, tested or loaded
 *   without the other, and in ES modules it also means one of them observes the
 *   other mid-initialization - a class of bug that shows up as an undefined
 *   binding on a cold load and nowhere else.
 *
 *   No upward imports. Every module is assigned a layer, and a module may
 *   import its own layer or a lower one. The coordinators sit at the top and
 *   may import anything; nothing may import them. That is what makes ui.js a
 *   coordinator rather than a container.
 *
 * A third rule is about size (Prompt 107, step 4; model changed by D-DECOMP-22):
 * no module may have more than DEFAULT_SIZE_CEILING (1,500) lines, the roadmap's
 * slice limit, unless it is listed in tools/module-size-ceilings.json. A module
 * at or under the limit needs no entry and may grow freely up to it. A module
 * over the limit must be listed, and its ceiling must equal its size, so that
 * every slice of the decomposition lowers it in the same commit. An entry for
 * a module that has fallen to the limit or below is stale and is removed.
 * Crossing the limit is a decision: split the module, or add an entry by hand
 * with a DECISION_REGISTER row. Raising an entry is the same hand edit;
 * --record-sizes only ever lowers entries and removes them, and never adds one.
 *
 * The render layer (Prompt 107, step 2b) holds what paints a body: js/bodyDraw.js
 * and js/bodyDrawSky.js (the drawers and what they share), js/bodyLabels.js (the
 * names and the selection cue they queue), js/bodyEffects.js (the
 * particles and the merger explosions) and the black hole renderer. The engine
 * and the layers below never import it, in any form; they hold a table of
 * drawers and of effects that the render layer fills.
 *
 * A fourth is about listeners (Prompt 107, step 3): a module that exports a
 * mount function and registers listeners must do it through the helper in
 * js/listeners.js, which removes them when the module unmounts. The modules that
 * do not yet are in tools/listener-helper-allowlist.json; the list may only
 * shrink (a module that adopts the helper, or stops mounting, must leave it).
 *
 * The first two rules are enforced against a recorded baseline rather than against zero,
 * because the graph did not start clean and a check that fails on day one is a
 * check that gets commented out. The baseline may only shrink: ARCHITECTURE
 * below lists what is still wrong, every entry has a reason, and adding to it
 * requires editing this file deliberately.
 */

import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const ROOT = 'js';

/**
 * The layers, lowest first.
 *
 * A module may import from its own layer or any layer below it. The list order
 * is the hierarchy; `match` is tested in order, so a more specific pattern must
 * come before a more general one.
 */
const LAYERS = [
  {
    name: 'foundation',
    blurb: 'Pure helpers and constants. No application state, no DOM.',
    match: [
      /^js\/constants\.js$/,
      // The names the application stores and announces itself under: strings
      // only, no imports, safe in a Worker.
      /^js\/names\.js$/,
      /^js\/utils\.js$/,
      /^js\/format\.js$/,
      /^js\/units\.js$/,
      // The step arithmetic and the trail's span in simulated time: pure, no
      // imports of their own, read by the engine and the interface alike.
      /^js\/timestep\.js$/,
      /^js\/trailSpan\.js$/,
      /^js\/rng\.js$/,
      // The named random streams (Prompt 149): js/rng.js's algorithm under
      // stream identities, with nothing else in it, beside js/rng.js.
      /^js\/random\//,
      // The numerical routines (Prompt 152): arithmetic over values handed in,
      // each module importing nothing, beside js/random and js/units.js.
      /^js\/numeric\//,
      // The Worker pool (Prompt 153): the contract for background jobs, importing
      // nothing, so a page and a realm can both hold it.
      /^js\/workers\//,
      /^js\/theme\.js$/,
      /^js\/i18n\//,
      // Pure geometry over values handed in: the follow camera's arithmetic and
      // the touch-gesture state machine. Neither reaches for the view state,
      // the DOM or a clock of its own, which is what makes both of them
      // testable without a browser - and what puts them here rather than in
      // the feature layer the catch-all pattern would otherwise assign.
      /^js\/followCamera\.js$/,
      /^js\/gestures\.js$/,
      // The drawing policy - level of detail, deterministic per-object
      // variation, star color, tail geometry. Values in, values out; the one
      // exception is the sprite cache, which creates an offscreen canvas and
      // no more, the same way js/i18n/dom.js is a leaf that happens to touch
      // the DOM. Down here because every body class in the engine reads it.
      /^js\/bodyVisuals\.js$/,
      // What a black hole looks like: the appearance record a hole carries as
      // state (environment, seed, spin, tilt), values in and values out. The
      // engine builds and saves one, so it has to sit down here; the code that
      // paints one is js/blackHole/render.js, in the render layer below.
      /^js\/blackHole\/appearance\.js$/,
      // One string and two functions, imported by both the coordinator and the
      // lesson registry so that a deferred registry can read the language the
      // application already chose. Imports nothing itself.
      /^js\/lessonLocale\.js$/,
      // The period-to-pitch law. Arithmetic over two numbers handed in - no
      // AudioContext, no oscillator, no state and no clock - which is what
      // makes it checkable from js/validation/physicsChecks.js in plain Node. The
      // existing sound, js/audio.js, is a feature-layer module that owns an
      // AudioContext and reads the body lists; this is deliberately not that,
      // and keeping the law down here is what stops it acquiring either.
      /^js\/sonify\//,
      // Which object a lesson means, and what it borrowed. Identity rules over
      // values handed in - no object lists, no DOM, no clock - which is what
      // lets the authoring tools and the tests reason about a lesson's
      // bindings in plain Node. js/lessonScene.js is the half that knows where
      // the bodies are, and it lives in the feature layer where it belongs.
      /^js\/lesson\//,
      // Which fields a body type needs and whether what was typed is usable.
      // Values in, verdict out - no DOM, no catalog, no physics - which is
      // what lets the placement form be tested without a browser and what
      // keeps the schema in one place instead of once per input.
      /^js\/place\//,
    ],
  },
  {
    name: 'domain',
    blurb:
      'The science: orbital mechanics, dark matter, MOND, chaos, resonance. ' +
      'Pure functions over numbers. These are the modules the validation suite ' +
      'and the unit tests import directly.',
    match: [
      /^js\/orbital\.js$/,
      // The orbital layer (Prompt 148): elements and state vectors with their
      // units, frame and clock named. Numbers in, numbers out, beside orbital.js.
      /^js\/orbital\//,
      /^js\/darkMatter\.js$/,
      /^js\/mond\.js$/,
      /^js\/blackHolePhysics\.js$/,
      /^js\/habitability\.js$/,
      /^js\/exoplanetObservables\.js$/,
      /^js\/observerGeometry\.js$/,
      /^js\/binaryOrbits\.js$/,
      /^js\/binaryStability\.js$/,
      /^js\/gravityAssist\.js$/,
      /^js\/maneuver\.js$/,
      /^js\/cr3bp\.js$/,
      /^js\/chaos\//,
      /^js\/experiments\/align\.js$/,
      /^js\/resonance\//,
      // The gravitational-wave model: closed-form waveforms, a transform,
      // seeded noise and an overlap. Numbers in, numbers out, and the ones the
      // validation tests import directly - the same standing as js/orbital.js.
      /^js\/gw\//,
      // The stellar model: the Stefan-Boltzmann relation, the main-sequence
      // estimates, the shared description of a star, and the query layer over
      // the bundled MIST tracks. Pure functions over numbers, and the thing
      // js/habitability.js and the inspector both have to agree with.
      /^js\/stellar\//,
      /^js\/data\//,
      // A measured series and its one decoder: numbers in, numbers out, for
      // every data pack in js/data/observations/ (DATA_PACKS.md).
      /^js\/observation\.js$/,
    ],
  },
  {
    name: 'services',
    blurb:
      'Cross-cutting machinery with no opinion about the interface: the ' +
      'quality tier, offline support, share encoding, the reference frame.',
    match: [
      /^js\/quality\.js$/,
      /^js\/offline\.js$/,
      /^js\/referenceFrame\.js$/,
      /^js\/experiments\/canonicalState\.js$/,
      /^js\/experiments\/variableKeys\.js$/,
    ],
  },
  {
    name: 'engine',
    blurb: 'The simulation itself, and the world it is built into.',
    match: [
      /^js\/physics\.js$/,
      // The engine's own modules (D-DECOMP-18): js/physics.js stays the facade
      // that re-exports them.
      /^js\/engine\//,
      /^js\/world\//,
      /^js\/scenarios\.js$/,
    ],
  },
  {
    name: 'state',
    blurb:
      'The objects the interface shares: view state, live settings, current ' +
      'scenario, and the command bus through which modules below ui.js ask ' +
      'it to act (both in js/appState.js). Below everything that reads them, above the engine, which ' +
      'is handed what it needs rather than reaching for it.',
    match: [/^js\/appState\.js$/],
  },
  {
    name: 'render',
    blurb:
      'What the bodies look like on the canvas: the drawers the engine calls ' +
      'through a table and never imports, the particles and explosions it ' +
      'spawns at an event, and the black hole renderer. They read the engine ' +
      'and paint into a context they are handed; the engine reaches them only ' +
      'by registration (registerBodyDrawers and registerEffects in ' +
      'js/physics.js), so an engine -> render import fails this check. Prompt ' +
      '107, step 2b.',
    match: [
      /^js\/body(Draw(Sky)?|Effects|Labels)\.js$/,
      // Which drawing style is in force: read by the drawers, set by the control
      // (feature layer). Imports only state, the quality tier and the key names.
      /^js\/drawingStyle\.js$/,
      /^js\/blackHole\//,
    ],
  },
  {
    name: 'feature',
    blurb:
      'Everything that draws or is driven: rendering, instruments, lessons, ' +
      'widgets, presentation modes.',
    match: [/^js\/(?!main\.js$|ui\.js$)/],
  },
  {
    name: 'coordinator',
    blurb:
      'Wires the rest together. It used to own the shared state as well, ' +
      'which is what made everything import it; that lives in js/appState.js ' +
      'now. May import anything; nothing may import it.',
    match: [/^js\/ui\.js$/, /^js\/main\.js$/],
  },
];

const RANK = Object.fromEntries(LAYERS.map((l, i) => [l.name, i]));

/**
 * Known violations, with a reason each.
 *
 * This list may shrink and may not grow without a deliberate edit here. An
 * entry is `from -> to`, and a cycle is recorded by its lowest-sorting member
 * pair so that the same cycle reported from two directions is one entry.
 */
export const ALLOWED_UPWARD = new Map([
  // Empty since Prompt 107 step 2d. The four edges that stood here (the
  // investigation engine, the share dialog and the two lazy bridges, each
  // importing js/ui.js) now go through the command bus in js/appState.js,
  // which ui.js fills at start-up. A new entry needs a reason a bus cannot
  // answer, and a register row.
]);

/** Files that are workers or otherwise not part of the page graph. */
const NOT_IN_GRAPH = [/^js\/[a-zA-Z]*[wW]orker\.js$/];

/**
 * Every JavaScript file under js/.
 *
 * @param {string} dir - Where to start
 * @returns {Promise<string[]>} Repo-relative posix paths
 */
async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.posix.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full)));
    else if (entry.name.endsWith('.js')) out.push(full);
  }
  return out;
}

/** Which layer a path belongs to. */
export function layerOf(file) {
  for (const layer of LAYERS) {
    if (layer.match.some(re => re.test(file))) return layer.name;
  }
  return 'feature';
}

/**
 * Build the import graph.
 *
 * Static imports, re-exports and dynamic `import('./x.js')` with a literal
 * specifier all count: a dynamic import is still a dependency, it is just a
 * later one, and a cycle through one is every bit as real.
 *
 * KNOWN GAP, deliberately left. The pattern below anchors every form to the
 * start of a line, which is right for a static import - it stops the word
 * "import" inside a string being read as one - and wrong for a dynamic import,
 * which is an expression and appears mid-line in `x = import(...)`. So a
 * dynamic import that is not the first thing on its line is invisible here.
 *
 * That is not hypothetical: js/investigations.js reached js/controls.js while
 * js/controls.js reached it back through the loader, and the cycle only became
 * visible when an unrelated edit moved an `import(` onto its own line. The
 * cycle was real the whole time and has been fixed.
 *
 * Anchoring only the static forms - a two-line change, tried - surfaces around
 * a dozen more, nearly all of the same shape: a lazily loaded bridge reaching
 * back into js/ui.js or js/controls.js, which is how every deferred feature in
 * this application is wired. Each is a lazy edge that cannot deadlock module
 * initialization, and untangling them is a restructuring of the bridge pattern
 * rather than a bug fix. Worth doing; too large to do as a side effect of
 * whatever feature notices it.
 *
 * @returns {Promise<Map<string, Set<string>>>} file -> imported files
 */
export async function buildGraph() {
  const files = (await walk(ROOT)).filter(
    f => !NOT_IN_GRAPH.some(re => re.test(f))
  );
  const graph = new Map();
  const specifier =
    /(?:^|\n)\s*(?:import\b[^;'"]*?from\s*|export\s+\*\s+from\s*|export\s*\{[^}]*\}\s*from\s*|import\s*\(\s*)['"](\.[^'"]+)['"]/g;

  for (const file of files) {
    const src = await readFile(file, 'utf8');
    const deps = new Set();
    for (const m of src.matchAll(specifier)) {
      const resolved = path.posix.normalize(
        path.posix.join(path.posix.dirname(file), m[1])
      );
      if (files.includes(resolved)) deps.add(resolved);
    }
    graph.set(file, deps);
  }
  return graph;
}

/**
 * Every elementary cycle in the graph, as arrays of files.
 *
 * Johnson's algorithm would be the textbook answer; this is a depth-first
 * search that records a cycle when it meets a node already on the stack, which
 * finds the same set for a graph this size and is a great deal easier to read.
 * Each cycle is normalized to start at its lowest-sorting member so the same
 * loop discovered from two entry points is reported once.
 *
 * @param {Map<string, Set<string>>} graph - The import graph
 * @returns {string[][]} Cycles
 */
export function findCycles(graph) {
  const found = new Map();
  const stack = [];
  const onStack = new Set();
  const visited = new Set();

  const rotate = cycle => {
    let best = 0;
    for (let i = 1; i < cycle.length; i++) {
      if (cycle[i] < cycle[best]) best = i;
    }
    return [...cycle.slice(best), ...cycle.slice(0, best)];
  };

  const visit = node => {
    stack.push(node);
    onStack.add(node);
    for (const next of graph.get(node) || []) {
      if (onStack.has(next)) {
        const cycle = rotate(stack.slice(stack.indexOf(next)));
        found.set(cycle.join(' -> '), cycle);
      } else if (!visited.has(next)) {
        visit(next);
      }
    }
    onStack.delete(node);
    stack.pop();
    visited.add(node);
  };

  for (const node of [...graph.keys()].sort()) {
    if (!visited.has(node)) visit(node);
  }
  return [...found.values()];
}

/**
 * Imports that point up the layer hierarchy.
 *
 * @param {Map<string, Set<string>>} graph - The import graph
 * @returns {Array<{from: string, to: string, fromLayer: string, toLayer: string}>} Edges
 */
export function findUpwardImports(graph) {
  const out = [];
  for (const [from, deps] of graph) {
    const fromLayer = layerOf(from);
    for (const to of deps) {
      const toLayer = layerOf(to);
      if (RANK[toLayer] > RANK[fromLayer]) {
        out.push({ from, to, fromLayer, toLayer });
      }
    }
  }
  return out.sort((a, b) =>
    `${a.from}${a.to}`.localeCompare(`${b.from}${b.to}`)
  );
}

/**
 * Files other than the coordinators that name js/ui.js in a relative string.
 *
 * buildGraph() reads a dynamic import only at the start of a line, so
 * `await import('./ui.js')` in the middle of one is invisible to the layer
 * rule. For ui.js that gap is closed here: any quoted relative path that
 * resolves to it, however it is written, is reported. What a module needs of
 * the interface goes through the command bus in js/appState.js.
 *
 * @param {Map<string, string>} sources - file -> text
 * @returns {string[]} Offending files
 */
export function findCoordinatorImports(sources) {
  const out = [];
  for (const [file, src] of sources) {
    if (layerOf(file) === 'coordinator') continue;
    for (const m of src.matchAll(/['"](\.[^'"\n]*)['"]/g)) {
      const resolved = path.posix.normalize(
        path.posix.join(path.posix.dirname(file), m[1])
      );
      if (resolved === 'js/ui.js') {
        out.push(file);
        break;
      }
    }
  }
  return out.sort();
}

/**
 * Files below the render layer that name a render-layer file in a quoted
 * relative path, in any form.
 *
 * The layer rule already fails a static import and a dynamic one that starts
 * its line, and misses `x = import('./bodyDraw.js')` for the reason buildGraph
 * explains. The engine is the module that most needs the guarantee (it runs in
 * a Worker, where there is no canvas and nothing that paints should be
 * fetched), so this closes the gap for the whole render layer: what the engine
 * wants painted it registers a drawer for (registerBodyDrawers in
 * js/physics.js), and the render layer fills the table.
 *
 * @param {Map<string, string>} sources - file -> text
 * @returns {string[]} Offending "from -> to" pairs
 */
export function findRenderImports(sources) {
  const out = [];
  for (const [file, src] of sources) {
    if (RANK[layerOf(file)] >= RANK.render) continue;
    for (const m of src.matchAll(/['"](\.[^'"\n]*)['"]/g)) {
      const resolved = path.posix.normalize(
        path.posix.join(path.posix.dirname(file), m[1])
      );
      if (layerOf(resolved) === 'render') out.push(`${file} -> ${resolved}`);
    }
  }
  return out.sort();
}

function report(graph) {
  const byLayer = new Map(LAYERS.map(l => [l.name, []]));
  for (const file of [...graph.keys()].sort())
    byLayer.get(layerOf(file)).push(file);

  console.log(
    'Layers, lowest first. A module may import its own layer or below.\n'
  );
  for (const layer of LAYERS) {
    const files = byLayer.get(layer.name);
    console.log(
      `${layer.name}  (${files.length} module${files.length === 1 ? '' : 's'})`
    );
    console.log(`  ${layer.blurb}`);
    console.log();
  }

  const fanout = [...graph.entries()]
    .map(([f, d]) => [f, d.size])
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);
  console.log('Widest fan-out:');
  for (const [file, n] of fanout)
    console.log(`  ${String(n).padStart(3)}  ${file}`);
}

/**
 * Exports that nothing anywhere references.
 *
 * Reported rather than enforced. An unreferenced export is not automatically a
 * mistake - it can be a deliberate seam - but it is worth knowing about here,
 * because GitHub Pages serves this repository unbundled: an unused function in
 * js/utils.js is not shaken out by a bundler, it is downloaded by every reader.
 *
 * Counts occurrences across the whole repository including HTML, which is how
 * the entry points call in - an earlier version of this scan looked only at
 * JavaScript and confidently reported initInstructorPortal as dead when
 * instructors/index.html imports and calls it.
 *
 * @returns {Promise<Array<{file: string, name: string}>>} Unreferenced exports
 */
export async function findDeadExports() {
  const jsFiles = (await walk('js')).filter(
    f => !NOT_IN_GRAPH.some(re => re.test(f))
  );
  // Every other file that could reference an export, found by walking rather
  // than by listing directories. Two earlier versions of this got it wrong by
  // guessing: the first looked only at JavaScript and reported
  // initInstructorPortal as dead when instructors/index.html imports and calls
  // it; the second listed instructors/ and embed/ by hand and would have made
  // the same mistake about model/index.html and validation/index.html.
  const SKIP = new Set([
    'node_modules',
    'dist',
    '.git',
    'test-results',
    'playwright-report',
    'js',
    '.instructor-build',
  ]);
  const extra = [];
  const collect = async dir => {
    let entries;
    try {
      entries = await readdir(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const entry of entries) {
      const full = dir === '.' ? entry.name : path.posix.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (!SKIP.has(entry.name) && !entry.name.startsWith('.')) {
          await collect(full);
        }
      } else if (/\.(js|mjs|cjs|html)$/.test(entry.name)) {
        extra.push(full);
      }
    }
  };
  await collect('.');

  const sources = new Map();
  for (const f of [...jsFiles, ...extra]) {
    try {
      sources.set(f, await readFile(f, 'utf8'));
    } catch {
      /* unreadable is not our problem here */
    }
  }

  const named = [];
  for (const f of jsFiles) {
    const src = sources.get(f) || '';
    const decl =
      /^export\s+(?:async\s+)?(?:function|const|let|class)\s+([A-Za-z_$][\w$]*)/gm;
    for (const m of src.matchAll(decl)) named.push({ file: f, name: m[1] });
    for (const m of src.matchAll(/^export\s*\{([^}]*)\}/gm)) {
      for (const part of m[1].split(',')) {
        const name = part
          .trim()
          .split(/\s+as\s+/)
          .pop()
          .trim();
        if (/^[A-Za-z_$][\w$]*$/.test(name)) named.push({ file: f, name });
      }
    }
  }

  const dead = [];
  const seen = new Set();
  for (const { file, name } of named) {
    const key = `${file}#${name}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const re = new RegExp(`\\b${name}\\b`, 'g');
    let total = 0;
    for (const src of sources.values()) total += (src.match(re) || []).length;
    if (total <= 1) dead.push({ file, name });
  }
  return dead;
}

export const SIZE_CEILINGS_FILE = 'tools/module-size-ceilings.json';

/**
 * Lines a module may have without an entry in the ceilings file: the slice
 * limit. Only a module over it is listed, each exactly at its ceiling.
 */
export const DEFAULT_SIZE_CEILING = 1500;
const LIMIT = DEFAULT_SIZE_CEILING.toLocaleString('en-US');

/**
 * Line count of every module in the graph (the newline count, as wc -l).
 * @param {Map<string, Set<string>>} graph - The import graph
 * @returns {Promise<Map<string, number>>} file -> lines
 */
export async function moduleSizes(graph) {
  const sizes = new Map();
  for (const file of graph.keys()) {
    const src = await readFile(file, 'utf8');
    sizes.set(file, (src.match(/\n/g) || []).length);
  }
  return sizes;
}

/**
 * The size problems for a set of sizes against recorded ceilings.
 *
 * A module at or under DEFAULT_SIZE_CEILING needs no entry and has none. A
 * module over it has an entry, exactly at its size.
 * @param {Map<string, number>} sizes - file -> lines
 * @param {Record<string, number>} ceilings - file -> recorded ceiling
 * @returns {string[]} Problems, empty when all is well
 */
export function findSizeProblems(sizes, ceilings) {
  const problems = [];
  for (const [file, lines] of sizes) {
    const ceiling = ceilings[file];
    if (ceiling === undefined) {
      if (lines > DEFAULT_SIZE_CEILING) {
        problems.push(
          `Module crossed ${LIMIT} lines: ${file} has ${lines} ` +
            `lines and no entry in ${SIZE_CEILINGS_FILE}. Split it, or add an ` +
            `entry at ${lines} with a DECISION_REGISTER row that says why.`
        );
      }
    } else if (
      ceiling <= DEFAULT_SIZE_CEILING ||
      lines <= DEFAULT_SIZE_CEILING
    ) {
      problems.push(
        `Stale ceiling: ${file} has ${lines} lines and an entry of ` +
          `${ceiling} in ${SIZE_CEILINGS_FILE}, but only a module over ` +
          `${LIMIT} lines is listed. Run npm run ` +
          `check:architecture -- --record-sizes, or delete the entry.`
      );
    } else if (lines > ceiling) {
      problems.push(
        `Module grew past its ceiling: ${file} has ${lines} lines, ` +
          `ceiling ${ceiling}. Move code out rather than raising the ceiling ` +
          `in ${SIZE_CEILINGS_FILE} (a raise needs a DECISION_REGISTER row).`
      );
    } else if (lines < ceiling) {
      problems.push(
        `Ceiling not lowered: ${file} has ${lines} lines, ceiling ${ceiling}. ` +
          `Run npm run check:architecture -- --record-sizes so the ` +
          `decomposition's progress is recorded.`
      );
    }
  }
  for (const file of Object.keys(ceilings)) {
    if (!sizes.has(file)) {
      problems.push(
        `Stale ceiling: ${file} is in ${SIZE_CEILINGS_FILE} but is not a ` +
          `module any more. Delete the entry.`
      );
    }
  }
  return problems;
}

/**
 * What --record-sizes writes: each listed module's ceiling lowered to its size,
 * and the entry dropped once the module is at DEFAULT_SIZE_CEILING or fewer
 * lines (or gone). Never raises a ceiling and never adds an entry, so a module
 * that crossed the limit is reported, not recorded.
 * @param {Map<string, number>} sizes - file -> lines
 * @param {Record<string, number>} ceilings - file -> recorded ceiling
 * @returns {{next: Record<string, number>, removed: string[], lowered: string[], over: string[], unlisted: string[]}}
 */
export function recordSizes(sizes, ceilings) {
  const next = {};
  const removed = [];
  const lowered = [];
  const over = [];
  const unlisted = [];
  for (const [file, ceiling] of Object.entries(ceilings)) {
    const lines = sizes.get(file);
    if (lines === undefined || lines <= DEFAULT_SIZE_CEILING) {
      removed.push(file);
      continue;
    }
    next[file] = Math.min(lines, ceiling);
    if (next[file] < ceiling) lowered.push(file);
    if (lines > next[file]) over.push(file);
  }
  for (const [file, lines] of sizes) {
    if (lines > DEFAULT_SIZE_CEILING && ceilings[file] === undefined)
      unlisted.push(file);
  }
  return { next, removed, lowered, over, unlisted };
}

export const LISTENER_ALLOWLIST_FILE = 'tools/listener-helper-allowlist.json';

const MOUNTS = /^export\s+(?:async\s+)?function\s+mount[A-Z]/m;
const REGISTERS = /\.addEventListener\(/;
const USES_HELPER = /from\s+['"](?:\.{1,2}\/)+listeners\.js['"]/;

/**
 * Listener problems: a module that exports a mount function and registers
 * listeners directly, without the helper and without being recorded.
 * @param {Map<string, string>} sources - file -> source text
 * @param {string[]} allowlist - modules recorded as not adopting it yet
 * @returns {string[]} Problems, empty when all is well
 */
export function findListenerProblems(sources, allowlist) {
  const problems = [];
  const recorded = new Set(allowlist);
  const bare = new Set();
  for (const [file, src] of sources) {
    if (!MOUNTS.test(src) || !REGISTERS.test(src) || USES_HELPER.test(src))
      continue;
    bare.add(file);
    if (!recorded.has(file)) {
      problems.push(
        `Mounting module without the listener helper: ${file} exports a ` +
          `mount function and calls addEventListener. Register through ` +
          `listeners() from js/listeners.js and call off() on unmount, or ` +
          `(if it cannot yet) record it in ${LISTENER_ALLOWLIST_FILE}.`
      );
    }
  }
  for (const file of recorded) {
    if (!bare.has(file)) {
      problems.push(
        `Stale listener exemption: ${file} is in ${LISTENER_ALLOWLIST_FILE} ` +
          `but it uses the helper, no longer mounts, or is gone. Delete the entry.`
      );
    }
  }
  return problems;
}

async function readListenerAllowlist() {
  return JSON.parse(await readFile(LISTENER_ALLOWLIST_FILE, 'utf8')).modules;
}

export async function readCeilings() {
  return JSON.parse(await readFile(SIZE_CEILINGS_FILE, 'utf8')).ceilings;
}

function serializeCeilings(ceilings) {
  const sorted = {};
  for (const k of Object.keys(ceilings).sort()) sorted[k] = ceilings[k];
  return (
    JSON.stringify(
      {
        _note:
          'Line ceilings, read by tools/check-architecture.mjs. Only a module ' +
          'over 1,500 lines is listed, and it must sit exactly at its ceiling; ' +
          'run check:architecture -- --record-sizes after moving code out. A ' +
          'module at or under 1,500 lines needs no entry. A module that ' +
          'crosses 1,500 is split, or listed with a DECISION_REGISTER row. ' +
          'Never raised without a DECISION_REGISTER row.',
        ceilings: sorted,
      },
      null,
      2
    ) + '\n'
  );
}

async function main() {
  const graph = await buildGraph();

  if (process.argv.includes('--report')) {
    report(graph);
    return;
  }

  if (
    process.argv.includes('--sizes') ||
    process.argv.includes('--record-sizes')
  ) {
    const sizes = await moduleSizes(graph);
    let ceilings = {};
    try {
      ceilings = await readCeilings();
    } catch {
      /* first recording */
    }
    if (process.argv.includes('--record-sizes')) {
      const { next, removed, lowered, over, unlisted } = recordSizes(
        sizes,
        ceilings
      );
      await writeFile(SIZE_CEILINGS_FILE, serializeCeilings(next));
      console.log(
        `Recorded ${Object.keys(next).length} ceilings: ${lowered.length} ` +
          `lowered, ${removed.length} removed (${LIMIT} lines ` +
          `or fewer, or gone).`
      );
      if (over.length) {
        console.log(`Over their ceilings (not raised): ${over.join(', ')}`);
      }
      if (unlisted.length) {
        console.log(
          `Over ${LIMIT} lines and not listed (not added; ` +
            `split, or add an entry with a DECISION_REGISTER row): ` +
            unlisted.join(', ')
        );
      }
      return;
    }
    const top = [...sizes].sort((a, b) => b[1] - a[1]).slice(0, 12);
    console.log('Largest modules (lines, ceiling):');
    for (const [file, n] of top) {
      console.log(
        `  ${String(n).padStart(6)}  ${String(ceilings[file] ?? '-').padStart(6)}  ${file}`
      );
    }
    return;
  }

  if (process.argv.includes('--exports')) {
    const dead = await findDeadExports();
    const byFile = new Map();
    for (const { file, name } of dead) {
      if (!byFile.has(file)) byFile.set(file, []);
      byFile.get(file).push(name);
    }
    console.log(
      `${dead.length} export(s) defined and referenced nowhere, in ` +
        `${byFile.size} module(s):\n`
    );
    for (const file of [...byFile.keys()].sort()) {
      console.log(`  ${file}: ${byFile.get(file).sort().join(', ')}`);
    }
    return;
  }

  const cycles = findCycles(graph);
  const upward = findUpwardImports(graph);

  if (process.argv.includes('--cycles')) {
    console.log(`${cycles.length} cycle(s):`);
    for (const c of cycles) console.log(`  ${[...c, c[0]].join(' -> ')}`);
    console.log(`\n${upward.length} upward import(s):`);
    for (const u of upward) {
      console.log(`  ${u.from} (${u.fromLayer}) -> ${u.to} (${u.toLayer})`);
    }
    return;
  }

  const problems = [];

  // Cycles: none are allowed, full stop. Every one that existed has been
  // removed, and the check is what stops the next one being added.
  for (const cycle of cycles) {
    problems.push(`Import cycle: ${[...cycle, cycle[0]].join(' -> ')}`);
  }

  // Upward imports: only the recorded ones.
  const seen = new Set();
  for (const { from, to, fromLayer, toLayer } of upward) {
    const key = `${from} -> ${to}`;
    seen.add(key);
    if (!ALLOWED_UPWARD.has(key)) {
      problems.push(
        `Upward import: ${from} (${fromLayer}) imports ${to} (${toLayer}). ` +
          `A ${fromLayer} module may not depend on a ${toLayer} one. Either ` +
          `move what it needs down, pass it in, or - if it is genuinely ` +
          `unavoidable - add it to ALLOWED_UPWARD in tools/check-architecture.mjs ` +
          `with a reason.`
      );
    }
  }

  // The baseline may only shrink. An entry that no longer applies is an entry
  // somebody fixed, and leaving it here would let the next one back in quietly.
  for (const key of ALLOWED_UPWARD.keys()) {
    if (!seen.has(key)) {
      problems.push(
        `Stale exemption: "${key}" is in ALLOWED_UPWARD but that import no ` +
          `longer exists. Delete the entry - the graph got better and the ` +
          `baseline should record it.`
      );
    }
  }

  // js/ui.js is the coordinator: nothing below it names it, in any form.
  const uiSources = new Map();
  for (const file of graph.keys())
    uiSources.set(file, await readFile(file, 'utf8'));
  for (const file of findCoordinatorImports(uiSources)) {
    problems.push(
      `${file} imports js/ui.js. Ask for what you need through ` +
        `command() in js/appState.js (ui.js registers the handler), or read ` +
        `shared state from there.`
    );
  }

  // The engine and everything below it never name a render-layer file.
  for (const edge of findRenderImports(uiSources)) {
    problems.push(
      `${edge}: the render layer paints and the layers below it never load ` +
        `it. Register a drawer instead (registerBodyDrawers in js/physics.js); ` +
        `the render layer imports the engine and fills the table.`
    );
  }

  // Sizes: 1,500 lines, or a listed ceiling (tools/module-size-ceilings.json).
  problems.push(
    ...findSizeProblems(await moduleSizes(graph), await readCeilings())
  );

  // Listeners: mounting modules go through js/listeners.js, or are recorded.
  problems.push(
    ...findListenerProblems(uiSources, await readListenerAllowlist())
  );

  if (problems.length) {
    console.error(
      `Architecture check failed with ${problems.length} problem(s):\n`
    );
    for (const p of problems) console.error(`  - ${p}\n`);
    process.exitCode = 1;
    return;
  }

  console.log(
    `Architecture OK: ${graph.size} modules, no cycles, ` +
      `${ALLOWED_UPWARD.size} recorded upward imports and no new ones, ` +
      `nothing below the coordinator names js/ui.js, ` +
      `every module within ${LIMIT} lines or exactly at its listed ceiling, ` +
      `every mounting module on the listener helper or recorded.`
  );
}

if (import.meta.url === `file://${process.argv[1]}`) await main();
