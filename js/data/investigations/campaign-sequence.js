// =============================================================================
// Planning a Transit Campaign: the lesson, its deeper steps and its Spanish words
// -----------------------------------------------------------------------------
// The lesson lived in exoplanet-sequence.js, which sits at its line ceiling; it moved here so the student's own
// marked nights and weather table fit without a ceiling being raised. exoplanet-sequence.js re-exports the four
// names below, so every loader and the instructor modules read them as before. Content, no imports: every number a
// step states is recomputed in tests/exoplanetCloseout.test.js and tests/campaignLesson.test.js from the observing-
// window planner's field (js/strategyField.js over js/instruments/strategy.js). Every step carries a `sid`.
//
// The weather is a synthetic draw from a two-state chain, never a forecast, and says so. The panel marks each
// night's window and which visits the weather took; it does not mark the planet's transits, so the student places
// them from the ephemeris the lesson states.
// =============================================================================

const near = (x, target, tolerance) =>
  Number.isFinite(x) && Math.abs(x - target) <= tolerance;

/** A step this lesson no longer has under its old id, and what took its place (`to` null: nothing did). */
const gone = (to, en, es) => ({ to, release: '3.1', was: { en, es } });

/** The night numbers in a typed list ("1, 3, 5"): whole numbers from 1 to 10, each once, in order. */
export const listedNights = text =>
  [
    ...new Set(
      String(text ?? '')
        .split(/[^0-9]+/)
        .filter(Boolean)
        .map(Number)
        .filter(n => n >= 1 && n <= 10)
    ),
  ].sort((a, b) => a - b);

/** The nights that hold a whole transit and its baseline in the window (the first, third, fifth, seventh and ninth). */
const QUALIFYING = [1, 3, 5, 7, 9];
/** The clear qualifying nights at weather draws 0 to 9, with the panel's other settings as it opens. */
const DRAWS = [3, 3, 2, 2, 4, 4, 2, 2, 4, 5];

/** The nights panel: the facility and target, ten nights, visits, weather chance, persistence and the weather draw. */
const PLAN = (values = {}) => ({
  id: 'strategy-plan',
  values: {
    site: 0,
    target: 0,
    nights: 10,
    perNight: 3,
    spacing: 1.5,
    exposure: 300,
    overhead: 60,
    pClear: 0.6,
    persistence: 0.5,
    seed: 3,
    period: 0.8,
    snr: 5,
    run: 0,
    ...values,
  },
});

export const PLANNING_A_TRANSIT_CAMPAIGN = {
  id: 'planning-a-transit-campaign',
  thumbnail: 'images/investigations/planning-a-transit-campaign.webp',
  title: 'Planning a Transit Campaign',
  subtitle:
    'A planet with a known ephemeris, a site, ten nights and the weather: which transits can be caught whole, and what the sky leaves',
  duration: '10-14 min',
  level: 'Introductory to upper-level astronomy',
  audience: 'intro',
  textbook: { chapter: 21, section: null },
  courseLevel: 'majors',
  mathematics: 'algebra',
  prerequisites: ['design-the-schedule'],
  tags: ['exoplanets', 'observing'],
  lock: { placement: true, inspector: true },
  depths: ['core', 'quantitative', 'advanced'],
  canvas: 'quiet',
  retired: {
    'which-nights': gone(
      'mark-the-transit-nights',
      'Of the 10 nights in the panel, how many hold a whole transit plus its baseline inside the window, with the weather ignored (typed as a count).',
      'De las 10 noches del panel, cuántas tienen un tránsito entero más su línea base dentro de la ventana, sin contar el tiempo (escrito como un recuento).'
    ),
    'what-the-weather-left': gone(
      'run-the-weather-draws',
      'Of the nights you found, how many are clear in the panel’s draw of the weather (typed as a count for one draw).',
      'De las noches que hallaste, cuántas están despejadas en el sorteo del tiempo del panel (escrito como un recuento para un sorteo).'
    ),
  },
  objectives: [
    'Say that a transit campaign needs a whole transit and a baseline on each side inside the night’s window, and find the nights that qualify from an ephemeris',
    'Say that the weather takes nights at random and that a plan states an expected count, not a promise',
    'Say that a cadence built to find a period is not a transit sequence',
    'Say that a target that is up for too short a time cannot be planned at all, and what an aging ephemeris does to the baseline',
  ],
  steps: [
    {
      sid: 'what-a-campaign-needs',
      type: 'read',
      title: 'What a campaign needs',
      body: `A planet with a known period transits at times you can predict, so the question is not <em>whether</em>
             to look but <em>when it can be caught whole</em>. Suppose a planet transits every <strong>2 days</strong>, the
             first transit is centered <strong>1.0 hour after local midnight</strong> on the first night, and a transit lasts
             <strong>2.8 hours</strong>. To measure its depth you want an hour of baseline on each side, so
             <strong>4.8 hours</strong> of target, dark sky and good weather in a row.
             \n\nThe panel is the observing-window planner for a telescope on Cerro Tololo and a southern target. Each
             night it shows the window in which the target is up and the sky is dark, in hours from local midnight, and
             which nights the weather took (a synthetic draw, chosen by <em>Weather draw</em>). It does not mark the planet&rsquo;s
             transits: you place those from the ephemeris. The visits it also plans, and its <em>True period</em> control, belong
             to a search for a period nobody knows; this investigation uses only the windows and the weather.`,
      tool: PLAN(),
    },
    {
      sid: 'mark-the-transit-nights',
      type: 'measure',
      title: 'Mark the transit nights',
      decides:
        'Which nights hold the whole transit and its baseline inside the window, from an ephemeris and the window the panel gives for each night.',
      body: `The ephemeris: a transit every 2 days, the first centered 1.0 hour after local midnight on night 1, lasting 2.8 hours,
             with an hour of baseline on each side. The panel gives each night&rsquo;s window in the <em>Night</em> rows, in hours
             from local midnight. Work out when the transit falls on each of the ten nights, and list the nights on which the
             whole transit and its baseline fit inside that night&rsquo;s window, with the weather ignored. Type the night
             numbers with commas between them. The <em>True period</em> control (0.8 days) and the <em>Spacing of visits</em> are not the
             planet&rsquo;s period of 2 days: leave them where they are.`,
      fields: [
        {
          id: 'nights',
          label: 'Nights with a whole transit and baseline',
          unit: '',
          kind: 'text',
        },
        {
          id: 'count',
          label: 'How many nights you listed',
          unit: '',
          compute: v => listedNights(v.nights_text).length,
          decimals: 0,
        },
      ],
      validate: v => {
        const got = listedNights(v.nights_text);
        if (!got.length) return null;
        const extra = got.filter(n => !QUALIFYING.includes(n));
        const missing = QUALIFYING.filter(n => !got.includes(n));
        if (!extra.length && !missing.length) {
          return {
            level: 'ok',
            message:
              'Five nights: the first, third, fifth, seventh and ninth. The transit returns to the same hour of the night only every second night, and the window on each of those nights holds the 4.8 hours. The nights between hold none. Your count is the number the later steps start from.',
          };
        }
        if (extra.length) {
          return {
            level: 'error',
            message:
              'A night on your list has no transit in its window. A transit comes every 2 days and the nights are a day apart: place the first transit at 1.0 hour after midnight on night 1, then add 2 days at a time.',
          };
        }
        return {
          level: 'error',
          message:
            'A night with a whole transit is missing from your list. Add 2 days at a time to the first transit and check each night’s window in the panel against the 4.8 hours.',
        };
      },
      tool: PLAN(),
    },
    {
      sid: 'run-the-weather-draws',
      type: 'measure',
      title: 'Run the weather draws',
      decides:
        'Which of the panel’s ten weather draws to read, and which nights to count in each: only the nights you listed.',
      body: `The weather takes whole nights at random. Set <em>Weather draw</em> to 0 and look at the <em>Night</em> rows for the
             nights you listed: a night with visits made is clear, and one with visits lost to weather is not. Count how many of
             your nights are clear, and enter it for draw 0. Then set the draw to 1, 2 and on to 9, and enter the count each
             time. Leave the other settings where they are. The panel computes the mean of your ten counts.`,
      fields: [
        ...DRAWS.map((_, i) => ({
          id: `d${i}`,
          label: `Your clear nights, draw ${i}`,
          unit: '',
        })),
        {
          id: 'mean',
          label: 'Mean of your ten counts',
          unit: '',
          compute: v =>
            [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].reduce((s, i) => s + v[`d${i}`], 0) /
            10,
          decimals: 1,
        },
      ],
      validate: v => {
        const counts = DRAWS.map((_, i) => v[`d${i}`]);
        if (counts.some(c => !Number.isFinite(c))) return null;
        if (counts.some(c => !Number.isInteger(c) || c < 0 || c > 5)) {
          return {
            level: 'error',
            message:
              'A count of clear nights is a whole number from 0 to 5: you listed five nights, so no draw can leave more than five clear.',
          };
        }
        const off = counts
          .map((c, i) => (c === DRAWS[i] ? null : i))
          .filter(i => i !== null);
        if (!off.length) {
          return {
            level: 'ok',
            message:
              'Ten draws, counts from 2 to 5, and a mean of 3.1. Every draw is the same weather with a different roll: the count of clear transit nights is not one number but a spread, and the next step compares its middle with the plan.',
          };
        }
        return {
          level: 'error',
          message: `Check draw ${off[0]} again: set Weather draw to ${off[0]}, and count only the nights you listed whose visits were made, not lost to weather.`,
        };
      },
      tool: PLAN(),
    },
    {
      sid: 'the-other-target',
      type: 'question',
      kind: 'choice',
      title: 'A northern target',
      body: `Change the target to the <strong>northern</strong> one (the second). From the same telescope its
             window on the first night is only about 1.2 hours, from 4.3 hours before local midnight to 3.2 before.`,
      prompt: 'What does that do to the campaign?',
      options: [
        'It ends it: a transit with its baseline needs 4.8 hours and the target is up for 1.2, so no transit can be caught whole from this site',
        'It halves the number of transits, because the window is shorter',
        'Nothing: a transit lasts 2.8 hours, and the window only needs to be that long',
        'It helps: a short window means less weather',
      ],
      answer: 0,
      hints: ['Compare 4.8 hours of target with the window the panel shows.'],
      because:
        'A window shorter than the transit plus baseline cannot hold one, however many nights there are. This is the first thing to check in a plan, before weather or cadence: the target has to be up long enough. A different site, or a time of year when the target is higher, is the remedy.',
      misconceptions: [
        {
          id: 'half',
          option: 1,
          say: 'It is not a fraction of the transits: no night has a window long enough, so the count is zero.',
        },
        {
          id: 'duration',
          option: 2,
          say: 'The baseline matters: without time on each side the depth cannot be measured against a flat star, so the window needs the transit and the baseline both.',
        },
      ],
      tool: PLAN({ target: 1 }),
    },
    {
      sid: 'visits-are-not-a-transit',
      type: 'question',
      kind: 'choice',
      title: 'Visits are not a transit',
      body: `The panel also plans <em>Visits a night</em>, three short visits an hour and a half apart: a cadence designed to find an
             unknown period without being fooled by aliases. That period is its own <em>True period</em> control, not this planet&rsquo;s 2 days.`,
      prompt: 'What sampling does a known transit want instead?',
      options: [
        'One continuous sequence from an hour before the predicted ingress to an hour after egress, because the shape of the dip is the measurement',
        'The same three visits a night, because a cadence that finds a period finds a transit',
        'One visit at the predicted mid-transit',
        'A visit every night for the whole ten nights',
      ],
      answer: 0,
      hints: [
        'A transit is a shape in time. What does a visit every hour and a half see of it?',
      ],
      because:
        'A transit lasts under three hours, and three visits spread over four and a half hours would sample it at three points. The sequence that measures a depth, a duration and a mid-transit time is continuous across the event with baseline on both sides. The cadence of the plan is for another question.',
      misconceptions: [
        {
          id: 'cadence',
          option: 1,
          say: 'That cadence tells a period from its aliases when the period is unknown; with a known ephemeris the question is a different one.',
        },
        {
          id: 'one',
          option: 2,
          say: 'A single point cannot give a depth against a baseline or a duration, and an error in the ephemeris would put it off the dip.',
        },
      ],
      tool: PLAN(),
    },
    {
      sid: 'the-campaign-in-one-line',
      type: 'read',
      title: 'The campaign in one line',
      body: `A transit campaign is the intersection of three things: the <strong>ephemeris</strong> (when the
             transits are), the <strong>window</strong> (when the target is up in a dark sky, long enough for the transit and
             its baseline) and the <strong>weather</strong> (which takes nights at random). The answer is a list of nights and
             an expected number of whole transits, with the plan&rsquo;s assumptions: the ephemeris is exact, the baseline is
             an hour, the weather is the stated fraction. Your own ten draws gave a count that moved from draw to draw; the plan
             states where it is centered.
             \n\nThe deeper steps compare the expected count with your table, then widen the weather, and put a number on what
             an ephemeris that is slowly wrong does to the baseline.`,
      tool: PLAN(),
    },
  ],
};

export const PLANNING_A_TRANSIT_CAMPAIGN_DEEPER = {
  id: 'planning-a-transit-campaign',
  steps: [
    {
      sid: 'the-share-of-the-night',
      after: 'mark-the-transit-nights',
      depth: 'quantitative',
      type: 'question',
      kind: 'numeric',
      title: 'The share of the night',
      decides:
        'Which night’s window to take the length from, and what to divide the 4.8 hours by.',
      body: `A transit with its baseline takes 4.8 hours. Take the first night&rsquo;s window from the <em>Night 1</em> row of the panel
             (it opens and closes in hours from local midnight).`,
      prompt: 'The share of the night’s window that one transit uses',
      unit: '%',
      answer: 54,
      tolerance: 1,
      hints: [
        'The window is the time between its opening and its closing. Divide 4.8 hours by it and express it as a percent.',
      ],
      worked:
        '4.8 / 8.81 = 0.545: more than half of the window. A transit that is centered an hour off the middle of the night still fits; one that falls more than about 2 hours from the middle of the window does not.',
      feedback: {
        close: 'Close. Divide 4.8 by the window’s length and multiply by 100.',
        'wrong-order-of-magnitude':
          'A power of ten out: it is about half the window.',
        off: '4.8 divided by the window, as a percent.',
      },
      tool: PLAN(),
    },
    {
      sid: 'the-expected-count',
      after: 'run-the-weather-draws',
      depth: 'quantitative',
      type: 'question',
      kind: 'numeric',
      title: 'The expected count',
      decides:
        'Which two quantities to multiply (the nights the student listed and the chance a night is clear), and what to set the result beside (the student’s own mean).',
      body: `Take the number of nights you listed and the panel&rsquo;s <em>Clear nights</em> setting, the chance that a night is
             clear. Then set the result beside the mean of your ten draws.`,
      prompt: 'The expected number of whole transits caught',
      unit: '',
      answer: 3.0,
      tolerance: 0.05,
      hints: [
        'Multiply the number of nights you listed by the chance a night is clear.',
      ],
      worked:
        '5 × 0.6 = 3.0. The ten draws average 3.1: close to the expectation but not equal, because ten draws are a small sample of a random weather. The expectation is the plan’s statement, and one real run may land anywhere from 0 to 5.',
      feedback: {
        close:
          'Close. Multiply your number of nights by the chance a night is clear.',
        'wrong-order-of-magnitude':
          'A power of ten out: the expected count is between 0 and your number of nights.',
        off: 'The number of nights you listed times the chance a night is clear.',
      },
      tool: PLAN(),
    },
    {
      sid: 'clumped-weather',
      after: 'the-expected-count',
      depth: 'advanced',
      type: 'measure',
      title: 'Weather that clumps',
      decides:
        'Which setting to change (only the weather persistence), and what to compare between the two tables: the spread of the counts and their mean.',
      body: `Set <em>Weather persistence</em> to 0.9, so a clear night is more likely to be followed by a clear one and a cloudy
             night by a cloudy one, and leave everything else as it was. Run the draws 0 to 9 again and count, for each, how many of
             your nights are clear. Enter the lowest count, the highest, and the mean of the ten. Compare them with your first
             table, which was run at 0.5.`,
      fields: [
        { id: 'low', label: 'Lowest count of the ten draws', unit: '' },
        { id: 'high', label: 'Highest count of the ten draws', unit: '' },
        { id: 'mean', label: 'Mean of the ten draws', unit: '' },
      ],
      validate: v => {
        if (![v.low, v.high, v.mean].every(Number.isFinite)) return null;
        if (
          near(v.low, 0, 0.01) &&
          near(v.high, 5, 0.01) &&
          near(v.mean, 2.9, 0.15)
        ) {
          return {
            level: 'ok',
            message:
              'At 0.9 the counts run from 0 to 5, where at 0.5 they ran from 2 to 5, and the mean of ten draws is 2.9, still close to 3. Clumped weather widens the spread of the count and leaves its middle where it was.',
          };
        }
        return {
          level: 'error',
          message:
            'Set Weather persistence to 0.9, leave the rest, and count the clear nights among the nights you listed at each draw from 0 to 9. Then take the lowest, the highest and the mean.',
        };
      },
      // The panel opens at the stated 0.5: the step asks the student to set 0.9.
      tool: { ...PLAN({ persistence: 0.9 }), start: PLAN().values },
    },
    {
      sid: 'a-count-is-not-a-promise',
      after: 'clumped-weather',
      depth: 'advanced',
      type: 'question',
      kind: 'choice',
      title: 'Why a plan states an expected count',
      decides:
        'Which feature of the two tables a plan has to state, the middle of the counts, the spread around it, or a single run.',
      body: `Two tables of ten draws: one with the weather settling quickly, one with it clumping. Both are centered near the
             same count.`,
      prompt:
        'Why does a plan state an expected count, not the number of transits it will catch?',
      options: [
        'The weather is a random draw: one run can land anywhere from none of the nights to all of them, more widely when the weather clumps, and only the center of many runs can be stated',
        'The ephemeris is never known well enough to say which nights hold a transit',
        'Ten draws are too few: with enough draws every run would give the expected count',
        'The expected count is the number of nights that will be clear',
      ],
      answer: 0,
      hints: [
        'Compare the lowest and highest counts of your two tables with their means.',
      ],
      because:
        'The count of one campaign is a roll of the weather, and a table of draws shows how far a roll can fall from the middle, further when clumped weather takes several nights together. A plan therefore says what it expects and how far a run could fall from it, not what it will catch.',
      misconceptions: [
        {
          id: 'more-draws',
          option: 2,
          say: 'More draws settle their average near the expectation, but the real campaign is one draw, and a single one can fall far from it.',
        },
        {
          id: 'will-be-clear',
          option: 3,
          say: 'The expectation is an average over many possible weathers. It need not even be a whole number, and no single campaign gets it.',
        },
      ],
      tool: PLAN(),
    },
    {
      sid: 'the-ephemeris-grows-old',
      after: 'visits-are-not-a-transit',
      depth: 'advanced',
      type: 'question',
      kind: 'numeric',
      title: 'An ephemeris that grows old',
      body: `The period is known only to 0.001 days, and the last measured transit is 30 cycles before the one you
             plan. The error in the mid-transit time grows with the number of cycles.`,
      prompt: 'The uncertainty in the predicted mid-transit time',
      unit: 'h',
      answer: 0.72,
      tolerance: 0.02,
      hints: [
        'Multiply the period’s uncertainty by the number of cycles, then by 24 hours.',
      ],
      worked:
        '30 × 0.001 d = 0.03 d = 0.72 h. The hour of baseline covers it, but after about 60 cycles the uncertainty reaches 1.44 hours and the baseline has to widen or the ephemeris has to be remeasured.',
      feedback: {
        close: 'Close. 30 cycles times 0.001 days, converted to hours.',
        'wrong-order-of-magnitude':
          'A power of ten out: it is a fraction of an hour.',
        off: '30 × 0.001 × 24.',
      },
      tool: PLAN(),
    },
  ],
};

// ---- Spanish ------------------------------------------------------------------------------

export const PLANNING_A_TRANSIT_CAMPAIGN_ES = {
  title: 'Planificar una campaña de tránsitos',
  subtitle:
    'Un planeta con una efeméride conocida, un observatorio, diez noches y el tiempo: qué tránsitos pueden captarse enteros y qué deja el cielo',
  objectives: [
    'Decir que una campaña de tránsitos necesita un tránsito entero y una línea base a cada lado dentro de la ventana de la noche, y hallar las noches que cumplen a partir de una efeméride',
    'Decir que el tiempo se lleva noches al azar y que un plan declara un recuento esperado, no una promesa',
    'Decir que una cadencia pensada para hallar un periodo no es una secuencia de tránsito',
    'Decir que un objetivo que está arriba demasiado poco tiempo no puede planificarse, y qué hace una efeméride que envejece a la línea base',
  ],
  steps: [
    {
      title: 'Qué necesita una campaña',
      body: 'Un planeta de periodo conocido transita en momentos que puedes predecir, así que la pregunta no es <em>si</em> mirar sino <em>cuándo puede captarse entero</em>. Supón que un planeta transita cada <strong>2 días</strong>, que el primer tránsito está centrado <strong>1,0 hora después de la medianoche local</strong> de la primera noche, y que un tránsito dura <strong>2,8 horas</strong>. Para medir su profundidad quieres una hora de línea base a cada lado, así que <strong>4,8 horas</strong> seguidas de objetivo, cielo oscuro y buen tiempo.\n             \n\nEl panel es el planificador de ventanas de observación para un telescopio de Cerro Tololo y un objetivo austral. Cada noche muestra la ventana en que el objetivo está arriba y el cielo oscuro, en horas desde la medianoche local, y qué noches se llevó el tiempo (un sorteo sintético, elegido con <em>Sorteo del tiempo</em>). No marca los tránsitos del planeta: esos los colocas tú a partir de la efeméride. Las visitas que también planea, y su control <em>Período verdadero</em>, son para buscar un periodo que nadie conoce; esta investigación usa solo las ventanas y el tiempo.',
    },
    {
      title: 'Marca las noches de tránsito',
      body: 'La efeméride: un tránsito cada 2 días, el primero centrado 1,0 hora después de la medianoche local de la noche 1, con una duración de 2,8 horas y una hora de línea base a cada lado. El panel da la ventana de cada noche en las filas <em>Noche</em>, en horas desde la medianoche local. Calcula cuándo cae el tránsito en cada una de las diez noches y anota las noches en que el tránsito entero y su línea base caben dentro de la ventana de esa noche, sin contar el tiempo. Escribe los números de noche separados por comas. El control <em>Período verdadero</em> (0,8 días) y la <em>Separación de las visitas</em> no son el periodo del planeta, de 2 días: déjalos como están.',
      fields: [
        { label: 'Noches con un tránsito entero y línea base' },
        { label: 'Cuántas noches anotaste' },
      ],
    },
    {
      title: 'Ejecuta los sorteos del tiempo',
      body: 'El tiempo se lleva noches enteras al azar. Pon el <em>Sorteo del tiempo</em> en 0 y mira las filas <em>Noche</em> de las noches que anotaste: una noche con visitas hechas está despejada, y una con visitas perdidas por el tiempo no. Cuenta cuántas de tus noches están despejadas y escríbelo para el sorteo 0. Luego pon el sorteo en 1, en 2 y así hasta 9, y escribe el recuento cada vez. Deja los demás ajustes como están. El panel calcula la media de tus diez recuentos.',
      fields: [
        { label: 'Tus noches despejadas, sorteo 0' },
        { label: 'Tus noches despejadas, sorteo 1' },
        { label: 'Tus noches despejadas, sorteo 2' },
        { label: 'Tus noches despejadas, sorteo 3' },
        { label: 'Tus noches despejadas, sorteo 4' },
        { label: 'Tus noches despejadas, sorteo 5' },
        { label: 'Tus noches despejadas, sorteo 6' },
        { label: 'Tus noches despejadas, sorteo 7' },
        { label: 'Tus noches despejadas, sorteo 8' },
        { label: 'Tus noches despejadas, sorteo 9' },
        { label: 'Media de tus diez recuentos' },
      ],
    },
    {
      title: 'Un objetivo del norte',
      body: 'Cambia el objetivo al <strong>del norte</strong> (el segundo). Desde el mismo telescopio su ventana de la primera noche es de solo 1,2 horas, de 4,3 horas antes de la medianoche local a 3,2 antes.',
      prompt: '¿Qué le hace eso a la campaña?',
      options: [
        'La termina: un tránsito con su línea base necesita 4,8 horas y el objetivo está arriba 1,2, así que no puede captarse ningún tránsito entero desde este observatorio',
        'Reduce a la mitad el número de tránsitos, porque la ventana es más corta',
        'Nada: un tránsito dura 2,8 horas, y la ventana solo necesita ser de esa duración',
        'Ayuda: una ventana corta significa menos mal tiempo',
      ],
      hints: [
        'Compara 4,8 horas de objetivo con la ventana que muestra el panel.',
      ],
      because:
        'Una ventana más corta que el tránsito más la línea base no puede contener uno, por muchas noches que haya. Es lo primero que hay que comprobar en un plan, antes del tiempo o la cadencia: el objetivo tiene que estar arriba el tiempo suficiente. Otro observatorio, o una época del año en que el objetivo esté más alto, es el remedio.',
      misconceptions: [
        {
          say: 'No es una fracción de los tránsitos: ninguna noche tiene una ventana suficiente, así que el recuento es cero.',
        },
        {
          say: 'La línea base importa: sin tiempo a cada lado no puede medirse la profundidad frente a una estrella plana, así que la ventana necesita el tránsito y la línea base.',
        },
      ],
    },
    {
      title: 'Las visitas no son un tránsito',
      body: 'El panel también planea <em>Visitas por noche</em>, tres visitas cortas separadas una hora y media: una cadencia pensada para hallar un periodo desconocido sin dejarse engañar por alias. Ese periodo es su propio control <em>Período verdadero</em>, no los 2 días de este planeta.',
      prompt: '¿Qué muestreo quiere en cambio un tránsito conocido?',
      options: [
        'Una secuencia continua desde una hora antes del ingreso previsto hasta una hora después del egreso, porque la forma de la caída es la medida',
        'Las mismas tres visitas por noche, porque una cadencia que halla un periodo halla un tránsito',
        'Una visita en el mínimo previsto del tránsito',
        'Una visita cada noche durante las diez noches',
      ],
      hints: [
        'Un tránsito es una forma en el tiempo. ¿Qué ve de ella una visita cada hora y media?',
      ],
      because:
        'Un tránsito dura menos de tres horas, y tres visitas repartidas en cuatro horas y media lo muestrearían en tres puntos. La secuencia que mide una profundidad, una duración y un instante de mitad de tránsito es continua a lo largo del suceso con línea base a ambos lados. La cadencia del plan es para otra pregunta.',
      misconceptions: [
        {
          say: 'Esa cadencia distingue un periodo de sus alias cuando el periodo se desconoce; con una efeméride conocida la pregunta es otra.',
        },
        {
          say: 'Un solo punto no puede dar una profundidad frente a una línea base ni una duración, y un error en la efeméride lo pondría fuera de la caída.',
        },
      ],
    },
    {
      title: 'La campaña en una línea',
      body: 'Una campaña de tránsitos es la intersección de tres cosas: la <strong>efeméride</strong> (cuándo están los tránsitos), la <strong>ventana</strong> (cuándo está el objetivo arriba en un cielo oscuro, el tiempo suficiente para el tránsito y su línea base) y el <strong>tiempo</strong> (que se lleva noches al azar). La respuesta es una lista de noches y un número esperado de tránsitos enteros, con las suposiciones del plan: la efeméride es exacta, la línea base es de una hora, el tiempo es la fracción declarada. Tus diez sorteos dieron un recuento que cambiaba de un sorteo a otro; el plan declara dónde está centrado.\n             \n\nLos pasos más profundos comparan el recuento esperado con tu tabla, ensanchan el tiempo y ponen un número a lo que hace una efeméride que se equivoca poco a poco a la línea base.',
    },
  ],
};

export const PLANNING_A_TRANSIT_CAMPAIGN_DEEPER_ES = {
  steps: [
    {
      title: 'La parte de la noche',
      body: 'Un tránsito con su línea base ocupa 4,8 horas. Toma la ventana de la primera noche de la fila <em>Noche 1</em> del panel (se abre y se cierra en horas desde la medianoche local).',
      prompt: 'La parte de la ventana de la noche que usa un tránsito',
      hints: [
        'La ventana es el tiempo entre su apertura y su cierre. Divide 4,8 horas entre ella y exprésalo como porcentaje.',
      ],
      worked:
        '4,8 / 8,81 = 0,545: más de la mitad de la ventana. Un tránsito centrado una hora fuera del medio de la noche aún cabe; uno que cae a más de unas 2 horas del medio de la ventana no.',
      feedback: {
        close:
          'Casi. Divide 4,8 entre la longitud de la ventana y multiplica por 100.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: es cerca de la mitad de la ventana.',
        off: '4,8 dividido entre la ventana, como porcentaje.',
      },
    },
    {
      title: 'El recuento esperado',
      body: 'Toma el número de noches que anotaste y el ajuste <em>Noches despejadas</em> del panel, la probabilidad de que una noche esté despejada. Luego pon el resultado junto a la media de tus diez sorteos.',
      prompt: 'El número esperado de tránsitos enteros captados',
      hints: [
        'Multiplica el número de noches que anotaste por la probabilidad de que una noche esté despejada.',
      ],
      worked:
        '5 × 0,6 = 3,0. Los diez sorteos promedian 3,1: cerca de la esperanza pero no igual, porque diez sorteos son una muestra pequeña de un tiempo aleatorio. La esperanza es la afirmación del plan, y una campaña real puede caer en cualquier punto de 0 a 5.',
      feedback: {
        close:
          'Casi. Multiplica tu número de noches por la probabilidad de que una noche esté despejada.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: el recuento esperado está entre 0 y tu número de noches.',
        off: 'El número de noches que anotaste por la probabilidad de que una noche esté despejada.',
      },
    },
    {
      title: 'Un tiempo que se agrupa',
      body: 'Pon la <em>Persistencia del tiempo</em> en 0,9, de modo que a una noche despejada le siga con más probabilidad otra despejada, y a una nublada otra nublada, y deja todo lo demás como estaba. Ejecuta de nuevo los sorteos de 0 a 9 y cuenta, en cada uno, cuántas de tus noches están despejadas. Escribe el recuento más bajo, el más alto y la media de los diez. Compáralos con tu primera tabla, que se hizo con 0,5.',
      fields: [
        { label: 'Recuento más bajo de los diez sorteos' },
        { label: 'Recuento más alto de los diez sorteos' },
        { label: 'Media de los diez sorteos' },
      ],
    },
    {
      title: 'Por qué un plan declara un recuento esperado',
      body: 'Dos tablas de diez sorteos: una con el tiempo que se asienta deprisa, otra con el tiempo que se agrupa. Las dos están centradas cerca del mismo recuento.',
      prompt:
        '¿Por qué un plan declara un recuento esperado y no el número de tránsitos que captará?',
      options: [
        'El tiempo es un sorteo aleatorio: una campaña puede caer en cualquier punto entre ninguna de las noches y todas, más ampliamente si el tiempo se agrupa, y solo puede declararse el centro de muchas campañas',
        'La efeméride nunca se conoce lo bastante bien para decir qué noches contienen un tránsito',
        'Diez sorteos son pocos: con suficientes sorteos cada campaña daría el recuento esperado',
        'El recuento esperado es el número de noches que estarán despejadas',
      ],
      hints: [
        'Compara los recuentos más bajo y más alto de tus dos tablas con sus medias.',
      ],
      because:
        'El recuento de una campaña es una tirada del tiempo, y una tabla de sorteos muestra cuánto puede alejarse una tirada del centro, más cuando el tiempo agrupado se lleva varias noches juntas. Un plan dice por tanto qué espera y cuánto podría alejarse una campaña de eso, no qué captará.',
      misconceptions: [
        {
          say: 'Más sorteos asientan su promedio cerca de la esperanza, pero la campaña real es un solo sorteo, y uno solo puede caer lejos de ella.',
        },
        {
          say: 'La esperanza es un promedio sobre muchos tiempos posibles. Ni siquiera tiene por qué ser un número entero, y ninguna campaña la obtiene.',
        },
      ],
    },
    {
      title: 'Una efeméride que envejece',
      body: 'El periodo se conoce solo con 0,001 días, y el último tránsito medido está 30 ciclos antes del que planeas. El error en el instante de mitad de tránsito crece con el número de ciclos.',
      prompt: 'La incertidumbre en el instante previsto de mitad de tránsito',
      hints: [
        'Multiplica la incertidumbre del periodo por el número de ciclos, y luego por 24 horas.',
      ],
      worked:
        '30 × 0,001 d = 0,03 d = 0,72 h. La hora de línea base lo cubre, pero tras unos 60 ciclos la incertidumbre llega a 1,44 horas y hay que ensanchar la línea base o volver a medir la efeméride.',
      feedback: {
        close: 'Casi. 30 ciclos por 0,001 días, convertido a horas.',
        'wrong-order-of-magnitude':
          'Se pasa una potencia de diez: es una fracción de hora.',
        off: '30 × 0,001 × 24.',
      },
    },
  ],
};
