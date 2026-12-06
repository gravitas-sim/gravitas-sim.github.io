// A star's, white dwarf's and neutron star's Appearance rows and the Pulsar row
// have their words in js/i18n/{en,es}.starlook.js, fetched on the first such
// selection and not at start-up. Walked here in a cold page, in both languages:
// nothing is fetched before the selection, the inspector opens with its notes
// and its Pulsar reason (never a raw key), and the canvas description says the
// same notes.
import { test, expect } from './fixtures.js';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('gravitas_orientation_seen_v1', '1');
    localStorage.setItem('gravitas_welcome_seen_v1', '1');
  });
});

const CASES = [
  {
    scenario: 'pulsar-system',
    kind: 'neutron star',
    list: 'neutron_stars',
    type: 'NeutronStar',
    en: [
      'Pulsar: Yes: a named pulsar, declared by the scenario.',
      'Real spins are shown',
      'a schematic rule: a stored field strength of 0.5 or more',
    ],
    es: [
      'Púlsar: Sí: un púlsar con nombre, declarado por el escenario.',
      'Los giros reales se muestran',
      'una regla esquemática: una intensidad de campo guardada de 0,5 o más',
    ],
    row: { en: 'Yes: a named pulsar', es: 'Sí: un púlsar con nombre' },
  },
  {
    scenario: 'white-dwarf-binary',
    kind: 'white dwarf',
    list: 'white_dwarfs',
    type: 'WhiteDwarf',
    en: ['in four bands (modeled)', 'thin halo and no ring'],
    es: ['en cuatro franjas (modelado)', 'halo fino y sin anillo'],
  },
  {
    scenario: 'binary-pair',
    kind: 'star',
    list: 'stars',
    type: 'Star',
    en: [
      'Glow brightness is a fixed value',
      'No limb darkening, spots or granulation are drawn',
    ],
    es: [
      'El brillo del resplandor es un valor fijo',
      'No se dibuja oscurecimiento del limbo, manchas ni granulación',
    ],
  },
];

for (const locale of ['en', 'es']) {
  for (const c of CASES) {
    test(`a ${c.kind} selected in a cold page shows its notes (${locale})`, async ({
      page,
      app,
    }) => {
      const fetched = [];
      page.on('request', r => {
        if (/starlook\.js/.test(r.url())) fetched.push(r.url());
      });
      await app.boot();
      await page.evaluate(async lang => {
        const i18n = await import('/js/i18n/index.js');
        await i18n.setLocale(lang, { persist: false });
      }, locale);
      await app.loadScenario(c.scenario);
      // Nothing about these bodies has been selected: the words are not here.
      expect(fetched).toEqual([]);

      await page.evaluate(
        async ([list, type]) => {
          const physics = await import('/js/physics.js');
          const gate = await import('/js/inspectorGate.js');
          gate.showObjectInspector(physics[list][0], type);
        },
        [c.list, c.type]
      );

      // The card opens once the words are here: its details carry the notes.
      const details = page.locator('#detailsTab');
      for (const text of c[locale]) await expect(details).toContainText(text);
      if (c.row)
        await expect(details).toContainText(c.row[locale], {
          useInnerText: true,
        });
      expect(fetched.length).toBeGreaterThanOrEqual(2);

      // No raw key anywhere in the card.
      const card = await page.locator('#objectInspector').innerText();
      expect(card).not.toMatch(/inspector\.(sky|pulsar)\./);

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
    if (/starlook\.js/.test(r.url())) fetched.push(r.url());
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
