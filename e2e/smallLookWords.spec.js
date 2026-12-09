// A comet's, asteroid's and piece of debris's Appearance rows, and the canvas
// description's line on effect particles, have their words in
// js/i18n/{en,es}.smalllook.js, fetched on the first such selection and not at
// start-up. Walked here in a cold page, in both languages: nothing is fetched
// before the selection, the card opens with its notes (never a raw key), and
// the canvas description says the same. The cases above are the full tier's
// words (the marks are drawn there); the low tier draws the three families as
// they were before the marks, and its rows say so and name none of them.
import { test, expect } from './fixtures.js';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('gravitas_orientation_seen_v1', '1');
    localStorage.setItem('gravitas_welcome_seen_v1', '1');
  });
});

const CASES = [
  {
    scenario: 'solar-system',
    kind: 'comet',
    list: 'comets',
    type: 'Comet',
    en: [
      'Coma and tails are modeled from sunlight',
      'Tail length is illustration',
    ],
    es: [
      'La coma y las colas se modelan a partir de la luz de la estrella',
      'La longitud de la cola es ilustración',
    ],
  },
  {
    scenario: 'solar-system',
    kind: 'asteroid',
    list: 'asteroids',
    type: 'Asteroid',
    en: ['Asteroid shape is illustration'],
    es: ['La forma del asteroide es ilustración'],
  },
];

for (const locale of ['en', 'es']) {
  for (const c of CASES) {
    test(`${c.kind}: selected in a cold page, shows its notes (${locale})`, async ({
      page,
      app,
    }) => {
      const fetched = [];
      page.on('request', r => {
        if (/smalllook\.js/.test(r.url())) fetched.push(r.url());
      });
      await app.boot({ qualityTier: 'full' });
      await page.evaluate(async lang => {
        const i18n = await import('/js/i18n/index.js');
        await i18n.setLocale(lang, { persist: false });
      }, locale);
      await app.loadScenario(c.scenario);
      // Nothing about these bodies has been selected: the words are not here.
      expect(fetched).toEqual([]);

      await page.evaluate(
        async ([list, type, make]) => {
          const physics = await import('/js/physics.js');
          const gate = await import('/js/inspectorGate.js');
          if (make) {
            const d = new physics.Debris({ x: 50, y: 50 }, { x: 0, y: 0 }, 8);
            d.alive = true;
            physics[list].push(d);
          }
          gate.showObjectInspector(physics[list][0], type);
        },
        [c.list, c.type, !!c.make]
      );

      const details = page.locator('#detailsTab');
      for (const text of c[locale]) await expect(details).toContainText(text);
      expect(fetched.length).toBeGreaterThanOrEqual(2);

      // No raw key anywhere in the card.
      const card = await page.locator('#objectInspector').innerText();
      expect(card).not.toMatch(/inspector\.small\./);

      // The canvas description, which a screen reader reaches, says the same.
      await expect
        .poll(async () =>
          page.evaluate(async () =>
            (await import('/js/canvasSummary.js')).summaryText()
          )
        )
        .toContain(c[locale][0]);
    });
  }
}

test('the first selection of a planet fetches none of these words', async ({
  page,
  app,
}) => {
  const fetched = [];
  page.on('request', r => {
    if (/smalllook\.js/.test(r.url())) fetched.push(r.url());
  });
  await app.boot();
  await app.loadScenario('earth-moon-system');
  await page.evaluate(async () => {
    const physics = await import('/js/physics.js');
    const gate = await import('/js/inspectorGate.js');
    gate.showObjectInspector(physics.planets[0], 'Planet');
  });
  await expect(page.locator('#detailsTab')).toContainText(/appearance/i);
  expect(fetched).toEqual([]);
});

for (const locale of ['en', 'es']) {
  test(`debris and burst particles are named in the readout and the description (${locale})`, async ({
    page,
    app,
  }) => {
    await app.boot({ qualityTier: 'full' });
    await app.loadScenario('solar-system');
    await page.evaluate(async lang => {
      const i18n = await import('/js/i18n/index.js');
      await i18n.setLocale(lang, { persist: false });
      const physics = await import('/js/physics.js');
      const ui = await import('/js/ui.js');
      ui.state.user_has_interacted = true;
      const piece = new physics.Debris({ x: 50, y: 50 }, { x: 0, y: 0 }, 8);
      piece.alive = true;
      physics.debris.push(piece);
      // three effect particles, as a burst leaves them
      for (let i = 0; i < 3; i++)
        physics.particles.push({
          pos: { x: i, y: 0 },
          vel: { x: 0, y: 0 },
          alive: true,
          is_alive: () => true,
          update() {},
          draw() {},
        });
    }, locale);
    await expect(page.locator('.readout-effects')).toContainText(
      locale === 'en'
        ? 'Effect particles (not bodies)'
        : 'Partículas de efectos (no son cuerpos)'
    );
    await expect(page.locator('.readout-effects')).toContainText('3');
    const [debrisLine, burstLine] =
      locale === 'en'
        ? [
            'Debris size is modeled from mass',
            '3 burst particles are effects, not bodies',
          ]
        : [
            'El tamaño de los restos se modela a partir de la masa',
            '3 partículas de explosión son efectos, no cuerpos',
          ];
    await expect
      .poll(async () =>
        page.evaluate(async () =>
          (await import('/js/canvasSummary.js')).summaryText()
        )
      )
      .toContain(debrisLine);
    const text = await page.evaluate(async () =>
      (await import('/js/canvasSummary.js')).summaryText()
    );
    expect(text).toContain(burstLine);
    expect(text).not.toMatch(/inspector\.small\./);
  });
}

// The low tier: the same bodies, the plain drawing, and words that say so.
const LOW_CASES = [
  {
    kind: 'comet',
    list: 'comets',
    type: 'Comet',
    en: [
      'Coma and tails are modeled from sunlight',
      'At the low tier a tail is drawn whenever the comet is warm',
    ],
    es: [
      'La coma y las colas se modelan a partir de la luz de la estrella',
      'En el nivel bajo se dibuja una cola siempre que el cometa esté caliente',
    ],
  },
  {
    kind: 'asteroid',
    list: 'asteroids',
    type: 'Asteroid',
    en: ['at the low tier every asteroid is drawn as a plain round dot'],
    es: [
      'en el nivel bajo todo asteroide se dibuja como un punto redondo liso',
    ],
  },
];
const MARK_CLAIMS = {
  en: /five-edged|cluster of specks|short stroke|cube root|at least 6 px/,
  es: /cinco lados|racimo|trazo corto|raíz cúbica|al menos 6 px/,
};

for (const locale of ['en', 'es']) {
  for (const c of LOW_CASES) {
    test(`${c.kind}: at the low tier the rows describe the plain drawing (${locale})`, async ({
      page,
      app,
    }) => {
      await app.boot({ qualityTier: 'low' });
      await page.evaluate(async lang => {
        const i18n = await import('/js/i18n/index.js');
        await i18n.setLocale(lang, { persist: false });
      }, locale);
      await app.loadScenario('solar-system');
      await page.evaluate(
        async ([list, type]) => {
          const physics = await import('/js/physics.js');
          const gate = await import('/js/inspectorGate.js');
          gate.showObjectInspector(physics[list][0], type);
        },
        [c.list, c.type]
      );
      const details = page.locator('#detailsTab');
      for (const text of c[locale]) await expect(details).toContainText(text);
      const card = await page.locator('#objectInspector').innerText();
      expect(card).not.toMatch(MARK_CLAIMS[locale]);
      expect(card).not.toMatch(/inspector\.small\./);
      await expect
        .poll(async () =>
          page.evaluate(async () =>
            (await import('/js/canvasSummary.js')).summaryText()
          )
        )
        .toContain(c[locale][0]);
    });
  }

  test(`debris at the low tier is described as one plain dot (${locale})`, async ({
    page,
    app,
  }) => {
    await app.boot({ qualityTier: 'low' });
    await app.loadScenario('solar-system');
    await page.evaluate(async lang => {
      const i18n = await import('/js/i18n/index.js');
      await i18n.setLocale(lang, { persist: false });
      const physics = await import('/js/physics.js');
      const ui = await import('/js/ui.js');
      ui.state.user_has_interacted = true;
      const piece = new physics.Debris({ x: 50, y: 50 }, { x: 0, y: 0 }, 8);
      piece.alive = true;
      physics.debris.push(piece);
    }, locale);
    const line =
      locale === 'en'
        ? 'At the low tier debris is drawn as one plain dot'
        : 'En el nivel bajo los restos se dibujan como un solo punto liso';
    await expect
      .poll(async () =>
        page.evaluate(async () =>
          (await import('/js/canvasSummary.js')).summaryText()
        )
      )
      .toContain(line);
    const text = await page.evaluate(async () =>
      (await import('/js/canvasSummary.js')).summaryText()
    );
    expect(text).not.toMatch(MARK_CLAIMS[locale]);
    expect(text).not.toMatch(/inspector\.small\./);
  });
}
