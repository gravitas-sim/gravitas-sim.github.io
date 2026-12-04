// =============================================================================
// The Limit
// -----------------------------------------------------------------------------
// Content only, no imports: every step that needs a live number is handed a
// `ctx` by the engine. The card paragraph is written once in summaries.js (and
// summaries.es.js). Every step carries a `sid`, an opaque stable id that student
// progress is keyed by (js/investigations/progressSchema.js): reword a step,
// move it, translate it, never change its sid.
//
// The instrument is the interiors family's "wd-mass-radius" tool
// (js/interiorsWidgets.js over js/kernels/stellar): a white dwarf of cold
// degenerate electrons integrated from a central density, whose mass rises to
// a limit that nothing in the integration puts in. The numbers a student reads
// are checked against that model by tests/interiorsInvestigations.test.js. No
// observed white dwarfs are drawn (D-INTERIOR-01), and the lesson says the model
// is cold and ideal.
// =============================================================================

// The canvas is quiet for the whole lesson: the instrument is the subject, and
// a white dwarf and a Sun that it does not drive would only look like part of it.
const WD = (values = {}, more = {}) => ({
  id: 'wd-mass-radius',
  values,
  ...more,
});
const TYPICAL = { logRho: 6.5, muE: 2 };

/** The step this lesson replaced, with its successor and what it asked, in both languages. */
const WAS = (to, en, es) => ({ to, release: '3.1', was: { en, es } });

const THE_LIMIT = {
  id: 'the-limit',
  thumbnail: 'images/investigations/the-limit.webp',
  title: 'The Limit',
  subtitle: 'White-dwarf mass and radius, and why 1.4 solar masses',
  duration: '15-25 min',
  level: 'Introductory astronomy',
  audience: 'intro',
  textbook: { chapter: 23, section: null },
  courseLevel: 'majors',
  depths: ['core', 'quantitative', 'advanced'],
  mathematics: 'algebra',
  prerequisites: ['inside-a-star'],
  tags: ['compact-objects', 'stars'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  retired: {
    'the-diminishing-return': WAS(
      'the-ninety-nine-percent-density',
      'Find how much mass a hundredfold increase of central density, from 10⁹ to 10¹¹ g/cm³, added, as a percentage of 1.367 solar masses.',
      'Hallar cuánta masa añadió un aumento de cien veces de la densidad central, de 10⁹ a 10¹¹ g/cm³, como porcentaje de 1,367 masas solares.'
    ),
    'predict-the-squeeze': WAS(
      'predict-the-mass-gain',
      'Predict whether a white dwarf with a central density about three hundred times higher has a larger mass and a smaller radius, a smaller mass and a smaller radius, or the same.',
      'Predecir si una enana blanca con una densidad central unas trescientas veces mayor tiene mayor masa y menor radio, menor masa y menor radio, o lo mismo.'
    ),
  },
  objectives: [
    'Say what holds a white dwarf up and why its radius falls as its mass rises',
    'Measure the mass and radius of a model white dwarf from its central density',
    'Explain why the mass has a limit and read the limit from the model',
    'Say how the limit depends on the composition, and what the model leaves out',
  ],
  steps: [
    {
      sid: 'a-star-held-up-by-electrons',
      canvas: 'quiet',
      type: 'read',
      title: 'A star held up by electrons',
      body: `A star that has stopped burning fuel has nothing to keep it hot. A
             white dwarf is what is left, and it does not collapse because its
             electrons are squeezed so close that the exclusion principle
             forbids more of them from sharing a state: they fill every
             momentum state up to a top value, and that gas of
             <strong>degenerate</strong> electrons pushes back, whatever the
             temperature. The ions supply the mass and the electrons the
             pressure.
             \n\nThe instrument integrates a star of this gas outward from a
             central density you choose, balancing weight against pressure at
             every radius. The curve is every such star; the dot is yours.
             This is a <strong>model</strong>: cold, with ideal electrons, and
             no observed white dwarfs are drawn.`,
      tool: WD(TYPICAL),
    },
    {
      sid: 'a-typical-dwarf',
      type: 'measure',
      title: 'A typical white dwarf',
      body: `With a central density of 3 million g/cm³ (carbon and oxygen,
             two nucleons per electron) read the <strong>mass</strong> and the
             <strong>radius in kilometers</strong>. For comparison, the Earth is
             6,371 km in radius.`,
      fields: [
        {
          id: 'm',
          label: 'Mass',
          unit: 'M☉',
          want: '0.60',
          source: { tool: 'mass' },
        },
        {
          id: 'r',
          label: 'Radius',
          unit: 'km',
          want: '8860',
          source: { tool: 'radiusKm' },
        },
      ],
      validate: v => {
        if (![v.m, v.r].every(Number.isFinite)) return null;
        if (Math.abs(v.m - 0.597) <= 0.012 && Math.abs(v.r - 8864) <= 150) {
          return {
            level: 'ok',
            message:
              '0.60 solar masses in a ball 1.4 times the Earth’s radius: the mass of the Sun’s core and the size of a planet. Typical white dwarfs measured in the sky are about 0.6 solar masses, which the model reproduces in kind; the model’s radius is a few percent larger than the best published relations.',
          };
        }
        return {
          level: 'error',
          message:
            'Use the preset “A typical dwarf, 0.6 solar masses” (central density 3.2 million g/cm³, two nucleons per electron), then read “Mass” and “Radius, in kilometers”.',
        };
      },
      tool: WD(TYPICAL, { start: { logRho: 8, muE: 2 } }),
    },
    {
      sid: 'predict-the-mass-gain',
      type: 'predict',
      reveal: 'the-mass-gain-compared',
      title: 'Does more squeeze buy more mass?',
      body: `Now imagine a white dwarf whose central density is about three
             hundred times higher than the typical dwarf’s, one billion
             g/cm³. Three hundred times the density packs in more matter, but
             the weight on the electrons grows too. Do not change the
             instrument yet.`,
      prompt: 'Compared with the typical dwarf, it will have&hellip;',
      options: [
        'about three hundred times the mass, in a larger star',
        'about twice the mass, in a smaller star',
        'about the same mass, in a smaller star',
        'a smaller mass, in a smaller star',
      ],
      answer: 1,
      hints: [
        'Does a star that is three hundred times as dense at its center also have three hundred times the mass? Think about what the mass is the sum of.',
        'More central density means more of the star is packed in, but the weight on the electrons also grows.',
      ],
      because:
        'About twice the mass, in a smaller star: three hundred times the central density does not buy three hundred times the mass. A more massive white dwarf presses its electrons harder, they resist by getting closer together, and the star shrinks, so most of the extra density goes into a smaller star and little into more mass. The next steps measure it.',
      tool: WD(TYPICAL),
    },
    {
      sid: 'a-dense-dwarf',
      type: 'measure',
      title: 'A dense white dwarf',
      body: `Set the central density to <strong>10⁹</strong> g/cm³ and read the
             mass and the radius in kilometers.`,
      fields: [
        {
          id: 'm',
          label: 'Mass',
          unit: 'M☉',
          want: '1.37',
          source: { tool: 'mass' },
        },
        {
          id: 'r',
          label: 'Radius',
          unit: 'km',
          want: '2470',
          source: { tool: 'radiusKm' },
        },
      ],
      validate: v => {
        if (![v.m, v.r].every(Number.isFinite)) return null;
        if (Math.abs(v.m - 1.367) <= 0.015 && Math.abs(v.r - 2470) <= 50) {
          return {
            level: 'ok',
            message:
              '1.37 solar masses in 2,470 km: the mass more than doubled and the radius fell to a quarter, so the density rose a hundredfold on average. Heavier is smaller. Notice how close to 1.4 the mass is getting.',
          };
        }
        return {
          level: 'error',
          message:
            'Set “Central density” to 10⁹ g/cm³ (slider at 9) with two nucleons per electron, then read “Mass” and “Radius, in kilometers”.',
        };
      },
      tool: WD({ logRho: 9, muE: 2 }, { start: { logRho: 7, muE: 2 } }),
    },
    {
      sid: 'the-mass-gain-compared',
      type: 'read',
      title: 'Your prediction and the dense dwarf',
      body: `Your prediction, and the mass you read at one billion g/cm³, are
             below.`,
      evidence: [{ step: 'a-dense-dwarf', field: 'm' }],
      compare:
        'Set your prediction beside the mass you read: three hundred times the central density bought a little over twice the mass.',
      tool: WD({ logRho: 9, muE: 2 }),
    },
    {
      sid: 'the-ceiling',
      type: 'measure',
      title: 'The ceiling',
      body: `Raise the central density another hundred times, to
             <strong>10¹¹</strong> g/cm³ (the end of the slider). Read the mass
             and the <strong>limiting mass</strong> the instrument lists for this
             composition, which is where the curve is heading.`,
      fields: [
        {
          id: 'm',
          label: 'Mass',
          unit: 'M☉',
          want: '1.45',
          source: { tool: 'mass' },
        },
        {
          id: 'limit',
          label: 'Limiting mass',
          unit: 'M☉',
          want: '1.456',
          source: { tool: 'limit' },
        },
      ],
      validate: v => {
        if (![v.m, v.limit].every(Number.isFinite)) return null;
        if (
          Math.abs(v.m - 1.45) <= 0.012 &&
          Math.abs(v.limit - 1.456) <= 0.003
        ) {
          return {
            level: 'ok',
            message:
              '1.450 against a limit of 1.456. A hundred times the density added six percent of the mass, and the next hundredfold would add far less: the mass climbs toward 1.456 and never passes it. Nothing in the integration contains that number; it emerges from the equations as the electrons become relativistic.',
          };
        }
        return {
          level: 'error',
          message:
            'Set “Central density” to 10¹¹ g/cm³ (the end of the slider) with two nucleons per electron, then read “Mass” and “Limiting mass for this μₑ”.',
        };
      },
      tool: WD({ logRho: 11, muE: 2 }, { start: { logRho: 9, muE: 2 } }),
    },
    {
      sid: 'against-a-measured-star',
      type: 'measure',
      title: 'Against a measured white dwarf',
      body: `Sirius B, the white-dwarf companion of the brightest star in the
             night sky, has been measured at about <strong>1.0 solar
             masses</strong> and about <strong>0.008 solar radii</strong>.
             These are round figures, approximate: this lesson does not cite a
             published measurement for them. Test the model against them.
             \n\nThe instrument starts at a central density that is not the
             answer. Move the central density until the model’s radius matches
             0.008 solar radii (the <em>Radius</em> row, in solar radii), then
             read the model’s mass at that density and set it beside the
             measured one. Keep two nucleons per electron. Enter the power of
             ten of the central density you settled on (a setting of 7 is
             10<sup>7</sup> g/cm³), the radius and the mass.`,
      fields: [
        {
          id: 'logrho',
          label: 'Central density, log₁₀ of g/cm³',
          unit: '',
          want: '7.5',
        },
        {
          id: 'r',
          label: 'Radius',
          unit: 'R☉',
          want: '0.0080',
          source: { tool: 'radius' },
        },
        {
          id: 'm',
          label: 'Mass at that density',
          unit: 'M☉',
          want: '1.02',
          source: { tool: 'mass' },
        },
      ],
      validate: (v, _ctx, got = {}) => {
        if (![v.logrho, v.r, v.m].every(Number.isFinite)) return null;
        const at = got.m?.s ?? got.r?.s;
        if (at && at.muE !== 2) {
          return {
            level: 'warn',
            message:
              'Set the nucleons per electron back to 2, the value for carbon and oxygen, and read the radius and the mass again.',
          };
        }
        if (Math.abs(v.r - 0.008) > 0.0005) {
          return {
            level: 'warn',
            message:
              'The model’s radius at that density is not the measured one yet. Move the central density up to shrink the star and down to enlarge it, until the Radius row is 0.008 solar radii.',
          };
        }
        if (v.logrho < 7.35 || v.logrho > 7.65 || Math.abs(v.m - 1.02) > 0.06) {
          return {
            level: 'warn',
            message:
              'The density and the mass you entered do not belong to the radius you matched. Set the density you entered, and read the radius and the mass there.',
          };
        }
        return {
          level: 'ok',
          message:
            'The model matches the radius at a central density near 3 × 10⁷ g/cm³, and there its mass is about 1.02 solar masses: within a few percent of the round figure for the measured star. The model uses nothing about Sirius B; it agrees because electron degeneracy fixes mass and radius together. The measured values are approximate here, so the agreement is only as good as they are.',
        };
      },
      tool: WD({ logRho: 7.5, muE: 2 }, { start: { logRho: 6, muE: 2 } }),
      tip: 'Any central density inside the radius tolerance will do: the sliders move in steps of a tenth of a power of ten.',
    },
    {
      sid: 'why-a-limit',
      type: 'question',
      kind: 'choice',
      title: 'Why a limit',
      body: `Read the row <em>Central Fermi momentum, in units of mₑc</em> at
             this density: when it is well above 1, the electrons at the top of
             the gas move at nearly the speed of light. At low density the degenerate pressure rises as ρ<sup>5/3</sup>;
             when the electrons are relativistic it rises only as ρ<sup>4/3</sup>.`,
      prompt: 'Which statement explains the limiting mass?',
      options: [
        'Above that mass the star runs out of nuclear fuel and collapses',
        'Relativistic electrons add pressure only as ρ^(4/3), the same rate at which gravity strengthens as the star shrinks, so no additional pressure can hold up more mass',
        'At 1.4 solar masses a white dwarf turns into a black hole at once',
        'Heavier white dwarfs spin so fast that they fly apart',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'fuel',
          option: 0,
          say: 'A white dwarf has no fuel to run out of, at any mass. The limit comes from how electron pressure grows with density, not from burning.',
        },
        {
          id: 'black-hole',
          option: 2,
          say: 'Nothing here makes a black hole. A white dwarf pushed over the limit collapses until a different pressure (neutrons) holds it, or explodes.',
        },
      ],
      hints: [
        'Is anything burning in a white dwarf? Which of the four statements needs a fuel?',
        'Compare the exponent of pressure against density with the exponent gravity needs. Which one wins at the limit?',
      ],
      because:
        'Gravity grows as the star contracts as fast as relativistic degenerate pressure does, so a star at the limiting mass has no stable size: more mass wins. The mass where that happens is 5.8 solar masses divided by μₑ², which is 1.46 for carbon and oxygen.',
      tool: WD({ logRho: 11, muE: 2 }),
    },
    {
      sid: 'hydrogen-would-be-different',
      type: 'measure',
      title: 'If the star were hydrogen',
      body: `The limit depends on how many nucleons ride along with each electron,
             μₑ: 2 for carbon, oxygen and helium, 1 for hydrogen. Load “A
             hypothetical hydrogen star, μₑ = 1” and read the limiting mass.`,
      fields: [
        {
          id: 'limit',
          label: 'Limiting mass',
          unit: 'M☉',
          want: '5.82',
          source: { tool: 'limit' },
        },
      ],
      validate: v => {
        if (!Number.isFinite(v.limit)) return null;
        if (Math.abs(v.limit - 5.823) <= 0.03) {
          return {
            level: 'ok',
            message:
              'Four times as much: the limit goes as 1 ÷ μₑ², and halving μₑ multiplies it by 4. Real white dwarfs are made of what the star burned, carbon and oxygen or helium, with two nucleons per electron, so their limit is the 1.4 and not the 5.8.',
          };
        }
        return {
          level: 'error',
          message:
            'Use the preset “A hypothetical hydrogen star, μₑ = 1”, then read “Limiting mass for this μₑ”.',
        };
      },
      tool: WD({ logRho: 8, muE: 1 }, { start: { logRho: 8, muE: 2 } }),
    },
    {
      sid: 'an-iron-core',
      type: 'measure',
      title: 'An iron core',
      body: `The core of a very massive star ends as iron, with 56 nucleons for
             26 electrons: μₑ = 2.15. Set “Nucleons per electron” to
             <strong>2.15</strong> and read the limiting mass, which is why such
             a core collapses a little below the white-dwarf limit.`,
      fields: [
        {
          id: 'limit',
          label: 'Limiting mass',
          unit: 'M☉',
          want: '1.26',
          source: { tool: 'limit' },
        },
      ],
      validate: v => {
        if (!Number.isFinite(v.limit)) return null;
        if (Math.abs(v.limit - 1.26) <= 0.006) {
          return {
            level: 'ok',
            message:
              '1.26 solar masses for μₑ = 2.15: lower than 1.46 because there are more nucleons per electron. The real collapse mass of an iron core is higher (heat and shells matter), so this is the cold, ideal gas bound and not the mass of any actual star.',
          };
        }
        return {
          level: 'error',
          message:
            'Set “Nucleons per electron, μₑ” to 2.15 and read “Limiting mass for this μₑ”.',
        };
      },
      tool: WD({ logRho: 11, muE: 2.15 }, { start: { logRho: 11, muE: 2 } }),
    },
    {
      sid: 'what-you-worked-out',
      type: 'read',
      title: 'What you worked out',
      body: `Degenerate electrons hold a white dwarf up, and because they get
             closer together as the star gets heavier, a heavier white dwarf is
             a smaller one: 0.6 solar masses in a planet-sized ball, 1.4 in under
             3,000 kilometers. The mass does not grow without end: when
             the electrons are relativistic, their pressure stops keeping pace
             with gravity, and the mass approaches 5.8 ÷ μₑ² solar masses, 1.46
             for carbon and oxygen. Set against the round figures for Sirius B,
             a measured white dwarf, the model reproduced its radius at a mass
             within a few percent of the quoted one. The model is cold and ideal, so it leaves
             out ion interactions, composition layers, temperature and
             relativity of the star itself; a real white dwarf is a few percent
             smaller than the model, and its limit is set a little lower by
             the instabilities the model does not have.`,
      tool: WD(TYPICAL),
    },
  ],
};

export default THE_LIMIT;
