// =============================================================================
// Small defects in saved state, review pages and lesson runs
// =============================================================================

import { readFileSync } from 'node:fs';
import '../js/library/collectionsDeps.js';
import { beforeEach, describe, expect, test } from '@jest/globals';
import { mountMaker } from '../js/instructorCollections.js';
import { readCollections, toggleSaved } from '../js/library/collections.js';
import { dayBounds } from '../js/myWork/evidenceReview.js';
import { reportOf } from '../js/lab3d/view/guidePanel.js';
import { GUIDES } from '../js/lab3d/guides/curriculum.js';
import { builtPopulation, recordBuild } from '../js/quality.js';
import { bumpWorldGeneration } from '../js/engine/state.js';

const library = JSON.parse(readFileSync('library/library.json', 'utf8'));
const byId = new Map(library.entries.map(e => [e.id, e]));

describe('the collection editor keeps what the instructor did', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.lang = 'en';
    document.body.innerHTML = '<div id="host"></div>';
    globalThis.fetch = async () => ({ ok: true, json: async () => library });
  });
  const open = async ids => {
    for (const id of ids) toggleSaved(byId.get(id));
    const host = document.getElementById('host');
    await mountMaker(host);
    return host;
  };
  const press = async (host, selector) => {
    host.querySelector(selector).click();
    await new Promise(r => setTimeout(r, 20));
  };

  test('removing the last item empties the saved collection', async () => {
    const host = await open(['investigation:tides']);
    await press(host, '[data-item="lesson-tides"] [data-act="remove"]');
    expect(readCollections().saved).toBe(null);
  });

  test('a Spanish note survives a reorder', async () => {
    const host = await open(['investigation:tides', 'scenario:solar-system']);
    const en = host.querySelector('#coll-note-en-0');
    en.value = 'Run it twice.';
    en.dispatchEvent(new Event('input', { bubbles: true }));
    const es = host.querySelector('#coll-note-es-0');
    es.value = 'Ejecútalo dos veces.';
    es.dispatchEvent(new Event('input', { bubbles: true }));
    await press(host, '[data-item="lesson-tides"] [data-act="down"]');
    const items = readCollections().saved.units[0].items;
    const tides = items.find(i => i.id === 'lesson-tides');
    expect(tides.studentNote).toEqual({
      en: 'Run it twice.',
      es: 'Ejecútalo dos veces.',
    });
  });
});

describe('the last day of a range', () => {
  test('ends at the next local midnight, whatever the length of the day', () => {
    // Where the zone changes its clock this is a 23 or 25 hour day; run as
    // TZ=America/New_York to see it on 2026-11-01 and 2026-03-08.
    for (const day of ['2026-11-01', '2026-03-08', '2026-06-15']) {
      const [y, m, d] = day.split('-').map(Number);
      const { from, to } = dayBounds(day, day);
      expect(from).toBe(new Date(y, m - 1, d).getTime());
      expect(to).toBe(new Date(y, m - 1, d + 1).getTime() - 1);
    }
  });
});

describe('a damaged saved guide', () => {
  test('a null entry for an earlier step does not stop the report', () => {
    const g = GUIDES.find(q => q.id === 'l3-kozai');
    const r = reportOf(g, 'intro', {
      answers: { 'gone-step': null },
      records: {},
    });
    expect(r.earlier.map(e => e.step)).toEqual(['gone-step']);
  });
});

describe('the reduced-population note', () => {
  test('is kept for its own build and dropped when the world is replaced', () => {
    recordBuild(
      k => (k === 'num_planets' ? 5 : 0),
      {
        num_planets: 10,
        num_stars: 0,
        num_gas_giants: 0,
        num_comets: 0,
        num_micro_stars: 0,
        num_asteroids: 0,
      },
      0,
      [[{}]]
    );
    expect(builtPopulation()).not.toBe(null);
    // The bump that follows the build is its own.
    bumpWorldGeneration();
    expect(builtPopulation()).not.toBe(null);
    // Any later replacement of the world leaves the note out of date.
    bumpWorldGeneration();
    expect(builtPopulation()).toBe(null);
  });
});
