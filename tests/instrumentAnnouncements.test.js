/**
 * What the lesson's interactions say, and what they must not: the words are
 * checked in both languages for the held rule (no value, direction or verdict
 * in a statement made before its step has earned it), and for being distinct
 * where two actions are close (Replay and Rewind to here).
 */
import { jest } from '@jest/globals';
import { EN_OPENING } from '../js/i18n/en.opening.js';
import { ES_OPENING } from '../js/i18n/es.opening.js';
import { EN_EVENTWINDOW } from '../js/i18n/en.eventWindow.js';
import { ES_EVENTWINDOW } from '../js/i18n/es.eventWindow.js';
import { EN_REVEAL } from '../js/i18n/en.reveal.js';
import { ES_REVEAL } from '../js/i18n/es.reveal.js';
import { EN_LINKED } from '../js/i18n/en.linked.js';
import { ES_LINKED } from '../js/i18n/es.linked.js';
import { readFileSync } from 'node:fs';

jest.setTimeout(20000);

const PAIRS = [
  [EN_OPENING, ES_OPENING, ['inv.take.done', 'inv.span.done', 'inv.run.done']],
  [
    EN_EVENTWINDOW,
    ES_EVENTWINDOW,
    [
      'window.replayStarted',
      'window.atEvent',
      'window.replayDone',
      'window.replayStopped',
      'window.rewound',
    ],
  ],
  [EN_REVEAL, ES_REVEAL, ['reveal.after', 'reveal.shown']],
  [EN_LINKED, ES_LINKED, ['inv.plot.selected']],
];

describe('the words of the new announcements', () => {
  test.each(PAIRS.flatMap(([en, es, keys]) => keys.map(k => [k, en, es])))(
    '%s exists in both languages and carries no digit of its own',
    (key, en, es) => {
      expect(typeof en[key]).toBe('string');
      expect(typeof es[key]).toBe('string');
      // A digit written into the words could be a value, a count or a key's figure; numbers arrive only as placeholders.
      expect(en[key]).not.toMatch(/\d/);
      expect(es[key]).not.toMatch(/\d/);
      const holes = s => (s.match(/\{\w+\}/g) || []).sort().join();
      expect(holes(es[key])).toBe(holes(en[key]));
    }
  );

  test('a reading is announced by what and where from, never its value', () => {
    expect(EN_OPENING['inv.take.done']).not.toMatch(/\{(value|mean|se|n)\}/);
    expect(ES_OPENING['inv.take.done']).not.toMatch(/\{(value|mean|se|n)\}/);
    // An interval is announced by the bounds the student chose, not by its result.
    expect(EN_OPENING['inv.span.done']).not.toMatch(/\{(mean|se|n)\}/);
    expect(ES_OPENING['inv.span.done']).not.toMatch(/\{(mean|se|n)\}/);
  });

  test('a run says it was saved and how many are made, not what it read', () => {
    expect(EN_OPENING['inv.run.done']).not.toMatch(/\{readings\}/);
    expect(ES_OPENING['inv.run.done']).not.toMatch(/\{readings\}/);
  });

  test('Replay and Rewind to here announce differently, and Rewind says history is discarded', () => {
    for (const w of [EN_EVENTWINDOW, ES_EVENTWINDOW]) {
      const replay = [
        w['window.replayStarted'],
        w['window.atEvent'],
        w['window.replayDone'],
        w['window.replayStopped'],
      ];
      expect(replay).not.toContain(w['window.rewound']);
      expect(new Set(replay).size).toBe(replay.length);
    }
    expect(EN_EVENTWINDOW['window.rewound']).toMatch(/discarded/);
    expect(ES_EVENTWINDOW['window.rewound']).toMatch(/descartó/);
  });

  test('a comparison is announced only as shown, with the wait said before', () => {
    expect(EN_REVEAL['reveal.after']).toBe(
      'A comparison appears after you answer.'
    );
    expect(EN_REVEAL['reveal.shown']).toMatch(/comparison is now shown/);
  });

  test('the lowered sheet says where focus is, in both languages, for each way it moves', () => {
    const html = readFileSync(
      new URL('../js/fragments/lesson.html', import.meta.url),
      'utf8'
    );
    for (const lang of ['en', 'es']) {
      const words = html
        .match(
          new RegExp(`id="investigationSheet"[^>]*?data-${lang}="([^"]+)"`, 's')
        )[1]
        .split('|');
      // name lowered, name raised, lowered, raised by the handle, raised for an answer box
      expect(words).toHaveLength(5);
      expect(words[2]).toMatch(lang === 'en' ? /Focus stays/ : /foco sigue/);
      expect(words[3]).toMatch(lang === 'en' ? /Focus stays/ : /foco sigue/);
      expect(new Set(words).size).toBe(5);
    }
  });
});
