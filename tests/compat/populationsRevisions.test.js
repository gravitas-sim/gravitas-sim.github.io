/**
 * The populations guides under the task-change contract: a 3.0 record made
 * before pop-spectra was revised, read by the guides as they are now
 * (js/observatory/guidePanel.js, js/observatory/guides/populations.js).
 *
 *   steps      every step the 3.0 guides had is still a step, with the task it
 *              had, or is retired with a successor that keeps its options
 *              (tests/fixtures/observatory-guides/
 *              pop-spectra-cmd-members-steps-v3.json)
 *   progress   the answers to the steps still there open as they were; an
 *              answer to a retired step is kept apart, shown as one from an
 *              earlier version with what it asked, and never read as an
 *              answer to its successor; pop-cmd and pop-members, reworded and
 *              added to, open whole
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
const gold = JSON.parse(
  readFileSync(
    path.join(
      REPO,
      'tests/fixtures/observatory-guides/pop-spectra-cmd-members-steps-v3.json'
    ),
    'utf8'
  )
).guides;

Object.defineProperty(globalThis, 'crypto', {
  configurable: true,
  value: webcrypto,
});

// One at a time: several import()s linking the same module at once can lose it.
const G = await import('../../js/observatory/guides/populations.js');
const P = await import('../../js/observatory/guidePanel.js');
const { EN_POPULATIONS } = await import('../../js/i18n/en.populations.js');
const { ES_POPULATIONS } = await import('../../js/i18n/es.populations.js');
const { KEY_GUIDES } = await import('../../js/names.js');
const R = await import('../../tools/populations-reference.mjs');

const WORDS = { en: EN_POPULATIONS, es: ES_POPULATIONS };

/** What the 3.0 build kept in localStorage for pop-spectra on the advanced path. */
const RECORD = {
  v: '1.0.0',
  path: 'advanced',
  at: 10,
  record: {
    'predict-lines': { choice: 'g', ok: null },
    halpha: { passed: true, value: 7.01, values: { ew: 7.01 } },
    ew: { value: 7.0, ok: true, shown: false },
    rank: { choice: 'temperature', ok: true },
    tio5: { passed: true, value: 0.66, values: { index: 0.66 } },
    'tio5-value': { value: 0.66, ok: true, shown: false },
    velocity: { value: -240, ok: true, shown: false },
    gravity: { choice: 'larger', ok: true },
  },
};

describe('the steps of 3.0', () => {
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
        expect(to.kind).toBe(was.kind);
        expect(to.options).toEqual(was.options);
      }
    }
  );

  test('pop-spectra retires the three steps whose task changed; pop-cmd and pop-members retire none', () => {
    const retired = id =>
      Object.keys(G.GUIDES.find(g => g.id === id).retired ?? {});
    expect(retired('pop-spectra').sort()).toEqual(['gravity', 'halo', 'rank']);
    expect(retired('pop-cmd')).toEqual([]);
    expect(retired('pop-members')).toEqual([]);
  });

  test('what the guides gained, they gained by insertion; their time bands say so', () => {
    const ids = id => G.GUIDES.find(g => g.id === id).steps.map(s => s.id);
    const old = id => gold[id].steps.map(s => s.id);
    const kept = id =>
      ids(id).filter(s => old(id).includes(s) && !(s in retiredOf(id)));
    const retiredOf = id => G.GUIDES.find(g => g.id === id).retired ?? {};
    for (const id of Object.keys(gold))
      expect(kept(id)).toEqual(old(id).filter(s => !(s in retiredOf(id))));
    expect(
      ids('pop-members').filter(s => !old('pop-members').includes(s))
    ).toEqual(['window-why']);
    expect(ids('pop-cmd')).toEqual(old('pop-cmd'));
    for (const id of ['pop-spectra', 'pop-members']) {
      const now = G.GUIDES.find(g => g.id === id).minutes;
      expect(now.intro).toBeGreaterThan(gold[id].minutes.intro);
      expect(now.advanced).toBeGreaterThan(gold[id].minutes.advanced);
    }
    expect(G.GUIDES.find(g => g.id === 'pop-cmd').minutes).toEqual(
      gold['pop-cmd'].minutes
    );
  });
});

async function mount(lang) {
  const doc = globalThis.document;
  const root = doc.createElement('details');
  root.open = true;
  const main = doc.createElement('main');
  main.append(root);
  doc.body.append(main);
  const messages = {};
  const observations = await R.openTargets({ 'sdss-a': G.TARGETS['sdss-a'] });
  const panel = P.mountGuidePanel(root, {
    t: (id, vars) =>
      (messages[id] ?? id).replace(/\{(\w+)\}/g, (w, k) =>
        vars && k in vars ? vars[k] : w
      ),
    number: v => String(v),
    registerMessages: parts => Object.assign(messages, parts[lang]),
    language: () => lang,
    open: () => {},
    status: () => {},
    state: {
      source: observations['sdss-a'],
      history: { changes: () => [] },
      fits: [],
    },
    openFixture: async () => observations['sdss-a'],
    lightCurveObservation: async () => null,
    nodes: async () => [],
    showPanel: async () => true,
  });
  await panel.ready;
  const suite = root.querySelector('#gdSuite');
  suite.value = 'populations';
  suite.dispatchEvent(new globalThis.Event('change'));
  await new Promise(r => globalThis.setTimeout(r, 50));
  return { root, main, panel };
}

describe('a 3.0 progress record, opened now', () => {
  test.each(['en', 'es'])(
    'pop-spectra in %s: what is still a step stays, the three revised steps keep their answers apart as earlier ones',
    async lang => {
      globalThis.localStorage.setItem(
        KEY_GUIDES,
        JSON.stringify({ 'pop-spectra': RECORD })
      );
      const { root, main, panel } = await mount(lang);
      root.querySelector('#gdGuide').value = 'pop-spectra';
      root.querySelector('#gdPath').value = 'advanced';
      root.querySelector('#gdStart').click();
      const snap = panel.snapshot();
      for (const id of ['predict-lines', 'halpha', 'ew', 'tio5', 'velocity'])
        expect(snap.record[id]).toEqual(RECORD.record[id]);
      // A revised step starts empty: the old answer is not read as its successor's.
      for (const id of ['rank-driver', 'gravity-size', 'halo-where'])
        expect(snap.record[id]).toBeUndefined();
      for (const id of ['rank', 'gravity'])
        expect(snap.earlier[id]).toEqual(RECORD.record[id]);
      const kept = JSON.parse(globalThis.localStorage.getItem(KEY_GUIDES));
      expect(kept['pop-spectra'].earlier.rank).toEqual(RECORD.record.rank);
      // The new steps are not answered, so nothing is said of them.
      for (const id of ['halpha-g', 'halpha-k', 'rank-order', 'halo-clues'])
        expect(snap.record[id]).toBeUndefined();
      // Shown on the successor as an answer from an earlier version.
      const ids = G.stepsOn(
        G.GUIDES.find(g => g.id === 'pop-spectra'),
        'advanced'
      ).map(s => s.id);
      while (panel.snapshot().step !== 'rank-driver') {
        const at = ids.indexOf(panel.snapshot().step);
        root
          .querySelector(
            at < ids.indexOf('rank-driver') ? '#gdNext' : '#gdPrev'
          )
          .click();
      }
      const note = root.querySelector('.ui-note');
      expect(note).not.toBeNull();
      expect(note.textContent).toContain(
        G.GUIDES.find(g => g.id === 'pop-spectra').retired.rank.was[lang]
      );
      expect(note.textContent).toContain(
        WORDS[lang]['gd.pop-spectra.rank-driver.opt.temperature']
      );
      expect(root.querySelector('input[value="temperature"]').checked).toBe(
        false
      );
      main.remove();
      globalThis.localStorage.removeItem(KEY_GUIDES);
    },
    30_000
  );

  test('pop-members: a record from 3.0 opens whole, and the new step starts empty', async () => {
    const old = {
      v: '1.0.0',
      path: 'intro',
      at: 3,
      record: {
        open: { passed: true, value: null },
        'predict-rv': { choice: 'two', ok: null },
        crop: { passed: true, value: null, values: { min: 65, max: 85 } },
      },
    };
    globalThis.localStorage.setItem(
      KEY_GUIDES,
      JSON.stringify({ 'pop-members': old })
    );
    const { root, main, panel } = await mount('en');
    root.querySelector('#gdGuide').value = 'pop-members';
    root.querySelector('#gdPath').value = 'intro';
    root.querySelector('#gdStart').click();
    const snap = panel.snapshot();
    expect(snap.record).toEqual(old.record);
    expect(snap.earlier).toEqual({});
    expect(snap.record['window-why']).toBeUndefined();
    main.remove();
    globalThis.localStorage.removeItem(KEY_GUIDES);
  }, 30_000);
});
