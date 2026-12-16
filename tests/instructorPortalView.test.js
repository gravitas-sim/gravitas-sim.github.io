// =============================================================================
// The unlocked instructor view: its words are in the catalogs, in both languages
// -----------------------------------------------------------------------------
// js/instructorPortal.js used to build every string of the view it draws once
// the passphrase has opened the bundle, all of them English, in a page whose
// static text is written in both languages. The words are now in
// js/i18n/en.instructorPortal.js and es.instructorPortal.js, and the drawing is
// in js/instructorPortalView.js.
//
// None of this needs the passphrase or a gated document: the view is given a
// manifest, and the manifest here is made in the test from the investigation
// registry and the activity list, with placeholder bytes.
// =============================================================================

import {
  describe,
  test,
  expect,
  beforeAll,
  beforeEach,
  jest,
} from '@jest/globals';
import { readFileSync } from 'node:fs';

import { EN_INSTRUCTORPORTAL } from '../js/i18n/en.instructorPortal.js';
import { ES_INSTRUCTORPORTAL } from '../js/i18n/es.instructorPortal.js';
import { MANIFEST } from '../js/data/investigations/registry.js';
import { ACTIVITIES } from '../js/data/activities.js';
import { loadLanguage } from '../js/instructorPortalText.js';
import { renderDashboard } from '../js/instructorPortalView.js';

const placeholders = text =>
  [...text.matchAll(/\{(\w+)\}/g)].map(m => m[1]).sort();

describe('the catalog pair', () => {
  test('Spanish has every id English has, and no other', () => {
    expect(Object.keys(ES_INSTRUCTORPORTAL).sort()).toEqual(
      Object.keys(EN_INSTRUCTORPORTAL).sort()
    );
  });

  test('every message takes the same placeholders in both languages', () => {
    for (const [id, en] of Object.entries(EN_INSTRUCTORPORTAL)) {
      expect({ id, vars: placeholders(ES_INSTRUCTORPORTAL[id]) }).toEqual({
        id,
        vars: placeholders(en),
      });
    }
  });

  test('every Spanish message is written, not copied (a suffix and the names of English-only documents apart)', () => {
    const same = Object.keys(EN_INSTRUCTORPORTAL).filter(
      id => EN_INSTRUCTORPORTAL[id] === ES_INSTRUCTORPORTAL[id]
    );
    // The six general documents are English by decision (tools/i18n-surfaces.json,
    // general-instructor-documents): they keep their English names and the
    // Spanish button says "en inglés".
    expect(same).toEqual([
      'ipo.gen.adopters.name',
      'ipo.gen.curriculum.name',
      'ipo.gen.exoplanet.name',
      'ipo.gen.exoplanetKey.name',
      'ipo.gen.populations.name',
      'ipo.gen.populationsKey.name',
      'ipo.inv.suffixEs',
    ]);
  });

  test('the ids are the view’s own', () => {
    for (const id of Object.keys(EN_INSTRUCTORPORTAL))
      expect(id.startsWith('ipo.')).toBe(true);
  });
});

/** A manifest the size of the real one, made of placeholders. */
function syntheticManifest() {
  const files = [];
  const add = f => files.push({ bytes: 'AA==', name: `${f.id}.pdf`, ...f });
  for (const id of [
    'adopters-guide',
    'curriculum-map',
    'exoplanet-observatory-guide',
    'exoplanet-observatory-key',
    'populations-observatory-guide',
    'populations-observatory-key',
  ])
    add({ id });
  for (const a of ACTIVITIES) {
    add({ id: `activity-${a.id}-guide`, kind: 'guide', activity: a.id });
    for (const f of a.formats) {
      if (f.id !== 'demonstration')
        add({
          id: `activity-${a.id}-${f.id}-worksheet`,
          kind: 'worksheet',
          activity: a.id,
          format: f.id,
        });
      add({
        id: `activity-${a.id}-${f.id}-key`,
        kind: 'key',
        activity: a.id,
        format: f.id,
        locale: 'en',
      });
      add({
        id: `activity-${a.id}-${f.id}-key-es`,
        kind: 'key',
        activity: a.id,
        format: f.id,
        locale: 'es',
      });
    }
  }
  for (const inv of MANIFEST) {
    const i = inv.id;
    add({
      id: `${i}-guide`,
      kind: 'guide',
      investigation: i,
      locale: 'en',
      variant: 'full',
      lessonVersion: 3,
    });
    add({
      id: `${i}-key`,
      kind: 'key',
      investigation: i,
      locale: 'en',
      variant: 'full',
    });
    add({ id: `${i}-notes-es`, kind: 'notes', investigation: i, locale: 'es' });
    add({
      id: `${i}-guide-es`,
      kind: 'guide',
      investigation: i,
      locale: 'es',
      label: 'Instructor Guide',
      status: { done: 40, total: 50 },
    });
    add({
      id: `${i}-key-es`,
      kind: 'key',
      investigation: i,
      locale: 'es',
      label: 'Answer Key',
    });
    for (const d of [1, 2, 3])
      for (const l of ['en', 'es'])
        add({
          id: `${i}-key-d${d}-${l}`,
          kind: 'key',
          investigation: i,
          locale: l,
          variant: `d${d}`,
          label: `Answer Key, depth ${d}`,
        });
  }
  return { version: '2026-12', generated: '2026-12-11', files };
}

const SCAFFOLD = `
  <p id="materialsVersion"></p>
  <div id="generalResources"></div>
  <span id="activityCount"></span>
  <div id="activityResources"></div>
  <span id="investigationCount"></span>
  <input id="resourceSearch" />
  <div id="resourceFilters" role="group"></div>
  <div id="investigationResources"></div>
  <p id="noMatches" hidden></p>`;

describe('the view', () => {
  const manifest = syntheticManifest();
  let download;
  let downloadAll;

  beforeAll(async () => {
    document.documentElement.lang = 'es';
    await loadLanguage();
  });

  /** Draw the view in a language and give back the page. */
  function draw(lang) {
    document.documentElement.lang = lang;
    document.body.innerHTML = SCAFFOLD;
    download = jest.fn();
    downloadAll = jest.fn();
    renderDashboard({ manifest, download, downloadAll });
    // The filter and the search are the view's own state and outlive a redraw,
    // as they do in the page: start each drawing from All and an empty search.
    $('resourceFilters').querySelector('.res-filter').click();
    $('resourceSearch').value = '';
    $('resourceSearch').dispatchEvent(new Event('input'));
    return document.body;
  }
  const $ = id => document.getElementById(id);
  const text = el => el.textContent.replace(/\s+/g, ' ').trim();

  beforeEach(() => {
    // The filter and the search are the view's own state; start each from none.
    document.body.innerHTML = SCAFFOLD;
  });

  test('English draws what it always drew', () => {
    draw('en');
    const cards = $('investigationResources').querySelectorAll('.res-card');
    expect(cards).toHaveLength(MANIFEST.length);
    const first = cards[0];
    const title = MANIFEST[0].title;
    expect(
      [...first.querySelectorAll('.res-actions > button')].map(b => text(b))
    ).toEqual([
      `${title}: Instructor Guide (PDF)`,
      `${title}: Answer Key (PDF)`,
      `${title}: Spanish structured notes, generated (PDF)`,
    ]);
    expect(first.querySelectorAll('a.ui-button')).toHaveLength(2);
    expect(first.querySelectorAll('details.res-more button')).toHaveLength(8);
    expect(text($('investigationCount'))).toBe(
      `${MANIFEST.length} investigations, ${MANIFEST.length * 11} documents`
    );
    expect(text($('activityCount'))).toMatch(/^3 activities, \d+ documents$/);
    expect($('resourceSearch').placeholder).toBe('Title, topic or subject');
    expect($('resourceFilters').getAttribute('aria-label')).toBe(
      'Filter investigations'
    );
    expect(
      [...$('resourceFilters').querySelectorAll('.res-filter')].map(text)
    ).toEqual([
      `All (${MANIFEST.length})`,
      expect.stringMatching(/^45 min or less \(\d+\)$/),
      expect.stringMatching(/^Over 45 min \(\d+\)$/),
    ]);
    expect(text($('materialsVersion'))).toBe(
      `Materials updated 2026-12 — ${manifest.files.length} documents, generated 2026-12-11`
    );
    // The general cards: six documents, two links, the archive.
    expect($('generalResources').querySelectorAll('.res-card')).toHaveLength(9);
  });

  test('Spanish draws the same view in Spanish, and marks the English it keeps', () => {
    draw('es');
    const first = $('investigationResources').querySelector('.res-card');
    const title = MANIFEST[0].title;
    expect(
      [...first.querySelectorAll('.res-actions > button')].map(b => text(b))
    ).toEqual([
      `${title}: Guía docente (PDF)`,
      `${title}: Clave de respuestas (PDF)`,
      `${title}: Notas estructuradas en español, generadas (PDF)`,
    ]);
    // The title is data in English: said as English, inside a Spanish page.
    expect(first.querySelector('h3').lang).toBe('en');
    expect(
      first.querySelector('.res-actions .gs-vh [lang="en"]')
    ).not.toBeNull();
    expect(text($('investigationCount'))).toBe(
      `${MANIFEST.length} investigaciones, ${MANIFEST.length * 11} documentos`
    );
    expect($('resourceSearch').placeholder).toBe('Título, tema o asunto');
    expect($('resourceFilters').getAttribute('aria-label')).toBe(
      'Filtrar investigaciones'
    );
    // A document that is English by decision keeps its English name, said as
    // English, and the Spanish button says so.
    const general = $('generalResources').querySelector('.res-card');
    expect(text(general.querySelector('h3'))).toBe('Adopter’s Guide');
    expect(general.querySelector('h3 [lang="en"]')).not.toBeNull();
    expect(text(general.querySelector('button'))).toBe(
      'Descargar Adopter’s Guide (PDF, en inglés)'
    );
    expect(general.querySelector('button [lang="en"]')).not.toBeNull();
    // The activity guide, its worksheets and its keys are English documents too.
    for (const b of $('activityResources').querySelectorAll(
      '.res-actions > button:not(.is-quiet)'
    )) {
      expect(text(b)).toMatch(/\(PDF, en inglés\)$/);
    }
    // Nothing the script builds is left in English: the words of the old
    // strings, outside the data the bundle and the registry carry.
    const chrome = document.body.cloneNode(true);
    for (const data of chrome.querySelectorAll('[lang="en"]')) data.remove();
    const left = text(chrome).match(
      /Instructor Guide|Answer Key|Download|Classroom activity|Student Worksheet|More documents|Open the investigation|Adoption page|No worksheet|Built from|Everything, in one archive/g
    );
    expect(left).toBeNull();
    // The activities read from the teaching catalog, in Spanish.
    expect(text($('activityResources').querySelector('.res-card h3'))).not.toBe(
      ACTIVITIES[0].id
    );
    expect(text($('activityCount'))).toMatch(/^3 actividades, \d+ documentos$/);
  });

  test('the filters and the search narrow the list and say how many are shown', () => {
    draw('en');
    const list = $('investigationResources');
    $('resourceFilters').querySelectorAll('.res-filter')[1].click();
    const short = list.querySelectorAll('.res-card').length;
    expect(short).toBeGreaterThan(0);
    expect(short).toBeLessThan(MANIFEST.length);
    expect(text($('investigationCount'))).toBe(
      `${short} of ${MANIFEST.length} shown`
    );
    expect(
      $('resourceFilters')
        .querySelectorAll('.res-filter')[1]
        .getAttribute('aria-pressed')
    ).toBe('true');

    $('resourceFilters').querySelectorAll('.res-filter')[0].click();
    $('resourceSearch').value = 'zzzznotatopic';
    $('resourceSearch').dispatchEvent(new Event('input'));
    expect(list.querySelectorAll('.res-card')).toHaveLength(0);
    expect($('noMatches').hidden).toBe(false);
    $('resourceSearch').value = '';
    $('resourceSearch').dispatchEvent(new Event('input'));
    expect(list.querySelectorAll('.res-card')).toHaveLength(MANIFEST.length);

    draw('es');
    $('resourceFilters').querySelectorAll('.res-filter')[2].click();
    const long = $('investigationResources').querySelectorAll(
      '.res-card'
    ).length;
    expect(text($('investigationCount'))).toBe(
      `${long} de ${MANIFEST.length} mostradas`
    );
  });

  test('a button hands its own document to the page, and the archive its own button', () => {
    draw('en');
    $('investigationResources').querySelector('.res-actions > button').click();
    expect(download).toHaveBeenCalledTimes(1);
    expect(download.mock.calls[0][0].id).toBe(`${MANIFEST[0].id}-guide`);
    const buttons = $('generalResources').querySelectorAll('button');
    buttons[buttons.length - 1].click();
    expect(downloadAll).toHaveBeenCalledTimes(1);
  });
});

describe('the module that holds the passphrase draws nothing of its own', () => {
  test('no string of the view is left in js/instructorPortal.js', () => {
    const src = readFileSync('js/instructorPortal.js', 'utf8');
    for (const old of [
      'Instructor Guide',
      'Answer Key',
      'Student Worksheet',
      'Download all instructor materials',
      'Enter the instructor passphrase',
      'Unlocking…',
      'did not unlock the materials',
      'Preparing ${',
    ])
      expect(src).not.toContain(old);
  });
});
