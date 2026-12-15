import { readFileSync } from 'node:fs';
import { describe, expect, test } from '@jest/globals';

const library = JSON.parse(
  readFileSync(new URL('../library/library.json', import.meta.url), 'utf8')
);
const byId = new Map(library.entries.map(e => [e.id, e]));
const sequences = new Map(library.sequences.map(s => [s.id, s]));

/** Every item of the sequences a sequence comes after, however far back. */
const before = (id, seen = new Set()) => {
  for (const a of sequences.get(id).after ?? [])
    if (!seen.has(a)) {
      seen.add(a);
      before(a, seen);
    }
  return seen;
};

/** Edges kept on purpose, each with its reason. None are needed today. */
const DELIBERATE_POINTERS = [];

const uncovered = () => {
  const out = [];
  for (const s of library.sequences) {
    const prior = new Set();
    for (const a of before(s.id))
      for (const e of sequences.get(a).entries) prior.add(e);
    s.entries.forEach((id, at) => {
      for (const p of byId.get(id).prerequisites ?? []) {
        if (s.entries.indexOf(p) >= 0 && s.entries.indexOf(p) < at) continue;
        if (prior.has(p)) continue;
        out.push(`${s.id}: ${id} needs ${p}`);
      }
    });
  }
  return out.filter(e => !DELIBERATE_POINTERS.includes(e));
};

describe('every prerequisite edge inside a sequence is covered', () => {
  test('by an earlier item or by a sequence it comes after', () => {
    expect(uncovered()).toEqual([]);
  });

  test('the "after" links have no cycle', () => {
    for (const s of library.sequences)
      expect(before(s.id).has(s.id)).toBe(false);
  });

  test('the exoplanet sequence holds exoplanet items only, after Planets and the Sun', () => {
    const q = sequences.get('planets-and-exoplanets');
    expect(q.after).toContain('planets-and-the-sun');
    const solar = new Set(sequences.get('planets-and-the-sun').entries);
    const shared = q.entries.filter(id => solar.has(id));
    expect(shared).toEqual([]);
  });

  test('Integrators in practice closes Gravity and orbits', () => {
    const e = sequences.get('gravity-and-orbits').entries;
    expect(e.at(-1)).toBe('investigation:integrators-in-practice');
  });

  test('the eclipse guide comes before the seen guide', () => {
    const e = sequences.get('spaceflight-and-the-3d-sky').entries;
    expect(e.indexOf('investigation:l3-eclipse')).toBeLessThan(
      e.indexOf('investigation:l3-seen')
    );
  });
});
