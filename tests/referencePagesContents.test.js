/* global DOMParser */
import { describe, test, expect } from '@jest/globals';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { groupAnchor } from '../js/explain/where.js';
import { DEFINITIONS, TOPICS } from '../tools/glossary-science.mjs';
import {
  METHODS,
  NOUNS,
  RETIRED,
  STAY,
  termAnchor,
} from '../tools/glossary.mjs';

// =============================================================================
// The validation and glossary pages are findable
// -----------------------------------------------------------------------------
// Both pages open with their common tasks and a contents list; every id the
// pages had is still there; the validation page's area anchors (`g-<slug>`)
// come from the same grouping that makes the tables and the contents list; and
// the glossary's contents and counts are written by its generator.
// =============================================================================

const REPO = path.resolve(import.meta.dirname, '..');
const read = f => readFileSync(path.join(REPO, f), 'utf8');
const parse = f => new DOMParser().parseFromString(read(f), 'text/html');
const ids = d => new Set([...d.querySelectorAll('[id]')].map(e => e.id));

const VALIDATION_IDS = [
  'verdict',
  'valScore',
  'valScoreLabel',
  'valDate',
  'valElapsed',
  'valGroups',
  'valSources',
  'valRunNote',
  'valRunBtn',
  'valRunBar',
  'valRunResult',
  'kinds',
  'valKinds',
  'margin',
  'valChart',
  'valChartCaption',
  'valExact',
  'areas',
  'valFilters',
  'valGroups2',
  'limits',
];
const GLOSSARY_IDS = [
  'nouns',
  'nouns-h',
  'scenario',
  'investigation',
  'activity',
  'dataset',
  'experiment',
  'course',
  'evidence',
  'package',
  'terms',
  'terms-h',
  'terms-light',
  'terms-motion',
  'terms-planets',
  'terms-stars',
  'terms-spectra',
  'terms-galaxies',
  'terms-inference',
  'uncertainty',
  'uncertainty-h',
  'method-data',
  'method-model',
  'method-scaled',
  'method-profile',
  'method-propagated',
  'method-stated',
  'method-limit',
  'method-exact',
  'retired',
  'retired-h',
  'stay',
  'stay-h',
];

describe('validation page', () => {
  const doc = parse('validation/index.html');
  const have = ids(doc);

  test('keeps every id it had', () => {
    for (const id of VALIDATION_IDS) expect(have.has(id)).toBe(true);
  });

  test('opens with three tasks: the run itself, the areas and the limits', () => {
    const tasks = doc.querySelector('.doc-tasks');
    expect(tasks).not.toBeNull();
    const items = [...tasks.querySelectorAll(':scope > ul > li')];
    expect(items).toHaveLength(3);
    // The first task holds the control that does it, with its progress and result.
    const run = items[0];
    expect(run.id).toBe('run');
    for (const id of ['valRunNote', 'valRunBtn', 'valRunBar', 'valRunResult'])
      expect(run.querySelector(`#${id}`)).not.toBeNull();
    expect(run.querySelector('button#valRunBtn')).not.toBeNull();
    // The second and third are links, and every link lands on an element of the page.
    const hrefs = [...tasks.querySelectorAll('li .gs-en a')].map(a =>
      a.getAttribute('href')
    );
    expect(hrefs).toEqual(['#areas-contents', '#limits']);
    for (const h of hrefs) expect(have.has(h.slice(1))).toBe(true);
    // On a phone the second task is the area list itself, in the card.
    expect(items[1].querySelector('#areas-card')).not.toBeNull();
    expect(have.has('valNow')).toBe(true);
  });

  test('the contents name the limits first and keep the other three', () => {
    const nav = doc.querySelector('nav#contents');
    expect(nav.getAttribute('aria-labelledby')).toBe('contents-h');
    const hrefs = [...nav.querySelectorAll('ol .gs-en a')].map(a =>
      a.getAttribute('href')
    );
    expect(hrefs).toEqual(['#limits', '#kinds', '#margin', '#areas']);
    expect(have.has('areas-contents')).toBe(true);
  });

  test('every area has a unique anchor, written by one rule', () => {
    const data = JSON.parse(read('validation/data.json'));
    const groups = [...new Set(data.checks.map(c => c.group))];
    const anchors = groups.map(g => groupAnchor(g));
    expect(new Set(anchors).size).toBe(groups.length);
    for (const a of anchors) expect(a).toMatch(/^g-[a-z0-9]+(-[a-z0-9]+)*$/);
    const js = read('js/validationPage.js');
    // The tables and the contents list both use the grouping and the slug.
    expect(js).toMatch(
      /groupChecks\(checks\)[\s\S]*id="g-\$\{esc\(slug\(g\.name\)\)\}"/
    );
    expect(js).toMatch(/href="#g-\$\{esc\(slug\(g\.name\)\)\}"/);
    expect(js).not.toMatch(/\b\d+ checks\b.*pass/);
  });

  test('the count and the date are read from the results, never typed', () => {
    const js = read('js/validationPage.js');
    expect(js).toMatch(/data\.passed/);
    expect(js).toMatch(/data\.generatedAt/);
    const main = read('validation/index.html').split('<main')[1];
    expect(main).not.toMatch(/\b517\b/);
  });

  test('the area list is a closed disclosure at phone width, in the second task', () => {
    const js = read('js/validationPage.js');
    expect(js).toMatch(/<details class="ui-disclosure">/);
    expect(js).not.toMatch(/<details class="ui-disclosure" open/);
    // It is written into the card (phone) and into the contents (wide), from one list.
    expect(js).toMatch(/\$\('areas-card'\)/);
    expect(js).toMatch(/\$\('areas-contents'\)/);
    expect(js).toMatch(/const items = groups/);
  });

  test('the run control is not in a section of its own any more', () => {
    expect(doc.querySelector('section.val-run')).toBeNull();
    expect(doc.querySelector('.doc-tasks #valRunBtn')).not.toBeNull();
  });
});

describe('glossary page', () => {
  const doc = parse('glossary/index.html');
  const have = ids(doc);

  test('keeps every id it had', () => {
    for (const id of GLOSSARY_IDS) expect(have.has(id)).toBe(true);
  });

  test('keeps the anchor of every term', () => {
    for (const id of Object.keys(DEFINITIONS))
      expect(have.has(termAnchor(id))).toBe(true);
  });

  test('gives each word that stays an id', () => {
    for (const s of STAY) {
      const slug = s.en[0]
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      expect(have.has(termAnchor(`stay-${slug}`))).toBe(true);
    }
  });

  test('lists its five sections in the contents and every topic in the first task', () => {
    const nav = doc.querySelector('nav#contents');
    const sections = [...nav.querySelectorAll('ol a')].map(a =>
      a.getAttribute('href')
    );
    expect(sections).toEqual([
      '#nouns',
      '#terms',
      '#uncertainty',
      '#retired',
      '#stay',
    ]);
    const first = doc.querySelector('.doc-tasks > ul > li');
    const topics = first.querySelector('ul#terms-contents');
    expect(topics).not.toBeNull();
    expect(topics.querySelectorAll('a')).toHaveLength(TOPICS.length);
    for (const t of TOPICS)
      expect(topics.querySelectorAll(`a[href="#terms-${t.id}"]`)).toHaveLength(
        1
      );
    for (const a of doc.querySelectorAll(
      '.doc-tasks a[href^="#"], nav#contents a[href^="#"]'
    ))
      expect(have.has(a.getAttribute('href').slice(1))).toBe(true);
  });

  test('the three tasks are links, not text: none shows markup', () => {
    const tasks = doc.querySelector('.doc-tasks');
    expect(tasks.textContent).not.toMatch(/[<>]/);
    const hrefs = [...tasks.querySelectorAll('li > .gs-en a')].map(a =>
      a.getAttribute('href')
    );
    expect(hrefs).toEqual(['#retired', '#nouns']);
    // The Spanish half carries the same links.
    const es = [...tasks.querySelectorAll('li > .gs-es a')].map(a =>
      a.getAttribute('href')
    );
    expect(es).toEqual(hrefs);
    for (const li of tasks.querySelectorAll(':scope > ul > li')) {
      expect(li.querySelector('.gs-en strong')).not.toBeNull();
      expect(li.querySelector('.gs-es strong')).not.toBeNull();
    }
  });

  test('the opening names what the page holds, with computed counts', () => {
    const text = doc.querySelector('.doc-hero + p .gs-en').textContent;
    const terms = Object.keys(DEFINITIONS).length;
    expect(text).toContain(`${NOUNS.length} nouns`);
    expect(text).toContain(
      `${terms} terms of the science in ${TOPICS.length} topics`
    );
    expect(text).toContain(`${METHODS.length} words`);
    expect(text).toContain(`${RETIRED.length} words we no longer use`);
    expect(text).toContain(`${STAY.length} words that stay`);
  });

  test('the topics are open in the card at every width: seven short choices, not a long list', () => {
    expect(doc.querySelector('nav#contents details')).toBeNull();
    expect(doc.querySelector('.doc-tasks details')).toBeNull();
    expect(
      doc.querySelectorAll('.doc-tasks ul#terms-contents > li')
    ).toHaveLength(TOPICS.length);
  });
});
