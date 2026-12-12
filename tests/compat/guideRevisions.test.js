/**
 * The Observatory guides under the task-change contract: a 3.0 record made
 * before exo-star and exo-find were revised, read by the guides as they are
 * now (js/observatory/guidePanel.js, js/observatory/guides/exoplanet.js).
 *
 * What a record is, and what is held to what:
 *   steps      every step the 3.0 guides had is still a step, with the task it
 *              had, or is retired with a successor that keeps its options
 *              (tests/fixtures/observatory-guides/exo-star-find-steps-v3.json)
 *   progress   the localStorage record of a guide, {v: '1.0.0', path, at,
 *              record}: the answers to the steps still there open as they
 *              were; an answer to a retired step is kept apart, shown as one
 *              from an earlier version with what it asked, and is never read
 *              as an answer to its successor
 *   notebook   the one gravitas.observed entry a guide wrote, with the id of
 *              each step and where it stood: it still validates, still reads
 *              in the evidence ledger, and the notebook takes a new entry
 *              beside it
 */

import { webcrypto } from 'node:crypto';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, test, expect } from '@jest/globals';

const REPO = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../..'
);
const fixture = name =>
  JSON.parse(
    readFileSync(
      path.join(REPO, 'tests/fixtures/observatory-guides', name),
      'utf8'
    )
  );

Object.defineProperty(globalThis, 'crypto', {
  configurable: true,
  value: webcrypto,
});

// One at a time: several import()s linking the same module at once can lose it.
const G = await import('../../js/observatory/guides/exoplanet.js');
const P = await import('../../js/observatory/guidePanel.js');
const { EN_GUIDES } = await import('../../js/i18n/en.guides.js');
const { ES_GUIDES } = await import('../../js/i18n/es.guides.js');
const { EN_EXOPLANET } = await import('../../js/i18n/en.exoplanet.js');
const { ES_EXOPLANET } = await import('../../js/i18n/es.exoplanet.js');
const { KEY_GUIDES } = await import('../../js/names.js');
const N = await import('../../js/notebook/store.js');
const { validateEntry } = await import('../../js/notebook/entry.js');
const { observedEntry } = await import('../../js/notebook/observed.js');
const { ledgerRecord } = await import('../../js/notebook/ledger.js');
const R = await import('../../tools/exoplanet-reference.mjs');

const WORDS = {
  en: { ...EN_GUIDES, ...EN_EXOPLANET },
  es: { ...ES_GUIDES, ...ES_EXOPLANET },
};

/** What the 3.0 build kept in localStorage for a guide (the writer is unchanged). */
const RECORDS = {
  'exo-star': {
    v: '1.0.0',
    path: 'intro',
    at: 5,
    record: {
      open: { passed: true, value: null },
      quality: { value: 1288, ok: true, shown: false },
      aperture: { passed: true, value: 23, values: { count: 23 } },
      'predict-share': { choice: 'half', ok: null },
      share: { value: 0.5584, ok: true, shown: false },
    },
  },
  'exo-find': {
    v: '1.0.0',
    path: 'advanced',
    at: 2,
    record: {
      'predict-count': { choice: 'three', ok: null },
      search: {
        passed: true,
        value: 3.524,
        values: { period: 3.524, epoch: 2826.8, duration: 0.12, depth: 0.0134 },
      },
      period: { value: 3.524, ok: true, shown: false },
      'minutes-off': { value: 0.4, ok: true, shown: false },
    },
  },
};

describe('the steps of 3.0', () => {
  const gold = fixture('exo-star-find-steps-v3.json').guides;

  test.each(Object.keys(gold))(
    '%s: each step is kept as it was or retired with a successor that reads its saved choice',
    id => {
      const g = G.GUIDES.find(x => x.id === id);
      const live = new Map(g.steps.map(s => [s.id, s]));
      const retired = g.retired ?? {};
      const gone = [];
      for (const o of gold[id].steps) {
        const s = live.get(o.id);
        if (!s) {
          gone.push(o.id);
          continue;
        }
        // The task, its kind and its options are what a saved answer means.
        expect({ id: o.id, kind: s.kind }).toEqual({ id: o.id, kind: o.kind });
        expect({ id: o.id, path: s.path }).toEqual({ id: o.id, path: o.path });
        if (o.options)
          expect({ id: o.id, options: s.options }).toEqual({
            id: o.id,
            options: o.options,
          });
        if (o.correct !== undefined)
          expect({ id: o.id, correct: s.correct }).toEqual({
            id: o.id,
            correct: o.correct,
          });
      }
      expect(gone.sort()).toEqual(Object.keys(retired).sort());
      for (const [old, r] of Object.entries(retired)) {
        const was = gold[id].steps.find(s => s.id === old);
        const to = live.get(r.to);
        expect(to).toBeDefined();
        expect(r.release).toMatch(/^\d+\.\d+$/);
        for (const lang of ['en', 'es'])
          expect(r.was[lang].length).toBeGreaterThan(20);
        // The successor keeps the old options, so a saved choice still reads.
        expect(to.kind).toBe(was.kind);
        expect(to.options).toEqual(was.options);
      }
    }
  );

  test('what exo-star and exo-find gained, they gained by insertion; their time bands say so', () => {
    const ids = id => G.GUIDES.find(g => g.id === id).steps.map(s => s.id);
    const old = id => gold[id].steps.map(s => s.id);
    expect(ids('exo-star').filter(s => old('exo-star').includes(s))).toEqual(
      old('exo-star')
    );
    expect(ids('exo-star').filter(s => !old('exo-star').includes(s))).toEqual([
      'quality-share',
      'quality-fake',
    ]);
    expect(ids('exo-find').filter(s => !old('exo-find').includes(s))).toEqual([
      'predict-by-eye',
      'fold-half',
      'why-half',
      'fold-twice',
    ]);
    // Longer, and said: the band moves with the steps.
    for (const id of Object.keys(gold)) {
      const now = G.GUIDES.find(g => g.id === id).minutes;
      expect(now.intro).toBeGreaterThan(gold[id].minutes.intro);
      expect(now.advanced).toBeGreaterThan(gold[id].minutes.advanced);
    }
  });
});

/** Mount the runner on a clean page, with what the page lends it. */
async function mount({ lang = 'en', notebook = null } = {}) {
  const doc = globalThis.document;
  const root = doc.createElement('details');
  root.open = true;
  const main = doc.createElement('main');
  main.append(root);
  doc.body.append(main);
  const messages = {};
  const said = [];
  const observations = await R.openTargets(G.TARGETS);
  const panel = P.mountGuidePanel(root, {
    t: (id, vars) =>
      (messages[id] ?? id).replace(/\{(\w+)\}/g, (w, k) =>
        vars && k in vars ? vars[k] : w
      ),
    number: v => String(v),
    registerMessages: parts => Object.assign(messages, parts[lang]),
    language: () => lang,
    open: () => {},
    status: text => said.push(text),
    state: {
      source: observations.hd209458,
      history: { changes: () => [] },
      fits: [],
    },
    openFixture: async () => observations.hd209458,
    lightCurveObservation: async () => null,
    nodes: async () => [],
    showPanel: async () => true,
  });
  await panel.ready;
  void notebook;
  return { root, main, panel, said, messages };
}

const open = (root, guide, path) => {
  root.querySelector('#gdGuide').value = guide;
  root.querySelector('#gdPath').value = path;
  root.querySelector('#gdStart').click();
};
const settle = () => new Promise(r => globalThis.setTimeout(r, 50));
const stepIds = (guide, p) =>
  G.stepsOn(
    G.GUIDES.find(g => g.id === guide),
    p
  ).map(s => s.id);

describe('a 3.0 progress record, opened now', () => {
  test.each(['en', 'es'])(
    'exo-find in %s: the answers to the steps still there stay, the retired prediction is kept apart and shown as an earlier version',
    async lang => {
      const old = RECORDS['exo-find'];
      globalThis.localStorage.setItem(
        KEY_GUIDES,
        JSON.stringify({ 'exo-find': old })
      );
      const { root, main, panel } = await mount({ lang });
      open(root, 'exo-find', 'advanced');
      const snap = panel.snapshot();
      // What the guide still has opens as it was.
      for (const id of ['search', 'period', 'minutes-off'])
        expect(snap.record[id]).toEqual(old.record[id]);
      // The retired prediction is never read as its successor's answer.
      expect(snap.record['predict-count']).toBeUndefined();
      expect(snap.record['predict-by-eye']).toBeUndefined();
      expect(snap.earlier['predict-count']).toEqual(
        old.record['predict-count']
      );
      // And it is still in what the browser keeps, kept as it was.
      const kept = JSON.parse(globalThis.localStorage.getItem(KEY_GUIDES));
      expect(kept['exo-find'].earlier['predict-count']).toEqual(
        old.record['predict-count']
      );
      // On the successor's own step it is shown as an answer from an earlier
      // version, with what it asked and what the reader chose.
      // It opens on the step it was left on, the search; the successor of the
      // retired prediction is the one before it.
      expect(snap.step).toBe('search');
      root.querySelector('#gdPrev').click();
      expect(panel.snapshot().step).toBe('predict-by-eye');
      const note = root.querySelector('.ui-note');
      expect(note).not.toBeNull();
      const was = G.GUIDES.find(g => g.id === 'exo-find').retired[
        'predict-count'
      ].was[lang];
      expect(note.textContent).toContain(was);
      expect(note.textContent).toContain(
        WORDS[lang]['gd.exo-find.predict-by-eye.opt.three']
      );
      // Nothing of it is ticked on the successor.
      expect(root.querySelector('input[value="three"]').checked).toBe(false);
      main.remove();
      globalThis.localStorage.removeItem(KEY_GUIDES);
    },
    30_000
  );

  test('exo-star: a record from 3.0 opens whole, and the revised steps start empty', async () => {
    const old = RECORDS['exo-star'];
    globalThis.localStorage.setItem(
      KEY_GUIDES,
      JSON.stringify({ 'exo-star': old })
    );
    const { root, main, panel } = await mount();
    open(root, 'exo-star', 'intro');
    const snap = panel.snapshot();
    expect(snap.record).toEqual(old.record);
    expect(snap.earlier).toEqual({});
    expect(snap.at).toBe(old.at);
    // The new steps are not answered, so nothing is said of them.
    for (const id of ['quality-share', 'quality-fake'])
      expect(snap.record[id]).toBeUndefined();
    main.remove();
    globalThis.localStorage.removeItem(KEY_GUIDES);
  }, 30_000);
});

describe('exo-dilution and exo-planet, reworded in place', () => {
  const gold = fixture('exo-dilution-planet-steps-v3.json').guides;

  test.each(Object.keys(gold))(
    '%s: every step of 3.0 is kept with its kind, path, options and right option, and nothing is retired, so no saved answer changes its meaning',
    id => {
      const g = G.GUIDES.find(x => x.id === id);
      expect(g.retired ?? {}).toEqual({});
      expect(g.steps.map(s => s.id)).toEqual(gold[id].steps.map(s => s.id));
      for (const o of gold[id].steps) {
        const s = g.steps.find(x => x.id === o.id);
        expect({ id: o.id, kind: s.kind, path: s.path }).toEqual({
          id: o.id,
          kind: o.kind,
          path: o.path,
        });
        if (o.options)
          expect({ id: o.id, options: s.options }).toEqual({
            id: o.id,
            options: o.options,
          });
        if (o.correct !== undefined)
          expect({ id: o.id, correct: s.correct }).toEqual({
            id: o.id,
            correct: o.correct,
          });
      }
      // Reworded, not re-timed.
      expect(g.minutes).toEqual(gold[id].minutes);
    }
  );

  const OLD = {
    'exo-dilution': {
      v: '1.0.0',
      path: 'intro',
      at: 4,
      record: {
        'open-sap': { passed: true, value: null },
        'open-pdcsap': { passed: true, value: null },
        'predict-ratio': { choice: 'crowdsap', ok: null },
        ratio: { value: 0.55, ok: true, shown: false },
      },
    },
    'exo-planet': {
      v: '1.0.0',
      path: 'intro',
      at: 3,
      record: {
        'predict-binary': { choice: 'all', ok: null },
        open: { passed: true, value: null },
        'odd-even': { choice: 'equal', ok: true },
      },
    },
  };

  test.each(['en', 'es'])(
    'a 3.0 record of each opens whole in %s, with a saved prediction read in its new words',
    async lang => {
      for (const [id, old] of Object.entries(OLD)) {
        globalThis.localStorage.setItem(
          KEY_GUIDES,
          JSON.stringify({ [id]: old })
        );
        const { root, main, panel } = await mount({ lang });
        open(root, id, 'intro');
        const snap = panel.snapshot();
        expect(snap.record).toEqual(old.record);
        expect(snap.earlier).toEqual({});
        expect(snap.at).toBe(old.at);
        // The saved choice is still an option of its step, and says what it
        // said (shallower, or any of them) without a rule in it.
        const [step, saved] = Object.entries(old.record).find(
          ([, r]) => r.choice
        );
        const guide = G.GUIDES.find(g => g.id === id);
        expect(guide.steps.find(s => s.id === step).options).toContain(
          saved.choice
        );
        expect(
          WORDS[lang][`gd.${id}.${step}.opt.${saved.choice}`]
        ).toBeTruthy();
        main.remove();
        globalThis.localStorage.removeItem(KEY_GUIDES);
      }
    },
    30_000
  );
});

describe('a 3.0 notebook entry, read now', () => {
  /** The entry the 3.0 runner wrote for exo-find: its steps by their old ids. */
  const oldEntry = async () => {
    const o = (await R.openTargets(G.TARGETS)).hd209458;
    return observedEntry({
      node: {
        tool: 'guide:exo-find',
        version: '1.0.0',
        params: { path: 'intro' },
        at: 0,
        quantities: [
          { id: 'period', value: 3.524, unit: '', kind: 'measured' },
        ],
      },
      source: o,
      digest: 'sha256:0',
      changes: [],
      title: 'Investigation: 2. Find the transit',
      labels: {
        quantity: q => q.id,
        note: () => 'typed, and checked against the data',
      },
      steps: [
        ['predict-count', 'done'],
        ['search', 'done'],
        ['period', 'done'],
        ['fold', 'done'],
      ],
      capturedAt: 1_760_000_000_000,
      context: { page: 'observatory', guide: 'exo-find', path: 'intro' },
    });
  };

  test('it validates, reads in the evidence ledger with its old step ids, and the notebook takes a new entry beside it', async () => {
    const entry = await oldEntry();
    expect(validateEntry(entry).ok).toBe(true);
    const record = ledgerRecord([entry]);
    expect(JSON.stringify(record)).toContain('period');
    // The new runner adds its entry after the old one and leaves it alone.
    globalThis.localStorage.setItem(
      N.KEY,
      JSON.stringify({ v: N.SCHEMA_VERSION, entries: [entry] })
    );
    globalThis.localStorage.setItem(
      KEY_GUIDES,
      JSON.stringify({ 'exo-star': RECORDS['exo-star'] })
    );
    const { root, main, panel } = await mount();
    open(root, 'exo-star', 'intro');
    const at = stepIds('exo-star', 'intro').indexOf('wrap');
    for (let i = 0; i < at; i++) root.querySelector('#gdNext').click();
    root.querySelector('#gdNotebook').click();
    await settle();
    const after = N.load();
    expect(after.ok).toBe(true);
    expect(after.entries).toHaveLength(2);
    expect(after.entries[0]).toEqual(entry);
    // The new entry says what the reader chose beside what the reader found.
    const mine = after.entries[1].snapshot.quantities.find(
      q => q.qid === 'share'
    );
    expect(mine.note).toContain(
      'You chose “' + EN_EXOPLANET['gd.exo-star.predict-share.opt.half'] + '”'
    );
    expect(mine.note).toContain('your result is 0.5584');
    expect(panel.snapshot().record['predict-share'].choice).toBe('half');
    main.remove();
    globalThis.localStorage.removeItem(N.KEY);
    globalThis.localStorage.removeItem(KEY_GUIDES);
  }, 30_000);
});
