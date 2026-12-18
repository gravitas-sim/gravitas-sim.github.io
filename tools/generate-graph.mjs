// =============================================================================
// Every generated artifact, what it is made from, and what it must follow
// -----------------------------------------------------------------------------
// The one list. tools/generate.mjs runs it; BRANCHING.md's table of generated
// artifacts is written from it (tools/docs-facts.mjs, block:generatedArtifacts),
// so the table cannot leave an artifact out; and the npm `*:check` scripts of
// these nodes run through `node tools/generate.mjs --check --only <id>`.
//
//   id        the node's name
//   generate  the command that rewrites the outputs, or null where it needs
//             something a session does not have (a LaTeX engine, the
//             instructor passphrase)
//   check     the command that fails when the outputs are stale, or null where
//             the Jest suite is the check (it says which test)
//   inputs    paths, a directory meaning everything under it; their digest
//             decides whether the node is stale
//   outputs   what the generator writes, in full or in marked regions
//   after     nodes that must have run first
//   regions   hand-written files the node writes generated regions into: a
//             merge conflict in one is never resolved by taking a side
//   notes     what a person resolving a conflict needs to know
// =============================================================================

export const GRAPH = Object.freeze([
  {
    // D-CAP-01 (CAPABILITY_RUNTIME.md): the three lazy registries, written from
    // what describes them - the capability manifests, the lesson catalog and
    // the instrument family modules - as regions inside the files that read
    // them, so the literal import() each one needs is still where the bundler
    // sees it.
    id: 'registries',
    generate: 'node tools/capability-registries.mjs',
    check: 'node tools/capability-registries.mjs --check',
    inputs: [
      'capabilities',
      'js/data/investigations.js',
      'js/data/investigations/es',
      'js',
      'tools/capability-registries.mjs',
    ],
    outputs: [],
    regions: [
      'js/widgets.js',
      'js/platform/builtins.js',
      'js/data/investigations/loaders.js',
      'js/explainers.js',
    ],
    after: [],
    notes:
      'Regions between `// <generated:NAME>` and `// </generated:NAME>`; the rest of each file is hand-written. A conflict inside one is resolved by regenerating, never by taking a side.',
  },
  {
    id: 'capabilities',
    generate: 'node tools/capabilities.mjs generate',
    check: 'node tools/capabilities.mjs check',
    inputs: ['capabilities', 'tools/capabilities.mjs'],
    outputs: ['js/platform/catalog.generated.js', 'docs/capabilities.md'],
    after: ['registries'],
  },
  {
    id: 'catalog',
    generate: 'node tools/catalog.mjs generate',
    check: 'node tools/catalog.mjs check',
    inputs: [
      'catalog',
      'data-packs',
      'js/data/courses',
      'js/platform/catalog.generated.js',
      'tools/catalog.mjs',
    ],
    outputs: ['catalog/catalog.json'],
    after: ['capabilities'],
  },
  {
    // Spanish lesson text is edited keyed by step id under lesson-text/ and written, index-aligned and byte for
    // byte as the app loads it, into the shadows under js/data/investigations. The keyed sources are never
    // imported, so they cost the app nothing; the check fails on a stale output, a Spanish step with no
    // English sid, or an English step with no Spanish step.
    id: 'lesson-text',
    generate: 'node tools/lesson-text.mjs --write',
    check: 'node tools/lesson-text.mjs --check',
    inputs: ['lesson-text', 'js/data/investigations', 'tools/lesson-text.mjs'],
    outputs: ['js/data/investigations/es', 'js/data/investigations/depth/es'],
    regions: [
      'js/data/investigations/binaries-sequence.js',
      'js/data/investigations/binary-masses-sequence.js',
      'js/data/investigations/campaign-sequence.js',
      'js/data/investigations/cluster-sequence.js',
      'js/data/investigations/exoplanet-sequence.js',
      'js/data/investigations/exposure-sequence.js',
      'js/data/investigations/gaia-sequence.js',
      'js/data/investigations/imaging-sequence.js',
      'js/data/investigations/joint-sequence.js',
      'js/data/investigations/observing-sequence.js',
      'js/data/investigations/occurrence-sequence.js',
      'js/data/investigations/photometric-calibration-sequence.js',
      'js/data/investigations/planets-sequence.js',
      'js/data/investigations/remnants-sequence.js',
      'js/data/investigations/saturated-star-sequence.js',
      'js/data/investigations/spectrograph-sequence.js',
      'js/data/investigations/stellar-activity-sequence.js',
      'js/data/investigations/stellar-sequence.js',
      'js/data/investigations/strategy-sequence.js',
      'js/data/investigations/survey-sequence.js',
      'js/data/investigations/telescope-sequence.js',
      'js/data/investigations/ttv-sequence.js',
      'js/data/investigations/variables-ii-sequence.js',
      'js/data/investigations/vetting-sequence.js',
    ],
    after: ['registries'],
    notes:
      'Edit the keyed text in lesson-text/, never the shadow it writes. A conflict in a generated shadow is resolved by regenerating, never by taking a side.',
  },
  {
    id: 'manifest',
    generate: 'node tools/build-investigation-manifest.js',
    check: null,
    testedBy: 'tests/investigationRegistry.test.js',
    inputs: ['js/data/investigations', 'tools/build-investigation-manifest.js'],
    outputs: [
      'js/data/investigations/manifest.js',
      'js/data/investigations/manifest.es.js',
      'js/data/investigations/browseData.js',
    ],
    after: ['lesson-text'],
  },
  {
    id: 'cards',
    generate: 'node tools/generate-lesson-cards.mjs',
    check: 'node tools/generate-lesson-cards.mjs --check',
    inputs: ['js/data/investigations', 'tools/generate-lesson-cards.mjs'],
    outputs: ['images/investigations'],
    after: ['manifest'],
  },
  {
    // Roadmap II Prompt 101 (COMPUTE.md): the compute page's sandboxed frame,
    // published verbatim to its own origin, the pin the page checks it against,
    // and the hashes of the reviewed notebooks and their example inputs.
    id: 'compute',
    generate: 'node tools/compute.mjs',
    check: 'node tools/compute.mjs --check',
    inputs: [
      'js/compute',
      'compute/notebooks',
      'compute/inputs',
      'tools/compute.mjs',
      'LICENSE',
    ],
    outputs: [
      'compute-frame',
      'js/compute/framePin.js',
      'js/compute/catalogueHashes.js',
    ],
    after: [],
  },
  {
    id: 'teaching',
    generate: 'node tools/build-teaching-demos.mjs',
    check: 'node tools/build-teaching-demos.mjs --check',
    inputs: ['js/data/teaching.js', 'tools/build-teaching-demos.mjs'],
    outputs: ['js/data/teachingGenerated.js'],
    after: [],
  },
  {
    // Roadmap II Prompt 54 (LIBRARY.md): one record for everything a reader
    // can open, read from the sources that own each thing. Its coverage table
    // in LIBRARY.md and Home's Library cards are generated regions.
    id: 'library',
    generate: 'node tools/build-library.mjs',
    check: 'node tools/build-library.mjs --check',
    inputs: [
      'js/data/investigations',
      'js/data/activities.js',
      'js/data/scenarioInfo.js',
      'js/data/courses',
      'js/observatory/guides',
      'js/observatory/fixtures.js',
      'js/lab3d/guides',
      'js/mission/lab/curriculum.js',
      'js/experiments/sweep.js',
      'js/i18n',
      'catalog/catalog.json',
      'extensions',
      'tools/library-curation.json',
      'tools/build-library.mjs',
      'tools/build-relations.mjs',
      'tools/navigation-inventory.json',
    ],
    outputs: ['library/library.json', 'library/search-index.json'],
    regions: ['LIBRARY.md', 'js/fragments/home.html'],
    after: ['manifest', 'catalog', 'teaching'],
  },
  {
    // Roadmap II Prompt 76 (ADOPTION.md): one adoption page for every
    // investigation and activity, and the index with its filters, from the
    // Library's record and the sources behind it. Never the instructor bundle.
    id: 'adoption',
    generate: 'node tools/build-adoption-pages.mjs',
    check: 'node tools/build-adoption-pages.mjs --check',
    inputs: [
      'library/library.json',
      'tools/library-curation.json',
      'js/data/investigations',
      'js/data/instructorContent.js',
      'js/data/activities.js',
      'js/data/scenarioInfo.js',
      'js/observatory/guides',
      'js/lab3d/guides',
      'js/mission/lab',
      'js/i18n',
      'data-packs',
      'catalog/catalog.json',
      'tools/shell.mjs',
      'tools/csp.mjs',
      'tools/build-adoption-pages.mjs',
    ],
    outputs: [
      'teaching/investigation',
      'teaching/activity',
      'teaching/find',
      'teaching/alignment',
      'teaching/adopt',
    ],
    regions: ['sitemap.xml'],
    after: ['library', 'catalog', 'manifest'],
    notes:
      'Whole files, each stamped with the shared shell and its policy as the repository holds it, so shell.mjs --write and csp.mjs --write find nothing to change.',
  },
  {
    // Early module fetches: a region in the head of every page that carries the
    // shell, chosen from the page's static import closure by one rule. The
    // adoption pages are written whole by their own generator, which applies
    // the same function, so this node runs after it and finds nothing to add.
    id: 'preload',
    generate: 'node tools/modulepreload.mjs --write',
    check: 'node tools/modulepreload.mjs --check',
    inputs: ['js', 'index.html', 'tools/modulepreload.mjs', 'tools/shell.mjs'],
    outputs: [],
    regions: ['index.html'],
    after: ['registries', 'adoption'],
    notes:
      "Between `<!-- preload:head -->` and `<!-- /preload:head -->` in each stamped page; a page whose list is empty has no region. A conflict inside one is resolved by regenerating, never by taking a side. The list is cut to the room under index.html's served-size ceiling; no ceiling is raised.",
  },
  {
    id: 'thumbnails',
    generate: 'node tools/generate-scenario-thumbnails.mjs',
    check: 'node tools/generate-scenario-thumbnails.mjs --check',
    inputs: [
      'js/data/scenarioInfo.js',
      'tools/thumbnail-config.mjs',
      'tools/generate-scenario-thumbnails.mjs',
    ],
    outputs: ['images/scenarios'],
    after: [],
  },
  {
    id: 'scene',
    generate: 'node tools/lesson-scene-audit.mjs --write',
    check: 'node tools/lesson-scene-audit.mjs --check',
    inputs: [
      'js/data/investigations',
      'js/lessonStage.js',
      'tools/lesson-scene-audit.mjs',
    ],
    outputs: [
      'docs/lesson-scene-catalog.json',
      'docs/lesson-scene-record.md',
      'js/data/investigations/provenance.js',
    ],
    after: ['manifest', 'registries'],
  },
  {
    // Roadmap III Prompt 209 (INSTRUMENTS.md): the instrument library's module
    // and the facilities table in its document, from the cited source table.
    id: 'instruments',
    generate: 'node tools/build-instruments.mjs',
    check: 'node tools/build-instruments.mjs --check',
    inputs: [
      'tools/instruments',
      'tools/build-instruments.mjs',
      'js/instruments/validate.js',
    ],
    outputs: ['js/data/instruments.js'],
    regions: ['INSTRUMENTS.md'],
    after: [],
    notes:
      'The facilities table in INSTRUMENTS.md sits between `<!-- instruments:begin -->` and `<!-- instruments:end -->`; a conflict inside it is resolved by regenerating.',
  },
  {
    // Roadmap III Prompt 286: the glossary page's body and the two lazy modules
    // of definitions that `[[term]]` marks open, from one table (the names in
    // LABELS, the meanings and topics in glossary-science.mjs).
    id: 'glossary',
    generate: 'node tools/glossary.mjs --write',
    check: 'node tools/glossary.mjs',
    inputs: [
      'tools/glossary.mjs',
      'tools/glossary-science.mjs',
      'js/i18n/en.deferred.js',
      'js/i18n/es.deferred.js',
    ],
    outputs: ['js/explain/terms.en.js', 'js/explain/terms.es.js'],
    regions: ['glossary/index.html'],
    after: [],
    notes:
      'The page body sits between `<!-- glossary:start -->` and `<!-- glossary:end -->`; a conflict inside it is resolved by regenerating.',
  },
  {
    // Roadmap IV Prompt 297: the catalog ledger, one row per shipped activity
    // and a sheet of the 69 scenarios. Derived columns are rewritten from the
    // Library and the lesson sources; the columns a person writes (status,
    // answers, hash, pull request) are kept. Never loaded by the application.
    id: 'ledger',
    generate: 'node tools/catalog-ledger.mjs --write',
    check: 'node tools/catalog-ledger.mjs --check',
    inputs: [
      'library/library.json',
      'js/data/investigations',
      'js/widgets.js',
      'tools/catalog-ledger.mjs',
      'tools/catalog-ledger-seed.json',
    ],
    outputs: [
      'docs/catalog-ledger.json',
      'docs/catalog-ledger.md',
      'js/data/teachLedger.js',
    ],
    after: ['manifest', 'registries', 'library'],
    notes:
      "The status columns are hand-written inside the JSON and kept on regenerate: resolve a conflict by taking both sides' status fields and regenerating, never by taking a side of the derived ones. A closed row whose files changed goes back to green by a change to its written text and `node tools/catalog-ledger.mjs --record <row id>`, or by a re-read stamp: `node tools/catalog-ledger.mjs --reread <row id> --note '<what was read>'`. A hash recorded alone is refused.",
  },
  {
    // Roadmap IV Prompt 453: the surface ledger, one row per published surface
    // (page, generated family, route parameter, dialog, mode, shared region).
    // Definitions come from the seed; the status columns a closing prompt
    // writes are kept. What the sitemap, the tour, the walk, the outlines and
    // the gate hold is read for the Markdown view, never copied. Never loaded
    // by the application.
    id: 'surface-ledger',
    generate: 'node tools/surface-ledger.mjs --write',
    check: 'node tools/surface-ledger.mjs --check',
    inputs: [
      'tools/surface-ledger.mjs',
      'tools/surface-ledger-seed.json',
      'tools/navigation-inventory.json',
      'tools/interaction-contract.json',
      'tools/page-outlines.json',
      'tools/offline-pages.json',
      'tools/surface-gate.json',
      'tools/index-fragments.mjs',
      'sitemap.xml',
      'index.html',
      'js',
    ],
    outputs: ['docs/surface-ledger.json', 'docs/surface-ledger.md'],
    after: ['registries', 'ledger'],
    notes:
      "The status columns (disposition, redesign, reason, sitemap_reason, decision) are hand-written inside the JSON and kept on regenerate: resolve a conflict by taking both sides' status fields and regenerating, never by taking a side of the derived ones. A new page, route parameter or dialog needs a row in tools/surface-ledger-seed.json.",
  },
  {
    id: 'irreversible',
    generate: 'node tools/build-irreversibility-audit.mjs',
    check: 'node tools/build-irreversibility-audit.mjs --check',
    inputs: ['js/physics.js', 'tools/build-irreversibility-audit.mjs'],
    outputs: ['js/data/irreversible.js'],
    after: [],
  },
  {
    id: 'validation-data',
    generate: 'node tools/build-validation-data.mjs',
    check: 'node tools/build-validation-data.mjs --check',
    inputs: ['js', 'tools/build-validation-data.mjs'],
    outputs: ['validation/data.json'],
    after: [],
    notes:
      "The physics suite's own output; the `/validation/` page paints from it.",
  },
  {
    id: 'tools-index',
    generate: 'node tools/build-tools-index.mjs',
    check: 'node tools/build-tools-index.mjs --check',
    inputs: ['tools', 'package.json'],
    outputs: ['tools/README.md'],
    after: [],
  },
  {
    id: 'docs-map',
    generate: 'node tools/docs-map.mjs',
    check: 'node tools/docs-map.mjs --check',
    inputs: [
      'tools/docs-map.json',
      'tools/docs-map.mjs',
      'tools/generate-graph.mjs',
    ],
    outputs: ['DOCUMENTS.md'],
    // The archive list and the map section of MAINTAINER_ONBOARDING.md are
    // written by the same tool, between its own markers (Prompt 289).
    regions: ['MAINTAINER_ONBOARDING.md'],
    after: [],
    notes:
      'The table is hand-written (tools/docs-map.json); DOCUMENTS.md is written from it and from the tree, and so is the marked block in MAINTAINER_ONBOARDING.md. A new root document needs a row; `node tools/docs-map.mjs --seed` fills its student flag.',
  },
  {
    // Prompt 289 decided what Prompt 127 left open: the conformance report is a
    // plain function of two JSON files and the package version, so it is a node.
    id: 'conformance',
    generate: 'node tools/conformance.mjs --write',
    check: 'node tools/conformance.mjs --check',
    inputs: [
      'tools/conformance/product.json',
      'tools/conformance/criteria.json',
      'tools/conformance.mjs',
      'package.json',
    ],
    outputs: ['ACCESSIBILITY_CONFORMANCE.md'],
    after: [],
    notes:
      'The statuses and remarks are human judgments kept as data in tools/conformance/*.json; the tool only lays them out. Never edit the report by hand.',
  },
  {
    // After everything that rewrites a precached file: the manifest hashes
    // them, so one written after it is a manifest that is already stale.
    id: 'sw',
    generate: 'node tools/build-service-worker.mjs',
    check: 'node tools/build-service-worker.mjs --check',
    inputs: [
      'js',
      'css',
      'images',
      'catalog',
      'library',
      'index.html',
      'sw.js',
    ],
    outputs: ['sw-manifest.js'],
    after: [
      'capabilities',
      'catalog',
      'manifest',
      'cards',
      'teaching',
      'library',
      'preload',
      'thumbnails',
      'scene',
      'irreversible',
      'validation-data',
      'glossary',
    ],
    notes: 'Precache list and version hash.',
  },
  {
    // dist/ is not committed, but the documented build sizes are read from it,
    // so it comes before the documentation facts.
    id: 'build',
    generate: 'node build.js',
    check: null,
    testedBy: 'tests/buildIntegrity.test.js',
    inputs: ['js', 'css', 'index.html', 'build.js'],
    outputs: ['dist'],
    after: ['sw'],
    uncommitted: true,
  },
  {
    id: 'docs',
    generate: 'node tools/docs-facts.mjs --sync --full',
    check: 'node tools/docs-facts.mjs --check --full',
    inputs: [
      'js',
      'tests',
      'e2e',
      'tools',
      'package.json',
      'sw-manifest.js',
      'dist/build-summary.json',
      'data-packs',
    ],
    outputs: ['manual/facts.tex', 'CITATION.cff', '.zenodo.json'],
    // Hand-written, with generated facts and blocks inside. Never resolved by
    // taking a side; the merge tripwire watches them.
    regions: [
      'README.md',
      'PHYSICS_VALIDATION.md',
      'ACCESSIBILITY.md',
      'OFFLINE_AND_LOW_END.md',
      'BRANCHING.md',
      'model/index.html',
      'paper.md',
      'LICENSES.md',
      'NOTICE',
    ],
    after: ['build', 'sw', 'manifest', 'scene', 'irreversible'],
  },
  {
    id: 'manual',
    generate: null,
    needs: 'a LaTeX engine (npm run manual)',
    check: 'node tools/build-manual.mjs --check',
    inputs: ['manual'],
    outputs: [
      'Gravitas_User_Manual.pdf',
      'manual/scenarios.tex',
      'manual/investigations.tex',
    ],
    after: ['docs'],
  },
  {
    id: 'instructors',
    generate: null,
    needs: 'the instructor passphrase (npm run build:instructors)',
    check: 'node tools/build-instructor-materials.js --check',
    // Prompt 282: the Spanish structured notes (Prompt 170's `<id>-notes-es`) are written from the lessons'
    // structured fields and their Spanish shadows, so the notes' own module, the locale reader, the facts
    // reader and the catalogs are inputs: a change to any of them makes this node stale and the notes owed.
    inputs: [
      'js/data',
      'js/instructorNotes.js',
      'js/instructorLocale.js',
      'js/instructorFacts.js',
      'js/i18n',
      'tools/build-instructor-materials.js',
    ],
    outputs: [
      'instructors/materials.enc.json',
      'instructors/materials.manifest.json',
    ],
    after: [],
    notes:
      '**Conflicts when both sides encrypted it.** Fresh salt and IV per encryption, so two bundles differ in every byte even when the content is identical. Take either side whole and rebuild: the build leaves the ciphertext alone when it already holds the documents it rendered (`--reencrypt` forces a new one).',
  },
  {
    // Prompt 237 (DYNAMICS_REFERENCE_GATE.md): the engine's precomputed cluster runs, two gravitas.grid
    // documents (Prompt 157's kind) measured by the written specification, in a fixture the gate reads. The
    // check is the staleness of the inputs, not a re-run: a re-run is about ten minutes of the engine.
    id: 'dynamics-runs',
    generate: 'node tools/dynamics-runs.mjs --write',
    check: 'node tools/dynamics-runs.mjs --check',
    inputs: [
      'js/engine',
      'js/physics.js',
      'js/constants.js',
      'js/units.js',
      'js/utils.js',
      'js/rng.js',
      'js/referenceFrame.js',
      'js/darkMatter.js',
      'js/mond.js',
      'js/orbital.js',
      'js/stellar',
      'js/habitability.js',
      'js/quality.js',
      'js/validation/harness.js',
      'tests/fixtures/dynamics/initial-conditions.json',
      'tools/dynamics-runs.mjs',
      'tools/dynamics-measure.mjs',
    ],
    outputs: ['tests/fixtures/dynamics/engine-runs.json'],
    after: [],
    notes:
      'About ten minutes of the engine (16 runs of 128 bodies for 30 crossing times and 16 of 129 for 15). A stale table means the engine or its inputs changed: regenerate it and judge the gate again with `node tools/dynamics-validate.mjs`; never regenerate to make a leg pass.',
  },
  {
    id: 'world-golden',
    generate: null,
    needs:
      'a deliberate decision (GRAVITAS_UPDATE_WORLD_GOLDEN=1, e2e/README.md)',
    check: null,
    testedBy: 'e2e/worldConstruction.spec.js',
    inputs: ['js/world', 'js/scenarios.js', 'js/data/scenarioInfo.js'],
    outputs: ['e2e/golden/world-construction.json'],
    after: [],
    notes:
      'Regenerate only deliberately — a change here means behaviour moved, not that a file went stale.',
  },
]);

/**
 * The nodes in an order that respects every `after`.
 *
 * @param {ReadonlyArray<object>} graph - Nodes
 * @returns {Array<object>} The same nodes, dependencies first
 * @throws {Error} On a cycle or an `after` naming no node
 */
export function order(graph = GRAPH) {
  const byId = new Map(graph.map(n => [n.id, n]));
  const out = [];
  const state = new Map();
  const visit = (n, path) => {
    if (state.get(n.id) === 'done') return;
    if (state.get(n.id) === 'visiting')
      throw new Error(
        `generate graph has a cycle: ${[...path, n.id].join(' -> ')}`
      );
    state.set(n.id, 'visiting');
    for (const a of n.after) {
      const dep = byId.get(a);
      if (!dep)
        throw new Error(`${n.id} runs after "${a}", which is not a node`);
      visit(dep, [...path, n.id]);
    }
    state.set(n.id, 'done');
    out.push(n);
  };
  for (const n of graph) visit(n, []);
  return out;
}
