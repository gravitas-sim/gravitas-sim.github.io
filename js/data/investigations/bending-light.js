// =============================================================================
// Bending Light
// -----------------------------------------------------------------------------
// Content only, no imports: every step that needs a live number is handed a
// `ctx` by the engine. The card paragraph is written once in summaries.js (and
// summaries.es.js). Every step carries a `sid`, an opaque stable id that student
// progress is keyed by (js/investigations/progressSchema.js): reword a step,
// move it, translate it, never change its sid.
//
// The instrument is the lensing family's "light-bending" tool
// (js/lensingWidgets.js over js/kernels/lensing): a ray passing a point mass,
// the bending 4GM/(c^2 b) in the weak field. The numbers a student reads are
// checked against that model by tests/lensingInvestigations.test.js. The model
// is a model, and the lesson says where it stops being true: the instrument
// itself marks the weak field as a closest approach of ten Schwarzschild radii
// or more, and this lesson uses that limit and no other.
//
// The panel is the subject, so the canvas is quiet. The instrument opens each
// step away from the state the step asks for (the controls' opening values
// below), the presets that would set that state are folded away on the steps
// that ask for it, and a prediction step hides the curve that would answer it.
// =============================================================================

const LB = (values = {}, more = {}) => ({
  id: 'light-bending',
  values,
  ...more,
});
/** Where the instrument opens when a step asks for a different state: a heavy star, a ray far out. */
const AWAY = { logM: 1.5, logB: 3 };
/** A step that names the setting it wants keeps the presets that would set it out of the way. */
const OWN = { presets: false };

const WAS = (to, en, es) => ({ to, release: '3.1', was: { en, es } });

const BENDING_LIGHT = {
  id: 'bending-light',
  thumbnail: 'images/investigations/bending-light.webp',
  title: 'Bending Light',
  subtitle:
    'How far a mass turns a ray of light, and the Sun’s 1.75 arcseconds',
  duration: '20-30 min',
  level: 'Introductory astronomy',
  audience: 'intro',
  textbook: { chapter: 24, section: null },
  courseLevel: 'majors',
  depths: ['core', 'quantitative', 'advanced'],
  mathematics: 'algebra',
  prerequisites: ['what-is-a-gravitational-wave'],
  tags: ['gravity', 'observing'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  retired: {
    'the-bending-by-hand': WAS(
      'read-the-slope',
      'Work out the bending of a ray at the Sun’s limb from GM ÷ c² and the Sun’s radius, and enter it in arcseconds.',
      'Calcular la desviación de un rayo en el limbo del Sol a partir de GM ÷ c² y el radio del Sol, y escribirla en segundos de arco.'
    ),
  },
  objectives: [
    'State what the bending of a ray of light depends on: the mass of the lens and how close the ray passes',
    'Measure the bending at the Sun’s limb, about 1.75 arcseconds, and say what it was compared with in 1919',
    'Scale the bending with the mass and the closest approach, and say which way each goes',
    'Say what the weak-field formula assumes and find a case where it cannot be trusted',
  ],
  steps: [
    {
      sid: 'a-mass-turns-light',
      type: 'read',
      title: 'A mass turns a ray of light',
      body: `General relativity says that mass curves space, and a ray of light
             follows the curve: passing a mass, it is turned toward it. The
             question for this investigation is how far, and what the answer
             depends on.
             \n\nThe instrument models one ray of light passing one point mass.
             It plots the bending against the closest approach on logarithmic
             axes: the gray line is the Sun, the colored line is the mass you
             choose, and the dot is the ray. You will predict how the bending
             changes when you move the ray or change the mass, then measure it,
             and finish by finding where the model stops being true.`,
      tool: LB(AWAY),
    },
    {
      sid: 'the-suns-limb',
      type: 'measure',
      title: 'Light grazing the Sun',
      body: `A ray that just grazes the Sun passes at one solar radius from
             its center. Set the mass of the lens to <strong>1</strong> solar mass and the closest
             approach to <strong>1</strong> solar radius, then take the bending
             the instrument gives, in arcseconds. This is the case the other
             steps compare against.`,
      fields: [
        {
          id: 'alpha',
          label: 'Bending',
          unit: 'arcsec',
          want: '1.75',
          source: { tool: 'alpha' },
          misconceptions: [
            {
              id: 'newtonRow',
              factor: 0.5,
              say: 'That is the row below it, the half the instrument lists for a Newtonian particle. Take the row for the bending of the ray itself.',
            },
          ],
        },
      ],
      tool: LB(AWAY, { ...OWN, rows: ['mass', 'impact', 'alpha', 'newton'] }),
      validate: (v, _ctx, how) => {
        if (!Number.isFinite(v.alpha)) return null;
        if (Math.abs(v.alpha - 1.75) <= 0.02) {
          return {
            level: 'ok',
            message:
              'That is the value you will use as the Sun’s own: the bending of a ray that grazes it, which this model gives and which Einstein calculated in 1915.',
          };
        }
        const s = how?.alpha?.s;
        if (s && (s.logM !== 0 || s.logB !== 0)) {
          return {
            level: 'error',
            message:
              'This reading was taken at a different mass or closest approach from the Sun’s limb. The Sun is 1 solar mass and a grazing ray passes at 1 solar radius.',
          };
        }
        return {
          level: 'error',
          message:
            'Set “Mass of the lens” to 1 and “Closest approach of the ray” to 1, then take “Bending of the ray”.',
        };
      },
    },
    {
      sid: 'predict-the-far-ray',
      type: 'predict',
      reveal: 'the-far-ray',
      title: 'A ray a hundred times farther out',
      body: `The dot shows the ray that grazes the Sun. Imagine instead a ray
             that passes the Sun at 100 solar radii. The lines are hidden here
             so that you commit before you see them. Do not change the
             instrument yet.`,
      prompt: 'The bending of the farther ray will be&hellip;',
      options: [
        'a hundred times smaller',
        'ten times smaller',
        'the same, since it is the same Sun',
        'a hundred times larger',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'same',
          option: 2,
          say: 'The same Sun, but a different ray: the instrument draws the bending against the closest approach, so the distance matters. Think about which way the pull changes as you move away from a mass.',
        },
      ],
      hints: [
        'Think about the pull of a mass on a passing ray: stronger or weaker when the ray is farther from it?',
      ],
      because:
        'A hundred times smaller. The bending is inversely proportional to the closest approach, so 100 times the distance gives 1/100 of the angle. The next step measures it.',
      tool: LB(
        { logM: 0, logB: 0 },
        { withhold: ['curve', 'newton', 'valid'] }
      ),
    },
    {
      sid: 'the-far-ray',
      type: 'measure',
      title: 'Measure the far ray',
      body: `Keep the mass at 1 solar mass and move the ray out to <strong>100</strong>
             solar radii. Take the bending. The lines are back, so you can see
             where the dot sits on the Sun’s line.`,
      fields: [
        {
          id: 'alpha',
          label: 'Bending',
          unit: 'arcsec',
          want: '0.0175',
          source: { tool: 'alpha' },
          misconceptions: [
            {
              id: 'tenth',
              factor: 0.1,
              say: 'That is ten times too small for a ray at 100 solar radii. Check the closest approach you set: each step of 0.5 on the slider is a factor of about three.',
            },
            {
              id: 'limb',
              factor: 100,
              say: 'That is the value at the limb. Move the closest approach out to 100 solar radii first, then take the reading.',
            },
          ],
        },
      ],
      tool: LB(
        { logM: 0, logB: 0 },
        { ...OWN, rows: ['mass', 'impact', 'alpha'] }
      ),
      validate: v => {
        if (!Number.isFinite(v.alpha)) return null;
        if (Math.abs(v.alpha - 0.0175) <= 0.0008) {
          return {
            level: 'ok',
            message:
              'Seventeen thousandths of an arcsecond, a hundredth of the value at the limb. The bending falls off with distance, but slowly.',
          };
        }
        return {
          level: 'error',
          message:
            'Keep “Mass of the lens” at 1 and set “Closest approach of the ray” to 100, then take “Bending of the ray”.',
        };
      },
    },
    {
      sid: 'predict-ten-times-the-mass',
      type: 'predict',
      reveal: 'what-the-bending-depends-on',
      title: 'A star ten times as massive',
      body: `Now keep the ray at the Sun’s limb, one solar radius out, and
             swap the Sun for a star of <strong>ten</strong> solar masses. Do
             not change the instrument yet.`,
      prompt: 'The bending of the ray will be&hellip;',
      options: [
        'ten times larger',
        'about three times larger',
        'the same, since the ray passes at the same distance',
        'ten times smaller',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'distance-only',
          option: 2,
          say: 'The last two steps changed the distance. This one changes the lens: a heavier star pulls the ray harder at the same distance, so ask by how much.',
        },
        {
          id: 'square-root',
          option: 1,
          say: 'A square root appears in some lensing results (the Einstein radius), but this model bends the ray by an amount that is a straight multiple of the mass. Measure it to see which.',
        },
      ],
      hints: [
        'Compare the heavier star with the Sun: how many Suns’ worth of mass is pulling on the ray?',
      ],
      because:
        'Ten times larger: the bending is proportional to the mass. The next steps measure it and then put it beside what you found for the distance.',
      tool: LB({ logM: 0, logB: 0 }, { withhold: ['newton', 'valid'] }),
    },
    {
      sid: 'ten-times-the-mass',
      type: 'measure',
      title: 'Ten times the mass',
      body: `Go to a star of <strong>10</strong> solar masses with the ray at the
             limb, <strong>1</strong> solar radius. Take the bending and the
             Schwarzschild radius, 2GM/c², the size a mass of this much would
             have as a black hole.`,
      fields: [
        {
          id: 'alpha',
          label: 'Bending',
          unit: 'arcsec',
          want: '17.5',
          source: { tool: 'alpha' },
        },
        {
          id: 'rs',
          label: 'Schwarzschild radius',
          unit: 'km',
          want: '29.5',
          source: { tool: 'rs' },
        },
      ],
      tool: LB(
        { logM: 0, logB: 0 },
        { ...OWN, rows: ['mass', 'impact', 'alpha', 'rs'] }
      ),
      validate: v => {
        if (![v.alpha, v.rs].every(Number.isFinite)) return null;
        if (Math.abs(v.alpha - 17.52) <= 0.2 && Math.abs(v.rs - 29.5) <= 0.5) {
          return {
            level: 'ok',
            message:
              'Recorded. Both numbers came from the same setting: a mass of 10 and a closest approach of 1.',
          };
        }
        return {
          level: 'error',
          message:
            'Set “Mass of the lens” to 10 and “Closest approach of the ray” to 1, then take the two rows.',
        };
      },
    },
    {
      sid: 'what-the-bending-depends-on',
      type: 'read',
      evidence: [{ step: 'ten-times-the-mass', field: 'alpha' }],
      compare:
        'Ten times the mass at the same distance bent the ray ten times as far, and a hundred times the distance at the same mass bent it a hundred times less. Together that is the model’s rule, 4GM ÷ (c²b).',
      title: 'What the bending depends on',
      body: `Your two comparisons fit one rule. For a ray that passes a point
             mass <em>M</em> at a closest approach <em>b</em>, far outside the
             mass’s own Schwarzschild radius, the angle is
             <strong>4GM ÷ (c²b)</strong>: in proportion to the mass and
             inversely with the closest approach. A particle of matter moving at
             the speed of light, in Newton’s gravity, would be turned by half as
             much. The instrument lists that as its Newtonian row.
             \n\nWhat you set was the mass and the closest approach. What you
             observed and took was the bending. What the rule adds is an
             inference: it holds at the settings you did not try.`,
      tool: LB({ logM: 1, logB: 0 }),
    },
    {
      sid: 'what-1919-showed',
      type: 'question',
      kind: 'choice',
      title: 'What the 1919 eclipse decided',
      body: `For a ray that grazes the Sun, the instrument gives the bending you
             took at the start and, below it, the Newtonian half of that.
             Eddington’s expeditions photographed stars near the Sun during the
             eclipse of 29 May 1919 and measured 1.98 ± 0.12 and 1.61 ± 0.30
             arcseconds at their two sites. Put those beside your own reading
             and its Newtonian half.`,
      prompt: 'Which statement do the measurements support?',
      options: [
        'The bending is near the value you took, and the Newtonian half is ruled out',
        'The bending is near the Newtonian half, as Newton said',
        'There is no bending: the stars did not move',
        'The two sites disagree so much that nothing can be said',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'newton',
          option: 1,
          say: 'Both measurements are far from the Newtonian half: one is more than eight error bars above it and the other more than two. They sit around the value you took.',
        },
        {
          id: 'nothing',
          option: 2,
          say: 'Newton’s gravity also bends light, by half as much, so “no bending” was not what either theory said. Newton’s value is not zero, and neither measurement is near zero.',
        },
      ],
      hints: [
        'Compare each measurement with your reading and with its Newtonian half, in units of the measurement’s own error bar.',
      ],
      because:
        'The measurements agree with general relativity, the full value, and exclude the Newtonian half (the 1.98 value by about nine error bars, the 1.61 value by about two and a half). The result made the news because it could have gone the other way.',
      tool: LB(
        { logM: 0, logB: 0 },
        { rows: ['mass', 'impact', 'alpha', 'newton'] }
      ),
    },
    {
      sid: 'where-the-formula-fails',
      type: 'measure',
      title: 'How far out is the ray?',
      body: `Load “A black hole of 100 million Suns”. Take how many
             Schwarzschild radii from the center the ray passes. The formula
             assumes the ray passes far outside the Schwarzschild radius, and
             the instrument says on its plot and in its note where that stops
             being so.`,
      fields: [
        {
          id: 'ratio',
          label: 'Closest approach in Schwarzschild radii',
          unit: '',
          want: '2.4',
          source: { tool: 'ratio' },
        },
      ],
      tool: LB(
        { logM: 3, logB: 1.5 },
        { withhold: ['alpha', 'newton', 'valid'] }
      ),
      validate: v => {
        if (!Number.isFinite(v.ratio)) return null;
        if (Math.abs(v.ratio - 2.36) <= 0.15) {
          return {
            level: 'ok',
            message:
              'Recorded: the ray passes at 2.4 Schwarzschild radii. The next step asks what that means for the formula’s answer.',
          };
        }
        return {
          level: 'error',
          message:
            'Use the black hole of 100 million Suns (set the mass to 10^8 and the closest approach to about 1,000 solar radii), then take “Closest approach divided by the Schwarzschild radius”.',
        };
      },
    },
    {
      sid: 'trust-the-formula',
      type: 'question',
      kind: 'choice',
      title: 'Do you trust the formula here?',
      body: `The instrument’s formula, 4GM ÷ (c²b), gives a large angle for this
             ray: with the weak-field limit hidden, read the bending row. Decide
             what to make of it.`,
      prompt: 'What can you say about the bending the formula gives here?',
      options: [
        'Not to trust it: the ray passes within ten Schwarzschild radii, where the formula’s assumption fails and general relativity gives a different answer',
        'To trust it: it is the same formula that matched the 1919 eclipse',
        'To trust it, but only to within a factor of two',
        'That it is exactly right, because a black hole is a point mass',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'same-formula',
          option: 1,
          say: 'The formula matched 1919 because the Sun’s limb is hundreds of thousands of Schwarzschild radii out. A formula can be right in one regime and wrong in another: look at your recorded ratio.',
        },
        {
          id: 'point-mass',
          option: 3,
          say: 'The formula assumes a weak field as well as a point mass. A black hole is a point mass, but the ray here passes close to it, where the field is strong.',
        },
      ],
      hints: [
        'Compare the ratio you recorded with the limit the instrument marks on its plot.',
      ],
      because:
        'The ray passes at about 2.4 Schwarzschild radii, inside the ten that the instrument marks as the weak-field limit. The formula still prints a number, but it is outside the range the formula is derived for, so the number is not the bending: a real ray this close is turned by a different, larger amount, or captured. The model says so in its last row.',
      tool: LB(
        { logM: 8, logB: 3 },
        { rows: ['mass', 'impact', 'ratio', 'alpha'] }
      ),
    },
    {
      sid: 'what-you-worked-out',
      type: 'read',
      title: 'What you worked out',
      body: `You asked what a ray’s bending depends on. You predicted and then
             measured two dependences: a ray a hundred times farther out is bent
             a hundred times less, and a lens ten times as massive bends it ten
             times more. Together that is the model’s rule, 4GM ÷ (c²b), which
             gives 1.75 arcseconds for the Sun’s limb, twice the Newtonian
             value, and the 1919 eclipse measurements favored it.
             \n\nThe rule is a weak-field one, valid when the ray passes at many
             Schwarzschild radii, and the instrument marks ten as its limit. For
             a ray that passes a black hole’s edge, you found it cannot be
             trusted. When the lens, the source and the observer line up, a
             bending of this kind makes rings, and the next investigation makes
             them.`,
      tool: LB({ logM: 1, logB: 0 }),
    },
  ],
};

export default BENDING_LIGHT;
