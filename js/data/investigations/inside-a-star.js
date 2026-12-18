// =============================================================================
// Inside a Star
// -----------------------------------------------------------------------------
// Content only, no imports: every step that needs a live number is handed a
// `ctx` by the engine. The card paragraph is written once in summaries.js (and
// summaries.es.js). Every step carries a `sid`, an opaque stable id that student
// progress is keyed by (js/investigations/progressSchema.js): reword a step,
// move it, translate it, never change its sid.
//
// The instrument is the interiors family's "polytrope" tool
// (js/interiorsWidgets.js over js/kernels/stellar): a star whose pressure
// follows P = K rho^(1 + 1/n), the Lane-Emden solution scaled to a mass and a
// radius. The numbers a student reads are checked against that model by
// tests/interiorsInvestigations.test.js. A polytrope is a shape, not a star:
// the lesson says what it leaves out.
// =============================================================================

// The canvas is quiet for the whole lesson: the instrument is the subject, and
// a shelf of model stars it does not drive would only look like part of it.
const PT = (values = {}, more = {}) => ({ id: 'polytrope', values, ...more });
const SUN = { n: 3, logM: 0, logR: 0 };

/**
 * The rows that give the Sun's central density away before `the-suns-center`
 * asks for it. The density ratio and the density itself, and the dimensionless
 * mass, the central pressure and the central temperature, from which the ratio
 * and the density follow by arithmetic with the mean molecular weight the
 * panel also lists.
 */
const HELD_CENTER = ['ratio', 'rhoC', 'massConst', 'pC', 'tC', 'tcMK'];

/** The four settings of the student's own test: mass, radius and the temperature read there. */
const SETTINGS = [1, 2, 3, 4].flatMap(n => [
  {
    id: `m${n}`,
    label: `Mass ${n}`,
    unit: 'M☉',
    want: ['1', '2', '2', '4'][n - 1],
  },
  {
    id: `r${n}`,
    label: `Radius ${n}`,
    unit: 'R☉',
    want: ['1', '1', '2', '2'][n - 1],
  },
  {
    id: `t${n}`,
    label: `Central temperature ${n}, millions of K`,
    unit: '',
    want: ['11.8', '23.5', '11.8', '23.5'][n - 1],
    source: { tool: 'tcMK' },
  },
]);

/** The step this lesson replaced, with its successor and what it asked, in both languages. */
const WAS = (to, en, es) => ({ to, release: '3.1', was: { en, es } });

const INSIDE_A_STAR = {
  id: 'inside-a-star',
  thumbnail: 'images/investigations/inside-a-star.webp',
  title: 'Inside a Star',
  subtitle: 'Hydrostatic equilibrium, a polytrope, and why the center is hot',
  duration: '15-25 min',
  level: 'Introductory astronomy',
  audience: 'intro',
  textbook: { chapter: 16, section: null },
  courseLevel: 'majors',
  depths: ['core', 'quantitative', 'advanced'],
  mathematics: 'algebra',
  prerequisites: ['lives-of-stars'],
  tags: ['stars', 'stellar-evolution'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  retired: {
    'twice-the-mass': WAS(
      'choose-the-settings',
      'Keep the radius at 1 solar radius, make the mass 2 solar masses and read the central density and the central temperature.',
      'Dejar el radio en 1 radio solar, poner la masa en 2 masas solares y leer la densidad central y la temperatura central.'
    ),
  },
  objectives: [
    'State what holds a star up and write the balance that fixes its structure',
    'Read the central density and temperature of a star modeled as a polytrope, and say how concentrated it is',
    'Explain why the center of a star is hot from its weight alone, and how the temperature scales with the mass and the radius',
    'Say what a polytrope leaves out and which real stars it describes',
  ],
  steps: [
    {
      sid: 'weight-and-pressure',
      canvas: 'quiet',
      type: 'read',
      title: 'Weight and pressure',
      body: `A star is a ball of gas that does not collapse and does not
             blow apart, so at every depth the pressure pushing outward must
             balance the weight of the gas above pressing inward. That
             balance is <strong>hydrostatic equilibrium</strong>:
             <strong>dP/dr = −G m ρ ÷ r²</strong>, where <em>m</em> is the mass
             inside radius <em>r</em> and ρ the density there.
             \n\nThe equation alone does not give a star: it needs a rule for
             how pressure depends on density. A <strong>polytrope</strong>
             takes <em>P = K ρ<sup>1 + 1/n</sup></em>, and the balance then has
             a single solution for each <em>n</em>, the Lane-Emden equation.
             The instrument draws it, from the center on the left to the
             surface on the right. This is a <strong>model</strong>: a shape
             with no source of energy in it.`,
      tool: PT(SUN, { withhold: HELD_CENTER }),
    },
    {
      sid: 'predict-the-center',
      type: 'predict',
      reveal: 'the-suns-center',
      title: 'How dense is the center?',
      body: `The Sun’s average density is 1.4 grams per cubic centimeter, a bit
             more than water. The instrument shows the Sun as a polytrope with
             <em>n</em> = 3, which puts more of the mass toward the center.
             Do not read the instrument yet.`,
      prompt: 'The density at the center will be&hellip;',
      options: [
        'about the same, 1.4 g/cm³',
        'about five times the average, 7 g/cm³',
        'about fifty times the average, 70 g/cm³',
        'about five thousand times the average, 7,000 g/cm³',
      ],
      answer: 2,
      hints: [
        'Water is 1 g/cm³ and lead is 11 g/cm³: a gas that is squeezed by the weight of a whole star is much denser than either.',
      ],
      because:
        'About fifty times the average. The n = 3 polytrope has a central density about fifty times the mean, several times that of lead. The next step reads it.',
      // The central density and the rows it follows from stay off the panel until `the-suns-center`.
      tool: PT(SUN, { withhold: HELD_CENTER }),
    },
    {
      sid: 'the-suns-center',
      type: 'measure',
      title: 'The center of the Sun, as a polytrope',
      body: `With <em>n</em> = 3, one solar mass and one solar radius, read the
             <strong>central density</strong> and the <strong>central
             temperature</strong>. The instrument lists the temperature in
             kelvin and again in millions of kelvin, the unit asked for here.
             \n\nPress <strong>Take reading</strong> beside a field to copy the
             row into it, or type the number yourself.`,
      fields: [
        {
          id: 'rho',
          label: 'Central density',
          unit: 'g/cm³',
          want: '76.4',
          source: { tool: 'rhoC' },
        },
        {
          id: 'tc',
          label: 'Central temperature, millions of K',
          unit: '',
          want: '11.8',
          source: { tool: 'tcMK' },
        },
      ],
      validate: v => {
        if (![v.rho, v.tc].every(Number.isFinite)) return null;
        if (Math.abs(v.rho - 76.4) <= 0.8 && Math.abs(v.tc - 11.76) <= 0.3) {
          return {
            level: 'ok',
            message:
              '76 g/cm³ and 11.8 million kelvin. The real center is denser and hotter, about 150 g/cm³ and 15.7 million kelvin, because the real Sun is more concentrated than n = 3. The model gets the order of magnitude, from the weight alone.',
          };
        }
        return {
          level: 'error',
          message:
            'Set “Polytropic index n” to 3, the mass to 1 and the radius to 1, then read “Central density” and “Central temperature, in millions of kelvin”.',
        };
      },
      tool: PT(SUN, { start: { n: 2, logM: 0.3, logR: 0.2 } }),
    },
    {
      sid: 'half-the-mass',
      type: 'measure',
      title: 'Where the mass is',
      body: `With <em>n</em> = 3, one solar mass and one solar radius, the dot on the
             gray curve marks the radius that holds half of the star’s mass. Read
             it, as a fraction of the star’s radius, and read how many times denser
             the center is than the average.`,
      fields: [
        {
          id: 'half',
          label: 'Radius holding half the mass',
          unit: '',
          want: '0.28',
          source: { tool: 'half' },
        },
        {
          id: 'ratio',
          label: 'Central density ÷ mean density',
          unit: '',
          want: '54.2',
          source: { tool: 'ratio' },
        },
      ],
      validate: v => {
        if (![v.half, v.ratio].every(Number.isFinite)) return null;
        if (
          Math.abs(v.half - 0.283) <= 0.012 &&
          Math.abs(v.ratio - 54.18) <= 0.4
        ) {
          return {
            level: 'ok',
            message:
              'Half the mass lies inside 28 percent of the radius, which is only 2 percent of the volume. A star like this is mostly a dense center with a long, thin outside.',
          };
        }
        return {
          level: 'error',
          message:
            'Set n = 3, mass 1 and radius 1, and read “Radius holding half the mass” and “Central density divided by the mean density”.',
        };
      },
      tool: PT(SUN, { start: { n: 1.5, logM: 0, logR: 0 } }),
    },
    {
      sid: 'predict-the-center-temperature',
      type: 'predict',
      reveal: 'what-you-predicted-and-found',
      title: 'Which center is hotter?',
      body: `You have read the Sun’s center. Two other stars are modeled the
             same way (<em>n</em> = 3), and each differs from the Sun in one
             thing: one has <strong>twice the mass in the same radius</strong>,
             the other has <strong>the same mass squeezed to half the
             radius</strong>. Do not move the instrument yet.`,
      prompt: 'Compared with the Sun’s center, the two centers will be&hellip;',
      options: [
        'the star with twice the mass is the hotter, and halving the radius changes the temperature far less',
        'the star squeezed to half the radius is the hotter, and doubling the mass changes the temperature far less',
        'equally hot, both about twice the Sun’s',
        'equally hot, both about four times the Sun’s',
      ],
      answer: 2,
      hints: [
        'Ask what each change does to the weight pressing on the center, and what it does to how far that weight is from it.',
      ],
      because:
        'Equally hot, about twice the Sun’s: both centers read the same. More mass means more weight to hold up, and a smaller radius puts that weight closer in, and the temperature responds to the two in the same proportion. The next step lets you move one at a time and see it for yourself.',
      tool: PT(SUN),
    },
    {
      sid: 'choose-the-settings',
      type: 'measure',
      title: 'Four settings of your own',
      body: `Keep <em>n</em> = 3 and choose <strong>four settings</strong> of
             the mass and the radius. Each setting must differ from the one
             before it in <strong>only one</strong> of the two: move the mass
             and leave the radius, or move the radius and leave the mass. Move
             both somewhere among your four, and spread each one over a factor
             of two or more.
             \n\nFor each setting, enter the mass and the radius you set, and
             press <strong>Take reading</strong> beside the temperature to copy
             the row <em>Central temperature, in millions of kelvin</em>.`,
      fields: SETTINGS,
      validate: (v, _ctx, got = {}) => {
        const rows = [1, 2, 3, 4]
          .map(i => ({ i, m: v[`m${i}`], r: v[`r${i}`], t: v[`t${i}`] }))
          .filter(x => [x.m, x.r, x.t].every(Number.isFinite));
        if (rows.length < 2) return null;
        if (rows.some(x => x.m <= 0 || x.r <= 0 || x.t <= 0)) {
          return {
            level: 'error',
            message: 'Masses, radii and temperatures are positive numbers.',
          };
        }
        const off = rows.find(x => {
          const at = got[`t${x.i}`]?.s;
          return (
            at &&
            (Math.abs(at.logM - Math.log10(x.m)) > 0.02 ||
              Math.abs(at.logR - Math.log10(x.r)) > 0.02)
          );
        });
        if (off) {
          return {
            level: 'warn',
            message: `Row ${off.i} has a mass or a radius that is not where the sliders were when you took its temperature. Type the settings you used, or take the reading again.`,
          };
        }
        if (
          rows.some(
            x => got[`t${x.i}`]?.s?.n !== undefined && got[`t${x.i}`].s.n !== 3
          )
        ) {
          return {
            level: 'warn',
            message:
              'Keep the polytropic index at 3 for all four settings, so that only the mass and the radius change.',
          };
        }
        const bad = rows.find(
          x => Math.abs(x.t / ((11.764 * x.m) / x.r) - 1) > 0.04
        );
        if (bad) {
          return {
            level: 'warn',
            message: `The temperature in row ${bad.i} does not belong to the mass and radius beside it. Set the sliders to that mass and radius, read “Central temperature, in millions of kelvin”, and enter it again.`,
          };
        }
        const moved = (a, b) => Math.abs(Math.log10(a / b)) > 0.005;
        let massOnly = 0;
        let radiusOnly = 0;
        for (let k = 1; k < rows.length; k++) {
          const a = rows[k - 1];
          const b = rows[k];
          if (b.i !== a.i + 1) continue;
          const dm = moved(a.m, b.m);
          const dr = moved(a.r, b.r);
          if (dm && dr) {
            return {
              level: 'error',
              message: `Between rows ${a.i} and ${b.i} you changed both the mass and the radius, so nothing says which of them moved the temperature. Change one slider at a time.`,
            };
          }
          if (!dm && !dr) {
            return {
              level: 'warn',
              message: `Rows ${a.i} and ${b.i} are the same setting. Move the mass or the radius between them.`,
            };
          }
          if (dm) massOnly += 1;
          else radiusOnly += 1;
        }
        if (rows.length < 4) return null;
        if (!massOnly || !radiusOnly) {
          return {
            level: 'warn',
            message:
              'All your changes moved the same slider. Move the other one too, so that your readings can say how the temperature follows each.',
          };
        }
        const span = k => {
          const q = rows.map(x => x[k]);
          return Math.max(...q) / Math.min(...q);
        };
        if (span('m') < 2 || span('r') < 2) {
          return {
            level: 'warn',
            message:
              'Spread the masses over a factor of two or more, and the radii as well: a narrower range hides the law inside the rounding.',
          };
        }
        return {
          level: 'ok',
          message:
            'Four settings, one slider moved at a time, each temperature read where you said. The next step asks what law they follow.',
        };
      },
      tool: PT(SUN),
    },
    {
      sid: 'state-the-law',
      type: 'measure',
      title: 'How the center’s temperature follows the mass and the radius',
      body: `Look at the rows where only the mass moved, then at the rows where
             only the radius moved. If the central temperature follows
             <em>T</em> ∝ <em>M</em><sup><em>a</em></sup><em>R</em><sup><em>b</em></sup>,
             what are the two exponents <em>a</em> and <em>b</em>? Take each
             from your own pairs of readings: the exponent is the log of the
             ratio of the temperatures divided by the log of the ratio of the
             masses (or of the radii).`,
      fields: [
        { id: 'a', label: 'Exponent of the mass, a', unit: '', want: '1' },
        { id: 'b', label: 'Exponent of the radius, b', unit: '', want: '-1' },
      ],
      validate: v => {
        if (![v.a, v.b].every(Number.isFinite)) return null;
        if (Math.abs(v.a - 1) <= 0.12 && Math.abs(v.b + 1) <= 0.12) {
          return {
            level: 'ok',
            message:
              'The temperature goes as M ÷ R: more weight raises it, and a smaller star, with the same weight closer in, raises it by the same factor. It is the law the model satisfies, not one you were told.',
          };
        }
        if (Math.abs(v.a - 1) <= 0.12 && Math.abs(v.b - 1) <= 0.12) {
          return {
            level: 'warn',
            message:
              'The mass exponent fits, but the radius exponent has the wrong sign: in your rows, a smaller radius gave a hotter center. Divide the temperatures the other way round.',
          };
        }
        return {
          level: 'error',
          message:
            'Pick two of your rows where only the mass moved and take log(T₂ ÷ T₁) ÷ log(M₂ ÷ M₁); then two where only the radius moved and take log(T₂ ÷ T₁) ÷ log(R₂ ÷ R₁).',
        };
      },
      tool: PT(SUN),
    },
    {
      sid: 'what-you-predicted-and-found',
      type: 'read',
      title: 'Your prediction and your four readings',
      body: `Your prediction, and the four temperatures you read, are below.`,
      evidence: [
        { step: 'choose-the-settings', field: 't1' },
        { step: 'choose-the-settings', field: 't2' },
        { step: 'choose-the-settings', field: 't3' },
        { step: 'choose-the-settings', field: 't4' },
      ],
      compare:
        'Set your prediction beside the readings: the star with twice the mass and the star with half the radius sit on the same law, T ∝ M ÷ R, so each doubles the temperature.',
      tool: PT(SUN),
    },
    {
      sid: 'why-the-center-is-hot',
      type: 'question',
      kind: 'choice',
      title: 'Why the center is hot',
      body: `Nothing in the model makes energy, and yet your four readings
             follow a law of the mass and the radius. The temperature comes
             out of the balance between weight and pressure, for a gas of ions
             and electrons whose pressure is ρkT ÷ (μm). Say what that law
             tells you about where the heat of the center comes from.`,
      prompt: 'Which statement explains the hot center?',
      options: [
        'The center is hot because nuclear fusion heats it',
        'The weight of the layers above has to be held up, so the pressure there is enormous, and for a dense gas that much pressure means a very high temperature',
        'Heat flows inward from the cooler surface and piles up',
        'The center is hot because it is far from the cold of space',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'fusion-first',
          option: 0,
          say: 'Fusion needs the heat, not the other way round: it begins only because the center is already this hot. Here there is no fusion in the model and the temperature is the same.',
        },
      ],
      hints: [
        'What did you change in each of your four settings, and did you ever change anything that makes energy?',
        'The model has no energy source. What is left that can fix the temperature?',
      ],
      because:
        'The weight sets the pressure (millions of times atmospheric at the Sun’s center), and the gas law sets what temperature a gas of that density needs to supply it. Fusion is then possible because the center is hot, and it replaces the energy the star radiates, but it does not set the structure.',
      tool: PT(SUN),
    },
    {
      sid: 'a-red-dwarf',
      type: 'measure',
      prepared: true,
      title: 'A red dwarf is a different shape',
      body: `The instrument has been set for you to a red dwarf as
             <em>n</em> = 3/2: 0.2 solar masses in 0.22 solar radii. A star that
             is convective all the way through is less centrally condensed.
             Read the central temperature (in millions of kelvin) and how many
             times denser the center is than the average.`,
      fields: [
        {
          id: 'tc',
          label: 'Central temperature, millions of K',
          unit: '',
          want: '6.74',
          source: { tool: 'tcMK' },
        },
        {
          id: 'ratio',
          label: 'Central density ÷ mean density',
          unit: '',
          want: '5.99',
          source: { tool: 'ratio' },
        },
      ],
      validate: v => {
        if (![v.tc, v.ratio].every(Number.isFinite)) return null;
        if (Math.abs(v.tc - 6.74) <= 0.15 && Math.abs(v.ratio - 5.99) <= 0.06) {
          return {
            level: 'ok',
            message:
              'The center is only 6 times denser than the average, against 54 for the Sun model, and 6.7 million kelvin, cooler than the Sun’s because the star is lighter for its size. A red dwarf’s fusion is slow, and the star is almost uniformly mixed.',
          };
        }
        return {
          level: 'error',
          message:
            'The instrument opens on the red dwarf, n = 3/2, mass 0.2 and radius 0.22 (the preset “A red dwarf as n = 3/2” sets it again). Read “Central temperature, in millions of kelvin” and “Central density divided by the mean density”.',
        };
      },
      tool: PT({ n: 1.5, logM: -0.7, logR: -0.66 }),
    },
    {
      sid: 'no-concentration',
      type: 'measure',
      prepared: true,
      title: 'The limit of no concentration',
      body: `The instrument has been set for you to a uniform ball,
             <em>n</em> = 0: the same density throughout. Read the central density divided by the mean density,
             and the radius that holds half the mass. A uniform ball has half
             its mass inside the radius whose volume is half the star’s.`,
      fields: [
        {
          id: 'ratio',
          label: 'Central density ÷ mean density',
          unit: '',
          want: '1',
        },
        {
          id: 'half',
          label: 'Radius holding half the mass',
          unit: '',
          want: '0.79',
        },
      ],
      validate: v => {
        if (![v.ratio, v.half].every(Number.isFinite)) return null;
        if (
          Math.abs(v.ratio - 1) <= 0.01 &&
          Math.abs(v.half - 0.794) <= 0.012
        ) {
          return {
            level: 'ok',
            message:
              '1.00 and 0.79, the cube root of one half. A real star lies between this and the most concentrated models, and the index n says where: a higher n holds more of the mass near the center.',
          };
        }
        return {
          level: 'error',
          message:
            'The instrument opens on n = 0, mass 1 and radius 1 (the preset “Uniform density, n = 0” sets it again). Read “Central density divided by the mean density” and “Radius holding half the mass”.',
        };
      },
      tool: PT({ n: 0, logM: 0, logR: 0 }),
    },
    {
      sid: 'what-you-worked-out',
      type: 'read',
      title: 'What you worked out',
      body: `A star is held up by pressure against its own weight, and a
             polytrope is the shape that balance takes when pressure follows
             density as a power. For the Sun that shape has a center some fifty
             times denser than the average and about twelve million kelvin,
             which comes from the weight alone and, in the readings you took,
             grows as the mass over the radius. The model leaves out where the energy comes from, how it
             gets out (opacity and convection) and the radiation pressure that
             matters above about ten solar masses, so it describes shapes, not
             stars. The next investigation asks how far a simple scaling of
             those ideas gets across the whole main sequence.`,
      tool: PT(SUN),
    },
  ],
};

export default INSIDE_A_STAR;
