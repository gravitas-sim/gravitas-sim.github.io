// =============================================================================
// Lives of stars: from clouds to cosmic remnants
// -----------------------------------------------------------------------------
// Thirty-three steps on the evolutionary playback (js/stellarEvolutionWidgets.js)
// and the eight bundled MIST tracks behind it. A companion to "A Universe of
// Stars", which teaches the diagram this lesson moves across; steps 1 to 6
// recap enough of it that this one stands alone.
//
// The H-R diagram is the spine
// -----------------------------------------------------------------------------
// Every change in how a star looks is tied to where it is on the diagram, with
// three exceptions that are named as exceptions each time they appear: the
// collapsing cloud, which has no photosphere and so no position; an explosion,
// whose brightness is a transient and not a photospheric luminosity; and a
// black hole, which has no temperature to plot at all. Those three are the
// only things in this lesson that happen off the diagram, and each one says so.
//
// What the lesson refuses to do
// -----------------------------------------------------------------------------
// Send every star down the same road. The 0.2 solar-mass model is not given
// the Sun's future; the 20 solar-mass model is not given a confident remnant,
// because the sources do not give it one; and the 40 solar-mass model is not
// given a bright supernova to justify its black hole. Step 29 is about that
// last point and step 20 about the first.
//
// It also refuses to make anything depend on waiting. Every phase is reachable
// with one button, the age is a slider and a number, and no step asks a
// student to watch an animation run to completion.
// =============================================================================

// This lesson stands its star on the main canvas and follows it there.
//
// It used to open a Stellar Graveyard, pause it, and say in a note that nothing
// was measured off it - a backdrop. The protagonist is a body in the sandbox
// now: `stage` puts it there, `bind` on the instrument joins it to the
// playhead, and from then on the marker on the H-R diagram, the disc on the
// canvas and the inspector card are three views of one model state. Nothing
// rebuilds between steps that follow the same star, so its id, its selection
// and any snapshot pinned beside it survive the whole of its life.
//
// A change of track is a change of star, and the scene says so by rebuilding:
// the twenty-solar-mass model on screen 22 is not the Sun grown heavier, and
// it would be a lie to keep the same object for it.

/**
 * One star, alone on the canvas, for the playhead to drive.
 *
 * The initial state hardly matters - `syncProtagonist` in
 * js/stellarEvolutionWidgets.js overwrites it from the playback on the first
 * frame - but it is declared from the same track so that the very first paint
 * is already right rather than briefly wrong.
 */
const protagonist = (track, extra = {}) => ({
  spacing: 95,
  fit: true,
  stars: [{ role: 'star', name: 'The star', track, at: 'ms' }],
  ...extra,
});

/** The evolutionary playback, parked where a step wants it. */
const evol = (extra = {}) => ({
  id: 'stellar-evolution',
  // Every evolution screen drives the star on the canvas, not a picture of
  // one. See `protagonist` above.
  bind: 'star',
  ...extra,
});

/** The lab's diagram, for the recap and the classification steps. */
const lab = (extra = {}) => ({ id: 'stellar-lab', ...extra });

/**
 * Two stars standing side by side on the canvas, for a comparison.
 *
 * The comparison screens used to put their two stars on the panel's card and
 * leave the canvas showing an unrelated protagonist, so the main scene had
 * nothing to do with the question being asked. These stand the pair on the
 * canvas and the card reads that sample - one declaration, both views.
 *
 * `basis` is the thing the comparison holds fixed, and the readout and the
 * prose both say which: 'age' means both stars are the same number of years
 * old, and 'fraction' means both are the same distance through their own
 * lives. Those are entirely different comparisons and they are constantly
 * mistaken for each other.
 */
const pair = (stars, extra = {}) => ({
  spacing: 130,
  fit: true,
  ...extra,
  stars,
});

/**
 * The three the lesson opens and closes with, all on the main sequence.
 *
 * Same fraction of a life rather than same age - all three are half way
 * through their main sequences, which is the only way to line up stars whose
 * lives differ by six orders of magnitude. The prose says so, and the
 * same-age comparison at step 21 is the deliberate contrast.
 */
const THREE_FUTURES = [
  { role: 'light', name: '0.2 M☉', track: 'm020', at: 'ms' },
  { role: 'sun', name: '1 M☉', track: 'm100', at: 'ms' },
  { role: 'heavy', name: '20 M☉', track: 'm2000', at: 'ms' },
];

/** The comparison stage. */
const stage = (extra = {}) => ({ id: 'stellar-compare', ...extra });

/** A step this lesson took over from a retired lesson, and what took its place. */
const gone = (to, en, es) => ({ to, release: '3.1', was: { en, es } });

const LIVES_OF_STARS = {
  id: 'lives-of-stars',
  // Its own card, drawn from the lesson's own opening stage by
  // tools/generate-lesson-cards.mjs. It used to borrow the Stellar
  // Graveyard's capture, which was honest while the lesson opened in that
  // scenario; it stands its own star on the canvas now and loads no scenario
  // at all, so that picture would advertise a system the reader never sees.
  thumbnail: 'images/investigations/lives-of-stars.webp',
  title: 'Lives of Stars',
  subtitle: 'From clouds to cosmic remnants, along eight published tracks',
  duration: '80-100 min',
  level: 'Introductory astronomy',
  audience: 'intro',
  textbook: { chapter: 22, section: '22.1' },
  courseLevel: 'survey',
  mathematics: 'logarithms',
  prerequisites: [],
  tags: ['stars', 'stellar-evolution'],
  lock: { placement: true, inspector: false, areaSweep: false },
  depths: ['core', 'quantitative', 'advanced'],
  retired: {
    // The steps of A Star's Life in Numbers, retired into this lesson
    // (js/data/retiredInvestigations.js). The one-solar-mass and twenty-solar-mass
    // lifetimes are read here at steps 22 and 23; its two deeper steps on the
    // exponent and the turnoff clock are this lesson's deeper steps.
    'fuel-and-rate': gone(
      'predict-massive-lifetime',
      'A main-sequence lifetime is a supply of fuel divided by the rate it is used.',
      'La vida en la secuencia principal es una reserva de combustible dividida por la tasa a la que se gasta.'
    ),
    'which-lives-longer': gone(
      'predict-massive-lifetime',
      'A star of 20 solar masses has 20 times the hydrogen of the Sun: how long does its main sequence last?',
      'Una estrella de 20 masas solares tiene 20 veces el hidrógeno del Sol: ¿cuánto dura su secuencia principal?'
    ),
    'a-sun-like-life': gone(
      'massive-versus-sun',
      'Read the main-sequence lifetime of a one solar mass star from the This phase row.',
      'Leer en la fila Esta fase la vida en la secuencia principal de una estrella de una masa solar.'
    ),
    'a-heavy-life': gone(
      'massive-versus-sun',
      'Read the main-sequence lifetime of a 20 solar mass star from the This phase row.',
      'Leer en la fila Esta fase la vida en la secuencia principal de una estrella de 20 masas solares.'
    ),
    'why-the-heavy-one-is-short': gone(
      'massive-versus-sun',
      'What explains that a star with 20 times the fuel has a main sequence a thousand times shorter.',
      'Qué explica que una estrella con 20 veces el combustible tenga una secuencia principal mil veces más corta.'
    ),
    'what-the-lifetimes-say': gone(
      'massive-versus-sun',
      'What the two lifetimes say about the heaviest stars of a cluster.',
      'Qué dicen las dos vidas sobre las estrellas más pesadas de un cúmulo.'
    ),
    'the-ratio': gone(
      'massive-versus-sun',
      'Divide the main-sequence lifetime of the one solar mass star by that of the 20 solar mass star.',
      'Dividir la vida en la secuencia principal de la estrella de una masa solar entre la de la estrella de 20 masas solares.'
    ),
    arriving: {
      to: 'compare-two-moments',
      release: '3.1',
      was: {
        en: 'Press Next phase to the first point of the main sequence and record the star’s temperature, luminosity and age there.',
        es: 'Pulsar Fase siguiente hasta el primer punto de la secuencia principal y anotar allí la temperatura, la luminosidad y la edad de la estrella.',
      },
    },
    'the-sun-today': {
      to: 'compare-two-moments',
      release: '3.1',
      was: {
        en: 'Set the age to 4.6 billion years and record the temperature, luminosity and radius the model gives for a solar-mass star.',
        es: 'Poner la edad en 4.600 millones de años y anotar la temperatura, la luminosidad y el radio que da el modelo para una estrella de masa solar.',
      },
    },
    'across-the-main-sequence': {
      to: 'compare-two-moments',
      release: '3.1',
      was: {
        en: 'Run to the end of the main sequence, record the luminosity there and work out how many times brighter the star had become since it arrived.',
        es: 'Avanzar hasta el final de la secuencia principal, anotar la luminosidad y calcular cuántas veces más brillante se había vuelto la estrella desde que llegó.',
      },
    },
  },
  objectives: [
    'Follow one star across the H-R diagram from before it forms to after it stops',
    'Say what powers a star at each stage, and what it means when a stage ends',
    'Explain why leaving the main sequence means core hydrogen, not all hydrogen',
    'Compare how long phases really last against how long an animation gives them',
    'Explain why the heaviest stars end differently from the Sun, and why not all of them end the same way as each other',
    'Say why a black hole has no place on this diagram',
    'Name a limitation of the models the whole investigation is built on',
    'Say that the main-sequence lifetime is not one power of the mass, and how the stars leaving the main sequence in a cluster give its age',
  ],
  steps: [
    // -----------------------------------------------------------------------
    // 1-5: before there is a star
    // -----------------------------------------------------------------------
    {
      sid: 'three-futures',
      stage: pair(THREE_FUTURES),
      type: 'predict',
      reveal: 'the-black-hole',
      title: 'Three stars, three futures',
      body: `On the stage: a red dwarf of a fifth of a solar mass, a star like
             the Sun, and a star of twenty solar masses. All three are on their
             main sequences now, fusing hydrogen in their cores.
             \n\nAll three will stop. Commit to what you think happens, and to
             which one gets there first. You are not expected to get this
             right; a step near the end asks you to look at your answer
             again.`,
      prompt: 'Which of these three changes fastest, and how does it end?',
      options: [
        'The red dwarf, because small things burn out quickly. It fades away.',
        'The Sun, because it is in the middle. It explodes.',
        'The 20 M☉ star, because it is losing energy fastest of the three. Its core collapses.',
        'They all take roughly the same time. Stars are stars.',
      ],
      answer: 2,
      because:
        'The heaviest one, by an enormous margin: its main sequence lasts 8.7 million years against the Sun&rsquo;s 9.9 billion and the red dwarf&rsquo;s 1.1 trillion. "Losing energy fastest" is the right reason - it is about forty thousand times more luminous than the Sun, and light is fuel leaving. The answers about the other two are the two commonest wrong pictures and both get corrected later: the red dwarf does not burn out quickly, it barely changes at all, and the Sun does not explode.',
      tool: stage({
        pace: 'phase',
        pinStaged: true,
        hide: ['order'],
      }),
      tip: 'If you have done "A Universe of Stars" — the companion investigation, which teaches the diagram this one moves across — the stage will be familiar. If not, the next steps recap everything from it that this investigation needs.',
    },
    {
      sid: 'the-cloud',
      stage: protagonist('m100'),
      type: 'explore',
      title: 'Before the star',
      body: `Every star here begins in the same place: a cloud of gas, cold and
             thin and much larger than anything it will become.
             \n\nWhat makes it collapse is its own gravity. Nothing pushes it
             together; every part of it pulls on every other part, and once
             a region is dense enough that its own gravity beats the pressure
             holding it up, it falls inwards and keeps falling.
             \n\nThe panel is showing that as an illustration, and the readout
             is refusing to put numbers on it. Read why.`,
      checklist: [
        'Look at the "the star now" panel: a cloud contracting towards a brightening center',
        'Read the caption underneath it',
        'Read the two rows in the list: "Stage" and "Why there are no numbers"',
        'Notice that the diagram on the left is empty — nothing is plotted yet',
      ],
      tool: evol({ track: 'm100', at: 0.02, autoplay: false, capture: false }),
      tip: 'The diagram is empty on purpose. A cloud has no photosphere, so it has no surface temperature and no luminosity, and putting it somewhere on these axes would be inventing both.',
    },
    {
      sid: 'predict-protostar-power',
      stage: protagonist('m100'),
      type: 'predict',
      reveal: 'contraction-luminosity',
      title: 'What is it running on?',
      body: `The first point the model actually describes is a young star
             on its way to the main sequence. Once it has a surface it has a
             place on the diagram.
             \n\nIt shines. Before you press <strong>Next phase</strong> to
             reach that point and look at the readout, commit to why.`,
      prompt: 'A pre-main-sequence star shines because…',
      options: [
        'it has started fusing hydrogen in its core, just more slowly',
        'it is still contracting, and releasing gravitational energy as it shrinks',
        'it is reflecting light from the cloud around it',
        'it is hot left over from the Big Bang',
      ],
      answer: 1,
      because:
        'It is falling in on itself, and something falling releases energy. The model&rsquo;s first sample shows how much: fifty-six times the Sun&rsquo;s output, from a surface at 4,100 K and a radius fifteen times the Sun&rsquo;s, and it is not yet doing what the Sun does. Half of the gravitational energy released by a contracting gas cloud heats it and the other half is radiated away, and that radiated half is what you are seeing. No sustained hydrogen fusion is happening yet. This matters for a reason beyond bookkeeping: a star that shines is not necessarily a star that is fusing, and fusion starting is not the same event as arriving on the main sequence.',
      tool: evol({ track: 'm100', at: 0.02, autoplay: false }),
      tip: 'Once you have committed, the readout&rsquo;s "About this phase" row has the full version, including what deuterium does before hydrogen gets going.',
    },
    {
      sid: 'contraction-luminosity',
      stage: protagonist('m100'),
      type: 'measure',
      title: 'Shrinking, and shining while it does',
      body: `Move the playhead across the pre-main-sequence stage and watch the
             radius. Use the age slider or the arrow keys — nothing here needs
             you to wait for an animation.
             \n\nRecord the radius near the start of the stage and near its
             end, and the age at each.`,
      fields: [
        { id: 'rEarly', label: 'Radius early on', unit: 'R☉' },
        { id: 'rLate', label: 'Radius near the end', unit: 'R☉' },
        { id: 'ageLate', label: 'Age at the later reading', unit: 'Myr' },
      ],
      validate: v => {
        if (![v.rEarly, v.rLate, v.ageLate].every(x => Number.isFinite(x))) {
          return { level: 'warn', message: 'Three numbers, from the readout.' };
        }
        if (v.rLate >= v.rEarly) {
          return {
            level: 'error',
            message:
              'It should be getting smaller, not larger. Check which reading you took first — the earlier age goes in the first box.',
          };
        }
        return {
          level: 'ok',
          message:
            'Contracting the whole time, and shining the whole time. It is not yet on the main sequence: the readout will not call it that until hydrogen fusion in the core is steady enough to hold the star up on its own.',
        };
      },
      tool: evol({ track: 'm100', phase: 'pre-main-sequence', capture: true }),
      tip: 'This stage lasts about 42 million years for a solar-mass star — a fraction of a per cent of its life, and the readout says so on the "This phase" row.',
    },
    {
      sid: 'the-pms-track',
      stage: protagonist('m100'),
      type: 'question',
      title: 'Which way across the diagram?',
      kind: 'choice',
      body: `Follow the marker along the pre-main-sequence stage and watch
             where it goes on the diagram. The faint gray line is the whole
             track; the bright line is where the star has been so far.
             \n\nRemember the axes: hotter to the left, more luminous upwards.`,
      prompt: 'Across the pre-main-sequence stage, a solar-mass model moves…',
      options: [
        'up and to the right, getting brighter and cooler',
        'down and then left: fainter as it shrinks, then hotter as the core heats',
        'straight down the diagram at constant temperature',
        'nowhere — it sits at one point until fusion starts',
      ],
      answer: 1,
      because:
        'Down first, then left. Shrinking at roughly constant surface temperature makes it fainter, because there is less surface; then as the interior heats up the surface temperature climbs and it moves left. The shape of that path is a real result of the model and not a decoration, and it is one of the places where the diagram is doing work: two quantities you can measure from far away are tracing out what is happening inside something you cannot see.',
      tool: evol({ track: 'm100', phase: 'pre-main-sequence' }),
      tip: 'A common confusion worth settling now: this diagram is not a map of where stars are in space. It is a graph of two properties. Two stars next to each other on it may be nowhere near each other.',
    },

    // -----------------------------------------------------------------------
    // 6-12: the long part, and its end
    // -----------------------------------------------------------------------
    {
      sid: 'compare-two-moments',
      stage: protagonist('m100'),
      type: 'measure',
      title: 'Two moments in one life',
      body: `The Sun&rsquo;s whole life is one track, from the cloud to the white
             dwarf, and you choose which two moments of it to compare.
             \n\nMove the <strong>Through its life</strong> slider to the first
             moment you choose; its value reads as the star&rsquo;s age. Press
             <strong>Freeze this moment</strong>: a copy of the star stays on
             the canvas, labeled with its age. Then move the slider to your
             second moment. The frozen copy keeps the first and the live star
             is the second. Click each star on the canvas to read its card.
             \n\nRecord the age, the luminosity, the radius and the surface
             temperature at each moment. Moments close together show little,
             so the decision is which two show the change you want to claim.`,
      fields: [
        { id: 'ageA', label: 'First moment (frozen copy): age', unit: 'Gyr' },
        {
          id: 'lumA',
          label: 'First moment: luminosity',
          unit: 'L☉',
        },
        { id: 'radA', label: 'First moment: radius', unit: 'R☉' },
        {
          id: 'teffA',
          label: 'First moment: surface temperature',
          unit: 'K',
        },
        { id: 'ageB', label: 'Second moment (live star): age', unit: 'Gyr' },
        {
          id: 'lumB',
          label: 'Second moment: luminosity',
          unit: 'L☉',
        },
        { id: 'radB', label: 'Second moment: radius', unit: 'R☉' },
        {
          id: 'teffB',
          label: 'Second moment: surface temperature',
          unit: 'K',
        },
        {
          id: 'lumRatio',
          label: 'Luminosity, second over first',
          unit: '×',
          compute: v => v.lumB / v.lumA,
          decimals: 2,
        },
        {
          id: 'radRatio',
          label: 'Radius, second over first',
          unit: '×',
          compute: v => v.radB / v.radA,
          decimals: 2,
        },
      ],
      validate: v => {
        const all = [v.ageA, v.lumA, v.radA, v.teffA];
        all.push(v.ageB, v.lumB, v.radB, v.teffB);
        if (all.some(x => !Number.isFinite(x) || x <= 0)) {
          return {
            level: 'warn',
            message:
              'Each moment needs four readings: its age, luminosity, radius and surface temperature. Freeze the first moment, move to the second, and read the frozen star and the live one.',
          };
        }
        if (v.ageA > 12 || v.ageB > 12) {
          return {
            level: 'warn',
            message:
              'No age that large is on this track, which ends near 11.5 billion years. The readout writes young ages in Myr, so type them in Gyr (457 Myr is 0.457 Gyr).',
          };
        }
        // One moment's three readings are tied together: in solar units the
        // luminosity is the radius squared times (T / 5772 K) to the fourth.
        const apart = (l, r, t) =>
          Math.abs(Math.log(l / (r * r * (t / 5772) ** 4))) > 0.06;
        const bad = [];
        if (apart(v.lumA, v.radA, v.teffA)) bad.push('first');
        if (apart(v.lumB, v.radB, v.teffB)) bad.push('second');
        if (bad.length) {
          return {
            level: 'error',
            message: `The ${bad.join(' and ')} moment's luminosity, radius and temperature do not belong together. In solar units the luminosity is the radius squared times the temperature over 5,772 K, raised to the fourth power, so one of the three came from a different moment. Read all three from the same one.`,
          };
        }
        const dLum = Math.log(v.lumB / v.lumA);
        const dRad = Math.log(v.radB / v.radA);
        if (Math.abs(dLum) < 0.1 && Math.abs(dRad) < 0.1) {
          return {
            level: 'error',
            message:
              'These two moments are almost the same star: the luminosity and the radius differ by less than ten per cent. Choose two moments further apart, on different stages or far apart on one stage, and read both again.',
          };
        }
        if (Math.abs(v.ageB - v.ageA) / Math.max(v.ageA, v.ageB) < 0.02) {
          return {
            level: 'warn',
            message:
              'Two readings at the same age cannot differ. Check the ages you wrote down against the frozen star&rsquo;s label and the slider.',
          };
        }
        const [e, l] = v.ageA <= v.ageB ? ['A', 'B'] : ['B', 'A'];
        const hot = v['teff' + l] / v['teff' + e] - 1;
        // Three significant figures, written without toPrecision.
        const say = x => {
          if (x === 0) return '0';
          const k = Math.floor(Math.log10(x)) - 2;
          return String(
            k >= 0
              ? Math.round(x / 10 ** k) * 10 ** k
              : Math.round(x * 10 ** -k) / 10 ** -k
          );
        };
        const up = v['lum' + l] > v['lum' + e];
        const side =
          Math.abs(hot) < 0.05
            ? 'almost straight ' + (up ? 'up' : 'down')
            : (up ? 'up' : 'down') +
              ' and to the ' +
              (hot > 0 ? 'left' : 'right');
        return {
          level: 'ok',
          message: `From ${say(v['age' + e])} to ${say(v['age' + l])} billion years the luminosity changed by a factor of ${say(v['lum' + l] / v['lum' + e])}, the radius by ${say(v['rad' + l] / v['rad' + e])}, and the surface temperature ${hot === 0 ? 'stayed exactly the same' : `${hot > 0 ? 'rose' : 'fell'} by ${say(Math.abs(hot) * 100)} per cent`}. On the H-R diagram that is ${side}. Whether those two moments show the change you meant to claim is the decision: a pair closer together on one stage shows less, and a pair on different stages shows the changes the next steps are about.`,
        };
      },
      tool: evol({
        track: 'm100',
        at: 0.02,
        autoplay: false,
        freeze: true,
        capture: true,
      }),
      tip: 'The frozen copy is a record: nothing writes to it again, and it keeps the age it was frozen at. If the two cards read the same, the slider is still where you froze it.',
    },
    {
      sid: 'compare-young-and-old',
      // Both stars on the canvas, not just on the card. They are the same
      // model at two ages, which is the one comparison in this lesson that
      // holds the star fixed and varies the time.
      stage: pair([
        {
          role: 'young',
          name: 'Young (0.46 Gyr)',
          track: 'm100',
          ageYr: 4.6e8,
        },
        {
          role: 'old',
          name: 'Leaving the main sequence (9.9 Gyr)',
          track: 'm100',
          ageYr: 9.9e9,
        },
      ]),
      type: 'measure',
      title: 'Then and now, side by side',
      body: `Two versions of the same star are on the comparison stage: the
             solar-mass model at 0.46 Gyr, and the same model at the end of its
             main sequence.
             \n\nRead both radii and save the comparison to your notebook. This
             is the smallest change in this whole investigation and it still amounts
             to a star nearly three quarters as big again.`,
      fields: [
        { id: 'rStart', label: 'Radius at 0.46 Gyr', unit: 'R☉' },
        { id: 'rEnd', label: 'Radius at the end', unit: 'R☉' },
      ],
      validate: v => {
        if (![v.rStart, v.rEnd].every(x => Number.isFinite(x))) {
          return { level: 'warn', message: 'Both radii, from the list.' };
        }
        if (v.rEnd <= v.rStart) {
          return {
            level: 'error',
            message:
              'The radius at the end should be the larger of the two. Check that each reading is in the right box.',
          };
        }
        return {
          level: 'ok',
          message:
            'About 0.90 to 1.56 solar radii. Hold on to that number: three steps from now the same star is a hundred and seventy times the size of the Sun, and the contrast between those two changes is the point of this part of the investigation.',
        };
      },
      tool: stage({
        pace: 'phase',
        pinStaged: true,
        hide: ['order'],
        capture: true,
      }),
      tip: 'Both are the same star, and both are standing on the canvas — click either one to read it.',
    },
    {
      sid: 'predict-what-runs-out',
      stage: protagonist('m100'),
      type: 'predict',
      reveal: 'the-interior',
      title: 'What exactly runs out?',
      body: `The main sequence ends. Something has been used up.
             \n\nThink about where fusion is happening before you answer. The
             Sun is 71 per cent hydrogen by mass, and fusion happens only where
             it is hot enough and dense enough.`,
      prompt: 'When a star leaves the main sequence, what has run out?',
      options: [
        'All the hydrogen in the star',
        'The hydrogen in the core, where it was hot enough to fuse',
        'The star&rsquo;s gravity',
        'Its helium, which it had been fusing all along',
      ],
      answer: 1,
      because:
        'Only the core&rsquo;s hydrogen - a few per cent of the star&rsquo;s mass. Most of the hydrogen is still there, sitting in the envelope where it has never been hot enough to fuse and where it is not mixed down into the core. That is why what happens next happens: a shell of that hydrogen, just outside the spent core, is now hot enough to burn, and the star does not go out. It gets very much brighter. This is the single most common misunderstanding about stellar evolution and the next four steps are about it.',
      tool: evol({ track: 'm100', phase: 'main-sequence' }),
      tip: 'A star has no way to stir fresh hydrogen down into its core - not one like the Sun, anyway. The 0.2 solar-mass star in step 20 does, and that is why its life is so different.',
    },
    {
      sid: 'the-interior',
      stage: protagonist('m100'),
      type: 'explore',
      title: 'What is burning now',
      body: `Turn on the <strong>interior schematic</strong> and step forward
             from the end of the main sequence.
             \n\nBe careful about what this picture is. The bundled tracks are
             surface quantities: a temperature, a luminosity, a mass. They
             contain no radial structure at all, so the sizes of the shells you
             see are chosen to be legible and mean nothing. What the picture
             does carry is which process is releasing the energy, which the
             track&rsquo;s phase does determine.`,
      checklist: [
        'Press "Interior schematic" to turn it on',
        'On the main sequence: a filled core, burning hydrogen',
        'Press "Next phase" to reach the red-giant branch',
        'Now: a ring outside the core, and a core that is no longer the energy source',
        'Read the "The interior" row in the list, which says what the picture is not',
        'Turn the schematic off again and notice nothing else changes',
      ],
      tool: evol({
        track: 'm100',
        phase: 'main-sequence',
        interior: true,
      }),
      tip: 'The core has not stopped mattering — it is contracting and heating, and that is what makes the shell around it hot enough to burn. It has just stopped being where the energy comes from.',
    },
    {
      sid: 'core-in-envelope-out',
      stage: protagonist('m100'),
      type: 'measure',
      title: 'The core shrinks, the star swells',
      body: `The two things happening at once are the hardest part of this
             story to hold in your head, and they are opposite: the core
             contracts, and the envelope expands enormously.
             \n\nFollow the red-giant branch from its start to its tip, and
             record the star at both ends. Use <strong>Next phase</strong> to
             find the boundaries.`,
      fields: [
        {
          id: 'rStart',
          label: 'Radius at the start of the branch',
          unit: 'R☉',
        },
        { id: 'rTip', label: 'Radius at the tip', unit: 'R☉' },
        { id: 'tTip', label: 'Surface temperature at the tip', unit: 'K' },
      ],
      validate: v => {
        if (![v.rStart, v.rTip, v.tTip].every(x => Number.isFinite(x))) {
          return { level: 'warn', message: 'Three numbers, from the readout.' };
        }
        if (v.rTip < v.rStart * 5) {
          return {
            level: 'warn',
            message:
              'The tip is much larger than that. Drag the playhead to the end of the red-giant branch — the readout&rsquo;s Radius row climbs into the hundreds.',
          };
        }
        if (v.tTip > 4200) {
          return {
            level: 'warn',
            message:
              'That temperature is too warm for the tip. Keep going to the end of the branch and read the Surface temperature row there.',
          };
        }
        return {
          level: 'ok',
          message:
            'From about 1.6 to about 173 solar radii: a hundredfold in radius. The next step asks what the radius and the tip temperature you recorded mean for the star&rsquo;s place on the diagram.',
        };
      },
      tool: evol({
        track: 'm100',
        phase: 'red-giant-branch',
        interior: true,
        capture: true,
      }),
      tip: 'The branch begins where the main sequence ends and ends where helium ignites, and Previous phase and Next phase land on those boundaries.',
    },

    // -----------------------------------------------------------------------
    // 11-19: giant, ejection, and the cinder
    // -----------------------------------------------------------------------
    {
      sid: 'predict-direction',
      stage: protagonist('m100'),
      type: 'predict',
      reveal: 'measure-the-giant',
      title: 'Which way does it go?',
      body: `You recorded the radius and the surface temperature at the start
             and at the tip of the red-giant branch. Those two numbers already
             say something about where the star sits on the diagram.
             \n\nWork out which way the star moves as it leaves the main
             sequence, and commit before you step the playhead forward to
             watch the marker.`,
      prompt: 'Leaving the main sequence, the star moves…',
      options: [
        'up and to the left — brighter and hotter',
        'up and to the right — brighter and cooler',
        'down and to the right — fainter and cooler',
        'along the main sequence to a lower position',
      ],
      answer: 1,
      because:
        'Up and to the right, and the bright line on the diagram shows it doing exactly that: cooler at the surface, which is to the right, and far more luminous overall, which is up. Its surface is cooler because it is spread over a hundred times the radius, ten thousand times the area; each square meter radiates less, and there are so many more of them that the total goes up by a factor of a thousand. "Up and right" is a combination the main sequence never contains, which is why the giant region is somewhere else on the diagram rather than an extension of the band. And note what it is not doing: it is not sliding down the main sequence. Nothing does that.',
      tool: evol({ track: 'm100', at: 0.02, autoplay: false }),
      tip: 'You are watching the diagram earn its keep. Two measurable numbers, and the path they trace tells you the star has stopped burning hydrogen in its core.',
    },
    {
      sid: 'measure-the-giant',
      stage: protagonist('m100'),
      type: 'measure',
      title: 'The giant, measured',
      body: `Park at the tip of the red-giant branch — the largest and coolest
             this star gets on this branch — and record all three properties
             together, plus its mass.
             \n\nSave it to the notebook: step 13 compares it with what you
             measured at step 7.`,
      fields: [
        { id: 'teff', label: 'Surface temperature', unit: 'K' },
        { id: 'lum', label: 'Luminosity', unit: 'L☉' },
        { id: 'radius', label: 'Radius', unit: 'R☉' },
        { id: 'mass', label: 'Mass now', unit: 'M☉' },
      ],
      validate: v => {
        if (![v.teff, v.lum, v.radius, v.mass].every(x => Number.isFinite(x))) {
          return { level: 'warn', message: 'All four, from the readout.' };
        }
        if (v.mass > 1.05 || v.mass < 0.85) {
          return {
            level: 'warn',
            message:
              'The mass should still be close to one solar mass. Almost nothing has been lost yet — that comes later.',
          };
        }
        if (v.radius < 100) {
          return {
            level: 'warn',
            message:
              'Not at the tip yet. Keep going along the branch until the radius stops climbing.',
          };
        }
        return {
          level: 'ok',
          message:
            'About 3,100 K, 2,400 solar luminosities, 173 solar radii — and still 0.95 solar masses. It is enormous and it is very nearly as heavy as it always was. A giant is a stage, not a heavyweight.',
        };
      },
      tool: evol({ track: 'm100', phase: 'red-giant-branch', capture: true }),
      tip: 'Two thousand four hundred times the Sun&rsquo;s output from a surface at half the Sun&rsquo;s temperature. Only the area can do that.',
    },
    {
      sid: 'true-size-then-and-now',
      stage: protagonist('m100'),
      type: 'explore',
      title: 'To scale, and beside itself',
      body: `Park the playhead on the main sequence and press
             <strong>Freeze this moment</strong>. A copy of the star as it is
             right now stays on the canvas, labeled with the age it was taken
             at, and stops there for good — nothing that follows will change
             it.
             \n\nNow run forward to the tip of the red-giant branch. The
             frozen copy is still the size it was; the live star beside it is
             not. Both are on the canvas, on one scale, at once.
             \n\nThe star panel does the same thing in miniature. In
             <strong>true size</strong> the whole life is drawn on one scale,
             set by the largest this star ever gets — which is why it is a
             speck for most of its life. It is a speck compared with what it
             becomes.`,
      checklist: [
        'Park on the main sequence and press "Freeze this moment"',
        'Check the frozen copy&rsquo;s label — it carries the age it was taken at',
        'Run the playhead to the tip of the red-giant branch',
        'Compare the two on the canvas, and click each to read its card',
        'Set the star panel to true size and watch the same contrast in the panel',
        'Switch to "fit the box" and read the caption — it now says the size means nothing',
      ],
      tool: evol({
        track: 'm100',
        phase: 'main-sequence',
        // The frozen copy is the point of this screen, so the button is here
        // and nowhere else: a snapshot left on a screen that was not asking
        // for one is clutter, and js/investigations.js drops them all on the
        // way out.
        freeze: true,
        // Parked, not running. "Freeze this moment" on a screen that is
        // already moving freezes whichever moment the animation happened to
        // have reached while the reader was reading the instructions - which
        // is not a moment they chose, and the whole exercise is about
        // choosing one.
        autoplay: false,
      }),
      tip: 'The frozen copy is a record, not a second star. Nothing writes to it again — the playhead drives the role it was copied from, and the copy has its own.',
    },
    {
      sid: 'helium-and-the-loop',
      stage: protagonist('m100'),
      type: 'question',
      title: 'After helium ignites',
      kind: 'choice',
      body: `Press <strong>Next phase</strong> past the tip. Helium ignites in
             the core, and then the star burns it for a while.
             \n\nWatch what the marker does.`,
      prompt: 'After helium ignites, the model star…',
      options: [
        'continues smoothly to larger and cooler values',
        'drops sharply in luminosity and moves back towards hotter values, then works its way out again',
        'returns to exactly where it was on the main sequence',
        'stops changing until it dies',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'keepsSwelling',
          option: 0,
          say: 'The model does not simply carry on. Helium ignition changes what supports the core, and a star supported differently sits somewhere else on the diagram. Look at where the marker goes after the tip.',
        },
      ],
      because:
        'It falls and moves left, and then climbs again on the asymptotic giant branch. The core is now supported by burning helium rather than by contracting, and a star supported differently sits somewhere different. The reason this step exists is that "and then it just keeps getting bigger and redder until it dies" is a tidier story than the truth, and this investigation follows each track&rsquo;s actual sequence rather than straightening it. Different masses do different things here; the 5 solar-mass model loops further left than this one does.',
      tool: evol({ track: 'm100', phase: 'core-helium-burning' }),
      tip: 'The helium-ignition stage itself lasts under two million years — the readout&rsquo;s "This phase" row puts it at about 0.02 per cent of the star&rsquo;s life.',
    },
    {
      sid: 'the-agb-and-the-wind',
      stage: protagonist('m100'),
      type: 'measure',
      title: 'Losing itself',
      body: `Step forward through the asymptotic giant branch. The star swells
             again, and this time something else is happening: it is blowing
             its outer layers away.
             \n\nWatch the <strong>Mass</strong> row. Record what it has left
             at the end of the thermally-pulsing stage, and what it started
             with.`,
      fields: [
        { id: 'born', label: 'Mass at birth', unit: 'M☉' },
        { id: 'now', label: 'Mass at the end of the AGB', unit: 'M☉' },
        {
          id: 'lost',
          label: 'Lost',
          unit: 'M☉',
          compute: v => v.born - v.now,
          decimals: 2,
        },
      ],
      validate: v => {
        if (![v.born, v.now].every(x => Number.isFinite(x))) {
          return { level: 'warn', message: 'Both masses, from the readout.' };
        }
        if (v.now >= v.born) {
          return {
            level: 'error',
            message: 'It is losing mass, not gaining it. Check the order.',
          };
        }
        if (v.now > 0.75) {
          return {
            level: 'warn',
            message:
              'Keep going: most of the loss happens near the end of the asymptotic giant branch. Press "Next phase" until the phase changes to the exposed core.',
          };
        }
        return {
          level: 'ok',
          message:
            'It ends with about 0.54 solar masses of the 1.00 it was born with. Nearly half of the star is now expanding away from it as gas — and that gas is the next step.',
        };
      },
      tool: evol({
        track: 'm100',
        phase: 'thermally-pulsing-agb',
        capture: true,
      }),
      tip: 'The shells drawn around the star in the panel are that lost material, seeded so they are in the same place every run. They are an illustration of an amount the model does record, not a simulation of a wind.',
    },
    {
      sid: 'not-a-supernova',
      stage: protagonist('m100'),
      type: 'predict',
      reveal: 'planetary-nebula',
      title: 'Is that an explosion?',
      body: `Half a star has just come off. That sounds violent.
             \n\nCommit before you read on.`,
      prompt:
        'A solar-mass star shedding half its mass at the end of its life is…',
      options: [
        'a supernova — this is how stars like the Sun explode',
        'a slow wind over hundreds of thousands of years, with no explosion at all',
        'a collision with another star',
        'the star collapsing inward, not outward',
      ],
      answer: 1,
      because:
        'A wind. Strong for a star, glacial for an explosion: the material leaves over hundreds of thousands of years at speeds of tens of kilometers per second, not the tens of thousands a supernova reaches. Nothing detonates and nothing collapses. The readout for this track says so where it names the endpoint: "A visible supernova? No. Nothing here explodes." The Sun will not explode, and the stars where something does come later in this investigation. A supernova needs a core massive enough to collapse. The Sun&rsquo;s will end up at about 0.54 solar masses, and electron degeneracy holds that up indefinitely.',
      tool: evol({ track: 'm100', phase: 'post-agb-and-cooling' }),
      tip: 'Mass is the quantity to think about: how much the star has lost, and how much it keeps.',
    },
    {
      sid: 'planetary-nebula',
      stage: protagonist('m100'),
      type: 'read',
      title: 'A planetary nebula, which is not made of planets',
      body: `The envelope has gone. What is left in the middle is the exposed
             core — very hot, because it was the inside of a star — and the gas
             around it glows because that core is lighting it up.
             \n\nThe name is a historical accident. Eighteenth-century
             observers saw small round greenish discs in their telescopes,
             thought they looked like planets, and the name stuck. There are no
             planets involved and never were.
             \n\nTwo things this model does not tell you. When the nebula
             becomes visible is not the instant the envelope left: the gas has
             to be ionized by the central star, which happens as that star
             heats up over thousands of years. And how long it lasts — a few
             tens of thousands of years before it disperses — is not in these
             tracks either. The star is followed; the gas is not.`,
      tool: evol({ track: 'm100', phase: 'post-agb-and-cooling' }),
      tip: 'The exposed core crosses the diagram almost horizontally at this stage: its luminosity barely changes while its surface temperature climbs from about 5,000 K to nearly 100,000 K.',
    },
    {
      sid: 'white-dwarf-cooling',
      stage: protagonist('m100'),
      type: 'measure',
      title: 'The cinder',
      body: `Run to the end of the track. What is left is a white dwarf: the
             exposed core, no longer fusing anything, cooling.
             \n\nRecord it. Then think about the last row you are about to
             read: it is still putting out more light than the Sun, and there
             is no fusion anywhere in it.`,
      fields: [
        { id: 'teff', label: 'Surface temperature', unit: 'K' },
        { id: 'lum', label: 'Luminosity', unit: 'L☉' },
        { id: 'radius', label: 'Radius', unit: 'R☉' },
      ],
      validate: v => {
        if (![v.teff, v.lum, v.radius].every(x => Number.isFinite(x))) {
          return { level: 'warn', message: 'All three, from the readout.' };
        }
        if (v.radius > 0.1) {
          return {
            level: 'warn',
            message:
              'Not at the end of the track yet. Drag the playhead all the way to the right.',
          };
        }
        return {
          level: 'ok',
          message:
            'About 48,000 K, 1.6 solar luminosities, 0.018 solar radii — roughly twice the size of the Earth, holding 0.54 solar masses. It shines because it is hot, and it is hot because it used to be the inside of a star. Nothing is being burned. It will cool for longer than the Universe has existed.',
        };
      },
      tool: evol({ track: 'm100', phase: 'end', capture: true }),
      tip: 'A white dwarf is not a small ordinary star. Nothing holds it up against gravity except the resistance of its own electrons to being packed closer, and that does not run out.',
    },
    {
      sid: 'how-long-was-each-part',
      stage: protagonist('m100'),
      type: 'measure',
      title: 'How long each part really took',
      body: `The playhead has spent about the same amount of screen time on
             each stage. The star did not.
             \n\nThe readout&rsquo;s <strong>This phase</strong> row gives the
             real duration of whichever stage you are parked in, and the share
             of the playback it is getting. Visit two stages and compare.`,
      fields: [
        { id: 'ms', label: 'Main sequence lasts', unit: 'Gyr' },
        { id: 'rgb', label: 'Red-giant branch lasts', unit: 'Gyr' },
        { id: 'agb', label: 'Thermally-pulsing AGB lasts', unit: 'Myr' },
      ],
      validate: v => {
        if (![v.ms, v.rgb, v.agb].every(x => Number.isFinite(x))) {
          return {
            level: 'warn',
            message: 'Three durations, from the readout.',
          };
        }
        if (v.ms < 5 || v.ms > 15) {
          return {
            level: 'warn',
            message:
              'The main sequence is about 9.9 billion years — 9.88 Gyr on the readout.',
          };
        }
        if (v.agb > 100) {
          return {
            level: 'warn',
            message:
              'The thermally-pulsing stage is measured in millions, not billions. The readout gives it in Myr.',
          };
        }
        return {
          level: 'ok',
          message:
            'Roughly 9.9 billion, 1.4 billion, and 1.4 million years. The last of those is a ten-thousandth of the first, and the playback gives it a third of the playhead. Nothing about how long a stage takes on screen means anything, and the readout says so on every stage.',
        };
      },
      tool: evol({ track: 'm100', phase: 'main-sequence', capture: true }),
      tip: 'Press "Change what the playhead paces" to switch to time pacing and watch everything after the main sequence collapse into the last sliver. Both clocks are honest about different things.',
    },

    // -----------------------------------------------------------------------
    // 20-29: the two ends of the mass range
    // -----------------------------------------------------------------------
    {
      sid: 'predict-the-red-dwarf',
      stage: protagonist('m020'),
      type: 'predict',
      reveal: 'the-same-age',
      title: 'The star that does none of this',
      body: `The 0.2 solar-mass model is on the stage, at the start of its
             track.
             \n\nIt is 13.8 billion years since the Universe began.
             Predict what this star looks like at the Sun&rsquo;s present age,
             and then at the age of the Universe.`,
      prompt: 'A 0.2 M☉ star, between 4.6 and 13.8 billion years old…',
      options: [
        'becomes a red giant, like the Sun will, only sooner',
        'has barely changed at all — a few per cent in luminosity',
        'has already died and left a white dwarf',
        'has burned out and gone dark',
      ],
      answer: 1,
      because:
        'Almost nothing happens. Between 4.6 and 13.8 billion years its luminosity goes from 0.00478 to 0.00496 solar - under four per cent - and its radius from 0.221 to 0.224 solar radii. It is fully convective, so it can stir fresh hydrogen down into its core rather than being stuck with what is already there, and it burns what it has extraordinarily slowly. Its main sequence lasts 1.1 trillion years. The two wrong answers here are the two ways students are usually taught to think about small stars, and both give them the Sun&rsquo;s future.',
      tool: evol({ track: 'm020', at: 0.02, autoplay: false }),
      tip: 'Press "Next phase" and notice there is nowhere to go: this track has a pre-main sequence and a main sequence and then it stops.',
    },
    {
      sid: 'the-same-age',
      // The controlled comparison, on the canvas: two different stars, one
      // age. Compare with `compare-young-and-old`, which holds the star fixed
      // and varies the age, and with the fraction-of-life comparison the
      // readout names underneath.
      stage: pair([
        {
          role: 'dwarf',
          name: '0.2 M☉ at 4.6 Gyr',
          track: 'm020',
          ageYr: 4.6e9,
        },
        { role: 'sun', name: '1 M☉ at 4.6 Gyr', track: 'm100', ageYr: 4.6e9 },
      ]),
      type: 'measure',
      title: 'The same age, two stars',
      body: `A controlled comparison, and it is worth being clear which kind:
             this is <em>the same age</em>, not the same fraction of a life.
             Both stars are 4.6 billion years old. One is halfway through its
             main sequence and the other has done four thousandths of it.
             \n\nRecord both, and the ratio of their luminosities.`,
      fields: [
        {
          id: 'sun',
          label: 'Sun-like star, luminosity at 4.6 Gyr',
          unit: 'L☉',
        },
        {
          id: 'dwarf',
          label: '0.2 M☉ star, luminosity at 4.6 Gyr',
          unit: 'L☉',
        },
        {
          id: 'ratio',
          label: 'How many times brighter the Sun-like one is',
          unit: '×',
          compute: v => v.sun / v.dwarf,
          decimals: 0,
        },
      ],
      validate: v => {
        if (![v.sun, v.dwarf].every(x => Number.isFinite(x) && x > 0)) {
          return {
            level: 'warn',
            message: 'Both luminosities, from the readout.',
          };
        }
        const r = v.sun / v.dwarf;
        if (r < 100 || r > 500) {
          return {
            level: 'warn',
            message:
              'That is not the ratio the models give. About 1.11 and 0.0048 solar luminosities, both at 4.6 Gyr.',
          };
        }
        return {
          level: 'ok',
          message:
            'About 230 times. And the honest caveat on the trillion-year figure: no 0.2 solar-mass star has ever finished its main sequence, anywhere, because the Universe is a thousandth of that age. It is a model integrated forward, not an observed lifetime, and nothing can check it.',
        };
      },
      tool: stage({
        pace: 'phase',
        pinStaged: true,
        hide: ['order'],
        capture: true,
      }),
      tip: 'Comparing at the same age and comparing at the same fraction of a life are different experiments and answer different questions. The comparison you design near the end asks you to pick one deliberately.',
    },
    {
      sid: 'predict-massive-lifetime',
      stage: protagonist('m2000'),
      type: 'predict',
      reveal: 'massive-versus-sun',
      title: 'Twenty solar masses',
      body: `Now the other end. The 20 solar-mass model is on the stage, at
             the start of its track. On its main sequence it sits at about
             43,000 solar luminosities, at 35,000 K.
             \n\nIt has twenty times the Sun&rsquo;s fuel. Predict how long its
             main sequence lasts.`,
      prompt: 'The main-sequence lifetime of a 20 M☉ star is about…',
      options: [
        '200 billion years — twenty times the Sun&rsquo;s',
        '10 billion years — about the same as the Sun&rsquo;s',
        '9 million years',
        '9 thousand years',
      ],
      answer: 2,
      because:
        'Nine million years: about a thousandth of the Sun&rsquo;s. Twenty times the fuel and forty thousand times the rate of spending it. This is the single most useful consequence of the steep relation between mass and luminosity, and it is why the massive stars in any region of a galaxy are always the young ones - a star like this cannot be old, because nothing that bright lasts. The readout gives it as 8.65 Myr on the "This phase" row while you are parked on the main sequence.',
      tool: evol({ track: 'm2000', at: 0.02, autoplay: false }),
      tip: 'Commit before you move the playhead: the readout&rsquo;s "This phase" row gives a duration for whichever phase you are parked on.',
    },
    {
      sid: 'massive-versus-sun',
      stage: protagonist('m2000'),
      type: 'measure',
      title: 'What that costs',
      body: `Put the two numbers side by side: how much more light, and how
             much less time.
             \n\nRead the luminosity from each star&rsquo;s main sequence and
             the main-sequence duration from the "This phase" row.`,
      fields: [
        { id: 'lumSun', label: 'Sun-like, luminosity', unit: 'L☉' },
        { id: 'lumBig', label: '20 M☉, luminosity', unit: 'L☉' },
        { id: 'msSun', label: 'Sun-like, main sequence', unit: 'Gyr' },
        { id: 'msBig', label: '20 M☉, main sequence', unit: 'Myr' },
      ],
      validate: v => {
        const all = [v.lumSun, v.lumBig, v.msSun, v.msBig];
        if (all.some(x => !Number.isFinite(x) || x <= 0)) {
          return { level: 'warn', message: 'Four numbers, all positive.' };
        }
        if (v.lumBig / v.lumSun < 5000) {
          return {
            level: 'warn',
            message:
              'The 20 M☉ figure is in the tens of thousands of solar luminosities.',
          };
        }
        if (v.msBig > 100) {
          return {
            level: 'warn',
            message:
              'Its main sequence is measured in millions of years, not billions. The readout gives it in Myr.',
          };
        }
        return {
          level: 'ok',
          message:
            'Roughly forty thousand times the light for about a thousandth of the time. Multiply those out and the heavy star gets through about forty times as much fuel in total — which it has, being twenty times the mass and burning a larger fraction of it.',
        };
      },
      tool: evol({ track: 'm2000', phase: 'main-sequence', capture: true }),
      tip: 'You can pin the Sun-like track as a ghost with "Keep this track to compare", then switch stars: the dashed line stays on the diagram behind the new one.',
    },
    {
      sid: 'supergiant-and-burning',
      stage: protagonist('m2000'),
      type: 'explore',
      title: 'A supergiant, and what is burning in it',
      body: `Follow the 20 solar-mass model past its main sequence with the
             interior schematic on. It expands to over a thousand solar radii
             — five times the radius of the Earth&rsquo;s orbit — while losing
             nearly six solar masses to its wind.
             \n\nThe schematic changes as the energy source does. Remember what
             it is: a picture of which process is running, not a structure.`,
      checklist: [
        'Turn on the interior schematic',
        'Step through: main sequence, expansion, helium ignition, core helium burning',
        'Watch the Radius row climb past 1,000 solar radii',
        'Watch the Mass row fall from 20 towards 14',
        'Reach "Advanced burning" — the last phase this model has',
        'Read what the readout says about where the track stops',
      ],
      tool: evol({
        track: 'm2000',
        phase: 'core-helium-burning',
        interior: true,
      }),
      tip: 'Six solar masses lost to a wind — more than the entire mass of most stars. Massive stars return most of themselves to space before they do anything dramatic.',
    },
    {
      sid: 'why-iron-stops-it',
      stage: protagonist('m2000'),
      type: 'question',
      title: 'Why it cannot keep going',
      kind: 'short',
      body: `A massive star burns hydrogen to helium, helium to carbon and
             oxygen, and — beyond where these tracks stop — carbon to heavier
             things, in shells, each stage faster than the one before.
             \n\nThe sequence ends at iron. Everything before iron releases
             energy when it fuses; iron does not. Fusing iron takes energy in
             rather than giving it out.
             \n\nThe star has been holding itself up against its own gravity
             with the energy released in its core.`,
      prompt:
        'In two or three sentences: why does an iron core end the star, when a helium core did not?',
      rubric:
        'Full credit needs the link between fusion and support. A star is held up by pressure, and that pressure is maintained by energy released in the core; when core hydrogen ran out the star could contract, heat, and start burning something else, so the support was restored. Iron is where that stops working, because fusing iron absorbs energy rather than releasing it - so contraction no longer buys a new energy source, and there is nothing left to halt it. Credit an answer that gets "iron fusion does not release energy, so there is no new source to restore the pressure". Do NOT credit "the star runs out of fuel", which is the answer for a white dwarf and is wrong here: an iron core is surrounded by plenty of unburnt material. Do not credit an answer that treats iron as simply the last element that exists.',
      tool: evol({ track: 'm2000', phase: 'advanced-burning', interior: true }),
      tip: 'These tracks stop at carbon ignition, before any of that happens. Everything from carbon onwards is described here in words and is not in the model — the readout says where it stopped and with how much mass.',
    },
    {
      sid: 'predict-core-and-envelope',
      stage: protagonist('m1000'),
      type: 'predict',
      reveal: 'the-neutron-star',
      title: 'Two different fates in one star',
      body: `At the end of its track, a 10 solar-mass star&rsquo;s core is about to collapse. The outer layers — most of the
             star&rsquo;s mass — are a long way out and are not, yet, doing
             anything.
             \n\nPredict what happens to each.`,
      prompt: 'When the core collapses, the core and the envelope…',
      options: [
        'both collapse together into the remnant',
        'both are blown away, leaving nothing behind',
        'the core collapses into a compact remnant and the envelope may be blown outwards',
        'the envelope collapses first and crushes the core',
      ],
      answer: 2,
      because:
        'They part company. The core collapses in about a second to something a few tens of kilometers across; whether the envelope is expelled is a separate question with a separate answer, and it is not always yes. Where the explosion succeeds, the ejecta and the remnant are two different objects with two different fates: the ejecta enrich the interstellar medium, the remnant stays. Where it fails, the envelope falls back in and there is no bright supernova at all. The neutron star and the black hole, in the next steps, are those two cases.',
      tool: evol({ track: 'm1000', at: 0.02, autoplay: false }),
      tip: 'This is a prediction about the model&rsquo;s endpoint prescription, not about the track — the track has already stopped by here, and the readout says so.',
    },
    {
      sid: 'the-neutron-star',
      stage: protagonist('m1000'),
      type: 'measure',
      title: 'A neutron star, and how we know',
      body: `Run the 10 solar-mass model to the end. The track stops at carbon
             ignition with 9.4 solar masses left; what happens after that is
             not in it.
             \n\nThe readout tells you where the answer comes from instead.
             Record what it says, and notice how carefully it is worded.`,
      fields: [
        { id: 'remnant', label: 'Mass of the remnant', unit: 'M☉' },
        { id: 'atStop', label: 'Mass when the track stopped', unit: 'M☉' },
      ],
      validate: v => {
        if (![v.remnant, v.atStop].every(x => Number.isFinite(x))) {
          return { level: 'warn', message: 'Both masses, from the readout.' };
        }
        if (v.remnant > 3) {
          return {
            level: 'warn',
            message:
              'The remnant is far lighter than that — the readout gives it as about 1.4 solar masses, with the sources spanning 1.2 to 1.6.',
          };
        }
        if (v.atStop < 8) {
          return {
            level: 'warn',
            message:
              'The "How this is known" row gives the mass the track still had when it stopped: about 9.4 solar masses.',
          };
        }
        return {
          level: 'ok',
          message:
            'About 1.4 solar masses left from 9.4 — the rest is ejecta. And the crucial line: that 1.4 is not from the track. It is a published result quoted for a star of this mass, and the readout names the paper. Nothing in Gravitas computed it.',
        };
      },
      tool: evol({ track: 'm1000', phase: 'end', capture: true }),
      tip: 'The expanding rings in the panel are an illustration of an event, not a calculation of one, and they are deliberately kept off the diagram — a supernova&rsquo;s brightness is a transient lasting weeks and is not the star&rsquo;s photospheric luminosity.',
    },
    {
      sid: 'neutron-star-scale',
      stage: protagonist('m1000'),
      type: 'question',
      title: 'How small, and why you might never see it',
      kind: 'choice',
      body: `The white dwarf you measured at step 18 was about twice the radius
             of the Earth, holding 0.54 solar masses. This neutron star holds
             about 1.4 solar masses in roughly twenty kilometers across.
             \n\nIt is often said that neutron stars are pulsars. Think about
             what that claim requires.`,
      prompt: 'A neutron star is observed as a pulsar when…',
      options: [
        'always — every neutron star is a pulsar',
        'it is spinning, has a strong magnetic field, and its beam happens to sweep across us',
        'it is close enough to see',
        'it is still inside its supernova remnant',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'everyNeutronStarPulses',
          option: 0,
          say: 'Not every neutron star is seen as a pulsar. A pulsar is a neutron star whose beam happens to sweep across us, so the geometry has to be right, and older ones stop pulsing at all.',
        },
      ],
      because:
        'Three conditions, and the last one is luck. A pulsar is a neutron star whose beam happens to point our way once per rotation; if the geometry is wrong we never see the pulses, however close it is. Many neutron stars are not observed as pulsars at all, and older ones slow down and stop producing detectable pulses regardless of geometry. Nothing in this lab models any of it - the endpoint here is a mass and a kind, and calling it a pulsar would be adding a claim the model does not make.',
      tool: evol({ track: 'm1000', phase: 'end' }),
      tip: 'Twenty kilometers for 1.4 solar masses is a few billion tonnes in a teaspoon. It has no photosphere in the ordinary sense, which is why it has no place on the diagram.',
    },
    {
      sid: 'the-black-hole',
      stage: protagonist('m4000'),
      type: 'measure',
      // The opening prediction is settled here, beside what the student read
      // for the Sun-like and the 20 solar-mass stars.
      evidence: [
        { step: 'massive-versus-sun', field: 'lumBig' },
        { step: 'massive-versus-sun', field: 'msSun' },
        { step: 'massive-versus-sun', field: 'msBig' },
      ],
      compare:
        'The 20 M☉ star&rsquo;s main sequence is about a thousandth of the Sun&rsquo;s because it is about forty thousand times as luminous: light is fuel leaving. The red dwarf does not burn out quickly, it barely changes in any time that has passed, and the Sun does not explode.',
      title: 'And one that probably does not explode',
      body: `Switch to the 40 solar-mass model and run it to the end.
             \n\nRead the whole endpoint section carefully. It contains three
             admissions that the neutron-star case did not need, and they are
             the point of this step.`,
      fields: [
        { id: 'atStop', label: 'Mass when the track stopped', unit: 'M☉' },
        { id: 'lo', label: 'Lowest remnant mass the sources give', unit: 'M☉' },
        { id: 'hi', label: 'Highest', unit: 'M☉' },
      ],
      validate: v => {
        if (![v.atStop, v.lo, v.hi].every(x => Number.isFinite(x))) {
          return { level: 'warn', message: 'Three numbers, from the readout.' };
        }
        if (v.hi <= v.lo) {
          return {
            level: 'error',
            message: 'The range runs low to high — check the order.',
          };
        }
        if (v.hi / v.lo < 2) {
          return {
            level: 'warn',
            message:
              'The range the readout gives is wider than that: 10 to 35 solar masses.',
          };
        }
        return {
          level: 'ok',
          message:
            'Three admissions: the track stopped earlier here than for any other massive star — during helium ignition, with 35 of the original 40 solar masses still present; the remnant mass is a range spanning a factor of three and not a number; and a bright supernova is not expected. At this mass the likeliest route to a black hole is a failed explosion, where the envelope is not expelled but falls in.',
        };
      },
      tool: evol({ track: 'm4000', phase: 'end', capture: true }),
      tip: 'Look at the diagram: the bright line stops where the model stops and nothing continues it. A black hole has no photosphere, so it has no temperature or luminosity to plot, and drawing it at log(0) or at an invented point would be a lie about what is known.',
    },

    // -----------------------------------------------------------------------
    // 30-32: reading it back
    // -----------------------------------------------------------------------
    {
      sid: 'read-the-descriptions',
      stage: protagonist('m4000'),
      type: 'question',
      title: 'What is this one?',
      kind: 'choice',
      body: `Four descriptions. No names, no masses.
             \n\n<strong>A.</strong> 3,300&nbsp;K at the surface, 1,100 solar
             luminosities, 100 solar radii.
             \n\n<strong>B.</strong> 48,000&nbsp;K, 1.6 solar luminosities,
             0.018 solar radii.
             \n\n<strong>C.</strong> 3,300&nbsp;K, 0.007 solar luminosities,
             0.24 solar radii.
             \n\n<strong>D.</strong> 4,600&nbsp;K, 0.5 solar luminosities,
             1.1 solar radii.
             \n\nPut any of them on the diagram with the free cursor, and use
             <strong>Find nearby models</strong> to see what passes close.`,
      prompt: 'Which of these four is the hardest to pin down?',
      options: [
        'A — five of the bundled models pass close to it, at four different stages and two different masses',
        'B — hot and faint could be many things',
        'C — small, cool and faint is the vaguest of the four',
        'D — nothing in the bundle is anywhere near it',
      ],
      answer: 0,
      because:
        'A, and not by a little. Five models pass close to that point: a solar-mass star on the red-giant branch, the same star at helium ignition, the same star on the early asymptotic giant branch, the same star during its thermal pulses, and a two solar-mass star on ITS thermal pulses. Four stages and two masses, all producing the same three numbers. B is the opposite - one model passes close, because nothing except a white dwarf is that hot and that faint, and the temperature and the luminosity together force it to be tiny. D is also unambiguous within this bundle: a solar-mass star still contracting, about 15 million years old. C is the interesting middle case: the mass is pinned at 0.2 solar masses because nothing else lives there, but the STAGE is not - it could be on the main sequence or still contracting towards it, and the numbers cannot separate those. "Not enough information" is a real answer and an investigation that never gives it teaches the wrong habit.',
      tool: lab({ mode: 'free', regions: true, compare: false }),
      tip: 'This is why the regions on the diagram are shaded rather than outlined, and why the lab lists every nearby model instead of picking one. A star is not a giant because it crossed a line.',
    },
    {
      sid: 'design-a-comparison',
      stage: protagonist('m100'),
      type: 'measure',
      title: 'Your own comparison',
      body: `Choose two of the eight models and compare them — but choose
             deliberately <em>which kind</em> of comparison you are making.
             \n\n<strong>Same age</strong> asks what two stars born together
             look like now. <strong>Same fraction of a life</strong> asks what
             two stars look like at the same stage. They are different
             questions and they give different answers; step 21 was the first
             kind.
             \n\nPredict first, then measure, then save the comparison.`,
      fields: [
        { id: 'massA', label: 'First star, mass', unit: 'M☉' },
        { id: 'massB', label: 'Second star, mass', unit: 'M☉' },
        {
          id: 'lumA',
          label: 'First star, luminosity you measured',
          unit: 'L☉',
        },
        { id: 'lumB', label: 'Second star, luminosity', unit: 'L☉' },
      ],
      validate: v => {
        const all = [v.massA, v.massB, v.lumA, v.lumB];
        if (all.some(x => !Number.isFinite(x) || x <= 0)) {
          return { level: 'warn', message: 'Four numbers, all positive.' };
        }
        if (v.massA === v.massB) {
          return {
            level: 'warn',
            message:
              'Two different models, so the comparison has a variable in it.',
          };
        }
        const heavier = v.massA > v.massB ? 'A' : 'B';
        const brighter = v.lumA > v.lumB ? 'A' : 'B';
        if (heavier === brighter) {
          return {
            level: 'ok',
            message:
              'The heavier of your two is the brighter. On the main sequence that is always true and steeply so. If you compared them at the same age rather than the same stage, check whether the heavier one has already left its main sequence — that is where this stops being reliable.',
          };
        }
        return {
          level: 'ok',
          message:
            'Your lighter star is the brighter one — which means you have caught the heavier one somewhere the main-sequence relation does not apply, or the lighter one as a giant. Either is a real result and worth writing down in the notebook entry.',
        };
      },
      tool: evol({ track: 'm100', capture: true, compare: true }),
      tip: 'Use "Keep this track to compare" to leave the first star&rsquo;s path on the diagram as a dashed line while you look at the second.',
    },
    {
      sid: 'the-lifecycle-argument',
      stage: pair(THREE_FUTURES),
      type: 'question',
      title: 'Back to the three stars',
      kind: 'short',
      body: `In step 1 you were shown a red dwarf, a Sun-like star and a
             twenty solar-mass star and asked which changes fastest and how
             each ends. Your answer is saved and nothing has overwritten it.
             \n\nYou have now followed all three, plus a forty solar-mass model
             that ends as a black hole. Write the account you would give now.
             \n\nTwo requirements. Cite two readings you saved or recorded, by
             name: the star, the moment and the quantity. And name a limitation
             of the models this whole investigation rests on; there are several
             and the readouts have been telling you about them throughout.`,
      prompt:
        'Explain what determines how a star lives and how it ends, citing at least two of your own readings by name — and name one thing these models do not tell you.',
      rubric:
        'Mark on the connections and on the limitation, not on coverage. Look for: mass sets the luminosity, steeply, and therefore sets the lifetime, because lifetime is fuel over the rate of spending it; leaving the main sequence is core hydrogen exhaustion and not the end of the star; what happens afterwards depends on mass, with a white dwarf for the Sun-like case, a neutron star for ten solar masses and a black hole for forty; and the red dwarf does none of it on any timescale that has yet elapsed. Look for two of the student’s own readings cited by name (the star, the moment and the quantity, for example the 20 M☉ star’s main-sequence duration, a luminosity or radius at a moment they chose in the two-moment step, or a giant’s radius), with the numbers they recorded; a number copied from the text and not from their own work does not count as one. A strong answer sets the 1.14 trillion against the 8.65 million year lifetimes, or the swing in one star’s radius across its life.\\n\\nFor the limitation, accept any of: the tracks are single stars with no companion, so no mass transfer and no merger; they stop before core collapse, so every remnant beyond a white dwarf is a quoted prescription rather than a computed result; they are one composition and no rotation; the endpoint at forty solar masses is a range spanning a factor of three; the 1.1 trillion year lifetime is unverifiable in principle. Do NOT accept "the animation is not to scale in time" alone - that is a property of the display, which the investigation states repeatedly, rather than of the models.\\n\\nCredit an answer that revises the step 1 prediction and credit one that defends it, provided the defense engages with what was measured.',
      tool: stage({
        pace: 'phase',
        pinStaged: true,
        capture: true,
      }),
      tip: 'Your notebook has every measurement with the model it came from, the stage it was taken at, and — where an endpoint was quoted rather than computed — the paper it was quoted from.',
    },
    {
      sid: 'what-you-followed',
      stage: pair(THREE_FUTURES),
      type: 'read',
      title: 'What you followed',
      body: `<strong>Mass sets the luminosity, and the luminosity sets the
             lifetime.</strong> Lifetime is fuel divided by the rate of spending
             it, and because the rate climbs so much faster than the supply, the
             heaviest star you followed lived for about a hundred-thousandth as long
             as the lightest. A red dwarf has barely started.
             \n\n<strong>Leaving the main sequence is core hydrogen running
             out, not hydrogen running out.</strong> Most of the star's hydrogen
             is still there when it goes; it is simply not where the fusion is.
             That is why the next stage begins rather than the star ending.
             \n\n<strong>What is left behind depends on the mass it
             started with</strong> - a white dwarf for a Sun-like star, a neutron
             star higher up, a black hole higher still. The boundaries are not
             sharp, and at forty solar masses the model's own answer spans a
             factor of three.
             \n\n<strong>A black hole has no place on this diagram.</strong> The
             axes are surface temperature and luminosity, and it has neither.
             That is not a gap in the plot; it is what the plot is about.
             \n\n<strong>And these are models.</strong> Single stars, one
             composition, no rotation, no companion to take mass from or give it
             to. The tracks stop before core collapse, so every remnant past a
             white dwarf is a prescription quoted from a paper rather than
             something this investigation computed. The readouts said so each time, and
             that is the habit worth keeping.`,
      // The instrument stays, as it does on the screen before this one; see
      // the note on the same step in a-universe-of-stars.js.
      tool: stage({ pace: 'phase', pinStaged: true, capture: true }),
      tip: 'A track that stops is not a star that stops. It is a model reaching the end of what it was built to say, which is a different thing and worth telling apart.',
    },
  ],
};

export default LIVES_OF_STARS;
