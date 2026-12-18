// =============================================================================
// Who Gets Counted
// -----------------------------------------------------------------------------
// Content only, no imports: every step that needs a live number is handed a
// `ctx` by the engine. The card paragraph is written once in summaries.js (and
// summaries.es.js). Every step carries a `sid`, an opaque stable id that student
// progress is keyed by (js/investigations/progressSchema.js): reword a step,
// move it, translate it, never change its sid.
//
// The instrument is the survey family's "who gets counted" tool
// (js/surveyWidgets.js over js/survey/model.js): synthetic stars of known
// brightness, spread evenly through a cone of space, counted by a survey with
// a magnitude limit. The numbers a student reads are checked against that model
// by tests/surveyInvestigations.test.js (tools/authoring/surveyModels.mjs).
// The stars are a model, not an observation, and the lesson says so.
// =============================================================================

const SC = (values = {}) => ({ id: 'survey-counts', values });
/** A step the lesson no longer has: where its answer went, the release, and what it asked. */
const gone = (to, en, es) => ({ to, release: '3.1', was: { en, es } });

/** Until the means are read, the panel does not print the mean of the counted stars. */
const SCH = (values = {}, withhold = []) => ({
  ...SC(values),
  withhold: ['meanCounted', ...withhold],
});
/**
 * How far a Sun-like star and a red dwarf are counted: the two rows are what `reach-of-your-limit`
 * asks the student to work out, so every step before it holds them (they print again after it).
 */
const REACH = ['sun', 'dwarf'];
/** Before the student has predicted what a shallow survey misses: no share of faint missed stars, no gray dots. */
const SCHM = (values = {}) => SCH(values, ['faint', 'missed', ...REACH]);

const WHO_GETS_COUNTED = {
  id: 'who-gets-counted',
  thumbnail: 'images/investigations/who-gets-counted.webp',
  title: 'Who Gets Counted',
  subtitle: 'What a magnitude limit does to a census of the stars',
  duration: '20-35 min',
  level: 'Introductory astronomy',
  audience: 'intro',
  textbook: { chapter: 19, section: null },
  courseLevel: 'majors',
  depths: ['core', 'quantitative', 'advanced'],
  mathematics: 'algebra',
  prerequisites: ['lives-of-stars'],
  tags: ['stars', 'observing'],
  lock: { placement: true, inspector: true },
  // The instrument is the subject; nothing is staged behind it.
  canvas: 'quiet',
  retired: {
    'how-far-can-it-see': gone(
      'reach-of-your-limit',
      'Set the limit to 14 and read how far a star like the Sun (711 pc) and a red dwarf (63 pc) can be and still be counted.',
      'Poner el límite en 14 y leer hasta qué distancia puede estar una estrella como el Sol (711 pc) y una enana roja (63 pc) y seguir contándose.'
    ),
    'the-average-star': gone(
      'read-the-two-means',
      'At a limit of 14, read the mean absolute magnitude of every star in the cone and of the stars the survey counted.',
      'Con un límite de 14, leer la magnitud absoluta media de todas las estrellas del cono y de las estrellas que el sondeo contó.'
    ),
    'limit-distance-by-hand': gone(
      'reach-of-your-limit',
      'Work out by hand the distance at which a Sun-like star (M = 4.74) reaches a limit of 14 (711 pc).',
      'Calcular a mano la distancia a la que una estrella como el Sol (M = 4,74) alcanza un límite de 14 (711 pc).'
    ),
    'volume-per-magnitude': gone(
      'volume-from-two-limits',
      'Cube the factor 1.585 that one magnitude of depth gives the distance, to find the factor for the volume.',
      'Elevar al cubo el factor 1,585 que una magnitud de profundidad da a la distancia, para hallar el factor del volumen.'
    ),
  },
  objectives: [
    'Say what a magnitude limit selects: the stars that look bright, not the stars that are common',
    'Measure how much of a synthetic population a survey counts at three limits, and what is in the part it misses',
    'Find how far away a star of a given brightness can be and still be counted',
    'Explain why a catalog of the brightest stars has a different average brightness from the stars there are',
    'Say why a count of what was found is not a census of what is there',
  ],
  steps: [
    {
      sid: 'a-survey-counts-what-it-sees',
      type: 'read',
      title: 'A census of the sky',
      body: `A survey counts the stars it can see. To see a star, its light has
             to reach the telescope above a limit: the faintest
             <strong>apparent magnitude</strong> the survey records. A star of
             magnitude 18 is a hundred times fainter than one of magnitude 13,
             and a smaller number means brighter.
             \n\nThe instrument below holds a cone of <strong>synthetic</strong>
             stars. They are a model: each has a known brightness, drawn from a
             population of red dwarfs, Sun-like stars and bright giants in the
             proportions that stars are born, and spread evenly through
             1,000&nbsp;parsecs. Because we made them, we know every star the
             survey missed. A real survey never does. Colored dots are counted
             stars and the orange line is the limit; the missed stars are drawn gray
             once you have made the prediction that comes next.`,
      tool: SCHM({ limit: 14, view: 0 }),
    },
    {
      sid: 'predict-what-is-missed',
      type: 'predict',
      reveal: 'count-a-shallow-survey',
      title: 'What does a shallow survey miss?',
      body: `The survey has a limit of magnitude 14, which is shallow. Do not
             change the instrument yet.`,
      prompt: 'Most of the stars it misses will be&hellip;',
      options: [
        'the faint ones: stars of low luminosity, mostly red dwarfs',
        'the bright ones, because they are rare',
        'the Sun-like ones, which are neither bright nor faint',
        'a random sample of every kind of star',
      ],
      answer: 0,
      hints: [
        'A star is counted when it looks bright. What makes a star look faint?',
      ],
      because:
        'The faint ones. A star looks faint when it is intrinsically faint or far away, and red dwarfs are both the commonest and the faintest stars, so they are what a shallow survey loses. The next steps measure how many.',
      tool: SCHM({ limit: 14, view: 0 }),
    },
    {
      sid: 'count-a-shallow-survey',
      type: 'measure',
      title: 'Count a shallow survey',
      body: `With the limit at <strong>14</strong>, read how many stars the
             survey <strong>counted</strong> and what share of all the stars in
             the cone that is.`,
      fields: [
        { id: 'counted', label: 'Stars counted', unit: '', want: '167' },
        { id: 'share', label: 'Share of the stars', unit: '%', want: '6.3' },
      ],
      validate: v => {
        if (![v.counted, v.share].every(Number.isFinite)) return null;
        if (Math.abs(v.counted - 167) <= 8 && Math.abs(v.share - 6.3) <= 0.5) {
          return {
            level: 'ok',
            message:
              'About one star in sixteen is counted. The other fifteen are in the cone, at known places, and the survey never sees them.',
          };
        }
        return {
          level: 'error',
          message:
            'Set “Magnitude limit” to 14, then read “Stars counted” and “Share of the stars counted”.',
        };
      },
      tool: SCH({ limit: 14, view: 0 }, REACH),
    },
    {
      sid: 'count-a-deep-survey',
      type: 'measure',
      title: 'Go four magnitudes deeper',
      body: `Raise the limit to <strong>18</strong>, a deep survey: a star four
             magnitudes fainter is counted, which is forty times fainter in
             light. Read the number counted and the share again.`,
      fields: [
        { id: 'counted', label: 'Stars counted', unit: '', want: '1289' },
        { id: 'share', label: 'Share of the stars', unit: '%', want: '49' },
      ],
      validate: v => {
        if (![v.counted, v.share].every(Number.isFinite)) return null;
        if (
          Math.abs(v.counted - 1289) <= 40 &&
          Math.abs(v.share - 48.7) <= 1.5
        ) {
          return {
            level: 'ok',
            message:
              'Forty times fainter in light brings the survey from one star in sixteen to one in two, not to all of them. Half of the stars in this cone are still missed by a deep survey.',
          };
        }
        return {
          level: 'error',
          message: 'Set “Magnitude limit” to 18 and read the two rows again.',
        };
      },
      tool: SCH({ limit: 18, view: 0 }, REACH),
    },
    {
      sid: 'what-the-deep-survey-misses',
      type: 'question',
      kind: 'choice',
      title: 'What is in the other half?',
      body: `At a limit of 18 the instrument lists the share of the
             <em>missed</em> stars that are fainter than an absolute magnitude of
             8, the red dwarfs. Read it.`,
      prompt: 'What is true of the stars a limit of 18 misses?',
      options: [
        'Essentially all of them are faint red dwarfs, fainter than absolute magnitude 8',
        'They are a fair sample of every kind of star',
        'Most are bright stars that were too far away',
        'None of them is a red dwarf',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'fair-sample',
          option: 1,
          say: 'A fair sample would contain bright and faint stars in the proportion they are made. The row says every missed star is faint: the survey did not pick at random, it picked on brightness.',
        },
      ],
      hints: [
        'Find the part of the instrument’s list that is about the stars the survey missed.',
      ],
      because:
        'All of them. A star of absolute magnitude 8 reaches the limit of 18 only at 1,000 parsecs, the edge of the cone, so every star brighter than that is counted wherever it is. What a deep survey loses is the intrinsically faint end of the population, which is also the largest.',
      tool: SCH({ limit: 18, view: 0 }, REACH),
    },
    {
      sid: 'reach-of-your-limit',
      type: 'measure',
      decides:
        "Which limit from 14 to 18 to work at, and the arithmetic of the distance for each star: a swapped pair or a distance far too large is refused in words, and the two reach rows stay off the panel, so the student works the distance out; the check then gives the instrument's own two distances.",
      title: 'How far can a star be?',
      body: `A star of absolute magnitude M looks like apparent magnitude m at a
             distance d, where m − M = 5 log<sub>10</sub>(d ÷ 10&nbsp;pc). It is
             counted while m is at or below the limit. Choose a limit from 14 to 18
             and set it. Then work out, with that relation, the distance beyond
             which a star like the Sun (M = 4.74) and a red dwarf (M = 10) fall
             below your limit. Enter your limit and your two distances: the check
             then gives how far each star is counted in the instrument.`,
      fields: [
        { id: 'limit', label: 'The limit you set', unit: 'mag', want: '14' },
        {
          id: 'sun',
          label: 'Your distance, a star like the Sun',
          unit: 'pc',
          want: '711',
        },
        {
          id: 'dwarf',
          label: 'Your distance, a red dwarf',
          unit: 'pc',
          want: '63',
        },
      ],
      validate: v => {
        if (![v.limit, v.sun, v.dwarf].every(Number.isFinite)) return null;
        if (v.limit < 14 || v.limit > 18) {
          return {
            level: 'error',
            message:
              'Choose a limit from 14 to 18, set it on the instrument, and work from that number.',
          };
        }
        const reach = M => 10 * 10 ** ((v.limit - M) / 5);
        const sun = reach(4.74);
        const dwarf = reach(10);
        if (
          Math.abs(v.sun / sun - 1) <= 0.04 &&
          Math.abs(v.dwarf / dwarf - 1) <= 0.04
        ) {
          return {
            level: 'ok',
            message: `Your two distances agree with the instrument: at a limit of ${v.limit} a star like the Sun is counted out to ${Math.round(sun)} pc and a red dwarf out to ${Math.round(dwarf)} pc. The Sun-like star can be a long way off and still be counted; the red dwarf, eleven times less far, only if it is near. The dwarfs a survey counts are the ones that happen to be close.`,
          };
        }
        if (v.sun > 20 * sun || v.dwarf > 20 * dwarf) {
          return {
            level: 'error',
            message:
              'A distance this large means m − M was not divided by 5 before 10 was raised to it. d = 10 pc × 10 raised to ((limit − M) ÷ 5).',
          };
        }
        if (v.sun < dwarf) {
          return {
            level: 'error',
            message:
              'The red dwarf is the fainter star, so it is lost at the shorter distance: check which M went with which star.',
          };
        }
        return {
          level: 'error',
          message:
            'Check the arithmetic: d = 10 pc × 10 raised to ((limit − M) ÷ 5), with M = 4.74 for the Sun-like star and 10 for the red dwarf.',
        };
      },
      // The two rows that list how far each star is counted are what this step asks the student to work out.
      tool: SCH({ limit: 14, view: 0 }, REACH),
    },
    {
      sid: 'predict-the-shallow-mean',
      type: 'predict',
      kind: 'estimate',
      unit: 'mag',
      reveal: 'the-two-means-compared',
      title: 'The average of the stars it counts',
      body: `The Sun has an absolute magnitude of 4.7 and a red dwarf of about 10;
             a smaller number is a brighter star. For the survey with a limit of
             <strong>14</strong>, estimate the mean absolute magnitude of the stars
             it counts.
             \n\nCommit to a number. It stays unmarked until you have read the
             instrument.`,
      prompt:
        'The mean absolute magnitude of the counted stars at limit 14 will be about',
      tool: SCH({ limit: 14, view: 0 }),
    },
    {
      sid: 'predict-the-deep-mean',
      type: 'predict',
      kind: 'estimate',
      unit: 'mag',
      reveal: 'the-two-means-compared',
      title: 'And a survey four magnitudes deeper',
      body: `Now the survey with a limit of <strong>18</strong>.`,
      prompt:
        'The mean absolute magnitude of the counted stars at limit 18 will be about',
      tool: SCH({ limit: 18, view: 0 }),
    },
    {
      sid: 'read-the-two-means',
      type: 'measure',
      decides:
        'At which limit each reading is taken: a counted-star mean taken at a limit other than the one named in its label is flagged.',
      title: 'Read the two averages',
      body: `Read the mean absolute magnitude of the stars <strong>counted</strong>
             at a limit of <strong>14</strong> and then at <strong>18</strong>, and
             the mean of <strong>every</strong> star in the cone. Each is a button
             press: set the limit, then take the reading beside its name. A larger
             number is a fainter star.`,
      fields: [
        {
          id: 'shallow',
          label: 'Mean of the counted stars, limit 14',
          unit: 'mag',
          want: '3.8',
          source: { tool: 'meanCounted' },
        },
        {
          id: 'deep',
          label: 'Mean of the counted stars, limit 18',
          unit: 'mag',
          want: '7.0',
          source: { tool: 'meanCounted' },
        },
        {
          id: 'all',
          label: 'Mean of every star',
          unit: 'mag',
          want: '8.3',
          source: { tool: 'meanAll' },
        },
      ],
      validate: (v, _ctx, got = {}) => {
        if (![v.shallow, v.deep, v.all].every(Number.isFinite)) return null;
        const at = k => got[k]?.s?.limit;
        if (
          (Number.isFinite(at('shallow')) && at('shallow') !== 14) ||
          (Number.isFinite(at('deep')) && at('deep') !== 18)
        ) {
          return {
            level: 'warn',
            message:
              'One of the counted-star readings was taken at a different limit from the one named in its label. Set the limit first, then take the reading.',
          };
        }
        if (
          Math.abs(v.shallow - 3.79) <= 0.2 &&
          Math.abs(v.deep - 6.99) <= 0.2 &&
          Math.abs(v.all - 8.32) <= 0.15
        ) {
          return {
            level: 'ok',
            message:
              'At limit 14 the counted stars average four and a half magnitudes brighter than the stars there are, a factor of sixty in luminosity. Four magnitudes deeper they are still brighter, by a little over one. A survey describes what it can see, and that is not the average.',
          };
        }
        return {
          level: 'error',
          message:
            'Read the two “Mean absolute magnitude” rows at each limit: the counted stars at 14, the counted stars at 18, and the mean of every star, which does not change with the limit.',
        };
      },
      tool: SC({ limit: 14, view: 0 }),
    },
    {
      sid: 'the-two-means-compared',
      type: 'read',
      title: 'Your estimates and the instrument',
      body: `Your two estimates, and the two averages you read, are below.`,
      evidence: [
        { step: 'read-the-two-means', field: 'shallow' },
        { step: 'read-the-two-means', field: 'deep' },
      ],
      compare:
        'Set each estimate beside its reading. If your guess was fainter than the reading, the survey was selecting more strongly than you expected.',
      tool: SC({ limit: 14, view: 0 }),
    },
    {
      sid: 'counts-by-magnitude',
      type: 'question',
      kind: 'choice',
      title: 'Counting by magnitude',
      body: `Change the picture to <strong>the number of stars brighter than
             each magnitude</strong>. The gray line is every star; the colored line is what
             the survey counts. They run together at the bright end and split
             at the limit.`,
      prompt: 'Why do the two lines separate near the limit?',
      options: [
        'Beyond the limit the survey records nothing, though the stars are there',
        'The faint stars do not exist',
        'The telescope gets worse for brighter stars',
        'The gray line is wrong there',
      ],
      answer: 0,
      hints: ['Where does the colored line stop?'],
      because:
        'The survey records nothing fainter than its limit, so its count levels off there, while the stars (the gray line) keep rising. Past the limit the difference is not a fact about the sky.',
      tool: SC({ limit: 16, view: 1 }),
    },
    {
      sid: 'a-count-is-not-a-census',
      type: 'question',
      kind: 'short',
      rubric:
        'Full credit for saying that the survey selects on apparent brightness, so the counted stars are the intrinsically bright or the near ones, and that this makes them a biased sample of the stars there are; and for saying what it misses (the faint red dwarfs, which are the commonest). Credit a number from the instrument (for example 49 percent counted at a limit of 18, or a mean brightness four and a half magnitudes above the truth). Do not credit an answer that says the counted stars are typical, or that the missing ones are unimportant.',
      title: 'A friend reads the catalog',
      body: `A friend looks at a catalog of the stars brighter than magnitude 14 and
             says, “Most stars are bright, Sun-like or brighter, so the Galaxy
             is mostly stars like these.”`,
      prompt:
        'In two or three sentences, say what is wrong with the conclusion, using what you measured.',
      tool: SC({ limit: 14, view: 0 }),
    },
    {
      sid: 'what-you-worked-out',
      type: 'read',
      title: 'What you worked out',
      body: `A survey counts what is above its magnitude limit. In this model a
             limit of 14 counts one star in sixteen and a limit of 18 counts one
             in two; everything it misses is faint. A Sun-like star can be
             counted out to 700&nbsp;parsecs at the first limit, but a red dwarf
             only to 63. So a catalog is brighter than the population it was
             drawn from, here by four and a half magnitudes at the first limit.
             The next investigation asks how that bias grows with distance, and
             the one after corrects for it.`,
      tool: SC({ limit: 14, view: 0 }),
    },
  ],
};

export default WHO_GETS_COUNTED;
