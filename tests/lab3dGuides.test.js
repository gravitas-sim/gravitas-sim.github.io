/* global document, localStorage */
// =============================================================================
// The 3-D curriculum: its rules, its words, its key and its physics
// -----------------------------------------------------------------------------
// js/lab3d/guides/curriculum.js is data, run by js/lab3d/view/guidePanel.js.
// These check that every step is well formed and has its words in both
// languages; that the committed answer key is what a reference run gives
// (run in Node, since Jest's VM makes a long integration slow); that the
// key's numbers are the physics they claim, worked by hand; how the checks
// and the report behave; and that the instructor documents render.
// =============================================================================

import { describe, test, expect } from '@jest/globals';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import process from 'node:process';
import { TextDecoder } from 'node:util';
import {
  ANSWERS,
  CORRECT,
  GUIDES,
  KOZAI_CRITICAL,
  PLANET_RADIUS,
  STAR_RADIUS,
  TARGETS,
  CURRICULUM_VERSION,
  evaluateCheck,
} from '../js/lab3d/guides/curriculum.js';
import {
  createGuidePanel,
  readProgress,
  reportOf,
  REPORT_FORMAT,
  REPORT_VERSION,
} from '../js/lab3d/view/guidePanel.js';
import { stepsOn } from '../js/observatory/guides/core.js';
import { REFERENCES } from '../js/lab3d/references.js';
import { EN_LAB3DGUIDES } from '../js/i18n/en.lab3dGuides.js';
import { ES_LAB3DGUIDES } from '../js/i18n/es.lab3dGuides.js';
import { LAB3D_KEY } from '../js/data/lab3dAnswerKey.js';
import { lab3dAnswerKey, lab3dInstructorGuide } from '../js/lab3dGuideDocs.js';

const DEG = Math.PI / 180;
const KINDS = ['read', 'do', 'answer', 'choose', 'explain'];
const CHECKS = [
  'opened',
  'look',
  'frame',
  'size',
  'tool',
  'played',
  'recorded',
  'mode',
  'plane',
  'observer',
  'panel',
  'elements',
];
const key = (guide, step) =>
  LAB3D_KEY.find(
    r => r.guide === guide && r.path === 'advanced' && r.step === step
  );

describe('the guides are well formed', () => {
  test.each(GUIDES.map(g => [g.id, g]))('%s', (_, g) => {
    const ids = g.steps.map(s => s.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(g.minutes.intro).toBeLessThan(g.minutes.advanced);
    // The advanced path only adds: every introductory step is on it.
    const adv = stepsOn(g, 'advanced').map(s => s.id);
    for (const s of stepsOn(g, 'intro')) expect(adv).toContain(s.id);
    // Each ends by saying what a flat model keeps and where the model stops,
    // and may close with one written reflection after that.
    const reflections = g.steps.filter(s => s.kind === 'explain');
    expect(reflections.length).toBeLessThanOrEqual(1);
    // A guide may end by pointing at another one: a read step with `to`,
    // after the reflection.
    const pointer = g.steps.filter(s => s.to);
    expect(pointer.length).toBeLessThanOrEqual(1);
    if (pointer.length) {
      expect(ids.at(-1)).toBe(pointer[0].id);
      expect(pointer[0].kind).toBe('read');
      expect(GUIDES.some(q => q.id === pointer[0].to)).toBe(true);
    }
    const closing = [...reflections, ...pointer];
    expect(ids.filter(id => !closing.some(r => r.id === id)).slice(-2)).toEqual(
      ['flat', 'limits']
    );
    if (reflections.length) {
      expect(ids.at(pointer.length ? -2 : -1)).toBe(reflections[0].id);
      expect(reflections[0]).toMatchObject({ path: 'both' });
      expect(reflections[0].minWords).toBeGreaterThan(0);
    }
    for (const [n, s] of g.steps.entries()) {
      expect(KINDS).toContain(s.kind);
      expect(['both', 'advanced']).toContain(s.path);
      if (s.go?.open) expect(TARGETS[s.go.open]).toBeDefined();
      if (s.kind === 'do') {
        expect(CHECKS).toContain(s.check.kind);
        if (s.check.target) expect(TARGETS[s.check.target]).toBeDefined();
        if (s.record) expect(s.check.kind).toBe('recorded');
      }
      if (s.kind === 'answer') {
        expect(typeof ANSWERS[s.expect.answer]).toBe('function');
        expect(s.expect.tolerance).toBeGreaterThan(0);
      }
      if (s.kind === 'choose') {
        expect(s.options.length).toBeGreaterThanOrEqual(2);
        if (typeof s.correct === 'string')
          expect(s.options).toContain(s.correct);
        else if (s.correct)
          expect(typeof CORRECT[s.correct.answer]).toBe('function');
        // A step that answers a prediction comes after it, with the same options.
        if (s.answers) {
          const p = g.steps.findIndex(q => q.id === s.answers);
          expect(p).toBeGreaterThanOrEqual(0);
          expect(p).toBeLessThan(n);
          expect(g.steps[p].correct).toBeNull();
          expect(g.steps[p].options).toEqual(s.options);
        }
      }
      // A reading can set an earlier prediction beside it, and a prediction
      // an answer step reads back is one the reader made before it.
      if (s.kind === 'answer' && s.answers) {
        const p = g.steps.findIndex(q => q.id === s.answers);
        expect(p).toBeGreaterThanOrEqual(0);
        expect(p).toBeLessThan(n);
        expect(g.steps[p]).toMatchObject({ kind: 'choose', correct: null });
      }
      // A value of the reader's own is held to a range and to a margin, and
      // what "Do it for me" applies passes the same check.
      if (s.kind === 'do' && s.check?.any) {
        const { from, margin, min, max } = s.check.any;
        const q = s.check.quantity;
        const v = s.go.edit.planet[q];
        const d = Math.abs(v - from);
        expect(min).toBeLessThan(max);
        expect(from >= min && from <= max).toBe(true);
        expect(v >= min && v <= max).toBe(true);
        expect(
          ['a', 'e'].includes(q) ? d : Math.min(d, 360 - d)
        ).toBeGreaterThanOrEqual(margin);
      }
      if (s.kind === 'explain') expect(s.minWords).toBeGreaterThan(0);
    }
    // Every guide asks for a prediction, has the reader change something,
    // and measures.
    expect(g.steps.some(s => s.kind === 'choose' && s.correct === null)).toBe(
      true
    );
    expect(g.steps.some(s => s.kind === 'do')).toBe(true);
    expect(g.steps.some(s => s.kind === 'answer')).toBe(true);
  });
});

describe('every step has its words in both languages', () => {
  const need = [];
  for (const g of GUIDES) {
    need.push(`gd.${g.id}.title`, `gd.${g.id}.summary`);
    for (const s of g.steps) {
      const b = `gd.${g.id}.${s.id}`;
      need.push(`${b}.title`, `${b}.text`);
      if (s.kind === 'do') need.push(`${b}.ok`);
      // A step that takes a value of the reader's own says why one is refused.
      if (s.kind === 'do' && s.check.any) need.push(`${b}.no`);
      if (s.kind === 'answer') need.push(`${b}.ok`, `${b}.no`);
      if (s.kind === 'choose') {
        for (const o of s.options) need.push(`${b}.opt.${o}`);
        if (s.correct !== null) need.push(`${b}.ok`, `${b}.no`);
      }
    }
  }
  for (const t of Object.keys(TARGETS)) need.push(`gd.target.${t}`);

  test('English', () => {
    expect(need.filter(k => !EN_LAB3DGUIDES[k])).toEqual([]);
  });
  test('Spanish, with no id of its own', () => {
    expect(need.filter(k => !ES_LAB3DGUIDES[k])).toEqual([]);
    expect(
      Object.keys(ES_LAB3DGUIDES).filter(k => !(k in EN_LAB3DGUIDES))
    ).toEqual([]);
    expect(
      Object.keys(EN_LAB3DGUIDES).filter(k => !(k in ES_LAB3DGUIDES))
    ).toEqual([]);
  });
  test('the runner says {value} only where it fills it', () => {
    for (const [k, v] of Object.entries(EN_LAB3DGUIDES))
      if (/\{value\}/.test(v)) expect(k).toBe('g3.revealed');
  });
});

describe('the answer key', () => {
  test('is what a reference run gives', () => {
    const out = execFileSync(
      process.execPath,
      ['tools/lab3d-guides-key.mjs', '--json'],
      {
        encoding: 'utf8',
        timeout: 240_000,
        maxBuffer: 16 * 1024 * 1024,
      }
    );
    expect(JSON.parse(out)).toEqual(LAB3D_KEY);
  }, 300_000);

  test('every checked step passes in it, on both paths', () => {
    for (const g of GUIDES)
      for (const path of ['intro', 'advanced']) {
        const rows = LAB3D_KEY.filter(r => r.guide === g.id && r.path === path);
        expect(rows.map(r => r.step)).toEqual(stepsOn(g, path).map(s => s.id));
        for (const r of rows)
          if (r.kind === 'do' || r.kind === 'answer')
            expect(r.passes).toBe(true);
      }
  });

  test('its orbit is R1’s, as built', () => {
    const ref = REFERENCES.find(r => r.id === 'R1').make().context.el;
    expect(key('l3-planes', 'tilt-reading').expected).toBeCloseTo(
      ref.i / DEG,
      4
    );
    expect(key('l3-planes', 'node').expected).toBeCloseTo(ref.Omega / DEG, 4);
    expect(key('l3-planes', 'periapsis').expected).toBeCloseTo(
      ref.omega / DEG,
      4
    );
  });

  test('its eclipses are geometry: a sin i against the radii', () => {
    const b = i => Math.sin(i * DEG) / STAR_RADIUS;
    expect(key('l3-eclipse', 'impact').expected).toBeCloseTo(b(0.5), 4);
    expect(key('l3-eclipse', 'impact-slight').expected).toBeCloseTo(b(0.2), 4);
    const limit = 1 + PLANET_RADIUS / STAR_RADIUS;
    expect(key('l3-eclipse', 'eclipses').expected).toBe(
      b(0.5) < limit ? 'yes' : 'no'
    );
    expect(key('l3-eclipse', 'eclipses-slight').expected).toBe('yes');
    expect(key('l3-eclipse', 'critical').expected).toBeCloseTo(
      Math.asin(STAR_RADIUS + PLANET_RADIUS) / DEG,
      4
    );
    // And the enlarged drawing overlaps where the true discs do not.
    expect(key('l3-eclipse', 'eclipses').expected).toBe('no');
    expect(key('l3-eclipse', 'appears').expected).toBe('yes');
  });

  test('its mutual inclinations are spherical trigonometry', () => {
    const I = (i1, i2, dO) =>
      Math.acos(
        Math.cos(i1 * DEG) * Math.cos(i2 * DEG) +
          Math.sin(i1 * DEG) * Math.sin(i2 * DEG) * Math.cos(dO * DEG)
      ) / DEG;
    expect(key('l3-mutual', 'mutual').expected).toBeCloseTo(I(10, 10, 90), 3);
    // R3 is built with i = 1.3 and 2.5 degrees and nodes 100 and 113; the
    // light planets barely move it in the moment the key reads.
    expect(key('l3-mutual', 'mutual-r3').expected).toBeCloseTo(
      I(1.3, 2.5, 13),
      2
    );
    expect(key('l3-mutual', 'flat-error').expected).toBeCloseTo(
      1 - Math.cos(key('l3-mutual', 'mutual-r3').expected * DEG),
      8
    );
  });

  test('its Kozai-Lidov cycle is the textbook one', () => {
    const e0 = key('l3-kozai', 'e0').expected;
    const i0 = key('l3-kozai', 'i0').expected;
    expect(e0).toBeCloseTo(0.01, 4);
    expect(i0).toBeCloseTo(65, 4);
    const peak = key('l3-kozai', 'e-peak').expected;
    const predicted = key('l3-kozai', 'predicted').expected;
    expect(predicted).toBeCloseTo(
      Math.sqrt(1 - (5 / 3) * Math.cos(65 * DEG) ** 2),
      5
    );
    // The full three-body problem peaks within a hundredth of the
    // quadrupole formula, at an inclination near the critical angle.
    expect(Math.abs(peak - predicted)).toBeLessThan(0.01);
    expect(
      Math.abs(key('l3-kozai', 'i-peak').expected - KOZAI_CRITICAL)
    ).toBeLessThan(1);
    // And sqrt(1 - e^2) cos i holds to a percent.
    const k0 = key('l3-kozai', 'k-start').expected;
    const k1 = key('l3-kozai', 'k-peak').expected;
    expect(Math.abs(k1 - k0) / k0).toBeLessThan(0.01);
    expect(key('l3-kozai', 'kept').expected).toBe('same');
  });
});

describe('the checks', () => {
  const ctx = (state, records = {}) => ({
    state: { ids: ['star', 'planet'], t0: 0, tau: 0, ...state },
    G: 1,
    now: () => null,
    recorded: s => records[s] ?? null,
  });
  test('a look, a size or a tool counts only on the system it names', () => {
    const look = { kind: 'look', target: 'R1', preset: 'top' };
    expect(evaluateCheck(look, ctx({ system: 'R1', preset: 'top' }))).toBe(
      true
    );
    expect(evaluateCheck(look, ctx({ system: 'R3', preset: 'top' }))).toBe(
      false
    );
    const tool = {
      kind: 'tool',
      target: 'tilt-0',
      tool: 'sky',
      a: 'star',
      b: 'planet',
    };
    expect(
      evaluateCheck(
        tool,
        ctx({ system: 'tilt-0', tool: 'sky', a: '0', b: '1' })
      )
    ).toBe(true);
    expect(
      evaluateCheck(
        tool,
        ctx({ system: 'tilt-0', tool: 'sky', a: '1', b: '0' })
      )
    ).toBe(false);
  });
  test('a record step needs its moment, of its system', () => {
    const check = { kind: 'recorded', target: 'R6' };
    const step = { id: 'start' };
    expect(evaluateCheck(check, ctx({ system: 'R6' }), step)).toBe(false);
    const kept = { system: 'R6' };
    expect(
      evaluateCheck(check, ctx({ system: 'R6' }, { start: kept }), step)
    ).toBe(true);
    expect(
      evaluateCheck(
        check,
        ctx({ system: 'R6' }, { start: { system: 'R1' } }),
        step
      )
    ).toBe(false);
  });
  test('an answer that cannot be worked out yet is null, not a wrong number', () => {
    const empty = {
      state: { system: null, ids: [] },
      G: 1,
      now: () => null,
      sys: () => null,
      recorded: () => null,
    };
    for (const [name, fn] of Object.entries(ANSWERS))
      expect([name, fn(empty)]).toEqual([name, null]);
  });
});

describe('the report', () => {
  const g = GUIDES.find(q => q.id === 'l3-kozai');
  const progress = {
    answers: {
      open: { passed: true },
      start: { passed: true },
      e0: { typed: '0,01', passed: true, expected: 0.01 },
      i0: { typed: '60', passed: false, expected: 65 },
      predict: { choice: 'stays' },
      'e-peak': { typed: '0.84', shown: true, expected: 0.840267 },
    },
    records: { start: { system: 'R6', t: 0 } },
  };
  test('is plain data in a fixed order, with no clock, the same every time', () => {
    const a = JSON.stringify(
      reportOf(g, 'intro', progress, { name: 'A. Student', locale: 'es' })
    );
    const b = JSON.stringify(
      reportOf(g, 'intro', progress, { name: 'A. Student', locale: 'es' })
    );
    expect(a).toBe(b);
    const r = JSON.parse(a);
    expect(r.format).toBe(REPORT_FORMAT);
    expect(r.steps.map(s => s.step)).toEqual(
      stepsOn(g, 'intro').map(s => s.id)
    );
    expect(a).not.toMatch(/"(date|time|created)"/);
  });
  test('says what was found, shown or predicted, and gives no answer not earned', () => {
    const r = reportOf(g, 'intro', progress);
    const step = id => r.steps.find(s => s.step === id);
    expect(step('e0')).toMatchObject({
      typed: '0,01',
      passed: true,
      expected: 0.01,
    });
    // A wrong answer carries no expected value.
    expect(step('i0')).toEqual({
      step: 'i0',
      kind: 'answer',
      typed: '60',
      passed: false,
      shown: false,
    });
    expect(step('e-peak')).toMatchObject({
      shown: true,
      passed: false,
      expected: 0.840267,
    });
    expect(step('predict')).toMatchObject({
      choice: 'stays',
      prediction: true,
    });
    expect(step('start').recorded).toEqual({ system: 'R6', t: 0 });
  });
});

describe('the instructor documents', () => {
  test('render, with the lab’s route in the assignment sheets', () => {
    const guide = new TextDecoder('latin1').decode(lab3dInstructorGuide());
    const answers = new TextDecoder('latin1').decode(lab3dAnswerKey(LAB3D_KEY));
    expect(guide.startsWith('%PDF')).toBe(true);
    expect(answers.startsWith('%PDF')).toBe(true);
    expect(guide).toContain('/3d/?guide=l3-kozai');
    expect(guide).not.toContain('/observatory/?guide=l3');
  });
});

// --- The reader's own edits, predictions shown back, and the reflection

const guide = id => GUIDES.find(g => g.id === id);
const REVISED = [
  'l3-planes',
  'l3-elements',
  'l3-frames',
  'l3-eclipse',
  'l3-mutual',
  'l3-seen',
  'l3-tilts',
];

describe('a value of the reader’s own', () => {
  const lab = (a, G = 1) => ({
    state: {
      system: 'el-start',
      ids: ['star', 'planet'],
      mode: 'kepler',
      t0: 0,
      tau: 0,
    },
    G,
    // A circular orbit of radius a about a star of mass 1, in the plane.
    now: () => ({
      ids: ['star', 'planet'],
      alive: [1, 1],
      m: [1, 1e-6],
      x: [0, 0, 0, a, 0, 0],
      v: [0, 0, 0, 0, Math.sqrt(1 / a), 0],
      t: 0,
    }),
    recorded: () => null,
  });
  const step = id => guide('l3-elements').steps.find(s => s.id === id);

  test('any value inside the range and off the start by the margin passes', () => {
    const { check } = step('choose-a');
    for (const a of [0.5, 0.7, 1.3, 2, 3.9]) {
      expect(evaluateCheck(check, lab(a), step('choose-a'))).toBe(true);
    }
  });
  test('a no-op edit, a value too near the start and one out of range are refused', () => {
    const { check } = step('choose-a');
    for (const a of [1, 1.1, 0.9, 4.5, 0.2])
      expect(evaluateCheck(check, lab(a), step('choose-a'))).toBe(false);
  });
  test('the answers follow the reader’s own value', () => {
    for (const a of [0.5, 2, 3]) {
      const c = lab(a);
      expect(ANSWERS.period(c)).toBeCloseTo(2 * Math.PI * a ** 1.5, 3);
      expect(CORRECT.periodPower(c)).toBe('p15');
    }
    // Off its start by less than a fifth, the powers cannot be told apart.
    expect(CORRECT.periodPower(lab(1.1))).toBeNull();
  });
  test('an angle is off its start the short way round', () => {
    const { check } = step('choose-node');
    const at = O => ({
      state: { system: 'el-start', ids: ['star', 'planet'], mode: 'kepler' },
      G: 1,
      now: () => {
        // An orbit inclined 30°, node O degrees, from elements.
        const i = 30 * DEG;
        const w = O * DEG;
        const n = [Math.cos(w), Math.sin(w), 0];
        const v = [
          -Math.sin(w) * Math.cos(i),
          Math.cos(w) * Math.cos(i),
          Math.sin(i),
        ];
        return {
          ids: ['star', 'planet'],
          alive: [1, 1],
          m: [1, 1e-6],
          x: [0, 0, 0, ...n],
          v: [0, 0, 0, ...v],
          t: 0,
        };
      },
      recorded: () => null,
    });
    expect(evaluateCheck(check, at(40), step('choose-node'))).toBe(false);
    expect(evaluateCheck(check, at(60), step('choose-node'))).toBe(false);
    expect(evaluateCheck(check, at(100), step('choose-node'))).toBe(true);
    expect(evaluateCheck(check, at(350), step('choose-node'))).toBe(true);
  });
  test('no edit value is dictated in the text of l3-elements', () => {
    const g = guide('l3-elements');
    for (const s of g.steps.filter(q => q.id.startsWith('choose-'))) {
      const words = EN_LAB3DGUIDES[`gd.l3-elements.${s.id}.text`];
      // The step names a range and a margin, never "type 2".
      expect(words).toMatch(/of your own/);
      expect(words).not.toMatch(/\bType \d/);
    }
  });
  test('l3-planes does not state the tilt before the reader has read it', () => {
    for (const id of ['predict-shape', 'estimate-tilt'])
      expect(EN_LAB3DGUIDES[`gd.l3-planes.${id}.text`]).not.toMatch(/\b40\b/);
  });
});

describe('the closing reflection and the prediction shown back', () => {
  const fakeLab = () => {
    const state = {
      system: 'R1',
      ids: ['primary', 'secondary'],
      mode: 'nbody',
    };
    return {
      language: () => 'en',
      addSystems: () => {},
      onChange: () => {},
      read: () => state,
      mode: () => state.mode,
      setMode: async () => {},
      open: async () => {},
      set: () => {},
      exact: () => null,
      exactSystem: () => null,
      G: () => 1,
      origin: () => null,
      observer: () => ({ az: -90, el: 0 }),
      now: () => null,
      play: () => {},
    };
  };
  const mount = async (id, path, saved) => {
    document.body.innerHTML = '<section id="l3-guide"></section>';
    localStorage.clear();
    if (saved)
      localStorage.setItem(
        `gravitas_lab3d_guide_${id}_${path}`,
        JSON.stringify(saved)
      );
    const root = document.getElementById('l3-guide');
    const panel = createGuidePanel(root, fakeLab());
    await panel.show({ id, path });
    return root;
  };
  const stored = (id, path) =>
    JSON.parse(localStorage.getItem(`gravitas_lab3d_guide_${id}_${path}`));
  const at = (id, path, step) =>
    stepsOn(guide(id), path).findIndex(s => s.id === step);

  test.each(
    REVISED.flatMap(id => ['intro', 'advanced'].map(path => [id, path]))
  )(
    '%s, %s path: ends in one explain step whose text the report carries',
    async (id, path) => {
      const steps = stepsOn(guide(id), path);
      expect(steps.filter(s => s.kind === 'explain').map(s => s.id)).toEqual([
        'reflect',
      ]);
      expect(steps.at(id === 'l3-tilts' ? -2 : -1).id).toBe('reflect');
      const root = await mount(id, path, {
        curriculum: CURRICULUM_VERSION,
        answers: {},
        records: {},
        at: steps.findIndex(s => s.id === 'reflect'),
      });
      const box = root.querySelector('#l3-guide-text');
      expect(box).not.toBeNull();
      // Too short: kept, and said not yet long enough.
      box.value = 'Too short.';
      root.querySelector('#l3-guide-save-text').click();
      expect(root.querySelector('#l3-guide-say').textContent).toMatch(
        /at least 25 words/
      );
      expect(stored(id, path).answers.reflect).toMatchObject({
        typed: 'Too short.',
        passed: false,
      });
      const text = Array.from({ length: 30 }, (_, k) => `word${k}`).join(' ');
      root.querySelector('#l3-guide-text').value = text;
      root.querySelector('#l3-guide-save-text').click();
      expect(root.querySelector('#l3-guide-say').textContent).toMatch(
        /nobody marks it/
      );
      const row = reportOf(
        guide(id),
        path,
        readProgress(stored(id, path))
      ).steps.find(r => r.step === 'reflect');
      expect(row).toEqual({
        step: 'reflect',
        kind: 'explain',
        typed: text,
        passed: true,
      });
    }
  );

  test('a reflection is not marked: it is in neither count of the report', async () => {
    const root = await mount('l3-planes', 'intro', {
      curriculum: CURRICULUM_VERSION,
      answers: { reflect: { typed: 'x '.repeat(30), passed: true } },
      records: {},
      at: stepsOn(guide('l3-planes'), 'intro').length - 1,
    });
    root.querySelector('#l3-guide-finish').click();
    expect(root.textContent).toContain('0 of the 8 checked steps passed');
    expect(root.textContent).toContain('Your reflection');
  });

  test('a step that answers a prediction shows the reader’s earlier choice, or says there is none', async () => {
    const i = at('l3-elements', 'intro', 'period-power');
    const root = await mount('l3-elements', 'intro', {
      curriculum: CURRICULUM_VERSION,
      answers: { 'predict-period': { choice: 'p1' } },
      records: {},
      at: i,
    });
    expect(root.querySelector('#l3-guide-prior').textContent).toBe(
      'Your prediction: The period changes in proportion to a'
    );
    const none = await mount('l3-elements', 'intro', {
      curriculum: CURRICULUM_VERSION,
      answers: {},
      records: {},
      at: i,
    });
    expect(none.querySelector('#l3-guide-prior').textContent).toMatch(
      /did not record/
    );
    // A reading steps shows the estimate beside it; a plain step shows nothing.
    const reading = await mount('l3-planes', 'intro', {
      curriculum: CURRICULUM_VERSION,
      answers: { 'estimate-tilt': { choice: 'mid' } },
      records: {},
      at: at('l3-planes', 'intro', 'tilt-reading'),
    });
    expect(reading.querySelector('#l3-guide-prior').textContent).toBe(
      'Your prediction: About 25° to 55°'
    );
    const plain = await mount('l3-planes', 'intro', { at: 0 });
    expect(plain.querySelector('#l3-guide-prior')).toBeNull();
  });

  test('the report carries both: the earlier choice and the result', () => {
    const g = guide('l3-planes');
    const r = reportOf(g, 'intro', {
      answers: {
        'estimate-tilt': { choice: 'mid' },
        'tilt-reading': { typed: '40', passed: true, expected: 40 },
      },
      records: {},
    });
    expect(r.steps.find(s => s.step === 'tilt-reading')).toEqual({
      step: 'tilt-reading',
      kind: 'answer',
      typed: '40',
      passed: true,
      shown: false,
      expected: 40,
      predicted: 'mid',
    });
    // A step with no `answers` link has no `predicted` field.
    expect(r.steps.find(s => s.step === 'node')).not.toHaveProperty(
      'predicted'
    );
  });

  test('a step asking for a reading or an estimate holds the view description back', async () => {
    const root = await mount('l3-planes', 'intro', {
      curriculum: CURRICULUM_VERSION,
      answers: {},
      records: {},
      at: at('l3-planes', 'intro', 'estimate-tilt'),
    });
    expect(root.dataset.holds).toBe('true');
    root.querySelector('#l3-guide-next').click();
    expect(root.dataset.holds).toBe('false');
    root.querySelector('#l3-guide-next').click();
    expect(root.dataset.holds).toBe('true');
    root.querySelector('#l3-guide-list').click();
    expect(root.dataset.holds).toBe('false');
  });
});

describe('a guide saved before this version still opens', () => {
  const read = f =>
    JSON.parse(readFileSync(`tests/fixtures/lab3d-guides/${f}`, 'utf8'));
  const saved = read('progress-1.1.0.json');
  const reports = read('report-1.1.0.json');

  test('the curriculum is one minor on, and the major is the saved one', () => {
    expect(CURRICULUM_VERSION).toBe('1.4.0');
    for (const r of Object.values(saved)) expect(r.curriculum).toBe('1.1.0');
  });

  test.each(Object.keys(saved))(
    '%s: the saved record is read, answers kept under their old ids',
    key => {
      const rec = readProgress(saved[key]);
      expect(rec.answers).toEqual(saved[key].answers);
      expect(rec.at).toBe(saved[key].at);
      expect(Object.keys(rec.records)).toEqual(Object.keys(saved[key].records));
    }
  );

  test.each(Object.keys(saved))(
    '%s: its report keeps every unchanged step row, and lists a retired one with its old meaning',
    key => {
      const [id, path] = key.split('_');
      const g = guide(id);
      const now = reportOf(g, path, readProgress(saved[key]), {
        name: 'A. Student',
        locale: 'en',
      });
      const old = reports[key];
      expect(now.curriculum).toBe(CURRICULUM_VERSION);
      expect(old.curriculum).toBe('1.1.0');
      const live = new Set(g.steps.map(s => s.id));
      const gone = Object.keys(g.retired ?? {});
      // The rows of the steps that kept their ids read as they did.
      for (const row of old.steps) {
        if (!live.has(row.step)) continue;
        const mine = now.steps.find(s => s.step === row.step);
        const { predicted, ...rest } = mine;
        expect(rest).toEqual(row);
        expect(
          predicted === undefined ||
            typeof predicted === 'string' ||
            predicted === null
        ).toBe(true);
      }
      // Each retired step that was answered is listed, with its meaning and its successor.
      const listed = (now.earlier ?? []).map(r => r.step);
      const answered = gone.filter(i => saved[key].answers[i]);
      expect(listed).toEqual([...answered].sort());
      for (const row of now.earlier ?? []) {
        const was = g.retired[row.step];
        expect(row).toMatchObject({
          kind: 'earlier',
          to: was.to ?? null,
          release: was.release,
          was: was.was,
        });
        // A dropped step has no successor; a re-tasked one names a live step.
        if (was.to) expect(live.has(row.to)).toBe(true);
        else expect(row.to).toBeNull();
        const a = saved[key].answers[row.step];
        expect(row.typed ?? row.choice).toBe(a.typed ?? a.choice ?? null);
        expect(row.passed).toBe(Boolean(a.passed));
      }
      // Every id an old report row names is a live step or a retired one.
      for (const row of old.steps)
        expect(live.has(row.step) || gone.includes(row.step)).toBe(true);
    }
  );

  test('the old report’s step rows are the rows the new writer writes for the same answers, bar the one field a linked step gains', () => {
    const key = 'l3-planes_intro';
    const now = reportOf(guide('l3-planes'), 'intro', readProgress(saved[key]));
    for (const row of reports[key].steps) {
      if (row.step === 'inclination') continue;
      const mine = { ...now.steps.find(s => s.step === row.step) };
      // `predicted` is the one addition: on a step that answers a prediction.
      if (guide('l3-planes').steps.find(s => s.id === row.step).answers)
        delete mine.predicted;
      expect(JSON.stringify(mine)).toBe(JSON.stringify(row));
    }
  });

  test('every retired step names a live successor and says what it asked in both languages', () => {
    for (const id of REVISED) {
      const g = guide(id);
      for (const [old, r] of Object.entries(g.retired ?? {})) {
        expect(g.steps.some(s => s.id === old)).toBe(false);
        if (r.to) expect(g.steps.some(s => s.id === r.to)).toBe(true);
        expect(typeof r.release).toBe('string');
        expect(r.was.en).toBeTruthy();
        expect(r.was.es).toBeTruthy();
        // No words of a retired step are left in either catalog.
        expect(
          Object.keys(EN_LAB3DGUIDES).filter(k =>
            k.startsWith(`gd.${id}.${old}.`)
          )
        ).toEqual([]);
      }
    }
    // Every step whose saved answer meant something else now has a new id.
    expect(Object.keys(guide('l3-elements').retired).sort()).toEqual(
      [
        'distance',
        'edit-a',
        'edit-e',
        'edit-i',
        'edit-m',
        'edit-node',
        'height',
        'node-tilt',
        'period',
        'periapsis',
        'predict-a',
        'ratio',
      ].sort()
    );
    expect(Object.keys(guide('l3-planes').retired)).toEqual(['inclination']);
  });

  test('the report format stays at version 1: additive, and nothing reads it back', () => {
    expect(REPORT_VERSION).toBe(1);
    for (const r of Object.values(reports))
      expect(r.formatVersion).toBe(REPORT_VERSION);
    const kinds = new Set();
    for (const id of REVISED)
      for (const path of ['intro', 'advanced'])
        for (const row of reportOf(guide(id), path, {
          answers: {},
          records: {},
        }).steps) {
          kinds.add(row.kind);
          // A row only gains fields an older reader would ignore.
          expect(Object.keys(row)).toEqual(
            expect.arrayContaining(['step', 'kind'])
          );
        }
    expect([...kinds].sort()).toEqual([
      'answer',
      'choose',
      'do',
      'explain',
      'read',
    ]);
  });

  test('another major version is kept as earlier answers, not read as this one’s', () => {
    const rec = readProgress({
      curriculum: '2.0.0',
      answers: { a: { typed: '1' } },
      records: {},
      at: 4,
    });
    expect(rec).toEqual({
      answers: {},
      records: {},
      at: 0,
      earlier: { a: { typed: '1' } },
    });
  });
});

// --- Seen from here, seen from outside, two orbits' planes: terms defined, clues withheld

describe('the seen, eclipse and mutual guides ask before they tell', () => {
  const words = (g, s, part) => [
    EN_LAB3DGUIDES[`gd.${g}.${s}.${part}`],
    ES_LAB3DGUIDES[`gd.${g}.${s}.${part}`],
  ];
  // What a reader sees before they act on a step: its title, its task, and
  // (for a choice) its options. `.ok` and `.no` come after the act.
  const beforeAct = (g, s) =>
    guide(g)
      .steps.find(q => q.id === s)
      .options?.map(o => words(g, s, `opt.${o}`))
      .flat()
      .concat(words(g, s, 'title'), words(g, s, 'text')) ??
    words(g, s, 'title').concat(words(g, s, 'text'));
  const allBefore = id =>
    guide(id)
      .steps.flatMap(s => beforeAct(id, s.id))
      .filter(Boolean);

  test('no task text gives the clue before the reader acts', () => {
    for (const t of allBefore('l3-seen')) {
      expect(t).not.toMatch(/1[.,]3 (times|veces)/);
      expect(t).not.toMatch(/\b0[.,]5\b/);
    }
    // The threshold is in the answer to the reader's own comparison, not in
    // the text that asks for it, on the steps that ask whether it is crossed.
    for (const [g, s] of [
      ['l3-seen', 'transits'],
      ['l3-eclipse', 'eclipses'],
      ['l3-eclipse', 'eclipses-slight'],
      ['l3-eclipse', 'impact'],
      ['l3-eclipse', 'impact-slight'],
    ])
      for (const t of beforeAct(g, s)) expect(t).not.toMatch(/1[.,]1\b/);
    for (const [g, s] of [
      ['l3-eclipse', 'impact'],
      ['l3-eclipse', 'impact-slight'],
    ])
      for (const t of words(g, s, 'no')) expect(t).not.toMatch(/\d[.,]\d/);
    for (const t of allBefore('l3-mutual'))
      expect(t).not.toMatch(/\b10\s*°|inclined 10|inclinados 10/);
    expect(EN_LAB3DGUIDES['gd.target.same-tilt']).not.toMatch(/\d/);
    expect(ES_LAB3DGUIDES['gd.target.same-tilt']).not.toMatch(/\d/);
    // The result a step returns is still said, after the act.
    expect(EN_LAB3DGUIDES['gd.l3-eclipse.eclipses.ok']).toMatch(/1\.1/);
    expect(ES_LAB3DGUIDES['gd.l3-eclipse.eclipses.ok']).toMatch(/1,1/);
  });

  test('the impact parameter is defined where l3-seen first uses it', () => {
    const first = guide('l3-seen').steps.findIndex(s =>
      /impact|impacto/i.test(`${words('l3-seen', s.id, 'text').join(' ')}`)
    );
    expect(guide('l3-seen').steps[first].id).toBe('impact');
    expect(EN_LAB3DGUIDES['gd.l3-seen.impact.text']).toMatch(
      /impact parameter is how close/
    );
    expect(ES_LAB3DGUIDES['gd.l3-seen.impact.text']).toMatch(
      /parámetro de impacto es lo cerca/
    );
  });

  test('l3-eclipse keeps every step id, adds only its closing reflection, and grades as it did', () => {
    expect(guide('l3-eclipse').retired).toBeUndefined();
    expect(guide('l3-eclipse').steps.map(s => s.id)).toEqual([
      'intro',
      'open-flat',
      'predict',
      'open-tilted',
      'impact',
      'eclipses',
      'enlarged',
      'appears',
      'open-slight',
      'impact-slight',
      'eclipses-slight',
      'critical',
      'flat',
      'limits',
      'reflect',
    ]);
    expect(
      guide('l3-eclipse').steps.find(s => s.id === 'eclipses')
    ).toMatchObject({
      correct: { answer: 'eclipse05' },
      answers: 'predict',
      options: ['yes', 'no'],
    });
    expect(
      guide('l3-eclipse').steps.find(s => s.id === 'impact')
    ).toMatchObject({
      kind: 'answer',
      expect: { answer: 'impact05', tolerance: 0.02, unit: 'starRadii' },
    });
  });

  test('l3-mutual drops its duplicate step and re-asks the flat model as a job', () => {
    const g = guide('l3-mutual');
    const ids = g.steps.map(s => s.id);
    expect(ids).not.toContain('formula');
    expect(ids).not.toContain('flat-enough');
    expect(Object.keys(g.retired).sort()).toEqual(['flat-enough', 'formula']);
    expect(g.retired.formula.to).toBeUndefined();
    expect(g.retired['flat-enough'].to).toBe('flat-job');
    // The check that stays is the one the dropped step repeated.
    expect(g.steps.find(s => s.id === 'mutual').expect.answer).toBe(
      'mutualSameTilt'
    );
    expect(g.steps.find(s => s.id === 'mutual').answers).toBe('predict');
    // Every choice has an authored message for the plausible wrong turns.
    const job = g.steps.find(s => s.id === 'flat-job');
    expect(job.options).toEqual(['sketch', 'transit', 'both', 'neither']);
    for (const o of ['transit', 'both', 'neither'])
      for (const cat of [EN_LAB3DGUIDES, ES_LAB3DGUIDES])
        expect(cat[`gd.l3-mutual.flat-job.no.${o}`]).toBeTruthy();
  });

  test('the flat job is graded from the reader’s own figure', () => {
    // R3's own mutual inclination, as the lab reads it: a figure near 2e-4.
    const flat = err => ({ now: () => null, __err: err });
    const real = ANSWERS.flatError;
    try {
      ANSWERS.flatError = () => 0.00024;
      expect(CORRECT.flatJob(flat())).toBe('sketch');
      ANSWERS.flatError = () => 0.02;
      expect(CORRECT.flatJob(flat())).toBe('neither');
      ANSWERS.flatError = () => null;
      expect(CORRECT.flatJob(flat())).toBeNull();
    } finally {
      ANSWERS.flatError = real;
    }
  });

  test.each(['l3-seen', 'l3-eclipse', 'l3-mutual'])(
    '%s: its measuring step asks what limits the reading, in both languages',
    id => {
      const step = {
        'l3-seen': 'offset',
        'l3-eclipse': 'impact',
        'l3-mutual': 'mutual-r3',
      }[id];
      expect(guide(id).steps.find(s => s.id === step).kind).toBe('answer');
      expect(EN_LAB3DGUIDES[`gd.${id}.${step}.text`]).toMatch(
        /what limits this reading/
      );
      expect(ES_LAB3DGUIDES[`gd.${id}.${step}.text`]).toMatch(
        /qué limita esta lectura/
      );
      // The closing reflection says it is not marked, in both.
      expect(EN_LAB3DGUIDES[`gd.${id}.reflect.text`]).toMatch(
        /nobody marks it/
      );
      expect(ES_LAB3DGUIDES[`gd.${id}.reflect.text`]).toMatch(
        /nadie lo califica/
      );
    }
  );

  test('a wrong turn with its own message says it, and any other says the step’s', async () => {
    document.body.innerHTML = '<section id="l3-guide"></section>';
    localStorage.clear();
    const state = {
      system: 'R3',
      ids: ['star', 'inner', 'outer'],
      mode: 'nbody',
    };
    const lab = {
      language: () => 'en',
      addSystems: () => {},
      onChange: () => {},
      read: () => state,
      mode: () => state.mode,
      setMode: async () => {},
      open: async () => {},
      set: () => {},
      exact: () => null,
      exactSystem: () => null,
      G: () => 1,
      origin: () => null,
      observer: () => ({ az: -90, el: 0 }),
      now: () => null,
      play: () => {},
    };
    const root = document.getElementById('l3-guide');
    const panel = createGuidePanel(root, lab);
    const real = CORRECT.flatJob;
    try {
      CORRECT.flatJob = () => 'sketch';
      const at = stepsOn(guide('l3-mutual'), 'intro').findIndex(
        s => s.id === 'flat-job'
      );
      localStorage.setItem(
        'gravitas_lab3d_guide_l3-mutual_intro',
        JSON.stringify({
          curriculum: CURRICULUM_VERSION,
          answers: {},
          records: {},
          at,
        })
      );
      await panel.show({ id: 'l3-mutual', path: 'intro' });
      const pick = v => {
        root.querySelector(`input[value="${v}"]`).click();
        root.querySelector('#l3-guide-choose').click();
        return root.querySelector('#l3-guide-say').textContent;
      };
      expect(pick('transit')).toBe(
        EN_LAB3DGUIDES['gd.l3-mutual.flat-job.no.transit']
      );
      expect(pick('both')).toBe(
        EN_LAB3DGUIDES['gd.l3-mutual.flat-job.no.both']
      );
      expect(pick('sketch')).toBe(EN_LAB3DGUIDES['gd.l3-mutual.flat-job.ok']);
    } finally {
      CORRECT.flatJob = real;
    }
  });
});

// --- Tilts, Kozai cycles, resonant pairs: no repeated arithmetic, no value told before it is read

describe('the tilts, Kozai and resonant guides', () => {
  const ids = id => guide(id).steps.map(s => s.id);
  const words = (cat, id, step) =>
    ['title', 'text'].map(k => cat[`gd.${id}.${step}.${k}`] ?? '').join(' ');

  test('l3-tilts keeps only the steps its own mutual-angle readings need', () => {
    const g = guide('l3-tilts');
    // The readings of the angle in the triple read the two kept frames, so
    // both recorded moments stay; the arithmetic on them is l3-kozai's.
    expect(g.steps.find(s => s.id === 'mutual-0').expect.answer).toBe(
      'mutualR6start'
    );
    expect(g.steps.find(s => s.id === 'mutual-peak').expect.answer).toBe(
      'mutualR6peak'
    );
    for (const id of ['start', 'peak'])
      expect(g.steps.find(s => s.id === id)).toMatchObject({
        record: true,
        check: { kind: 'recorded', target: 'R6' },
      });
    expect(ids('l3-tilts')).toEqual([
      'intro',
      'open',
      'predict',
      'mutual',
      'compare',
      'plane-inv',
      'i-b',
      'i-c',
      'sum',
      'closer',
      'open-r6',
      'start',
      'mutual-0',
      'peak',
      'mutual-peak',
      'flat',
      'limits',
      'reflect',
      'to-kozai',
    ]);
    expect(Object.keys(g.retired).sort()).toEqual(['kept', 'predicted']);
    for (const r of Object.values(g.retired)) {
      expect(r.to).toBeUndefined();
      expect(r.was.en && r.was.es).toBeTruthy();
    }
    // None of the arithmetic of l3-kozai is repeated.
    for (const s of g.steps)
      expect(['ePredicted', 'kozaiKept']).not.toContain(
        s.expect?.answer ?? s.correct?.answer
      );
    // The run mode changes once, and says so.
    expect(g.steps.find(s => s.id === 'open-r6').mode).toBe('nbody');
    expect(g.steps.find(s => s.id === 'open').mode).toBe('kepler');
  });

  test('the pointer step links to l3-kozai’s introductory path', async () => {
    expect(guide('l3-tilts').steps.at(-1)).toMatchObject({
      id: 'to-kozai',
      kind: 'read',
      to: 'l3-kozai',
    });
    for (const cat of [EN_LAB3DGUIDES, ES_LAB3DGUIDES])
      expect(cat['g3.pointer']).toContain('{guide}');
  });

  test('each of the three ends in one reflection, and l3-kozai and l3-resonant gain nothing else', () => {
    for (const id of ['l3-tilts', 'l3-kozai', 'l3-resonant'])
      expect(guide(id).steps.filter(s => s.kind === 'explain')).toMatchObject([
        { id: 'reflect', kind: 'explain', path: 'both', minWords: 25 },
      ]);
    expect(guide('l3-kozai').retired).toBeUndefined();
    expect(guide('l3-resonant').retired).toBeUndefined();
    expect(ids('l3-kozai').filter(i => i !== 'reflect')).toEqual([
      'intro',
      'open',
      'start',
      'e0',
      'i0',
      'predict',
      'peak',
      'e-peak',
      'i-peak',
      'outcome',
      'k-start',
      'k-peak',
      'kept',
      'predicted',
      'below-critical',
      'flat',
      'limits',
    ]);
    expect(ids('l3-resonant').filter(i => i !== 'reflect')).toEqual([
      'intro',
      'predict',
      'open',
      'panel',
      'ratio',
      'window',
      'phi-hi',
      'phi-lo',
      'amplitude',
      'period',
      'outcome',
      'window-periods',
      'kepler-open',
      'kepler-phi',
      'why',
      'flat',
      'limits',
    ]);
  });

  test('the moments the reader chooses and their thresholds are unchanged', () => {
    const k = guide('l3-kozai').steps;
    expect(k.find(s => s.id === 'peak').check).toMatchObject({
      quantity: 'e',
      atLeast: 0.7,
    });
    const r = guide('l3-resonant').steps;
    expect(r.find(s => s.id === 'phi-hi').check.atLeast).toBe(0.45);
    expect(r.find(s => s.id === 'phi-lo').check.atMost).toBe(-0.45);
    expect(r.find(s => s.id === 'amplitude').kind).toBe('answer');
    expect(r.find(s => s.id === 'outcome').answers).toBe('predict');
  });

  test.each([
    ['en', EN_LAB3DGUIDES],
    ['es', ES_LAB3DGUIDES],
  ])('%s: nothing is told before the reader reads or chooses it', (_, cat) => {
    // l3-kozai names no inclination before i0, and says what the orbit is.
    const before = ['intro', 'open', 'start', 'e0']
      .map(s => words(cat, 'l3-kozai', s))
      .join(' ');
    expect(before).not.toMatch(/65/);
    expect(cat['gd.l3-kozai.intro.text']).toMatch(/R6/);
    // l3-resonant does not say where the angle starts, in the prediction or its options.
    const predict = ['predict']
      .map(s => words(cat, 'l3-resonant', s))
      .concat(
        ['librates', 'circulates', 'still'].map(
          o => cat[`gd.l3-resonant.predict.opt.${o}`]
        )
      )
      .join(' ');
    expect(predict).not.toMatch(/\b0\b/);
    expect(predict).toMatch(/600/);
    // No libration figure in anything these guides now say before the reading.
    const early = ['intro', 'predict', 'window']
      .map(s => words(cat, 'l3-resonant', s))
      .join(' ');
    expect(early).not.toMatch(/112|0[.,]55|cinco|five/);
    // The reflections name no libration figure.
    for (const id of ['l3-tilts', 'l3-kozai', 'l3-resonant'])
      expect(cat[`gd.${id}.reflect.text`]).not.toMatch(/112|0[.,]55|0[.,]45/);
  });

  test('the Kozai wait is the one the reference run gives: ×256 is 60 × 256 intervals a second', () => {
    // First eccentricity peak at t = 28,800; one interval is TAU / 40.
    const seconds = 28800 / ((2 * Math.PI) / 40) / (60 * 256);
    expect(Math.round(seconds)).toBe(12);
    expect(EN_LAB3DGUIDES['gd.l3-kozai.peak.text']).toMatch(/about 12 seconds/);
    expect(ES_LAB3DGUIDES['gd.l3-kozai.peak.text']).toMatch(/unos 12 segundos/);
  });

  test('a measuring step of each guide asks what limits the reading', () => {
    for (const [id, step] of [
      ['l3-tilts', 'mutual-peak'],
      ['l3-kozai', 'e-peak'],
      ['l3-resonant', 'amplitude'],
    ]) {
      expect(guide(id).steps.find(s => s.id === step).kind).toBe('answer');
      expect(EN_LAB3DGUIDES[`gd.${id}.${step}.text`]).toMatch(
        /ask what limits this reading/
      );
      expect(ES_LAB3DGUIDES[`gd.${id}.${step}.text`]).toMatch(
        /qué limita esta lectura/
      );
    }
  });
});
