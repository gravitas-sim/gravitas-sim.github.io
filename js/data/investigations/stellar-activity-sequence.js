// =============================================================================
// How Fast Does the Star Spin? and Flares (Prompt 220)
// -----------------------------------------------------------------------------
// Two investigations, each at three depths, in one module: the lessons' core steps and
// their deeper steps. Their Spanish is beside each lesson (es/ and depth/es/), their
// instructor content in stellar-activity-guides.js, and the per-lesson path every loader
// builds from an id is a one-line re-export of a named export here. No imports: every
// number a step states is recomputed in tests/stellarActivityLessons.test.js from the
// instruments (js/activityWidgets.js over js/activityField.js and the kernel
// js/kernels/activity/). Every step carries a `sid`, an opaque stable id that student
// progress is keyed by.
//
// The data are the synthetic spotted star (truth in the panel) and two TESS light curves
// (AU Microscopii, EK Draconis). No age and no flare energy appears: Part B of the prompt was
// gated and its verdict is C (ACTIVITY_AGES_GATE.md), so one reading step says why.
//
// Both lessons keep the canvas quiet: the instrument is the subject and a staged red dwarf
// it does not drive would only look like part of it.
// =============================================================================

const near = (x, target, tolerance) =>
  Number.isFinite(x) && Math.abs(x - target) <= tolerance;

/** The spot panel: the synthetic star, one spot, the light curve. */
const SPOTS = (values = {}, more = {}) => ({
  id: 'activity-spots',
  values: {
    lat: 30,
    size: 15,
    contrast: 0.65,
    inc: 70,
    second: 0,
    shear: 0,
    view: 0,
    ...values,
  },
  ...more,
});
/** The real-star panel: star 0 AU Microscopii, 1 EK Draconis; view 0 light, 1 periodogram, 2 and 3 folded. */
const PERIOD = (values = {}) => ({
  id: 'activity-period',
  values: { star: 0, view: 0, ...values },
});
/** The flare panel: view 0 a day, 1 one flare, largest first. */
const FLARE = (values = {}) => ({
  id: 'activity-flares',
  values: { view: 0, day: 9, flare: 1, ...values },
});
/** The frequency panel: source 0 AU Microscopii, 1 the synthetic star; floor 0 completeness, 1 scan, 2 all. */
const FFD = (values = {}, more = {}) => ({
  id: 'activity-ffd',
  values: { source: 0, floor: 0, ...values },
  ...more,
});

/** The step this lesson replaced, with its successor and what it asked, in both languages. */
const WAS = (to, en, es) => ({ to, release: '3.1', was: { en, es } });

/** The opening state of the tilt-and-latitude step: the spot at 30 degrees, the axis tilted 70, differential rotation 0.20. */
const OPEN = {
  lat: 30,
  size: 15,
  contrast: 0.65,
  inc: 70,
  second: 0,
  shear: 0.2,
};
const SAME = ['lat', 'size', 'contrast', 'second', 'shear', 'inc'];
/** The controls a reading's panel state moved away from the opening state, other than `only`. */
const moved = (s, only) =>
  s
    ? SAME.filter(
        k => k !== only && Math.abs((s[k] ?? OPEN[k]) - OPEN[k]) > 1e-9
      )
    : [];

export const HOW_FAST_DOES_THE_STAR_SPIN = {
  id: 'how-fast-does-the-star-spin',
  thumbnail: 'images/investigations/how-fast-does-the-star-spin.webp',
  title: 'How Fast Does the Star Spin?',
  subtitle:
    'Read a star’s rotation period from the dimming of its starspots, change one setting of the model at a time to see what the light can and cannot tell, and measure two real stars',
  duration: '14-28 min',
  level: 'Introductory astronomy',
  audience: 'intro',
  textbook: { chapter: 16, section: null },
  courseLevel: 'survey',
  mathematics: 'algebra',
  prerequisites: [],
  tags: ['observing', 'stars'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  depths: ['core', 'quantitative', 'advanced'],
  retired: {
    'the-sun-turns-unevenly': WAS(
      'choose-the-latitude-and-shear',
      'Set the spot’s latitude to 60 degrees and the differential rotation to 0.20, then read the period at the equator and the period of the spot’s latitude.',
      'Poner la latitud de la mancha en 60 grados y la rotación diferencial en 0,20, y leer el periodo en el ecuador y el periodo de la latitud de la mancha.'
    ),
  },
  objectives: [
    'Read the period of a spotted star’s dimming from a periodogram, and say how many dips it makes in a stretch of days',
    'Say why the light alone can leave a second period open, and which one a pair of opposite spots makes',
    'Change one setting of the model at a time, and say which of its readings a light curve recovers and which it cannot',
    'Read the rotation period of a real star from a periodogram with its interval',
    'Say that the Sun and other stars turn faster at the equator than near the poles, and what that does to a period read from spots',
  ],
  steps: [
    {
      sid: 'a-spot-turns-with-the-star',
      canvas: 'quiet',
      type: 'read',
      title: 'A spot turns with the star',
      body: `A star is not a uniform disc. <strong>Starspots</strong> are cooler, darker patches, like the Sun&rsquo;s
             sunspots, and they ride on the surface as the star turns. When a spot faces us the star is a little
             fainter; as it turns over the limb the star brightens again.
             \n\nThe panel turns a model star with one dark spot and records its light for a stretch of days, with a
             little noise. It opens on a <strong>periodogram</strong>: a plot of how well each trial period repeats
             the star&rsquo;s light, whose tallest peak is the period the light repeats at. The data are synthetic and
             the panel says so.`,
      tool: SPOTS({ view: 1 }),
    },
    {
      sid: 'read-the-period',
      type: 'measure',
      prepared: true,
      title: 'Read the period',
      body: `Read the <strong>period found</strong> and the <strong>dimming from the spots</strong>, from peak to
             trough, in the panel&rsquo;s readout. Each has a button that takes the reading as it stands.`,
      fields: [
        {
          id: 'a',
          label: 'Period found',
          unit: 'days',
          want: '4.00',
          source: { tool: 'period' },
        },
        {
          id: 'b',
          label: 'Dimming from the spots',
          unit: 'percent',
          want: '2.7',
          source: { tool: 'amp' },
        },
      ],
      validate: v => {
        if (![v.a, v.b].every(Number.isFinite)) return null;
        if (near(v.a, 4.0, 0.05) && near(v.b, 2.75, 0.3)) {
          return {
            level: 'ok',
            message:
              'The period found is 4.00 days, the one the star was made with, and the spot dims it by about 2.7 percent. For this one-spot star the period of the dimming is the period of the turn.',
          };
        }
        return {
          level: 'error',
          message:
            'Read the readout of the first panel without changing it: the Period found row and the Dimming from the spots row.',
        };
      },
      tool: SPOTS({ view: 1 }),
    },
    {
      sid: 'how-many-dips',
      type: 'predict',
      reveal: 'the-dips-counted',
      title: 'How many dips in the window?',
      body: `A dark spot dims the star while it faces us and does nothing while it is on the far side. You have read
             the period; the panel&rsquo;s note says how many days of light it records. Do not switch to the light
             curve yet.`,
      prompt: 'In those days the light curve will show&hellip;',
      options: [
        'four dips, one each time the spot comes round: once a turn',
        'eight dips, one for the spot facing us and one for it hidden on the far side',
        'one long dip, since the spot stays on the star',
        'no dips: a spot is far too small to change a star’s light',
      ],
      answer: 0,
      hints: [
        'The spot dims the star only while it is on the side we see, and it is on that side once every turn.',
        'How many turns of the period you read fit into the days the note names?',
      ],
      because:
        'Four. The spot dims the star when it faces us and does nothing while it is on the far side, so there is one dip for every turn: 16 days is four turns of 4.00 days. Even a spot a few percent of the disc across dims the star by a few percent, which a space telescope measures easily.',
      tool: SPOTS({ view: 1 }),
    },
    {
      sid: 'the-dips-counted',
      type: 'read',
      title: 'Your choice and the light curve',
      body: `Switch the panel to <strong>light curve</strong> and count the dips. Your choice is below.`,
      tool: SPOTS({ view: 0 }),
    },
    {
      sid: 'two-spots',
      type: 'question',
      kind: 'choice',
      title: 'A second spot, on the far side',
      body: `Turn on <strong>Second spot, opposite side</strong>: a spot of the same size half a turn away from the
             first, on a star that turns as before. Read the periodogram and the list of other periods the panel says
             the star could have.`,
      prompt:
        'What does this light curve alone say about the star’s rotation period?',
      options: [
        'The light repeats at the period the panel now finds, so the star turns in that time or in twice that, and the light alone cannot say which',
        'The star turns in the period the panel now finds: the periodogram’s peak is the rotation period',
        'The star turns in the period you read for one spot, because that is what the panel was made with',
        'It has no rotation period, since two spots cancel each other',
      ],
      answer: 0,
      hints: [
        'With two equal spots opposite each other, what does the star look like half a turn later?',
      ],
      because:
        'Half a turn later the star looks the same, so the light repeats every 2.00 days. Whether the star turns in 2.00 days with one pattern or in 4.00 with two equal spots, the light is the same: the period of the dimming is one answer and twice it is the other, and only something beyond the light curve (a spectrum, a second star, the star’s size and speed) can choose. That is why the panel reports 4.00 days as not excluded rather than dropping it. The panel states what it was made with because it is synthetic; a real star does not.',
      misconceptions: [
        {
          id: 'peak',
          option: 1,
          say: 'The peak is the period of the dimming, which is the rotation period only when the pattern shows once a turn. Two equal spots make it show twice.',
        },
        {
          id: 'truth',
          option: 2,
          say: 'The truth is known here only because the data are synthetic. With a real star, the light curve is all there is, and it does not carry the answer.',
        },
      ],
      tool: SPOTS({ second: 1, view: 1 }),
    },
    {
      sid: 'a-real-star',
      type: 'measure',
      title: 'A real star: AU Microscopii',
      body: `AU Microscopii is a young red dwarf, 32 light years away, and the TESS space telescope watched it for
             27 days. This is its periodogram. Read the <strong>rotation period</strong> and the
             <strong>other period it could be</strong>, in days.`,
      fields: [
        { id: 'a', label: 'Rotation period', unit: 'days', want: '4.86' },
        {
          id: 'b',
          label: 'Other period it could be',
          unit: 'days',
          want: '9.71',
        },
      ],
      validate: v => {
        if (![v.a, v.b].every(Number.isFinite)) return null;
        if (near(v.a, 4.856, 0.05) && near(v.b, 9.713, 0.1)) {
          return {
            level: 'ok',
            message:
              'About 4.86 days, with 9.71 days not excluded. Published analyses of all the TESS sectors give 4.85 ± 0.03 days; the 9.71-day possibility cannot be dismissed from this sector alone, because the two halves of the longer cycle look alike.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose AU Microscopii and the periodogram: the period is about 4.86 days and the other period it could be, twice that, about 9.71 days.',
        };
      },
      tool: PERIOD({ star: 0, view: 1 }),
    },
    {
      sid: 'predict-the-amplitude',
      type: 'predict',
      reveal: 'what-the-light-recovers',
      title: 'Tipping the star',
      body: `Next you will tip the model star&rsquo;s spin axis a long way, to 30 degrees or less on the
             <strong>Tilt of the spin axis</strong> slider, and read the dimming and the period again. The panel
             opens with the spot at latitude 30 degrees and the star turning a little unevenly, with differential
             rotation 0.20; note the two readings it opens with. Do not move anything yet.`,
      prompt:
        'Compared with the readings it opens with, tipping the axis alone will make…',
      options: [
        'the dimming smaller, and the period the same',
        'the dimming smaller, and the period longer',
        'the dimming the same, and the period shorter',
        'neither change, because a tilt is not in the light',
      ],
      answer: 0,
      hints: [
        'Seen from nearer the pole, does a spot dim the star for the whole turn or for part of it? And does the turn itself get slower?',
      ],
      because:
        'The dimming is smaller and the period is the same. Tipping the axis changes how much of the turn a spot is in view, so the dimming changes; it does not change how long a turn takes, so the period is where it was.',
      tool: SPOTS({ ...OPEN, view: 1 }),
    },
    {
      sid: 'which-changes-the-period',
      type: 'measure',
      title: 'Tip the axis, then move the spot',
      body: `The panel opens with the axis tilted, the spot at 30 degrees latitude and the differential rotation on.
             First move <strong>only</strong> the <strong>Tilt of the spin axis</strong> to 30 degrees or less and take
             the dimming and the period. Then use <em>Return the instrument to its starting position</em>, move <strong>only</strong> the
             <strong>Spot latitude</strong> to 60 degrees or more, and take the same two readings.`,
      fields: [
        {
          id: 'a1',
          label: 'Dimming after tipping the axis, percent',
          want: '2.2',
          source: { tool: 'amp' },
        },
        {
          id: 'p1',
          label: 'Period after tipping the axis, days',
          want: '4.21',
          source: { tool: 'period' },
        },
        {
          id: 'a2',
          label: 'Dimming after moving the spot, percent',
          want: '1.9',
          source: { tool: 'amp' },
        },
        {
          id: 'p2',
          label: 'Period after moving the spot, days',
          want: '4.71',
          source: { tool: 'period' },
        },
      ],
      validate: (v, _ctx, got = {}) => {
        if (![v.a1, v.p1, v.a2, v.p2].every(Number.isFinite)) return null;
        const tilts = [got.a1?.s, got.p1?.s].filter(Boolean);
        const spots = [got.a2?.s, got.p2?.s].filter(Boolean);
        const first = tilts.some(x => moved(x, 'inc').length);
        const second = spots.some(x => moved(x, 'lat').length);
        if (first || second) {
          return {
            level: 'warn',
            message: `The ${first ? 'first' : 'second'} pair of readings was taken with more than one setting moved, so it cannot say which one changed the light. Return the instrument to its starting position, move only the ${first ? 'tilt of the spin axis' : 'spot latitude'}, and take the two readings again. If a button says it already holds that reading, type the number into its box again.`,
          };
        }
        if (tilts.some(x => x.inc > 30) || spots.some(x => x.lat < 60)) {
          return {
            level: 'warn',
            message:
              'The first pair needs the tilt at 30 degrees or less and the second the spot at 60 degrees or more, each moved on its own from where the panel opens.',
          };
        }
        if (
          !near(v.p1, 4.21, 0.05) ||
          !near(v.a1, 1.93, 0.33) ||
          !near(v.p2, 4.83, 0.16) ||
          !near(v.a2, 1.35, 0.62)
        ) {
          return {
            level: 'error',
            message:
              'The readings do not match what the panel shows for these two settings. Take each pair with its buttons, one setting moved at a time.',
          };
        }
        return {
          level: 'ok',
          message:
            'Tipping the axis changed the dimming and left the period where it was; moving the spot toward the pole changed the period, because with differential rotation a spot at a new latitude turns at that latitude’s rate, and the dimming too.',
        };
      },
      tool: SPOTS({ ...OPEN, view: 1 }, { start: { ...OPEN, view: 1 } }),
    },
    {
      sid: 'what-the-light-recovers',
      type: 'question',
      kind: 'choice',
      title: 'What the light recovers',
      body: `Your choice and your four readings are below. Before you answer, move the <strong>Spot radius</strong> and
             the <strong>Spot brightness</strong> sliders and watch the dimming row, then put them back.`,
      evidence: [
        { step: 'which-changes-the-period', field: 'a1' },
        { step: 'which-changes-the-period', field: 'p1' },
        { step: 'which-changes-the-period', field: 'a2' },
        { step: 'which-changes-the-period', field: 'p2' },
      ],
      compare:
        'Set your choice beside your readings: the period held when the tilt moved and changed when the spot did; the dimming moved with the tilt, but the radius and brightness sliders move it too.',
      prompt: 'Which statement do your readings support?',
      options: [
        'The period came through the tilt unchanged, so the light recovers it; the dimming moved with the tilt, but a larger or darker spot moves it too, so the dimming alone cannot say whether the tilt, the size or the brightness changed',
        'The dimming gives the tilt of the star: a smaller dimming always means the axis is tipped further',
        'The period gives the tilt of the star, because it changed when the spot moved',
        'The light recovers nothing about the star, because every setting changes both readings',
      ],
      answer: 0,
      hints: [
        'Change the spot radius alone and watch the dimming. Could a tilt have made the same change?',
      ],
      because:
        'The period survived a change of tilt, so the light curve recovers it. The dimming moved, but a bigger spot or a darker one moves it too, and the model gives the same dimming at tilts of 50 and 70 degrees: from the dimming alone the tilt, the size and the brightness cannot be told apart. The period itself depends on where the spot is when the star turns unevenly, which the next step takes up.',
      misconceptions: [
        {
          id: 'amplitude-is-tilt',
          option: 1,
          say: 'Spot radius and brightness move the dimming as well, and the model gives the same dimming at two different tilts; a dimming is not a tilt.',
        },
        {
          id: 'period-is-tilt',
          option: 2,
          say: 'The period did not change when the tilt did. It changed when the spot moved, because the star turns unevenly.',
        },
      ],
      tool: SPOTS({ ...OPEN, view: 1 }),
    },
    {
      sid: 'choose-the-latitude-and-shear',
      type: 'measure',
      title: 'The Sun, and stars like it, turn unevenly',
      body: `The Sun is not a solid wheel. Its sunspots near the equator go round in about 25 days and those
             near 60&deg; latitude take about 30 (see <em>The Turning Sun</em>). Do the same to the model star:
             choose a <strong>Spot latitude</strong> and a <strong>Differential rotation, k</strong> above zero, and
             read the period at the equator and the period of the spot&rsquo;s latitude. Enter the latitude and
             the k you chose as well.`,
      fields: [
        { id: 'lat', label: 'Spot latitude you chose, degrees', want: '60' },
        { id: 'k', label: 'Differential rotation k you chose', want: '0.20' },
        {
          id: 'a',
          label: 'Period at the equator',
          unit: 'days',
          want: '4.00',
        },
        {
          id: 'b',
          label: 'Period of the spot’s latitude',
          unit: 'days',
          want: '4.71',
          source: { tool: 'spot' },
        },
      ],
      validate: v => {
        if (![v.lat, v.k, v.a, v.b].every(Number.isFinite)) return null;
        if (v.lat < 15 || v.lat > 80 || v.k < 0.05 || v.k > 0.4) {
          return {
            level: 'warn',
            message:
              'Choose a latitude from 15 to 80 degrees and a differential rotation from 0.05 to 0.40, so the spot’s period differs from the equator’s by enough to read.',
          };
        }
        const rate = 1 - v.k * Math.sin((v.lat * Math.PI) / 180) ** 2;
        if (near(v.a, 4.0, 0.05) && near(v.b, 4.0 / rate, 0.06)) {
          return {
            level: 'ok',
            message:
              'The equator turns in 4.00 days and the spot at your latitude in the period you read, which matches 4.00 divided by (1 − k sin² of the latitude). A period read from spots is the period of the spots’ latitude, which for a star that turns unevenly is not the equator’s.',
          };
        }
        return {
          level: 'error',
          message:
            'Set the Spot latitude and Differential rotation, k, to the values you entered, then read the equator’s period and the spot’s period from the same readout row.',
        };
      },
      tool: SPOTS({ lat: 60, shear: 0.2, view: 1 }, { start: { view: 1 } }),
    },
    {
      sid: 'why-no-age',
      type: 'read',
      title: 'What the period does not give',
      body: `A young star turns fast and slows down as it ages, so a spin period and a color have been used to
             estimate a star&rsquo;s age, a method called <strong>gyrochronology</strong>. This investigation stops
             at the period, on purpose. The published relations hold only for the stars and ages they were
             calibrated on, they scatter widely, and two of the best known disagree on one star by more than the
             intervals they state. Gravitas checked how often the interval it would state held on a synthetic
             sample, and the check fell short of the bar it had set in advance; so it does not state an age.
             \n\nThe period, its interval and the period it could be are what the light curve gives; the dimming
             you moved with the tilt, the size and the brightness gives no one of them alone.
             The deeper levels read a second star, ask why the interval is wide and look at what the model leaves out.`,
      tool: PERIOD({ star: 1, view: 0 }),
    },
  ],
};

/** The deeper steps: quantitative (majors) and advanced (upper-level), after the core steps they hang on. */
export const HOW_FAST_DOES_THE_STAR_SPIN_DEEPER = {
  id: 'how-fast-does-the-star-spin',
  steps: [
    {
      sid: 'a-second-star',
      after: 'a-real-star',
      depth: 'quantitative',
      decides:
        'Nothing is chosen here beyond the star and the view: the rotation period and the ends of its interval are the instrument’s readings.',
      type: 'measure',
      title: 'A second star: EK Draconis',
      body: `EK Draconis is a young Sun-like star, watched for 27 days by TESS. Read its
             <strong>rotation period</strong> and the two ends of its <strong>95 percent interval</strong>.`,
      fields: [
        { id: 'a', label: 'Rotation period', unit: 'days', want: '2.555' },
        {
          id: 'b',
          label: 'Lower end of the interval',
          unit: 'days',
          want: '2.532',
        },
        {
          id: 'c',
          label: 'Upper end of the interval',
          unit: 'days',
          want: '2.579',
        },
      ],
      validate: v => {
        if (![v.a, v.b, v.c].every(Number.isFinite)) return null;
        if (
          near(v.a, 2.555, 0.02) &&
          near(v.b, 2.532, 0.015) &&
          near(v.c, 2.579, 0.015)
        ) {
          return {
            level: 'ok',
            message:
              'A period of 2.555 days, with an interval from 2.532 to 2.579: wider, in days, than for AU Microscopii, because the spots’ signal is weaker (1.5 percent against 4.7) and the scatter around the fitted curve is correlated from point to point.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose EK Draconis and the periodogram: 2.555 days, with an interval of 2.532 to 2.579 days.',
        };
      },
      tool: PERIOD({ star: 1, view: 1 }),
    },
    {
      sid: 'why-the-interval-is-wider',
      after: 'a-second-star',
      depth: 'quantitative',
      decides:
        'Which of four reasons for the widened interval the correlated scatter supports, and which are not reasons at all.',
      type: 'question',
      kind: 'choice',
      title: 'Why the interval is wide',
      body: `A periodogram peak has a width set by how many turns the data hold, and the interval the panel states
             is wider than that. EK Draconis is widened by a factor of 6.2, AU Microscopii by 2.9.`,
      prompt: 'What is the widening for?',
      options: [
        'The scatter around the fitted curve is correlated from point to point, as it is when spots change shape during the sector; neighbouring points are not independent evidence, so the period is less sure than the count of points suggests',
        'Bigger stars have wider intervals, and EK Draconis is bigger',
        'To allow for the star’s distance, which the period depends on',
        'To make the interval look more cautious than the data warrant',
      ],
      answer: 0,
      hints: [
        'A fit that treats every point as independent is too sure when the residuals run in long stretches above and below the curve.',
      ],
      because:
        'The fit treats the points as independent. When the residuals are correlated (a spot growing, fading or moving leaves stretches of data above or below the fitted curve) the real information is less than the number of points suggests, and the interval is widened by the factor the correlation of neighbouring residuals gives. The period does not depend on the distance, and the widening is not discretion: it is computed from the residuals.',
      misconceptions: [
        {
          id: 'distance',
          option: 2,
          say: 'A period is a time, measured the same from any distance.',
        },
        {
          id: 'cautious',
          option: 3,
          say: 'The factor is computed from the data, not chosen, and the validation of the interval’s coverage tested it on synthetic stars with known periods.',
        },
      ],
      tool: PERIOD({ star: 1, view: 1 }),
    },
    {
      sid: 'fold-it-twice',
      after: 'why-the-interval-is-wider',
      depth: 'quantitative',
      decides:
        'Which period to fold on and what the two folds then say: the student tries both and judges whether the halves differ.',
      type: 'question',
      kind: 'choice',
      title: 'Fold it twice',
      body: `To fold a light curve on a period is to lay every cycle on top of the last, by phase. The panel can
             fold AU Microscopii on its 4.86-day period and on twice that, 9.71 days. Try both.`,
      prompt: 'What does the 9.71-day fold show?',
      options: [
        'The two halves lie on top of each other within the noise, so the data cannot rule out 9.71 days as the rotation period',
        'The two halves differ, so 9.71 days is the true period',
        'The fold is empty, because 9.71 days is longer than the data',
        'The fold has two spots on it, so the star has two spots',
      ],
      answer: 0,
      hints: [
        'If the star turned in 9.71 days with two similar spots on opposite sides, the two halves of the cycle would look alike.',
      ],
      because:
        'The two halves agree (the panel’s test of whether they differ gives a chance of 0.63 of seeing a difference this large from noise alone), so the light shows one pattern per 4.86 days and does not tell a rotation of 4.86 days from one of 9.71 with two like spots. Only if the halves differed, as for unlike spots, would the longer period be shown. The 9.71-day cycle fits in the 27-day sector 2.8 times.',
      misconceptions: [
        {
          id: 'differ',
          option: 1,
          say: 'If the halves differed, the longer period would be the one the data prefer. Here they do not.',
        },
      ],
      tool: PERIOD({ star: 0, view: 3 }),
    },
    {
      sid: 'a-baseline-too-short',
      after: 'choose-the-latitude-and-shear',
      depth: 'advanced',
      decides:
        'Which statement explains why the data cannot test the longer period: the student weighs the length of the record against the cycles needed.',
      type: 'question',
      kind: 'choice',
      title: 'An alias the data cannot test',
      body: `Go back to the model star with one spot. Its 16 days hold four turns of 4.00 days. The panel lists
             8.00 days as another period it could be, and says it cannot be tested.`,
      prompt: 'Why can the data not test 8.00 days?',
      options: [
        'A test needs the data to hold at least two cycles of the period tested, and 16 days hold just under two cycles of 8.00 days',
        'Because 8.00 days is not a multiple of 4.00',
        'Because the star does not turn that slowly',
        'Because the noise is too large',
      ],
      answer: 0,
      hints: [
        'To see whether the two halves of an 8.00-day cycle differ, you need two of the cycles.',
      ],
      because:
        'To say whether the odd and even dips differ you must see more than one cycle of the longer period, and 16 days are just under two cycles of 8.00. The panel then marks the longer period untestable instead of saying it is excluded or allowed. A longer sector, or the same star watched again, would test it.',
      tool: SPOTS(),
    },
    {
      sid: 'the-equator-from-a-spot',
      after: 'a-baseline-too-short',
      depth: 'advanced',
      decides:
        'Whether the equator’s period follows from the light alone, given what the model’s rule needs to know.',
      type: 'question',
      kind: 'choice',
      title: 'The equator from a spot',
      body: `A model star with its spot at 60&deg; and differential rotation 0.20 shows a period of 4.71 days in its light.`,
      prompt: 'Can you tell its equatorial period from the light curve alone?',
      options: [
        'No: the light gives the period of the spot’s latitude, and the equator’s follows only if the latitude and the differential rotation are known',
        'Yes: it is the same as the period in the light',
        'Yes: it is half the period in the light',
        'No, because a star with differential rotation has no period',
      ],
      answer: 0,
      hints: [
        'The model’s rule is P(lat) = P(equator) / (1 − k sin² lat). How many of these are known from the light?',
      ],
      because:
        'The period of the light is that of the spots, P(lat) = P(equator) / (1 − k sin² lat), and the light alone gives neither the latitude nor k. A star with several spots at several latitudes shows several periods and the periodogram’s peak is whichever is strongest. This is a stated limit of the model, and the period reported by the panel is the spots’ period, not a rotation period of the whole star.',
      misconceptions: [
        {
          id: 'same',
          option: 1,
          say: 'The two agree only for k = 0, a star that turns as a solid wheel.',
        },
      ],
      tool: SPOTS({ lat: 60, shear: 0.2 }),
    },
  ],
};

export const FLARES = {
  id: 'flares',
  thumbnail: 'images/investigations/flares.webp',
  title: 'Flares',
  subtitle:
    'Find the flares in a red dwarf’s light, measure how much light each gives out as an equivalent duration, and count flares by size',
  duration: '14-28 min',
  level: 'Introductory astronomy',
  audience: 'intro',
  textbook: { chapter: 16, section: null },
  courseLevel: 'survey',
  mathematics: 'algebra',
  prerequisites: [],
  tags: ['observing', 'stars'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  depths: ['core', 'quantitative', 'advanced'],
  retired: {
    'move-the-floor': WAS(
      'choose-three-floors',
      'Set the floor of the fit to none, so the slope falls from 1.92 to 1.27, and say why the fit is shallower when it includes the smallest flares.',
      'Poner el suelo del ajuste en ninguno, de modo que la pendiente baje de 1,92 a 1,27, y decir por qué el ajuste es más plano cuando incluye las erupciones más pequeñas.'
    ),
  },
  objectives: [
    'Say what a flare looks like in a light curve and which part is quicker, the rise or the fall',
    'Say what an equivalent duration is, and read one with its uncertainty',
    'Count the flares of a real star and say how often they occur',
    'Say what the slope of the distribution of flares by size means, and why it depends on where the fit starts',
  ],
  steps: [
    {
      sid: 'a-flare-is-a-spike',
      canvas: 'quiet',
      type: 'read',
      title: 'A flare is a spike in the light',
      body: `A <strong>flare</strong> is a sudden release of magnetic energy in a star&rsquo;s atmosphere, the
             same kind of event as a solar flare. Red dwarfs flare often, and a flare can add more than a tenth of
             the star&rsquo;s light.
             \n\nThe panel shows one day of the light of AU Microscopii, a young red dwarf, from the TESS space
             telescope, with a reading every two minutes. The blue line is the star&rsquo;s quiet level, the
             dots are the light, and each ring marks a flare found by a rule: points at least three standard
             deviations above the quiet level, three or more in a row.`,
      tool: FLARE(),
    },
    {
      sid: 'rise-or-fall',
      type: 'predict',
      reveal: 'read-a-flare',
      title: 'Quicker up or quicker down?',
      body: `A flare brightens above the star&rsquo;s quiet level and then returns to it. Look at the rings in the
             day of light, but do not open the close-up yet: the step after next shows one flare in detail.`,
      prompt: 'Which part of a flare is the quicker?',
      options: [
        'The rise: a few minutes up, and a longer, slowly fading tail',
        'The fall: the flare switches on slowly and ends abruptly',
        'Both take the same time, so a flare is symmetric',
        'It depends on the star, and no shape is typical',
      ],
      answer: 0,
      hints: [
        'Think of a fire: how quickly does it flare up compared with how long it takes to die down?',
      ],
      because:
        'The rise is the quicker: the light goes up within minutes and then falls over a longer time, with a long tail. Flares of different size share a common shape, a fast rise and a two-part decay, which is why a standard shape can be fitted to find a flare’s size.',
      tool: FLARE(),
    },
    {
      sid: 'read-a-flare',
      type: 'measure',
      title: 'Read a flare',
      body: `The panel shows the second largest flare of AU Microscopii close up. Read its
             <strong>equivalent duration</strong> in seconds, its <strong>peak above the quiet level</strong> in
             percent and its <strong>width at half the peak</strong> in minutes.`,
      fields: [
        { id: 'a', label: 'Equivalent duration', unit: 's', want: '118' },
        {
          id: 'b',
          label: 'Peak above the quiet level',
          unit: 'percent',
          want: '3.5',
        },
        {
          id: 'c',
          label: 'Width at half the peak',
          unit: 'minutes',
          want: '29',
        },
      ],
      validate: v => {
        if (![v.a, v.b, v.c].every(Number.isFinite)) return null;
        if (near(v.a, 118.3, 6) && near(v.b, 3.48, 0.2) && near(v.c, 29.4, 3)) {
          return {
            level: 'ok',
            message:
              'An equivalent duration of about 118 seconds (give or take 4), a peak 3.5 percent above the quiet level and a width at half the peak of about 29 minutes: a few percent brighter for a few tens of minutes.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose the close-up view and “Flare, largest first” 2, then read the three rows.',
        };
      },
      tool: FLARE({ view: 1, flare: 2 }),
    },
    {
      sid: 'what-is-an-equivalent-duration',
      type: 'question',
      kind: 'choice',
      title: 'What an equivalent duration is',
      body: `The flare you read has an equivalent duration of about 118 seconds.`,
      prompt: 'What does that number mean?',
      options: [
        'The time the star, at its quiet level, would take to give out the same light the flare added',
        'How long the flare lasted',
        'The time from the start of the flare to its peak',
        'The energy of the flare, in joules',
      ],
      answer: 0,
      hints: [
        'It is the area under the flare’s excess light, divided by the star’s quiet light, so it has the units of a time.',
      ],
      because:
        'The equivalent duration is the integral of the flare’s extra light divided by the quiet light, so it is the time the quiet star would need to give out the same light. It is not how long the flare lasts (about 29 minutes at half the peak here, longer in the tail), and it is a time in the telescope’s band, not an energy: turning it into one needs the star’s luminosity and the temperature of the flare, and Gravitas does not state either.',
      misconceptions: [
        {
          id: 'duration',
          option: 1,
          say: 'The flare’s duration is how long it lasts; the equivalent duration is a measure of how much light it adds, written as a time.',
        },
        {
          id: 'energy',
          option: 3,
          say: 'It would be an energy only after multiplying by the star’s luminosity in the band and correcting to all wavelengths, which needs more than this light curve gives.',
        },
      ],
      tool: FLARE({ view: 1, flare: 2 }),
    },
    {
      sid: 'count-the-flares',
      type: 'measure',
      title: 'Count the flares',
      body: `The second panel counts the flares of AU Microscopii by size. Read the <strong>number of flares
             found</strong> and work out how many there are <strong>a day</strong> on average.`,
      fields: [
        { id: 'a', label: 'Flares found', unit: '', want: '76' },
        { id: 'b', label: 'Flares a day', unit: '', want: '3.1' },
      ],
      validate: v => {
        if (![v.a, v.b].every(Number.isFinite)) return null;
        if (near(v.a, 76, 1) && near(v.b, 3.09, 0.15)) {
          return {
            level: 'ok',
            message:
              'Seventy-six flares in 24.6 days of good data: about 3.1 a day, or one every eight hours. This is the number the rule finds; fainter flares are missed, so the true rate is at least this.',
          };
        }
        return {
          level: 'error',
          message:
            'Read the readout of the second panel: the flares found, and the days of good data it names; divide one by the other for a day.',
        };
      },
      tool: FFD(),
    },
    {
      sid: 'a-time-not-an-energy',
      type: 'read',
      title: 'A time, not an energy',
      body: `Every number here is in the telescope&rsquo;s band, which covers roughly 600 to 1000 nanometers. A
             flare&rsquo;s energy would need the star&rsquo;s luminosity in that band and a correction for the rest
             of the spectrum, which depends on how hot the flare is. Gravitas checked a correction of that kind
             and found it depends too strongly on the temperature it assumes, so it states no flare energy:
             the equivalent duration is the measure.
             \n\nThe deeper levels fit the way flares are distributed by size, and ask what the fit can and cannot say.`,
      tool: FFD(),
    },
  ],
};

export const FLARES_DEEPER = {
  id: 'flares',
  steps: [
    {
      sid: 'the-slope',
      after: 'count-the-flares',
      depth: 'quantitative',
      decides:
        'Nothing is chosen here: the panel opens on AU Microscopii with the fit above the completeness limit, and the step reads that fit.',
      type: 'measure',
      title: 'The slope',
      body: `Above a floor, the counts of flares of at least each size fall on a straight line on these
             logarithmic axes: a <strong>power law</strong> with slope α. The panel fits it above the
             size the telescope finds completely. Read α, its 95 percent interval, and the number of flares
             above the floor.`,
      fields: [
        { id: 'a', label: 'Slope α', unit: '', want: '1.92' },
        { id: 'b', label: 'Lower end of the interval', unit: '', want: '1.62' },
        { id: 'c', label: 'Upper end of the interval', unit: '', want: '2.28' },
        { id: 'n', label: 'Flares above the floor', unit: '', want: '29' },
      ],
      validate: v => {
        if (![v.a, v.b, v.c, v.n].every(Number.isFinite)) return null;
        if (
          near(v.a, 1.92, 0.08) &&
          near(v.b, 1.62, 0.1) &&
          near(v.c, 2.28, 0.1) &&
          near(v.n, 29, 1)
        ) {
          return {
            level: 'ok',
            message:
              'α = 1.92, with a 95 percent interval of 1.62 to 2.28, from 29 flares above a floor of 9 seconds. A slope near 2 is typical of flaring stars; the interval is wide because 29 flares are few.',
          };
        }
        return {
          level: 'error',
          message:
            'Use AU Microscopii with the floor at completeness: α about 1.92, interval 1.62 to 2.28, 29 flares.',
        };
      },
      tool: FFD(),
    },
    {
      sid: 'predict-the-floor',
      after: 'the-slope',
      depth: 'quantitative',
      decides:
        'Which way the slope will move, before any floor is moved: a prediction the next steps read against.',
      type: 'predict',
      reveal: 'what-the-smallest-flares-do',
      title: 'Which way does the slope move?',
      body: `The panel opens on AU Microscopii with the fit above the completeness limit. Raising the floor drops the
             smallest of the flares that remain and fits the rest. Do not move the floor yet.`,
      prompt:
        'As the floor rises above where the panel opens, the slope will&hellip;',
      options: [
        'rise steadily: the flares left are the largest and the rarest, so the line must tip down faster',
        'fall steadily: with fewer flares left the line has less to pull it steeper',
        'stay about the same, only less well known as flares are dropped',
        'jump about with no pattern, because the flares dropped are chosen by chance',
      ],
      answer: 2,
      hints: [
        'Above the completeness limit the telescope finds every flare. What does dropping some of them do to a straight line through the rest?',
      ],
      because:
        'About the same, and less well known. Above the completeness limit the counts follow the power law, so dropping the smaller flares leaves the slope where it was, give or take the noise of fewer flares; the interval widens as the count falls.',
      tool: FFD({ floor: 0 }),
    },
    {
      sid: 'choose-three-floors',
      after: 'predict-the-floor',
      depth: 'quantitative',
      decides:
        'Which three floors to fit above, from the stops on the floor control (a floor below the completeness limit is refused in words, and so is a repeat), and what the three slopes together show.',
      type: 'measure',
      title: 'Choose three floors',
      body: `Keep the source on AU Microscopii. Move <strong>Floor of the fit</strong> to three different settings of
             your own, and after each take the slope α with its button. Which settings you choose is up to you.`,
      fields: [
        {
          id: 's1',
          label: 'Slope α at your first floor',
          want: '2.06',
          source: { tool: 'alpha' },
        },
        {
          id: 's2',
          label: 'Slope α at your second floor',
          want: '2.15',
          source: { tool: 'alpha' },
        },
        {
          id: 's3',
          label: 'Slope α at your third floor',
          want: '2.27',
          source: { tool: 'alpha' },
        },
      ],
      validate: (v, _ctx, got = {}) => {
        const slopes = [v.s1, v.s2, v.s3];
        if (!slopes.every(Number.isFinite)) return null;
        const at = [got.s1?.s, got.s2?.s, got.s3?.s];
        if (at.some(s => s && s.source !== 0)) {
          return {
            level: 'warn',
            message:
              'One of the readings was taken from the synthetic star. Set Flares from to AU Microscopii and take it again.',
          };
        }
        if (at.every(Boolean) && new Set(at.map(s => s.floor)).size < 3) {
          return {
            level: 'warn',
            message:
              'Two of the readings were taken at the same floor. Move the floor to a setting you have not read yet.',
          };
        }
        const below = [1.28, 1.98];
        const valid = [1.92, 2.06, 2.15, 2.27];
        if (
          at.some(s => s && (s.floor === 1 || s.floor === 2)) ||
          slopes.some(a => below.some(k => near(a, k, 0.02)))
        ) {
          return {
            level: 'warn',
            message:
              'At least one slope was taken at a floor below the completeness limit, where the telescope misses small flares and the counts bend. Record slopes at floors from the completeness limit up: that is the plateau, where the slope no longer depends on the floor.',
          };
        }
        if (!slopes.every(a => valid.some(k => near(a, k, 0.02)))) {
          return {
            level: 'error',
            message:
              'A slope you entered is not one the panel gives for AU Microscopii. Take each with its button after moving the floor.',
          };
        }
        return {
          level: 'ok',
          message:
            'Three floors from the completeness limit up, and slopes that agree within their intervals: above that limit the slope stays on a plateau and only the interval widens as flares are dropped.',
        };
      },
      tool: FFD({ floor: 0 }, { start: { floor: 0 } }),
    },
    {
      sid: 'what-the-smallest-flares-do',
      after: 'choose-three-floors',
      depth: 'quantitative',
      decides:
        'Which explanation the fit supports once the smallest flares are included: the student reads the line against the points and decides.',
      type: 'question',
      kind: 'choice',
      title: 'What the smallest flares do',
      body: `Your choice and the three slopes you took are below. Now set <strong>Floor of the fit</strong> to
             <em>none</em>, so the fit includes the smallest flares, and look at the line against the points.`,
      evidence: [
        { step: 'choose-three-floors', field: 's1' },
        { step: 'choose-three-floors', field: 's2' },
        { step: 'choose-three-floors', field: 's3' },
      ],
      compare:
        'Set your choice beside your three slopes: they agree from the completeness limit up, which is the plateau, and the slope moves only when the floor goes below it.',
      prompt: 'What does including the smallest flares do to the fit, and why?',
      options: [
        'It flattens the slope, because the telescope misses part of the small flares, so there are fewer of them than the power law has and the counts bend away below the floor',
        'It steepens the slope, because there are more flares to fit and more flares make a line steeper',
        'It changes nothing: the smallest flares follow the same law as the rest',
        'It improves the fit, because the smallest flares are the most reliable',
      ],
      answer: 0,
      hints: [
        'A faint, short flare can hide in the noise. What does that do to the count at small sizes?',
      ],
      because:
        'Faint and short flares are found only in part or not at all, so the counts at small sizes fall below the power law and the fitted line is flattened (1.27 against 1.92). The completeness limit is the size above which the rule finds a flare completely in the panel’s injection test, and that is where the fit starts. More points are not better points.',
      misconceptions: [
        {
          id: 'steeper',
          option: 1,
          say: 'The small flares the telescope misses are missing from the count, so there are fewer of them, not more; the line flattens.',
        },
        {
          id: 'same-law',
          option: 2,
          say: 'The slope moved when the floor went below the completeness limit; the counts bend there because flares are lost, not because they follow another law.',
        },
      ],
      tool: FFD({ floor: 2 }),
    },
    {
      sid: 'a-known-truth',
      after: 'what-the-smallest-flares-do',
      depth: 'quantitative',
      decides:
        'Whether the fit works when the truth is known: the student sets the interval against the slope the star was made with.',
      type: 'question',
      kind: 'choice',
      title: 'A fit with a known truth',
      body: `Switch the source to the synthetic star. Its flares were drawn from a power law of slope
             1.80, and the same rule and the same fit were run on its light curve: the fit returns 1.74, with a
             95 percent interval of 1.55 to 1.96.`,
      prompt: 'What does that say about the fit?',
      options: [
        'The interval contains the true slope, 1.80, as a 95 percent interval should about nineteen times in twenty: the method works when the truth is known',
        'The fit is wrong, because 1.74 is not 1.80',
        'The fit is exact, because the data are synthetic',
        'The interval is too wide to say anything',
      ],
      answer: 0,
      hints: [
        'A fit from a finite number of flares is a little off. Does the interval contain the truth?',
      ],
      because:
        'The fit is a maximum-likelihood slope from a finite count of flares, so it is not exactly the true slope; its 95 percent interval should contain the truth about nineteen times in twenty, and here it does. The validation of the method ran this on many synthetic stars. One star shows that it can work, not how often.',
      misconceptions: [
        {
          id: 'wrong',
          option: 1,
          say: 'A slope from 48 flares cannot equal the slope the population was drawn from; the interval says how far off it may be.',
        },
      ],
      tool: FFD({ source: 1 }),
    },
    {
      sid: 'the-floor-you-pick',
      after: 'a-known-truth',
      depth: 'advanced',
      decides:
        'Whether a floor picked after looking is a better measurement: the student judges it against the interval from the completeness limit.',
      type: 'question',
      kind: 'choice',
      title: 'A floor chosen after looking',
      body: `Set <strong>Floor of the fit</strong> to <em>best fit</em> for AU Microscopii: the floor that
             makes the line follow the points best is 6.1 seconds, and the fit gives 1.98 (1.71 to 2.29) from 44 flares.`,
      prompt:
        'Is that a better measurement than 1.92 from the completeness limit?',
      options: [
        'No: the floor was chosen after looking at the data, which makes the interval too narrow, and the two agree within their intervals',
        'Yes: it uses more flares, so it is more precise',
        'Yes: a best fit is always the best measurement',
        'No: 1.98 is outside the first interval',
      ],
      answer: 0,
      hints: [
        'A floor picked by how well it fits is picked using the same data it is then used on.',
      ],
      because:
        'The completeness limit comes from an injection test on other data and does not depend on this light curve; the best-fitting floor is picked from it. A choice made by looking at the result is not counted in the interval, which therefore understates the uncertainty. 1.98 lies inside the first interval (1.62 to 2.28), so the two do not disagree.',
      misconceptions: [
        {
          id: 'outside',
          option: 3,
          say: '1.98 lies inside 1.62 to 2.28.',
        },
      ],
      tool: FFD({ floor: 1 }),
    },
    {
      sid: 'how-many-flares',
      after: 'the-floor-you-pick',
      depth: 'advanced',
      decides:
        'How many flares would halve the interval: a choice among four counts, worked from how an error shrinks.',
      type: 'question',
      kind: 'choice',
      title: 'How many flares for a slope',
      body: `The 95 percent interval on the slope from 29 flares runs from 1.62 to 2.28, about 0.67 wide.`,
      prompt:
        'About how many flares above the floor would halve the width of the interval?',
      options: [
        'About four times as many, 120 or so: the width falls as one over the square root of the number',
        'Twice as many, 58',
        'About 30 more',
        'No number would: the width cannot be reduced',
      ],
      answer: 0,
      hints: [
        'The error of a mean falls as one over the square root of the number of values.',
      ],
      because:
        'The error of a slope fitted by maximum likelihood goes as (α − 1) divided by the square root of the number of flares, so halving it takes four times the flares. For AU Microscopii that is about four times 27 days of good data, or a few more sectors.',
      tool: FFD(),
    },
  ],
};

/** The deeper steps by lesson id (what js/investigations/depth*.js read). */
export const DEPTH = {
  'how-fast-does-the-star-spin': HOW_FAST_DOES_THE_STAR_SPIN_DEEPER,
  flares: FLARES_DEEPER,
};

/** The lessons, in catalog order (what js/data/investigations.js spreads). */
export default [HOW_FAST_DOES_THE_STAR_SPIN, FLARES];
