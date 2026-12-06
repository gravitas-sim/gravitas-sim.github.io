// =============================================================================
// The Library's browse rows, topic sections and start note (Roadmap IV, 488)
// -----------------------------------------------------------------------------
// A long list that nobody narrowed is drawn as compact rows; a topic page opens
// with a list of its own sections that link to its headings; the start view's
// note is true in both languages; the six kinds of item page share one header.
// Structure only: nothing here says a reader finds anything faster.
// =============================================================================

import { describe, expect, test } from '@jest/globals';
import { readFileSync } from 'node:fs';
import { libraryCardHtml, factsOf } from '../js/library/card.js';
import { itemView, topicView } from '../js/library/views.js';
import { EN_LIBRARY } from '../js/i18n/en.library.js';
import { ES_LIBRARY } from '../js/i18n/es.library.js';

const LIB = JSON.parse(
  readFileSync(new URL('../library/library.json', import.meta.url), 'utf8')
);
const BY_ID = new Map(LIB.entries.map(e => [e.id, e]));
const en = k => EN_LIBRARY[k] ?? k;
const c = {
  t: (k, v = {}) =>
    en(k).replace(/\{(\w+)\}/g, (_, n) => (v[n] === undefined ? '' : v[n])),
  pick: x => x.en,
  shown: LIB.kindShown,
};

describe('the compact row', () => {
  const entry = LIB.entries.find(e => e.thumbnail && e.summary && e.steps);
  const full = libraryCardHtml(entry, { ...c, details: true });
  const compact = libraryCardHtml(entry, {
    ...c,
    details: true,
    compact: true,
    progress: 'going',
  });

  test('keeps the link, the title, the kind, the progress and the way to the item page', () => {
    expect(compact).toContain('class="lib-card is-compact');
    expect(compact).toContain(`href="${entry.route}"`);
    expect(compact).toContain(entry.title.en.replace(/&/g, '&amp;'));
    expect(compact).toContain('lib-progress');
    expect(compact).toContain(`href="?item=${entry.id}"`);
    expect(compact).toContain('class="lib-shot"');
  });

  test('drops the summary and the format badge, which the full card keeps', () => {
    expect(full).toContain('lib-summary');
    expect(compact).not.toContain('lib-summary');
    expect(compact).not.toContain('lib.format');
    expect(compact.length).toBeLessThan(full.length);
  });

  test('is one line of facts: the time, the steps and the level only', () => {
    const line = compact.match(
      /<span class="lib-facts">(.*?)<\/span><\/span>/s
    );
    expect(line[1].match(/<span>/g).length).toBeLessThanOrEqual(3);
    expect(factsOf(entry, c.t).length).toBeGreaterThanOrEqual(1);
  });
});

describe('the topic page', () => {
  for (const s of LIB.subjects) {
    test(`${s.id} opens with its sections, each a link to a heading that exists`, () => {
      const html = topicView(LIB, s.id, c).html;
      expect(html.match(/<h1[ >]/g)).toHaveLength(1);
      expect(html).not.toContain('<h2>');
      const toc = html.match(/<nav class="lib-toc"[\s\S]*?<\/nav>/);
      expect(toc).not.toBeNull();
      const targets = [...toc[0].matchAll(/href="#([^"]+)"/g)].map(m => m[1]);
      expect(targets.length).toBeGreaterThan(0);
      for (const id of targets)
        expect([id, html.includes(`id="${id}"`)]).toEqual([id, true]);
      // The list comes before the first section it points to.
      expect(html.indexOf('lib-toc')).toBeLessThan(html.indexOf('lib-group'));
    });
  }

  test('the picture is one of the topic’s own entries', () => {
    const html = topicView(LIB, 'stars', c).html;
    const src = html.match(/<img class="lib-shot" src="\/([^"]+)"/)[1];
    const owner = LIB.entries.filter(e => e.thumbnail === src);
    expect(owner.some(e => e.subjects?.includes('stars'))).toBe(true);
  });
});

describe('the item page of every kind', () => {
  const kinds = [
    'investigation:keplers-laws',
    'scenario:solar-system',
    'dataset:tess-light-curve',
    'course:intro-astronomy',
    'investigation:exo-star',
    'scenario:3d-r1',
  ];
  const ic = {
    ...c,
    byId: BY_ID,
    path: '',
    preview: e => e.route,
    facts: e => factsOf(e, c.t),
  };
  test('carries the one header and the one h1', () => {
    for (const id of kinds) {
      const out = itemView(LIB, id, ic);
      expect([id, Boolean(out)]).toEqual([id, true]);
      expect(out.html).toContain('class="lib-item-head"');
      expect(out.html.match(/<h1>/g)).toHaveLength(1);
      expect(out.html).not.toMatch(/<h3[ >]/);
    }
  });
  test('an entry with no picture stays plain', () => {
    const plain = LIB.entries.find(e => !e.thumbnail);
    const out = itemView(LIB, plain.id, ic);
    expect(out.html).toContain('is-plain');
    expect(out.html).not.toContain('lib-shot');
  });
});

describe('the start note', () => {
  test('is true: no audience holds more than two, and the note says up to two', () => {
    const sizes = LIB.starts.map(g => (g.entries ?? []).length);
    expect(Math.max(...sizes)).toBe(2);
    expect(Math.min(...sizes)).toBeGreaterThanOrEqual(1);
    expect(EN_LIBRARY['lib.start.note']).toBe('Up to two for each way in.');
    expect(ES_LIBRARY['lib.start.note']).toBe(
      'Hasta dos para cada manera de entrar.'
    );
  });
});
