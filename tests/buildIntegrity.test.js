import {
  readFileSync,
  readdirSync,
  mkdtempSync,
  realpathSync,
  rmSync,
} from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { MANIFEST } from '../js/data/investigations/manifest.js';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const read = f => readFileSync(path.join(ROOT, f), 'utf8');

// A bug that only exists in the built site is the worst kind to have: it works
// on every developer's machine and is broken for every visitor. This suite
// pins the one property of the build that physics.js silently depends on.
describe('the published surface carries nothing it did not mean to', () => {
  // GitHub Pages serves the repository root, so every file here is live at
  // gravitas-sim.online. Eight development harnesses shipped that way: seven
  // test_*.html pages and energy_chart_edge_case_test.js, none of them linked
  // from anything, none in the sitemap, and none caught by robots.txt - whose
  // Disallow list is headed "Development artifacts that should not be indexed"
  // and lists /coverage/, /tests/ and /dist/ but never these. They were
  // superseded by the jest suite long before anyone noticed.
  const root = new URL('../', import.meta.url);
  const rootFiles = readdirSync(root, { withFileTypes: true })
    .filter(e => e.isFile())
    .map(e => e.name);

  test('the only page served from the root is the application itself', () => {
    const pages = rootFiles.filter(f => f.endsWith('.html'));
    expect(pages).toEqual(['index.html']);
  });

  test('no stray script sits in the root beside the config files', () => {
    // The build, the linter, jest and playwright each keep a config here and
    // are meant to. Anything else is something that escaped a tools/ or tests/
    // directory, and it will be served to the public if it stays.
    //
    // sw.js and sw-manifest.js are the exception that has to be here: a service
    // worker's scope is the directory it is served from, and a worker under
    // tools/ could not control the application. They are published on purpose.
    const allowed = new Set([
      'build.js',
      'eslint.config.js',
      'jest.config.js',
      'playwright.config.js',
      'sw.js',
      'sw-manifest.js',
    ]);
    const stray = rootFiles.filter(
      f => /\.(js|mjs|cjs)$/.test(f) && !allowed.has(f)
    );
    expect(stray).toEqual([]);
  });
});

describe('the production build preserves what the physics reads', () => {
  // esbuild's minifier renames classes, after which constructor.name is a
  // couple of letters. Star merging, stellar collapse, tidal disruption and
  // rocky collisions were all dead in a minified build because physics.js
  // compared those names; build.js kept every name to prevent it, at 63 KB of
  // deferred JavaScript. Every body class now carries a `kind` string the
  // source writes (the class's own name, which the merger events and the
  // saved states have always carried), nothing reads a name from the
  // constructor, and no bundle needs keepNames. These hold that.
  const code = f => read(f).replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, '');
  // The engine's code is in five files since slice S7.
  const ENGINE = [
    'js/physics.js',
    'js/engine/bodies.js',
    'js/engine/blackHole.js',
    'js/engine/collisions.js',
    'js/engine/step.js',
  ];
  const physics = ENGINE.map(read).join('\n');
  const BODY_CLASSES = [
    'Planet',
    'GasGiant',
    'Asteroid',
    'Comet',
    'Debris',
    'BlackHole',
    'StarObject',
    'NeutronStar',
    'WhiteDwarf',
    'Galaxy',
    'AccretionDiskParticle',
  ];

  test('nothing in js/ reads a constructor by its name', () => {
    const readers = [];
    const walk = dir => {
      for (const e of readdirSync(path.join(ROOT, dir), {
        withFileTypes: true,
      })) {
        const rel = `${dir}/${e.name}`;
        if (e.isDirectory()) walk(rel);
        else if (
          /\.m?js$/.test(e.name) &&
          // With or without the optional chain.
          /\bconstructor\??\.name\b/.test(code(rel))
        )
          readers.push(rel);
      }
    };
    walk('js');
    expect(readers).toEqual([]);
  });

  test('no object stands in for a class by carrying its constructor', () => {
    // asPhysicsObject() wrapped each black hole for the merge loop with
    // constructor: { name: 'BlackHole' }, which a name comparison accepted and
    // an identity one does not; the loop then merged two holes forever. A
    // wrapper carries the kind the class carries.
    for (const f of ENGINE) expect(code(f)).not.toMatch(/\bconstructor:/);
    expect(code('js/engine/collisions.js')).toMatch(/kind: 'BlackHole',/);
  });

  test('every body class has a kind equal to its own name', () => {
    const bodies = [
      ...physics.matchAll(/^(?:export )?class (\w+) extends PhysicsObject\b/gm),
    ].map(m => m[1]);
    // The black hole stands alone and carries its own accessor.
    expect(physics).toMatch(
      /class BlackHole \{\s+get kind\(\) \{\s+return 'BlackHole';/
    );
    bodies.push('BlackHole');
    // Every other class has a static `kind` equal to its name, and the base
    // class's accessor reads it (a static field is dropped with an unused
    // class, which a top-level registration loop would have kept).
    for (const cls of bodies.filter(b => b !== 'BlackHole'))
      expect(physics).toMatch(
        new RegExp(
          `class ${cls} extends PhysicsObject \\{\\s+static kind = '${cls}';`
        )
      );
    expect(physics).toMatch(
      /get kind\(\) \{\s+return this\.constructor\.kind;/
    );
    expect(bodies.sort()).toEqual([...BODY_CLASSES].sort());
    expect(physics).toMatch(
      /export const className = o =>\s+\(typeof o\?\.kind === 'string' && o\.kind\) \|\| \(o \? 'Object' : ''\)/
    );
  });

  test('a kind is not state: not enumerated, not replaced by a saved state', async () => {
    const { Planet, StarObject } = await import('../js/physics.js');
    const star = new StarObject({ x: 0, y: 0 }, { x: 0, y: 0 });
    expect(star.kind).toBe('StarObject');
    expect(Object.keys(star)).not.toContain('kind');
    expect(star.get_state()).not.toHaveProperty('kind');
    expect(JSON.stringify(star)).not.toContain('"kind"');
    const planet = new Planet({ x: 0, y: 0 }, { x: 0, y: 0 });
    planet.set_state({ ...planet.get_state(), kind: 'StarObject' });
    expect(planet.kind).toBe('Planet');
  });

  test('the kinds survive the production minifier, which renames the classes', () => {
    // The published build minifies without keepNames. Bundle the engine the
    // same way, run the bundle in a plain Node process (it needs no DOM) and
    // ask each class for its kind. The class names must have been renamed,
    // or this proves nothing about the minifier.
    // esbuild refuses to load inside Jest's realm, so a Node process does it.
    const dir = realpathSync(
      mkdtempSync(path.join(tmpdir(), 'gravitas-kind-'))
    );
    const script = `
import { buildSync } from 'esbuild';
const outfile = ${JSON.stringify(path.join(dir, 'physics.min.mjs'))};
buildSync({
  entryPoints: ['js/physics.js'],
  bundle: true,
  minify: true,
  keepNames: false,
  format: 'esm',
  target: ['es2022'],
  outfile,
  logLevel: 'silent',
});
const m = await import(${JSON.stringify('file://')} + outfile);
const p = { x: 0, y: 0 }, v = { x: 0, y: 0 };
const make = {
  Planet: () => new m.Planet(p, v),
  GasGiant: () => new m.GasGiant(p, v),
  Asteroid: () => new m.Asteroid(p, v),
  Comet: () => new m.Comet(p, v),
  Debris: () => new m.Debris(p, v),
  BlackHole: () => new m.BlackHole(p, 10, v),
  StarObject: () => new m.StarObject(p, v),
  NeutronStar: () => new m.NeutronStar(p, v),
  WhiteDwarf: () => new m.WhiteDwarf(p, v),
  Galaxy: () => new m.Galaxy(p, v, 1, 'spiral'),
  AccretionDiskParticle: () =>
    new m.AccretionDiskParticle(p, v, new m.BlackHole(p, 10, v)),
};
const res = {};
for (const [k, f] of Object.entries(make)) {
  const o = f();
  res[k] = { kind: o.kind, name: o.constructor.name };
}
console.log(JSON.stringify(res));
`;
    try {
      const res = JSON.parse(
        execFileSync(process.execPath, ['--input-type=module', '-e', script], {
          cwd: ROOT,
          encoding: 'utf8',
        })
      );
      for (const k of BODY_CLASSES) {
        expect(res[k].kind).toBe(k);
      }
      // The minifier did rename them (it would otherwise be a vacuous test).
      expect(
        BODY_CLASSES.filter(k => res[k].name !== k).length
      ).toBeGreaterThan(5);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  test('no JavaScript bundle asks the minifier to keep names', () => {
    // Class names were the only reader; a bundle that keeps names pays for the
    // helper in every function. A new reader of function names must say so here.
    const build = code('build.js');
    expect(build).not.toMatch(/keepNames:\s*true/);
  });

  test('the chunk mirror builds the application as build.js does', () => {
    const app = read('build.js').match(
      /entryPoints: \[\{ in: 'js\/main\.js', out: 'app' \}\][\s\S]*?keepNames: (\w+)/
    );
    const mirror = read('tools/instrument-families.mjs').match(
      /keepNames: (\w+)/
    );
    expect(app?.[1]).toBe(mirror?.[1]);
  });
});

// =============================================================================
// The offline cache
// -----------------------------------------------------------------------------
// The precache list and the cache version are generated from the tree by
// tools/build-service-worker.mjs. A checked-in manifest that is out of date is
// the worst kind of stale: a returning browser keeps serving last week's
// JavaScript from a cache whose name never changed, and no error appears
// anywhere. So the generator is the source of truth and this asserts the file
// on disk is what it would write today.
// =============================================================================
describe('the service worker manifest is current', () => {
  test('sw-manifest.js is what the generator would write', async () => {
    const { expectedFile } = await import('../tools/build-service-worker.mjs');
    const wanted = await expectedFile();
    const actual = read('sw-manifest.js');
    // Compared as text rather than by re-deriving the hash, so a change to the
    // rendering is caught as well as a change to the contents.
    expect(actual).toBe(wanted);
  });

  test('the version is a content hash, not a timestamp or a counter', async () => {
    const { buildManifest } = await import('../tools/build-service-worker.mjs');
    const a = await buildManifest();
    const b = await buildManifest();
    // Twice over an unchanged tree gives the same answer: a rebuild must not
    // evict a cache that is still correct.
    expect(a.version).toBe(b.version);
    expect(a.version).toMatch(/^[0-9a-f]{12}$/);
  });

  test('it precaches the shell, the thumbnails and the English lessons', async () => {
    const { buildManifest } = await import('../tools/build-service-worker.mjs');
    const { paths } = await buildManifest();

    expect(paths).toContain('index.html');
    expect(paths.filter(p => p.endsWith('.css')).length).toBeGreaterThanOrEqual(
      6
    );
    // Derived from the catalog rather than written down. A magic number here
    // says only "the count did not change", which is the wrong thing to check
    // and has to be edited every time a scenario is added; against
    // SCENARIO_INFO it says "every scenario's thumbnail is precached", which
    // also catches one that was added to the catalog and never captured.
    const { SCENARIO_INFO } = await import('../js/data/scenarioInfo.js');
    // Two scale-model scenarios' thumbnails (ring-gap, roche-pass; D-R10-88) are kept after the
    // first online visit instead: the gallery shows its titled fallback until then.
    const KEPT_AFTER_FIRST_VISIT = ['ring-gap', 'roche-pass'];
    expect(
      paths.filter(p => /^images\/scenarios\/.*\.webp$/.test(p))
    ).toHaveLength(
      Object.keys(SCENARIO_INFO).length - KEPT_AFTER_FIRST_VISIT.length
    );

    // Every English lesson body. The reasoning is in the generator's header;
    // what matters here is that the decision cannot rot silently - a lesson
    // added to the catalog and left out of the precache would be a lesson
    // that could not be opened offline, which is exactly the failure the
    // count guards against. Compared against the manifest rather than a
    // literal, so adding a lesson does not require editing this file.
    const lessons = paths.filter(p =>
      /^js\/data\/investigations\/[a-z0-9-]+\.js$/.test(p)
    );
    // loaders.js is the generated map from a lesson id to its import, beside
    // the registry that re-exports it; it is machinery, not a lesson body.
    // provenance.js is generated infrastructure, not a lesson body - it is in
    // this directory because the lesson engine imports it. So is discovery.js,
    // the course-planning metadata generated with the manifest.
    // stellar-activity-guides.js is the instructor guide text of the stellar
    // activity lessons, split out of their sequence module; it is not a lesson.
    // observing-instructor.js is the instructor content of the observing
    // closeout lessons, split out of observing-sequence.js; it is not a lesson.
    // measurement-claims.js holds three lessons moved out of measurement-sequence.js,
    // which re-exports them; like the other sequence modules it is not one lesson.
    // from-photons-sequence.js holds From Photons to a Number, moved whole out of
    // observing-sequence.js; it is a sequence module, not a lesson body of its own.
    // measurement-images.js likewise holds the image lessons moved out of measurement-sequence.js.
    const bodies = lessons.filter(
      p =>
        !/\/(manifest|manifest\.es|summaries|summaries\.es|registry|loaders|i18n|catalog|browse|browseData|discovery|sequences|provenance|stellar-activity-guides|observing-instructor|measurement-claims|measurement-images|from-photons-sequence)\.js$/.test(
          p
        )
    );
    // The twenty-five measurement, claim, image, Jupiter, atmosphere, crater, field, ring and tide, Sun, eclipse and phase, small-body and planetary closeout lessons are never precached
    // (D-R10-67, D-R10-72, D-R10-74, D-R10-81, D-R10-85, D-R10-88, D-R10-93, D-R10-96, D-R10-202-01, D-R10-198-04, D-R10-206-05, D-R10-208-05, D-R10-210-01, D-R10-211-01, D-R10-214-06, D-R10-212-01, D-R10-213-01, D-R10-215-06, D-R10-216-07): they open offline after one online use, like the other lazy families.
    // 54 with the five stellar investigations (Prompt 224, D-R10-224-01): lessons are never precached.
    // 58 with How Many Earths? (Prompt 229, D-R10-229-06): lessons are never precached.
    // 57 with Why We Cannot See Earth From Here and Architectures (Prompt 230, D-R10-230-05): lessons are never precached.
    // 62 with the four exoplanet closeout investigations (Prompt 231, D-R10-231-01): lessons are never precached.
    // 64 with the two Gaia investigations (Prompt 233, D-R10-233-08): lessons are never precached.
    // 63 with populations-i-and-ii retired into two-clusters-two-ages: its English body was never precached.
    // 60 with reading-the-hr-diagram, a-stars-life-in-numbers and spectra-tell-temperature-and-gravity retired into others: their English bodies were never precached either.
    const NEVER_PRECACHED_LESSONS = 60;
    expect(bodies.length + NEVER_PRECACHED_LESSONS).toBe(MANIFEST.length);
  });

  test('it does not precache the Spanish shadows, which are warmed on demand', async () => {
    const { buildManifest } = await import('../tools/build-service-worker.mjs');
    const { paths } = await buildManifest();
    expect(paths.filter(p => p.includes('/investigations/es/'))).toEqual([]);

    // But the worker has to know about them, or switching to Spanish offline
    // would find nothing.
    const manifest = read('sw-manifest.js');
    expect(manifest).toContain('__GRAVITAS_LOCALE_WARM');
    expect(
      (manifest.match(/investigations\/es\/[a-z0-9-]+\.js/g) || []).length
    ).toBe(MANIFEST.length + 4); // plus the four shared Spanish files (D-R10-67, D-R10-74, D-R10-81, es/measurement-images.js)
  });

  test('it leaves out the downloads and the document pages', async () => {
    const { buildManifest } = await import('../tools/build-service-worker.mjs');
    const { paths } = await buildManifest();
    for (const unwanted of [
      'Gravitas_User_Manual.pdf',
      'social-card.png',
      'model/index.html',
      'instructors/index.html',
    ]) {
      expect(paths).not.toContain(unwanted);
    }
  });
});

describe('the deploy sequence keeps its artifacts describing one candidate', () => {
  const workflow = () =>
    readFileSync(
      new URL('../.github/workflows/ci.yml', import.meta.url),
      'utf8'
    );

  const tool = () =>
    readFileSync(
      new URL('../tools/prepare-pages.mjs', import.meta.url),
      'utf8'
    );

  test('the revision is stamped before the manifest is re-sealed', () => {
    // The manifest's version is a sha256 over the CONTENTS of everything it
    // precaches, index.html included. Stamping the commit into that file
    // changes its bytes, so a manifest generated before the stamp stops
    // describing what is served: clients would cache assets under a version
    // computed from different ones.
    //
    // The order used to be a property of the YAML, which is why this read the
    // YAML. The sequence lives in tools/prepare-pages.mjs now - so that it can
    // be run outside Actions, which is how tests/deployRehearsal.test.js
    // exercises the whole thing including both guards - and the order is a
    // property of that file.
    const src = tool();
    // The one stamping call: the tree's stamped pages and any page the deploy
    // publishes from the build (tools/route-overlay.mjs) go through it.
    const stamp = src.indexOf('stampPage(path.join(out, page), commit)');
    expect(src.split('stampPage(path.join(out, page)').length).toBe(2);
    const reseal = src.indexOf('run(process.execPath, [builder]');
    const record = src.indexOf("'deployed-revision.json'),\n      `${JSON");
    const verify = src.indexOf('verifyRelease(out)');
    expect(stamp).toBeGreaterThan(0);
    expect(reseal).toBeGreaterThan(stamp);
    expect(record).toBeGreaterThan(reseal);
    expect(verify).toBeGreaterThan(record);
  });

  test('the re-seal both regenerates and re-checks', () => {
    // Regenerating without checking would let a failure pass silently, which
    // is the whole failure mode this step exists to close.
    const src = tool();
    expect(src).toContain('run(process.execPath, [builder], { cwd: out })');
    expect(src).toContain(
      "run(process.execPath, [builder, '--check'], { cwd: out })"
    );
  });

  test('the job publishes the staging directory, not the checkout', () => {
    // The defect this replaces: the job stamped three pages and regenerated
    // the manifest in the checkout, then ran `git status` and refused to
    // publish because the checkout had been modified - by those four edits.
    const yml = workflow();
    expect(yml).toContain('node tools/prepare-pages.mjs');
    expect(yml).toContain('path: _site');
    expect(yml).not.toMatch(/^\s+path: \.$/m);
    // And the guard is still there, now asking a question with one right
    // answer.
    expect(yml).toContain('Confirm the checkout is unmodified');
    expect(yml).toContain('git status --porcelain --untracked-files=no');
  });

  test('the stamp writes a meta tag the application actually reads', () => {
    // js/notebookBridge.js reads meta[name="gravitas-revision"]. If the
    // workflow ever stamped a different name the provenance would silently
    // fall back to "unknown" on a real deployment and nobody would notice.
    expect(workflow()).toContain('name="gravitas-revision"');
    const bridge = readFileSync(
      new URL('../js/notebookBridge.js', import.meta.url),
      'utf8'
    );
    // The name is spelled once, in the registry, and the bridge reads it there.
    expect(bridge).toContain('meta(KEY_META_REVISION)');
    const registry = readFileSync(
      new URL('../js/names.js', import.meta.url),
      'utf8'
    );
    expect(registry).toMatch(/KEY_META_REVISION =\s*'gravitas-revision'/);
  });
});

// dist/ is a preview, not a site. It has no sw.js or sw-manifest.js, and the
// CI build's instructor bundle is a throwaway nobody can open, so the last line
// the build prints must not tell a new self-hoster to publish it.
describe('the build says what dist/ is for', () => {
  const build = read('build.js');

  test('it no longer tells anyone to publish dist/', () => {
    expect(build).not.toMatch(/publish that directory/);
  });

  test('it says dist/ is not publishable and points at the release job', () => {
    expect(build).toMatch(/This is not a publishable site/);
    expect(build).toMatch(/no sw\.js or sw-manifest\.js/);
    expect(build).toMatch(/npm run serve:dist/);
    expect(build).toMatch(/\.github\/workflows\/ci\.yml/);
    expect(build).toMatch(/RELEASE\.md/);
  });

  test('it names the CI build by the marker the bundle carries', () => {
    expect(build).toMatch(/bundle\.unpublishable === true/);
  });

  test('the README no longer calls dist/ publishable as-is', () => {
    expect(read('README.md')).not.toMatch(/can be published as-is/);
  });
});
