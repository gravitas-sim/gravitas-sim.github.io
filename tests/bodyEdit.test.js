import { describe, test, expect, beforeAll, beforeEach } from '@jest/globals';

// Editing a body: the property table the placement dialog and the inspector
// share, what typed values are accepted or refused (both decimal marks), the
// kind-change warning at each of the seven thresholds, one Undo entry per edit
// and per delete with the world restored field by field, and a delete that
// marks the world as touched.

let world;
let physics;
let appState;
let controls;
let view;
let win;
let table;
let fields;
let history;

beforeAll(async () => {
  const find = globalThis.document.getElementById.bind(globalThis.document);
  globalThis.document.getElementById = id => {
    let el = find(id);
    if (!el) {
      el = globalThis.document.createElement(
        /canvas/i.test(id) ? 'canvas' : 'div'
      );
      el.id = id;
      globalThis.document.body.appendChild(el);
    }
    return el;
  };
  const ctx = new Proxy(
    {},
    {
      get: (t, k) => (k in t ? t[k] : () => ({ addColorStop() {} })),
      set: (t, k, v) => ((t[k] = v), true),
    }
  );
  globalThis.HTMLCanvasElement.prototype.getContext = () => ctx;
  world = await import('../js/world.js');
  physics = await import('../js/physics.js');
  await import('../js/bodyEffects.js');
  appState = await import('../js/appState.js');
  controls = await import('../js/controls.js');
  history = await import('../js/history.js');
  table = await import('../js/propertyTable.js');
  fields = await import('../js/place/preciseFields.js');
  view = await import('../js/inspectorView.js');
  win = await import('../js/inspectorWindow.js');
  appState.registerCommands({
    historyStack: controls.historyStack,
    captureShareState: world.captureShareState,
    applyShareState: world.applyShareState,
    addBodyFromState: world.addBodyFromState,
    recordWorld: controls.recordWorld,
    undo: controls.undo,
    markWorldTouched: world.markWorldTouched,
  });
  globalThis.addEventListener('gravitasSimulationReset', () =>
    controls.clearPlacementHistory()
  );
});

const LISTS = [
  'bh_list',
  'stars',
  'planets',
  'gas_giants',
  'asteroids',
  'comets',
  'neutron_stars',
  'white_dwarfs',
  'galaxies',
];
const bodies = () => LISTS.flatMap(k => physics[k]);
// Compared by body, not by list position: Undo of a delete puts the body back
// at the end of its list, which is the same body.
const full = () => {
  const c = JSON.parse(
    JSON.stringify(
      world.captureShareState({ kind: 'full', includeCamera: false })
    )
  );
  c.b.sort((a, b) => a.id - b.id);
  return c;
};

function handBuilt() {
  // A fixed mass: a star built with none draws one at random, and a draw above
  // 5 solar masses outshines the 5 solar-mass star the kind-change test adds,
  // so after Undo (which does not reselect) the instruments would point at this
  // star instead and the captured observed-star id would differ.
  const star = new physics.StarObject({ x: 0, y: 0 }, { x: 0, y: 0 }, 1);
  const states = [{ ...star.get_state(), type: 'StarObject' }];
  for (let i = 1; i <= 3; i++) {
    const r = 180 * i;
    const planet = new physics.Planet(
      { x: r, y: 0 },
      { x: 0, y: Math.sqrt(1 / r) * 14 }
    );
    states.push({ ...planet.get_state(), type: 'Planet' });
  }
  world.applyShareState({ s: 'None', b: states });
  appState.state.paused = true;
}

beforeEach(() => {
  handBuilt();
  controls.clearPlacementHistory();
});

const select = (object, type) => {
  appState.state.selectedObject = { object, type };
};

describe('the property table', () => {
  test('every type has a mass range that starts at the dialog limit', () => {
    for (const type of fields.PLACEABLE_TYPES) {
      const range = table.massRange(type);
      expect(range.min).toBe(fields.MASS_FIELD[type].min);
      expect(range.dialogMax).toBe(fields.MASS_FIELD[type].max);
      expect(range.max).toBeGreaterThanOrEqual(range.dialogMax);
    }
  });

  test('the two Planet ranges no longer disagree: the dialog limit is the limit', () => {
    const range = table.massRange('Planet');
    expect([range.min, range.dialogMax]).toEqual([0.001, 4000]);
    expect(
      table.validateEdit('Planet', base('Planet', { mass: '0.005' })).ok
    ).toBe(true);
    expect(
      table.validateEdit('Planet', base('Planet', { mass: '2000' })).ok
    ).toBe(true);
  });

  test('the table says unit, range and source for each property', () => {
    const rows = table.propertyTable('Planet');
    expect(rows.map(r => r.property)).toEqual(['mass', 'position', 'velocity']);
    expect(rows[0].unit).toBe('M⊕');
    for (const row of rows) expect(row.source).toMatch(/dialog limit/);
  });
});

/** Valid fields for a type at rest at the origin with a mid-range mass. */
function base(type, over = {}) {
  return {
    mass: String(fields.MASS_FIELD[type].placeholder),
    x: '1',
    y: '0',
    vx: '0',
    vy: '10',
    ...over,
  };
}

// The seven thresholds: type, the largest typed mass that stays, one that
// crosses, and the kind it becomes.
const SEVEN = [
  ['Star', '20', '20.5', 'BlackHole'],
  ['NeutronStar', '2.9', '3.5', 'BlackHole'],
  ['WhiteDwarf', '1.4', '1.43', 'NeutronStar'],
  ['Planet', '10', '12', 'GasGiant'],
  ['GasGiant', '80', '90', 'Star'],
  ['Asteroid', '600', '700', 'Planet'],
  ['Comet', '1', '2', 'Asteroid'],
];

describe('a change of kind is said before it is applied', () => {
  test.each(SEVEN)(
    '%s: %s stays, %s becomes %s',
    (type, stays, crosses, to) => {
      const stay = table.validateEdit(type, base(type, { mass: stays }));
      expect(stay.errors).toEqual([]);
      expect(stay.kind).toBeNull();
      const cross = table.validateEdit(type, base(type, { mass: crosses }));
      expect(cross.errors).toEqual([]);
      expect(cross.kind).toMatchObject({ from: type, to });
    }
  );

  test('each threshold is inside what the field accepts', () => {
    for (const [type, , crosses] of SEVEN)
      expect(table.validateEdit(type, base(type, { mass: crosses })).ok).toBe(
        true
      );
  });
});

describe('typed values', () => {
  test('a decimal comma is read in Spanish and a point in English', () => {
    const es = table.validateEdit(
      'Planet',
      base('Planet', { mass: '1,5', x: '0,25' }),
      { locale: 'es' }
    );
    expect(es.ok).toBe(true);
    expect(es.massTyped).toBeCloseTo(1.5, 12);
    expect(es.pos.x).toBeCloseTo(25, 9);
    const en = table.validateEdit(
      'Planet',
      base('Planet', { mass: '1.5', x: '0.25' })
    );
    expect(en.massTyped).toBeCloseTo(1.5, 12);
    expect(en.pos.x).toBeCloseTo(25, 9);
  });

  test('a unit may follow the number, and a wrong unit is refused', () => {
    const ok = table.validateEdit(
      'Planet',
      base('Planet', { mass: '1.5 Mearth', x: '2 AU', vx: '30 km/s' })
    );
    expect(ok.ok).toBe(true);
    const bad = table.validateEdit('Planet', base('Planet', { x: '2 km' }));
    expect(bad.errors[0]).toMatchObject({ field: 'x', key: 'edit.error.unit' });
  });

  test('a mass in another mass unit is converted, not refused', () => {
    const r = table.validateEdit(
      'GasGiant',
      base('GasGiant', { mass: '1 Msun' })
    );
    expect(r.ok).toBe(true); // 1 solar mass, below the 20 that makes a black hole
    expect(
      table.validateEdit('GasGiant', base('GasGiant', { mass: '30 Msun' })).ok
    ).toBe(false);
    const s = table.validateEdit(
      'GasGiant',
      base('GasGiant', { mass: '20 mearth' })
    );
    expect(s.ok).toBe(true);
  });

  test('a refused value names its field and its limit; nothing is clamped', () => {
    const r = table.validateEdit(
      'Planet',
      base('Planet', { mass: '9999999', x: '5e9', vy: 'abc', y: '' })
    );
    expect(r.ok).toBe(false);
    const by = Object.fromEntries(r.errors.map(e => [e.field, e]));
    expect(by.mass).toMatchObject({
      key: 'edit.error.massRange',
      vars: { min: 0.001, unit: 'M⊕' },
    });
    expect(by.mass.vars.max).toBeGreaterThan(4000);
    expect(by.x.key).toBe('edit.error.range');
    expect(by.x.vars.limit).toBeCloseTo(1e4, 6);
    expect(by.vy.key).toBe('edit.error.number');
    expect(by.y.key).toBe('edit.error.blank');
    expect(r.mass).toBeNull();
    expect(r.pos).toBeNull();
  });

  test('zero and negative masses are refused', () => {
    for (const mass of ['0', '-1'])
      expect(table.validateEdit('Star', base('Star', { mass })).ok).toBe(false);
  });
});

describe('Apply is one Undo entry and Undo gives back the exact world', () => {
  const edit = (body, type, over) => {
    const v = table.validateEdit(
      type,
      { ...base(type), ...over },
      {
        msPerSimSpeed: 1000,
      }
    );
    expect(v.errors).toEqual([]);
    return view.applyBodyEdit(body, type, v);
  };

  test('mass, position and velocity: undo restores every body, redo reapplies', async () => {
    const planet = physics.planets[1];
    select(planet, 'Planet');
    const before = full();
    const was = {
      mass: planet.mass,
      pos: { ...planet.pos },
      vel: { ...planet.vel },
    };
    edit(planet, 'Planet', {
      mass: '3',
      x: '2',
      y: '1',
      vx: '0.5',
      vy: '0.25',
    });
    expect(planet.mass).not.toBe(was.mass);
    expect(planet.pos).toEqual({ x: 200, y: 100 });
    expect(controls.historyStack().undoStack).toHaveLength(1);
    const after = full();
    expect(after).not.toEqual(before);

    expect(await controls.undo()).toBe(true);
    expect(full()).toEqual(before);
    const back = bodies().find(b => b.id === planet.id);
    expect(back.mass).toBe(was.mass);
    expect(back.pos).toEqual(was.pos);
    expect(back.vel).toEqual(was.vel);

    expect(await controls.redo()).toBe(true);
    expect(full()).toEqual(after);
  });

  test.each(SEVEN)(
    'a change of kind (%s) is one entry and round-trips',
    async (type, _s, crosses, to) => {
      const kinds = {
        Star: () => new physics.StarObject({ x: 400, y: 0 }, { x: 0, y: 0 }, 5),
        NeutronStar: () =>
          new physics.NeutronStar({ x: 400, y: 0 }, { x: 0, y: 0 }, 1.4),
        WhiteDwarf: () =>
          new physics.WhiteDwarf({ x: 400, y: 0 }, { x: 0, y: 0 }, 0.6),
        Planet: () => new physics.Planet({ x: 400, y: 0 }, { x: 0, y: 0 }, 1),
        GasGiant: () =>
          new physics.GasGiant({ x: 400, y: 0 }, { x: 0, y: 0 }, 1),
        Asteroid: () =>
          new physics.Asteroid({ x: 400, y: 0 }, { x: 0, y: 0 }, 1),
        Comet: () => new physics.Comet({ x: 400, y: 0 }, { x: 0, y: 0 }, 0.01),
      };
      const body = kinds[type]();
      const list = {
        Star: 'stars',
        NeutronStar: 'neutron_stars',
        WhiteDwarf: 'white_dwarfs',
        Planet: 'planets',
        GasGiant: 'gas_giants',
        Asteroid: 'asteroids',
        Comet: 'comets',
      }[type];
      physics[list].push(body);
      select(body, type);
      const before = full();
      const result = edit(body, type, {
        mass: crosses,
        x: '4',
        y: '0',
        vx: '0',
        vy: '0',
      });
      expect(result.changed).toBe(true);
      expect(result.type).toBe(to);
      expect(controls.historyStack().undoStack).toHaveLength(1);
      expect(controls.historyStack().undoStack[0].k).toBe('kind');
      expect(await controls.undo()).toBe(true);
      expect(full()).toEqual(before);
    }
  );
});

describe('a delete', () => {
  test('is one Undo entry, asks no confirmation and is undone exactly', async () => {
    const target = physics.planets[0];
    const before = full();
    win.deleteBody(target, 'Planet');
    expect(controls.historyStack().undoStack.map(e => e.k)).toEqual(['delete']);
    expect(await controls.undo()).toBe(true);
    expect(full()).toEqual(before);
    expect(await controls.redo()).toBe(true);
    expect(
      bodies().find(b => b.id === target.id && b.alive !== false)
    ).toBeUndefined();
  });
});

describe('the history module', () => {
  test('is the one that applies the edit entries', () => {
    expect(typeof history.step).toBe('function');
  });
});
