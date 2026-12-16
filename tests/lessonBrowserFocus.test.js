// =============================================================================
// The lesson browser keeps keyboard focus when it redraws
// -----------------------------------------------------------------------------
// The dialog redraws its cards when the language's catalog arrives, when the
// language changes under it, and on every search or filter. Each of those
// replaces the control that has focus, and a replaced control leaves focus on
// the page body while the dialog is open: a keyboard or screen-reader reader
// is dropped out of the list with no event to say so. The redraw now puts it
// back on the same control, or on the first card, or on the search box.
// =============================================================================

import {
  describe,
  test,
  expect,
  beforeEach,
  afterEach,
  jest,
} from '@jest/globals';
import {
  bindChooser,
  setChooserElements,
  renderBrowser,
  resetBrowserFilters,
  wireBrowserFilters,
} from '../js/investigations/browser.js';
import { MANIFEST } from '../js/data/investigations/registry.js';

const ids = () =>
  [...document.querySelectorAll('#list .inv-card')].map(
    card => card.dataset.investigation
  );

function mount() {
  document.body.innerHTML = `
    <button id="outside" type="button">Outside</button>
    <div id="browser">
      <div id="content" tabindex="-1">
        <input id="search" type="search">
        <select id="subject"></select><select id="length"></select>
        <select id="calc"></select><select id="progress"></select>
        <button id="clear" type="button" hidden>Clear</button>
        <p id="count"></p><p id="level"></p>
        <section id="sequences"><div id="sequenceList"></div></section>
        <h4 id="all">All</h4>
        <div id="list"></div>
        <div id="empty" hidden><span id="emptyText"></span>
          <button id="emptyAction" type="button"></button></div>
      </div>
    </div>`;
  const $ = id => document.getElementById(id);
  setChooserElements({
    browser: $('browser'),
    browserContent: $('content'),
    search: $('search'),
    filterSubject: $('subject'),
    filterLength: $('length'),
    filterCalculation: $('calc'),
    filterProgress: $('progress'),
    filterClear: $('clear'),
    count: $('count'),
    level: $('level'),
    sequences: $('sequences'),
    sequenceList: $('sequenceList'),
    allHeading: $('all'),
    list: $('list'),
    empty: $('empty'),
    emptyText: $('emptyText'),
    emptyAction: $('emptyAction'),
  });
}

describe('the lesson browser redraw', () => {
  beforeEach(() => {
    bindChooser({
      progressFor: () => ({ started: false, done: 0, total: 0, at: 1 }),
      openInvestigation: () => Promise.resolve(),
      loadDialogs: () => Promise.resolve({}),
      dialogs: () => null,
    });
    resetBrowserFilters();
    mount();
    renderBrowser();
  });

  afterEach(() => {
    setChooserElements({});
    document.body.innerHTML = '';
    jest.useRealTimers();
  });

  test('there are lessons to draw', () => {
    expect(MANIFEST.length).toBeGreaterThan(2);
    expect(ids().length).toBe(MANIFEST.length);
  });

  test('a card that had focus is replaced and the new card has it', () => {
    const card = document.querySelectorAll('#list .inv-card')[1];
    card.focus();
    expect(document.activeElement).toBe(card);

    renderBrowser();

    expect(card.isConnected).toBe(false);
    const now = document.activeElement;
    expect(now).not.toBe(document.body);
    expect(now.closest('#content')).not.toBeNull();
    expect(now.dataset.investigation).toBe(card.dataset.investigation);
  });

  test('a row of a curated sequence keeps focus on the same lesson in the same sequence', () => {
    const rows = [...document.querySelectorAll('[data-sequence-lesson]')];
    expect(rows.length).toBeGreaterThan(1);
    const row = rows[rows.length - 1];
    row.focus();
    const seq = row.closest('[data-seq]').dataset.seq;

    renderBrowser();

    expect(row.isConnected).toBe(false);
    const now = document.activeElement;
    expect(now.dataset.sequenceLesson).toBe(row.dataset.sequenceLesson);
    expect(now.closest('[data-seq]').dataset.seq).toBe(seq);
  });

  test("the objectives disclosure of a card keeps focus on that card's disclosure", () => {
    const summary = document.querySelectorAll(
      '#list [data-objectives] > summary'
    )[2];
    const id = summary.parentNode.dataset.objectives;
    summary.focus();

    renderBrowser();

    expect(summary.isConnected).toBe(false);
    expect(document.activeElement.localName).toBe('summary');
    expect(document.activeElement.parentNode.dataset.objectives).toBe(id);
  });

  test('a search that removes the focused card sends focus to the first card', () => {
    jest.useFakeTimers();
    wireBrowserFilters({});
    const last = [...document.querySelectorAll('#list .inv-card')].pop();
    last.focus();

    // Type the first lesson's title so that only it can match.
    const first = MANIFEST[0];
    const search = document.getElementById('search');
    search.value = first.title;
    search.dispatchEvent(new Event('input'));
    jest.advanceTimersByTime(200);

    expect(last.isConnected).toBe(false);
    const now = document.activeElement;
    expect(now).not.toBe(document.body);
    expect(now.closest('#list')).not.toBeNull();
    expect(now.classList.contains('inv-card')).toBe(true);
  });

  test('with no lessons left, focus goes to the search box', () => {
    jest.useFakeTimers();
    wireBrowserFilters({});
    document.querySelector('#list .inv-card').focus();

    const search = document.getElementById('search');
    search.value = 'zzzz no lesson is called this zzzz';
    search.dispatchEvent(new Event('input'));
    jest.advanceTimersByTime(200);

    expect(document.querySelectorAll('#list .inv-card').length).toBe(0);
    expect(document.activeElement).toBe(search);
  });

  test('the button of the empty message keeps focus through a redraw that keeps it', () => {
    resetBrowserFilters();
    const search = document.getElementById('search');
    jest.useFakeTimers();
    wireBrowserFilters({});
    search.value = 'zzzz no lesson is called this zzzz';
    search.dispatchEvent(new Event('input'));
    jest.advanceTimersByTime(200);
    const action = document.getElementById('emptyAction');
    action.focus();
    expect(document.activeElement).toBe(action);

    // The language arrives while it is focused: a redraw that keeps it empty.
    renderBrowser();
    expect(document.activeElement).toBe(action);
  });

  test('a control the redraw does not replace keeps focus where it was', () => {
    const search = document.getElementById('search');
    search.focus();
    renderBrowser();
    expect(document.activeElement).toBe(search);
  });

  test('focus outside the dialog is left alone', () => {
    const outside = document.getElementById('outside');
    outside.focus();
    renderBrowser();
    expect(document.activeElement).toBe(outside);
  });
});
