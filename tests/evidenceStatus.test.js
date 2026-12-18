import { describe, test, expect } from '@jest/globals';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { loadRecord, render, OUT } from '../tools/evidence-status.mjs';

const record = loadRecord();
const CLASSES = ['S', 'V-internal', 'V-external', 'A', 'L'];
const STATUSES = ['established', 'partial', 'UNKNOWN'];

describe('the evidence-status record', () => {
  test('every record is complete, with a valid class and status', () => {
    const ids = record.claims.map(c => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const c of record.claims) {
      for (const k of [
        'claim',
        'scope',
        'version',
        'method',
        'evaluator',
        'limitations',
        'date',
      ])
        expect([c.id, k, typeof c[k] === 'string' && c[k].length > 0]).toEqual([
          c.id,
          k,
          true,
        ]);
      expect(CLASSES).toContain(c.class);
      expect(STATUSES).toContain(c.status);
      expect(c.anchors.length).toBeGreaterThan(0);
    }
  });

  test('a non-software claim is never marked established without an artifact', () => {
    for (const c of record.claims.filter(
      x => x.class !== 'S' && x.class !== 'V-internal'
    ))
      if (c.status !== 'UNKNOWN')
        expect([c.id, c.artifact.length > 0]).toEqual([c.id, true]);
  });

  test('every anchor is a line a public page still carries', () => {
    for (const c of record.claims)
      for (const a of c.anchors)
        expect([
          c.id,
          a.file,
          readFileSync(a.file, 'utf8').includes(a.text),
        ]).toEqual([c.id, a.file, true]);
  });

  // Every file under a directory of the scan, repository-relative.
  const under = (dir, extension) =>
    readdirSync(dir, { withFileTypes: true }).flatMap(e =>
      e.isDirectory()
        ? under(path.join(dir, e.name), extension)
        : e.name.endsWith(extension)
          ? [path.join(dir, e.name)]
          : []
    );

  // The scanned files, each with the text to scan: the whole file, or only the
  // sections of it the record names (a file may name more than one).
  const scanned = () => {
    const files = [
      ...record.scan.files,
      ...record.scan.directories.flatMap(d => under(d.dir, d.extension)),
    ];
    return files.map(file => {
      const text = readFileSync(file, 'utf8');
      const starts = [].concat(record.scan.section[file] ?? []);
      if (!starts.length) return { file, text };
      return {
        file,
        text: starts
          .map(start => {
            const i = text.indexOf(start);
            const j = text.indexOf('\n## [', i + 1);
            return i < 0 ? '' : text.slice(i, j < 0 ? undefined : j);
          })
          .join('\n'),
      };
    });
  };

  test('the scan reaches the Unreleased changelog, the accessibility documents, the teaching pages, the Library cards, the paper, the citation files, the offline and validation documents, the manual source and the English card strings', () => {
    const files = scanned().map(x => x.file);
    expect(record.scan.section['CHANGELOG.md']).toContain('## [Unreleased]');
    expect(readFileSync('CHANGELOG.md', 'utf8')).toContain('## [Unreleased]');
    for (const f of [
      'ACCESSIBILITY.md',
      'ACCESSIBILITY_CONFORMANCE.md',
      'library/library.json',
      'teaching/index.html',
      'teaching/adopt/index.html',
      'paper.md',
      'CITATION.cff',
      '.zenodo.json',
      'OFFLINE_AND_LOW_END.md',
      'PHYSICS_VALIDATION.md',
      'manual/facts.tex',
      'js/i18n/en.js',
    ])
      expect(files).toContain(f);
    // The Unreleased section is not empty, so the scan is reading something.
    const changelog = scanned().find(x => x.file === 'CHANGELOG.md');
    expect(changelog.text).toContain('## [Unreleased]');
    expect(changelog.text.length).toBeGreaterThan(1000);
  });

  test('a claim-bearing line on a public page without a record fails', () => {
    const re = new RegExp(record.scan.patterns.join('|'), 'i');
    const anchors = record.claims.flatMap(c => c.anchors);
    const missing = [];
    for (const { file, text } of scanned()) {
      text.split('\n').forEach(line => {
        if (!re.test(line)) return;
        const covered = anchors.some(
          a =>
            a.file === file &&
            (line.includes(a.text) || a.text.includes(line.trim()))
        );
        if (!covered) missing.push(`${file}: ${line.trim()}`);
      });
    }
    expect(missing).toEqual([]);
  });

  test('docs/evidence-status.md is generated from the record', () => {
    expect(readFileSync(OUT, 'utf8')).toBe(render(record));
  });

  test('the four-column statement lists every class and every UNKNOWN', () => {
    const text = render(record);
    for (const h of [
      'Software works',
      'Science valid',
      'Adopted',
      'Learning measured',
    ])
      expect(text).toContain(h);
    for (const c of record.claims) expect(text).toContain(c.claim);
  });
});
