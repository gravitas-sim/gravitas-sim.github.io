// =============================================================================
// Deep or Wide?, Two Telescopes One Question, and Propose an Observation (Prompt 215)
// -----------------------------------------------------------------------------
// Three investigations in one module that also carries their Spanish words, their deeper
// steps and their instructor content: this is the one closure file the prompt adds
// (D-R10-215-02), because the shared sequence files sit at their line ceilings. The
// per-lesson path every loader builds from an id is a one-line re-export of a named
// export here, and the instructor modules read INSTRUCTOR. No imports: every number a
// step states is recomputed in tests/surveyLessons.test.js from the survey views
// (js/surveyDesignField.js over js/kernels/survey/). Every step carries a `sid`.
//
// The classes are teaching models and every patch is synthetic and says so
// (SURVEY_DESIGN.md). The capstone's plan step has no single right plan: it is judged by
// the survey kernel for feasibility and consistency (js/surveyDesignPlan.js).
// =============================================================================

const near = (x, target, tolerance) =>
  Number.isFinite(x) && Math.abs(x - target) <= tolerance;

/** The trade-off panel: LCO 1.0 m, ten nights; cls 0 Euclidean, 1 flattened, 2 steep. */
const TRADE = (values = {}) => ({
  id: 'survey-design-tradeoff',
  values: { facility: 1, cls: 0, logExposure: 2, nights: 10, ...values },
});
/** The plan panel: LCO 1.0 m, the flattened class, a goal of 22.5 mag over 100 deg2. */
const PLAN = (values = {}) => ({
  id: 'survey-design-plan',
  values: {
    facility: 0,
    cls: 1,
    logExposure: 1,
    visits: 1,
    nights: 10,
    threshold: 5,
    goalDepth: 22.5,
    logGoalArea: 2,
    ...values,
  },
});
/** The compare panel: LCO 1.0 m against Rubin, 23 mag over 10 deg2, 100 s a visit. */
const CMP = (values = {}) => ({
  id: 'survey-design-compare',
  values: {
    facilityA: 1,
    facilityB: 2,
    logExposure: 2,
    goalDepth: 23,
    logGoalArea: 1,
    ...values,
  },
});

/** The plan step's fields: a plan, and what the student says it reaches. */
const PLAN_FIELDS = [
  {
    id: 'facility',
    label: 'Facility, counted from 1: 1 LCO 0.35 m, 2 LCO 1.0 m, 3 Rubin 8.4 m',
  },
  { id: 'exposure', label: 'Exposure per visit', unit: 's' },
  { id: 'visits', label: 'Visits stacked' },
  { id: 'nights', label: 'Nights' },
  { id: 'threshold', label: 'Detection threshold (in sigma)' },
  { id: 'depth', label: 'Depth your plan reaches (half found)', unit: 'mag' },
  { id: 'n', label: 'Sources your plan finds per square degree' },
];
const PLAN_SPEC = {
  class: 'flattened',
  goal: { depth: 22.5, areaDeg2: 100, minReliability: 0.95, maxNights: 10 },
  tolerance: { depth: 0.15, countsPct: 10 },
};
/** The plan written before the panel shows what it reaches: the five inputs only, and no depth or density is stated back. */
const PLAN_SPEC_FIRST = { ...PLAN_SPEC, held: true, noPrediction: true };

export const DEEP_OR_WIDE = {
  id: 'deep-or-wide',
  thumbnail: 'images/investigations/deep-or-wide.webp',
  title: 'Deep or Wide?',
  subtitle:
    'The same nights can reach faint sources over a small area or bright ones over a large one: which finds more depends on the class of source',
  duration: '8-14 min',
  level: 'Introductory astronomy',
  audience: 'intro',
  textbook: { chapter: 6, section: null },
  courseLevel: 'survey',
  mathematics: 'algebra',
  prerequisites: [],
  tags: ['observing'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  retired: {
    'what-decides-it': {
      to: 'what-decides-the-break',
      release: '3.1',
      was: {
        en: 'The Euclidean class (0.6) has a best exposure in the middle; the steep class (1.0) runs to the longest. What property of the class decides between deep and wide? How fast its counts rise with depth: deep wins only where they rise faster than 0.8 dex a magnitude.',
        es: 'La clase euclidiana (0,6) tiene una mejor exposición en el medio; la empinada (1,0) llega a la más larga. ¿Qué propiedad de la clase decide entre profundo y ancho? La rapidez con que sus cuentas crecen con la profundidad: lo profundo gana solo donde crecen más rápido que 0,8 dex por magnitud.',
      },
    },
  },
  depths: ['core', 'quantitative', 'advanced'],
  objectives: [
    'Predict whether long exposures over a small area or short ones over a large area find more sources of a class whose counts rise steeply',
    'Read from the panel the exposure that finds most sources for three classes, bracket where the best exposure moves to the end of the slider, and say that the slope of the class’s counts decides it, with 0.8 dex a magnitude the sky-limited break-even that the bracket is consistent with',
    'Say what a lower detection threshold buys (more sources) and what it costs (more false ones)',
  ],
  steps: [
    {
      sid: 'two-ways-to-spend-the-nights',
      type: 'read',
      title: 'Two ways to spend the nights',
      body: `Ten nights on a one-meter telescope. You can take long exposures: each pointing
             reaches faint sources, but the nights buy few pointings. Or short exposures:
             each pointing is shallow, but there are many. The panel you will use shows the
             <strong>area surveyed</strong> and the <strong>sources found</strong> against
             the exposure, for a <em>class</em> of source whose counts rise with depth by a
             stated slope.\n\nThe class is a teaching model, a power law with a stated
             slope, not a real population; every number is a model with limits the panel
             lists. The panel has three classes, with slopes of 0.4, 0.6 and 1.0 dex a
             magnitude: you will set each in turn.`,
    },
    {
      sid: 'predict-deep-or-wide',
      type: 'predict',
      reveal: 'steep-class',
      title: 'Which finds more?',
      body: `A class of source whose counts rise <em>steeply</em> with depth: for every
             magnitude fainter, about ten times as many sources (a slope of 1.0 dex a
             magnitude). The same ten nights are spent either as long exposures over a small
             area or as short ones over a large area. The panel is not shown on this step:
             decide first.`,
      prompt: 'Which strategy finds more of this class?',
      options: [
        'Deep: the long exposures, because each extra magnitude brings so many more sources that it outweighs the area given up',
        'Wide: the short exposures, because more sky is always better than more depth',
        'They find the same number, because the telescope time is the same',
        'It cannot be said without knowing the telescope',
      ],
      answer: 0,
      hints: [
        'What does a longer exposure give up, and what does it gain? Weigh the two against each other for a class whose counts climb steeply.',
      ],
      because:
        'Longer exposures give up area, but they gain depth, and for a steep class each magnitude of depth multiplies the sources per square degree by about ten. Here the gain outweighs the loss, so deep wins.',
    },
    {
      sid: 'predict-euclid-end',
      type: 'predict',
      reveal: 'euclid-best',
      title: 'Does the Euclidean class run to the end?',
      body: `Now a class with the slope that sources spread evenly through space give, 0.6 dex a
             magnitude, flatter than the steep class. The exposure slider runs from 3 seconds to
             about 3,000 seconds. The panel is not shown on this step: decide first.`,
      prompt:
        'The exposure that finds the most sources for this class will lie&hellip;',
      options: [
        'Inside the slider: some exposure shorter than the longest finds the most',
        'At the longest end of the slider, as for the steep class',
        'At the shortest end of the slider',
        'Nowhere: the number found does not change with exposure',
      ],
      answer: 0,
      hints: [
        'A flatter class gains less from each extra magnitude than the steep one does. What happens to the balance of area against depth?',
      ],
      because:
        'The balance tips back toward area: for a flatter class the sources gained by going deeper no longer make up for the area given up beyond some exposure, so the most sources are found at an exposure inside the slider.',
    },
    {
      sid: 'euclid-best',
      type: 'measure',
      title: 'A class with the Euclidean slope',
      body: `Set <strong>Source class</strong> to the Euclidean one (0.6 dex a magnitude) and
             press <strong>Take reading</strong> beside the exposure that finds most
             sources, the <em>Best exposure</em> row. Is it inside the slider or at its end?`,
      fields: [
        {
          id: 'e',
          label: 'The exposure that finds most sources',
          unit: 's',
          want: '335',
          source: { tool: 'best' },
        },
      ],
      validate: v => {
        if (!Number.isFinite(v.e)) return null;
        if (near(v.e, 335, 50)) {
          return {
            level: 'ok',
            message:
              'About 335 s: neither the shortest nor the longest. Too short and each frame wastes its 33 s of overhead; too long and the area falls faster than the depth pays.',
          };
        }
        return {
          level: 'error',
          message:
            'Take the Best exposure row with the Euclidean class selected: it is a few hundred seconds.',
        };
      },
      tool: TRADE({ cls: 1 }),
    },
    {
      sid: 'flattened-class',
      type: 'measure',
      title: 'A class with a flat slope',
      body: `Set <strong>Source class</strong> to the flattened one (0.4 dex a magnitude) and
             take the exposure that finds most sources. Inside the slider, or at its end?`,
      fields: [
        {
          id: 'e',
          label: 'The exposure that finds most sources',
          unit: 's',
          want: '84',
          source: { tool: 'best' },
        },
      ],
      validate: v => {
        if (!Number.isFinite(v.e)) return null;
        if (near(v.e, 84, 12)) {
          return {
            level: 'ok',
            message:
              'About 84 s: inside the slider, and shorter than the Euclidean class’s. The flatter the class, the sooner the area given up outweighs the depth gained.',
          };
        }
        return {
          level: 'error',
          message:
            'Take the Best exposure row with the flattened class selected: it is about 84 s.',
        };
      },
      tool: TRADE({ cls: 2 }),
    },
    {
      sid: 'steep-class',
      type: 'measure',
      title: 'A class with a steep slope',
      body: `Set <strong>Source class</strong> to the steep one (1.0 dex a magnitude), the
             class from the prediction, and take the exposure that finds the most sources.
             Is there a best exposure inside the slider, or does it run to the end?`,
      fields: [
        {
          id: 'e',
          label: 'The exposure that finds most sources',
          unit: 's',
          want: '3162',
          source: { tool: 'best' },
        },
      ],
      validate: v => {
        if (!Number.isFinite(v.e)) return null;
        if (near(v.e, 3162, 300)) {
          return {
            level: 'ok',
            message:
              'The longest exposure on the slider, 3162 s: with a steep class there is no best exposure inside the slider, and deep wins.',
          };
        }
        return {
          level: 'error',
          message:
            'Select the steep class (slope 1.0): the best exposure is the longest the slider offers.',
        };
      },
      tool: TRADE({ cls: 0 }),
    },
    {
      sid: 'bracket-the-break',
      type: 'question',
      kind: 'choice',
      title: 'Where does the best exposure reach the end?',
      body: `You have the best exposure for three classes: 84 s at 0.4, 335 s at 0.6 and the end
             of the slider at 1.0. The panel has no class between 0.6 and 1.0, so it cannot place
             the change more closely than the two classes on either side.`,
      prompt:
        'What can you infer from your three readings about the slope where the best exposure stops being inside the slider?',
      options: [
        'It lies between 0.6 and 1.0: the Euclidean class still has a best exposure inside the slider and the steep one does not',
        'It lies between 0.4 and 0.6, where the best exposure grows from 84 s to 335 s',
        'It is exactly 0.6, the Euclidean slope',
        'It lies above 1.0: every class has a best exposure inside the slider',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'growth',
          option: 1,
          say: 'The best exposure does grow from 84 s to 335 s, but both are inside the slider. The change you are bracketing is from inside to the end, and only the steepest class is at the end.',
        },
        {
          id: 'euclid',
          option: 2,
          say: 'The Euclidean class still has a best exposure inside the slider (about 335 s), so the change comes at a steeper slope than 0.6.',
        },
        {
          id: 'above',
          option: 3,
          say: 'The steep class, 1.0, ran to the end of the slider, so the change has already happened at or below 1.0.',
        },
      ],
      hints: [
        'Which of your three classes has its best exposure at the end of the slider, and which is the steepest one that does not?',
      ],
      because:
        'The best exposure is inside the slider at 0.4 and 0.6 and at the end at 1.0, so the change lies between 0.6 and 1.0. Three classes can bracket it but not place it; the next step says where a calculation puts it.',
    },
    {
      sid: 'what-decides-the-break',
      type: 'question',
      kind: 'choice',
      title: 'What decides it?',
      body: `A sky-limited calculation gives the sources found as the exposure to the power 1.25
             times the slope, minus 1: the depth gains 1.25 magnitude a decade of exposure, and
             the area falls as one over the exposure. That power is zero where 1.25 times the
             slope is 1, a slope of 0.8. The panel did not measure 0.8; it is a result of the
             calculation, and your bracket between 0.6 and 1.0 is consistent with it.`,
      prompt: 'What property of the class decides between deep and wide?',
      options: [
        'How fast its counts rise with depth: by the calculation deep wins only above 0.8 dex a magnitude, a value your bracket contains but did not read off the panel',
        'How bright its brightest source is',
        'How large the telescope is',
        'How many nights there are',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'telescope',
          option: 2,
          say: 'The telescope sets how deep an exposure goes; the class’s counts set whether that depth pays.',
        },
      ],
      hints: ['Compare 1.25 times the slope with 1.'],
      because:
        'Counts found go as the exposure to the power 1.25 times the slope minus 1, sky-limited. That is positive (deep wins) above a slope of 0.8 and negative (wide wins) below it, where 1.25 times 0.8 minus 1 is zero. The bracket from the panel, 0.6 to 1.0, contains 0.8.',
      tool: TRADE({ cls: 2 }),
    },
    {
      sid: 'the-rule-and-its-limits',
      type: 'read',
      title: 'A rule with limits',
      body: `By the calculation, deep wins where the counts rise faster than 0.8 dex a
             magnitude, and wide wins where they rise more slowly: real faint galaxies flatten
             below that, which is why wide surveys dominate for them. The counts here are
             Poisson only (no clustering), the classes are stated power laws, and the weather
             is an assumed clear fraction. A real survey would test the rule with its own
             counts.`,
      tool: TRADE({ cls: 1 }),
    },
  ],
};

export const DEEP_OR_WIDE_DEEPER = {
  id: 'deep-or-wide',
  steps: [
    {
      sid: 'measure-the-exponent',
      after: 'what-decides-the-break',
      depth: 'quantitative',
      type: 'measure',
      title: 'The exponent from the panel',
      body: `Select the steep class (1.0 dex a magnitude) and take the number of
             <em>sources found</em> at an exposure of 1000 s, then at 3162 s, the longest on the
             slider. The page then gives the power p in found &prop; exposure<sup>p</sup> between
             the two exposures.`,
      decides:
        'Which two exposures to compare, and whether a number measured over a short range of exposure should match a limiting calculation.',
      fields: [
        {
          id: 'n1',
          label: 'Sources found at 1000 s',
          want: '5660111',
          source: { tool: 'found' },
        },
        {
          id: 'n2',
          label: 'Sources found at 3162 s',
          want: '8353296',
          source: { tool: 'found' },
        },
        {
          id: 'p',
          label: 'The power p between 1000 s and 3162 s',
          compute: v => Math.log10(v.n2 / v.n1) / 0.5,
          decimals: 2,
        },
      ],
      validate: v => {
        if (![v.n1, v.n2].every(Number.isFinite)) return null;
        const p = Math.log10(v.n2 / v.n1) / 0.5;
        if (near(p, 0.34, 0.04)) {
          return {
            level: 'ok',
            message:
              'About 0.34: the sources found still rise with the exposure for the steep class, as the deep-wins side of the break says, but the next step says what the sky-limited calculation gives and why the two differ.',
          };
        }
        return {
          level: 'error',
          message:
            'Select the steep class, set the exposure to 1000 s and take “Sources found”, then set it to 3162 s and take it again: the two numbers are about 5.7 million and 8.4 million.',
        };
      },
      tool: TRADE({ cls: 0, logExposure: 2 }),
    },
    {
      sid: 'the-exponent',
      after: 'measure-the-exponent',
      depth: 'quantitative',
      type: 'question',
      kind: 'numeric',
      title: 'The exponent the calculation gives',
      body: `You measured a power of about 0.34 over the longest exposures. Sky-limited, the
             depth gains 1.25 magnitude per decade of exposure and the area falls as one over
             the exposure; the calculation gives its own power.`,
      prompt:
        'For a class with a slope of 1.0, the sources found go as the exposure to the power p. What does the calculation give for p?',
      answer: 0.25,
      tolerance: 0.03,
      unit: '',
      misconceptions: [
        {
          id: 'forgot-area',
          equals: 1.25,
          say: 'That is 1.25 times the slope, the power the counts per square degree go as. The area surveyed falls as one over the exposure, which takes one from the power.',
        },
        {
          id: 'sign',
          equals: -0.25,
          say: 'The sign is the other way: with a slope of 1.0 the sources found rise with the exposure (deep wins), so the power is positive.',
        },
      ],
      hints: [
        'What two powers of the exposure multiply: one for depth, one for area?',
      ],
      because:
        'The counts per square degree go as the exposure to the 1.25 times the slope, the area as the exposure to the minus one: 1.25 - 1 = 0.25. Your measured 0.34 is higher: the panel keeps terms the calculation leaves out (the overhead of each frame, the camera’s read noise and the source’s own noise), so over this range of exposure its power sits above the limit the calculation gives.',
      tool: TRADE({ cls: 2 }),
    },
    {
      sid: 'the-rule-undershoots',
      after: 'the-exponent',
      depth: 'quantitative',
      type: 'measure',
      title: 'Does the rule find the best exposure?',
      body: `For the flattened class (slope 0.4) the panel gives both the exposure that finds
             most sources and the sky-limited rule&rsquo;s estimate, 1.25 times the slope over
             one minus it, times the overhead. Read both.`,
      fields: [
        { id: 'b', label: 'Best exposure found', unit: 's', want: '84' },
        { id: 'r', label: 'The sky-limited rule gives', unit: 's', want: '33' },
      ],
      validate: v => {
        if (![v.b, v.r].every(Number.isFinite)) return null;
        if (near(v.b, 84, 12) && near(v.r, 33, 4)) {
          return {
            level: 'ok',
            message:
              '84 s found, 33 s by the rule: the rule undershoots by a factor of two or more. It is the sky-limited limit; the source’s own noise and the read noise make the depth gain faster at short exposures, so longer ones pay.',
          };
        }
        return {
          level: 'error',
          message:
            'Select the flattened class and read the Best exposure row: about 84 s found against 33 s by the rule.',
        };
      },
      tool: TRADE({ cls: 1 }),
    },
    {
      sid: 'a-lower-threshold',
      after: 'the-rule-undershoots',
      depth: 'advanced',
      type: 'measure',
      title: 'Depth against contamination',
      body: `Lowering the detection threshold finds fainter sources, but noise peaks pass it
             too. For the steep class on the one-meter telescope, 31.6 s a visit, ten nights, at
             <strong>3 sigma</strong>: read the depth and the share of the detections that are
             real.`,
      fields: [
        {
          id: 'd',
          label: 'Depth at the threshold',
          unit: 'mag',
          want: '22.59',
        },
        {
          id: 'r',
          label: 'Reliability, the real share of the detections',
          unit: '%',
          want: '90.5',
        },
      ],
      validate: v => {
        if (![v.d, v.r].every(Number.isFinite)) return null;
        if (near(v.d, 22.59, 0.08) && near(v.r, 90.5, 1.5)) {
          return {
            level: 'ok',
            message:
              'At 3 sigma the depth is 22.59 against 22.00 at 5 sigma, and about one detection in ten (5 million of 47 million) is false, where at 5 sigma it is one in 250.',
          };
        }
        return {
          level: 'error',
          message:
            'Set the threshold to 3 sigma: the depth is about 22.6 and the reliability about 90 percent.',
        };
      },
      tool: PLAN({
        cls: 2,
        logExposure: 1.5,
        threshold: 3,
        goalDepth: 21,
        logGoalArea: 1,
      }),
    },
    {
      sid: 'what-a-threshold-costs',
      after: 'a-lower-threshold',
      depth: 'advanced',
      type: 'question',
      kind: 'choice',
      title: 'What a threshold costs',
      body: `At 3 sigma the survey is half a magnitude deeper and finds many more sources,
             with about one in ten false.`,
      prompt:
        'For a class that is rare, what happens to the reliability at 3 sigma?',
      options: [
        'It falls much further: the false positives do not depend on the class, so they swamp a rare class',
        'It stays the same, because the false rate is a property of the threshold only for the real sources',
        'It rises, because a rare class is easier to pick out',
        'It cannot be said',
      ],
      answer: 0,
      hints: [
        'The false positives per square degree depend on the noise and the threshold, not on the class.',
      ],
      because:
        'The number of false detections per square degree is the tail of the noise above the threshold times the number of independent elements: it does not depend on how many real sources there are, so the fewer there are, the larger the false share. For a rare class at 3 sigma it can exceed one half.',
    },
  ],
};

export const TWO_TELESCOPES = {
  id: 'two-telescopes-one-question',
  thumbnail: 'images/investigations/two-telescopes-one-question.webp',
  title: 'Two Telescopes, One Question',
  subtitle:
    'The same depth over the same area with a one-meter telescope and an 8.4-meter one: how much longer does the small one take, and why',
  duration: '5-9 min',
  level: 'Introductory astronomy',
  audience: 'intro',
  textbook: { chapter: 6, section: null },
  courseLevel: 'survey',
  mathematics: 'algebra',
  prerequisites: [],
  tags: ['observing'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  retired: {
    'predict-the-ratio': {
      to: 'predict-who-finishes-first',
      release: '3.1',
      was: {
        en: 'Rubin collects about 70 times the light of the one-meter telescope and covers about 50 times the sky in each pointing. How does the time Rubin needs for this goal compare with the one-meter telescope’s? (About 60 times less.)',
        es: 'Rubin recoge unas 70 veces la luz del telescopio de un metro y cubre unas 50 veces el cielo en cada apuntado. ¿Cómo se compara el tiempo que necesita Rubin para esta meta con el del telescopio de un metro? (Unas 60 veces menos.)',
      },
    },
    'read-the-hours': {
      to: 'choose-a-goal',
      release: '3.1',
      was: {
        en: 'Read the hours the first facility (the one-meter telescope) needs, and the ratio of the second to the first (3.84 hours and 0.0155).',
        es: 'Lee las horas que necesita el primer instrumento (el telescopio de un metro) y la razón del segundo al primero (3,84 horas y 0,0155).',
      },
    },
    'the-field-ratio': {
      to: 'choose-a-goal',
      release: '3.1',
      was: {
        en: 'Each pointing of Rubin covers 9.6 square degrees and each of the one-meter telescope 0.195. How many times more sky does a Rubin pointing cover? (49.2.)',
        es: 'Cada apuntado de Rubin cubre 9,6 grados cuadrados y cada uno del telescopio de un metro 0,195. ¿Cuántas veces más cielo cubre un apuntado de Rubin? (49,2.)',
      },
    },
  },
  depths: ['core', 'quantitative', 'advanced'],
  objectives: [
    'Choose a goal, a depth and an area, and say which of a one-meter telescope and an 8.4-meter one finishes first and by what factor',
    'Say that two things set it: the light each pointing gathers (depth) and the field each pointing covers (area)',
    'Say whether any goal in the panel’s range favors the one-meter telescope, and what limits how close the race gets',
  ],
  steps: [
    {
      sid: 'one-goal-two-telescopes',
      type: 'read',
      title: 'One goal, two telescopes',
      body: `A goal is a depth to reach and an area to cover. You will choose one and ask which of two
             facilities finishes it first: the Las Cumbres 1.0 m, and Rubin (8.4 m). The panel gives,
             for each facility, the visits it must stack in each pointing to reach the depth, the
             pointings to cover the area and the hours, at 100 s a visit; their throughput is a
             supplied value and the field, pixel scale and overhead come from the cited table.
             \n\nHow much sky each telescope covers per second is the subject of Which Instrument for
             Which Question; here the question is what a goal does to the race.`,
    },
    {
      sid: 'predict-who-finishes-first',
      type: 'predict',
      reveal: 'choose-a-goal',
      title: 'Who finishes first?',
      body: `Each facility takes 100 s a visit. You are about to choose a goal: a depth between
             18th and 27th magnitude, and an area from a tenth of a square degree to tens of thousands.
             The panel is not shown on this step: decide first.`,
      prompt:
        'Which facility will finish first, over the goals you can choose?',
      options: [
        'The 1.0 m for small goals, shallow and over a small area, and Rubin for large ones',
        'Rubin for every goal you can choose, by a factor that depends on the goal',
        'The 1.0 m for every goal: it needs no stack of visits',
        'Neither: they take the same time whatever the goal',
      ],
      answer: 1,
      hints: [
        'Think of the smallest goal you can choose. How many visits and how many pointings does each facility need for it?',
      ],
      because:
        'Even for the smallest goal each facility needs one visit in one pointing, and Rubin’s visit is shorter in total. For larger goals Rubin also needs fewer visits (its mirror reaches the depth sooner) and far fewer pointings (its field covers more sky). The factor changes with the goal; the winner does not.',
    },
    {
      sid: 'choose-a-goal',
      type: 'measure',
      title: 'Choose a goal and take the hours',
      body: `Choose a goal of your own with <strong>Goal depth</strong> and <strong>Goal area</strong>,
             leaving the exposure at 100 s. Press <strong>Take reading</strong> beside the hours each
             facility needs, the <em>First</em> row for the 1.0 m and the <em>Second</em> row for
             Rubin. The page then gives how many times as long Rubin takes as the 1.0 m.`,
      decides: 'Which goal to set: how deep and how large.',
      fields: [
        {
          id: 'ha',
          label: 'Hours for the 1.0 m (first)',
          unit: 'h',
          source: { tool: 'a' },
        },
        {
          id: 'hb',
          label: 'Hours for Rubin (second)',
          unit: 'h',
          source: { tool: 'b' },
        },
        {
          id: 'r',
          label: 'Rubin takes this many times as long as the 1.0 m',
          compute: v => v.hb / v.ha,
          decimals: 4,
        },
      ],
      validate: v => {
        if (![v.ha, v.hb].every(Number.isFinite)) return null;
        if (near(v.ha, 1136.5, 0.5) && near(v.hb, 3.121, 0.01)) {
          return {
            level: 'error',
            message:
              'These are the hours for the goal the panel opened with. Choose a goal of your own with Goal depth and Goal area, then take the First and Second rows again.',
          };
        }
        if (v.ha > 0 && v.hb > 0 && v.hb < v.ha) {
          return {
            level: 'ok',
            message:
              'Both rows are taken, and a ratio below 1 means Rubin finishes first for your goal. Try a second goal that is very different, deeper or larger, and see how the factor moves.',
          };
        }
        return {
          level: 'error',
          message:
            'The ratio is not below 1: check that the first facility is the 1.0 m and the second is Rubin, take the hours from the First and Second rows, and try again.',
        };
      },
      tool: CMP({ goalDepth: 24, logGoalArea: 3 }),
    },
    {
      sid: 'why-so-much',
      type: 'question',
      kind: 'choice',
      title: 'Why so much?',
      body: `For the goals you tried, Rubin took a small fraction of the 1.0 m’s time.`,
      prompt: 'Which two advantages of the large telescope combine to give it?',
      options: [
        'Its larger mirror reaches the depth in fewer visits (depth per pointing), and its wider field needs far fewer pointings (area per pointing)',
        'Its mirror alone: the field of view does not matter',
        'Its field alone: the mirror does not matter',
        'Its higher site: the sky is the same for both',
      ],
      answer: 0,
      hints: ['Count the visits and the pointings each facility needs.'],
      because:
        'The time is the pointings times the visits times the cost of a visit. For a goal of 23rd magnitude over 10 square degrees the 1.0 m needs two visits in each of 52 pointings and Rubin one visit in each of two: 26 times fewer pointings and a smaller stack, so the time falls by about 65. Your own goal gives other numbers from the same two factors.',
      tool: CMP(),
    },
    {
      sid: 'two-limits-of-the-comparison',
      type: 'read',
      title: 'Limits of the comparison',
      body: `Both facilities take the same exposure per visit and the same detection
             threshold, with a supplied throughput of 0.5 and the same clear fraction; the
             pointings do not overlap. A different exposure changes the answer: a small
             telescope given a longer exposure wastes less time in overhead. The ratio is a
             model for a planning conversation, not a forecast.`,
      tool: CMP(),
    },
  ],
};

export const TWO_TELESCOPES_DEEPER = {
  id: 'two-telescopes-one-question',
  steps: [
    {
      sid: 'the-closest-race',
      after: 'why-so-much',
      depth: 'quantitative',
      type: 'measure',
      title: 'The closest race you can find',
      body: `Does any goal favor the 1.0 m? Look for one: change the goal depth, the goal area and
             the exposure, and take the <em>Ratio</em> row for the closest race you can find, a
             ratio as near to 1 as you can get.`,
      decides:
        'Which goal and exposure to try, and when the ratio stops getting closer to 1.',
      fields: [
        {
          id: 'r',
          label: 'The closest ratio you found',
          source: { tool: 'ratio' },
        },
      ],
      validate: v => {
        if (!Number.isFinite(v.r)) return null;
        if (v.r >= 1) {
          return {
            level: 'error',
            message:
              'A ratio of 1 or more would say the 1.0 m finished first; check that the first facility is the 1.0 m and the second is Rubin.',
          };
        }
        if (v.r < 0.7) {
          return {
            level: 'warn',
            message:
              'Rubin is still well ahead at this goal. Try the smallest goal the panel allows: where each facility needs only one visit in one pointing.',
          };
        }
        return {
          level: 'ok',
          message:
            'Below 1: Rubin finishes first. In this panel no goal puts the 1.0 m first. The nearest race is where each facility needs one visit in one pointing, so the time is only a visit and its overhead: about 107 s for Rubin against 133 s for the 1.0 m at 100 s a visit, a ratio of 0.80. Any larger goal gives Rubin the further advantage of fewer visits and pointings.',
        };
      },
      tool: CMP(),
    },
    {
      sid: 'the-fixed-exposure',
      after: 'the-closest-race',
      depth: 'advanced',
      type: 'question',
      kind: 'choice',
      title: 'A fixed exposure',
      body: `Both facilities take 100 s a visit.`,
      prompt:
        'Why can a different exposure change which facility looks better?',
      options: [
        'Each visit costs an overhead the exposure does not change, so a short exposure wastes a larger share on a facility with a long overhead, and an exposure deeper than the goal needs wastes time',
        'The exposure does not matter: only the mirror and the field do',
        'A longer exposure always favors the larger telescope',
        'The detector saturates at 100 s',
      ],
      answer: 0,
      hints: [
        'Compare the one-meter telescope’s 28 s overhead with its 100 s visit.',
      ],
      because:
        'The time per pointing is visits times (exposure plus overhead); an exposure far shorter or deeper than the goal needs changes that mix. The comparison is a function of the exposure.',
      tool: CMP({ logExposure: 1.5 }),
    },
  ],
};

export const PROPOSE_AN_OBSERVATION = {
  id: 'propose-an-observation',
  thumbnail: 'images/investigations/propose-an-observation.webp',
  title: 'Propose an Observation',
  subtitle:
    'Design a survey for a stated goal, predict what it will find, check it against the model and justify the plan: many plans are right',
  duration: '6-12 min',
  level: 'Upper-level astronomy',
  audience: 'intro',
  textbook: { chapter: 6, section: null },
  courseLevel: 'upper',
  mathematics: 'algebra',
  prerequisites: ['deep-or-wide'],
  tags: ['observing'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  retired: {
    'propose-a-plan': {
      to: 'write-your-plan',
      release: '3.1',
      was: {
        en: 'Enter your plan: the facility, the exposure, the visits stacked, the nights (at most 10) and the detection threshold. Then say what it reaches: the depth and the number of sources found per square degree. Both are predictions you can check in the panel.',
        es: 'Escribe tu plan: el instrumento, la exposición, las visitas apiladas, las noches (como máximo 10) y el umbral de detección. Luego di qué alcanza: la profundidad y el número de fuentes halladas por grado cuadrado. Las dos son predicciones que puedes comprobar en el panel.',
      },
    },
    'compare-your-plans': {
      to: 'compare-and-trade',
      release: '3.1',
      was: {
        en: 'Both plans meet the goal. Which would you propose to a time-allocation committee, and what would change your mind?',
        es: 'Los dos planes cumplen la meta. ¿Cuál propondrías a un comité de asignación de tiempo y qué te haría cambiar de opinión?',
      },
    },
  },
  depths: ['core', 'quantitative', 'advanced'],
  objectives: [
    'Choose a facility, exposure, visits, nights and threshold that meet a stated depth, area and reliability, and say what the plan will find before checking it',
    'Justify the choice by what it trades away, and name an alternative that also meets the goal',
    'Say what the model leaves out (clustering, a real population, the weather) and what that does to the interval on the count',
  ],
  steps: [
    {
      sid: 'the-brief',
      type: 'read',
      title: 'The brief',
      body: `You have <strong>ten nights</strong>. Find sources of the <em>flattened class</em>
             (counts rising by 0.4 dex a magnitude) to a depth of <strong>22.5
             magnitude</strong>, over at least <strong>100 square degrees</strong>, with at
             least <strong>95 percent</strong> of the detections real. Three facilities are
             on offer: the Las Cumbres 0.35 m and 1.0 m telescopes and Rubin. Use the panel
             to explore, then propose one plan.\n\nThere is no single right plan. The check is
             whether your plan meets the goal and whether what you say it reaches matches
             it.`,
      tool: PLAN(),
    },
    {
      sid: 'write-your-plan',
      type: 'measure',
      title: 'Write your plan',
      body: `From what you explored, write your plan: the facility, the exposure, the visits stacked,
             the nights (at most 10) and the detection threshold. The panel is not shown on this
             step. The next steps ask what you expect the plan to reach, and then show it.`,
      decides:
        'Which facility, exposure, stack, nights and threshold to commit to.',
      fields: PLAN_FIELDS.slice(0, 5),
      plan: PLAN_SPEC_FIRST,
    },
    {
      sid: 'predict-the-depth',
      type: 'predict',
      kind: 'estimate',
      unit: 'mag',
      range: true,
      reveal: 'how-close-was-the-depth',
      title: 'What depth will it reach?',
      body: `The depth of a plan is the magnitude at which half the sources are found. The panel is
             not shown on this step.
             \n\nGive a range you would bet your plan&rsquo;s depth falls in.`,
      prompt: 'The depth my plan reaches will be between',
    },
    {
      sid: 'predict-the-density',
      type: 'predict',
      kind: 'estimate',
      unit: 'sources per square degree',
      range: true,
      reveal: 'how-close-was-the-density',
      title: 'How many sources per square degree?',
      body: `The sources a plan finds per square degree depend on its depth and its threshold. The
             panel is not shown on this step.
             \n\nGive a range you would bet the number found per square degree falls in.`,
      prompt: 'The sources found per square degree will be between',
    },
    {
      sid: 'what-the-plan-reaches',
      type: 'measure',
      title: 'What the model says your plan reaches',
      body: `Set the panel to the plan you wrote: <strong>Facility</strong>, <strong>Exposure</strong>,
             <strong>Visits</strong>, <strong>Nights</strong> and <strong>Threshold</strong>. Press
             <strong>Take reading</strong> beside the depth and the sources found per square
             degree.`,
      fields: [
        {
          id: 'd',
          label: 'Depth the panel gives',
          unit: 'mag',
          source: { tool: 'depth' },
        },
        {
          id: 'n',
          label: 'Sources per square degree the panel gives',
          unit: 'sources per square degree',
          source: { tool: 'dens' },
        },
      ],
      validate: v => {
        if (![v.d, v.n].every(Number.isFinite)) return null;
        if (near(v.d, 19.18, 0.005) && near(v.n, 314, 0.5)) {
          return {
            level: 'error',
            message:
              'These are the readings for the panel as it opened, not for a plan. Set Facility, Exposure, Visits, Nights and Threshold to the plan you wrote, then take the two rows again.',
          };
        }
        return {
          level: 'ok',
          message:
            'Both readings are taken. The depth is where half the sources are found, so a plan can find some sources fainter than it; the next two steps set them beside your ranges.',
        };
      },
      tool: PLAN(),
    },
    {
      sid: 'how-close-was-the-depth',
      type: 'question',
      kind: 'short',
      title: 'Did the depth fall in your range?',
      body: `Your range for the depth is beside what the panel gave.`,
      evidence: [{ step: 'what-the-plan-reaches', field: 'd' }],
      compare:
        'Set your range beside the panel’s depth: did it fall inside, and if not, on which side?',
      prompt:
        'Say in a sentence what you left out or over-counted if the depth fell outside your range, or what you relied on if it fell inside.',
      rubric:
        'Credit for saying whether the depth fell inside the range and, if not, on which side, and for naming one thing the estimate relied on or missed (the exposure and stack, the threshold, the seeing, that the depth is where half the sources are found). Do not mark whether the prediction was close.',
      hints: ['Compare the panel’s depth with the two ends of your range.'],
    },
    {
      sid: 'how-close-was-the-density',
      type: 'question',
      kind: 'short',
      title: 'Did the density fall in your range?',
      body: `Your range for the sources per square degree is beside what the panel gave.`,
      evidence: [{ step: 'what-the-plan-reaches', field: 'n' }],
      compare:
        'Set your range beside the panel’s number: did it fall inside, and if not, by what factor was it off?',
      prompt:
        'Say in a sentence what the number depends on that you did not account for, or what you relied on if it fell inside.',
      rubric:
        'Credit for saying whether the number fell inside the range, by what factor it was off if not, and for naming one thing the estimate relied on or missed (the depth, the threshold, the class’s counts, the false detections). Do not mark whether the prediction was close.',
      hints: [
        'Compare the panel’s number with the two ends of your range, as a factor.',
      ],
    },
    {
      sid: 'justify-the-plan',
      type: 'question',
      kind: 'short',
      title: 'Why this plan?',
      body: `A plan is a set of trade-offs. Say what yours gives up.`,
      prompt:
        'Why this plan? Say what you traded away, and name one different plan that would also have met the goal and why you did not choose it.',
      rubric:
        'Credit for naming a real trade (depth against area, threshold against false positives, overhead against exposure), for a second plan that does meet the goal (for example a different facility), and for saying what the model leaves out (clustering, a real population, weather). Any plan the screen accepted is a valid answer; do not mark the choice, mark the reasoning.',
      rubricCriteria: [
        {
          name: 'The plan meets the goal',
          kind: 'correctness',
          levels: [
            {
              label: 'Full',
              points: 2,
              text: 'The proposed plan was accepted: feasible and consistent.',
            },
            {
              label: 'Not yet',
              points: 0,
              text: 'The plan was not accepted, or no plan was entered.',
            },
          ],
        },
        {
          name: 'Names the trade',
          kind: 'reasoning',
          levels: [
            {
              label: 'Full',
              points: 2,
              text: 'Says what the plan gives up and why that was worth it.',
            },
            {
              label: 'Not yet',
              points: 0,
              text: 'Restates the plan without a trade.',
            },
          ],
        },
        {
          name: 'A different valid plan',
          kind: 'completion',
          levels: [
            {
              label: 'Full',
              points: 1,
              text: 'Names an alternative that also meets the goal.',
            },
            {
              label: 'Not yet',
              points: 0,
              text: 'Names none, or one that fails the goal.',
            },
          ],
        },
        {
          name: 'What the model leaves out',
          kind: 'uncertainty',
          levels: [
            {
              label: 'Full',
              points: 1,
              text: 'Says what the count’s interval does not include (clustering, a real population, weather).',
            },
            {
              label: 'Not yet',
              points: 0,
              text: 'Treats the interval as the whole uncertainty.',
            },
          ],
        },
      ],
      hints: ['Two plans on different facilities can both meet this goal.'],
    },
    {
      sid: 'two-valid-plans',
      type: 'read',
      title: 'Many plans, one goal',
      body: `Different facilities, exposures and stacks can all meet this goal; a lower
             threshold deepens each of them but can fail the reliability. The screen judges
             feasibility and consistency, never one answer. The count&rsquo;s interval is
             Poisson only: a real survey scatters more, from clustering and from the real
             population differing from a stated class.`,
      tool: PLAN(),
    },
  ],
};

export const PROPOSE_AN_OBSERVATION_DEEPER = {
  id: 'propose-an-observation',
  steps: [
    {
      sid: 'a-second-plan',
      after: 'justify-the-plan',
      depth: 'quantitative',
      type: 'measure',
      title: 'A second plan',
      body: `Now propose a second plan that also meets the goal, on a different facility
             from your first. Use the panel to try it before you write it.`,
      decides:
        'Which different facility, and what exposure and stack it needs.',
      fields: PLAN_FIELDS,
      plan: PLAN_SPEC,
      tool: PLAN(),
    },
    {
      sid: 'compare-and-trade',
      after: 'a-second-plan',
      depth: 'quantitative',
      type: 'question',
      kind: 'short',
      title: 'Compare your two plans and trade',
      body: `Both plans meet the goal. In the panel, take the better of the two and lower its
             <strong>Threshold</strong> by one sigma: it reaches deeper, and a larger share of its
             detections is false. Read what it gains in depth and what it costs in reliability.`,
      decides:
        'Which plan to defend, and how much reliability to give up for depth, if any.',
      prompt:
        'Which of your plans would you propose to a time-allocation committee, what does lowering the threshold gain and cost it, and what would change your mind?',
      rubric:
        'Credit for choosing by a stated criterion (robustness to weather, time used, margin over the depth, reliability), for stating both the depth gained and the reliability lost when the threshold is lowered, and for naming something that would change the choice. No plan is the answer.',
      tool: PLAN({ cls: 1, goalDepth: 22.5, logGoalArea: 2 }),
    },
    {
      sid: 'what-the-interval-misses',
      after: 'compare-and-trade',
      depth: 'advanced',
      type: 'question',
      kind: 'choice',
      title: 'What the interval misses',
      body: `The panel gives a count with a Poisson interval.`,
      prompt:
        'Which effect makes a real survey’s count scatter more than that interval?',
      options: [
        'Clustering and cosmic variance: sources are not scattered independently, so the count in a field varies more than Poisson',
        'The telescope’s mirror shape',
        'The exposure time',
        'The number of visits',
      ],
      answer: 0,
      hints: ['Think about what Poisson assumes about where the sources are.'],
      because:
        'A Poisson count assumes sources fall independently. Real sources cluster, so the variance between fields is larger, and a survey should state its interval with that included.',
    },
  ],
};

// ---- Spanish shadows: aligned by index with the English steps ----------------------------

export const DEEP_OR_WIDE_ES = {
  title: '¿Profundo o ancho?',
  subtitle:
    'Las mismas noches pueden alcanzar fuentes débiles en un área pequeña o fuentes brillantes en un área grande: cuál encuentra más depende de la clase de fuente',
  objectives: [
    'Predecir si exposiciones largas sobre un área pequeña o cortas sobre un área grande encuentran más fuentes de una clase cuyos conteos crecen con fuerza',
    'Leer en el panel la exposición que encuentra más fuentes en tres clases, acotar dónde la mejor exposición pasa al extremo del control y decir que la pendiente de los conteos de la clase lo decide, con 0,8 dex por magnitud como punto de equilibrio limitado por el cielo con el que la cota es coherente',
    'Decir qué compra un umbral de detección más bajo (más fuentes) y qué cuesta (más falsas)',
  ],
  steps: [
    {
      title: 'Dos formas de gastar las noches',
      body: 'Diez noches en un telescopio de un metro. Puedes tomar exposiciones largas: cada apuntado alcanza fuentes débiles, pero las noches compran pocos apuntados. O exposiciones cortas: cada apuntado es poco profundo, pero hay muchos. El panel que usarás muestra el <strong>área observada</strong> y las <strong>fuentes encontradas</strong> frente a la exposición, para una <em>clase</em> de fuente cuyos conteos crecen con la profundidad según una pendiente declarada.\n\nLa clase es un modelo didáctico, una ley de potencias con pendiente declarada, no una población real; todo número es un modelo con los límites que el panel enumera. El panel tiene tres clases, con pendientes de 0,4, 0,6 y 1,0 dex por magnitud: pondrás cada una por turno.',
    },
    {
      title: '¿Cuál encuentra más?',
      body: 'Una clase de fuente cuyos conteos crecen <em>con fuerza</em> con la profundidad: por cada magnitud más débil, unas diez veces más fuentes (una pendiente de 1,0 dex por magnitud). Las mismas diez noches se gastan en exposiciones largas sobre un área pequeña o en cortas sobre un área grande. El panel no se muestra en este paso: decide primero.',
      prompt: '¿Qué estrategia encuentra más de esta clase?',
      options: [
        'Profundo: las exposiciones largas, porque cada magnitud extra trae tantas fuentes más que compensa el área cedida',
        'Ancho: las exposiciones cortas, porque más cielo es siempre mejor que más profundidad',
        'Encuentran lo mismo, porque el tiempo de telescopio es el mismo',
        'No se puede decir sin conocer el telescopio',
      ],
      hints: [
        '¿Qué cede una exposición más larga y qué gana? Pesa lo uno contra lo otro para una clase cuyos conteos suben con fuerza.',
      ],
      because:
        'Las exposiciones largas ceden área, pero ganan profundidad, y en una clase empinada cada magnitud de profundidad multiplica por unas diez las fuentes por grado cuadrado. Aquí la ganancia supera la pérdida: gana lo profundo.',
    },
    {
      title: '¿Llega la clase euclídea al extremo?',
      body: 'Ahora una clase con la pendiente que dan las fuentes repartidas por igual en el espacio, 0,6 dex por magnitud, más plana que la empinada. El control de exposición va de 3 segundos a unos 3.000 segundos. El panel no se muestra en este paso: decide primero.',
      prompt:
        'La exposición que encuentra más fuentes de esta clase estará&hellip;',
      options: [
        'Dentro del control: alguna exposición menor que la más larga encuentra más',
        'En el extremo largo del control, como en la clase empinada',
        'En el extremo corto del control',
        'En ninguna parte: el número encontrado no cambia con la exposición',
      ],
      hints: [
        'Una clase más plana gana menos con cada magnitud extra que la empinada. ¿Qué pasa con el equilibrio entre área y profundidad?',
      ],
      because:
        'El equilibrio vuelve hacia el área: en una clase más plana las fuentes que se ganan yendo más profundo ya no compensan el área cedida a partir de cierta exposición, así que se encuentran más fuentes con una exposición dentro del control.',
    },
    {
      title: 'Una clase con la pendiente euclídea',
      body: 'Pon <strong>Clase de fuente</strong> en la euclídea (0,6 dex por magnitud) y pulsa <strong>Tomar la lectura</strong> junto a la exposición que encuentra más fuentes, la fila <em>Mejor exposición</em>. ¿Está dentro del control o en su extremo?',
      fields: [{ label: 'La exposición que encuentra más fuentes' }],
    },
    {
      title: 'Una clase con pendiente plana',
      body: 'Pon <strong>Clase de fuente</strong> en la aplanada (0,4 dex por magnitud) y toma la exposición que encuentra más fuentes. ¿Dentro del control o en su extremo?',
      fields: [{ label: 'La exposición que encuentra más fuentes' }],
    },
    {
      title: 'Una clase con pendiente empinada',
      body: 'Pon <strong>Clase de fuente</strong> en la empinada (1,0 dex por magnitud), la clase de la predicción, y toma la exposición que encuentra más fuentes. ¿Hay una mejor exposición dentro del control, o llega al extremo?',
      fields: [{ label: 'La exposición que encuentra más fuentes' }],
    },
    {
      title: '¿Dónde llega al extremo la mejor exposición?',
      body: 'Tienes la mejor exposición de tres clases: 84 s con 0,4, 335 s con 0,6 y el extremo del control con 1,0. El panel no tiene ninguna clase entre 0,6 y 1,0, así que no puede situar el cambio con más precisión que las dos clases de uno y otro lado.',
      prompt:
        '¿Qué puedes inferir de tus tres lecturas sobre la pendiente a partir de la cual la mejor exposición deja de estar dentro del control?',
      options: [
        'Está entre 0,6 y 1,0: la clase euclídea aún tiene una mejor exposición dentro del control y la empinada no',
        'Está entre 0,4 y 0,6, donde la mejor exposición pasa de 84 s a 335 s',
        'Es exactamente 0,6, la pendiente euclídea',
        'Está por encima de 1,0: todas las clases tienen una mejor exposición dentro del control',
      ],
      misconceptions: [
        {
          say: 'La mejor exposición sí crece de 84 s a 335 s, pero las dos están dentro del control. El cambio que acotas es de dentro al extremo, y solo la clase más empinada está en el extremo.',
        },
        {
          say: 'La clase euclídea aún tiene una mejor exposición dentro del control (unos 335 s), así que el cambio llega con una pendiente más empinada que 0,6.',
        },
        {
          say: 'La clase empinada, 1,0, llegó al extremo del control, así que el cambio ya ocurrió en 1,0 o por debajo.',
        },
      ],
      hints: [
        '¿Cuál de tus tres clases tiene su mejor exposición en el extremo del control, y cuál es la más empinada que no?',
      ],
      because:
        'La mejor exposición está dentro del control con 0,4 y 0,6 y en el extremo con 1,0, así que el cambio está entre 0,6 y 1,0. Tres clases pueden acotarlo pero no situarlo; el paso siguiente dice dónde lo pone un cálculo.',
    },
    {
      title: '¿Qué lo decide?',
      body: 'Un cálculo limitado por el cielo da las fuentes encontradas como la exposición elevada a 1,25 veces la pendiente, menos 1: la profundidad gana 1,25 magnitudes por década de exposición y el área cae como uno entre la exposición. Esa potencia es cero donde 1,25 veces la pendiente vale 1, una pendiente de 0,8. El panel no midió 0,8; es un resultado del cálculo, y tu cota entre 0,6 y 1,0 es coherente con él.',
      prompt: '¿Qué propiedad de la clase decide entre profundo y ancho?',
      options: [
        'Con qué rapidez crecen sus conteos con la profundidad: por el cálculo, gana lo profundo solo por encima de 0,8 dex por magnitud, un valor que tu cota contiene pero que no leíste en el panel',
        'Qué tan brillante es su fuente más brillante',
        'Qué tan grande es el telescopio',
        'Cuántas noches hay',
      ],
      misconceptions: [
        {
          say: 'El telescopio fija hasta dónde llega una exposición; los conteos de la clase fijan si esa profundidad compensa.',
        },
      ],
      hints: ['Compara 1,25 veces la pendiente con 1.'],
      because:
        'Los conteos encontrados van como la exposición elevada a 1,25 veces la pendiente menos 1, limitados por el cielo. Eso es positivo (gana lo profundo) por encima de una pendiente de 0,8 y negativo (gana lo ancho) por debajo, donde 1,25 por 0,8 menos 1 es cero. La cota del panel, de 0,6 a 1,0, contiene 0,8.',
    },
    {
      title: 'Una regla con límites',
      body: 'Por el cálculo, gana lo profundo donde los conteos crecen más rápido que 0,8 dex por magnitud, y lo ancho donde crecen más despacio: las galaxias débiles reales se aplanan por debajo de eso, y por eso dominan los censos anchos. Los conteos aquí son solo de Poisson (sin agrupamiento), las clases son leyes de potencias declaradas y el tiempo es una fracción despejada supuesta. Un censo real pondría a prueba la regla con sus propios conteos.',
    },
  ],
};

export const DEEP_OR_WIDE_DEEPER_ES = {
  steps: [
    {
      title: 'El exponente desde el panel',
      body: 'Elige la clase empinada (1,0 dex por magnitud) y toma el número de <em>fuentes encontradas</em> con una exposición de 1000 s, y luego con 3162 s, la más larga del control. La página da después la potencia p en encontradas &prop; exposición<sup>p</sup> entre las dos exposiciones.',
      decides:
        'Qué dos exposiciones comparar, y si un número medido en un intervalo corto de exposición debe coincidir con un cálculo límite.',
      fields: [
        { label: 'Fuentes encontradas con 1000 s' },
        { label: 'Fuentes encontradas con 3162 s' },
        { label: 'La potencia p entre 1000 s y 3162 s' },
      ],
    },
    {
      title: 'El exponente que da el cálculo',
      body: 'Mediste una potencia de unos 0,34 en las exposiciones más largas. Limitada por el cielo, la profundidad gana 1,25 magnitudes por década de exposición y el área cae como uno entre la exposición; el cálculo da su propia potencia.',
      prompt:
        'Para una clase con pendiente 1,0, las fuentes encontradas van como la exposición elevada a p. ¿Cuánto vale p según el cálculo?',
      misconceptions: [
        {
          say: 'Eso es 1,25 veces la pendiente, la potencia con que crecen los conteos por grado cuadrado. El área observada cae como uno entre la exposición, lo que resta uno a la potencia.',
        },
        {
          say: 'El signo es el contrario: con una pendiente de 1,0 las fuentes encontradas crecen con la exposición (gana lo profundo), así que la potencia es positiva.',
        },
      ],
      hints: [
        '¿Qué dos potencias de la exposición se multiplican: una para la profundidad y otra para el área?',
      ],
      because:
        'Los conteos por grado cuadrado van como la exposición elevada a 1,25 veces la pendiente, y el área como la exposición a menos uno: 1,25 - 1 = 0,25. Tu 0,34 medido es mayor: el panel conserva términos que el cálculo omite (el tiempo muerto de cada imagen, el ruido de lectura de la cámara y el ruido propio de la fuente), así que en este intervalo de exposición su potencia queda por encima del límite que da el cálculo.',
    },
    {
      title: '¿Encuentra la regla la mejor exposición?',
      body: 'Para la clase aplanada (pendiente 0,4) el panel da tanto la exposición que encuentra más fuentes como la estimación de la regla limitada por el cielo, 1,25 veces la pendiente entre uno menos eso, por el tiempo muerto. Lee ambas.',
      fields: [
        { label: 'Mejor exposición encontrada' },
        { label: 'La regla limitada por el cielo da' },
      ],
    },
    {
      title: 'Profundidad frente a contaminación',
      body: 'Bajar el umbral de detección encuentra fuentes más débiles, pero los picos de ruido también lo superan. Para la clase empinada en el telescopio de un metro, 31,6 s por visita, diez noches, a <strong>3 sigma</strong>: lee la profundidad y la parte de las detecciones que son reales.',
      fields: [
        { label: 'Profundidad en el umbral' },
        { label: 'Fiabilidad, la parte real de las detecciones' },
      ],
    },
    {
      title: 'Lo que cuesta un umbral',
      body: 'A 3 sigma el censo es media magnitud más profundo y encuentra muchas más fuentes, con una de cada diez falsa.',
      prompt: 'Para una clase rara, ¿qué le pasa a la fiabilidad a 3 sigma?',
      options: [
        'Cae mucho más: los falsos positivos no dependen de la clase, así que ahogan a una clase rara',
        'Se mantiene igual, porque la tasa de falsos es propia del umbral solo para las fuentes reales',
        'Sube, porque una clase rara es más fácil de distinguir',
        'No se puede decir',
      ],
      hints: [
        'Los falsos positivos por grado cuadrado dependen del ruido y del umbral, no de la clase.',
      ],
      because:
        'El número de detecciones falsas por grado cuadrado es la cola del ruido sobre el umbral por el número de elementos independientes: no depende de cuántas fuentes reales haya, así que cuantas menos haya, mayor es la parte falsa. Para una clase rara a 3 sigma puede superar la mitad.',
    },
  ],
};

export const TWO_TELESCOPES_ES = {
  title: 'Dos telescopios, una pregunta',
  subtitle:
    'La misma profundidad sobre la misma área con un telescopio de un metro y uno de 8,4 metros: cuánto más tarda el pequeño, y por qué',
  objectives: [
    'Elegir un objetivo, una profundidad y un área, y decir cuál de un telescopio de un metro y uno de 8,4 metros termina primero y por qué factor',
    'Decir que dos cosas lo fijan: la luz que reúne cada apuntado (profundidad) y el campo que cubre (área)',
    'Decir si algún objetivo del intervalo del panel favorece al telescopio de un metro, y qué limita lo cerca que llega la carrera',
  ],
  steps: [
    {
      title: 'Un objetivo, dos telescopios',
      body: 'Un objetivo es una profundidad que alcanzar y un área que cubrir. Elegirás uno y preguntarás cuál de dos instalaciones lo termina primero: el Las Cumbres de 1,0 m y Rubin (8,4 m). El panel da, para cada instalación, las visitas que debe apilar en cada apuntado para alcanzar la profundidad, los apuntados para cubrir el área y las horas, con 100 s por visita; su rendimiento es un valor supuesto y el campo, la escala de píxel y el tiempo muerto vienen de la tabla citada.\n\nCuánto cielo cubre cada telescopio por segundo es el tema de Qué instrumento para qué pregunta; aquí la pregunta es qué le hace un objetivo a la carrera.',
    },
    {
      title: '¿Quién termina primero?',
      body: 'Cada instalación toma 100 s por visita. Vas a elegir un objetivo: una profundidad entre la magnitud 18 y la 27, y un área desde una décima de grado cuadrado hasta decenas de miles. El panel no se muestra en este paso: decide primero.',
      prompt:
        '¿Qué instalación terminará primero, entre los objetivos que puedes elegir?',
      options: [
        'La de 1,0 m en los objetivos pequeños, poco profundos y de área pequeña, y Rubin en los grandes',
        'Rubin en todos los objetivos que puedes elegir, por un factor que depende del objetivo',
        'La de 1,0 m en todos: no necesita apilar visitas',
        'Ninguna: tardan lo mismo sea cual sea el objetivo',
      ],
      hints: [
        'Piensa en el objetivo más pequeño que puedes elegir. ¿Cuántas visitas y cuántos apuntados necesita cada instalación?',
      ],
      because:
        'Incluso para el objetivo más pequeño cada instalación necesita una visita en un apuntado, y la visita de Rubin es más corta en total. En objetivos mayores Rubin necesita además menos visitas (su espejo alcanza antes la profundidad) y muchos menos apuntados (su campo cubre más cielo). El factor cambia con el objetivo; el ganador no.',
    },
    {
      title: 'Elige un objetivo y toma las horas',
      body: 'Elige un objetivo propio con <strong>Profundidad del objetivo</strong> y <strong>Área del objetivo</strong>, dejando la exposición en 100 s. Pulsa <strong>Tomar la lectura</strong> junto a las horas que necesita cada instalación: la fila <em>Primera</em> para la de 1,0 m y la fila <em>Segunda</em> para Rubin. La página da después cuántas veces tarda Rubin lo que la de 1,0 m.',
      decides: 'Qué objetivo poner: cuán profundo y cuán grande.',
      fields: [
        { label: 'Horas de la de 1,0 m (primera)' },
        { label: 'Horas de Rubin (segunda)' },
        { label: 'Rubin tarda este número de veces lo que la de 1,0 m' },
      ],
    },
    {
      title: '¿Por qué tanto?',
      body: 'En los objetivos que probaste, Rubin tardó una pequeña fracción del tiempo de la de 1,0 m.',
      prompt: '¿Qué dos ventajas del telescopio grande se combinan para darlo?',
      options: [
        'Su espejo mayor alcanza la profundidad con menos visitas (profundidad por apuntado), y su campo más ancho necesita muchos menos apuntados (área por apuntado)',
        'Solo su espejo: el campo no importa',
        'Solo su campo: el espejo no importa',
        'Su sitio más alto: el cielo es el mismo para ambos',
      ],
      hints: [
        'Cuenta las visitas y los apuntados que necesita cada instalación.',
      ],
      because:
        'El tiempo es los apuntados por las visitas por el coste de una visita. Para un objetivo de magnitud 23 sobre 10 grados cuadrados, la de 1,0 m necesita dos visitas en cada uno de 52 apuntados y Rubin una visita en cada uno de dos: 26 veces menos apuntados y un apilado menor, así que el tiempo cae unas 65 veces. Tu propio objetivo da otros números a partir de los mismos dos factores.',
    },
    {
      title: 'Límites de la comparación',
      body: 'Ambas instalaciones toman la misma exposición por visita y el mismo umbral de detección, con un rendimiento supuesto de 0,5 y la misma fracción despejada; los apuntados no se solapan. Otra exposición cambia la respuesta: un telescopio pequeño con una exposición más larga desperdicia menos tiempo en tiempo muerto. El cociente es un modelo para una conversación de planificación, no un pronóstico.',
    },
  ],
};

export const TWO_TELESCOPES_DEEPER_ES = {
  steps: [
    {
      title: 'La carrera más ajustada que encuentres',
      body: '¿Algún objetivo favorece a la de 1,0 m? Búscalo: cambia la profundidad del objetivo, el área del objetivo y la exposición, y toma la fila <em>Cociente</em> de la carrera más ajustada que encuentres, un cociente lo más cercano a 1 que logres.',
      decides:
        'Qué objetivo y qué exposición probar, y cuándo el cociente deja de acercarse a 1.',
      fields: [{ label: 'El cociente más cercano a 1 que encontraste' }],
    },
    {
      title: 'Una exposición fija',
      body: 'Ambas instalaciones toman 100 s por visita.',
      prompt:
        '¿Por qué una exposición distinta puede cambiar qué instalación parece mejor?',
      options: [
        'Cada visita cuesta un tiempo muerto que la exposición no cambia, así que una exposición corta desperdicia una parte mayor en una instalación de tiempo muerto largo, y una exposición más profunda de lo que pide el objetivo desperdicia tiempo',
        'La exposición no importa: solo el espejo y el campo',
        'Una exposición más larga favorece siempre al telescopio mayor',
        'El detector se satura a los 100 s',
      ],
      hints: [
        'Compara los 28 s de tiempo muerto del telescopio de un metro con su visita de 100 s.',
      ],
      because:
        'El tiempo por apuntado es las visitas por (exposición más tiempo muerto); una exposición mucho más corta o más profunda de lo que pide el objetivo cambia esa mezcla. La comparación es función de la exposición.',
    },
  ],
};

export const PROPOSE_AN_OBSERVATION_ES = {
  title: 'Propón una observación',
  subtitle:
    'Diseña un censo para un objetivo declarado, predice qué encontrará, compruébalo con el modelo y justifica el plan: muchos planes son correctos',
  objectives: [
    'Elegir una instalación, exposición, visitas, noches y umbral que cumplan una profundidad, un área y una fiabilidad declaradas, y decir qué encontrará el plan antes de comprobarlo',
    'Justificar la elección por lo que cede, y nombrar una alternativa que también cumpla el objetivo',
    'Decir qué deja fuera el modelo (agrupamiento, una población real, el tiempo) y qué le hace al intervalo del conteo',
  ],
  steps: [
    {
      title: 'El encargo',
      body: 'Tienes <strong>diez noches</strong>. Encuentra fuentes de la <em>clase aplanada</em> (conteos que crecen 0,4 dex por magnitud) hasta una profundidad de <strong>magnitud 22,5</strong>, sobre al menos <strong>100 grados cuadrados</strong>, con al menos un <strong>95 por ciento</strong> de las detecciones reales. Hay tres instalaciones: los telescopios Las Cumbres de 0,35 m y de 1,0 m y Rubin. Explora con el panel y propón después un plan.\n\nNo hay un único plan correcto. Se comprueba si tu plan cumple el objetivo y si lo que dices que alcanza coincide con él.',
    },
    {
      title: 'Escribe tu plan',
      body: 'A partir de lo que exploraste, escribe tu plan: la instalación, la exposición, las visitas apiladas, las noches (como máximo 10) y el umbral de detección. El panel no se muestra en este paso. Los pasos siguientes preguntan qué esperas que alcance el plan y luego lo muestran.',
      decides:
        'Qué instalación, exposición, apilado, noches y umbral comprometer.',
      fields: [
        {
          label:
            'Instalación, contada desde 1: 1 LCO 0,35 m, 2 LCO 1,0 m, 3 Rubin 8,4 m',
        },
        { label: 'Exposición por visita' },
        { label: 'Visitas apiladas' },
        { label: 'Noches' },
        { label: 'Umbral de detección (en sigma)' },
      ],
    },
    {
      title: '¿Qué profundidad alcanzará?',
      body: 'La profundidad de un plan es la magnitud a la que se encuentra la mitad de las fuentes. El panel no se muestra en este paso.\n\nDa un intervalo en el que apostarías que cae la profundidad de tu plan.',
      unit: 'mag',
      prompt: 'La profundidad que alcanza mi plan estará entre',
    },
    {
      title: '¿Cuántas fuentes por grado cuadrado?',
      body: 'Las fuentes que encuentra un plan por grado cuadrado dependen de su profundidad y de su umbral. El panel no se muestra en este paso.\n\nDa un intervalo en el que apostarías que cae el número encontrado por grado cuadrado.',
      unit: 'fuentes por grado cuadrado',
      prompt: 'Las fuentes encontradas por grado cuadrado estarán entre',
    },
    {
      title: 'Lo que dice el modelo que alcanza tu plan',
      body: 'Pon el panel en el plan que escribiste: <strong>Instalación</strong>, <strong>Exposición</strong>, <strong>Visitas</strong>, <strong>Noches</strong> y <strong>Umbral</strong>. Pulsa <strong>Tomar la lectura</strong> junto a la profundidad y a las fuentes encontradas por grado cuadrado.',
      fields: [
        { label: 'Profundidad que da el panel', unit: 'mag' },
        {
          label: 'Fuentes por grado cuadrado que da el panel',
          unit: 'fuentes por grado cuadrado',
        },
      ],
    },
    {
      title: '¿Cayó la profundidad en tu intervalo?',
      body: 'Tu intervalo para la profundidad está junto a lo que dio el panel.',
      compare:
        'Pon tu intervalo junto a la profundidad del panel: ¿cayó dentro y, si no, de qué lado?',
      prompt:
        'Di en una frase qué dejaste fuera o contaste de más si la profundidad cayó fuera de tu intervalo, o en qué te apoyaste si cayó dentro.',
      rubric:
        'Crédito por decir si la profundidad cayó dentro del intervalo y, si no, de qué lado, y por nombrar una cosa en la que se apoyó la estimación o que omitió (la exposición y el apilado, el umbral, el seeing, que la profundidad es donde se encuentra la mitad de las fuentes). No se puntúa si la predicción estuvo cerca.',
      hints: [
        'Compara la profundidad del panel con los dos extremos de tu intervalo.',
      ],
    },
    {
      title: '¿Cayó la densidad en tu intervalo?',
      body: 'Tu intervalo para las fuentes por grado cuadrado está junto a lo que dio el panel.',
      compare:
        'Pon tu intervalo junto al número del panel: ¿cayó dentro y, si no, por qué factor se equivocó?',
      prompt:
        'Di en una frase de qué depende el número que no tuviste en cuenta, o en qué te apoyaste si cayó dentro.',
      rubric:
        'Crédito por decir si el número cayó dentro del intervalo, por qué factor se equivocó si no, y por nombrar una cosa en la que se apoyó la estimación o que omitió (la profundidad, el umbral, los conteos de la clase, las detecciones falsas). No se puntúa si la predicción estuvo cerca.',
      hints: [
        'Compara el número del panel con los dos extremos de tu intervalo, como un factor.',
      ],
    },
    {
      title: '¿Por qué este plan?',
      body: 'Un plan es un conjunto de compromisos. Di a qué renuncia el tuyo.',
      prompt:
        '¿Por qué este plan? Di a qué renunciaste y nombra un plan distinto que también habría cumplido el objetivo y por qué no lo elegiste.',
      rubric:
        'Crédito por nombrar un compromiso real (profundidad frente a área, umbral frente a falsos positivos, tiempo muerto frente a exposición), por un segundo plan que sí cumpla el objetivo (por ejemplo otra instalación) y por decir qué deja fuera el modelo (agrupamiento, una población real, el tiempo). Cualquier plan que la pantalla aceptó es una respuesta válida; no califique la elección, califique el razonamiento.',
      rubricCriteria: [
        {
          name: 'El plan cumple el objetivo',
          levels: [
            {
              label: 'Completo',
              text: 'El plan propuesto fue aceptado: viable y coherente.',
            },
            {
              label: 'Aún no',
              text: 'El plan no fue aceptado, o no se introdujo ninguno.',
            },
          ],
        },
        {
          name: 'Nombra el compromiso',
          levels: [
            {
              label: 'Completo',
              text: 'Dice a qué renuncia el plan y por qué valió la pena.',
            },
            { label: 'Aún no', text: 'Repite el plan sin un compromiso.' },
          ],
        },
        {
          name: 'Un plan válido distinto',
          levels: [
            {
              label: 'Completo',
              text: 'Nombra una alternativa que también cumple el objetivo.',
            },
            {
              label: 'Aún no',
              text: 'No nombra ninguna, o una que no cumple el objetivo.',
            },
          ],
        },
        {
          name: 'Lo que deja fuera el modelo',
          levels: [
            {
              label: 'Completo',
              text: 'Dice qué no incluye el intervalo del conteo (agrupamiento, una población real, el tiempo).',
            },
            {
              label: 'Aún no',
              text: 'Trata el intervalo como toda la incertidumbre.',
            },
          ],
        },
      ],
      hints: [
        'Dos planes en instalaciones distintas pueden cumplir este objetivo.',
      ],
    },
    {
      title: 'Muchos planes, un objetivo',
      body: 'Instalaciones, exposiciones y apilados distintos pueden cumplir este objetivo; un umbral más bajo profundiza cada uno pero puede incumplir la fiabilidad. La pantalla juzga la viabilidad y la coherencia, nunca una respuesta única. El intervalo del conteo es solo de Poisson: un censo real dispersa más, por el agrupamiento y porque la población real difiere de una clase declarada.',
    },
  ],
};

export const PROPOSE_AN_OBSERVATION_DEEPER_ES = {
  steps: [
    {
      title: 'Un segundo plan',
      body: 'Propón ahora un segundo plan que también cumpla el objetivo, en una instalación distinta de la primera. Pruébalo en el panel antes de escribirlo.',
      decides: 'Qué instalación distinta, y qué exposición y apilado necesita.',
      fields: [
        {
          label:
            'Instalación, contada desde 1: 1 LCO 0,35 m, 2 LCO 1,0 m, 3 Rubin 8,4 m',
        },
        { label: 'Exposición por visita' },
        { label: 'Visitas apiladas' },
        { label: 'Noches' },
        { label: 'Umbral de detección (en sigma)' },
        { label: 'Profundidad que alcanza tu plan (se encuentra la mitad)' },
        { label: 'Fuentes que encuentra tu plan por grado cuadrado' },
      ],
    },
    {
      title: 'Compara tus dos planes y cede algo',
      body: 'Ambos planes cumplen el objetivo. En el panel, toma el mejor de los dos y baja su <strong>Umbral</strong> un sigma: alcanza más profundidad y una parte mayor de sus detecciones es falsa. Lee qué gana en profundidad y qué cuesta en fiabilidad.',
      decides:
        'Qué plan defender, y cuánta fiabilidad ceder por profundidad, si alguna.',
      prompt:
        '¿Cuál de tus planes propondrías a un comité de asignación de tiempo, qué gana y qué pierde al bajar el umbral y qué te haría cambiar de opinión?',
      rubric:
        'Crédito por elegir con un criterio declarado (robustez frente al tiempo, tiempo usado, margen sobre la profundidad, fiabilidad), por decir tanto la profundidad que se gana como la fiabilidad que se pierde al bajar el umbral y por nombrar algo que cambiaría la elección. Ningún plan es la respuesta.',
    },
    {
      title: 'Lo que pierde el intervalo',
      body: 'El panel da un conteo con un intervalo de Poisson.',
      prompt:
        '¿Qué efecto hace que el conteo de un censo real disperse más que ese intervalo?',
      options: [
        'El agrupamiento y la varianza cósmica: las fuentes no se reparten de forma independiente, así que el conteo en un campo varía más que Poisson',
        'La forma del espejo del telescopio',
        'El tiempo de exposición',
        'El número de visitas',
      ],
      hints: ['Piensa en qué supone Poisson sobre dónde están las fuentes.'],
      because:
        'Un conteo de Poisson supone que las fuentes caen de forma independiente. Las fuentes reales se agrupan, así que la varianza entre campos es mayor, y un censo debe dar su intervalo con eso incluido.',
    },
  ],
};

// ---- instructor content ---------------------------------------------------------------------

const GUIDE = (
  topic,
  overview,
  difficulty,
  placement,
  concepts,
  misconceptions,
  notes,
  discussion,
  extensions
) => ({
  topic,
  difficulty,
  placement,
  overview,
  priorKnowledge: [
    'Magnitudes as a logarithmic brightness scale, fainter being a larger number',
    'That a longer exposure reaches fainter sources',
    'A telescope’s collecting area and field of view',
  ],
  keyConcepts: concepts,
  features: [
    {
      name: 'The survey panels (survey-design-tradeoff, survey-design-plan and survey-design-compare)',
      text: 'The area surveyed and the sources found against the exposure, a plan’s depth, area, detections and false positives with a verdict, and the time two facilities need for one goal. Every number is the survey kernel’s over a cited instrument table with a supplied throughput.',
    },
    {
      name: 'Depth',
      text: 'Each investigation has deeper steps (quantitative and advanced) that add a rule, its limits and the contamination of a threshold.',
    },
    {
      name: 'Teaching models, stated',
      text: 'The classes of source are power laws with a stated slope, not real populations; every patch is synthetic; the counts are Poisson only.',
    },
  ],
  misconceptions,
  teachingNotes: notes,
  discussion,
  extensions,
  modelNotes:
    'js/kernels/survey/ (depth, counts, completeness, false positives, plan, trade-off), js/instruments/survey.js over the instrument library and the exposure calculator, js/surveyDesignField.js, SURVEY_DESIGN.md.',
});

const CONTENT = {
  'deep-or-wide': GUIDE(
    'Depth against area at fixed time: for a class of source whose counts rise by a stated slope, long exposures over a small area or short ones over a large area find more, and the slope against 0.8 dex a magnitude decides it; a lower threshold buys depth and false positives',
    'Students predict which strategy finds more of a steeply rising class, read the exposure that finds most sources for a flattened (about 84 s), a Euclidean (about 335 s) and a steep class (the longest slider value), bracket the change between 0.6 and 1.0, and say what decides it (the sky-limited calculation puts the break at 0.8, a result the panel does not measure); in the deeper steps they measure the exponent from the panel against the calculation’s, see that the sky-limited rule undershoots the best exposure, and read what a 3 sigma threshold costs in reliability.',
    'Introductory (two predictions, three readings, the bracket and the rule); majors (the exponent and why the rule undershoots); advanced (a threshold’s depth against its false positives)',
    'In a survey course after magnitudes and telescopes, or in an observing unit before survey design; the capstone, Propose an Observation, follows.',
    [
      {
        heading: 'The slope of the counts decides it',
        body: 'Sky-limited, the depth gains 1.25 magnitude a decade of exposure; counts per square degree rise as the exposure to 1.25 times the slope; the area falls as one over the exposure. Deep wins only above a slope of 0.8 dex a magnitude.',
      },
      {
        heading: 'A rule is a limit',
        body: 'The rule ignores the source’s own noise and the read noise, which make depth rise faster at short exposures: the best exposure found is larger than the rule’s (84 s against 33 s for the flattened class, 335 against 99 for the Euclidean).',
      },
      {
        heading: 'A threshold has a price',
        body: 'False positives per square degree depend on the noise and the threshold, not on the class; a lower threshold is deeper and less reliable, and for a rare class the false share can exceed half.',
      },
    ],
    [
      {
        claim: 'More sky is always better than more depth.',
        response:
          'Only for a class whose counts rise more slowly than 0.8 dex a magnitude; for a steep class deep wins.',
      },
      {
        claim: 'A bigger telescope decides the strategy.',
        response:
          'It sets how deep an exposure goes; the class’s counts set whether that depth pays.',
      },
      {
        claim:
          'A 3 sigma detection is as good as a 5 sigma one with more sources.',
        response:
          'It finds more, and a share of them are noise; the panel reports the share.',
      },
      {
        claim: 'The best exposure is the longest one the nights allow.',
        response:
          'Too long and the area falls faster than the depth pays; too short and the overhead of each frame is the largest cost. The best exposure is in between, and where depends on the slope.',
      },
    ],
    [
      'The classes are stated power laws (teaching models): the Euclidean slope 0.6 is derived for sources uniform in a Euclidean volume; the others are stated, with no claim about a real population.',
      'The best exposure is read from a grid of 41 exposures (0.075 dex apart), so it is good to about 20 percent.',
      'Inherited limits: Poisson counts, Gaussian noise, an assumed 0.6 clear fraction, no clustering, no Moon, a supplied throughput.',
      'The comparison is of the sources found, not of their usefulness: a science case that needs a large area or a faint tail would choose by that, and the panel does not.',
    ],
    [
      'Real faint galaxies have a counts slope that flattens below 0.4: what does the rule say about deep fields?',
      'A time-allocation committee asks for the survey with the most sources: what question do you ask before answering?',
      'Which science case would choose the wide survey even though the deep one finds more sources?',
    ],
    [
      'Use the plan panel to find the exposure at which the 5 sigma reliability for the steep class first drops below 99 percent at a 3.5 sigma threshold.',
      'Compare the best exposure for the same class on the 0.35 m telescope and on Rubin: does the slope still decide it?',
    ]
  ),
  'two-telescopes-one-question': GUIDE(
    'Instrument comparison for a goal the student chooses: a one-meter telescope and an 8.4-meter one; Rubin finishes first for every goal in the panel’s range (a goal of 23rd magnitude over 10 square degrees gives about 1 in 65), by a factor with two sources, the depth each pointing reaches and the sky each pointing covers',
    'Students predict who finishes first, choose a goal of their own and take the hours each facility needs from the panel (the page gives the ratio), say which two advantages combine, and in the deeper steps look for the closest race (about 0.80, where each facility needs one visit in one pointing; no goal favors the one-meter telescope) and see that the comparison depends on the exposure chosen.',
    'Introductory (the prediction, the goal and the reading); majors (the closest race); advanced (the fixed-exposure caveat)',
    'In an observing or instrumentation unit, after Deep or Wide?; before the capstone.',
    [
      {
        heading: 'Two advantages, one ratio',
        body: 'The time is the pointings times the visits times the cost of a visit. The large telescope needs fewer visits (it is deeper per pointing) and far fewer pointings (it covers more sky): the factors multiply.',
      },
      {
        heading: 'The rule of thumb is a limit',
        body: 'Sky-limited, the time to a depth scales as the seeing squared over the collecting power; the panel shows it beside the full calculation, which includes the field, the overhead and whole pointings.',
      },
      {
        heading: 'The answer depends on the exposure',
        body: 'The comparison fixes one exposure per visit for both; an exposure far from what each needs wastes time in overhead or in depth.',
      },
    ],
    [
      {
        claim: 'The larger mirror alone explains the difference.',
        response:
          'The field of view is a factor of about 50; both advantages multiply.',
      },
      {
        claim: 'The ratio is a property of the telescopes.',
        response:
          'It is a property of the telescopes and the goal and the exposure.',
      },
      {
        claim: 'Eight times the diameter means eight times faster.',
        response:
          'The collecting area grows as the square of the diameter (64), and the seeing and the pixel scale change the depth too; the panel gives the full ratio.',
      },
      {
        claim: 'The rule of thumb and the panel should agree exactly.',
        response:
          'The rule is the sky-limited limit; the panel also pays the source’s noise, the read noise and the whole pointings, so they differ by a few percent.',
      },
    ],
    [
      'The facilities are from the instrument library (a cited table of the field, pixel scale and cycle time); the throughput (0.5), the dark current and a 5 s slew are supplied.',
      'Pointings do not overlap and are whole numbers, which is why the ratio of pointings (26) differs from the ratio of fields (49).',
      'Inherited limits: one exposure for both, Poisson counts are not used here, a stated clear fraction.',
      'The time is the telescope time only: access, scheduling and the cost of a night are not in it, and they are what a committee compares.',
    ],
    [
      'When would a small telescope with a wide field be the better choice?',
      'What would you ask of each facility’s time-allocation process before using this ratio?',
      'Why is the ratio of pointings (26) not the ratio of the fields (49)?',
    ],
    [
      'Change the exposure for the one-meter telescope to 3 s and read the ratio again.',
      'Choose a goal that the small telescope reaches in fewer hours and say why.',
    ]
  ),
  'propose-an-observation': GUIDE(
    'A capstone in survey design: choose a facility, an exposure, visits, nights and a threshold for a stated depth, area and reliability, predict what the plan reaches, and justify it; many plans meet the goal and the screen judges feasibility and consistency, never one plan',
    'Students explore the panel, write a plan with the panel hidden (no plan is pre-filled), give a range for the depth and for the sources per square degree it reaches, then set the panel to their plan, take the two readings and set them beside their ranges; the screen accepts the plan when the survey kernel finds it feasible for the goal. A written justification is marked with the rubric criteria; deeper steps ask for a second plan and the limits of the interval.',
    'Upper-level (the capstone is open-ended; the key states the rule, not a plan)',
    'As the closing task of an observing unit, after Deep or Wide? and Two Telescopes, One Question.',
    [
      {
        heading: 'Feasibility and consistency',
        body: 'A plan is feasible when it reaches the goal depth, covers the goal area, does not saturate and keeps the reliability; the student’s ranges for the depth and the density are then set beside what the kernel gives, and a second plan (deeper steps) is checked for consistency within 0.15 mag and 10 percent.',
      },
      {
        heading: 'Many plans are right',
        body: 'Different facilities, exposures and stacks meet the goal (the one-meter telescope at about 60 s, Rubin at about 30 s and the 0.35 m telescope at about 1000 s all do, and the student is not told so); a 3 sigma threshold fails the reliability for each.',
      },
      {
        heading: 'The interval is Poisson only',
        body: 'The count’s interval does not include clustering, cosmic variance or the real population differing from a stated class.',
      },
    ],
    [
      {
        claim: 'There is one correct plan.',
        response:
          'The screen accepts any plan that is feasible and consistent; the marks are for the reasoning in the justification.',
      },
      {
        claim: 'The Poisson interval is the whole uncertainty.',
        response: 'It is a lower bound: a real survey scatters more.',
      },
      {
        claim:
          'A plan that meets the goal on paper will meet it at the telescope.',
        response:
          'The plan assumes a clear fraction, a supplied throughput and a stated count model; the weather and the real population are the first things to differ.',
      },
      {
        claim: 'Reliability only matters for a rare class.',
        response:
          'False positives are set by the noise and the threshold, so every class has them; a rare class makes them a larger share of what is found.',
      },
    ],
    [
      'The class is a teaching model; every number is the model’s with the limits the panel lists.',
      'Mark the justification with the four criteria (correctness, reasoning, a second plan, uncertainty): the correctness criterion is whether the screen accepted a plan.',
      'The student’s numbers are checked against the kernel, so a plan copied from a neighbor with different numbers is flagged.',
      'Two different valid plans make a good board exercise: ask which uses the nights better and which is more robust to the assumptions.',
    ],
    [
      'Which of the plans on the board would you fund and why?',
      'What would change your plan if the weather were worse than assumed?',
      'What does the Poisson interval of your plan leave out?',
    ],
    [
      'Change the goal to 23 mag and see which plans survive.',
      'Write the plan for the same goal on a facility you chose and compare it with a classmate’s.',
    ]
  ),
};

const FLOW = {
  'deep-or-wide': [
    {
      from: 'two-ways-to-spend-the-nights',
      to: 'predict-deep-or-wide',
      text: 'Two ways to spend ten nights and the prediction for a steeply rising class, before the panel shows it.',
    },
    {
      from: 'euclid-best',
      to: 'steep-class',
      text: 'The best exposure for the flattened class (about 84 s), the Euclidean class (about 335 s) and the steep class (the longest).',
    },
    {
      from: 'bracket-the-break',
      to: 'what-decides-the-break',
      text: 'The three readings bracket the change between 0.6 and 1.0; the calculation puts it at 0.8, which the panel did not measure.',
    },
    {
      from: 'the-rule-and-its-limits',
      to: 'the-rule-and-its-limits',
      text: 'The rule, and what the model leaves out.',
    },
  ],
  'two-telescopes-one-question': [
    {
      from: 'one-goal-two-telescopes',
      to: 'predict-who-finishes-first',
      text: 'What a goal is, the two facilities and the prediction of who finishes first.',
    },
    {
      from: 'choose-a-goal',
      to: 'choose-a-goal',
      text: 'A goal of the student’s own, the hours each facility needs and the ratio; Rubin finishes first.',
    },
    {
      from: 'why-so-much',
      to: 'why-so-much',
      text: 'The two advantages that multiply: depth per pointing and area per pointing.',
    },
    {
      from: 'two-limits-of-the-comparison',
      to: 'two-limits-of-the-comparison',
      text: 'The comparison is for one exposure and one threshold.',
    },
  ],
  'propose-an-observation': [
    {
      from: 'the-brief',
      to: 'the-brief',
      text: 'The goal: 22.5 mag over 100 square degrees in ten nights with 95 percent of the detections real.',
    },
    {
      from: 'write-your-plan',
      to: 'how-close-was-the-density',
      text: 'A plan, then the depth and the density the student expects, then what the panel gives beside each range.',
    },
    {
      from: 'justify-the-plan',
      to: 'justify-the-plan',
      text: 'The justification: the trade, an alternative that also meets the goal and what the model leaves out.',
    },
    {
      from: 'two-valid-plans',
      to: 'two-valid-plans',
      text: 'Many plans meet the goal; a low threshold deepens a plan but fails the reliability.',
    },
  ],
};

const EXPECTATIONS = {
  'deep-or-wide': {
    'euclid-best':
      'A best exposure of about 335 s (within 50) for the Euclidean class on the one-meter telescope in ten nights.',
    'flattened-class':
      'A best exposure of about 84 s (within 12) for the flattened class: inside the slider.',
    'steep-class':
      'The longest exposure on the slider, 3162 s (within 300), for the steep class.',
  },
  'two-telescopes-one-question': {
    'choose-a-goal':
      'Any goal the student chooses: two hours taken from the First and Second rows, with the second smaller than the first (Rubin finishing first) and not the hours of the goal the panel opened with.',
  },
  'propose-an-observation': {
    'write-your-plan':
      'Any plan the screen accepts: feasible for 22.5 mag over 100 square degrees in at most ten nights with 95 percent of the detections real. The panel then gives the depth and the density, which the student sets beside their own ranges.',
  },
};

const BANDS = {
  'deep-or-wide': { core: 'short', quantitative: 'short', advanced: 'medium' },
  'two-telescopes-one-question': {
    core: 'short',
    quantitative: 'short',
    advanced: 'short',
  },
  'propose-an-observation': {
    core: 'short',
    quantitative: 'short',
    advanced: 'medium',
  },
};

/** The guides, flows, expectations and time bands of the lessons above. */
export const INSTRUCTOR = {
  content: CONTENT,
  flow: FLOW,
  expectations: EXPECTATIONS,
  bands: BANDS,
};

/** The Spanish shadows by lesson id (what instructorLocale.js spreads). */
export const SHADOWS = {
  'deep-or-wide': DEEP_OR_WIDE_ES,
  'two-telescopes-one-question': TWO_TELESCOPES_ES,
  'propose-an-observation': PROPOSE_AN_OBSERVATION_ES,
};

/** The deeper steps by lesson id (what js/investigations/depth*.js read). */
export const DEPTH = {
  'deep-or-wide': DEEP_OR_WIDE_DEEPER,
  'two-telescopes-one-question': TWO_TELESCOPES_DEEPER,
  'propose-an-observation': PROPOSE_AN_OBSERVATION_DEEPER,
};
export const DEPTH_ES = {
  'deep-or-wide': DEEP_OR_WIDE_DEEPER_ES,
  'two-telescopes-one-question': TWO_TELESCOPES_DEEPER_ES,
  'propose-an-observation': PROPOSE_AN_OBSERVATION_DEEPER_ES,
};

/** The lessons, in catalog order (what js/data/investigations.js spreads). */
export default [DEEP_OR_WIDE, TWO_TELESCOPES, PROPOSE_AN_OBSERVATION];
