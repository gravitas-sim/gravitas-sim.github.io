/**
 * @jest-environment jsdom
 */
// =============================================================================
// More predictions whose instrument does not hold the answer
// -----------------------------------------------------------------------------
// The same form as tests/predictionsHeld.test.js, for the predictions found in
// review after it: the step's tool spec is handed to the instrument's readout,
// drawing and table, exactly as the panel does (js/investigations.js paintTool),
// and the step that asks for the reading still shows it. Each case names the
// reading that answers the prediction and the step that asks for it.
// =============================================================================

import { describe, test, expect, beforeAll } from '@jest/globals';
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { INVESTIGATIONS } from '../js/data/investigations.js';
import { withAllDepths } from '../js/investigations/depthAll.js';
import { allWidgets, whenWidgetsReady } from '../js/widgets.js';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// The lazy instrument families fetch their data files; here they are read from disk.
globalThis.fetch = async url => {
  const file = path.join(REPO, String(url).split('?')[0].slice(1));
  if (!existsSync(file)) return { ok: false, status: 404 };
  const text = readFileSync(file, 'utf8');
  return {
    ok: true,
    status: 200,
    json: async () => JSON.parse(text),
    text: async () => text,
    arrayBuffer: async () => readFileSync(file).buffer,
    headers: { get: () => null },
  };
};

let widgets;
beforeAll(async () => {
  await whenWidgetsReady();
  widgets = new Map(allWidgets().map(w => [w.id, w]));
}, 60000);

const lessonOf = id => withAllDepths(INVESTIGATIONS.find(l => l.id === id));
const stepOf = (id, sid) => lessonOf(id).steps.find(s => s.sid === sid);

/** What the panel hands the instrument for a step: where it opens, and its tool spec. */
function panel(id, sid) {
  const step = stepOf(id, sid);
  const widget = widgets.get(step.tool.id);
  const values = {
    ...Object.fromEntries(widget.controls.map(c => [c.id, c.value])),
    ...(step.tool.start ?? step.tool.values),
  };
  return { step, widget, values, spec: step.tool };
}
const rowsOf = (id, sid) => {
  const { widget, values, spec } = panel(id, sid);
  return widget.readout(values, undefined, spec);
};
const saidBy = rows => rows.map(r => `${r.label}: ${r.value}`).join('\n');
const said = (id, sid) => saidBy(rowsOf(id, sid));
const tableOf = (id, sid) => {
  const { widget, values, spec } = panel(id, sid);
  return (widget.table?.(values, undefined, spec) ?? [])
    .map(
      t => `${t.caption} ${t.columns.map(c => c.values.join(' ')).join(' ')}`
    )
    .join('\n');
};

/** The series the instrument hands its chart for a step (the curves are what a chart's text is read from). */
function seriesOf(id, sid) {
  const { widget, values, spec } = panel(id, sid);
  const host = document.createElement('div');
  document.body.append(host);
  const canvas = document.createElement('canvas');
  host.append(canvas);
  return widget.draw(canvas, values, undefined, spec).series.map(x => x.id);
}

describe('Weighing the Stars, for Real: who moves faster', () => {
  const ID = 'weighing-the-stars-for-real';
  test.each(['two-stars-one-center', 'who-moves-faster'])(
    '%s prints no amplitude, mass ratio or mass',
    sid => {
      const text = said(ID, sid);
      expect(text).not.toMatch(/45\.19|60\.96|K1|K2|0\.741|0\.582|0\.432/);
      expect(text).toMatch(/Orbit/);
      // star 1 is drawn, so the panel is not blank; star 2's curve is the answer and stays off
      expect(seriesOf(ID, sid)).toEqual(['d1', 'm1']);
    }
  );
  test('read-the-amplitudes shows them', () => {
    expect(said(ID, 'read-the-amplitudes')).toMatch(/45\.19/);
    expect(said(ID, 'read-the-amplitudes')).toMatch(/60\.96/);
    expect(seriesOf(ID, 'read-the-amplitudes')).toEqual([
      'd1',
      'd2',
      'm1',
      'm2',
    ]);
  });
});

describe('How Far Is That Star?: the shift and the straight line', () => {
  const ID = 'how-far-is-that-star';
  test('predict-the-shift does not print the label that says a shift is no parallax', () => {
    expect(said(ID, 'predict-the-shift')).not.toMatch(/fixed-motion/);
    expect(said(ID, 'the-shift')).toMatch(/fixed-motion/);
  });
  test('predict-a-straight-line opens on the shift and prints no chi-square, p-value or verdict at any fit', () => {
    const { widget, spec, step } = panel(ID, 'predict-a-straight-line');
    expect(step.tool.start.fit).toBe(0);
    const at = fit =>
      saidBy(widget.readout({ fit, n: 14, zero: 0 }, undefined, spec));
    for (const fit of [0, 1, 2])
      expect(at(fit)).not.toMatch(
        /1575|1,575|Chi-square|Degrees of freedom|Chance of a fit|not consistent/
      );
    expect(said(ID, 'a-straight-line-fails')).toMatch(/Chi-square of the fit/);
    expect(said(ID, 'a-straight-line-fails')).toMatch(/not consistent/);
  });
});

describe('What Is in This Field?: the list', () => {
  const ID = 'what-is-in-this-field';
  test.each(['a-field-of-stars', 'predict-the-list'])(
    '%s prints no count of listed sources and circles none',
    sid => {
      const text = said(ID, sid);
      expect(text).not.toMatch(/Sources listed|Sources carrying a flag/);
      expect(stepOf(ID, sid).tool.withhold).toContain('marks');
    }
  );
  test('how-many-sources prints the count', () => {
    expect(said(ID, 'how-many-sources')).toMatch(/Sources listed/);
  });
});

describe('The Metallicity Term: which way metal goes', () => {
  const ID = 'the-metallicity-term';
  test.each(['a-term-for-the-gas', 'which-way-does-metal-go'])(
    '%s prints no coefficient, no modulus with and without the term, no shift, and no modulus or distance',
    sid => {
      const text = said(ID, sid);
      expect(text).not.toMatch(
        /The coefficient \(cited\)|Distance modulus, term|What the term changes|Distance modulus shown|Distance shown/
      );
    }
  );
  test('the-distance-twice prints them', () => {
    const text = said(ID, 'the-distance-twice');
    expect(text).toMatch(/29\.403/);
    expect(text).toMatch(/29\.444/);
    expect(text).toMatch(/0\.217/);
    expect(text).toMatch(/Distance modulus shown/);
  });
});

describe('Who Gets Counted: what is missed, and the reach of a limit', () => {
  const ID = 'who-gets-counted';
  test.each(['a-survey-counts-what-it-sees', 'predict-what-is-missed'])(
    '%s prints no share of faint missed stars and lists no missed star',
    sid => {
      expect(said(ID, sid)).not.toMatch(/fainter than M = 8/);
      expect(tableOf(ID, sid)).not.toMatch(/^missed/m);
      expect(tableOf(ID, sid)).toMatch(/^counted/m);
    }
  );
  test('count-a-shallow-survey shows both again', () => {
    expect(said(ID, 'count-a-shallow-survey')).toMatch(/fainter than M = 8/);
    expect(tableOf(ID, 'count-a-shallow-survey')).toMatch(/^missed/m);
  });
  test.each([
    'a-survey-counts-what-it-sees',
    'predict-what-is-missed',
    'count-a-shallow-survey',
    'count-a-deep-survey',
    'what-the-deep-survey-misses',
    'reach-of-your-limit',
  ])('%s prints neither reach row, which reach-of-your-limit asks for', sid => {
    expect(said(ID, sid)).not.toMatch(/is lost beyond/);
  });
  test('the reach rows print again after reach-of-your-limit, and its check names the instrument figures', () => {
    expect(said(ID, 'volume-from-two-limits')).toMatch(/is lost beyond/);
    const ok = stepOf(ID, 'reach-of-your-limit').validate({
      limit: 14,
      sun: 711,
      dwarf: 63,
    });
    expect(ok.level).toBe('ok');
    expect(ok.message).toMatch(/711 pc/);
    expect(ok.message).toMatch(/63 pc/);
  });
});

describe('Why the Bright Ones Win: near and far', () => {
  const ID = 'why-the-bright-ones-win';
  test.each(['the-same-survey-by-distance', 'predict-the-shells'])(
    '%s prints no bias, no mean of the counted stars and no shell, and draws no bar',
    sid => {
      const text = said(ID, sid);
      expect(text).not.toMatch(
        /Shell|Malmquist bias \(|counted stars brighter|Mean absolute magnitude of the counted/
      );
      expect(tableOf(ID, sid)).toBe('');
    }
  );
  test('measure-the-shells prints the four shells', () => {
    expect(said(ID, 'measure-the-shells').match(/Shell/g)).toHaveLength(4);
    expect(tableOf(ID, 'measure-the-shells')).not.toBe('');
  });
});

describe('Inside a Star and Scaling the Main Sequence: the center and the slope', () => {
  test.each(['weight-and-pressure', 'predict-the-center'])(
    'inside-a-star %s prints no central density',
    sid => {
      expect(said('inside-a-star', sid)).not.toMatch(/Central density|76\.4/);
    }
  );
  test('the-suns-center prints it', () => {
    expect(said('inside-a-star', 'the-suns-center')).toMatch(/Central density/);
  });
  test.each(['stars-as-scaled-copies', 'predict-the-slope'])(
    'scaling-the-main-sequence %s prints no exponent, no scatter and lists no model',
    sid => {
      const id = 'scaling-the-main-sequence';
      expect(said(id, sid)).not.toMatch(/Exponent|Scatter about/);
      expect(tableOf(id, sid)).toBe('');
    }
  );
  test('the-prediction reads them', () => {
    const id = 'scaling-the-main-sequence';
    const { widget, spec } = panel(id, 'the-prediction');
    const rows = widget.readout(
      { quantity: 0, opacity: 1, energy: 1, idx: 5 },
      undefined,
      spec
    );
    expect(saidBy(rows)).toMatch(/Exponent the scaling predicts: 3\.00/);
    expect(saidBy(rows)).toMatch(
      /Exponent fitted over 2 to 40 solar masses: 3\.16/
    );
  });
});

describe('How Fast Does It Spin?: the rotation period', () => {
  const ID = 'how-fast-does-it-spin';
  test.each(['a-flickering-point', 'two-maxima-predict'])(
    '%s prints no rotation period, no one-maximum period and no fold',
    sid => {
      expect(said(ID, sid)).not.toMatch(
        /Rotation period|one maximum a rotation|6\.199/
      );
      expect(said(ID, sid)).toMatch(/Strongest peak/);
      expect(tableOf(ID, sid)).not.toMatch(/fold at the rotation period/);
    }
  );
  test.each(['a-flickering-point', 'two-maxima-predict'])(
    '%s does not print the row that says the period assumes two maxima a rotation',
    sid => {
      expect(stepOf(ID, sid).tool.withhold).toContain('how');
      expect(said(ID, sid)).not.toMatch(/two maxima|What is left out/);
    }
  );
  test('rotation-period lists the row that says what is left out', () => {
    expect(said(ID, 'rotation-period')).toMatch(/two maxima a rotation/);
  });
  test('rotation-period prints them', () => {
    expect(said(ID, 'rotation-period')).toMatch(/6\.199/);
    expect(tableOf(ID, 'rotation-period')).toMatch(
      /fold at the rotation period/
    );
  });
});

describe('Inside a Star: the center of the Sun', () => {
  const ID = 'inside-a-star';
  test.each(['weight-and-pressure', 'predict-the-center'])(
    '%s prints neither the density nor the rows it follows from',
    sid => {
      const text = said(ID, sid);
      expect(text).not.toMatch(
        /Central density|Central pressure|Central temperature|Dimensionless mass|76\.4|54\.2|11\.8/
      );
      // the panel is not blank: the model, its size and its mean density are listed
      expect(text).toMatch(/Polytropic index n: 3/);
      expect(text).toMatch(/Mean density/);
    }
  );
  test('the-suns-center prints the central density and temperature', () => {
    const { widget, spec } = panel(ID, 'the-suns-center');
    const text = saidBy(
      widget.readout({ n: 3, logM: 0, logR: 0 }, undefined, spec)
    );
    expect(text).toMatch(/Central density: 76\.4/);
    expect(text).toMatch(/Central pressure/);
    expect(text).toMatch(/Central temperature, in millions of kelvin: 11\.8/);
  });
});

describe('What a Crater Diameter Is Worth: the correction', () => {
  const ID = 'what-a-crater-diameter-is-worth';
  test.each(['read-the-diameter', 'the-correction'])(
    '%s says the view stretches the radius and gives no factor or flat diameter',
    sid => {
      const text = said(ID, sid);
      expect(text).toMatch(/The view’s correction: stretches the radius/);
      expect(text).not.toMatch(/1\.108|101\.1/);
    }
  );
  test('the step after it prints the factor and the flat diameter', () => {
    expect(said(ID, 'big-correction-small-uncertainty')).toMatch(
      /stretches the radius by 1\.108; without it the diameter would read 101\.1 km/
    );
  });
});

describe('A Variable Star from Frames: the curve and its size', () => {
  const ID = 'a-variable-star-from-frames';
  test.each(['predict-the-curve', 'predict-the-amplitude'])(
    '%s prints no fitted period, amplitude or chi-square, and the option no longer states 0.04',
    sid => {
      expect(said(ID, sid)).not.toMatch(/best sine|0\.0417|0\.122/);
      expect(stepOf(ID, sid).options?.join(' ') ?? '').not.toMatch(/0\.04/);
    }
  );
  test('the-sine prints them', () => {
    expect(said(ID, 'the-sine')).toMatch(/Amplitude of the best sine/);
    expect(said(ID, 'the-sine')).toMatch(/0\.0417/);
  });
  test('the first message does not state the amplitude before the estimate', () => {
    const msg = stepOf(ID, 'the-star-alone').validate({ raw: 0.07 }).message;
    expect(msg).not.toMatch(/0\.04/);
  });
});

describe('When the Method Must Refuse: the line fit', () => {
  const ID = 'when-the-method-must-refuse';
  test('predict-the-line prints no slope, chi-square or p-value, and fit-the-line does', () => {
    const text = said(ID, 'predict-the-line');
    expect(text).not.toMatch(/Chi-square|p-value|Slope|7\.64/);
    expect(text).toMatch(/Degrees of freedom/);
    expect(said(ID, 'fit-the-line')).toMatch(/Reduced chi-square: 7\.64/);
  });
});

describe('The layouts: no deeper step sits before the prediction it would answer', () => {
  const order = id => lessonOf(id).steps.map(s => s.sid);
  test('what-gaia-does-not-see: the cuts steps come after the distance question', () => {
    const p = order('what-gaia-does-not-see');
    for (const sid of [
      'cuts-overlap',
      'which-way-it-pushes',
      'answer-a-colleague',
    ])
      expect(p.indexOf(sid)).toBeGreaterThan(p.indexOf('the-distance-moves'));
    expect(p.indexOf('will-the-distance-move')).toBeLessThan(
      p.indexOf('cuts-overlap')
    );
  });
  test('the-rotating-disk: the mass steps come after the stars-only fit', () => {
    const p = order('the-rotating-disk');
    for (const sid of ['mass-at-two-radii', 'should-it-still-grow'])
      expect(p.indexOf(sid)).toBeGreaterThan(p.indexOf('fit-stars-only'));
  });
});
