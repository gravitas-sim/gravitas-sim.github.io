// =============================================================================
// The Compare table for pinned bodies
// -----------------------------------------------------------------------------
// Two pinned cards held side by side are two columns of numbers to read across
// the gap between them. With a second body pinned, this is the same numbers as
// one table: a row for each quantity, a column for each body. It is a table
// because the table is the form (one reader reads along a row, another has the
// row and column headers read to them), and it is not a second set of numbers:
// every cell is the string the inspector's own row for that body prints, taken
// from the same view model (buildInspectorView), in the same units.
//
// The model is pure, so it is tested without a page; js/inspectorWindow.js
// owns the element and calls these at the pinned cards' own ten a second.
// =============================================================================

import { bodyWords } from './bodiesWords.js';
import { getLocale } from './i18n/index.js';

const escapeHtml = value =>
  String(value).replace(
    /[&<>"']/g,
    c =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[
        c
      ]
  );

/**
 * The table's rows.
 *
 * One row for each quantity any pinned body prints, in the order the first
 * body that prints it gives. A label that one body prints twice is two rows,
 * matched by occurrence. A body that does not print a quantity shows a dash.
 *
 * @param {Array<{view: object}>} pins - Pinned bodies with their inspector views
 * @returns {Array<{key: string, label: string, cells: string[]}>} Rows
 */
export function compareRows(pins) {
  const rows = [];
  const byKey = new Map();
  pins.forEach((pin, column) => {
    const seen = new Map();
    for (const group of pin.view.groups) {
      for (const row of group.rows) {
        const n = (seen.get(row.label) ?? 0) + 1;
        seen.set(row.label, n);
        const key = `${row.label}\u0000${n}`;
        let entry = byKey.get(key);
        if (!entry) {
          entry = {
            key,
            label: row.label,
            cells: pins.map(() => '—'),
          };
          byKey.set(key, entry);
          rows.push(entry);
        }
        entry.cells[column] = String(row.value);
      }
    }
  });
  return rows;
}

/**
 * The table's markup.
 *
 * @param {Array<{view: object}>} pins - Pinned bodies with their inspector views
 * @param {(id: string) => string} say - The words
 * @returns {string} HTML
 */
export function renderCompare(pins, say) {
  const head = pins
    .map(
      p =>
        `<th scope="col"><span class="insp-compare-name">${escapeHtml(p.view.name)}</span>` +
        `<span class="insp-compare-kind">${escapeHtml(p.view.kind)}</span></th>`
    )
    .join('');
  const body = compareRows(pins)
    .map(
      row =>
        `<tr><th scope="row">${escapeHtml(row.label)}</th>` +
        row.cells.map(c => `<td>${c}</td>`).join('') +
        `</tr>`
    )
    .join('');
  return (
    `<h3 class="insp-compare-title">${escapeHtml(say('compare.title'))}</h3>` +
    `<table class="insp-compare-table"><caption class="visually-hidden">${escapeHtml(say('compare.caption'))}</caption>` +
    `<thead><tr><th scope="col">${escapeHtml(say('compare.quantity'))}</th>${head}</tr></thead>` +
    `<tbody>${body}</tbody></table>`
  );
}

/**
 * Bring the table in the page up to date, touching only text that changed.
 *
 * @param {HTMLElement} el - The compare card
 * @param {Array<{view: object}>} pins - Pinned bodies with their inspector views
 * @returns {boolean} False if the rows or columns differ, and a rebuild is due
 */
export function patchCompare(el, pins) {
  const rows = compareRows(pins);
  const trs = el.querySelectorAll('tbody tr');
  if (trs.length !== rows.length) return false;
  const heads = el.querySelectorAll('thead th');
  if (heads.length !== pins.length + 1) return false;
  // Swapped pins or a renamed body: the headers say whose column it is.
  for (let c = 0; c < pins.length; c++) {
    const name = heads[c + 1].querySelector('.insp-compare-name')?.textContent;
    const kind = heads[c + 1].querySelector('.insp-compare-kind')?.textContent;
    if (
      name !== String(pins[c].view.name) ||
      kind !== String(pins[c].view.kind)
    )
      return false;
  }
  for (let i = 0; i < rows.length; i++) {
    const tds = trs[i].querySelectorAll('td');
    if (tds.length !== pins.length) return false;
    if (trs[i].querySelector('th').textContent !== rows[i].label) return false;
    rows[i].cells.forEach((cell, c) => {
      if (tds[c].innerHTML !== cell) tds[c].innerHTML = cell;
    });
  }
  return true;
}

/**
 * Show, update or remove the compare card for the pinned bodies.
 *
 * @param {HTMLElement} host - #pinnedInspectors
 * @param {?HTMLElement} el - The card now, or null
 * @param {Array<{view: object}>} pins - Pinned bodies with their inspector views
 * @returns {Promise<?HTMLElement>} The card, or null with fewer than two bodies
 */
export async function syncCompare(host, el, pins) {
  if (pins.length < 2) {
    el?.remove();
    return null;
  }
  // The title and caption are in the language of the build, so a change of
  // language is a rebuild.
  if (el && el.dataset.locale === getLocale() && patchCompare(el, pins))
    return el;
  const say = await bodyWords();
  const card = el ?? document.createElement('div');
  card.className = 'insp-pin insp-compare';
  card.setAttribute('role', 'region');
  card.setAttribute('aria-label', say('compare.title'));
  card.tabIndex = 0;
  card.dataset.locale = getLocale();
  card.innerHTML = renderCompare(pins, say);
  if (!card.isConnected) host.appendChild(card);
  return card;
}
