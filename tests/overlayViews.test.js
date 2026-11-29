// =============================================================================
// Overlays as views: the registry, the views, and the Roche and Hill rings
// -----------------------------------------------------------------------------
// (a) every overlay the sandbox draws is a row of the one table, and each row
// names a real setting or control; (b) a view sets exactly its listed rows and
// writes overlay keys only; (c) the Roche and Hill rings are the numbers the
// existing functions give, a ring inside the softening length is not drawn,
// a body with only a model radius has no Roche ring, MOND draws none.
// =============================================================================

import { describe, test, expect, beforeEach, beforeAll } from '@jest/globals';
import { registerMessages } from '../js/i18n/index.js';
import { readFileSync } from 'node:fs';

import {
  SETTINGS,
  DEFAULT_SETTINGS,
  setSettings,
  registerSettingsReceiver,
  state,
} from '../js/appState.js';
import {
  OVERLAYS,
  VIEWS,
  VIEW_KEYS,
  VIEW_IDS,
  chooseView,
  currentView,
  setOverlay,
  isOn,
  overlayById,
} from '../js/overlayRegistry.js';
import { pairRings, ringText } from '../js/overlayRings.js';
import { hillRadius, primaryOf } from '../js/orbital.js';
import { rocheLimitRigid, rocheLimitFluid } from '../js/tidalPhysics.js';
import { SETTING_ITEMS } from '../js/settingsSchema.js';
import { EARTH_MASS_UNIT, SOLAR_MASS_UNIT } from '../js/constants.js';
import { simMassToKg, simLengthToM } from '../js/units.js';
import { EN_OVERLAYVIEWS } from '../js/i18n/en.overlayViews.js';
import { ES_OVERLAYVIEWS } from '../js/i18n/es.overlayViews.js';

registerSettingsReceiver(() => ({}));
beforeAll(() => registerMessages('en', EN_OVERLAYVIEWS));
const clone = o => JSON.parse(JSON.stringify(o));
const rel = (a, b) => Math.abs(a - b) / Math.abs(b);

beforeEach(() => {
  setSettings(clone(DEFAULT_SETTINGS));
  state.selectedObject = null;
  state.overlayView = { name: 'quiet' };
  state.overlayRings = { roche: false, hill: false, grid: false };
});

describe('the registry', () => {
  // sandbox-drawing.md B(6): scale bar and clock, ruler, protractor, stopwatch,
  // trails, vectors, potential well, habitable zone, swept areas, Lagrange
  // points, orbit geometry, names, the barycenter marker; and the new three.
  const REQUIRED = [
    'scale_bar',
    'clock',
    'ruler',
    'protractor',
    'stopwatch',
    'trails',
    'velocity',
    'acceleration',
    'potential_well',
    'habitable_zone',
    'swept_area',
    'lagrange',
    'orbit_geometry',
    'names',
    'barycenter',
    'roche',
    'hill',
    'grid',
  ];

  test('every overlay is a row, and no row is listed twice', () => {
    const ids = OVERLAYS.map(o => o.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of REQUIRED) expect(ids).toContain(id);
  });

  test('every existing overlay setting is in the table', () => {
    const written = new Set(OVERLAYS.map(o => o.writes));
    for (const key of [
      'show_trails',
      'show_velocity_vectors',
      'show_acceleration_vectors',
      'show_potential_well',
      'show_scale_bar',
      'show_elapsed_time',
      'body_labels',
    ])
      expect(written).toContain(key);
  });

  test('a setting row names a real setting in the schema and defaults', () => {
    const schemaKeys = new Set(SETTING_ITEMS.map(item => item.key));
    for (const o of OVERLAYS.filter(r => r.kind === 'setting')) {
      expect(o.writes in DEFAULT_SETTINGS).toBe(true);
      expect(schemaKeys.has(o.writes)).toBe(true);
    }
  });

  test('every row has an owner and a meaning and name in both languages', () => {
    for (const o of OVERLAYS) {
      expect(o.owner).toMatch(/^js\/.+\.js$/);
      for (const dict of [EN_OVERLAYVIEWS, ES_OVERLAYVIEWS]) {
        expect(typeof dict[`overlay.meaning.${o.id}`]).toBe('string');
        expect(typeof dict[`overlay.name.${o.id}`]).toBe('string');
      }
    }
    expect(Object.keys(ES_OVERLAYVIEWS).sort()).toEqual(
      Object.keys(EN_OVERLAYVIEWS).sort()
    );
  });

  test('rows about a chosen body say so', () => {
    for (const id of [
      'orbit_geometry',
      'habitable_zone',
      'swept_area',
      'roche',
      'hill',
    ])
      expect(overlayById(id).perBody).toBe(true);
  });
});

describe('the views', () => {
  test('each view sets exactly the listed rows', () => {
    for (const id of VIEW_IDS)
      expect(Object.keys(VIEWS[id]).sort()).toEqual([...VIEW_KEYS].sort());
  });

  test('the sets are the ones named', () => {
    const on = id =>
      VIEW_KEYS.filter(k => k !== 'names' && VIEWS[id][k]).sort();
    expect(on('quiet')).toEqual(['clock', 'scale_bar', 'trails']);
    expect(on('explore')).toEqual(['clock', 'scale_bar', 'trails']);
    expect(on('measure')).toEqual([
      'clock',
      'orbit_geometry',
      'protractor',
      'ruler',
      'scale_bar',
      'trails',
    ]);
    expect(on('forces')).toEqual([
      'acceleration',
      'clock',
      'potential_well',
      'scale_bar',
      'velocity',
    ]);
    expect(on('orbits')).toEqual([
      'clock',
      'orbit_geometry',
      'scale_bar',
      'trails',
    ]);
    expect(VIEWS.explore.names).toBe('names');
  });

  test('the scale bar and clock stay on in every view', () => {
    for (const id of VIEW_IDS) {
      expect(VIEWS[id].scale_bar).toBe(true);
      expect(VIEWS[id].clock).toBe(true);
    }
  });

  test('the quiet view is the settings defaults, so opening in it changes nothing', () => {
    expect(VIEWS.quiet.names).toBe(DEFAULT_SETTINGS.body_labels);
    expect(VIEWS.quiet.trails).toBe(DEFAULT_SETTINGS.show_trails);
    expect(VIEWS.quiet.scale_bar).toBe(DEFAULT_SETTINGS.show_scale_bar);
    expect(VIEWS.quiet.clock).toBe(DEFAULT_SETTINGS.show_elapsed_time);
    expect(VIEWS.quiet.velocity).toBe(DEFAULT_SETTINGS.show_velocity_vectors);
    expect(VIEWS.quiet.acceleration).toBe(
      DEFAULT_SETTINGS.show_acceleration_vectors
    );
    expect(VIEWS.quiet.potential_well).toBe(
      DEFAULT_SETTINGS.show_potential_well
    );
    expect(currentView()).toBe('quiet');
  });

  test('choosing a view changes overlay keys and no other setting', async () => {
    const before = clone(SETTINGS);
    for (const id of VIEW_IDS) {
      await chooseView(id);
      const changed = Object.keys(SETTINGS).filter(
        k => JSON.stringify(SETTINGS[k]) !== JSON.stringify(before[k])
      );
      const allowed = new Set(
        OVERLAYS.filter(o => o.kind === 'setting').map(o => o.writes)
      );
      for (const k of changed) expect(allowed.has(k)).toBe(true);
    }
  });

  test('forces writes the vectors and the well; a change after reads Custom', async () => {
    expect(await chooseView('forces')).toBe('forces');
    expect(SETTINGS.show_velocity_vectors).toBe(true);
    expect(SETTINGS.show_acceleration_vectors).toBe(true);
    expect(SETTINGS.show_potential_well).toBe(true);
    await setOverlay('potential_well', false);
    expect(currentView()).toBe('custom');
    await chooseView('explore');
    expect(SETTINGS.body_labels).toBe('names');
    expect(SETTINGS.show_velocity_vectors).toBe(false);
    expect(currentView()).toBe('explore');
  });

  test('a body overlay with no body chosen is not held against a view', async () => {
    expect(await chooseView('orbits')).toBe('orbits');
    expect(isOn('orbit_geometry')).toBe(false);
  });
});

// --- The rings: Sun and Earth, 1 AU apart (100 units) ------------------------

const SUN = {
  kind: 'StarObject',
  mass: SOLAR_MASS_UNIT,
  pos: { x: 0, y: 0 },
  vel: { x: 0, y: 0 },
  radius: 9,
};
const earth = () => ({
  kind: 'Planet',
  mass: EARTH_MASS_UNIT,
  pos: { x: 100, y: 0 },
  vel: { x: 0, y: 1 },
  radius: 5,
  radiusInEarths: 1,
});
const SETTINGS_2B = (softening, mondA0 = 0) => ({
  gravitational_constant: 1,
  mutual_gravity: false,
  star_only_gravity: false,
  bh_behavior: 'Orbiting',
  softening,
  mondA0,
  haloAt: null,
});

describe('Roche and Hill for a pair', () => {
  test('the radii are the existing functions, to 1e-9 relative', () => {
    const body = earth();
    const r = pairRings(body, SUN, SETTINGS_2B(0.01));
    const R = 6.371e6;
    const M = simMassToKg(SUN.mass);
    const m = simMassToKg(body.mass);
    const unit = simLengthToM(1);
    expect(r.rigid.status).toBe('ring');
    expect(r.fluid.status).toBe('ring');
    expect(r.hill.status).toBe('ring');
    expect(rel(r.rigid.radius * unit, rocheLimitRigid(M, m, R))).toBeLessThan(
      1e-9
    );
    expect(rel(r.fluid.radius * unit, rocheLimitFluid(M, m, R))).toBeLessThan(
      1e-9
    );
    expect(
      rel(r.hill.radius, hillRadius(100, body.mass, SUN.mass))
    ).toBeLessThan(1e-9);
    expect(
      rel(r.hill.radius, 100 * Math.cbrt(body.mass / (3 * SUN.mass)))
    ).toBeLessThan(1e-9);
  });

  test('the Hill radius is the one the primary rule uses', () => {
    // A moon just inside and just outside the planet's Hill radius about its star.
    const star = { ...SUN, id: 's' };
    const planet = { ...earth(), id: 'p', mass: 30 * EARTH_MASS_UNIT };
    const h = hillRadius(100, planet.mass, star.mass);
    const moon = d => ({
      kind: 'Planet',
      mass: 1e-6,
      pos: { x: 100 + d, y: 0 },
      vel: { x: 0, y: 0 },
      id: 'm',
    });
    expect(primaryOf(moon(h * 0.99), [star, planet]).id).toBe('p');
    expect(primaryOf(moon(h * 1.01), [star, planet]).id).toBe('s');
  });

  test('the fixture: 100 apart, softening 5, radii 0.372 and 0.720: no ring, the text', () => {
    const r = pairRings(earth(), SUN, SETTINGS_2B(5));
    expect(r.rigid.radius).toBeCloseTo(0.372, 3);
    expect(r.fluid.radius).toBeCloseTo(0.72, 3);
    expect(r.rigid.status).toBe('softened');
    expect(r.fluid.status).toBe('softened');
    const text = ringText('rigid', r.rigid);
    expect(text).toContain(
      'Point-mass value; this model softens gravity inside'
    );
    expect(text).toContain('so nothing special happens at this radius here');
  });

  test('a ring beyond the softening length is drawn; the Hill ring can be softened alone', () => {
    const r = pairRings(earth(), SUN, SETTINGS_2B(0.5));
    expect(r.rigid.status).toBe('softened');
    expect(r.fluid.status).toBe('ring');
    expect(r.hill.status).toBe('ring');
  });

  test('a body with only a model radius has no Roche ring and the row says why', () => {
    const rock = {
      kind: 'Asteroid',
      mass: 1e-9,
      pos: { x: 100, y: 0 },
      vel: { x: 0, y: 1 },
      radius: 0.05,
    };
    const r = pairRings(rock, SUN, SETTINGS_2B(0.001));
    expect(r.rigid.status).toBe('no-radius');
    expect(r.fluid.status).toBe('no-radius');
    expect(ringText('rigid', r.rigid)).toContain('only a model radius');
  });

  test('no primary, no ring; MOND, no ring', () => {
    expect(pairRings(earth(), null, SETTINGS_2B(0.01)).hill.status).toBe(
      'no-primary'
    );
    const m = pairRings(earth(), SUN, SETTINGS_2B(0.01, 1e-3));
    expect(m.hill.status).toBe('mond');
    expect(m.rigid.status).toBe('mond');
    expect(m.fluid.status).toBe('mond');
  });
});

describe('what render.js carries', () => {
  test('render.js is no longer than its ceiling', () => {
    const ceilings = JSON.parse(
      readFileSync('tools/module-size-ceilings.json', 'utf8')
    );
    const lines = readFileSync('js/render.js', 'utf8').split('\n').length - 1;
    expect(lines).toBeLessThanOrEqual(
      ceilings.ceilings?.['js/render.js'] ?? 2622
    );
  });
});
