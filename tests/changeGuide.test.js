import { describe, test, expect } from '@jest/globals';
import { INVESTIGATIONS } from '../js/data/investigations.js';
import { withAllDepths } from '../js/investigations/depthAll.js';
import { RETIRED_INVESTIGATIONS } from '../js/data/retiredInvestigations.js';
import {
  changeGuide,
  changeLines,
  rowChanged,
  rowNeedsCheck,
} from '../js/instructorDocs.js';
import { toWinAnsi } from '../js/pdf.js';
import { renderDocuments } from '../tools/build-instructor-materials.js';
import { build, readRecord, SUITES } from '../tools/build-revision-record.mjs';

const record = readRecord();
const decode = bytes => new TextDecoder('latin1').decode(bytes);
const drawn = pdf =>
  [...decode(pdf).matchAll(/\(((?:\\.|[^()\\])*)\)\s*Tj/g)].map(m =>
    m[1].replace(/\\([()\\])/g, '$1')
  );
const pdf = changeGuide(record, { version: 'Test 2026' });
const text = drawn(pdf).join(' ');
const letters = t => t.replace(/[^A-Za-z0-9-]/g, '');
const flat = letters(text);

describe('the revision record', () => {
  test('is what the tree and the recorded baseline give', async () => {
    const now = await build(record.baseline, record.base);
    expect(JSON.parse(JSON.stringify(now))).toEqual(record);
  });

  test('has one row per investigation and per guided investigation', () => {
    const ids = record.rows.map(r => `${r.kind}:${r.id}`);
    expect(new Set(ids).size).toBe(ids.length);
    for (const l of INVESTIGATIONS)
      expect(ids).toContain(`investigation:${l.id}`);
    for (const s of SUITES)
      for (const g of s.guides) expect(ids).toContain(`guide:${g.id}`);
    expect(record.rows.length).toBe(
      INVESTIGATIONS.length + SUITES.reduce((n, s) => n + s.guides.length, 0)
    );
  });

  test('carries every retired step of every lesson and guide, with a successor or none', () => {
    const lessons = INVESTIGATIONS.map(withAllDepths);
    const owners = [
      ...lessons.map(l => ['investigation', l.id, l.retired ?? {}]),
      ...SUITES.flatMap(s =>
        s.guides.map(g => ['guide', g.id, g.retired ?? {}])
      ),
    ];
    let total = 0;
    for (const [kind, id, retired] of owners) {
      const row = record.rows.find(r => r.kind === kind && r.id === id);
      const listed = [...row.revised, ...row.retired];
      expect(listed.map(r => r.from).sort()).toEqual(
        Object.keys(retired).sort()
      );
      for (const r of row.revised) expect(r.to).toBeTruthy();
      for (const r of row.retired) expect(r.to).toBeNull();
      total += listed.length;
    }
    expect(total).toBeGreaterThan(0);
  });

  test('records every investigation that moved into another', () => {
    expect(record.retiredInvestigations.map(r => r.id).sort()).toEqual(
      Object.keys(RETIRED_INVESTIGATIONS).sort()
    );
    for (const r of record.retiredInvestigations)
      expect(record.rows.some(x => x.id === r.to)).toBe(true);
  });
});

describe('the change guide', () => {
  test('is the same bytes on every render', () => {
    const again = changeGuide(record, { version: 'Test 2026' });
    expect(Buffer.compare(Buffer.from(pdf), Buffer.from(again))).toBe(0);
  });

  test('names every investigation, and every revised and retired step id', () => {
    for (const r of record.rows) {
      expect(flat).toContain(letters(toWinAnsi(r.title)));
      for (const s of [...r.revised, ...r.retired]) {
        expect(flat).toContain(letters(s.from));
        if (s.to) expect(flat).toContain(letters(s.to));
      }
      for (const s of r.removed) expect(flat).toContain(letters(s.id));
    }
  });

  test('says no change, generated, for a row that has none', () => {
    const quiet = record.rows.filter(r => !rowChanged(r));
    expect(quiet.length).toBeGreaterThan(0);
    for (const r of quiet)
      expect(changeLines(r)).toEqual(['No change since 3.0.']);
    expect(text).toContain('No change since 3.0.');
  });

  test('lists a line under assignments to check for each revised or retired step', () => {
    const lines = record.rows
      .filter(rowNeedsCheck)
      .reduce(
        (n, r) => n + r.revised.length + r.retired.length + r.removed.length,
        0
      );
    expect(lines).toBeGreaterThan(0);
    expect(text).toContain(`${lines} lines in all`);
  });

  test('labels every time band an estimate and makes no claim about learning', () => {
    // The wording is the guide's own, so it is read from a record whose data
    // carries no words of its own.
    const row = (id, extra) => ({
      id,
      kind: 'investigation',
      title: `Title ${id}`,
      sequence: 's',
      status: 'existing',
      time: { before: '10-20 min', after: '12-22 min' },
      depths: { before: ['core'], after: ['core'] },
      revised: [],
      retired: [],
      added: [],
      removed: [],
      reworded: [],
      setupChanged: [],
      movedInto: [],
      activities: [],
      ...extra,
    });
    const sample = {
      sequences: [{ id: 's', title: 'Sequence' }],
      retiredInvestigations: [{ id: 'old', title: 'Old', to: 'a' }],
      sequenceRenames: [{ from: 'x', to: 's' }],
      rows: [
        row('a', {
          revised: [
            {
              from: 'one',
              to: 'two',
              release: '3.1',
              was: 'Read it.',
              nowTitle: 'Measure it',
              nowKind: 'measure',
            },
          ],
          retired: [{ from: 'three', to: null, release: '3.1', was: 'Do it.' }],
          added: [{ id: 'four', title: 'Add it', kind: 'read' }],
          reworded: ['five'],
          setupChanged: [{ id: 'six', title: 'Set it', kind: 'predict' }],
          movedInto: ['old'],
        }),
        row('b', { time: { before: '5 min', after: '5 min' } }),
      ],
    };
    const said = drawn(changeGuide(sample)).join(' ');
    expect(said).toContain('estimate, not timed with a class');
    expect(said).toContain('No change since 3.0.');
    expect(said).not.toMatch(/\b(improv|better|learning gain|engag|boost)/i);
    expect(said).not.toMatch(/\bPrompt\b|\.js\b|\.mjs\b|\bgate\b/i);
  });

  test('a time band moved is said with both figures', () => {
    const moved = record.rows.find(
      r => JSON.stringify(r.time.before) !== JSON.stringify(r.time.after)
    );
    expect(changeLines(moved).join(' ')).toMatch(/before, .* now/);
  });
});

describe('the bundle', () => {
  test('carries the change guide as a general document', () => {
    const files = renderDocuments('Test 2026', { stub: true });
    const doc = files.find(f => f.id === 'change-guide');
    expect(doc.kind).toBe('general');
    expect(doc.locale).toBe('en');
  });
});
