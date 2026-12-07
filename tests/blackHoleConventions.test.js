// =============================================================================
// What each part of a black hole picture is
// -----------------------------------------------------------------------------
// The renderer's own comments say what it is not: a projection and not lensing,
// illustrative colors, a bounded Doppler weight and not a measured one. The
// interface says it from one list (js/blackHole/conventions.js), in both
// languages, and these tests hold that list to what it claims:
//
//   - every row the maintainers asked for exists, in both languages, with the
//     status it was given (modeled, drawn to a stated scale, illustration);
//   - the numbers in the words are the numbers the drawing uses;
//   - the to-scale disc is a drawing of the innermost stable orbit (3 horizon
//     radii) out to 30, is offered only where the horizon is at least 12 px,
//     and leaves the compressed disc exactly as it was;
//   - the low tier says what it turned off;
//   - nothing relativistic is added: the module computes no redshift, no time
//     dilation and no deflection, and says so.
// =============================================================================

import { describe, test, expect, beforeAll, afterAll } from '@jest/globals';
import { readFileSync } from 'node:fs';
import { setLocale, t } from '../js/i18n/index.js';
import { ENVIRONMENT, createAppearance } from '../js/blackHole/appearance.js';
import {
  DISK_OUTER_GRAVITATIONAL_RADII,
  ISCO_GRAVITATIONAL_RADII,
} from '../js/blackHole/geometry.js';
import * as renderer from '../js/blackHole/render.js';
const { drawBlackHole, annotations, DRAWN } = renderer;
import {
  CONVENTIONS,
  DISC_SCALE,
  DISPLACEMENT_FLOOR_PX,
  MIN_TO_SCALE_HORIZON_PX,
  NOT_SHOWN,
  STATUS,
  TO_SCALE_EDGES,
  conventionRows,
  conventionSentences,
  discFor,
  drawOverlay,
  useRenderer,
  getDiscScale,
  lowTierNotes,
  markTag,
  notShownCaption,
  setDiscScale,
  shortSentence,
} from '../js/blackHole/conventions.js';
import { EN_BHCONVENTIONS } from '../js/i18n/en.bhConventions.js';
import { ES_BHCONVENTIONS } from '../js/i18n/es.bhConventions.js';
import { BH_RADIUS_BASE } from '../js/engine/bodies.js';
import { TINT_REACH_RADII } from '../js/utils.js';

const read = path => readFileSync(path, 'utf8');

/** A canvas that records the radii of the gradients and the arcs it is asked for. */
function recorder() {
  const gradients = [];
  const state = {};
  const ctx = {
    gradients,
    save() {},
    restore() {},
    beginPath() {},
    closePath() {},
    moveTo() {},
    lineTo() {},
    translate() {},
    rotate() {},
    scale() {},
    setLineDash() {},
    arc() {},
    ellipse() {},
    fill() {},
    stroke() {},
    createRadialGradient: (x0, y0, r0, x1, y1, r1) => {
      const g = { r0, r1, stops: [] };
      g.addColorStop = (at, color) => g.stops.push([at, color]);
      gradients.push(g);
      return g;
    },
    createLinearGradient: () => ({ addColorStop() {} }),
  };
  for (const key of [
    'fillStyle',
    'strokeStyle',
    'globalAlpha',
    'globalCompositeOperation',
    'lineWidth',
    'lineCap',
  ])
    Object.defineProperty(ctx, key, {
      get: () => state[key],
      set: v => {
        state[key] = v;
      },
    });
  return ctx;
}

const spec = extra => ({
  at: { x: 0, y: 0 },
  unit: 40,
  appearance: createAppearance({
    inclinationDeg: 62,
    environment: ENVIRONMENT.ACCRETING,
  }),
  time: 0,
  ...extra,
});

useRenderer(renderer);

describe('the list', () => {
  beforeAll(() => setLocale('en', { persist: false }));

  test('has the rows that were asked for, each with the status it was given', () => {
    expect(CONVENTIONS.map(c => [c.key, c.status])).toEqual([
      ['horizon', STATUS.SCALE],
      ['disk', STATUS.SCALE],
      ['brightSide', STATUS.MODELED],
      ['look', STATUS.ILLUSTRATION],
      ['displacement', STATUS.ILLUSTRATION],
      ['flow', STATUS.MODELED],
      ['tint', STATUS.ILLUSTRATION],
    ]);
    const rows = conventionRows();
    expect(rows.map(r => r.key)).toEqual([
      ...CONVENTIONS.map(c => c.key),
      NOT_SHOWN,
    ]);
    // Only the last row has no status: it says what is not drawn.
    for (const row of rows.slice(0, -1)) {
      expect(row.statusLabel).toBeTruthy();
      expect(row.label).toBeTruthy();
      expect(row.text.length).toBeGreaterThan(40);
    }
    expect(rows.at(-1).status).toBe('');
  });

  test('every row exists in both languages and no id is a placeholder', () => {
    const enIds = Object.keys(EN_BHCONVENTIONS).sort();
    expect(Object.keys(ES_BHCONVENTIONS).sort()).toEqual(enIds);
    for (const id of enIds) {
      expect(EN_BHCONVENTIONS[id].trim()).not.toBe('');
      expect(ES_BHCONVENTIONS[id].trim()).not.toBe('');
      // A template of nothing but its {names} is the same in every language.
      if (/[a-z]{3}/i.test(EN_BHCONVENTIONS[id].replace(/\{[a-zA-Z]+\}/g, '')))
        expect(ES_BHCONVENTIONS[id]).not.toBe(EN_BHCONVENTIONS[id]);
      // The same {names} in both: a translation that drops one prints a hole.
      const names = s => (s.match(/\{[a-zA-Z]+\}/g) || []).sort();
      expect(names(ES_BHCONVENTIONS[id])).toEqual(names(EN_BHCONVENTIONS[id]));
    }
    for (const { key } of CONVENTIONS) {
      expect(EN_BHCONVENTIONS[`bhConv.row.${key}.label`]).toBeTruthy();
    }
  });

  test.each(['en', 'es'])(
    'reads out in %s with no unfilled {name}',
    async locale => {
      await setLocale(locale, { persist: false });
      for (const disc of [
        discFor(0, DISC_SCALE.COMPRESSED),
        discFor(0, DISC_SCALE.TO_SCALE),
        discFor(40, DISC_SCALE.TO_SCALE),
      ]) {
        for (const row of conventionRows(disc)) {
          expect(`${row.label} ${row.text}`).not.toMatch(
            /\{[a-zA-Z]+\}|bhConv\./
          );
        }
        for (const s of conventionSentences(disc))
          expect(s).not.toMatch(/\{[a-zA-Z]+\}|bhConv\./);
      }
      expect(shortSentence()).not.toMatch(/bhConv\./);
      expect(notShownCaption()).not.toMatch(/bhConv\./);
      await setLocale('en', { persist: false });
    }
  );

  test('says what is not shown: lensing, redshift and time dilation', () => {
    const last = conventionRows().at(-1);
    expect(last.text).toMatch(/lensing/i);
    expect(last.text).toMatch(/redshift/i);
    expect(last.text).toMatch(/time dilation/i);
    expect(last.text).toMatch(/not drawn or computed/i);
  });

  test('the numbers in the words are the numbers the drawing uses', () => {
    const rows = Object.fromEntries(conventionRows().map(r => [r.key, r.text]));
    expect(rows.horizon).toContain(
      `${BH_RADIUS_BASE} x (M / 1 solar mass)^0.3`
    );
    expect(rows.horizon).toContain('2GM/c^2');
    // Compressed: 1.05 to 4.4 drawn radii, ratio 4.2; physical 3 and 10.
    expect(rows.disk).toContain('1.05 to 4.4 drawn radii');
    expect(rows.disk).toContain('ratio of 4.2');
    expect(rows.disk).toContain('3 Schwarzschild radii');
    expect(rows.disk).toContain('is 10,');
    expect(DRAWN.modelRatio).toBe(10);
    expect(rows.brightSide).toContain('0.35 to 2.2');
    expect(rows.displacement).toContain(`${DISPLACEMENT_FLOOR_PX} px`);
    expect(rows.tint).toContain(`${TINT_REACH_RADII} model radii`);
    expect(rows.flow).toMatch(/Keplerian/);
    expect(rows.flow).toMatch(/simulated time/);
  });

  test('the Doppler bounds and the displacement floor are the ones in the sources', () => {
    expect(read('js/blackHole/geometry.js')).toMatch(
      /clamp\(1 \+ along \* beamingSpread\(a, speed, strength\), 0\.35, 2\.2\)/
    );
    expect(read('js/render.js')).toContain(
      `Math.max(${DISPLACEMENT_FLOOR_PX}, bh.radius * state.zoom`
    );
  });

  test('the horizon radius it quotes is the engine’s', () => {
    expect(read('js/engine/blackHole.js')).toContain(
      'BH_RADIUS_BASE * Math.pow(mass_scale, 0.3)'
    );
  });
});

describe('the disc on screen', () => {
  afterAll(() => setDiscScale(DISC_SCALE.COMPRESSED));

  test('is compressed unless a to-scale disc is asked for', () => {
    expect(getDiscScale()).toBe(DISC_SCALE.COMPRESSED);
    expect(discFor(500)).toEqual({
      mode: DISC_SCALE.COMPRESSED,
      edges: null,
      tooSmall: false,
    });
    setDiscScale('anything else');
    expect(getDiscScale()).toBe(DISC_SCALE.COMPRESSED);
  });

  test('to scale puts the inner edge at 3 horizon radii and the outer at 30', () => {
    expect(TO_SCALE_EDGES).toEqual({ inner: 3, outer: 30 });
    // conventions.js holds 6 and 60 itself (to load apart from the drawing).
    expect(TO_SCALE_EDGES).toEqual({
      inner: ISCO_GRAVITATIONAL_RADII / 2,
      outer: DISK_OUTER_GRAVITATIONAL_RADII / 2,
    });
    const disc = discFor(MIN_TO_SCALE_HORIZON_PX, DISC_SCALE.TO_SCALE);
    expect(disc.mode).toBe(DISC_SCALE.TO_SCALE);
    expect(disc.edges).toEqual({ inner: 3, outer: 30 });
  });

  test('is offered only where the drawn horizon is at least 12 px', () => {
    expect(MIN_TO_SCALE_HORIZON_PX).toBe(12);
    for (const px of [0, 5, 11.99, NaN, undefined]) {
      const d = discFor(px, DISC_SCALE.TO_SCALE);
      expect(d.mode).toBe(DISC_SCALE.COMPRESSED);
      expect(d.edges).toBeNull();
      expect(d.tooSmall).toBe(true);
    }
    expect(discFor(12, DISC_SCALE.TO_SCALE).mode).toBe(DISC_SCALE.TO_SCALE);
    expect(discFor(300, DISC_SCALE.TO_SCALE).mode).toBe(DISC_SCALE.TO_SCALE);
  });

  test('the held choice is used when none is passed', () => {
    setDiscScale(DISC_SCALE.TO_SCALE);
    expect(discFor(40).mode).toBe(DISC_SCALE.TO_SCALE);
    expect(discFor(4).mode).toBe(DISC_SCALE.COMPRESSED);
    setDiscScale(DISC_SCALE.COMPRESSED);
    expect(discFor(40).mode).toBe(DISC_SCALE.COMPRESSED);
  });

  test('the label states which disc is on screen, and what the to-scale one is', async () => {
    await setLocale('en', { persist: false });
    const text = disc => conventionRows(disc).find(r => r.key === 'disk').text;
    expect(text(discFor(40, DISC_SCALE.COMPRESSED))).toMatch(
      /^On screen: compressed disk/
    );
    const scaled = text(discFor(40, DISC_SCALE.TO_SCALE));
    expect(scaled).toMatch(/^On screen: to-scale disk/);
    expect(scaled).toContain('3 horizon radii');
    expect(scaled).toContain('innermost stable orbit');
    expect(scaled).toMatch(/not a calculation of this scene/);
    const small = text(discFor(5, DISC_SCALE.TO_SCALE));
    expect(small).toMatch(/^On screen: compressed disk/);
    expect(small).toContain('12 px');
    expect(small).toContain('1.05 to 4.4');
    expect(markTag('disk', discFor(40, DISC_SCALE.TO_SCALE))).toBe('to scale');
    expect(markTag('disk', discFor(40, DISC_SCALE.COMPRESSED))).toBe(
      'compressed scale'
    );
  });

  test('every part on the canvas overlay carries a tag', () => {
    for (const key of ['horizon', 'disk', 'approaching', 'jet'])
      expect(markTag(key)).toBeTruthy();
    expect(markTag('nothing')).toBe('');
  });
});

describe('the renderer takes the edges as a parameter and nothing else changes', () => {
  const radii = ctx => ctx.gradients.map(g => [g.r0, g.r1]);

  test('without edges the disc is drawn as it always was', () => {
    const plain = recorder();
    drawBlackHole(plain, spec());
    const explicit = recorder();
    drawBlackHole(explicit, spec({ edges: undefined }));
    expect(radii(plain)).toEqual(radii(explicit));
    for (const [r0, r1] of radii(plain)) {
      expect(r0).toBeCloseTo(DRAWN.innerEdge * 40, 9);
      expect(r1).toBeCloseTo(DRAWN.outerEdge * 40, 9);
    }
  });

  test('with the to-scale edges the gradients run from 3 to 30 horizon radii', () => {
    const ctx = recorder();
    drawBlackHole(ctx, spec({ edges: TO_SCALE_EDGES }));
    expect(ctx.gradients.length).toBeGreaterThan(0);
    for (const [r0, r1] of radii(ctx)) {
      expect(r0).toBe(3 * 40);
      expect(r1).toBe(30 * 40);
    }
  });

  test('a to-scale draw does not leak into the next compressed one', () => {
    const before = recorder();
    drawBlackHole(before, spec());
    drawBlackHole(recorder(), spec({ edges: TO_SCALE_EDGES }));
    const after = recorder();
    drawBlackHole(after, spec());
    expect(after.gradients.map(g => g.stops)).toEqual(
      before.gradients.map(g => g.stops)
    );
    expect(radii(after)).toEqual(radii(before));
  });

  test('bad edges fall back to the compressed disc', () => {
    for (const edges of [{ inner: 0, outer: 5 }, { inner: 5, outer: 3 }, {}]) {
      const ctx = recorder();
      drawBlackHole(ctx, spec({ edges }));
      for (const [r0] of radii(ctx)) expect(r0).toBeCloseTo(1.05 * 40, 9);
    }
  });

  test('the overlay marks move with the disc', () => {
    const a = createAppearance({
      inclinationDeg: 62,
      environment: ENVIRONMENT.ACCRETING,
    });
    const compressed = annotations(a, 40);
    const scaled = annotations(a, 40, TO_SCALE_EDGES);
    const disk = list => list.find(m => m.key === 'disk');
    expect(Math.hypot(disk(scaled).x, disk(scaled).y)).toBeGreaterThan(
      Math.hypot(disk(compressed).x, disk(compressed).y)
    );
    expect(scaled.find(m => m.key === 'horizon')).toEqual(
      compressed.find(m => m.key === 'horizon')
    );
  });
});

describe('the low tier says what it turned off', () => {
  test('only at the low tier, and only with something compact in the scene', () => {
    expect(lowTierNotes('low', 1)).toHaveLength(1);
    expect(lowTierNotes('low', 1)[0]).toMatch(/displacement/);
    expect(lowTierNotes('low', 1)[0]).toMatch(/frame rate/);
    expect(lowTierNotes('low', 0)).toEqual([]);
    expect(lowTierNotes('full', 3)).toEqual([]);
    expect(lowTierNotes('ultra', 3)).toEqual([]);
  });

  test('and the Spanish says it too', async () => {
    await setLocale('es', { persist: false });
    expect(lowTierNotes('low', 2)[0]).toBe(t('bhConv.lowTier'));
    expect(t('bhConv.lowTier')).toMatch(/desplazamiento/);
    await setLocale('en', { persist: false });
  });
});

describe('nothing relativistic is added', () => {
  test('the new modules compute no redshift, no time dilation and no deflection', () => {
    for (const path of ['js/blackHole/conventions.js']) {
      const code = read(path)
        .split('\n')
        .filter(l => !/^\s*(\/\/|\*|\/\*)/.test(l))
        .join('\n');
      expect(code).not.toMatch(/redshift|dilation|deflect|lensAngle|einstein/i);
    }
  });
});

describe('the overlay is drawn upright, in CSS pixels, in a flipped world', () => {
  /** A context that composes translate and scale, and records each text. */
  function textRecorder(world) {
    let m = world.slice();
    const stack = [];
    const texts = [];
    const mul = (a, b) => [
      a[0] * b[0] + a[2] * b[1],
      a[1] * b[0] + a[3] * b[1],
      a[0] * b[2] + a[2] * b[3],
      a[1] * b[2] + a[3] * b[3],
      a[0] * b[4] + a[2] * b[5] + a[4],
      a[1] * b[4] + a[3] * b[5] + a[5],
    ];
    const ctx = {
      texts,
      font: '',
      save: () => stack.push(m.slice()),
      restore: () => {
        m = stack.pop();
      },
      translate: (x, y) => {
        m = mul(m, [1, 0, 0, 1, x, y]);
      },
      scale: (x, y) => {
        m = mul(m, [x, 0, 0, y, 0, 0]);
      },
      measureText: str => ({ width: str.length * 7 }),
      beginPath() {},
      arc() {},
      moveTo() {},
      lineTo() {},
      stroke() {},
      fill() {},
      setLineDash() {},
      strokeText() {},
      fillText(str) {
        texts.push({ str, m: m.slice(), font: ctx.font });
      },
    };
    return ctx;
  }

  test.each([1, 2])(
    'at pixel ratio %i, text is right way up and 12 CSS pixels',
    ratio => {
      // The world, as js/render.js sets it: scale(zoom, -zoom) about a centre.
      const zoom = 3 * ratio;
      const ctx = textRecorder([zoom, 0, 0, -zoom, 400, 300]);
      drawOverlay(ctx, {
        at: { x: 0, y: 0 },
        unit: 16,
        zoom,
        scale: ratio,
        screen: { x: 400, y: 300 },
        width: 800 * ratio,
        height: 600 * ratio,
        appearance: createAppearance({
          inclinationDeg: 62,
          environment: ENVIRONMENT.ACCRETING,
        }),
        disc: discFor(0),
      });
      expect(ctx.texts.length).toBe(4); // three parts and what is not shown
      for (const { m, font } of ctx.texts) {
        // Upright: screen y runs down, so the text's own y axis must too.
        expect(m[3]).toBeGreaterThan(0);
        expect(m[0]).toBeGreaterThan(0);
        // One font pixel is one canvas pixel, and the font is 12 CSS pixels.
        expect(Math.hypot(m[0], m[1])).toBeCloseTo(1, 9);
        expect(parseFloat(font)).toBeCloseTo(12 * ratio, 9);
      }
    }
  );

  test('the column stays inside a narrow canvas', () => {
    const ctx = textRecorder([3, 0, 0, -3, 187, 400]);
    drawOverlay(ctx, {
      at: { x: 0, y: 0 },
      unit: 16,
      zoom: 3,
      scale: 1,
      screen: { x: 187, y: 400 },
      width: 375,
      height: 812,
      appearance: createAppearance({
        inclinationDeg: 62,
        environment: ENVIRONMENT.ACCRETING,
      }),
      disc: discFor(0),
    });
    for (const { str, m } of ctx.texts) {
      const x0 = m[4];
      const x1 = x0 + str.length * 7;
      expect(x0).toBeGreaterThanOrEqual(0);
      expect(x1).toBeLessThanOrEqual(375);
    }
  });
});
