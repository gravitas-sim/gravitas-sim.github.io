import { describe, test, expect } from '@jest/globals';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { SCENARIO_PRESETS } from '../js/scenarios.js';
import { SCENARIO_REVISIONS, currentRevision } from '../js/shareState.js';
import { ENGINE_GEOMETRY } from '../js/world/build.js';

// =============================================================================
// Gravity Slingshot (`slingshot`): what its card says, held to the run
// -----------------------------------------------------------------------------
// The scenario review found two start overlaps under one seed and no body
// faster at the end than at the start, with or without the small hole
// (D-R4-463-02). The pair also merged by about t = 80 of the 2,000 t run,
// under the default inspiral damping, so for almost all of it there was no
// companion to pass. Revision 2 keeps the pair orbiting (orbit_decay_rate 0)
// and puts the planets and giants on circular orbits about it, across the
// small hole's path and beyond. A body an encounter gives energy climbs and
// slows, so speed at the end cannot show an assist in a bound system; two
// claims committed before their runs measure what the encounters do, and the
// card says what holds in every run.
// =============================================================================

const ROOT = path.resolve(import.meta.dirname, '..');
const ID = 'slingshot';
const read = f => readFileSync(path.join(ROOT, f), 'utf8');
const member = () =>
  JSON.parse(read('tests/fixtures/scenario-review/record.json')).members[ID];
const card = src =>
  new RegExp(
    `'scenario\\.${ID}\\.summary':\\s*(['"])((?:(?!\\1)[^\\\\]|\\\\.)*)\\1`
  ).exec(src)[2];

describe('Gravity Slingshot: the corrected world', () => {
  test('it is revision 2, and revision 1 keeps the merging pair and the random layout', () => {
    expect(currentRevision(ID)).toBe(2);
    const entry = SCENARIO_REVISIONS[ID];
    expect(entry.earlier).toEqual({ 1: 'retained' });
    expect(entry.rows[1].orbit_decay_rate).toBe(0.005);
    expect(entry.geometry[1].steps).toBeUndefined();
    expect(entry.geometry[1].place[0].rule.name).toBe('inspiral-pair');
    expect(SCENARIO_PRESETS[ID].orbit_decay_rate).toBe(0);
  });

  test('the planets start on circular orbits about the pair, the giants about four mutual Hill radii apart', () => {
    const pop = ENGINE_GEOMETRY[ID].steps[1].rule.params;
    expect(pop.centralHoles).toBe(2);
    // The first planet's period about the pair takes more than 200 steps at
    // 60 frames a second (the review's steps-per-period floor).
    expect(pop.planetInner).toBe(80);
    // Mutual Hill radius of two 5.5 M_J giants at 440 u about 63 Msun:
    // r (2m / 3M)^(1/3) is about 17 u; 60 u is about 3.5 of them.
    expect(pop.giantStep).toBe(60);
    const lastPlanet =
      pop.planetInner + (SCENARIO_PRESETS[ID].num_planets - 1) * pop.planetStep;
    expect(pop.giantInner).toBeGreaterThan(lastPlanet);
    expect(pop.asteroidInner).toBeGreaterThan(
      pop.giantInner + (SCENARIO_PRESETS[ID].num_gas_giants - 1) * pop.giantStep
    );
  });

  test('the card promises what every run shows, in both languages', () => {
    const en = card(read('js/i18n/en.js'));
    const es = card(read('js/i18n/es.js'));
    expect(en).toContain('swallowed or thrown onto new orbits');
    expect(en).toContain('briefly faster as they pass');
    expect(en).not.toMatch(/tremendous|keep theirs/);
    expect(es).toContain('engullidos o lanzados a nuevas órbitas');
    expect(es).not.toContain('velocidad enorme');
    expect(en).toContain('(60 M☉)');
    expect(en).toContain('(3 M☉)');
  });
});

describe('Gravity Slingshot: the review run', () => {
  const rows = claim => member().rows.filter(r => r.claim === claim);

  test('nothing starts overlapping, under either seed', () => {
    expect(rows('start-overlap')).toHaveLength(6);
    for (const r of rows('start-overlap'))
      expect([r.seed, r.rate, r.value]).toEqual([r.seed, r.rate, 0]);
  });

  test('planets near the small hole are swallowed or thrown, faster as they pass, at every rate and seed', () => {
    expect(rows('sweep-near')).toHaveLength(6);
    for (const r of rows('sweep-near')) {
      const [swallowed, closeFast, close, thrown] = r.value;
      expect([r.seed, r.rate, r.pass]).toEqual([r.seed, r.rate, true]);
      expect(swallowed).toBeGreaterThanOrEqual(1);
      expect(closeFast).toBe(close);
      expect(thrown).toBeGreaterThanOrEqual(1);
    }
  });

  test('the claims it supersedes stay on the record as they failed', () => {
    const v = member().verdictSuggested;
    expect(v.superseded).toEqual(['gain', 'sweep']);
    expect(rows('gain').some(r => !r.pass)).toBe(true);
    expect(rows('sweep').filter(r => !r.pass)).toHaveLength(1);
  });

  test('the shortest starting period takes at least 200 steps at 60 frames a second', () => {
    expect(member().stepsPerPeriod.finding).toBe(false);
  });
});
