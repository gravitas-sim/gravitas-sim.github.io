/**
 * @jest-environment jsdom
 */
import { jest } from '@jest/globals';
import {
  computeDockPosition,
  renderPinnedCard,
  renderDetails,
  patchDetails,
  renderEnergy,
  splitIdentity,
} from '../js/inspectorPanel.js';

const view = (overrides = {}) => ({
  icon: '🪐',
  name: 'Venus',
  kind: 'PLANET',
  mass: {
    objectId: '7',
    value: 0.815,
    display: '0.815 M<sub>⊕</sub>',
  },
  groups: [
    {
      rows: [
        { key: 's0', label: 'Mass', value: '0.815 M⊕' },
        { key: 's1', label: 'Radius', value: '0.940 R⊕' },
        { key: 's2', label: 'Velocity', value: '35.0 km/s' },
      ],
    },
  ],
  overlays: [],
  about: '<p>The second planet.</p>',
  ...overrides,
});

const mount = v => {
  document.body.innerHTML = `<div id="root">${renderDetails(v)}</div>`;
  return document.getElementById('root');
};

describe('splitIdentity', () => {
  test('separates an icon glued to the front of the title', () => {
    // The info functions return "🪐Venus"; the header shows them apart so a
    // long name can truncate without taking the icon with it.
    expect(splitIdentity('🪐', '🪐Venus')).toEqual({
      icon: '🪐',
      name: 'Venus',
    });
  });

  test('leaves a title that does not repeat the icon alone', () => {
    expect(splitIdentity('⚫', 'Sagittarius A*')).toEqual({
      icon: '⚫',
      name: 'Sagittarius A*',
    });
  });

  test('never returns an empty name', () => {
    expect(splitIdentity('⭐', '⭐').name).toBe('Object');
    expect(splitIdentity(undefined, undefined).name).toBe('Object');
  });
});

describe('renderDetails', () => {
  test('emits one row per property, with label and value', () => {
    const root = mount(view());
    expect(root.querySelectorAll('.insp-prop')).toHaveLength(3);
    expect(root.querySelector('.insp-prop-label').textContent).toBe('Mass');
    expect(root.querySelectorAll('.insp-prop-value')[2].textContent).toBe(
      '35.0 km/s'
    );
  });

  test('the description is collapsed by default', () => {
    const root = mount(view());
    const about = root.querySelector('.insp-about');
    expect(about).toBeTruthy();
    expect(about.open).toBe(false);
  });

  test('no description means no disclosure at all', () => {
    const root = mount(view({ about: '' }));
    expect(root.querySelector('.insp-about')).toBeNull();
  });

  test('the mass row opens the editor and carries the object it belongs to', () => {
    // The slider is gone: mass, position and velocity are typed in the form
    // js/inspectorEdit.js mounts under this row, so there is no range here.
    const root = mount(view());
    const toggle = root.querySelector('#bodyEditToggle');
    expect(toggle.dataset.objectId).toBe('7');
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(toggle.getAttribute('aria-controls')).toBe('bodyEditPanel');
    expect(root.querySelector('#bodyEditPanel').hidden).toBe(true);
    expect(root.querySelector('input[type="range"]')).toBeNull();
  });

  test('the mass readout keeps its unit markup rather than escaping it', () => {
    // The unit is trusted markup we build ourselves. Escaping it printed
    // "M<sub>⊕</sub>" on screen as literal text.
    const root = mount(view());
    expect(root.querySelector('#massValueDisplay sub')).toBeTruthy();
  });

  test('an object with no adjustable mass simply has no editor', () => {
    const root = mount(view({ mass: null }));
    expect(root.querySelector('#bodyEditToggle')).toBeNull();
    expect(root.querySelectorAll('.insp-prop')).toHaveLength(3);
  });

  test('overlays render as switches with accessible state', () => {
    const root = mount(
      view({
        overlays: [
          { id: 'hzToggleBtn', label: 'Habitable zone', on: true, help: 'why' },
        ],
      })
    );
    const btn = root.querySelector('#hzToggleBtn');
    expect(btn.getAttribute('role')).toBe('switch');
    expect(btn.getAttribute('aria-checked')).toBe('true');
    expect(btn.textContent.trim()).toBe('On');
    // Labeled by visible text, not only by a hover tooltip.
    expect(root.querySelector('#hzToggleBtnLabel').textContent).toBe(
      'Habitable zone'
    );
  });

  test('no overlays means no Overlays section', () => {
    expect(mount(view()).querySelector('.insp-overlays')).toBeNull();
  });

  test('group headings appear only when a group asks for one', () => {
    const root = mount(
      view({
        groups: [
          { rows: [{ key: 'a', label: 'Mass', value: '1' }] },
          {
            title: 'More',
            rows: [{ key: 'b', label: 'Position', value: '2' }],
          },
        ],
      })
    );
    const groups = root.querySelectorAll('.insp-group');
    expect(groups).toHaveLength(1);
    expect(groups[0].textContent).toBe('More');
  });

  test('an object name containing markup is escaped', () => {
    const root = mount(
      view({
        groups: [
          { rows: [{ key: 'a', label: '<img onerror=x>', value: 'safe' }] },
        ],
      })
    );
    expect(root.querySelector('img')).toBeNull();
    expect(root.querySelector('.insp-prop-label').textContent).toBe(
      '<img onerror=x>'
    );
  });
});

describe('patchDetails', () => {
  test('updates values without rebuilding the DOM', () => {
    const root = mount(view());
    const before = root.querySelectorAll('.insp-prop-value')[2];
    const next = view();
    next.groups[0].rows[2].value = '35.4 km/s';

    expect(patchDetails(root, next)).toBe(true);
    const after = root.querySelectorAll('.insp-prop-value')[2];
    // Same element, new text: this is what makes the 10 Hz refresh cheap.
    expect(after).toBe(before);
    expect(after.textContent).toBe('35.4 km/s');
  });

  test('leaves an open disclosure open', () => {
    // The old path replaced innerHTML ten times a second, so a description a
    // user had just opened closed itself again immediately.
    const root = mount(view());
    root.querySelector('.insp-about').open = true;
    patchDetails(root, view());
    expect(root.querySelector('.insp-about').open).toBe(true);
  });

  test('does not touch an editor that is open with values staged', () => {
    const root = mount(view());
    const panel = root.querySelector('#bodyEditPanel');
    panel.hidden = false;
    panel.innerHTML = '<input id="bodyEdit-mass" value="4" />';
    patchDetails(root, view());
    expect(root.querySelector('#bodyEditPanel')).toBe(panel);
    expect(root.querySelector('#bodyEdit-mass').value).toBe('4');
    expect(panel.hidden).toBe(false);
  });

  test('refuses when the property list changed shape', () => {
    // A transformed object has different properties. Patching by index would
    // put the old labels against the new values.
    const root = mount(view());
    const shorter = view();
    shorter.groups[0].rows = shorter.groups[0].rows.slice(0, 2);
    expect(patchDetails(root, shorter)).toBe(false);
  });

  test('syncs an overlay toggle that changed underneath it', () => {
    const root = mount(
      view({
        overlays: [
          { id: 'hzToggleBtn', label: 'Habitable zone', on: false, help: 'x' },
        ],
      })
    );
    patchDetails(
      root,
      view({
        overlays: [
          { id: 'hzToggleBtn', label: 'Habitable zone', on: true, help: 'x' },
        ],
      })
    );
    const btn = root.querySelector('#hzToggleBtn');
    expect(btn.textContent.trim()).toBe('On');
    expect(btn.getAttribute('aria-checked')).toBe('true');
  });

  test('updates the mass readout', () => {
    const root = mount(view());
    const v = view();
    v.mass.display = '1.20 M<sub>⊕</sub>';
    patchDetails(root, v);
    expect(root.querySelector('#massValueDisplay').textContent).toContain(
      '1.20'
    );
  });

  test('survives a missing root rather than throwing', () => {
    expect(patchDetails(null, view())).toBe(false);
  });
});

describe('renderEnergy', () => {
  test('gives every value the id the updater writes to', () => {
    document.body.innerHTML = renderEnergy();
    for (const id of [
      'currentKineticEnergy',
      'currentPotentialEnergy',
      'currentTotalEnergy',
      'currentDataPoints',
    ]) {
      expect(document.getElementById(id)).toBeTruthy();
    }
  });

  test('the chart host carries no hardcoded size', () => {
    // It was width="500" height="300" inside a panel that is now 420px wide.
    // The chart is the series chart of js/plot/chart.js, which fills a plain
    // host and takes its size from it (D-PLOT-02), so the host is a div with
    // nothing that fixes its size.
    document.body.innerHTML = renderEnergy();
    const host = document.getElementById('energyChart');
    expect(host.tagName).toBe('DIV');
    expect(host.getAttribute('width')).toBeNull();
    expect(host.getAttribute('height')).toBeNull();
    expect(host.getAttribute('style')).toBeNull();
  });

  test('the actions are labeled for assistive technology', () => {
    document.body.innerHTML = renderEnergy();
    for (const id of ['refreshEnergyChart', 'exportEnergyChart']) {
      const btn = document.getElementById(id);
      expect(btn.getAttribute('aria-label')).toBeTruthy();
    }
  });
});

describe('computeDockPosition', () => {
  const rect = (left, top, right, bottom) => ({ left, top, right, bottom });
  // The readout overlay, measured on the running app. It is the thing the
  // panel kept landing on.
  const HUD = rect(16, 16, 346, 506);
  const place = over =>
    computeDockPosition({
      viewportWidth: 1440,
      viewportHeight: 900,
      panelWidth: 420,
      panelHeight: 500,
      hud: HUD,
      rail: rect(1216, 8, 1424, 860),
      ...over,
    });

  test('docks against the rail on a wide screen', () => {
    const { left, top } = place();
    expect(left + 420).toBe(1216 - 12);
    expect(top).toBe(96);
  });

  test('docks against the window edge when there is no rail', () => {
    expect(place({ rail: null }).left + 420).toBe(1440 - 12);
  });

  test('a full-width rail is not treated as a blocker', () => {
    // Below about 1180px the rail becomes a sheet spanning the window. Docking
    // to the left of it would push the panel off the screen.
    const { left } = place({
      viewportWidth: 1024,
      rail: rect(27, 60, 1006, 714),
      panelWidth: 400,
    });
    expect(left).toBe(1024 - 12 - 400);
  });

  test('drops below the readout instead of covering it', () => {
    // 740px wide: the fixed right inset the stylesheet used to apply put the
    // panel's left edge at 328, which is inside the readout. This is the case
    // the user reported and the one a constant offset cannot see.
    const { left, top } = place({
      viewportWidth: 740,
      rail: null,
      panelWidth: 400,
    });
    expect(top).toBe(HUD.bottom + 12);
    expect(left).toBe(740 - 12 - 400);
  });

  test('leaves the panel where it is when it already clears the readout', () => {
    const { left, top } = place({ viewportWidth: 900, rail: null });
    expect(top).toBe(96);
    expect(left).toBe(900 - 12 - 420);
    expect(left).toBeGreaterThan(HUD.right);
  });

  test('a hidden readout constrains nothing', () => {
    const { left, top } = place({
      viewportWidth: 700,
      rail: null,
      panelWidth: 400,
      hud: null,
    });
    expect({ left, top }).toEqual({ left: 288, top: 96 });
  });

  test('a panel pushed below the readout gets a height it can fit in', () => {
    // 740x820 was the case that broke: dropping below the readout to clear it
    // hung the panel's bottom third off the bottom of the window.
    const { top, maxHeight } = place({
      viewportWidth: 740,
      viewportHeight: 820,
      rail: null,
      panelWidth: 400,
    });
    expect(top).toBe(HUD.bottom + 12);
    expect(top + maxHeight).toBeLessThanOrEqual(820);
  });

  test('a window too short to drop below the readout keeps a usable panel', () => {
    const { top, maxHeight } = place({
      viewportWidth: 740,
      viewportHeight: 600,
      rail: null,
      panelWidth: 400,
    });
    expect(maxHeight).toBe(260);
    expect(top + maxHeight).toBeLessThanOrEqual(600);
  });

  test('never leaves the panel off the left edge', () => {
    const { left } = place({
      viewportWidth: 660,
      rail: null,
      panelWidth: 900,
      hud: null,
    });
    expect(left).toBe(12);
  });

  test('never places the top below the window', () => {
    const { top, maxHeight } = place({ viewportHeight: 400 });
    expect(top + maxHeight).toBeLessThanOrEqual(400);
  });
});

describe('renderPinnedCard', () => {
  const card = (v = view()) => {
    document.body.innerHTML = `<div class="insp-pin">${renderPinnedCard(v)}</div>`;
    return document.querySelector('.insp-pin');
  };

  test('carries no control that would collide with the inspector', () => {
    // The inspector addresses its controls by id. A second #bodyEditToggle or
    // #hzToggleBtn on the page would make every lookup in the app find
    // whichever element came first in the document.
    const root = card(
      view({
        overlays: [
          { id: 'hzToggleBtn', label: 'Habitable zone', on: true, help: 'x' },
        ],
      })
    );
    expect(root.querySelector('#bodyEditToggle')).toBeNull();
    expect(root.querySelector('#hzToggleBtn')).toBeNull();
    expect(root.querySelector('input')).toBeNull();
  });

  test('shows the identity and every property', () => {
    const root = card();
    expect(root.querySelector('.inspector-title').textContent).toBe('Venus');
    expect(root.querySelector('.inspector-kind').textContent).toBe('PLANET');
    expect(root.querySelectorAll('.insp-prop')).toHaveLength(3);
  });

  test('the only button is the one that removes the card', () => {
    const root = card();
    const buttons = root.querySelectorAll('button');
    expect(buttons).toHaveLength(1);
    expect(buttons[0].hasAttribute('data-pin-close')).toBe(true);
    expect(buttons[0].getAttribute('aria-label')).toContain('Venus');
  });

  test('patchDetails updates a card the same way it updates the panel', () => {
    // The cards run their own refresh, so they have to be patchable by the
    // same code path rather than rebuilt from scratch ten times a second.
    const root = card();
    const before = root.querySelectorAll('.insp-prop-value')[1];
    const next = view();
    next.groups[0].rows[1].value = '0.950 R⊕';
    expect(patchDetails(root, next)).toBe(true);
    expect(root.querySelectorAll('.insp-prop-value')[1]).toBe(before);
    expect(before.textContent).toBe('0.950 R⊕');
  });

  test('a name containing markup is escaped', () => {
    const root = card(view({ name: '<img onerror=x>' }));
    expect(root.querySelector('img')).toBeNull();
    expect(root.querySelector('.inspector-title').textContent).toBe(
      '<img onerror=x>'
    );
  });
});

describe('the energy chart is built once, for the element that is on screen', () => {
  let inspector;
  beforeEach(async () => {
    document.body.innerHTML = '';
    inspector = await import('../js/inspectorPanel.js');
    inspector.releaseEnergyChart();
  });
  afterEach(() => {
    inspector.releaseEnergyChart();
  });
  const host = () => {
    const el = document.createElement('div');
    el.id = 'energyChart';
    document.body.replaceChildren(el);
    return el;
  };
  // The theme listener is the part of a chart that outlives its host.
  const themeListeners = () => {
    const add = jest.spyOn(window, 'addEventListener');
    const remove = jest.spyOn(window, 'removeEventListener');
    return {
      live: () =>
        add.mock.calls.filter(c => c[0] === 'gravitasThemeChanged').length -
        remove.mock.calls.filter(c => c[0] === 'gravitasThemeChanged').length,
      stop: () => {
        add.mockRestore();
        remove.mockRestore();
      },
    };
  };

  test('a tab rendered again while the component loads still ends with a chart', async () => {
    const first = host();
    const early = inspector.ensureChartReady();
    // The tab is rendered again before the import has landed.
    const second = host();
    const late = inspector.ensureChartReady();
    await Promise.all([early, late]);
    expect(first.isConnected).toBe(false);
    expect(first.querySelector('svg')).toBeNull();
    expect(second.querySelector('svg')).not.toBeNull();
    expect(inspector.energyChartReady()).toBe(true);
    expect(inspector.energyChartParts()).not.toBeNull();
  });

  test('a release while the component loads leaves no chart and no listener', async () => {
    const spy = themeListeners();
    try {
      const el = host();
      const pending = inspector.ensureChartReady();
      inspector.releaseEnergyChart();
      await pending;
      expect(inspector.energyChartReady()).toBe(false);
      expect(inspector.energyChartParts()).toBeNull();
      expect(el.querySelector('svg')).toBeNull();
      expect(spy.live()).toBe(0);
    } finally {
      spy.stop();
    }
  });

  test('a chart that was built is let go by a release, with its listener', async () => {
    const spy = themeListeners();
    try {
      const el = host();
      await inspector.ensureChartReady();
      expect(el.querySelector('svg')).not.toBeNull();
      inspector.releaseEnergyChart();
      expect(el.querySelector('svg')).toBeNull();
      expect(spy.live()).toBe(0);
    } finally {
      spy.stop();
    }
  });
});

describe('a black hole’s Appearance block lists what each part is', () => {
  const hole = conventions =>
    view({
      icon: '⚫',
      name: 'Hole',
      kind: 'BLACK HOLE',
      appearance: {
        title: 'Appearance and environment',
        note: 'How this black hole is drawn.',
        environmentLabel: 'Surroundings',
        environment: 'accreting',
        environments: [{ value: 'accreting', label: 'Accreting — a disk' }],
        inclinationLabel: 'Disk tilt',
        inclinationDeg: 62,
        explainLabel: 'Explain this view',
        explain: false,
        scaleNote: 'The drawn size is compressed.',
        conventions,
      },
    });

  test('one line a part, each with what holds it, and the line for what is not shown', () => {
    const root = mount(
      hole({
        title: 'What is modeled in this picture',
        intro:
          'Each part is modeled, drawn to a stated scale, or illustration.',
        rows: [
          {
            label: 'Horizon size',
            statusLabel: 'drawn to a stated scale',
            text: 'Compressed.',
          },
          { label: 'Not shown', statusLabel: '', text: 'No lensing.' },
        ],
      })
    );
    const items = root.querySelectorAll('.insp-conventions li');
    expect(items).toHaveLength(2);
    expect(items[0].textContent).toBe(
      'Horizon size (drawn to a stated scale): Compressed.'
    );
    // A row with no status of its own has no empty parentheses.
    expect(items[1].textContent).toBe('Not shown: No lensing.');
    const list = root.querySelector('.insp-conventions');
    const title = root.querySelector('#bhConventionsTitle');
    expect(list.getAttribute('aria-labelledby')).toBe('bhConventionsTitle');
    expect(title.textContent).toBe('What is modeled in this picture');
  });

  test('before the words have loaded the block is the one it was', () => {
    const root = mount(hole(null));
    expect(root.querySelector('.insp-conventions')).toBeNull();
    expect(root.querySelector('#bhExplain')).toBeTruthy();
  });

  test('the words are escaped', () => {
    const root = mount(
      hole({
        title: 'T',
        intro: 'I',
        rows: [{ label: '<b>x</b>', statusLabel: '', text: '<i>y</i>' }],
      })
    );
    expect(root.querySelector('.insp-conventions b')).toBeNull();
    expect(root.querySelector('.insp-conventions i')).toBeNull();
  });
});
