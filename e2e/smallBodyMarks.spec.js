// The marks of a comet, an asteroid and a piece of debris at the marker floor,
// as bitmaps with the colour taken out (alpha only): the three differ in shape
// at 2.75 px of radius at pixel ratios 1 and 2, with a similar footprint, so
// the difference is the mark and not the size. A warm comet whose tail is too
// short to draw adds a stroke, and the stroke points away from the star. These
// are the marks of the full tier: the mark assertions pin it, and the low tier,
// which draws the three families as they were before the marks, has its own
// test below (a plain disc each, no stroke).
import { test, expect } from './fixtures.js';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('gravitas_orientation_seen_v1', '1');
    localStorage.setItem('gravitas_welcome_seen_v1', '1');
  });
});

/** The marks as alpha bitmaps at one tier and pixel ratio, and how far apart they are. */
async function measure(page, ratio, tier) {
  return page.evaluate(
    async ([ratio, tier]) => {
      const physics = await import('/js/physics.js');
      const eng = await import('/js/engine/state.js');
      const bodyDraw = await import('/js/bodyDraw.js');
      const ui = await import('/js/ui.js');
      const quality = await import('/js/quality.js');
      const { auToSim } = await import('/js/constants.js');
      // One world, drawn at the tier under test: the marks follow the tier.
      ui.SETTINGS.quality_tier = tier;
      quality.setTier(tier);
      const zoom = 0.25;
      ui.state.zoom = zoom;
      eng.setBodyList('stars', []);
      eng.setLiveBodyCount(1);

      const SIZE = 40;
      const mask = o => {
        const c = document.createElement('canvas');
        c.width = c.height = SIZE * ratio;
        const g = c.getContext('2d', { willReadFrequently: true });
        // world units to canvas pixels: the body sits at the middle
        g.setTransform(
          zoom * ratio,
          0,
          0,
          zoom * ratio,
          (SIZE / 2) * ratio - o.pos.x * zoom * ratio,
          (SIZE / 2) * ratio - o.pos.y * zoom * ratio
        );
        o.draw(g);
        const d = g.getImageData(0, 0, c.width, c.height).data;
        const bits = [];
        for (let i = 3; i < d.length; i += 4) bits.push(d[i] > 76 ? 1 : 0);
        return bits;
      };
      const make = (Cls, ...a) => {
        const o = new Cls({ x: 100, y: 0 }, { x: 0, y: 1 }, ...a);
        o.alive = true;
        return o;
      };
      const cold = make(physics.Comet, 0.05);
      const rock = make(physics.Asteroid, 1);
      const grit = make(physics.Debris, 1);
      const masks = { cold: mask(cold), rock: mask(rock), grit: mask(grit) };

      // a warm comet whose tail is under 6 px: a star at the origin, the comet
      // walked outward until it is warm but short
      const sun = new physics.StarObject({ x: 0, y: 0 }, { x: 0, y: 0 }, 1);
      sun.alive = true;
      eng.setBodyList('stars', [sun]);
      ui.state.frame_count = (ui.state.frame_count || 0) + 1;
      let warm = null;
      for (let au = 2.5; au < 3.5; au += 0.005) {
        const c = new physics.Comet(
          { x: auToSim(au), y: 0 },
          { x: 0, y: 1 },
          0.05
        );
        c.alive = true;
        c.tailLength = 20;
        const s = bodyDraw.cometState(c);
        if (s.activity > 0 && !s.shown) {
          warm = c;
          break;
        }
      }
      masks.warm = mask(warm);
      const counts = Object.fromEntries(
        Object.entries(masks).map(([k, v]) => [k, v.reduce((a, b) => a + b, 0)])
      );
      const dist = (a, b) => a.reduce((n, v, i) => n + (v !== b[i] ? 1 : 0), 0);
      // where the warm comet's extra pixels are, against the cold nucleus
      const extra = [];
      masks.warm.forEach((v, i) => {
        if (v && !masks.cold[i])
          extra.push([i % (SIZE * ratio), Math.floor(i / (SIZE * ratio))]);
      });
      return {
        counts,
        distances: {
          coldRock: dist(masks.cold, masks.rock),
          coldGrit: dist(masks.cold, masks.grit),
          rockGrit: dist(masks.rock, masks.grit),
          coldWarm: dist(masks.cold, masks.warm),
        },
        extraMinX: extra.length ? Math.min(...extra.map(p => p[0])) : null,
        centre: (SIZE / 2) * ratio,
      };
    },
    [ratio, tier]
  );
}

for (const ratio of [1, 2]) {
  test(`the three marks differ as shapes at the 2.75 px floor, pixel ratio ${ratio}`, async ({
    page,
    app,
  }) => {
    await app.boot({ qualityTier: 'full' });
    await app.loadScenario('solar-system');
    const out = await measure(page, ratio, 'full');

    // each pair differs by at least a few pixels of shape (scaled by the ratio's area)
    const need = 4 * ratio * ratio;
    expect(out.distances.coldRock).toBeGreaterThanOrEqual(need);
    expect(out.distances.coldGrit).toBeGreaterThanOrEqual(need);
    expect(out.distances.rockGrit).toBeGreaterThanOrEqual(need);
    expect(out.distances.coldWarm).toBeGreaterThanOrEqual(need);
    // the footprints are comparable: the difference is the mark, not the size
    const disc = out.counts.cold;
    for (const k of ['rock', 'grit'])
      expect(out.counts[k]).toBeGreaterThan(disc * 0.45);
    for (const k of ['rock', 'grit'])
      expect(out.counts[k]).toBeLessThan(disc * 1.5);
    // the stroke lies on the star's side of nothing: it is out to the right
    // (the star is at the left of the comet), beyond the nucleus
    expect(out.extraMinX).toBeGreaterThan(out.centre);
  });
}

for (const ratio of [1, 2]) {
  test(`at the low tier the three are plain discs and a warm comet has no stroke, pixel ratio ${ratio}`, async ({
    page,
    app,
  }) => {
    await app.boot({ qualityTier: 'low' });
    await app.loadScenario('solar-system');
    const out = await measure(page, ratio, 'low');
    // The marks are not drawn: an asteroid, a piece of debris and a comet's
    // nucleus are the same disc at the floor, as before the marks, and the
    // warm comet adds no stroke.
    expect(out.distances.coldRock).toBe(0);
    expect(out.distances.coldGrit).toBe(0);
    expect(out.distances.rockGrit).toBe(0);
    expect(out.distances.coldWarm).toBe(0);
    expect(out.extraMinX).toBeNull();
    expect(out.counts.cold).toBeGreaterThan(0);
  });
}
