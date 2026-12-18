// =============================================================================
// The Sun's Motion
// -----------------------------------------------------------------------------
// Content only, no imports: every step that needs a live number is handed a
// `ctx` by the engine. The card paragraph is written once in summaries.js (and
// summaries.es.js). Every step carries a `sid`, an opaque stable id that student
// progress is keyed by (js/investigations/progressSchema.js): reword a step,
// move it, translate it, never change its sid.
//
// The instrument is the galactic family's Sun's motion tool
// (js/galacticWidgets.js, js/galactic/model.js): Gaia DR3 stars with a radial
// velocity, turned into U, V, W by the galactic kernel. The numbers a student
// reads are checked against that model by tests/galacticInvestigations.test.js
// (tools/authoring/galacticModels.mjs).
//
// THE OPEN ASSUMPTION: the Sun's V against the local standard of rest has two
// published values the sample cannot choose between (about 3.8 km/s by
// Stromberg's correction, 12.24 by Schonrich et al. 2010). The lesson makes the
// choice a stated assumption of the student's, after the student has found the
// gap between the two frames in their own readings.
//
// The picture is the instrument's own (the stars' velocities, or the sky map):
// the canvas behind it is quiet.
// =============================================================================

const SM = (values = {}) => ({ id: 'solar-motion', values });

const THE_SUNS_MOTION = {
  id: 'the-suns-motion',
  thumbnail: 'images/investigations/the-suns-motion.webp',
  title: 'The Sun’s Motion',
  subtitle: 'Measuring the solar apex from nearby stars in Gaia',
  duration: '25-40 min',
  level: 'Introductory astronomy',
  audience: 'intro',
  textbook: { chapter: 25, section: '25.1' },
  courseLevel: 'majors',
  depths: ['core', 'quantitative', 'advanced'],
  mathematics: 'algebra',
  prerequisites: ['lines-and-motion'],
  tags: ['stars', 'observing', 'galaxies'],
  lock: { placement: true, inspector: true },
  // The instrument's own picture is the picture; nothing is staged behind it.
  canvas: 'quiet',
  retired: {
    'measure-the-sun': {
      to: 'read-the-mean-cross',
      release: '3.1',
      was: {
        en: 'With stars closer than 100 pc, read the Sun’s U, V and W from the list against the mean of these stars.',
        es: 'Con las estrellas a menos de 100 pc, leer la U, la V y la W del Sol de la lista respecto de la media de estas estrellas.',
      },
    },
    'measure-farther': {
      to: 'choose-two-samples',
      release: '3.1',
      was: {
        en: 'Raise the limit to 1,000 pc and read the Sun’s U and its uncertainty.',
        es: 'Subir el límite a 1.000 pc y leer la U del Sol y su incertidumbre.',
      },
    },
    'record-both-frames': {
      to: 'read-both-frames',
      release: '3.1',
      was: {
        en: 'At 100 pc, read the Sun’s V in the Strömberg frame and in the Schönrich frame.',
        es: 'A 100 pc, leer la V del Sol en el sistema de Strömberg y en el de Schönrich.',
      },
    },
    'speed-from-components': {
      to: 'read-the-mean-cross',
      release: '3.1',
      was: {
        en: 'Work out the Sun’s speed from its three measured components.',
        es: 'Calcular la rapidez del Sol a partir de sus tres componentes medidas.',
      },
    },
    'error-of-the-mean': {
      to: 'size-your-error-bar',
      release: '3.1',
      was: {
        en: 'Divide the stars’ scatter, 41.0 km/s, by the square root of 1,570 stars to get the uncertainty of U.',
        es: 'Dividir la dispersión de las estrellas, 41,0 km/s, entre la raíz cuadrada de 1.570 estrellas para obtener la incertidumbre de U.',
      },
    },
    'lag-arithmetic': {
      to: null,
      release: '3.1',
      was: {
        en: 'Square σ_U, 38.1 km/s, and divide by 80 to get Strömberg’s lag.',
        es: 'Elevar al cuadrado σ_U, 38,1 km/s, y dividir entre 80 para obtener el retraso de Strömberg.',
      },
    },
    'speed-two-frames': {
      to: 'report-sentence',
      release: '3.1',
      was: {
        en: 'Subtract the Sun’s speed in the Strömberg frame, 14.4 km/s, from its speed in the Schönrich frame, 18.5 km/s.',
        es: 'Restar la rapidez del Sol en el sistema de Strömberg, 14,4 km/s, de su rapidez en el de Schönrich, 18,5 km/s.',
      },
    },
  },
  objectives: [
    'Turn a star’s parallax, proper motion and radial velocity into a three-dimensional velocity',
    'Measure the Sun’s velocity relative to nearby stars as minus the stars’ mean velocity, with an uncertainty',
    'Say where the Sun is heading (the apex) and why that is not the direction of the Galaxy’s rotation',
    'Explain why the stars’ mean motion is not the local standard of rest, and what asymmetric drift is',
    'State, as an assumption, which value of the Sun’s motion relative to the local standard of rest is used, and what depends on the choice',
  ],
  steps: [
    {
      sid: 'from-stars-to-velocities',
      type: 'read',
      title: 'Three numbers, then a velocity',
      body: `Which way is the Sun moving, and relative to what? Gaia lets you
             measure it from the stars themselves.
             \n\nGaia measures how far away a star is (its <strong>parallax</strong>)
             and how fast it crosses the sky (its <strong>proper motion</strong>).
             Together they give the star’s speed across your line of sight. Its
             <strong>radial velocity</strong>, from the Doppler shift you met in
             Lines and Motion, gives the speed along it. Three numbers make a
             velocity in space.
             \n\nThe instrument below holds 1,570 Gaia DR3 stars that have a
             radial velocity. It resolves each into <strong>U</strong> (toward
             the Galactic center), <strong>V</strong> (the way the Galaxy
             rotates) and <strong>W</strong> (toward the north Galactic pole).
             It opens on a map of the sky, with each star within the distance
             limit as a dot; every number is in the list beneath it.`,
      tool: SM({ maxPc: 100, frame: 0, view: 1 }),
    },
    {
      sid: 'predict-the-mean',
      type: 'predict',
      reveal: 'why-v-is-big',
      title: 'What the neighbors’ average says',
      body: `Suppose the Sun is moving through a swarm of nearby stars that,
             taken together, are not going anywhere. The map shows only where
             the stars lie on the sky; their velocities come in the next step.
             Do not change the instrument yet.`,
      prompt: 'Seen from the Sun, the stars’ mean velocity will point&hellip;',
      options: [
        'opposite to the Sun’s own motion',
        'the same way as the Sun’s own motion',
        'nowhere: it will average to zero',
        'toward the Galactic center, whatever the Sun does',
      ],
      answer: 0,
      hints: [
        'Think of walking through a crowd that stands still: which way do the people seem to go?',
      ],
      because:
        'Opposite to it. From a moving observer a still crowd streams the other way, so the Sun’s motion is minus the stars’ mean velocity. That is the sign your readings had to carry.',
      tool: SM({ maxPc: 100, frame: 0, view: 1 }),
    },
    {
      sid: 'read-the-mean-cross',
      type: 'measure',
      title: 'The Sun’s motion from the stars’ mean',
      body: `Keep <strong>stars closer than 100 pc</strong> and set <strong>Measure
             the Sun’s V against</strong> to <strong>the mean of these
             stars</strong>. The picture plots each star’s velocity as seen from
             the Sun, U across and V up; the cross is the mean of those
             dots. Read the cross’s U and V from the axes, as closely as the
             axes let you. Then take the Sun’s <strong>U</strong>,
             <strong>V</strong> and <strong>W</strong> from the list with the
             reading buttons, and check the sign of each against the cross.`,
      fields: [
        {
          id: 'crossU',
          label: 'Stars’ mean U (the cross)',
          unit: 'km/s',
          want: '-10.5',
          tolerance: 8,
          misconceptions: [
            {
              id: 'sunNotStars',
              factor: -1,
              say: 'That is the sign of the Sun’s motion, not of the cross. Look at which side of the vertical axis the cross sits on.',
            },
          ],
        },
        {
          id: 'crossV',
          label: 'Stars’ mean V (the cross)',
          unit: 'km/s',
          want: '-21.9',
          tolerance: 8,
          misconceptions: [
            {
              id: 'sunNotStars',
              factor: -1,
              say: 'That is the sign of the Sun’s motion, not of the cross. Look at which side of the horizontal axis the cross sits on.',
            },
          ],
        },
        {
          id: 'sunU',
          label: 'Sun’s U',
          unit: 'km/s',
          want: '10.5',
          tolerance: 1.5,
          source: { tool: 'U' },
          misconceptions: [
            {
              id: 'starsSign',
              factor: -1,
              say: 'That has the sign of the cross. Take the Sun’s U from the list with the reading button, and check its sign against the cross.',
            },
          ],
        },
        {
          id: 'sunV',
          label: 'Sun’s V',
          unit: 'km/s',
          want: '21.9',
          tolerance: 2,
          source: { tool: 'V' },
          misconceptions: [
            {
              id: 'starsSign',
              factor: -1,
              say: 'That has the sign of the cross. Take the Sun’s V from the list with the reading button, and check its sign against the cross.',
            },
          ],
        },
        {
          id: 'sunW',
          label: 'Sun’s W',
          unit: 'km/s',
          want: '9.1',
          tolerance: 1.5,
          source: { tool: 'W' },
          misconceptions: [
            {
              id: 'starsSign',
              factor: -1,
              say: 'That has the sign of the stars’ mean W. Take the Sun’s W from the list with the reading button.',
            },
          ],
        },
        {
          id: 'speed',
          label: 'The Sun’s speed against these stars, worked out by the page',
          unit: 'km/s',
          compute: v => Math.hypot(v.sunU, v.sunV, v.sunW),
          decimals: 1,
        },
      ],
      validate: (v, ctx, rd) => {
        if (
          ![v.crossU, v.crossV, v.sunU, v.sunV, v.sunW].every(Number.isFinite)
        )
          return null;
        if (v.crossU > 0 || v.crossV > 0)
          return {
            level: 'error',
            message:
              'Check which side of each axis the cross sits on: left of the vertical axis is a negative U, below the horizontal axis a negative V.',
          };
        if (Math.abs(v.crossU + 10.5) > 8 || Math.abs(v.crossV + 21.9) > 8)
          return {
            level: 'error',
            message:
              'Read the cross against the axes again: from the cross, run straight across to the U axis and straight over to the V axis.',
          };
        if (v.sunU < 0 || v.sunV < 0 || v.sunW < 0)
          return {
            level: 'error',
            message:
              'The cross is the stars’ mean velocity as the Sun sees it. Take the Sun’s U, V and W from the list with the reading buttons, and check the sign of each against the cross and the axes.',
          };
        if (rd?.sunV?.s && rd.sunV.s.frame !== 0)
          return {
            level: 'error',
            message:
              'The list gives V against the frame set under “Measure the Sun’s V against”. Set it to the mean of these stars, then take V again.',
          };
        if (
          Math.abs(v.sunU - 10.5) <= 1.5 &&
          Math.abs(v.sunV - 21.9) <= 2 &&
          Math.abs(v.sunW - 9.1) <= 1.5
        ) {
          return {
            level: 'ok',
            message:
              'Each value comes with an uncertainty, the scatter of the stars divided by the square root of how many there are. Relative to these stars the Sun is moving toward the Galactic center, along the rotation and northward, at the speed the page worked out.',
          };
        }
        return {
          level: 'error',
          message:
            'Set “Use stars closer than” to 100 pc and “Measure the Sun’s V against” to the mean of these stars, then take the Sun’s U, V and W from the list.',
        };
      },
      tool: {
        ...SM({ maxPc: 100, frame: 0, view: 0 }),
        start: { maxPc: 250, frame: 2, view: 0 },
      },
    },
    {
      sid: 'why-v-is-big',
      type: 'question',
      kind: 'choice',
      evidence: [
        { step: 'read-the-mean-cross', field: 'crossU' },
        { step: 'read-the-mean-cross', field: 'crossV' },
        { step: 'read-the-mean-cross', field: 'sunU' },
        { step: 'read-the-mean-cross', field: 'sunV' },
      ],
      compare:
        'The cross and the Sun’s motion lie on opposite sides of the origin, so each of your Sun readings should be minus the matching cross reading, to within the width of your reading of the plot.',
      title: 'Why is V the biggest?',
      body: `Your readings put the Sun’s V well above its U and W. The Galaxy
             rotates at over 200 km/s in the V direction, so V is where a large
             number was always possible.`,
      prompt: 'What is the likeliest reason V is larger than U or W?',
      options: [
        'The stars as a group lag behind the Galaxy’s rotation, so the Sun is running ahead of them',
        'Gaia measures V less well than U or W',
        'The Sun is a runaway star that was thrown out of a cluster',
        'The Sun is the only star moving in the rotation direction',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'instrument-error',
          option: 1,
          say: 'The uncertainty of V in the list is no bigger than those of U and W. The size of V is a real property of these stars’ motion.',
        },
      ],
      hints: [
        'Older, hotter-moving stars fall behind the rotation. The next steps give it a name.',
      ],
      because:
        'The group lags. Stars whose orbits are more stirred up (a larger spread of speeds) swing out and lag the circular orbit; this is called asymmetric drift. Relative to a lagging group, the Sun, which is on a nearly circular orbit, seems to run ahead.',
      tool: SM({ maxPc: 100, frame: 0, view: 0 }),
    },
    {
      sid: 'choose-two-samples',
      type: 'measure',
      title: 'Two samples of your own',
      body: `The uncertainty of a mean shrinks as more stars go into it, but stars
             far away are not the Sun’s neighbors in the same sense. Choose two
             values of <strong>Use stars closer than</strong> for yourself,
             giving a smaller and a larger sample, and keep <strong>the mean of
             these stars</strong> as the frame. At each, take the Sun’s
             <strong>U</strong>, its <strong>uncertainty</strong> and the
             <strong>number of stars</strong> with the reading buttons, the
             smaller sample first.`,
      fields: [
        {
          id: 'uA',
          label: 'Smaller sample: Sun’s U',
          unit: 'km/s',
          source: { tool: 'U' },
        },
        {
          id: 'eA',
          label: 'Smaller sample: its uncertainty',
          unit: 'km/s',
          source: { tool: 'errU' },
        },
        {
          id: 'nA',
          label: 'Smaller sample: stars used',
          unit: '',
          source: { tool: 'n' },
        },
        {
          id: 'uB',
          label: 'Larger sample: Sun’s U',
          unit: 'km/s',
          source: { tool: 'U' },
        },
        {
          id: 'eB',
          label: 'Larger sample: its uncertainty',
          unit: 'km/s',
          source: { tool: 'errU' },
        },
        {
          id: 'nB',
          label: 'Larger sample: stars used',
          unit: '',
          source: { tool: 'n' },
        },
      ],
      validate: v => {
        const all = [v.uA, v.eA, v.nA, v.uB, v.eB, v.nB];
        if (!all.every(Number.isFinite)) return null;
        if (v.nA < 50)
          return {
            level: 'error',
            message:
              'The smaller sample holds so few stars that its uncertainty is several km/s and U could land almost anywhere in it. Choose a larger limit for the smaller sample.',
          };
        if (v.nB < 1.5 * v.nA)
          return {
            level: 'error',
            message:
              'Your two samples hold nearly the same number of stars, so the uncertainty cannot change much between them. Choose limits that change the number of stars by at least half again.',
          };
        if (v.eB >= v.eA)
          return {
            level: 'error',
            message:
              'The sample with more stars should have the smaller uncertainty. Check that the smaller sample is in the first three rows.',
          };
        return {
          level: 'ok',
          message:
            'Both samples give a U close to the other, and the larger sample has the smaller uncertainty: an uncertainty of a mean is the stars’ scatter divided by the square root of how many there are.',
        };
      },
      tool: SM({ maxPc: 250, frame: 0, view: 0 }),
    },
    {
      sid: 'which-sample',
      type: 'question',
      kind: 'short',
      rubric:
        'Full credit for choosing a sample and giving a reason that uses the readings: the larger sample has the smaller uncertainty because the stars’ scatter is divided by the square root of a larger count; or the smaller sample is the cleaner reference because farther stars sit where the Galaxy’s rotation differs, which the uncertainty of the mean does not include. Either choice can earn credit with its reason. Do not credit an answer that says only that more stars is always better, or that gives no reason from the two samples.',
      title: 'Which sample to trust',
      body: `Your two samples give two values of the Sun’s U, each with an
             uncertainty.`,
      prompt:
        'Which sample would you trust for the Sun’s U, and why did the uncertainty change between them? Say what the uncertainty does not include.',
      tool: SM({ maxPc: 250, frame: 0, view: 0 }),
    },
    {
      sid: 'predict-which-frame',
      type: 'predict',
      reveal: 'the-lsr-problem',
      title: 'Which frame moves V more?',
      body: `The stars lag the Galaxy’s rotation, so their mean is not the
             <strong>local standard of rest</strong> (LSR), the circular motion
             at the Sun’s distance. The instrument has two ways to put the Sun’s
             V against the LSR. <strong>Strömberg’s correction</strong> takes off
             a lag worked out from the stars’ own spread, which the list shows in
             the row “Strömberg lag”. The other value comes from
             <strong>Schönrich et al. (2010)</strong>: it is adopted from other
             stars, not measured here. Do not change the frame yet.`,
      prompt:
        'Compared with the mean of these stars, which will lower the Sun’s V more?',
      options: [
        'Strömberg’s correction',
        'The value of Schönrich et al.',
        'They will lower it by the same amount',
        'Neither: V does not depend on the frame',
      ],
      answer: 0,
      hints: [
        'The Strömberg lag is in the list, at the limit you set. The other value is a fixed number adopted from other stars, not worked out from these.',
      ],
      because:
        'Strömberg’s. It takes off the whole lag in the list. The adopted value takes off less, and the next step puts both V values in your readings.',
      tool: SM({ maxPc: 100, frame: 0, view: 0 }),
    },
    {
      sid: 'read-both-frames',
      type: 'measure',
      title: 'The Sun’s V in two frames',
      body: `Set <strong>Use stars closer than</strong> to <strong>100 pc</strong>.
             Set <strong>Measure the Sun’s V against</strong> to <strong>the
             LSR by Strömberg’s correction</strong> and take V, then to
             <strong>the LSR of Schönrich et al. 2010</strong> and take V again.
             The second is not measured here: the instrument adopts it.`,
      fields: [
        {
          id: 'stromberg',
          label: 'V, Strömberg’s correction',
          unit: 'km/s',
          want: '3.8',
          tolerance: 1.5,
          source: { tool: 'V' },
          misconceptions: [
            {
              id: 'meanFrame',
              equals: 21.92,
              say: 'That is the Sun’s V against the mean of the stars, before any lag is taken off. Set the frame to Strömberg’s correction and take V again.',
            },
          ],
        },
        {
          id: 'schonrich',
          label: 'V, Schönrich et al.',
          unit: 'km/s',
          want: '12.2',
          tolerance: 1.5,
          source: { tool: 'V' },
          misconceptions: [
            {
              id: 'meanFrame',
              equals: 21.92,
              say: 'That is the Sun’s V against the mean of the stars. Set the frame to the LSR of Schönrich et al. and take V again.',
            },
            {
              id: 'sameFrame',
              equals: 3.77,
              say: 'That is the Strömberg value. Change the frame to the LSR of Schönrich et al. and take V again.',
            },
          ],
        },
        {
          id: 'gap',
          label: 'The gap between your two values, worked out by the page',
          unit: 'km/s',
          compute: v => Math.abs(v.schonrich - v.stromberg),
          decimals: 1,
        },
      ],
      validate: (v, ctx, rd) => {
        if (![v.stromberg, v.schonrich].every(Number.isFinite)) return null;
        if (rd?.stromberg?.s && rd.stromberg.s.frame !== 1)
          return {
            level: 'error',
            message:
              'The first value was not taken in the Strömberg frame. Set “Measure the Sun’s V against” to the LSR by Strömberg’s correction and take V again.',
          };
        if (rd?.schonrich?.s && rd.schonrich.s.frame !== 2)
          return {
            level: 'error',
            message:
              'The second value was not taken in the Schönrich frame. Set “Measure the Sun’s V against” to the LSR of Schönrich et al. and take V again.',
          };
        if (
          Math.abs(v.stromberg - 3.8) <= 0.5 &&
          Math.abs(v.schonrich - 12.2) <= 0.3
        ) {
          return {
            level: 'ok',
            message:
              'Both are published, and your two values differ by far more than the uncertainty of either. The sample does not decide: the choice is an assumption, and everything that follows (the Sun’s speed against the LSR, the apex) depends on it.',
          };
        }
        return {
          level: 'error',
          message:
            'Use 100 pc. Take V with the Strömberg frame, then with the Schönrich frame. If a value is far from both, check the distance limit; if the two are alike, check that the frame control changed between them.',
        };
      },
      tool: {
        ...SM({ maxPc: 100, frame: 1, view: 0 }),
        start: { maxPc: 250, frame: 0, view: 0 },
      },
    },
    {
      sid: 'the-lsr-problem',
      type: 'read',
      evidence: [
        { step: 'read-both-frames', field: 'stromberg' },
        { step: 'read-both-frames', field: 'schonrich' },
      ],
      compare:
        'The gap between your two values is not an error bar: it is the difference between two assumptions about the local standard of rest.',
      title: 'Which rest frame?',
      body: `The Sun’s motion relative to <em>these stars</em> is not yet the
             Sun’s motion relative to the Galaxy’s circular motion here, the
             <strong>local standard of rest</strong> (LSR). The stars lag it, by
             an amount that grows with how stirred up they are. Strömberg’s
             relation estimates the lag as σ<sub>U</sub>² ÷ 80&nbsp;km/s, from the
             stars’ own spread σ<sub>U</sub>; the instrument lists it.
             \n\nThe correction is a statement about <em>this sample</em>: it takes the
             lag from how stirred up these stars are, through a relation that
             was calibrated on other stars. It does not measure the LSR directly.
             \n\nSchönrich, Binney and Dehnen (2010) made an independent
             determination of the Sun’s motion. They argued, from stars of
             different metallicity, that the lag depends on more than the spread.
             Your two readings differ by more than the uncertainty of either. This
             sample cannot choose between the two, and Gravitas does not: the
             third frame in the instrument is labeled as an assumption, and so
             should your answer be.`,
      tool: SM({ maxPc: 100, frame: 1, view: 1 }),
    },
    {
      sid: 'where-is-the-apex',
      type: 'question',
      kind: 'choice',
      title: 'Where is the Sun heading?',
      body: `Open the sky map with the Strömberg LSR, then with the Schönrich LSR,
             and compare the two. The cross marks the <strong>apex</strong>: the
             point on the sky the Sun is moving toward. The Galactic center is in
             the middle of the map, at l = 0°.`,
      prompt: 'Which is true of the apex in either frame?',
      options: [
        'It is well to one side of the Galactic center: the Sun is not moving straight toward its center',
        'It is the Galactic center',
        'It is the north Galactic pole',
        'It is the same in both frames',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'apex-is-center',
          option: 1,
          say: 'The apex would be at l = 0° only if V were zero. It is not: read the apex row in each frame and compare its l with 0° (the center) and 90° (the direction of rotation).',
        },
      ],
      hints: [
        'Compare the apex’s l with 0° (the center) and 90° (the rotation direction).',
      ],
      because:
        'Well to one side: l is tens of degrees from the center in both frames (about 20° and 49° at 100 pc), because the Sun’s motion has a V as well as a U: tan l is V over U, and which LSR is assumed sets V.',
      tool: SM({ maxPc: 100, frame: 1, view: 1 }),
    },
    {
      sid: 'state-the-assumption',
      type: 'question',
      kind: 'short',
      rubric:
        'Full credit for naming one of the two frames and stating it as an assumption, with a reason or a consequence: the Strömberg frame takes the lag from the stars’ own spread and gives V near 4 km/s; the Schönrich frame is adopted from a metallicity argument and gives V of 12.24; the sample here cannot choose. Credit saying that the Sun’s speed against the LSR changes with the choice (about 14 against 19 km/s at 100 pc). Do not credit an answer that picks a value as the true one without calling it an assumption.',
      title: 'Your assumption',
      body: `A report of the Sun’s speed has to say which frame it used.`,
      prompt:
        'Write the sentence you would put in a report: which value of the Sun’s V relative to the LSR you use, and what makes it an assumption.',
      tool: SM({ maxPc: 100, frame: 2, view: 0 }),
    },
    {
      sid: 'what-you-worked-out',
      type: 'read',
      title: 'What you worked out',
      body: `You asked which way the Sun is moving, and relative to what. Parallax,
             proper motion and radial velocity make a velocity. The Sun’s motion
             relative to nearby stars is minus their mean velocity, with an
             uncertainty from their scatter that shrinks as more stars are used:
             about 10, 22 and 9&nbsp;km/s in U, V and W. The stars lag the
             Galaxy’s rotation, so that is not the motion relative to the local
             standard of rest. Correcting for the lag needs a model, and the two
             you tried disagree in V by more than their uncertainties: a choice a
             measurement here cannot make, and so an assumption to state. The
             Rotating Disk takes the same stars’ proper motions further, to
             measure how the Galaxy turns.`,
      tool: SM({ maxPc: 100, frame: 1, view: 1 }),
    },
  ],
};

export default THE_SUNS_MOTION;
