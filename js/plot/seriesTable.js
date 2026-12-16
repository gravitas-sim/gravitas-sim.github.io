// =============================================================================
// The table of what a series chart draws (instrument access)
// -----------------------------------------------------------------------------
// A chart that an instrument draws offers its points as a table, built from the
// arrays the chart was given (`parts().series`, the newest `cap` points as
// drawn), through the plot's own table (./table.js): one table for each series
// that is showing, then the axes' tick values, which are numbers on the picture
// too. js/plot/access.js fetches this when the reader opens the chart's
// disclosure, and a chart that is never opened never loads it.
//
// What a table is. It lists what is drawn, at the three figures the chart's
// own readout uses, and nothing that says what the drawing means: no caption
// names a shape, a trend or a relation, so it carries no more than the picture
// does, on a step that holds a prediction and on one that asks for a reading.
// =============================================================================

import { formatNumber } from '../format.js';
import { registerMessages } from '../i18n/index.js';
import { EN_TABLEWORDS } from '../i18n/en.tablewords.js';
import { ES_TABLEWORDS } from '../i18n/es.tablewords.js';
import { listeners } from '../listeners.js';
import { createSelection } from './select.js';
import { createTable } from './table.js';

registerMessages('en', EN_TABLEWORDS);
registerMessages('es', ES_TABLEWORDS);

const WORDS = {
  en: {
    heading: 'Table of the points drawn',
    row: 'Row',
    missing: 'missing',
    uncertainty: 'uncertainty',
    range: ({ first, last, n }) => `Rows ${first} to ${last} of ${n}.`,
    caption: (name, x, y) => `${name}: ${y} against ${x}.`,
    previous: 'Earlier rows',
    next: 'Later rows',
    axes: 'The numbers on the axes',
    xAxis: 'Horizontal axis',
    yAxis: 'Vertical axis',
    none: 'No series is showing.',
  },
  es: {
    heading: 'Tabla de los puntos dibujados',
    row: 'Fila',
    missing: 'falta',
    uncertainty: 'incertidumbre',
    range: ({ first, last, n }) => `Filas ${first} a ${last} de ${n}.`,
    caption: (name, x, y) => `${name}: ${y} frente a ${x}.`,
    previous: 'Filas anteriores',
    next: 'Filas siguientes',
    axes: 'Los números de los ejes',
    xAxis: 'Eje horizontal',
    yAxis: 'Eje vertical',
    none: 'No se muestra ninguna serie.',
  },
};

let count = 0;

/**
 * Mount tables into a disclosure: an instrument chart's, or the panel's own.
 * @param {HTMLElement} box - The disclosure; the tables go in a section of it
 * @returns {{drawSeries: Function, drawTables: Function, destroy: Function}}
 */
export function mountSeriesTable(box) {
  const listen = listeners();
  const section = document.createElement('section');
  const heading = document.createElement('h4');
  const body = document.createElement('div');
  section.append(heading, body);
  box.append(section);

  /**
   * Draw tables. Each is `{caption, columns: [{name, values, sigma?}]}`, the
   * first column the one the rest are against; `axes` is `[[name, labels]]`.
   * @param {object[]} tables
   * @param {string} lang - 'en' or 'es'
   * @param {Array<[string, string[]]>} [axes]
   */
  function drawTables(tables, lang, axes = []) {
    const w = WORDS[lang] ?? WORDS.en;
    const number = v => formatNumber(v, { sig: 3, locale: lang });
    heading.textContent = w.heading;
    const nodes = [];
    if (!tables.length) {
      const none = document.createElement('p');
      none.textContent = w.none;
      nodes.push(none);
    }
    for (const t of tables) {
      const table = document.createElement('table');
      table.id = `ocTable${++count}`;
      const columns = t.columns.map((c, i) => ({
        id: `c${i}`,
        name: c.name,
        role: c.role ?? (i ? 'value' : 'x'),
        unit: null,
        values: Array.from(c.values),
      }));
      const view = createTable(table, {
        announce: () => {},
        describe: () => '',
        number,
        range: w.range,
        labels: { row: w.row, masked: '', missing: w.missing, notStated: '' },
      });
      view.draw(
        { kind: 'table', columns },
        {
          selection: createSelection(columns[0].values.length),
          caption: t.caption,
        }
      );
      nodes.push(scrolled(table));
      if (columns[0].values.length > 50) nodes.push(pager(view, w, listen));
    }
    const listed = axes.filter(([, list]) => list?.length);
    if (listed.length) {
      const table = document.createElement('table');
      const caption = document.createElement('caption');
      caption.textContent = w.axes;
      const rows = listed.map(([name, list]) => {
        const tr = document.createElement('tr');
        const th = document.createElement('th');
        th.scope = 'row';
        th.textContent = name;
        const td = document.createElement('td');
        td.textContent = list.join(', ');
        tr.append(th, td);
        return tr;
      });
      table.append(caption, ...rows);
      nodes.push(scrolled(table));
    }
    body.replaceChildren(...nodes);
  }

  /** The tables of a chart's series, and its axes' tick labels. */
  function drawSeries(series, parts, lang) {
    const w = WORDS[lang] ?? WORDS.en;
    const x = parts.xTitle || 'x';
    const tables = series
      .filter(s => !s.hidden && s.x?.length)
      .map(s => ({
        caption: w.caption(s.label, x, parts.yTitle || s.label),
        columns: [
          { name: x, values: s.x },
          { name: parts.yTitle || s.label, values: s.y },
          ...(s.sigma
            ? [{ name: w.uncertainty, values: s.sigma, role: 'error' }]
            : []),
        ],
      }));
    const ticks = list => (list ?? []).map(([, label]) => label);
    drawTables(tables, lang, [
      [w.xAxis, ticks(parts.ticks?.x)],
      [w.yAxis, ticks(parts.ticks?.y)],
    ]);
  }

  return {
    drawSeries,
    drawTables,
    destroy() {
      listen.off();
      section.remove();
    },
  };
}

const TABLE_WORDS = {
  en: 'Table of what the picture draws',
  es: 'Tabla de lo que dibuja la imagen',
};

const shown = new WeakMap();

/**
 * The disclosure under an instrument's readout, made when its widget declares
 * a `table` (js/widgets.js, syncToolTable): closed, it draws nothing; open, it
 * follows the instrument's values.
 * @param {object} els - The panel's elements
 * @param {object} widget - Declares `table(values, ctx, spec)`
 * @param {object} values - Its control values
 * @param {?object} ctx - The live context
 * @param {object} spec - The step's tool spec
 */
export function syncToolTable(els, widget, values, ctx, spec) {
  let box = document.querySelector('.inv-tool-table');
  if (!box) {
    box = document.createElement('details');
    box.className = 'inv-tool-table';
    box.append(document.createElement('summary'));
    box.ontoggle = () => showToolTable(box, ...box.latest);
    els.toolReadout.after(box);
  }
  const lang = document.documentElement.lang === 'es' ? 'es' : 'en';
  box.latest = [widget, values, ctx, spec, lang];
  box.firstChild.textContent = TABLE_WORDS[lang];
  if (box.open) showToolTable(box, ...box.latest);
}

/*
 * Draw the table of an instrument whose disclosure is open: built from the
 * widget's own `table` hook, redrawn only when what it lists has changed, so a
 * reader moving along a row of it is not put back at the first, and an
 * animated instrument no more than a few times a second.
 * @param {HTMLElement} box - The panel's disclosure
 * @param {object} widget - Declares `table(values, ctx, spec)`
 * @param {object} values - Its control values
 * @param {?object} ctx - The live context
 * @param {object} spec - The step's tool spec
 * @param {string} lang - 'en' or 'es'
 */
function showToolTable(box, widget, values, ctx, spec, lang) {
  const state = shown.get(box) ?? { sig: '', at: 0 };
  shown.set(box, state);
  if (widget.animated && Date.now() - state.at < 400) return;
  const tables = widget.table(values, ctx, spec);
  const sig = `${lang}|${JSON.stringify(tables)}`;
  if (sig === state.sig) return;
  state.sig = sig;
  state.at = Date.now();
  box.view ??= mountSeriesTable(box);
  box.view.drawTables(tables, lang);
}

/** A table wider than its panel scrolls across inside its own box, not off the page. */
function scrolled(table) {
  const box = document.createElement('div');
  box.style.overflowX = 'auto';
  box.append(table);
  return box;
}

/** Two buttons that turn a long table's pages, for a reader with no keys. */
function pager(view, w, listen) {
  const bar = document.createElement('p');
  for (const [text, by] of [
    [w.previous, -1],
    [w.next, 1],
  ]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'ui-button subtle';
    button.textContent = text;
    listen(button, 'click', () => view.turn(by));
    bar.append(button);
  }
  return bar;
}
