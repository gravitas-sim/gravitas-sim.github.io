/**
 * @jest-environment jsdom
 */
// =============================================================================
// Predictions whose instrument does not hold the answer
// -----------------------------------------------------------------------------
// A prediction step asks for a number the instrument also prints. The step
// either opens the instrument where the answer is not (a single mark for "will
// five marks agree", the far pair for "what will the near pair do") or
// withholds the rows, the marks and the table series that give it, through the
// introduction and the prediction itself (tool.withhold, js/widgetCanvas.js),
// and the step that asks for the reading shows it again. Einstein Rings and
// Arcs, `predict-the-ring`, is the control that already did this with `rows`.
//
// Each case is rendered as the lesson renders it: the step's tool spec handed
// to the instrument's readout, its table and its drawing, as the panel does
// (js/investigations.js paintTool), then read as the accessibility tree reads
// it: the rows, and the table that is the canvas's text.
// =============================================================================

import { describe, test, expect } from '@jest/globals';
// The shared modules first: Jest's VM loses a module several imports link at once.
import '../js/kernels/ttv/index.js';
import { INVESTIGATIONS } from '../js/data/investigations.js';
import { withAllDepths } from '../js/investigations/depthAll.js';
import { CLAIM_WIDGETS, coverageView, marksView } from '../js/claimWidgets.js';
import { SURVEY_WIDGETS } from '../js/surveyWidgets.js';
import { TTV_WIDGETS } from '../js/ttvWidgets.js';

const WIDGETS = [...CLAIM_WIDGETS, ...SURVEY_WIDGETS, ...TTV_WIDGETS];
const lessonOf = id => withAllDepths(INVESTIGATIONS.find(l => l.id === id));
const stepOf = (id, sid) => lessonOf(id).steps.find(s => s.sid === sid);

/** What the panel hands the instrument for a step: the control values and the tool spec. */
function panel(id, sid) {
  const step = stepOf(id, sid);
  const widget = WIDGETS.find(w => w.id === step.tool.id);
  const values = {
    ...Object.fromEntries(widget.controls.map(c => [c.id, c.value])),
    ...step.tool.values,
  };
  return { step, widget, values, spec: step.tool };
}

/** The rows as the readout prints them, one string. */
const rowsOf = (id, sid) => {
  const { widget, values, spec } = panel(id, sid);
  return widget.readout(values, undefined, spec);
};
const saidBy = rows => rows.map(r => `${r.label}: ${r.value}`).join('\n');

/** The table the canvas is read from: every caption and every number. */
const tableOf = (id, sid) => {
  const { widget, values, spec } = panel(id, sid);
  return (widget.table?.(values, undefined, spec) ?? [])
    .map(
      t => `${t.caption} ${t.columns.map(c => c.values.join(' ')).join(' ')}`
    )
    .join('\n');
};

/** Draw the step on a canvas that keeps what it is asked to stroke. */
function drawn(id, sid) {
  const { widget, values, spec } = panel(id, sid);
  const log = { dashed: 0, squares: 0, arcs: 0, strokes: 0 };
  const ctx = new Proxy(
    {},
    {
      get: (_t, key) => {
        if (key === 'setLineDash')
          return a => {
            if (a?.length) log.dashed += 1;
          };
        if (key === 'strokeRect') return () => (log.squares += 1);
        if (key === 'arc') return () => (log.arcs += 1);
        if (key === 'stroke') return () => (log.strokes += 1);
        if (key === 'measureText')
          return s => ({ width: String(s).length * 6 });
        if (typeof key === 'symbol' || key === 'then') return undefined;
        return () => undefined;
      },
      set: () => true,
    }
  );
  const canvas = {
    clientWidth: 420,
    width: 420,
    height: 300,
    style: {},
    getContext: () => ctx,
  };
  widget.draw(canvas, values, undefined, spec);
  return log;
}

describe('the control: the lensing prediction already keeps its radius off the panel', () => {
  test('predict-the-ring lists no row for the angular radius of the ring', () => {
    const step = stepOf('einstein-rings-and-arcs', 'predict-the-ring');
    expect(step.tool.rows).not.toContain('thetaMas');
    expect(step.tool.values.y).toBeGreaterThan(1);
  });
});

describe('what-does-plus-minus-claim: the share of intervals that hold the truth', () => {
  const ID = 'what-does-plus-minus-claim';
  test('at the base the panel printed it: 1,361 of 2,000, 68.0 percent', () => {
    const f = coverageView({ case: 0, k: 1, repeats: 2000 });
    expect(f.hits).toBe(1361);
    expect((100 * f.hits) / f.M).toBeCloseTo(68.05, 2);
  });
  test.each(['a-claim-to-check', 'predict-one-sigma'])(
    '%s prints no count, no share and no uncertainty of the share',
    sid => {
      const said = saidBy(rowsOf(ID, sid));
      expect(said).not.toMatch(
        /1361|1,361|68\.0|Coverage|hold the truth|Uncertainty/
      );
      // the rest of the instrument is there: the case, the repeats, the claim
      expect(said).toMatch(/Repeats counted: 2000/);
      expect(said).toMatch(/Interval claimed/);
    }
  );
  test.each(['a-claim-to-check', 'predict-one-sigma'])(
    '%s draws every bar alike, so the dashed bars are not a count',
    sid => {
      expect(drawn(ID, sid).dashed).toBe(0);
    }
  );
  test('the step that asks for the count shows it, and draws the misses dashed', () => {
    const said = saidBy(rowsOf(ID, 'coverage-at-one-sigma'));
    expect(said).toMatch(/Intervals that hold the truth: 1361/);
    expect(said).toMatch(/Coverage: 68\.0 %/);
    expect(drawn(ID, 'coverage-at-one-sigma').dashed).toBeGreaterThan(5);
  });
  test('the other two coverage predictions hold their counts back too', () => {
    for (const sid of [
      'predict-the-biased-instrument',
      'predict-the-upper-limit',
    ]) {
      const said = saidBy(rowsOf(ID, sid));
      expect(said).not.toMatch(/hold the truth|Coverage|Uncertainty/);
      expect(drawn(ID, sid).dashed).toBe(0);
    }
    for (const sid of ['biased-coverage', 'upper-limit-coverage'])
      expect(saidBy(rowsOf(ID, sid))).toMatch(/Coverage/);
  });
});

describe('the-completeness-curve: the raw share of the faintest bin', () => {
  const ID = 'the-completeness-curve';
  test.each(['a-survey-that-fades', 'predict-the-raw-count'])(
    '%s prints no raw share, draws no raw square and tabulates no raw series',
    sid => {
      const said = saidBy(rowsOf(ID, sid));
      expect(said).not.toMatch(/raw count|56\.7|96\.2/);
      expect(said).toMatch(/corrected, share of the truth/);
      expect(tableOf(ID, sid)).not.toMatch(/raw count/i);
      // the seven raw squares of the visible step are the difference
      expect(
        drawn(ID, 'raw-against-truth').squares - drawn(ID, sid).squares
      ).toBe(7);
    }
  );
  test('the step that reads it shows it, 56.7 percent, with the squares and the series', () => {
    const said = saidBy(rowsOf(ID, 'raw-against-truth'));
    expect(said).toMatch(/raw count, share of the truth: 56\.7 %/);
    expect(said).toMatch(/raw count, share of the truth: 96\.2 %/);
    expect(tableOf(ID, 'raw-against-truth')).toMatch(/raw count/i);
    expect(drawn(ID, 'raw-against-truth').squares).toBeGreaterThan(3);
  });
});

describe('when-the-method-must-refuse: whether the mass has an upper bound', () => {
  const ID = 'when-the-method-must-refuse';
  test.each(['a-product-not-two-numbers', 'predict-the-mass'])(
    '%s prints no limit, no "no upper bound", and draws the trial point alone',
    sid => {
      const said = saidBy(rowsOf(ID, sid));
      expect(said).not.toMatch(
        /0\.79|0\.73|upper bound|Largest mass|Smallest mass/
      );
      // opens at a trial mass that is the product, not at the one that shows a perfect fit far above it
      expect(panel(ID, sid).values.mass).toBe(1);
      expect(said).toMatch(/Chi-square of that fit: 0\.00/);
      const log = drawn(ID, sid);
      expect(log.dashed).toBe(0);
      // the visible step strokes the two limit lines and the curve beside the one empty path
      expect(drawn(ID, 'the-lower-limit').strokes - log.strokes).toBe(2);
      expect(log.arcs).toBe(1);
    }
  );
  test('the step that reads the limits shows them and draws the curve', () => {
    const said = saidBy(rowsOf(ID, 'the-lower-limit'));
    expect(said).toMatch(/Smallest mass inside a rise of 1: 0\.79/);
    expect(said).toMatch(/no upper bound/);
    expect(drawn(ID, 'the-lower-limit').strokes).toBeGreaterThan(0);
  });
});

describe('what-is-a-measurement: whether five careful marks agree', () => {
  const ID = 'what-is-a-measurement';
  test('at the base the five marks differ, by 0.80 and 0.76 pixel', () => {
    const f = marksView({ n: 5, blur: 4 });
    expect(f.sdX).toBeCloseTo(0.8, 2);
    expect(f.sdY).toBeCloseTo(0.76, 2);
    expect(f.marks).toHaveLength(5);
  });
  test.each(['a-star-on-a-frame', 'predict-the-marks'])(
    '%s shows one mark, so there is no spread to read',
    sid => {
      expect(panel(ID, sid).values.n).toBe(1);
      const said = saidBy(rowsOf(ID, sid));
      expect(said).toMatch(/Marks made: 1/);
      expect(said).not.toMatch(/0\.80|0\.76|\) {2}\(/);
      expect(said).toMatch(/Spread of the x marks: \S\s+px/);
      expect(tableOf(ID, sid).match(/30\.4/g)).toHaveLength(1);
    }
  );
  test('the step that reads the spread opens short of five and checks five', () => {
    const { step, values } = panel(ID, 'read-the-spread');
    expect(values.n).toBe(5);
    expect(step.tool.start.n).toBeLessThan(5);
  });
});

describe('who-gets-counted: the mean of the counted stars', () => {
  const ID = 'who-gets-counted';
  const BEFORE = [
    'a-survey-counts-what-it-sees',
    'predict-what-is-missed',
    'count-a-shallow-survey',
    'count-a-deep-survey',
    'what-the-deep-survey-misses',
    'reach-of-your-limit',
    'volume-from-two-limits',
    'predict-the-shallow-mean',
    'predict-the-deep-mean',
  ];
  test.each(BEFORE)('%s does not print the mean of the counted stars', sid => {
    const said = saidBy(rowsOf(ID, sid));
    expect(said).not.toMatch(/counted stars: \d/);
    expect(said).not.toMatch(/3\.79|6\.99/);
    // the mean of every star is not what is asked, and stays
    expect(said).toMatch(/Mean absolute magnitude of every star: 8\.32/);
  });
  test('the step that reads the two means shows them, at limits 14 and 18', () => {
    const said = saidBy(rowsOf(ID, 'read-the-two-means'));
    expect(said).toMatch(/counted stars: 3\.79/);
    const deep = SURVEY_WIDGETS[0].readout({ limit: 18, view: 0 });
    expect(saidBy(deep)).toMatch(/counted stars: 6\.99/);
  });
});

describe('the-clock-that-drifts: what the near pair does to the O-C diagram', () => {
  const ID = 'the-clock-that-drifts';
  test('a-wave opens on the far pair with the system control hidden; no wave, period or amplitude is printed', () => {
    const { spec } = panel(ID, 'a-wave');
    expect(spec.values.system).toBe(2);
    expect(spec.hide).toContain('system');
    const said = saidBy(rowsOf(ID, 'a-wave'));
    expect(said).toMatch(/No TTV signal|no signal/i);
    expect(said).not.toMatch(/345|4\.7 minutes|one sigma from/);
  });
  test('read-the-wave shows the wave: 345 days and 4.7 minutes', () => {
    const said = saidBy(rowsOf(ID, 'read-the-wave'));
    expect(said).toMatch(/345 days/);
    expect(said).toMatch(/4\.7 minutes/);
  });
});

describe('every name a step withholds is a row or a mark its instrument has', () => {
  const MARKS = {
    'coverage-repeats': ['hits'],
    'profile-refusal': ['curve'],
    'completeness-lf': ['raw'],
    'survey-counts': ['missed'],
  };
  test('across the lessons', () => {
    let seen = 0;
    for (const l of INVESTIGATIONS.map(withAllDepths))
      for (const s of l.steps) {
        if (
          !s.tool?.withhold ||
          (!MARKS[s.tool.id] && s.tool.id !== 'survey-counts')
        )
          continue;
        const widget = WIDGETS.find(w => w.id === s.tool.id);
        const values = {
          ...Object.fromEntries(widget.controls.map(c => [c.id, c.value])),
          ...s.tool.values,
        };
        const ids = new Set(
          widget
            .readout(values)
            .map(r => r.id)
            .filter(Boolean)
        );
        for (const name of s.tool.withhold) {
          seen += 1;
          expect(ids.has(name) || (MARKS[s.tool.id] ?? []).includes(name)).toBe(
            true
          );
        }
      }
    expect(seen).toBeGreaterThan(20);
  });
});
