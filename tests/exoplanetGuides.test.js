/**
 * The Exoplanet Observatory's guided investigations
 * (js/observatory/guides/exoplanet.js, EXOPLANET_OBSERVATORY.md).
 *
 * Four kinds of test, as the roadmap asks for them:
 *
 *   the guides as data     every step well formed, every word in both
 *                          languages, the advanced path a superset of the
 *                          introductory one, every answer's inputs earlier
 *   synthetic recovery     science.js on light curves made here with known
 *                          depths, epochs, odd/even and secondary eclipses
 *   published values       the reference run on the real packs against the
 *                          literature, each with its stated tolerance
 *   the runner             the checks, the answer parsing, and one guide
 *                          walked in the DOM
 *
 * The reference run (tools/exoplanet-reference.mjs) fits three light curves
 * four times, which takes about ten seconds.
 */

import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import process from 'node:process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, test, expect, beforeAll } from '@jest/globals';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// One at a time: several import()s linking the same module at once can lose
// it (the jest concurrent import race).
const S = await import('../js/observatory/guides/science.js');
const G = await import('../js/observatory/guides/exoplanet.js');
const P = await import('../js/observatory/guidePanel.js');
const C = await import('../js/observatory/guides/core.js');
const { EN_GUIDES: EN_RUNNER } = await import('../js/i18n/en.guides.js');
const { ES_GUIDES: ES_RUNNER } = await import('../js/i18n/es.guides.js');
const { EN_EXOPLANET } = await import('../js/i18n/en.exoplanet.js');
const { ES_EXOPLANET } = await import('../js/i18n/es.exoplanet.js');
const EN_GUIDES = { ...EN_RUNNER, ...EN_EXOPLANET };
const ES_GUIDES = { ...ES_RUNNER, ...ES_EXOPLANET };
const { HD209458 } = await import('../js/data/exoplanetSystems.js');
const { transitFlux, eccentricityFactor } =
  await import('../js/inference/transit.js');
const { kippingToQuadratic } = await import('../js/limbDarkening.js');
const R = await import('../tools/exoplanet-reference.mjs');
// A check against the exoplanet suite's targets.
const evaluate = (check, w) => C.evaluateCheck(check, w, G.TARGETS);
const { EXOPLANET_KEY } = await import('../js/data/exoplanetAnswerKey.js');

const KINDS = ['read', 'do', 'answer', 'choose'];
const CHECKS = ['opened', 'measured', 'folded', 'fitted'];
const SHOWS = [
  'crowding',
  'stellarRadius',
  'depths',
  'published',
  'oddEven',
  'secondary',
  'count',
  'simulation',
  'vshape',
  'myFit',
  'vetted',
];

/** A seeded uniform stream (mulberry32), and normal deviates from it. */
function random(seed) {
  let a = seed >>> 0;
  const u = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return () => {
    const r = Math.sqrt(-2 * Math.log(1 - u()));
    return r * Math.cos(2 * Math.PI * u());
  };
}

/**
 * A box-shaped transit light curve: 20-minute points over 27 days, white
 * noise of `noise`, a transit of `depth` lasting `duration`, optionally
 * alternating depths (an eclipsing binary at half its period) and a
 * secondary eclipse at phase one half.
 */
function synthetic({
  period = 3.5,
  epoch = 1.3,
  depth = 0.01,
  duration = 0.12,
  noise = 0.001,
  alternate = 0,
  second = 0,
  seed = 1,
}) {
  const n = random(seed);
  const t = [];
  const y = [];
  const dy = [];
  for (let x = 0; x < 27; x += 20 / 1440) {
    const ph = (x - epoch) / period;
    const c = Math.round(ph);
    const off = Math.abs(ph - c) * period;
    let f = 1;
    if (off < duration / 2) f -= depth * (c % 2 ? 1 + alternate : 1);
    const off2 = Math.abs(ph - 0.5 - Math.round(ph - 0.5)) * period;
    if (off2 < duration / 2) f -= second;
    t.push(x);
    y.push(f + noise * n());
    dy.push(noise);
  }
  return { t, y, dy };
}

// --- The guides as data ------------------------------------------------------------

/** The two grazing planets' light curves at the sampled times, from the kernel. */
function vshape(over = {}) {
  const V = G.VSHAPE;
  const planets = { a: V.a, b: V.b, ...over };
  const { u1, u2 } = kippingToQuadratic(V.q.q1, V.q.q2);
  const t = Array.from(
    { length: V.points },
    (_, i) => (i - (V.points - 1) / 2) * V.exposure
  );
  const curve = p =>
    transitFlux(
      t,
      { t0: 0, P: V.period, k: p.k, aRs: p.aRs, b: p.b, u1, u2 },
      { exposure: V.exposure, supersample: 5, annuli: 32 }
    );
  const a = curve(planets.a);
  const b = curve(planets.b);
  let maxDiff = 0;
  let chi2 = 0;
  for (let i = 0; i < t.length; i++) {
    maxDiff = Math.max(maxDiff, Math.abs(a[i] - b[i]));
    chi2 += ((a[i] - b[i]) / (V.sigmaPpm * 1e-6)) ** 2;
  }
  return {
    depthA: 1 - Math.min(...a),
    depthB: 1 - Math.min(...b),
    maxDiffPpm: maxDiff * 1e6,
    chi2One: chi2,
    chi2All: chi2 * V.transits,
  };
}

describe('the guides as data', () => {
  test('five guides, each id unique, each step id unique within its guide', () => {
    expect(G.GUIDES.map(g => g.id)).toEqual([
      'exo-star',
      'exo-find',
      'exo-fit',
      'exo-dilution',
      'exo-planet',
    ]);
    for (const g of G.GUIDES) {
      const ids = g.steps.map(s => s.id);
      expect(new Set(ids).size).toBe(ids.length);
      expect(g.steps[0].id).toBe('intro');
      expect(g.steps.at(-1).id).toBe('wrap');
    }
  });

  test('every step is a known kind, on a known path, with what its kind needs', () => {
    for (const g of G.GUIDES) {
      for (const s of g.steps) {
        const where = `${g.id}.${s.id}`;
        expect({ where, kind: KINDS.includes(s.kind) }).toEqual({
          where,
          kind: true,
        });
        expect(['both', 'advanced']).toContain(s.path);
        if (s.kind === 'do') expect(CHECKS).toContain(s.check.kind);
        if (s.check?.target) expect(G.TARGETS).toHaveProperty([s.check.target]);
        if (s.go?.open) expect(G.TARGETS).toHaveProperty([s.go.open]);
        if (s.go?.panel) expect(['fit', 'measure']).toContain(s.go.panel);
        if (s.kind === 'answer') {
          expect(typeof G.ANSWERS[s.expect.answer]).toBe('function');
          expect(s.expect.tolerance).toBeGreaterThanOrEqual(0);
        }
        if (s.kind === 'choose') {
          expect(s.options.length).toBeGreaterThanOrEqual(2);
          if (typeof s.correct === 'string')
            expect(s.options).toContain(s.correct);
          else if (s.correct !== null)
            expect(typeof G.CORRECT[s.correct.answer]).toBe('function');
        }
        if (s.show) expect(SHOWS).toContain(s.show);
        if (s.target) expect(G.TARGETS).toHaveProperty([s.target]);
      }
    }
  });

  test('`after` points at an earlier prediction of the same guide, on every path; `no` is a measured step with its own miss message; no other suite uses either name', async () => {
    let links = 0;
    for (const g of G.GUIDES) {
      for (const p of G.PATHS) {
        const list = G.stepsOn(g, p);
        list.forEach((s, i) => {
          if (!s.after) return;
          links++;
          const at = list.findIndex(x => x.id === s.after);
          const where = `${g.id}.${s.id}`;
          expect({ where, before: at >= 0 && at < i }).toEqual({
            where,
            before: true,
          });
          // A prediction is a choice with no right option.
          expect(list[at].kind).toBe('choose');
          expect(list[at].correct).toBeNull();
        });
      }
      for (const s of g.steps)
        if (s.no) {
          expect(s.kind).toBe('do');
          expect(s.check.kind).toBe('measured');
        }
    }
    // exo-star links its two prediction readbacks, exo-find its one, exo-dilution
    // its one (the depths) and exo-planet its one (the wrap panel).
    expect(links).toBe(2 * 2 + 2 + 2 + 2);
    // The names collide with nothing: no other suite's step has them.
    const { GUIDES: others } =
      await import('../js/observatory/guides/populations.js');
    for (const g of others)
      for (const s of g.steps) expect(Object.keys(s)).not.toContain('after');
  });

  test('the advanced path is the introductory one with steps added, in order', () => {
    for (const g of G.GUIDES) {
      const intro = G.stepsOn(g, 'intro').map(s => s.id);
      const advanced = G.stepsOn(g, 'advanced').map(s => s.id);
      expect(advanced.filter(id => intro.includes(id))).toEqual(intro);
      expect(advanced.length).toBeGreaterThan(intro.length);
      expect(intro.length).toBeGreaterThanOrEqual(6);
    }
  });

  test('Fit the transit after its revision: each step the 3.0 guide had is kept as it was or retired with a successor (tests/fixtures/transit-delta/exo-fit-steps-v3.json)', () => {
    const gold = JSON.parse(
      readFileSync(
        path.join(REPO, 'tests/fixtures/transit-delta/exo-fit-steps-v3.json'),
        'utf8'
      )
    );
    const g = G.GUIDES.find(x => x.id === 'exo-fit');
    const live = new Map(g.steps.map(s => [s.id, s]));
    const retired = g.retired;
    // A step the guide kept is the step it was: only where it reads from moved.
    const bare = ({ from, ...rest }) => rest;
    const gone = [];
    for (const o of gold.steps) {
      if (!live.has(o.id)) gone.push(o.id);
      else if (!(o.id in retired))
        expect(bare(live.get(o.id))).toEqual(bare(o));
    }
    // What was revised is retired with a step the guide has, and says in both
    // languages what it asked; nothing retired is still a step.
    expect(gone.sort()).toEqual(['fit', 'radius', 'torres']);
    for (const id of gone) {
      expect(live.has(retired[id].to)).toBe(true);
      expect(retired[id].release).toMatch(/^\d+\.\d+$/);
      expect(retired[id].was.en.length).toBeGreaterThan(10);
      expect(retired[id].was.es.length).toBeGreaterThan(10);
    }
    expect(Object.keys(retired).sort()).toEqual(gone);
    // The upper depth only added steps, and every one of them is still there.
    for (const id of ['density', 'eccentric', 'ellipse', 'laws', 'vshape'])
      expect(live.get(id).path).toBe('advanced');
    // The answers and choices the unrevised steps use are all still there; the
    // arithmetic of the retired Torres step went with it.
    for (const name of gold.answers.filter(n => n !== 'radiusIfTorres'))
      expect(G.ANSWERS).toHaveProperty(name);
    expect(G.ANSWERS).not.toHaveProperty('radiusIfTorres');
    for (const name of gold.correct) expect(G.CORRECT).toHaveProperty(name);
    // The introductory path ends on the interpretation of the reader's own fit.
    const intro = G.stepsOn(g, 'intro').map(s => s.id);
    expect(intro).toEqual([
      'intro',
      'choose-fit',
      'ratio',
      'star-radius',
      'planet-radius',
      'whose-star',
      'wrap',
    ]);
    // Neither the arithmetic nor the radius to enter is in the words.
    for (const words of [EN_GUIDES, ES_GUIDES]) {
      for (const k of [
        'gd.exo-fit.whose-star.no',
        'gd.exo-fit.eccentric.no',
        'gd.exo-fit.star-radius.text',
      ])
        expect(words[k]).not.toMatch(/9[.,]7312|1[.,]19\b|1[.,]155|0[.,]2 ×/);
    }
  });

  test('whose-star: each outcome of the factor-of-two rule, and no one outcome in the words', () => {
    // The star's relative uncertainty is the full gap between the two published
    // radii (2.99 percent), though each source quotes about 1.3 to 1.7 percent.
    const at = (k, sigma) => ({
      quantity: (_step, name) => (name === 'k' ? k : sigma),
    });
    const k = 0.1207;
    expect(G.CORRECT.limitsRadius(at(k, 0.001))).toBe('star'); // 0.8 percent
    expect(G.CORRECT.limitsRadius(at(k, 0.0025))).toBe('equal'); // 2.1 percent
    expect(G.CORRECT.limitsRadius(at(k, 0.005))).toBe('equal'); // 4.1 percent
    expect(G.CORRECT.limitsRadius(at(k, 0.01))).toBe('fit'); // 8.3 percent
    expect(G.CORRECT.limitsRadius(at(k, null))).toBe(null);
    // One .ok serves every right pick, so it names no single outcome; the
    // options state the rule, not a number the reference fit happens to give.
    for (const words of [EN_GUIDES, ES_GUIDES]) {
      expect(words['gd.exo-fit.whose-star.ok']).not.toMatch(
        /differ(en)? más que|differ by more than|published radii/
      );
      for (const o of ['fit', 'star', 'equal'])
        expect(words[`gd.exo-fit.whose-star.opt.${o}`]).toMatch(
          /factor of two|factor de dos/
        );
    }
  });

  test('the two grazing planets of the V-shape step cannot be told apart, and the constants are the closest curve a search finds', () => {
    const v = vshape();
    expect(v.chi2All).toBeLessThan(G.VSHAPE.chi2Limit);
    // The numbers the guide keeps (it does not import the kernel) are the kernel's.
    for (const [name, value] of Object.entries(G.VSHAPE_RESULT))
      expect(v[name]).toBeCloseTo(value, 12);
    // And the density factor it writes out is the kernel's.
    for (const [e, omega] of [
      [0.2, 90],
      [0.5, 20],
      [0.1, 200],
    ])
      expect(G.eccentricFactor({ e, omega })).toBeCloseTo(
        eccentricityFactor(e, omega),
        12
      );
    // Both are grazing (b + k above 1), the second 40 percent larger.
    for (const p of [G.VSHAPE.a, G.VSHAPE.b])
      expect(p.b + p.k).toBeGreaterThan(1);
    expect(G.VSHAPE.b.k / G.VSHAPE.a.k).toBeCloseTo(1.4, 10);
    // A search around the second planet's b and a/R* finds nothing closer to
    // the first's curve (coarse: the step's constants are rounded).
    const best = (() => {
      let min = Infinity;
      for (let db = -0.02; db <= 0.0201; db += 0.01)
        for (let da = -0.3; da <= 0.301; da += 0.15) {
          const w = vshape({
            b: {
              ...G.VSHAPE.b,
              b: G.VSHAPE.b.b + db,
              aRs: G.VSHAPE.b.aRs + da,
            },
          });
          min = Math.min(min, w.maxDiffPpm);
        }
      return min;
    })();
    expect(best).toBeGreaterThan(v.maxDiffPpm * 0.5);
    expect(v.maxDiffPpm).toBeLessThan(40);
  });

  test('every word a step shows exists in English and in Spanish', () => {
    const need = [];
    for (const g of G.GUIDES) {
      need.push(`gd.${g.id}.title`, `gd.${g.id}.summary`);
      for (const s of g.steps) {
        const k = `gd.${g.id}.${s.id}`;
        need.push(`${k}.title`, `${k}.text`);
        const checked =
          s.kind === 'do' ||
          s.kind === 'answer' ||
          (s.kind === 'choose' && s.correct !== null);
        if (checked) need.push(`${k}.ok`);
        if (
          s.kind === 'answer' ||
          s.no ||
          (s.kind === 'choose' && s.correct !== null)
        )
          need.push(`${k}.no`);
        for (const o of s.options || []) need.push(`${k}.opt.${o}`);
        if (s.show) need.push(`gd.show.how.${s.show}`);
      }
    }
    for (const t of Object.keys(G.TARGETS)) need.push(`gd.target.${t}`);
    const missing = need.filter(k => !(k in EN_GUIDES) || !(k in ES_GUIDES));
    expect(missing).toEqual([]);
    // And nothing in one language only.
    expect(Object.keys(ES_GUIDES).sort()).toEqual(
      Object.keys(EN_GUIDES).sort()
    );
  });

  test('every message id the runner and the suite write out is in its catalog', () => {
    const ids = file =>
      [
        ...readFileSync(path.join(REPO, file), 'utf8').matchAll(
          /\bt\(\s*'(gd\.[\w.-]+)'/g
        ),
      ].map(m => m[1]);
    const runner = ids('js/observatory/guidePanel.js');
    expect(runner.length).toBeGreaterThan(20);
    // Two are the words of a step that follows a prediction or replaces an
    // earlier one: the suite that uses `after` or `retired` carries them.
    const SUITE_WORDS = ['gd.beside', 'gd.earlier'];
    expect(
      runner.filter(id => !(id in EN_RUNNER) && !SUITE_WORDS.includes(id))
    ).toEqual([]);
    for (const id of SUITE_WORDS) {
      expect(EN_EXOPLANET).toHaveProperty([id]);
      expect(ES_EXOPLANET).toHaveProperty([id]);
    }
    // The suite's panels are drawn with the runner's translator, `h.t`.
    const suite = ids('js/observatory/guides/exoplanet.js');
    expect(suite.length).toBeGreaterThan(20);
    expect(suite.filter(id => !(id in EN_GUIDES))).toEqual([]);
    // Every suite has a title in the runner's own catalog, for the chooser.
    for (const s of ['exoplanet', 'populations'])
      expect(EN_RUNNER).toHaveProperty([`gd.suite.${s}`]);
    for (const why of [
      'notOpened',
      'noFold',
      'foldPeriod',
      'noMeasurement',
      'outside',
      'noFit',
      'fitSettings',
      'fitTooFew',
      'fitWindow',
      'unknown',
    ])
      expect(EN_GUIDES).toHaveProperty([`gd.check.${why}`]);
  });

  test('an answer reads only steps that come before it, in its own guide', () => {
    for (const g of G.GUIDES) {
      for (const p of G.PATHS) {
        const list = G.stepsOn(g, p);
        list.forEach((s, i) => {
          const asked = [];
          const c = {
            quantity: id => (asked.push(id), null),
            evidence: id => (asked.push(id), null),
            pack: () => null,
            series: () => null,
          };
          if (s.kind === 'answer') G.ANSWERS[s.expect.answer](c, s);
          if (s.kind === 'choose' && s.correct?.answer)
            G.CORRECT[s.correct.answer](c, s);
          for (const id of asked) {
            const at = list.findIndex(x => x.id === id);
            expect({
              step: `${g.id}.${s.id}`,
              reads: id,
              before: at >= 0 && at < i,
            }).toEqual({
              step: `${g.id}.${s.id}`,
              reads: id,
              before: true,
            });
            expect(list[at].kind).toBe('do');
          }
        });
      }
    }
  });

  test('the simulation it compares with is the simulation Gravitas runs', () => {
    expect(G.ADOPTED.simulation.stellarRadius).toBe(HD209458.star.radiusSolar);
    expect(G.ADOPTED.simulation.planetRadius).toBe(
      HD209458.planet.radiusJupiter
    );
    expect(G.ADOPTED.simulation.period).toBe(HD209458.planet.periodDays);
  });

  test("HD 209458's CROWDSAP is the pinned raw file's header value", () => {
    const header = readFileSync(
      path.join(
        REPO,
        'tests/fixtures/fits/tess2022244194134-s0056-0000000420814525-0243-s_lc.headers.txt'
      ),
      'utf8'
    );
    const v = Number(/CROWDSAP=\s*([\d.]+)/.exec(header)[1]);
    expect(G.ADOPTED.hd209458.crowdsap.value).toBe(v);
  });

  test('every adopted value names its source', () => {
    const walk = (o, where) => {
      if (o && typeof o === 'object' && 'value' in o)
        expect({ where, ref: typeof o.ref }).toEqual({ where, ref: 'string' });
      else if (o && typeof o === 'object')
        for (const [k, v] of Object.entries(o)) walk(v, `${where}.${k}`);
    };
    walk(G.ADOPTED.hd209458, 'hd209458');
    walk(G.ADOPTED.kepler13, 'kepler13');
    for (const p of G.ADOPTED.kepler13.published)
      expect(p.ref).toMatch(/\d{4}/);
  });
});

// --- Synthetic recovery --------------------------------------------------------------

describe('science.js recovers what a synthetic light curve holds', () => {
  test('lightFraction: equal stars share equally; 2.5 magnitudes is a factor of ten', () => {
    expect(S.lightFraction(0)).toBeCloseTo(0.5, 12);
    expect(S.lightFraction(2.5)).toBeCloseTo(10 / 11, 12);
    expect(S.lightFraction(-2.5)).toBeCloseTo(1 / 11, 12);
  });

  test('a box transit: its epoch and its depth, within the stated error', () => {
    for (const seed of [1, 2, 3, 4, 5]) {
      const s = synthetic({ seed });
      const epoch = S.bestEpoch(s, { period: 3.5, duration: 0.14 });
      // A box's flat bottom is a plateau for the middle half of a longer
      // box: any center within (0.12 - 0.14 / 2) / 2 of the true one reads
      // the same depth, and noise picks among them. Within that, and a step.
      expect(Math.abs(epoch - 1.3)).toBeLessThan(
        (0.12 - 0.14 / 2) / 2 + 0.14 / 32 + 1e-9
      );
      const d = S.boxDepth(s, { period: 3.5, epoch, duration: 0.14 });
      expect(Math.abs(d.depth - 0.01)).toBeLessThan(3 * d.error);
      expect(d.cycles).toBe(8);
      expect(d.error).toBeGreaterThanOrEqual(d.whiteError);
    }
  });

  test('odd and even: alike for a planet, told apart for an alternating binary', () => {
    const planet = synthetic({ seed: 7 });
    const at = { period: 3.5, epoch: 1.3, duration: 0.14 };
    expect(S.oddEven(planet, at).sigmas).toBeLessThan(3);
    const binary = synthetic({ seed: 7, alternate: 0.3 });
    const oe = S.oddEven(binary, at);
    expect(oe.sigmas).toBeGreaterThan(5);
    expect(oe.odd.depth / oe.even.depth).toBeCloseTo(1.3, 1);
  });

  test('half an orbit later: nothing for a planet, a dip for a second star', () => {
    const at = { period: 3.5, epoch: 1.3, duration: 0.14 };
    const planet = S.secondary(synthetic({ seed: 9 }), at);
    expect(Math.abs(planet.depth)).toBeLessThan(3 * planet.error);
    const star = S.secondary(synthetic({ seed: 9, second: 0.004 }), at);
    expect(star.depth / star.error).toBeGreaterThan(10);
    expect(star.depth).toBeCloseTo(0.004, 3);
  });

  test('correlated noise makes the depth less certain, not more', () => {
    // A slow wobble with a period near the transit's length: red noise.
    const s = synthetic({ seed: 11, noise: 0.0005 });
    const red = {
      ...s,
      y: s.y.map((v, i) => v + 0.001 * Math.sin(s.t[i] * 40)),
    };
    const at = { period: 3.5, epoch: 1.3, duration: 0.14 };
    const white = S.boxDepth(s, at);
    const wobbly = S.boxDepth(red, at);
    expect(wobbly.error).toBeGreaterThan(white.error * 1.5);
    expect(wobbly.whiteError).toBeLessThan(wobbly.error);
  });

  test('the series a view shows leaves out masked and non-finite rows', () => {
    const view = {
      axes: { x: 'time', y: 'flux' },
      columns: [
        { id: 'time', values: [1, 2, 3, 4] },
        { id: 'flux', values: [1, NaN, 0.99, 1] },
        {
          id: 'err',
          role: 'uncertainty',
          of: 'flux',
          values: [0.1, 0.1, 0.1, 0.1],
        },
      ],
      masks: [{ rows: [3] }],
    };
    expect(S.seriesOf(view)).toEqual({
      t: [1, 3],
      y: [1, 0.99],
      dy: [0.1, 0.1],
    });
  });
});

// --- Published values -------------------------------------------------------------

describe('the reference run against the literature', () => {
  let run;
  let key;
  const at = (guide, step, p = 'advanced') =>
    key.find(r => r.guide === guide && r.step === step && r.path === p);
  beforeAll(async () => {
    // In Node itself: the fits run ten times slower in Jest's sandbox.
    const out = JSON.parse(
      execFileSync(
        process.execPath,
        [path.join(REPO, 'tools/exoplanet-reference.mjs'), '--json'],
        { cwd: REPO, encoding: 'utf8', maxBuffer: 1 << 26 }
      )
    );
    key = out.key;
    run = { ...out.run, observations: await R.openTargets(G.TARGETS) };
  }, 120_000);

  test('the committed answer key is what the reference run gives', () => {
    // To a part in ten thousand: the fits' last digits may move with the
    // engine's floating point, and the key is printed to six.
    expect(EXOPLANET_KEY).toHaveLength(key.length);
    key.forEach((row, i) => {
      const { expected, ...rest } = C.rounded(row);
      const { expected: committed, ...kept } = EXOPLANET_KEY[i];
      expect(kept).toEqual(JSON.parse(JSON.stringify(rest)));
      if (typeof expected === 'number')
        expect(Math.abs(committed - expected)).toBeLessThanOrEqual(
          1e-4 * Math.abs(expected)
        );
      else expect(committed).toBe(expected);
    });
  });

  test('every check a guide asks for can be passed by following its steps', () => {
    const failing = key.filter(r => r.passes === false);
    expect(failing).toEqual([]);
    const unanswerable = key.filter(
      r =>
        (r.kind === 'answer' && r.expected === null) ||
        (r.kind === 'choose' &&
          r.expected === null &&
          r.step.startsWith('predict') === false)
    );
    expect(unanswerable).toEqual([]);
  });

  test('the observations are the ones the guides name', () => {
    for (const [id, T] of Object.entries(G.TARGETS))
      expect(run.observations[id].id).toBe(T.observation);
  });

  test('HD 209458: 23 pixels summed, and 1288 cadences flagged', () => {
    expect(at('exo-star', 'aperture').expected).toBe(23);
    expect(at('exo-star', 'quality').expected).toBe(1288);
  });

  test("Kepler-13: A's share from the catalog is within 0.02 of CROWDSAP", () => {
    const share = at('exo-star', 'share').expected;
    const crowd = at('exo-star', 'crowdsap').expected;
    expect(crowd).toBeCloseTo(0.5492385, 7);
    expect(Math.abs(share - crowd)).toBeLessThan(0.02);
    expect(share).toBeGreaterThan(crowd);
  });

  test('the box search finds the period within 2 minutes of Stassun et al. 2017', () => {
    expect(at('exo-find', 'minutes-off').expected).toBeLessThan(2);
  });

  test("the fit's k is within 3 sigma of Torres et al. 2008's 0.12086", () => {
    const fit = run.fits[0];
    const k = fit.parameters.find(p => p.name === 'k');
    const sigma = k.sigmaScaled ?? k.sigma;
    expect(Math.abs(k.value - 0.12086)).toBeLessThan(3 * sigma);
  });

  test("Rp with Stassun's star is within 3 sigma of their 1.39 +- 0.02 RJ", () => {
    const rp = run.fits[1].derived.find(d => d.name === 'Rp');
    const sigma = Math.hypot(rp.sigmaScaled ?? rp.sigma, 0.02);
    expect(Math.abs(rp.value - 1.39)).toBeLessThan(3 * sigma);
    // The star's uncertainty is carried: Rp's sigma is at least the 1.7% of
    // R*'s.
    expect(rp.sigma / rp.value).toBeGreaterThanOrEqual(0.02 / 1.19 - 1e-9);
  });

  test('the correlation the data cannot break is b with a/R*', () => {
    expect(at('exo-fit', 'pair').expected).toBe('b-aRs');
    const fit = run.fits[0];
    const b = fit.free.indexOf('b');
    const a = fit.free.indexOf('aRs');
    expect(fit.correlation[b][a]).toBeLessThan(-0.9);
  });

  test('SAP over PDCSAP depth is within 0.035 of CROWDSAP (2 sigma of the ratio)', () => {
    expect(
      Math.abs(at('exo-dilution', 'ratio').expected - 0.5492385)
    ).toBeLessThan(0.035);
  });

  test("Kepler-13's diluted SAP fit is within 3 sigma of Esteves et al. 2015's k", () => {
    const k = run.fits[3].parameters.find(p => p.name === 'k');
    expect(Math.abs(k.value - 0.087373)).toBeLessThan(
      3 * (k.sigmaScaled ?? k.sigma)
    );
    // And the undiluted fit is the diluted one shrunk by about sqrt(CROWDSAP).
    const raw = run.fits[2].parameters.find(p => p.name === 'k');
    expect(raw.value / k.value).toBeCloseTo(Math.sqrt(0.5492385), 1);
  });

  test('a host B would need a bigger planet than A', () => {
    const kB = at('exo-dilution', 'if-b').expected;
    expect(kB).toBeGreaterThan(0.087373);
    expect(kB).toBeLessThan(0.12);
  });

  test("HD 209458's transits pass both binary tests", () => {
    expect(at('exo-planet', 'odd-even').expected).toBe('equal');
    expect(at('exo-planet', 'secondary').expected).toBe('none');
  });

  test("the simulation's k is within 0.005 of the fitted one", () => {
    expect(
      Math.abs(
        at('exo-planet', 'simulation').expected -
          at('exo-fit', 'ratio').expected
      )
    ).toBeLessThan(0.005);
  });
});

describe('exo-dilution and exo-planet: no word names the answer or its rule before the attempt', () => {
  const both = k => [EN_GUIDES[k], ES_GUIDES[k]];

  test('the prediction of the two depths offers shallower, deeper and the same, and no option names CROWDSAP or a factor', () => {
    for (const o of ['same', 'crowdsap', 'double'])
      for (const text of both(`gd.exo-dilution.predict-ratio.opt.${o}`))
        expect(text).not.toMatch(/CROWDSAP|factor|doble|twice|×|÷/i);
    // The title does not say which way, and nothing before the prediction
    // says what the corrected light curve does to the dip.
    for (const k of [
      'gd.exo-dilution.predict-ratio.title',
      'gd.exo-dilution.intro.text',
      'gd.exo-dilution.open-pdcsap.text',
    ])
      for (const text of both(k))
        expect(text).not.toMatch(
          /shallow|hides|menos profund|oculta|subtract|resta/i
        );
  });

  test('the ratio, the dilution and the planet’s tests: an ok or a miss states no rule before the step that asks for it', () => {
    for (const text of both('gd.exo-dilution.ratio.ok')) {
      expect(text).toMatch(/0[.,]549/);
      expect(text).not.toMatch(
        /CROWDSAP|÷|close to|cerca de|deepens|más profunda/
      );
    }
    for (const text of both('gd.exo-dilution.dilute.no'))
      expect(text).not.toMatch(/one minus|uno menos|1 ?[-−]/i);
    // The panels print no threshold: the question states it, the reader applies it.
    expect(Object.keys(EN_GUIDES)).not.toContain('gd.show.sigmas');
    for (const k of ['gd.exo-planet.odd-even.no', 'gd.exo-planet.secondary.no'])
      for (const text of both(k))
        expect(text).not.toMatch(/\bwith 3\b|con 3\b/);
  });

  test('the steps graded against the page’s own numbers say so, in both languages', () => {
    for (const k of [
      'gd.exo-dilution.vet-tests.text',
      'gd.exo-dilution.vet-upper.text',
    ])
      for (const text of both(k))
        expect(text).toMatch(/measurement of yours|medida tuya/);
    for (const text of both('gd.exo-dilution.vet-blind.text'))
      expect(text).toMatch(/page’s numbers|números de la página/);
  });

  test('the two tests the page computes are said to be the page’s, because the Observatory has no tool for them, and the prerequisite is on the intro', () => {
    // A vetting result a `do` check could read would need a measurement tool
    // that makes one; none does, so the odd/even and secondary steps stay
    // choices graded from science.js, and no kind of check reads one.
    const reads = ['opened', 'folded', 'measured', 'fitted', 'changed'];
    const src = readFileSync(
      path.join(REPO, 'js/observatory/guides/core.js'),
      'utf8'
    );
    for (const kind of reads) expect(src).toContain(`'${kind}'`);
    expect(src).not.toMatch(/oddEven|odd-even|secondary|vetting/);
    for (const k of [
      'gd.exo-planet.odd-even.text',
      'gd.exo-planet.secondary.text',
    ])
      for (const text of both(k))
        expect(text).toMatch(
          /Observatory’s measurement tools|herramientas de medida del Observatorio/
        );
    for (const text of both('gd.exo-planet.intro.text'))
      expect(text).toMatch(/Investigation 3|investigación 3/);
    // Neither the intro nor the summary says what gives a binary away
    // before the reader predicts it.
    for (const k of ['gd.exo-planet.intro.text', 'gd.exo-planet.summary'])
      for (const text of both(k))
        expect(text).not.toMatch(
          /odd|even|half an orbit|impares|pares|media órbita/i
        );
  });

  test('the mass options are of one length and one kind of detail, so the right one is not the longest', () => {
    for (const lang of [EN_GUIDES, ES_GUIDES]) {
      const n = ['transit', 'rv', 'depth'].map(
        o => lang[`gd.exo-planet.mass.opt.${o}`].length
      );
      expect(Math.max(...n) / Math.min(...n)).toBeLessThan(1.25);
      expect(n[1]).toBeLessThanOrEqual(Math.min(...n) * 1.1);
    }
  });

  test('the published values are shown with the reader’s own diluted k on top, and a missing fit says nothing', () => {
    const h = { t: id => id, fmt: v => (Number.isFinite(v) ? String(v) : '—') };
    const rows = k =>
      G.SHOWS.published.rows(
        {
          quantity: (id, name) =>
            id === 'fit-diluted' && name === 'k' ? k : null,
        },
        {},
        h
      );
    expect(rows(0.0854)[0]).toEqual(['gd.show.yourFit', '0.0854']);
    expect(rows(null)[0]).toEqual(['gd.show.yourFit', '—']);
    expect(rows(0.0854).length).toBe(1 + G.ADOPTED.kepler13.published.length);
  });
});

// --- The runner -----------------------------------------------------------------------

describe('the runner', () => {
  test('a typed answer: a point or a comma, and nothing else', () => {
    expect(C.parseAnswer('0.5')).toBe(0.5);
    expect(C.parseAnswer(' 0,558 ')).toBe(0.558);
    expect(C.parseAnswer('3.52e0')).toBe(3.52);
    expect(C.parseAnswer('')).toBeNull();
    expect(C.parseAnswer('about 3')).toBeNull();
    expect(C.parseAnswer('1.2.3')).toBeNull();
    expect(C.answerMatches(0.119, 0.119262, 0.001)).toBe(true);
    expect(C.answerMatches(0.121, 0.119262, 0.001)).toBe(false);
    expect(C.answerMatches(1288, 1288, 0)).toBe(true);
  });

  const hd = { id: G.TARGETS.hd209458.observation };
  test('opened and folded', () => {
    const opened = { kind: 'opened', target: 'hd209458' };
    expect(evaluate(opened, { source: hd }).ok).toBe(true);
    expect(evaluate(opened, { source: { id: 'other' } }).why).toBe('notOpened');
    const folded = { kind: 'folded', target: 'hd209458', period: [3.51, 3.54] };
    expect(evaluate(folded, { source: hd, changes: [] }).why).toBe('noFold');
    expect(
      evaluate(folded, {
        source: hd,
        changes: [{ op: 'fold', period: 1.76 }],
      }).why
    ).toBe('foldPeriod');
    expect(
      evaluate(folded, {
        source: hd,
        changes: [{ op: 'fold', period: 3.524 }],
      }).ok
    ).toBe(true);
    // Any fold made so far counts, so a later fold at half the period does not
    // undo the one at the period: each of the three folds of exo-find passes.
    const folds = [3.524, 1.762, 7.048].map(period => ({ op: 'fold', period }));
    for (const [id, period] of [
      ['fold', 3.524],
      ['fold-half', 1.762],
      ['fold-twice', 7.048],
    ]) {
      const check = G.GUIDES.find(g => g.id === 'exo-find').steps.find(
        x => x.id === id
      ).check;
      const got = evaluate(check, { source: hd, changes: folds });
      expect({ id, ok: got.ok, value: got.value }).toEqual({
        id,
        ok: true,
        value: period,
      });
      // And a fold at the other periods alone does not.
      const others = folds.filter(f => f.period !== period);
      expect(evaluate(check, { source: hd, changes: others }).why).toBe(
        'foldPeriod'
      );
    }
  });

  test('the box search: any range that holds the dip’s period passes, and one that leaves it out peaks on a harmonic, which the step’s miss message names a group of settings for', async () => {
    const K = await import('../tools/guides/reference-kit.mjs');
    const hdLc = (await R.openTargets(G.TARGETS)).hd209458;
    const search = G.GUIDES.find(g => g.id === 'exo-find').steps.find(
      x => x.id === 'search'
    );
    const defaults = K.boxDefaults(C.seriesOf(hdLc).t);
    const tried = async params => {
      const node = await K.measure(hdLc, 'box', { ...defaults, ...params });
      return evaluate(search.check, { source: hdLc, nodes: [node] });
    };
    // Defensible, different settings.
    for (const params of [
      {},
      { minPeriod: 1, maxPeriod: 10 },
      { minPeriod: 2, maxPeriod: 6 },
      { minPeriod: 1, maxPeriod: 14 },
    ])
      expect({ params, ok: (await tried(params)).ok }).toEqual({
        params,
        ok: true,
      });
    // A range below the period peaks at half of it, one above it at twice.
    for (const params of [
      { minPeriod: 0.5, maxPeriod: 2 },
      { minPeriod: 5, maxPeriod: 10 },
    ]) {
      const got = await tried(params);
      expect({ params, ok: got.ok, why: got.why }).toEqual({
        params,
        ok: false,
        why: 'outside',
      });
      // The instructor's note quotes these: about half and about twice.
      const factor = params.maxPeriod === 2 ? 0.5 : 2;
      expect(
        Math.abs(got.vars.value / G.ADOPTED.hd209458.period.value - factor)
      ).toBeLessThan(0.005);
    }
    // The miss is authored: it names the two groups, and no period.
    for (const words of [EN_GUIDES, ES_GUIDES]) {
      const no = words['gd.exo-find.search.no'];
      expect(no).not.toMatch(/\d/);
    }
    expect(EN_GUIDES['gd.exo-find.search.no']).toMatch(/range/);
    expect(EN_GUIDES['gd.exo-find.search.no']).toMatch(/durations/);
    expect(ES_GUIDES['gd.exo-find.search.no']).toMatch(/intervalo/);
    expect(ES_GUIDES['gd.exo-find.search.no']).toMatch(/duraciones/);
  }, 60_000);

  test('the share of the sector the quality flags removed: the right band, and the slip of dividing by the points', () => {
    const pack = { masks: [{ column: 'QUALITY', dropped: 1288 }] };
    const at = n => ({
      pack: () => pack,
      series: () => ({ t: new Array(n).fill(0) }),
    });
    // 1,882 points of ten cadences each: 1288 of about 20,100 is 6 percent.
    expect(G.CORRECT.flaggedShare(at(1882))).toBe('few');
    // The same count over the points alone would read as most of the sector.
    expect(1288 / 1882).toBeGreaterThan(0.5);
    expect(G.CORRECT.flaggedShare(at(1000))).toBe('third');
    expect(G.CORRECT.flaggedShare(at(100000))).toBe('tiny');
    expect(
      G.CORRECT.flaggedShare({ pack: () => null, series: () => null })
    ).toBe(null);
  });

  test('measured: the tool, its settings, the observation, and the value', () => {
    const check = G.GUIDES[0].steps.find(s => s.id === 'aperture').check;
    const node = (over = {}) => ({
      tool: 'aperture',
      status: 'current',
      params: { mode: 'bits', bit: 2 },
      input: { observation: G.TARGETS['hd209458-aperture'].observation },
      quantities: [{ id: 'count', value: 23 }],
      ...over,
    });
    expect(evaluate(check, { nodes: [node()] }).ok).toBe(true);
    expect(
      evaluate(check, {
        nodes: [node({ params: { mode: 'bits', bit: 4 } })],
      }).why
    ).toBe('noMeasurement');
    expect(evaluate(check, { nodes: [node({ status: 'stale' })] }).why).toBe(
      'noMeasurement'
    );
    expect(
      evaluate(check, {
        nodes: [node({ quantities: [{ id: 'count', value: 35 }] })],
      }).why
    ).toBe('outside');
  });

  test('fitted: the settings, what it left free and the data it used, then the value', () => {
    const guide = G.GUIDES.find(x => x.id === 'exo-fit');
    const choose = guide.steps.find(s => s.id === 'choose-fit').check;
    const radius = guide.steps.find(s => s.id === 'star-radius').check;
    const names = ['t0', 'P', 'k', 'aRs', 'b', 'q1', 'q2'];
    const doc = (settings, { fixed = [], span = 27.9, k = 0.119 } = {}) => ({
      data: { observation: hd.id, rows: 1882, used: 1882, span },
      settings,
      parameters: Object.fromEntries(
        names.map(n => [
          n,
          fixed.includes(n)
            ? { mode: 'fixed', value: 0.3 }
            : { mode: 'fitted' },
        ])
      ),
      results: {
        fit: {
          parameters: [{ name: 'k', value: k }],
          derived: [{ name: 'Rp', value: 1.38 }],
        },
      },
    });
    const why = (check, ...fits) => evaluate(check, { fits });
    expect(why(choose).why).toBe('noFit');
    expect(why(choose, doc({ dilution: 0.1 })).why).toBe('fitSettings');
    // Any defensible choice passes: every parameter free, or the limb darkening held.
    expect(why(choose, doc({ dilution: 0 })).ok).toBe(true);
    expect(why(choose, doc({ dilution: 0 }, { fixed: ['q1', 'q2'] })).ok).toBe(
      true
    );
    expect(why(choose, doc({ dilution: 0 }, { fixed: ['b'] })).ok).toBe(true);
    // Too few free: the radius ratio or the epoch held, or fewer than four left.
    for (const fixed of [['k'], ['t0'], ['q1', 'q2', 'b', 'aRs']])
      expect(why(choose, doc({ dilution: 0 }, { fixed })).why).toBe(
        'fitTooFew'
      );
    // A window of less than two orbits, and a value outside the range.
    expect(why(choose, doc({ dilution: 0 }, { span: 3.4 })).why).toBe(
      'fitWindow'
    );
    expect(why(choose, doc({ dilution: 0 }, { k: 0.2 })).why).toBe('outside');
    // A later fit that passes counts, whatever an earlier one was.
    expect(
      why(choose, doc({ dilution: 0 }, { span: 3.4 }), doc({ dilution: 0 })).ok
    ).toBe(true);
    // The star's radius: either published radius, with that source's own sigma.
    const star = (value, sigma) =>
      doc({ dilution: 0, stellarRadius: { value, sigma } });
    expect(why(radius, star(1.19, 0.02)).ok).toBe(true);
    expect(why(radius, star(1.155, 0.015)).ok).toBe(true);
    expect(why(radius, star(1.155, 0.02)).why).toBe('fitSettings');
    expect(why(radius, star(1.3, 0.02)).why).toBe('fitSettings');
    expect(why(radius, doc({ dilution: 0 })).why).toBe('fitSettings');
  });

  test('a record made before the revision: the answers to retired steps stay, with their old meaning', async () => {
    const { KEY_GUIDES } = await import('../js/names.js');
    const old = {
      'exo-fit': {
        v: '1.0.0',
        path: 'advanced',
        at: 0,
        record: {
          fit: { passed: true, value: 0.11926 },
          ratio: { value: 0.119, ok: true, shown: false },
          radius: { passed: true, value: 1.38 },
          torres: { value: 1.34, ok: true, shown: false },
          density: { value: 1.3, ok: true, shown: false },
        },
      },
    };
    globalThis.localStorage.setItem(KEY_GUIDES, JSON.stringify(old));
    const root = globalThis.document.createElement('details');
    root.open = true;
    const main = globalThis.document.createElement('main');
    main.append(root);
    globalThis.document.body.append(main);
    const messages = {};
    const run = { observations: await R.openTargets(G.TARGETS) };
    const panel = P.mountGuidePanel(root, {
      t: (id, vars) =>
        (messages[id] ?? id).replace(/\{(\w+)\}/g, (w, k) =>
          vars && k in vars ? vars[k] : w
        ),
      number: v => String(v),
      registerMessages: parts => Object.assign(messages, parts.en),
      language: () => 'en',
      open: () => {},
      status: () => {},
      state: {
        source: run.observations.hd209458,
        history: { changes: () => [] },
        fits: [],
      },
      openFixture: async () => run.observations.hd209458,
      lightCurveObservation: async () => null,
      nodes: async () => [],
      showPanel: async () => true,
    });
    await panel.ready;
    root.querySelector('#gdGuide').value = 'exo-fit';
    root.querySelector('#gdPath').value = 'advanced';
    root.querySelector('#gdStart').click();
    const snap = panel.snapshot();
    // The steps the guide still has keep their answers, as they were.
    expect(snap.record.ratio).toEqual(old['exo-fit'].record.ratio);
    expect(snap.record.density).toEqual(old['exo-fit'].record.density);
    // The retired steps' answers are kept apart, never read as an answer to a successor.
    expect(Object.keys(snap.earlier).sort()).toEqual([
      'fit',
      'radius',
      'torres',
    ]);
    for (const id of ['choose-fit', 'star-radius', 'whose-star'])
      expect(snap.record[id]).toBeUndefined();
    const saved = JSON.parse(globalThis.localStorage.getItem(KEY_GUIDES));
    expect(saved['exo-fit'].earlier.torres).toEqual(
      old['exo-fit'].record.torres
    );
    // Each retired step names its successor and what it asked, in both languages.
    for (const [id, r] of Object.entries(
      G.GUIDES.find(x => x.id === 'exo-fit').retired
    ))
      expect({ id, to: typeof r.to, es: typeof r.was.es }).toEqual({
        id,
        to: 'string',
        es: 'string',
      });
    main.remove();
    globalThis.localStorage.removeItem(KEY_GUIDES);
  }, 30_000);

  test('a guide walked in the page: an answer checked, a prediction kept', async () => {
    const root = globalThis.document.createElement('details');
    root.open = true;
    const main = globalThis.document.createElement('main');
    main.append(root);
    globalThis.document.body.append(main);
    const messages = {};
    const run = { observations: await R.openTargets(G.TARGETS) };
    const said = [];
    const panel = P.mountGuidePanel(root, {
      t: (id, vars) =>
        (messages[id] ?? id).replace(/\{(\w+)\}/g, (w, k) =>
          vars && k in vars ? vars[k] : w
        ),
      number: v => String(v),
      registerMessages: parts => Object.assign(messages, parts.en),
      language: () => 'en',
      open: () => {},
      status: text => said.push(text),
      state: {
        source: run.observations.hd209458,
        history: { changes: () => [] },
        fits: [],
      },
      openFixture: async () => run.observations.hd209458,
      lightCurveObservation: async () => null,
      nodes: async () => [],
      showPanel: async () => true,
    });
    await panel.ready;
    expect(root.querySelector('#gdSuite').value).toBe('exoplanet');
    root.querySelector('#gdGuide').value = 'exo-star';
    root.querySelector('#gdPath').value = 'intro';
    root.querySelector('#gdStart').click();
    expect(root.querySelector('#gdStepTitle').textContent).toMatch(
      /^Step 1 of 11/
    );
    const next = () => root.querySelector('#gdNext').click();
    next();
    // Step 2 is open-the-light-curve: it is already open, so a check passes.
    root.querySelector('#gdCheck').click();
    await new Promise(r => globalThis.setTimeout(r, 0));
    expect(panel.snapshot().record.open.passed).toBe(true);
    next();
    // Step 3: the quality flags. A wrong answer first, then the right one.
    root.querySelector('#gdAnswer').value = '12';
    root.querySelector('#gdCheck').click();
    await new Promise(r => globalThis.setTimeout(r, 0));
    expect(panel.snapshot().record.quality.ok).toBe(false);
    expect(root.querySelector('#gdReveal')).not.toBeNull();
    root.querySelector('#gdAnswer').value = '1288';
    root.querySelector('#gdCheck').click();
    await new Promise(r => globalThis.setTimeout(r, 0));
    expect(panel.snapshot().record.quality).toEqual({
      value: 1288,
      ok: true,
      shown: false,
    });
    next();
    // Step 4: the share of the sector the flags removed, a choice graded from
    // the pack's own record: the slip of dividing by the points is refused.
    const settle = () => new Promise(r => globalThis.setTimeout(r, 0));
    const pick = async id => {
      root.querySelector(`input[value="${id}"]`).checked = true;
      root.querySelector('#gdCheck').click();
      await settle();
    };
    await pick('most');
    expect(panel.snapshot().record['quality-share'].ok).toBe(false);
    expect(said.at(-1)).toBe(EN_GUIDES['gd.exo-star.quality-share.no']);
    await pick('few');
    expect(panel.snapshot().record['quality-share'].ok).toBe(true);
    next();
    // Step 5: could dropped cadences fake a dip?
    await pick('lower');
    expect(panel.snapshot().record['quality-fake'].ok).toBe(false);
    await pick('gap');
    expect(panel.snapshot().record['quality-fake'].ok).toBe(true);
    next();
    // Step 6: no measurement yet. The miss is the step's own: it says where to
    // look, in words, and gives no value.
    root.querySelector('#gdCheck').click();
    await settle();
    expect(said.at(-1)).toBe(EN_GUIDES['gd.exo-star.aperture.no']);
    expect(said.at(-1)).not.toMatch(/\b23\b/);
    next();
    // Step 7: a prediction is recorded, whatever it is.
    await pick('most');
    expect(panel.snapshot().record['predict-share']).toEqual({
      choice: 'most',
      ok: null,
    });
    expect(said.at(-1)).toBe(EN_GUIDES['gd.check.recorded']);
    next();
    // Step 8: the share, and what was predicted beside it.
    root.querySelector('#gdAnswer').value = '0.5584';
    root.querySelector('#gdCheck').click();
    await settle();
    expect(panel.snapshot().record.share.ok).toBe(true);
    expect(said.at(-1)).toBe(
      `${EN_GUIDES['gd.exo-star.share.ok'].replace('{value}', '0.5584')} ` +
        'You chose “Most of it, over 80 percent”; your result is 0.5584.'
    );
    // A guess is not read back as a result: a wrong share gets the step's `no`,
    // which names the slips and shows no arithmetic.
    root.querySelector('#gdAnswer').value = '0.9';
    root.querySelector('#gdCheck').click();
    await settle();
    expect(said.at(-1)).toBe(EN_GUIDES['gd.exo-star.share.no']);
    expect(said.at(-1)).not.toMatch(/10\^|÷|0\.2546/);
    // The wrap panel shows the prediction beside the catalog's share.
    next();
    next();
    next();
    await new Promise(r => globalThis.setTimeout(r, 100));
    expect(root.querySelector('#gdShow').textContent).toContain(
      'Most of it, over 80 percent'
    );
    main.remove();
  }, 30_000);
});

describe('the prediction link in exo-find', () => {
  test('the wrap step shows the reader’s estimate beside the transits in their own fold; a missed search says which group of settings to revisit', async () => {
    const root = globalThis.document.createElement('details');
    root.open = true;
    const main = globalThis.document.createElement('main');
    main.append(root);
    globalThis.document.body.append(main);
    const messages = {};
    const run = { observations: await R.openTargets(G.TARGETS) };
    const said = [];
    const panel = P.mountGuidePanel(root, {
      t: (id, vars) =>
        (messages[id] ?? id).replace(/\{(\w+)\}/g, (w, k) =>
          vars && k in vars ? vars[k] : w
        ),
      number: v => String(v),
      registerMessages: parts => Object.assign(messages, parts.en),
      language: () => 'en',
      open: () => {},
      status: text => said.push(text),
      state: {
        source: run.observations.hd209458,
        history: { changes: () => [{ op: 'fold', period: 3.524 }] },
        fits: [],
      },
      openFixture: async () => run.observations.hd209458,
      lightCurveObservation: async () => null,
      // A search over a range that leaves the dip's period out: it peaks at
      // twice the period.
      nodes: async () => [
        {
          tool: 'box',
          status: 'current',
          input: { observation: run.observations.hd209458.id },
          params: {},
          quantities: [{ id: 'period', value: 7.0468 }],
        },
      ],
      showPanel: async () => true,
    });
    await panel.ready;
    const settle = () => new Promise(r => globalThis.setTimeout(r, 100));
    root.querySelector('#gdGuide').value = 'exo-find';
    root.querySelector('#gdPath').value = 'intro';
    root.querySelector('#gdStart').click();
    root.querySelector('#gdNext').click();
    expect(panel.snapshot().step).toBe('predict-by-eye');
    // The light curve is opened for the estimate, and nothing states the
    // period or the span before it.
    expect(root.querySelector('#gdGo')).not.toBeNull();
    for (const k of [
      'gd.exo-find.intro.text',
      'gd.exo-find.predict-by-eye.text',
    ])
      expect(EN_GUIDES[k]).not.toMatch(/28|3\.5|three and a half/);
    root.querySelector('input[value="seven"]').checked = true;
    root.querySelector('#gdCheck').click();
    await settle();
    expect(panel.snapshot().record['predict-by-eye']).toEqual({
      choice: 'seven',
      ok: null,
    });
    root.querySelector('#gdNext').click();
    // The search peaked at twice the period: the miss names the settings.
    root.querySelector('#gdCheck').click();
    await settle();
    expect(said.at(-1)).toBe(EN_GUIDES['gd.exo-find.search.no']);
    for (let i = 0; i < 5; i++) root.querySelector('#gdNext').click();
    expect(panel.snapshot().step).toBe('wrap');
    await settle();
    const rows = [...root.querySelectorAll('#gdShow dt, #gdShow dd')].map(
      n => n.textContent
    );
    expect(rows.slice(0, 4)).toEqual([
      EN_GUIDES['gd.show.yourCount'],
      EN_GUIDES['gd.exo-find.predict-by-eye.opt.seven'],
      EN_GUIDES['gd.show.count'],
      '8',
    ]);
    main.remove();
  }, 30_000);
});

describe('the prediction link in exo-planet', () => {
  test('the prediction of what gives a binary away comes back in the wrap panel beside what the two tests found; the tests are choices read from the panel, and a wrong turn is answered in words with no value', async () => {
    const root = globalThis.document.createElement('details');
    root.open = true;
    const main = globalThis.document.createElement('main');
    main.append(root);
    globalThis.document.body.append(main);
    const messages = {};
    const run = { observations: await R.openTargets(G.TARGETS) };
    const said = [];
    const panel = P.mountGuidePanel(root, {
      t: (id, vars) =>
        (messages[id] ?? id).replace(/\{(\w+)\}/g, (w, k) =>
          vars && k in vars ? vars[k] : w
        ),
      number: v => String(v),
      registerMessages: parts => Object.assign(messages, parts.en),
      language: () => 'en',
      open: () => {},
      status: text => said.push(text),
      state: {
        source: run.observations.hd209458,
        history: { changes: () => [] },
        fits: [],
      },
      openFixture: async () => run.observations.hd209458,
      lightCurveObservation: async () => null,
      nodes: async () => [],
      showPanel: async () => true,
    });
    await panel.ready;
    const settle = () => new Promise(r => globalThis.setTimeout(r, 50));
    const pick = async id => {
      root.querySelector(`input[value="${id}"]`).checked = true;
      root.querySelector('#gdCheck').click();
      await settle();
    };
    const next = () => root.querySelector('#gdNext').click();
    root.querySelector('#gdGuide').value = 'exo-planet';
    root.querySelector('#gdPath').value = 'intro';
    root.querySelector('#gdStart').click();
    next();
    expect(panel.snapshot().step).toBe('predict-binary');
    await pick('alternate');
    expect(panel.snapshot().record['predict-binary']).toEqual({
      choice: 'alternate',
      ok: null,
    });
    next();
    next();
    // The odd and even depths: the panel prints them and what they come to,
    // and no threshold.
    expect(panel.snapshot().step).toBe('odd-even');
    await settle();
    const shown = () =>
      [...root.querySelectorAll('#gdShow dt, #gdShow dd')].map(
        n => n.textContent
      );
    expect(shown().join(' ')).not.toMatch(/it takes/);
    // The wrong turn: a gap read without its uncertainty. The miss says what
    // counts and gives no value.
    await pick('different');
    expect(panel.snapshot().record['odd-even'].ok).toBe(false);
    expect(said.at(-1)).toBe(EN_GUIDES['gd.exo-planet.odd-even.no']);
    expect(said.at(-1)).not.toMatch(/\d/);
    await pick('equal');
    expect(panel.snapshot().record['odd-even'].ok).toBe(true);
    next();
    await pick('dip');
    expect(panel.snapshot().record.secondary.ok).toBe(false);
    expect(said.at(-1)).toBe(EN_GUIDES['gd.exo-planet.secondary.no']);
    await pick('none');
    expect(panel.snapshot().record.secondary.ok).toBe(true);
    // A choice step carries no link of its own (it would read back "{value}"):
    // the prediction is read back in the wrap panel.
    expect(said.at(-1)).not.toMatch(/\{value\}|You chose/);
    for (let i = 0; i < 3; i++) next();
    expect(panel.snapshot().step).toBe('wrap');
    await settle();
    const rows = shown();
    const r = G.transitOf(
      C.answerContext({
        evidence: () => null,
        observation: t => run.observations[t],
      }),
      'hd209458',
      G.periodOf('hd209458')
    );
    expect(rows.slice(0, 6)).toEqual([
      EN_GUIDES['gd.show.yourSign'],
      EN_GUIDES['gd.exo-planet.predict-binary.opt.alternate'],
      EN_GUIDES['gd.show.vettedOdd'],
      String(Number(r.oddEven.sigmas.toPrecision(6))),
      EN_GUIDES['gd.show.vettedSecondary'],
      String(Number((r.secondary.depth / r.secondary.error).toPrecision(6))),
    ]);
    main.remove();
  }, 30_000);
});
