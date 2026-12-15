/**
 * The age and variable-star guides under the task-change contract: a 3.0
 * record made before they were revised, read by the guides as they are now
 * (js/observatory/guidePanel.js, js/observatory/guides/populations.js).
 *
 *   steps      every step the 3.0 guides had is still a step, with the task it
 *              had, or is retired with a successor of its kind that still
 *              reads its saved choice (tests/fixtures/observatory-guides/
 *              pop-age-variable-steps-v3.json)
 *   progress   the answers to the steps still there open as they were; an
 *              answer to a retired step is kept apart, shown on its successor
 *              as one from an earlier version with what it asked, and never
 *              read as an answer to the successor; pop-variable, which only
 *              gained steps, opens whole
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
      'tests/fixtures/observatory-guides/pop-age-variable-steps-v3.json'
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

describe('the steps of 3.0', () => {
  test.each(Object.keys(gold))(
    '%s: each step is kept as it was or retired with a successor of its kind that reads its saved choice',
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
        // A saved choice still has its words on the successor.
        for (const o of was.options ?? []) {
          expect(to.options).toContain(o);
          for (const lang of ['en', 'es'])
            expect(WORDS[lang]).toHaveProperty([`gd.${id}.${to.id}.opt.${o}`]);
        }
      }
    }
  );

  test('pop-age retires the nine steps that prescribed or read a comparison; pop-variable retires none', () => {
    const retired = id =>
      Object.keys(G.GUIDES.find(g => g.id === id).retired ?? {});
    expect(retired('pop-age').sort()).toEqual(
      [
        'age-map',
        'age-mid',
        'better',
        'distance',
        'dm-mid',
        'dm-solar',
        'fit-map',
        'fit-mid',
        'fit-solar',
      ].sort()
    );
    expect(retired('pop-variable')).toEqual([]);
  });

  test('pop-variable gained two steps by insertion, and both guides’ time bands say they are longer', () => {
    const ids = id => G.GUIDES.find(g => g.id === id).steps.map(s => s.id);
    const old = id => gold[id].steps.map(s => s.id);
    expect(
      ids('pop-variable').filter(s => !old('pop-variable').includes(s))
    ).toEqual(['describe-flux', 'rise-fall']);
    expect(
      ids('pop-variable').filter(s => old('pop-variable').includes(s))
    ).toEqual(old('pop-variable'));
    for (const id of Object.keys(gold)) {
      const now = G.GUIDES.find(g => g.id === id).minutes;
      expect(now.intro).toBeGreaterThan(gold[id].minutes.intro);
      expect(now.advanced).toBeGreaterThan(gold[id].minutes.advanced);
    }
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

/** What the 3.0 build kept in localStorage for pop-age on the advanced path. */
const AGE = {
  v: '1.0.0',
  path: 'advanced',
  at: 12,
  record: {
    'open-model': { passed: true, value: null },
    model: { choice: 'model', ok: true },
    crop: { passed: true, value: null, values: { min: 65, max: 85 } },
    'fit-mid': {
      passed: true,
      value: 9.5,
      values: { logAge: 9.5, age: 3.16, dm: 11.78 },
    },
    'age-mid': { value: 3.16, ok: true, shown: false },
    'dm-solar': { value: 12.06, ok: true, shown: false },
    better: { choice: 'metal-poor', ok: true },
    decided: { choice: 'model', ok: true },
  },
};

describe('a 3.0 progress record, opened now', () => {
  test.each(['en', 'es'])(
    'pop-age in %s: what is still a step stays, the revised steps keep their answers apart as earlier ones and show them on their successors',
    async lang => {
      globalThis.localStorage.setItem(
        KEY_GUIDES,
        JSON.stringify({ 'pop-age': AGE })
      );
      const { root, main, panel } = await mount(lang);
      root.querySelector('#gdGuide').value = 'pop-age';
      root.querySelector('#gdPath').value = 'advanced';
      root.querySelector('#gdStart').click();
      const snap = panel.snapshot();
      for (const id of ['open-model', 'model', 'crop', 'decided'])
        expect(snap.record[id]).toEqual(AGE.record[id]);
      // A revised step starts empty: the old answer is not read as its successor's.
      for (const id of ['run-first', 'age-first', 'dm-first', 'closest'])
        expect(snap.record[id]).toBeUndefined();
      for (const id of ['fit-mid', 'age-mid', 'dm-solar', 'better'])
        expect(snap.earlier[id]).toEqual(AGE.record[id]);
      const kept = JSON.parse(globalThis.localStorage.getItem(KEY_GUIDES));
      expect(kept['pop-age'].earlier.better).toEqual(AGE.record.better);
      // The saved choice of `better` reads on `closest`, with what it asked.
      const g = G.GUIDES.find(x => x.id === 'pop-age');
      const ids = G.stepsOn(g, 'advanced').map(s => s.id);
      while (panel.snapshot().step !== 'closest') {
        const at = ids.indexOf(panel.snapshot().step);
        root
          .querySelector(at < ids.indexOf('closest') ? '#gdNext' : '#gdPrev')
          .click();
      }
      const note = root.querySelector('.ui-note');
      expect(note).not.toBeNull();
      expect(note.textContent).toContain(g.retired.better.was[lang]);
      expect(note.textContent).toContain(
        WORDS[lang]['gd.pop-age.closest.opt.metal-poor']
      );
      expect(root.querySelector('input[value="metal-poor"]').checked).toBe(
        false
      );
      main.remove();
      globalThis.localStorage.removeItem(KEY_GUIDES);
    },
    30_000
  );

  test('pop-variable: a record from 3.0 opens whole, and the new steps start empty', async () => {
    const old = {
      v: '1.0.0',
      path: 'intro',
      at: 6,
      record: {
        predict: { choice: 'days', ok: null },
        open: { passed: true, value: null },
        'period-value': { value: 0.66, ok: true, shown: false },
        amplitude: { value: 0.217, ok: true, shown: false },
      },
    };
    globalThis.localStorage.setItem(
      KEY_GUIDES,
      JSON.stringify({ 'pop-variable': old })
    );
    const { root, main, panel } = await mount('en');
    root.querySelector('#gdGuide').value = 'pop-variable';
    root.querySelector('#gdPath').value = 'intro';
    root.querySelector('#gdStart').click();
    const snap = panel.snapshot();
    expect(snap.record).toEqual(old.record);
    expect(snap.earlier).toEqual({});
    expect(snap.record['describe-flux']).toBeUndefined();
    expect(snap.record['rise-fall']).toBeUndefined();
    main.remove();
    globalThis.localStorage.removeItem(KEY_GUIDES);
  }, 30_000);
});
