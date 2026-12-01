/**
 * @jest-environment jsdom
 */
// =============================================================================
// The Bodies list: its order, its search, its cap and the keys' walk
// -----------------------------------------------------------------------------
// js/bodiesPanel.js is the sandbox's way into the one selection that exists
// (showObjectInspector, the function a click ends in). What is held here is
// what the list and the keys promise a reader without a pointer: every body
// once, grouped by kind and heaviest first; a search that narrows it; at most
// LIST_CAP rows ever built; the keys stepping through the same order the list
// shows; and the same set of bodies as the lesson scene's own list.
// =============================================================================

/* global document */
import { describe, test, expect, beforeEach, afterEach } from '@jest/globals';
import {
  rankedBodies,
  listRows,
  stepTarget,
  stepBody,
  LIST_CAP,
  KIND_ORDER,
  syncBodiesPanel,
  bodiesPanelOpen,
} from '../js/bodiesPanel.js';
import {
  bh_list,
  stars,
  planets,
  gas_giants,
  asteroids,
  comets,
  neutron_stars,
  white_dwarfs,
} from '../js/physics.js';
import { allBodies } from '../js/lessonScene.js';
import { state } from '../js/appState.js';
import { setBodySelector } from '../js/widgetRuntime.js';
import { compareRows, renderCompare, patchCompare } from '../js/pinCompare.js';

const LISTS = [
  bh_list,
  stars,
  planets,
  gas_giants,
  asteroids,
  comets,
  neutron_stars,
  white_dwarfs,
];
const clearAll = () => LISTS.forEach(l => (l.length = 0));

let nextId = 1;
const body = (list, kind, name, mass) => {
  const b = { id: nextId++, kind, name, mass, alive: true };
  list.push(b);
  return b;
};

beforeEach(() => {
  clearAll();
  state.selectedObject = null;
  document.body.innerHTML = '';
});
afterEach(clearAll);

describe('the order', () => {
  test('by kind, then heaviest first, then by id', () => {
    const p1 = body(planets, 'Planet', 'Light', 1);
    const sun = body(stars, 'StarObject', 'Sun', 333000);
    const p2 = body(planets, 'Planet', 'Heavy', 5);
    const hole = body(bh_list, 'BlackHole', 'Hole', 1e6);
    const gg = body(gas_giants, 'GasGiant', 'Giant', 300);
    const tie = body(planets, 'Planet', 'Tie', 5);
    const order = rankedBodies().map(e => e.body);
    expect(order).toEqual([hole, sun, gg, p2, tie, p1]);
    expect(KIND_ORDER.indexOf('GasGiant')).toBeLessThan(
      KIND_ORDER.indexOf('Planet')
    );
  });

  test('a body that is not alive is not listed, and an unnamed one is named by its kind', () => {
    const gone = body(planets, 'Planet', 'Gone', 1);
    gone.alive = false;
    body(asteroids, 'Asteroid', '', 1);
    body(asteroids, 'Asteroid', '', 2);
    const names = rankedBodies().map(e => e.name);
    expect(names).toEqual(['asteroid 1', 'asteroid 2']);
  });

  test('it is the same set of bodies as the lesson scene lists', () => {
    body(bh_list, 'BlackHole', 'a', 1);
    body(stars, 'StarObject', 'b', 1);
    body(planets, 'Planet', 'c', 1);
    body(gas_giants, 'GasGiant', 'd', 1);
    body(asteroids, 'Asteroid', 'e', 1);
    body(comets, 'Comet', 'f', 1);
    body(neutron_stars, 'NeutronStar', 'g', 1);
    body(white_dwarfs, 'WhiteDwarf', 'h', 1);
    const mine = new Set(rankedBodies().map(e => e.body));
    expect(mine).toEqual(new Set(allBodies()));
  });
});

describe('the search and the cap', () => {
  test('a search keeps what matches by name or by kind, without regard to case or accents', () => {
    body(planets, 'Planet', 'Mars', 1);
    body(planets, 'Planet', 'Mercurio', 1);
    body(stars, 'StarObject', 'Sirius', 1);
    const entries = rankedBodies();
    expect(listRows(entries, 'mar').rows.map(e => e.name)).toEqual(['Mars']);
    expect(listRows(entries, 'MERCÚR').rows.map(e => e.name)).toEqual([
      'Mercurio',
    ]);
    expect(listRows(entries, 'star').rows.map(e => e.name)).toEqual(['Sirius']);
    expect(listRows(entries, 'nothing here').rows).toEqual([]);
  });

  test('no more than LIST_CAP rows are built, the heaviest, still in rank order', () => {
    for (let i = 0; i < 300; i++) body(asteroids, 'Asteroid', `a${i}`, i + 1);
    for (let i = 0; i < 20; i++) body(planets, 'Planet', `p${i}`, 1000 + i);
    const entries = rankedBodies();
    const { rows, matched, total } = listRows(entries);
    expect(LIST_CAP).toBe(50);
    expect(rows).toHaveLength(LIST_CAP);
    expect([matched, total]).toEqual([320, 320]);
    // Every planet outweighs every asteroid, so the planets are all in.
    expect(rows.filter(e => e.type === 'Planet')).toHaveLength(20);
    // A subsequence of the rank order, so the keys and the list agree.
    const at = rows.map(e => entries.indexOf(e));
    expect([...at].sort((a, b) => a - b)).toEqual(at);
  });

  test('the selected body stays in a capped list when it is among the matches', () => {
    for (let i = 0; i < 80; i++) body(asteroids, 'Asteroid', `a${i}`, i + 1);
    const light = body(asteroids, 'Asteroid', 'tiny', 0.001);
    const { rows } = listRows(rankedBodies(), '', light);
    expect(rows).toHaveLength(LIST_CAP + 1);
    expect(rows.some(e => e.body === light)).toBe(true);
  });

  test('a search reaches a body the cap hid', () => {
    for (let i = 0; i < 80; i++) body(asteroids, 'Asteroid', `a${i}`, i + 1);
    body(asteroids, 'Asteroid', 'findme', 0.001);
    const { rows } = listRows(rankedBodies(), 'findme');
    expect(rows.map(e => e.name)).toEqual(['findme']);
  });
});

describe('the keys step through every body', () => {
  test('twelve bodies are reached in at most twelve presses, wrapping at both ends', () => {
    for (let i = 0; i < 4; i++) body(planets, 'Planet', `p${i}`, i + 1);
    for (let i = 0; i < 4; i++) body(asteroids, 'Asteroid', `a${i}`, i + 1);
    body(stars, 'StarObject', 's', 9);
    body(gas_giants, 'GasGiant', 'g', 9);
    body(comets, 'Comet', 'c', 9);
    body(bh_list, 'BlackHole', 'h', 9);
    const entries = rankedBodies();
    expect(entries).toHaveLength(12);
    const seen = new Set();
    let current = null;
    for (let press = 0; press < 12; press++) {
      const target = stepTarget(entries, current, 1);
      seen.add(target.body);
      current = target.body;
    }
    expect(seen.size).toBe(12);
    expect(stepTarget(entries, current, 1).body).toBe(entries[0].body);
    expect(stepTarget(entries, null, -1).body).toBe(entries[11].body);
    expect(stepTarget(entries, entries[0].body, -1).body).toBe(
      entries[11].body
    );
  });

  test('a step goes through the one selection port, and goes on from the last body after the selection is cleared', async () => {
    const a = body(planets, 'Planet', 'A', 3);
    const b = body(planets, 'Planet', 'B', 2);
    const c = body(planets, 'Planet', 'C', 1);
    const chosen = [];
    setBodySelector((object, type) => {
      chosen.push([object, type]);
      state.selectedObject = { object, type };
    });
    await stepBody(1);
    await stepBody(1);
    expect(chosen).toEqual([
      [a, 'Planet'],
      [b, 'Planet'],
    ]);
    // Closing the inspector clears the selection; the next press goes on.
    state.selectedObject = null;
    await stepBody(1);
    expect(chosen[2][0]).toBe(c);
    await stepBody(-1);
    expect(chosen[3][0]).toBe(b);
    setBodySelector(null);
  });

  test('nothing to step to answers null, and the key says so', async () => {
    document.body.innerHTML = '<div id="srStatus"></div>';
    expect(stepTarget([], null, 1)).toBeNull();
    expect(await stepBody(1)).toBe(false);
    expect(document.getElementById('srStatus').textContent).toMatch(
      /no bodies/i
    );
  });
});

describe('the list is built when it is opened and not before', () => {
  test('opening builds at most LIST_CAP rows, shutting takes them down', async () => {
    for (let i = 0; i < 400; i++) body(asteroids, 'Asteroid', `a${i}`, i + 1);
    const host = document.createElement('div');
    document.body.append(host);
    expect(host.querySelectorAll('[role="option"]')).toHaveLength(0);
    await syncBodiesPanel(host, true);
    expect(bodiesPanelOpen()).toBe(true);
    const rows = host.querySelectorAll('[role="option"]');
    expect(rows.length).toBeLessThanOrEqual(LIST_CAP);
    expect(rows.length).toBe(LIST_CAP);
    expect(host.querySelector('[role="listbox"]')).not.toBeNull();
    expect(host.querySelector('#bodiesCount').textContent).toMatch(
      /50 heaviest of 400/
    );
    await syncBodiesPanel(host, false);
    expect(bodiesPanelOpen()).toBe(false);
    expect(host.children).toHaveLength(0);
  });
});

describe('the Compare table', () => {
  const view = (name, rows) => ({
    view: { name, kind: 'Planet', groups: [{ rows }] },
  });
  const row = (label, value) => ({ label, value });

  test('one row for each quantity, one column for each body, the inspector strings as they are', () => {
    const pins = [
      view('A', [row('Mass', '1 M<sub>⊕</sub>'), row('Speed', '30 km/s')]),
      view('B', [row('Mass', '318 M<sub>⊕</sub>'), row('Moons', '95')]),
    ];
    expect(compareRows(pins).map(r => [r.label, r.cells])).toEqual([
      ['Mass', ['1 M<sub>⊕</sub>', '318 M<sub>⊕</sub>']],
      ['Speed', ['30 km/s', '—']],
      ['Moons', ['—', '95']],
    ]);
  });

  test('it is a table with headers for its columns and its rows, and patches in place', () => {
    const say = id => id;
    const pins = [view('A', [row('Mass', '1')]), view('B', [row('Mass', '2')])];
    const card = document.createElement('div');
    card.innerHTML = renderCompare(pins, say);
    expect(card.querySelectorAll('thead th[scope="col"]')).toHaveLength(3);
    expect(card.querySelector('tbody th[scope="row"]').textContent).toBe(
      'Mass'
    );
    const td = card.querySelectorAll('tbody td')[1];
    pins[1].view.groups[0].rows[0].value = '3';
    expect(patchCompare(card, pins)).toBe(true);
    expect(card.querySelectorAll('tbody td')[1]).toBe(td);
    expect(td.innerHTML).toBe('3');
    pins.push(view('C', [row('Mass', '4')]));
    expect(patchCompare(card, pins)).toBe(false);
  });

  test('swapped pins or a renamed body are a rebuild, not stale headers', () => {
    const say = id => id;
    const pins = [view('A', [row('Mass', '1')]), view('B', [row('Mass', '2')])];
    const card = document.createElement('div');
    card.innerHTML = renderCompare(pins, say);
    expect(patchCompare(card, [pins[1], pins[0]])).toBe(false);
    const renamed = [view('A2', [row('Mass', '1')]), pins[1]];
    expect(patchCompare(card, renamed)).toBe(false);
  });
});

describe('the list follows the scene', () => {
  const flush = () => new Promise(r => setTimeout(r, 0));

  test('Space on the list does not reach the pause shortcut', async () => {
    body(planets, 'Planet', 'Earth', 1);
    const host = document.createElement('div');
    document.body.append(host);
    await syncBodiesPanel(host, true);
    let reached = 0;
    const spy = () => reached++;
    window.addEventListener('keydown', spy);
    const list = host.querySelector('#bodiesList');
    list.dispatchEvent(
      new KeyboardEvent('keydown', {
        key: ' ',
        bubbles: true,
        cancelable: true,
      })
    );
    window.removeEventListener('keydown', spy);
    expect(reached).toBe(0);
    await syncBodiesPanel(host, false);
  });

  test('a close that comes while the words load leaves nothing open', async () => {
    body(planets, 'Planet', 'Earth', 1);
    const host = document.createElement('div');
    const opening = syncBodiesPanel(host, true);
    await syncBodiesPanel(host, false);
    await opening;
    expect(bodiesPanelOpen()).toBe(false);
    expect(host.childElementCount).toBe(0);
  });

  test('unnamed bodies are numbered the way the announcement says them', () => {
    const a = body(planets, 'Planet', '', 2);
    const b = body(planets, 'Planet', '', 1);
    const names = rankedBodies().map(e => [e.body, e.name]);
    expect(names).toEqual([
      [a, 'planet 1'],
      [b, 'planet 2'],
    ]);
    return import('../js/bodyNames.js').then(m => {
      expect(m.bodyName(a, 'Planet')).toBe('planet 1');
      expect(m.bodyName(b, 'Planet')).toBe('planet 2');
    });
  });

  test('a merge ahead of the cursor does not move it or choose the removed body', async () => {
    const heavy = body(planets, 'Planet', 'Heavy', 9);
    const mid = body(planets, 'Planet', 'Mid', 5);
    body(planets, 'Planet', 'Light', 1);
    const chosen = [];
    setBodySelector(b => chosen.push(b));
    const host = document.createElement('div');
    document.body.append(host);
    await syncBodiesPanel(host, true);
    const list = host.querySelector('#bodiesList');
    const key = k =>
      list.dispatchEvent(
        new KeyboardEvent('keydown', {
          key: k,
          bubbles: true,
          cancelable: true,
        })
      );
    key('ArrowDown'); // on Mid
    // Heavy merges away and a render follows.
    heavy.alive = false;
    planets.splice(planets.indexOf(heavy), 1);
    host.querySelector('#bodiesSearch').dispatchEvent(new Event('input'));
    await flush();
    await flush();
    expect(
      host.querySelector('.bodies-row.is-active .bodies-name').textContent
    ).toBe('Mid');
    key('Enter');
    expect(chosen[0]).toBe(mid);
    await syncBodiesPanel(host, false);
  });
});
