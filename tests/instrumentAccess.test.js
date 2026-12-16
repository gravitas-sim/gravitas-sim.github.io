/**
 * @jest-environment jsdom
 */
// =============================================================================
// Instrument access I: what a lesson instrument offers a reader who cannot use
// the picture or a pointer
// -----------------------------------------------------------------------------
// js/widgets.js holds the panel's access layer (the canvas's name, the
// disclosure of what a canvas draws), js/investigations/toolPointer.js the
// press and the arrow keys on a canvas that can be pointed at, and
// js/plot/seriesTable.js the table itself; js/plot/mount.js's chartHost is
// the one place an instrument's chart is made and the one that turns its table
// on. tools/instrument-access.json records what is not closed, with a reason
// and an owner, and this holds it to the tree. The browser walks are in
// e2e/instrumentAccess.spec.js; the generated family table is
// tools/instrument-family-table.mjs.
// =============================================================================

import { describe, test, expect, beforeAll, beforeEach } from '@jest/globals';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';

import {
  clearToolTable,
  labelToolCanvas,
  syncToolTable,
  wireToolPointer,
} from '../js/widgets.js';
import {
  pickAxesOf,
  wireToolPointer as pointAt,
} from '../js/investigations/toolPointer.js';
import { mountSeriesTable } from '../js/plot/seriesTable.js';
import { formatNumber } from '../js/format.js';
import { registerMessages, setLocale } from '../js/i18n/index.js';
import { EN_OPENING } from '../js/i18n/en.opening.js';
import { ES_OPENING } from '../js/i18n/es.opening.js';

const ROOT = path.resolve(import.meta.dirname, '..');
const read = file => readFileSync(path.join(ROOT, file), 'utf8');
const record = JSON.parse(read('tools/instrument-access.json'));

beforeAll(() => {
  registerMessages('en', EN_OPENING);
  registerMessages('es', ES_OPENING);
});

const panel = () => {
  document.body.innerHTML = `<dl id="readout"></dl><canvas id="canvas"></canvas><p id="note"></p>`;
  return {
    toolReadout: document.getElementById('readout'),
    toolCanvas: document.getElementById('canvas'),
    toolPresetNote: document.getElementById('note'),
  };
};

describe('the canvas is named after the instrument', () => {
  beforeEach(() => setLocale('en', { persist: false }));

  test('it says how many rows carry the numbers, in the page language', async () => {
    const els = panel();
    labelToolCanvas(els.toolCanvas, { title: 'Blackbody <b>explorer</b>' }, [
      {},
      {},
      {},
    ]);
    expect(els.toolCanvas.getAttribute('aria-label')).toBe(
      'Blackbody explorer: 3 measured values, listed below'
    );
    await setLocale('es', { persist: false });
    labelToolCanvas(els.toolCanvas, { title: 'Cuerpo negro' }, [{}, {}]);
    expect(els.toolCanvas.getAttribute('aria-label')).toBe(
      'Cuerpo negro: 2 valores medidos, en la lista de abajo'
    );
  });

  test('a canvas that can be pointed at says so in its name, and one that cannot does not', () => {
    const els = panel();
    labelToolCanvas(els.toolCanvas, { title: 'A', pick() {} }, [{}]);
    expect(els.toolCanvas.getAttribute('aria-label')).toMatch(/point at/);
    labelToolCanvas(els.toolCanvas, { title: 'A' }, [{}]);
    expect(els.toolCanvas.getAttribute('aria-label')).not.toMatch(/point at/);
  });
});

describe('pointing at a canvas is one press, and the arrow keys are the same path', () => {
  const widget = () => ({
    controls: [
      { id: 'x', min: 0, max: 10, step: 1 },
      { id: 'y', min: 0, max: 10, step: 1 },
    ],
    pickAxes: { x: 'x', y: 'y', flipX: true },
    pick(values, at) {
      values.x = Math.round(at.x / 10);
      values.y = Math.round(at.y / 10);
      return true;
    },
  });

  test('one pointer press runs pick, with no move after it', () => {
    const els = panel();
    const values = { x: 0, y: 0 };
    let applied = 0;
    const pointer = new AbortController();
    pointAt(els, widget(), {}, values, () => applied++, pointer.signal);
    els.toolCanvas.getBoundingClientRect = () => ({
      left: 0,
      top: 0,
      width: 100,
      height: 100,
    });
    els.toolCanvas.dispatchEvent(
      Object.assign(new Event('pointerdown'), {
        clientX: 50,
        clientY: 30,
        pointerId: 1,
      })
    );
    expect(values).toEqual({ x: 5, y: 3 });
    expect(applied).toBe(1);
    expect(els.toolCanvas.tabIndex).toBe(0);
    expect(els.toolCanvas.getAttribute('role')).toBe('application');
    pointer.abort();
  });

  test('the arrow keys step the two controls it names, following the picture, Shift ten at a time', () => {
    const els = panel();
    const values = { x: 5, y: 5 };
    let applied = 0;
    const pointer = new AbortController();
    pointAt(els, widget(), {}, values, () => applied++, pointer.signal);
    const press = (key, shiftKey = false) =>
      els.toolCanvas.dispatchEvent(
        new KeyboardEvent('keydown', { key, shiftKey, cancelable: true })
      );
    // The x axis runs backwards on this picture: Right is less.
    press('ArrowRight');
    expect(values.x).toBe(4);
    press('ArrowLeft');
    expect(values.x).toBe(5);
    press('ArrowUp');
    expect(values.y).toBe(6);
    press('ArrowDown', true);
    expect(values.y).toBe(0);
    expect(applied).toBe(4);
    pointer.abort();
  });

  test('a widget that picks a column by pressing it steps its focus control with the arrow keys', () => {
    const els = panel();
    const values = { focus: 2 };
    const picker = {
      controls: [{ id: 'focus', min: 0, max: 4, step: 1 }],
      pick: () => false,
    };
    expect(pickAxesOf(picker)).toEqual({ x: 'focus' });
    const pointer = new AbortController();
    pointAt(els, picker, {}, values, () => {}, pointer.signal);
    els.toolCanvas.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'ArrowRight', cancelable: true })
    );
    expect(values.focus).toBe(3);
    pointer.abort();
  });

  test('a widget that declares no pick leaves the canvas out of the Tab order', () => {
    const els = panel();
    els.toolCanvas.tabIndex = 0;
    expect(wireToolPointer(els, { controls: [] }, {}, {}, () => {})).toBeNull();
    expect(els.toolCanvas.hasAttribute('tabindex')).toBe(false);
  });

  test('one that declares it is wired when its own module has arrived, and not after the step has gone', async () => {
    const els = panel();
    const widget = { controls: [], pick: () => false };
    const pointer = wireToolPointer(els, widget, {}, {}, () => {});
    await new Promise(resolve => setTimeout(resolve, 50));
    expect(els.toolCanvas.tabIndex).toBe(0);
    pointer.abort();
    const gone = panel();
    wireToolPointer(gone, widget, {}, {}, () => {}).abort();
    await new Promise(resolve => setTimeout(resolve, 50));
    expect(gone.toolCanvas.hasAttribute('tabindex')).toBe(false);
  });
});

describe('the table of a canvas instrument', () => {
  const widget = {
    animated: false,
    table: v => [
      {
        caption: 'A curve',
        columns: [
          { name: 'x', values: [1, 2, 3] },
          { name: 'y', values: [v.k, v.k * 2, v.k * 3] },
        ],
      },
    ],
  };

  test('is a closed disclosure under the readout, drawn only when it is opened', async () => {
    const els = panel();
    syncToolTable(els, widget, { k: 1 }, undefined, {});
    await new Promise(resolve => setTimeout(resolve, 50));
    const box = els.toolReadout.nextElementSibling;
    expect(box.matches('details.inv-tool-table')).toBe(true);
    expect(box.open).toBe(false);
    expect(box.querySelector('table')).toBeNull();
    box.open = true;
    box.dispatchEvent(new Event('toggle'));
    await new Promise(resolve => setTimeout(resolve, 50));
    const table = box.querySelector('table');
    expect(table.getAttribute('aria-rowcount')).toBe('4');
    expect(table.querySelector('caption').textContent).toMatch(/A curve/);
    clearToolTable();
  });

  test('follows the values, and a widget with no table has none', async () => {
    const els = panel();
    syncToolTable(els, widget, { k: 1 }, undefined, {});
    await new Promise(resolve => setTimeout(resolve, 50));
    const box = els.toolReadout.nextElementSibling;
    box.open = true;
    box.dispatchEvent(new Event('toggle'));
    await new Promise(resolve => setTimeout(resolve, 50));
    syncToolTable(els, widget, { k: 10 }, undefined, {});
    await new Promise(resolve => setTimeout(resolve, 50));
    const cells = [...box.querySelectorAll('tbody tr:last-child td')].map(
      td => td.textContent
    );
    expect(cells).toEqual(['3', '3.00', '30.0']);
    syncToolTable(els, {}, {}, undefined, {});
    expect(document.querySelector('.inv-tool-table')).toBeNull();
  });
});

describe('the table component for a series', () => {
  const series = n => ({
    label: 'curve',
    x: Array.from({ length: n }, (_, i) => i),
    y: Array.from({ length: n }, (_, i) => i * 1.2345),
  });
  const parts = {
    xTitle: 'time',
    yTitle: 'flux',
    ticks: {
      x: [
        [0, '0'],
        [5, '5'],
      ],
      y: [[0, '0']],
    },
  };

  test('holds every row of a series, at three figures, and the numbers on its axes', () => {
    const box = document.createElement('details');
    const view = mountSeriesTable(box);
    view.drawSeries([series(8)], parts, 'en');
    const table = box.querySelector('table');
    expect(table.getAttribute('aria-rowcount')).toBe('9');
    const last = [...table.querySelectorAll('tbody tr:last-child td')].map(
      td => td.textContent
    );
    expect(last).toEqual(['8', '7.00', '8.64']);
    const headers = [...table.querySelectorAll('thead th')].map(
      th => th.textContent
    );
    expect(headers).toEqual(['Row', 'time', 'flux']);
    const axes = [...box.querySelectorAll('table')].pop();
    expect(axes.textContent).toMatch(/Horizontal axis.*0, 5/);
    expect(axes.textContent).toMatch(/Vertical axis.*0/);
  });

  test('a hidden series has no table and a long one can be paged without a key', () => {
    const box = document.createElement('details');
    const view = mountSeriesTable(box);
    view.drawSeries([{ ...series(3), hidden: true }], parts, 'en');
    expect(box.querySelectorAll('table[role="grid"]').length).toBe(0);
    expect(box.textContent).toMatch(/No series is showing/);
    view.drawSeries([series(120)], parts, 'en');
    const buttons = [...box.querySelectorAll('button')].map(b => b.textContent);
    expect(buttons).toEqual(['Earlier rows', 'Later rows']);
    box.querySelectorAll('button')[1].click();
    expect(box.querySelector('caption').textContent).toMatch(
      /51 to 100 of 120/
    );
  });

  test('says its words in Spanish', () => {
    const box = document.createElement('details');
    mountSeriesTable(box).drawSeries([series(3)], parts, 'es');
    expect(box.querySelector('h4').textContent).toBe(
      'Tabla de los puntos dibujados'
    );
    expect(box.querySelector('thead th').textContent).toBe('Fila');
    expect(box.textContent).toMatch(/Eje horizontal/);
  });
});

describe('the instruments that draw with the plot component all have the table', () => {
  const files = readdirSync(path.join(ROOT, 'js')).filter(f =>
    /Widgets\.js$/.test(f)
  );

  test('every one makes its chart through chartHost, and chartHost turns the table on', () => {
    const own = files.filter(f => /\bcreateChart\b/.test(read(`js/${f}`)));
    expect(own).toEqual([]);
    const hosted = files.filter(f => /\bchartHost\b/.test(read(`js/${f}`)));
    expect(hosted.length).toBe(20);
    expect(read('js/plot/mount.js')).toMatch(/table: true/);
    expect(read('js/plot/chart.js')).toMatch(/opts\.table/);
  });
});

describe('what is not closed is recorded, with a reason and an owner', () => {
  let widgets;
  beforeAll(async () => {
    widgets = await import('../js/widgets.js');
    await widgets.whenWidgetsReady();
  });

  const lists = () => [
    record.tables.deferred,
    record.tables.numbers,
    record.tables.diagram,
  ];

  test('each list has its reason and its owner', () => {
    for (const list of lists()) {
      expect(list.reason.length).toBeGreaterThan(80);
      if (list !== record.tables.diagram)
        expect(list.owner.length).toBeGreaterThan(20);
      expect(list.ids.length).toBeGreaterThan(0);
    }
  });

  test('every listed id is an instrument, and none that has a table is still listed', () => {
    for (const id of lists().flatMap(l => l.ids)) {
      const widget = widgets.getWidget(id);
      expect({ [id]: Boolean(widget) }).toEqual({ [id]: true });
      if (!record.tables.numbers.ids.includes(id))
        expect({ [id]: typeof widget.table }).not.toEqual({ [id]: 'function' });
    }
    for (const id of record.tables.hooks)
      expect({ [id]: typeof widgets.getWidget(id).table }).toEqual({
        [id]: 'function',
      });
  });

  test('a hook is not also deferred', () => {
    for (const id of record.tables.hooks)
      expect(record.tables.deferred.ids).not.toContain(id);
  });

  test('a table of what is drawn is built from the arrays the drawing uses, and every column has its rows', () => {
    for (const id of record.tables.hooks) {
      const widget = widgets.getWidget(id);
      const values = widgets.widgetDefaults(widget, {});
      for (const table of widget.table(values, undefined, { id })) {
        expect(table.caption.length).toBeGreaterThan(0);
        const [first, ...rest] = table.columns;
        expect(first.values.length).toBeGreaterThan(0);
        for (const column of rest)
          expect({ [`${id} ${column.name}`]: column.values.length }).toEqual({
            [`${id} ${column.name}`]: first.values.length,
          });
        for (const column of table.columns)
          for (const v of column.values) expect(Number.isFinite(v)).toBe(true);
      }
    }
  });

  test('every walk-state family file is accounted for: one state each, or a reason there is none', () => {
    const contract = JSON.parse(read('tools/interaction-contract.json'));
    const states = new Set(
      contract.inventory.states
        .filter(s => s.id.startsWith('instrument.'))
        .map(s => `js/${s.id.slice('instrument.'.length)}Widgets.js`)
    );
    const exempt = new Set(Object.keys(record.noWalkState));
    const all = readdirSync(path.join(ROOT, 'js'))
      .filter(f => /Widgets\.js$/.test(f))
      .map(f => `js/${f}`);
    for (const file of all)
      expect({ [file]: states.has(file) !== exempt.has(file) }).toEqual({
        [file]: true,
      });
    for (const reason of Object.values(record.noWalkState))
      expect(reason.length).toBeGreaterThan(30);
  });

  test('the six instruments that start by themselves have their Run control, and no motion row is a gap', () => {
    const motion = JSON.parse(read('tools/motion-inventory.json'));
    expect(motion.js.filter(row => row.treatment === 'gap')).toEqual([]);
    for (const id of record.selfStarting.ids)
      expect({ [id]: Boolean(widgets.getWidget(id)) }).toEqual({ [id]: true });
    const source =
      read('js/resonanceWidgets.js') + read('js/exoplanetMotion.js');
    expect(source).toMatch(/Run/);
  });

  test('each recorded gap says its state', () => {
    const states = new Set(['closed', 'declared and left', 'not built']);
    expect(record.gaps.map(g => g.id)).toEqual([
      'observer-handle',
      'K2',
      'K1',
      'K3',
      'typed-coordinates',
    ]);
    for (const gap of record.gaps) expect(states.has(gap.state)).toBe(true);
  });
});

// A digit sequence of a step's key that a table also holds by coincidence of
// units, each read and found not to carry the answer.
const COINCIDENCES = new Set([
  // Day 180 of the year against a solar longitude of 180 degrees.
  'the-sun-through-the-year:equinox-longitude:sky-seasons:180',
  // A day number in the half-year table against the 177 days between two dates
  // the readout already lists (the table holds events by day since the start of
  // the half year, not the interval the step asks for).
  'phases-and-eclipses:months-between:sky-eclipses:177',
]);

describe('a table carries no more than the picture and the readout', () => {
  let widgets;
  let lessons;
  beforeAll(async () => {
    widgets = await import('../js/widgets.js');
    await widgets.whenWidgetsReady();
    const registry = await import('../js/data/investigations/registry.js');
    lessons = [];
    for (const id of registry.investigationIds())
      lessons.push(await registry.loadInvestigation(id, 'en'));
  });

  const sequences = number => {
    // The digits of a step's key, as a reader would write them: 724.4 is 7244.
    const text = String(number)
      .replace(/[^0-9]/g, '')
      .replace(/^0+/, '');
    return text.length >= 2 ? [text] : [];
  };
  const digits = text => String(text).replace(/[^0-9]/g, '');

  test('for each step that asks for a reading, no table cell holds a digit sequence of its key that the readout does not also show', () => {
    let checked = 0;
    for (const lesson of lessons)
      for (const step of lesson.steps) {
        const tool = step.tool;
        if (!tool?.id || !record.tables.hooks.includes(tool.id)) continue;
        const key = [step.answer, step.expected, step.value].filter(
          Number.isFinite
        );
        if (!key.length) continue;
        const widget = widgets.getWidget(tool.id);
        const values = widgets.widgetDefaults(
          widget,
          tool.start ?? tool.values
        );
        const shown = widget
          .readout(values, undefined, tool)
          .map(r => digits(`${r.label}${r.value}`))
          .join('|');
        const cells = widget
          .table(values, undefined, tool)
          .flatMap(t => t.columns.flatMap(c => c.values))
          .map(v => digits(formatNumber(v, { sig: 3, locale: 'en' })));
        for (const answer of key.flatMap(sequences)) {
          checked++;
          if (shown.includes(answer)) continue;
          // Not a leak: a day count that equals an angle the step asks for.
          if (COINCIDENCES.has(`${lesson.id}:${step.sid}:${tool.id}:${answer}`))
            continue;
          expect({
            [`${lesson.id} ${step.sid}: ${tool.id} prints ${answer} in its table and not in its readout`]:
              cells.filter(c => c === answer),
          }).toEqual({
            [`${lesson.id} ${step.sid}: ${tool.id} prints ${answer} in its table and not in its readout`]:
              [],
          });
        }
      }
    expect(checked).toBeGreaterThan(0);
  });
});
