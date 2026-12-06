// =============================================================================
// Keeping a reading from the sandbox
// -----------------------------------------------------------------------------
// One ledger entry per press, of the printed value at the printed precision,
// with what was measured, and the screen, the entry and the CSV agree on how
// many figures a number has.
// =============================================================================
import {
  describe,
  test,
  expect,
  beforeAll,
  beforeEach,
  jest,
} from '@jest/globals';

const kept = [];
jest.unstable_mockModule('../js/notebookBridge.js', () => ({
  // The real one reads the live provenance and opens the notebook; here the
  // entry is built from the same maker with a fixed provenance.
  captureToNotebook: jest.fn(async make => {
    const capture = await import('../js/notebook/capture.js');
    const entry = make(capture, {
      scenario: 'solar-system',
      simTimeUnits: 5,
      simTimeSeconds: 50,
      simTimeDays: 0.0005,
      referenceFrame: 'inertial',
    });
    kept.push(entry);
    return true;
  }),
  liveProvenance: () => ({}),
  ensureNotebook: jest.fn(async () => ({})),
}));
jest.unstable_mockModule('../js/notify.js', () => ({
  toast: jest.fn(),
  announce: jest.fn(),
}));

let reading;
let tools;
let physics;
let notify;
let units;

const view = { zoom: 1, pan: { x: 0, y: 0 }, frameOffset: { x: 0, y: 0 } };

beforeAll(async () => {
  reading = await import('../js/sandboxReading.js');
  tools = await import('../js/sandboxTools.js');
  physics = await import('../js/physics.js');
  notify = await import('../js/notify.js');
  units = await import('../js/units.js');
  // The rail registers the tools' functions for the kit's files (js/captureMeasure.js).
  (await import('../js/appState.js')).registerCommands({
    sandboxTools: () => tools,
  });
  // The notebook words are in the deferred catalogue, which the app registers.
  const i18n = await import('../js/i18n/index.js');
  i18n.registerMessages('en', (await import('../js/i18n/en.rest.js')).EN_REST);
  i18n.registerMessages('es', (await import('../js/i18n/es.rest.js')).ES_REST);
});

const world = () => {
  physics.stars.length = 0;
  physics.planets.length = 0;
  physics.bh_list.length = 0;
  physics.resetPhysicsObjectCounter();
  physics.bumpWorldGeneration();
};

beforeEach(() => {
  kept.length = 0;
  physics.setStateReference(view);
  view.zoom = 1;
  world();
  for (const name of ['ruler', 'protractor', 'stopwatch'])
    tools.toggleTool(name, null, true);
  tools.stopwatch().reset();
});

describe('a printed number read back', () => {
  test('keeps the text as printed and its value, in English', () => {
    expect(reading.parsePrinted('1.520 AU', 'en')).toEqual({
      text: '1.520',
      value: 1.52,
      unit: 'AU',
    });
    expect(reading.parsePrinted('2.130 × 10⁸ km', 'en')).toEqual({
      text: '2.130 × 10⁸',
      value: 2.13e8,
      unit: 'km',
    });
    expect(reading.parsePrinted('12,345 km/s', 'en').value).toBe(12345);
    expect(reading.parsePrinted('−2.50 d', 'en').value).toBe(-2.5);
  });

  test('keeps the decimal comma in Spanish and never reads it as a point', () => {
    expect(reading.parsePrinted('1,520 AU', 'es')).toEqual({
      text: '1,520',
      value: 1.52,
      unit: 'AU',
    });
    expect(reading.parsePrinted('12 345,6 km', 'es').value).toBe(12345.6);
  });

  test('a mark in parentheses is not part of the unit; a word is not a number', () => {
    expect(reading.parsePrinted('1.52 AU (approximate)', 'en').unit).toBe('AU');
    expect(reading.parsePrinted('not a two-body orbit here', 'en')).toBeNull();
    expect(reading.parsePrinted('', 'en')).toBeNull();
  });
});

describe('the ruler', () => {
  const twoBodies = separationUnits => {
    world();
    const a = new physics.StarObject(
      { x: -separationUnits / 2, y: 0 },
      { x: 0, y: 0 },
      1
    );
    a.name = 'Alpha';
    a.persistent = true;
    const b = new physics.Planet(
      { x: separationUnits / 2, y: 0 },
      { x: 0, y: 0 },
      1
    );
    b.name = 'Beta';
    b.persistent = true;
    physics.stars.push(a);
    physics.planets.push(b);
    const t = tools.sandboxToolState();
    t.ruler.a = { ...a.pos };
    t.ruler.b = { ...b.pos };
    return { a, b };
  };

  test('names the two bodies its ends sit on and keeps both printed lengths', async () => {
    const sep = 150;
    twoBodies(sep);
    const spec = reading.rulerSpec();
    expect(spec.what).toContain('Alpha');
    expect(spec.what).toContain('Beta');
    expect(await reading.keepReading(spec)).toBe(true);
    const [entry] = kept;
    expect(entry.source).toBe('sandbox-reading');
    const q = entry.snapshot.quantities;
    // The kept value is the printed one: the same text the ruler draws.
    const printed = tools
      .rulerReading(sep)
      .split('·')
      .map(s => s.trim());
    expect(printed[0]).toBe('1.500 AU');
    expect(q[0].value).toBe(1.5);
    expect(q[0].unit).toBe('AU');
    expect(q[1].unit).toBe('km');
    expect(q[0].note).toContain('1.500');
    expect(q[0].note).toContain('Alpha');
    // Equal to the true separation within the handle resolution.
    const trueAu = sep / 100;
    expect(Math.abs(q[0].value - trueAu)).toBeLessThanOrEqual(
      reading.pixelUnits() / 100
    );
    // Where it came from rides in the provenance.
    expect(entry.snapshot.provenance.scenario).toBe('solar-system');
    expect(entry.snapshot.provenance.simTimeUnits).toBe(5);
    expect(entry.snapshot.provenance.units.mode).toBe(units.getUnitMode());
    expect(entry.snapshot.provenance.flags).toContain('tool:ruler');
    expect(notify.toast).toHaveBeenCalled();
    expect(notify.toast.mock.calls.at(-1)[0]).toMatch(
      /^Kept: Ruler: Alpha to Beta, 1\.500 AU$/
    );
  });

  test('a handle in empty space says so; a handle off every body is not a body', () => {
    world();
    const t = tools.sandboxToolState();
    t.ruler.a = { x: 0, y: 0 };
    t.ruler.b = { x: 100, y: 0 };
    const spec = reading.rulerSpec();
    expect(spec.what).toMatch(/a point in space/);
  });

  test('states the handle resolution at the current zoom, finer when zoomed in', () => {
    twoBodies(100);
    view.zoom = 1;
    const coarse = reading.rulerResolution().units;
    view.zoom = 10;
    const fine = reading.rulerResolution().units;
    expect(fine).toBeLessThan(coarse);
    expect(coarse / fine).toBeCloseTo(10, 6);
    expect(reading.rulerSpec().resolution).toMatch(/AU$/);
  });
});

describe('the protractor and the stopwatch', () => {
  test('the protractor keeps its printed angle and names the bodies under its handles', async () => {
    const t = tools.sandboxToolState();
    t.protractor.vertex = { x: 0, y: 0 };
    t.protractor.arm1 = { x: 100, y: 0 };
    t.protractor.arm2 = { x: 0, y: 100 };
    expect(await reading.keepReading(reading.protractorSpec())).toBe(true);
    const q = kept[0].snapshot.quantities[0];
    expect(q.value).toBe(90);
    expect(q.unit).toBe('°');
    expect(q.note).toContain('90.0');
    expect(q.note).toMatch(/Placed to within/);
  });

  test('the stopwatch keeps the time it printed, in the readout’s unit', async () => {
    const watch = tools.stopwatch();
    watch.mark();
    tools.tickSandboxTools(50);
    const printed = units.formatTime(watch.elapsed());
    expect(await reading.keepReading(reading.stopwatchSpec())).toBe(true);
    const q = kept[0].snapshot.quantities[0];
    const parsed = reading.parsePrinted(printed);
    expect(q.value).toBe(parsed.value);
    expect(q.unit).toBe(parsed.unit);
  });

  test('a stopwatch that has read nothing keeps nothing and says so', async () => {
    expect(await reading.keepReading(reading.stopwatchSpec())).toBe(false);
    expect(kept).toHaveLength(0);
    expect(notify.toast.mock.calls.at(-1)[0]).toMatch(/not a number yet/);
  });
});

describe('an inspector row and a point of a plot', () => {
  test('a row keeps its displayed text and no more figures than the screen showed', async () => {
    await reading.keepReading(reading.rowSpec('Mass', '1.00 M☉', 'Sol'));
    const q = kept[0].snapshot.quantities[0];
    expect(q.value).toBe(1);
    expect(q.unit).toBe('M☉');
    expect(q.note).toContain('1.00');
    expect(q.note).toContain('Sol');
  });

  test('a row that is words keeps nothing', async () => {
    expect(
      await reading.keepReading(
        reading.rowSpec('Orbital period', 'not a two-body orbit here')
      )
    ).toBe(false);
  });

  test('a point of a plot carries the time it was sampled at, not the time of the press', async () => {
    await reading.keepReading({
      tool: 'plot',
      label: 'Separation, Mars',
      what: 'Mars relative to Sol, at t = 10 d, from the plot',
      printed: [{ printed: '1.38104 AU' }],
      at: (86400 / units.timeUnitSeconds()) * 10,
    });
    const p = kept[0].snapshot.provenance;
    expect(p.simTimeDays).toBeCloseTo(10, 6);
    expect(p.simTimeUnits).not.toBe(5);
  });

  test('an interval keeps its mean with the standard error beside it', async () => {
    await reading.keepReading({
      tool: 'plot',
      label: 'Mean of Separation, Mars',
      what: '12 points from t = 1 d to 9 d',
      printed: [{ printed: '1.4837 AU' }],
      uncertainty: 0.0021,
    });
    const q = kept[0].snapshot.quantities[0];
    expect(q.value).toBe(1.4837);
    expect(q.uncertainty).toBe(0.0021);
  });
});

describe('the entry', () => {
  test('is the existing entry shape: a quantity per printed number, no new format', () => {
    const entry = reading.fromSandboxReading({
      label: 'Ruler: A to B',
      readings: [
        { text: '1.500', value: 1.5, unit: 'AU', name: 'AU' },
        { text: '2.244 × 10⁸', value: 2.244e8, unit: 'km', name: 'km' },
      ],
      what: 'the distance from A to B',
      resolution: '0.01 AU',
      tool: 'ruler',
      unitMode: 'physical',
      seed: 'abc',
      provenance: { scenario: 'x' },
    });
    expect(Object.keys(entry).sort()).toEqual([
      'fingerprint',
      'id',
      'prose',
      'snapshot',
      'source',
      'title',
    ]);
    expect(entry.snapshot.provenance.seed).toBe('abc');
    expect(entry.snapshot.quantities).toHaveLength(2);
    expect(entry.snapshot.quantities[1].label).toBe('Ruler: A to B: km');
  });
});

describe('My work', () => {
  test('lists a kept sandbox reading in the sandbox group, by its title, with no change to the page', async () => {
    const { describe: describeWork } = await import('../js/myWork/model.js');
    const { KEY_EVIDENCE_NOTEBOOK } = await import('../js/names.js');
    await reading.keepReading(reading.rowSpec('Mass', '1.00 M☉', 'Sol'));
    const d = describeWork([
      {
        collection: 'evidence',
        id: KEY_EVIDENCE_NOTEBOOK,
        value: { entries: kept },
      },
    ]);
    expect(d.evidence.groups.sandbox).toHaveLength(1);
    expect(d.evidence.groups.sandbox[0]).toMatchObject({
      title: 'Mass',
      source: 'sandbox-reading',
    });
  });
});

describe('in Spanish', () => {
  test('the ruler keeps its decimal comma; the protractor keeps the point its canvas writes', async () => {
    const i18n = await import('../js/i18n/index.js');
    const before = i18n.getLocale();
    globalThis.document.documentElement.lang = 'es';
    i18n.setLocale?.('es');
    try {
      const t = tools.sandboxToolState();
      t.ruler.a = { x: 0, y: 0 };
      t.ruler.b = { x: 150, y: 0 };
      const printed = tools.rulerReading(150).split('·')[0].trim();
      expect(printed).toBe('1,500 AU');
      expect(reading.parsePrinted(printed, 'es').value).toBe(1.5);
      t.protractor.vertex = { x: 0, y: 0 };
      t.protractor.arm1 = { x: 100, y: 0 };
      t.protractor.arm2 = { x: 0, y: 100 };
      expect(tools.protractorText(tools.protractorReading())).toBe('90.0°');
      await reading.keepReading(reading.protractorSpec());
      expect(kept.at(-1).snapshot.quantities[0].value).toBe(90);
    } finally {
      globalThis.document.documentElement.lang = before;
      i18n.setLocale?.(before);
    }
  });
});
