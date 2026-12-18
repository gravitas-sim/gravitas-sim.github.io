/**
 * @jest-environment jsdom
 */
// =============================================================================
// Deeper steps after the prediction they would give away, and held panels that
// still draw
// -----------------------------------------------------------------------------
// Three deeper steps came before a prediction whose answer they work out; each
// now follows it (order only: no id, answer or task changed, so no `retired`
// entry). The later coverage predictions of What Does ± Claim? and the line
// prediction of When the Method Must Refuse keep their answer rows off the panel
// (tests/predictionsHeld*.test.js); here each is also drawn, with more than one
// colour and element, so a held panel is never a blank one. The parabola
// prediction prints the line's reduced chi-square: that is the value the
// question compares with (read at `fit-the-line` and stated in the body of
// `refuse-or-report`), not the parabola's, which is the answer.
// =============================================================================

import { describe, test, expect, beforeAll } from '@jest/globals';
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { INVESTIGATIONS } from '../js/data/investigations.js';
import { withAllDepths } from '../js/investigations/depthAll.js';
import { lessonAt, DEPTHS } from '../js/investigations/depthPure.js';
import { allWidgets, whenWidgetsReady } from '../js/widgets.js';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
globalThis.fetch = async url => {
  const file = path.join(ROOT, String(url).split('?')[0].slice(1));
  if (!existsSync(file)) return { ok: false, status: 404 };
  const text = readFileSync(file, 'utf8');
  return {
    ok: true,
    status: 200,
    json: async () => JSON.parse(text),
    text: async () => text,
    headers: { get: () => null },
  };
};

const lessonOf = id => withAllDepths(INVESTIGATIONS.find(l => l.id === id));
const order = (id, depth) =>
  lessonAt(lessonOf(id), depth).steps.map(s => s.sid);
const before = (id, depth, a, b) => {
  const o = order(id, depth);
  return o.indexOf(a) < o.indexOf(b);
};

describe('a deeper step comes after the prediction it would give away', () => {
  test('What Is a Measurement?: the position with its error bar follows the true position, at every depth that has it', () => {
    for (const d of ['quantitative', 'advanced']) {
      const o = order('what-is-a-measurement', d);
      const at = o.indexOf('a-position-with-an-error-bar');
      for (const p of ['predict-more-marks', 'predict-the-truth'])
        expect(at).toBeGreaterThan(o.indexOf(p));
      expect(at).toBeGreaterThan(o.indexOf('reveal-the-truth'));
    }
  });

  test('Why Two Lines Become One: the slit steps follow the prediction and the step that reveals it', () => {
    const o = order('why-two-lines-become-one', 'advanced');
    for (const slit of ['light-through-the-slit', 'slit-and-throughput']) {
      expect(o.indexOf(slit)).toBeGreaterThan(
        o.indexOf('does-more-r-always-help')
      );
      expect(o.indexOf(slit)).toBeGreaterThan(o.indexOf('the-best-r'));
    }
    expect(o.indexOf('a-real-pair')).toBeGreaterThan(
      o.indexOf('slit-and-throughput')
    );
  });

  test('Signal, Noise and Exposure: the faint star’s read noise follows the prediction of which pairs are read-limited, and the question it would answer', () => {
    const adv = order('signal-noise-and-exposure', 'advanced');
    for (const s of ['which-pairs-are-read-limited', 'what-sets-the-regime'])
      expect(adv.indexOf('the-read-noise-role-faint')).toBeGreaterThan(
        adv.indexOf(s)
      );
    const q = order('signal-noise-and-exposure', 'quantitative');
    expect(q.indexOf('the-read-noise-role-faint')).toBeGreaterThan(
      q.indexOf('why-more-than-double')
    );
    // it is still a step of the quantitative depth, after the last core measure
    expect(q.indexOf('the-read-noise-role-faint')).toBeGreaterThan(
      q.indexOf('faintest-star')
    );
  });

  test('no depth lays a step before a core or deeper prediction that names its reading as the reveal', () => {
    for (const [id, step, pred] of [
      [
        'what-is-a-measurement',
        'a-position-with-an-error-bar',
        'predict-the-truth',
      ],
      [
        'why-two-lines-become-one',
        'slit-and-throughput',
        'does-more-r-always-help',
      ],
      [
        'signal-noise-and-exposure',
        'the-read-noise-role-faint',
        'which-pairs-are-read-limited',
      ],
    ])
      for (const d of DEPTHS)
        if (order(id, d).includes(step) && order(id, d).includes(pred))
          expect(before(id, d, pred, step)).toBe(true);
  });
});

describe('held panels keep their answer rows off and still draw', () => {
  let widgets;
  beforeAll(async () => {
    await whenWidgetsReady();
    widgets = new Map(allWidgets().map(w => [w.id, w]));
  }, 60000);

  const panel = (id, sid) => {
    const step = lessonOf(id).steps.find(s => s.sid === sid);
    const widget = widgets.get(step.tool.id);
    const values = {
      ...Object.fromEntries(widget.controls.map(c => [c.id, c.value])),
      ...(step.tool.start ?? step.tool.values),
    };
    return { widget, values, spec: step.tool };
  };
  const rows = (id, sid) => {
    const { widget, values, spec } = panel(id, sid);
    return widget
      .readout(values, undefined, spec)
      .map(r => `${r.label}: ${r.value}`)
      .join('\n');
  };
  /** Draw on a recording context: what was stroked, in how many colours, how many marks. */
  const drawn = (id, sid) => {
    const { widget, values, spec } = panel(id, sid);
    const log = { strokes: 0, arcs: 0, dashed: 0, colors: new Set() };
    const ctx = new Proxy(
      {},
      {
        get: (_t, key) => {
          if (key === 'setLineDash')
            return a => {
              if (a?.length) log.dashed += 1;
            };
          if (key === 'arc') return () => (log.arcs += 1);
          if (key === 'stroke') return () => (log.strokes += 1);
          if (key === 'measureText')
            return s => ({ width: String(s).length * 6 });
          if (typeof key === 'symbol' || key === 'then') return undefined;
          return () => undefined;
        },
        set: (_t, key, v) => {
          if (key === 'strokeStyle' || key === 'fillStyle')
            log.colors.add(String(v));
          return true;
        },
      }
    );
    widget.draw(
      {
        clientWidth: 420,
        width: 420,
        height: 300,
        style: {},
        getContext: () => ctx,
      },
      values,
      undefined,
      spec
    );
    return { ...log, colors: log.colors.size };
  };

  const CLAIM = 'what-does-plus-minus-claim';
  const REFUSE = 'when-the-method-must-refuse';

  test.each(['predict-the-biased-instrument', 'predict-the-upper-limit'])(
    '%s: no count, share or interval marked as a miss, and the bars and the truth are drawn',
    sid => {
      expect(rows(CLAIM, sid)).not.toMatch(
        /hold the truth|Coverage|Uncertainty/
      );
      const d = drawn(CLAIM, sid);
      expect(d.dashed).toBe(0);
      expect(d.strokes).toBeGreaterThan(20);
      expect(d.colors).toBeGreaterThan(2);
    }
  );

  test('predict-the-line: no slope, chi-square, reduced chi-square or p-value; the six points and the line are drawn; fit-the-line shows them', () => {
    const said = rows(REFUSE, 'predict-the-line');
    expect(said).not.toMatch(/Slope|Chi-square|Reduced|p-value/);
    expect(said).toMatch(/Points: 6/);
    const d = drawn(REFUSE, 'predict-the-line');
    expect(d.arcs).toBe(6);
    expect(d.colors).toBeGreaterThan(2);
    expect(rows(REFUSE, 'fit-the-line')).toMatch(/Reduced chi-square: 7\.64/);
  });

  test('predict-the-parabola prints the line’s reduced chi-square, which the question compares with, and none for the parabola', () => {
    const said = rows(REFUSE, 'predict-the-parabola');
    expect(said).toMatch(/Reduced chi-square: 7\.64/);
    const step = lessonOf(REFUSE).steps.find(
      s => s.sid === 'predict-the-parabola'
    );
    // the parabola's own value is the answer to a-model-that-fits and appears nowhere on this panel or in the options
    expect(said).not.toMatch(/0\.37/);
    expect(step.options.join(' ')).not.toMatch(/0\.37/);
    // the line's value was read one step earlier and is stated in the body of refuse-or-report
    const refuse = lessonOf(REFUSE).steps.find(
      s => s.sid === 'refuse-or-report'
    );
    expect(refuse.body).toMatch(/7\.6/);
  });
});
