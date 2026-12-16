// =============================================================================
// The Saturated Star (Prompt 211)
// -----------------------------------------------------------------------------
// One investigation at three depths, in one module that also carries its Spanish
// words, its deeper steps and its instructor content: the one closure file the
// prompt adds (D-R10-211-01, approved by the coordinator), because the shared
// sequence files sit at their line ceilings. The per-lesson path every loader
// builds from an id is a one-line re-export of a named export here, and the
// instructor modules read INSTRUCTOR. No imports: every number a step states is
// recomputed in tests/saturatedStarLessons.test.js from the instrument
// (js/effectsWidgets.js over js/kernels/detector/effects.js and Prompt 180's
// photometry). Every step carries a `sid`, an opaque stable id that student
// progress is keyed by.
//
// The frame is synthetic and says so; the effects are stated models, not the
// measured response of a detector (DETECTOR_EFFECTS.md).
// =============================================================================

const near = (x, target, tolerance) =>
  Number.isFinite(x) && Math.abs(x - target) <= tolerance;

/** The detector-effects panel with its controls set (exposure is an index: 3 is 60 s). */
const FX = (values = {}, hide = []) => ({
  id: 'detector-effects',
  values: {
    bright: 9.5,
    exposure: 3,
    nonlinear: 0,
    bleed: 0,
    cosmic: 0,
    fwhm: 2.8,
    flags: 1,
    ...values,
  },
  hide,
});

export const THE_SATURATED_STAR = {
  id: 'the-saturated-star',
  thumbnail: 'images/investigations/the-saturated-star.webp',
  title: 'The Saturated Star',
  subtitle:
    'What a very bright star does to its own measurement, what bleeding and cosmic rays do to its neighbors, and where a measurement is safe',
  duration: '10-20 min',
  level: 'Introductory astronomy',
  audience: 'intro',
  textbook: { chapter: 6, section: null },
  courseLevel: 'survey',
  mathematics: 'algebra',
  prerequisites: [],
  tags: ['observing'],
  lock: { placement: true, inspector: true },
  depths: ['core', 'quantitative', 'advanced'],
  // The lesson is about the detector panel, so the canvas is quiet (the stage of one Sun is removed).
  canvas: 'quiet',
  objectives: [
    'Predict what a measurement of a very bright star gives, find the exposure at which the tool refuses it, and say why',
    'Say what the magnitude error of a clipped flux does to a catalog',
    'Say what charge bleeding does to the stars on a saturated star’s column, and why a flagged pixel is refused rather than repaired by hand',
    'Say what a cosmic-ray track does to the stars it crosses, and what an observer does about it',
  ],
  // Steps whose task changed (the task-change contract): the old id keeps its
  // saved answers, shown as answered in an earlier version.
  retired: {
    'clipped-star': {
      to: 'refusal-exposure',
      release: '3.1',
      was: {
        en: 'Type the share of the true flux the clipped sum of the bright star would read, from its row.',
        es: 'Escribir, de su fila, la parte del flujo verdadero que leería la suma recortada de la estrella brillante.',
      },
    },
    'magnitude-error': {
      to: 'what-the-error-does',
      release: '3.1',
      was: {
        en: 'Type the share again and read the magnitude error the instrument computes.',
        es: 'Escribir de nuevo la parte y leer el error de magnitud que calcula el instrumento.',
      },
    },
    'linear-limit': {
      to: 'limit-before-full',
      release: '3.1',
      was: {
        en: 'Type the linear limit and what a full pixel reads from the Linear limit row.',
        es: 'Escribir el límite lineal y lo que lee un píxel lleno de la fila Límite lineal.',
      },
    },
    'safe-flux': {
      to: 'safe-exposure',
      release: '3.1',
      was: {
        en: 'Type the largest share of the light in one pixel; the instrument gives the safe flux and its magnitude.',
        es: 'Escribir la mayor parte de la luz en un píxel; el instrumento da el flujo seguro y su magnitud.',
      },
    },
    'phase-dependence': {
      to: 'peak-share-by-phase',
      release: '3.1',
      was: {
        en: 'Type the smallest and largest peak-pixel shares at 1.2 and 2.8 pixels from the Sampling row.',
        es: 'Escribir las partes menor y mayor del píxel del máximo con 1,2 y 2,8 píxeles de la fila Muestreo.',
      },
    },
    'aperture-scatter': {
      to: 'what-undersampling-costs',
      release: '3.1',
      was: {
        en: 'Type the aperture variation at 1.2 and at 2.8 pixels; the instrument gives the ratio.',
        es: 'Escribir la variación de la apertura con 1,2 y con 2,8 píxeles; el instrumento da el cociente.',
      },
    },
  },
  steps: [
    {
      sid: 'a-bright-star',
      type: 'read',
      title: 'The brightest star in the frame',
      body: `A CCD records light by collecting electrons in each pixel, and a pixel can hold
             only so many: the <strong>full well</strong>, 50,000 electrons here. The frame
             below shows one very bright star, <strong>S</strong>, among fainter ones. The
             photometry tool measures each star and, when it cannot trust a number, it
             <em>refuses</em> and says why: a star it refuses is drawn in orange. At the
             exposure it opens on, S is measured like the rest.
             \n\nThe frame is <strong>synthetic</strong>: made by a model, with the star
             brightnesses and the electrons they put on the frame known exactly. Nobody
             observed it.`,
      tool: FX({ exposure: 0 }),
    },
    {
      sid: 'bright-star-predict',
      type: 'predict',
      reveal: 'refusal-exposure',
      title: 'What would the number have been?',
      body: `At 5 seconds the tool measures S. A longer exposure lets every pixel collect
             more electrons, and at 60 seconds the tool refuses S. Suppose it had not: it
             would add up the light in a circle around the star, as it does for every
             other star. Do not change the exposure yet.`,
      prompt: 'Added up anyway at 60 seconds, the flux of S would be&hellip;',
      options: [
        'close to the true flux, because a bright star is easy to measure',
        'far too low, because the brightest pixels cannot hold more than the full well',
        'too high, because the extra light spills into the circle',
        'impossible to say without more observations',
      ],
      answer: 1,
      hints: [
        'A pixel is a bucket for electrons. What does a longer exposure do to the bucket at the middle of the star, where the light is brightest?',
      ],
      because:
        'Far too low: the middle pixels hold 50,000 electrons each and the rest of their light is not recorded.',
      tool: FX({ exposure: 0 }),
    },
    {
      sid: 'refusal-exposure',
      type: 'measure',
      title: 'When does the tool refuse S?',
      body: `Raise <strong>Exposure</strong> one step at a time and watch the <em>Star S</em>
             row. Stop at the shortest exposure at which the tool refuses S instead of
             measuring it, and take the <em>Exposure</em> row there. Then go on to 60
             seconds and read what the clipped sum would have been.`,
      fields: [
        {
          id: 'texp',
          label: 'Shortest exposure at which S is refused',
          unit: 's',
          want: '10',
          source: { tool: 'exposure' },
        },
      ],
      validate: v => {
        if (!Number.isFinite(v.texp)) return null;
        if (near(v.texp, 10, 0.01)) {
          return {
            level: 'ok',
            message:
              'S is measured at 5 seconds and refused from 10. At 60 seconds the clipped sum would read about 30 percent of the electrons the model put in: the middle of the star was cut off at the full well and 70 percent of its light is missing from the sum. The tool refuses to give that number; a star that bright is not measured by adding up what is left.',
          };
        }
        if (v.texp < 10) {
          return {
            level: 'error',
            message:
              'The tool still measures S at that exposure. Raise Exposure one step and read the Star S row again: it says “refused” when it will not measure.',
          };
        }
        return {
          level: 'error',
          message:
            'The tool had already refused S at a shorter exposure. Step Exposure down until the Star S row changes from a measurement to a refusal, and take the Exposure row there.',
        };
      },
      // K2: it opens at 5 s, where S is measured; the refusal is what the student reaches.
      tool: { ...FX({ exposure: 3 }), start: { exposure: 0 } },
    },
    {
      sid: 'what-the-error-does',
      type: 'question',
      kind: 'choice',
      title: 'What the error does to a catalog',
      body: `The <em>Star S</em> row says the clipped sum would be about 30 percent of the
             true flux at 60 seconds, and the <em>Magnitude error</em> row turns that
             into magnitudes: about 1.3 too faint.`,
      prompt:
        'If that clipped sum were cataloged, what would a distance built from the star’s brightness do?',
      options: [
        'Come out too large: the star looks fainter than it is, so it looks farther away',
        'Come out too small: a star that is too faint looks nearer',
        'Stay right: the magnitude error cancels in a distance',
        'Be wrong only if the star’s color is also wrong',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'inverse',
          option: 1,
          say: 'Turn it around: for a star of a known power, a fainter appearance means more distance, not less.',
        },
        {
          id: 'cancels',
          option: 2,
          say: 'Nothing in a distance cancels a flux that is wrong. The error goes in as it is, a factor of three in flux.',
        },
      ],
      hints: [
        'Which looks farther away, a candle that appears faint or one that appears bright?',
      ],
      because:
        'A distance from brightness assumes the light that arrived was all recorded. A saturated star records less, so it looks fainter, and the distance comes out too large; the color is wrong too, but it is not the only thing that is.',
      tool: FX({ exposure: 3 }),
    },
    {
      sid: 'why-too-faint',
      type: 'question',
      kind: 'choice',
      title: 'Why too faint?',
      body: `The star is the brightest thing in the frame, and the clipped sum is short of
             its true flux.`,
      prompt: 'Why does a star that is too bright come out too faint?',
      options: [
        'A pixel holds at most the full well, so the light beyond it is not recorded and the sum is short',
        'The telescope cannot collect that much light, so the star is dimmed before it arrives',
        'The star is so bright that the noise hides it',
        'The tool subtracts too much sky around a bright star',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'mirror',
          option: 1,
          say: 'The light arrived: the model put 5 million electrons on the frame. It was the pixels that could not hold it.',
        },
        {
          id: 'noise',
          option: 2,
          say: 'The noise of a bright star is small next to its signal. The problem is not noise but a hard limit on what each pixel stores.',
        },
        {
          id: 'sky',
          option: 3,
          say: 'The sky level is the same around every star. The shortfall is in the star’s own pixels.',
        },
      ],
      hints: ['What is the largest number of electrons one pixel can hold?'],
      because:
        'Each pixel saturates at the full well; light that arrives after a pixel is full is lost (or, as the trail step shows, spills along the column), and a sum of what was recorded is short.',
      tool: FX(),
    },
    {
      sid: 'trail-predict',
      type: 'predict',
      reveal: 'trail',
      title: 'Where the extra charge goes',
      body: `Switch on <strong>charge bleeding</strong>. In a CCD the charge a full pixel
             cannot hold can spill along its column into the pixels above and below.
             <strong>N1</strong> and <strong>N2</strong> are faint stars on S&rsquo;s
             column; <strong>C</strong> is a faint star elsewhere. The frame now flags the
             pixels that received spilled charge (magenta).`,
      prompt: 'Which of the three faint stars will the tool refuse?',
      options: [
        'None: they are faint and far from S',
        'N1 and N2, the ones on S’s column',
        'Only C',
        'All three',
      ],
      answer: 1,
      hints: ['Spilled charge travels along a column, not across the frame.'],
      because:
        'N1 and N2: the charge spills up and down S’s column until it runs out, and a trail through a star’s circle is flagged and refused.',
      tool: FX({ bleed: 1 }),
    },
    {
      sid: 'trail',
      type: 'measure',
      title: 'The trail',
      body: `With bleeding on, count how many of the faint stars <strong>N1, N2 and
             C</strong> the tool refuses, and read from the <em>Bleeding</em> row how many
             pixels received charge from saturated ones.`,
      fields: [
        {
          id: 'k',
          label: 'Faint stars refused (of N1, N2, C)',
          unit: '',
          want: '2',
        },
        {
          id: 'p',
          label: 'Pixels that received bled charge',
          unit: 'pixels',
          want: '85',
        },
      ],
      validate: v => {
        if (![v.k, v.p].every(Number.isFinite)) return null;
        if (near(v.k, 2, 0.01) && near(v.p, 85, 0.5)) {
          return {
            level: 'ok',
            message:
              'Two refused, N1 and N2, and 85 pixels fed by the spill. The pixels along the trail sit at the full well, so a star whose circle holds them has been replaced there by the trail. C is on another column and measures normally. The refusal is the safe answer: the trail’s charge is not the star’s.',
          };
        }
        return {
          level: 'error',
          message:
            'Switch bleeding on, then read the three faint stars’ rows (refused or measured) and the Bleeding row.',
        };
      },
      tool: FX({ bleed: 1 }),
    },
    {
      sid: 'a-ray',
      type: 'question',
      kind: 'choice',
      title: 'A ray through the circle',
      body: `Now switch bleeding off and switch on <strong>cosmic-ray tracks</strong>, with
             S dimmed so that it is not saturated. A cosmic ray is a charged particle that
             crosses the detector and leaves a track of charge (cyan). The tool refuses the
             stars whose circle a track crosses.`,
      prompt:
        'A faint star you need is refused because a track crosses it. What does an observer do?',
      options: [
        'Take more exposures and combine them, so that no pixel is hit in more than one frame',
        'Measure it anyway and subtract a typical track’s flux',
        'Subtract the median of the whole frame',
        'Nothing: a cosmic ray is too small to matter',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'subtract',
          option: 1,
          say: 'A track deposits a different amount in every case, set by the angle it crosses at. The flagged number is wrong by an amount nobody knows; unflagged, it is wrong by more than five times its own error in the model.',
        },
        {
          id: 'median',
          option: 2,
          say: 'The median of a frame is the sky. It says nothing about the charge a track left in a few pixels.',
        },
        {
          id: 'small',
          option: 3,
          say: 'A track puts about a thousand electrons in every pixel it crosses; a faint star may have fewer than that in its brightest pixel.',
        },
      ],
      hints: ['A track hits different pixels in different exposures.'],
      because:
        'Combine several exposures with a rejection (a median or a clipped mean): a track is in one frame at a place the others do not have, and the combination drops it.',
      tool: FX({ cosmic: 1, bright: 13 }),
    },
    {
      sid: 'what-an-observer-does',
      type: 'read',
      title: 'What an observer does',
      body: `What you saw comes to one point: <strong>a quality flag is a refusal, and the
             refusal is the safe answer</strong>. A saturated star is avoided with a shorter
             exposure or a defocused star, and measured where it does not saturate. A star
             a cosmic ray crosses is recovered by combining several exposures with
             rejection. And a flagged pixel is never corrected by hand: it is replaced by a
             better image. The frames are synthetic and the effects are stated models, not
             a measured detector.`,
      tool: FX({}),
    },
  ],
};

export const THE_SATURATED_STAR_DEEPER = {
  id: 'the-saturated-star',
  steps: [
    {
      sid: 'the-response',
      after: 'why-too-faint',
      depth: 'quantitative',
      type: 'read',
      title: 'A response that bends before it stops',
      body: `Switch on the <strong>nonlinearity</strong>. A real detector does not record
             electrons linearly all the way to the full well: the response bends over near
             it. The model here is a stated curve: linear up to a knee at 0.8 of the full
             well, then a tanh roll-off, so a full pixel reads a little below 50,000. The
             plot below the picture shows each star&rsquo;s peak, recorded against the
             charge collected. The dashed vertical line is the <strong>linear
             limit</strong>, where the response is 1 percent below the straight line.
             \n\nThe curve is <strong>a model choice</strong>, not a measurement of any
             detector. A real one is measured, by exposing to a uniform light and plotting
             the output against the exposure.`,
      tool: FX({ nonlinear: 1, bright: 12.5 }),
    },
    {
      sid: 'limit-before-full',
      after: 'the-response',
      depth: 'quantitative',
      type: 'question',
      kind: 'choice',
      title: 'The limit comes before the full well',
      body: `With the nonlinearity on, the <em>Linear limit</em> row gives the charge at
             which the response is 1 percent below the straight line, and what a full pixel
             reads. The tool refuses any pixel above that limit. A pixel in a star holds
             46,000 electrons, below the full well.`,
      prompt: 'Should a measurement of that star use the pixel?',
      options: [
        'No: it is above the linear limit, where the count reads short of the charge collected, so the limit and not the full well is the line to keep under',
        'Yes: it is below the full well, so it is not saturated',
        'Yes: the model corrects the curve, so any pixel below the full well is exact',
        'No: every pixel with more than a few thousand electrons is refused',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'well-is-the-line',
          option: 1,
          say: 'The pixel is not full, but the response has already bent: above the limit the count is more than 1 percent short of the charge. Read the limit in the row against the full well.',
        },
        {
          id: 'corrected',
          option: 2,
          say: 'The curve is a stated model here, and the tool does not apply a correction; it refuses the pixel. A real detector’s curve would have to be measured first.',
        },
        {
          id: 'too-strict',
          option: 3,
          say: 'The limit is a large share of the well, not a few thousand electrons. Compare the two numbers in the Linear limit row.',
        },
      ],
      hints: [
        'Compare 46,000 with the two numbers in the Linear limit row: which one is it above?',
      ],
      because:
        'The count is trusted only up to the linear limit, a little below the full well. A pixel between the limit and the well is not full, but it no longer reads what it collected, so the tool refuses it.',
      tool: FX({ nonlinear: 1, bright: 12.5 }),
    },
    {
      sid: 'brightest-measured',
      after: 'limit-before-full',
      depth: 'quantitative',
      type: 'measure',
      title: 'How bright can S be and still be measured?',
      body: `Keep the nonlinearity on and step S&rsquo;s magnitude up from 12 (brighter is
             lower). Find the <strong>brightest</strong> magnitude, to the half-magnitude
             the slider steps, at which the tool still measures S instead of refusing it.`,
      fields: [
        {
          id: 'm',
          label: 'Brightest magnitude still measured',
          unit: 'V',
          want: '12.5',
        },
      ],
      validate: v => {
        if (!Number.isFinite(v.m)) return null;
        if (near(v.m, 12.5, 0.01)) {
          return {
            level: 'ok',
            message:
              'V = 12.5 is measured and V = 12 is refused (at a 60 second exposure). A half magnitude is a factor of 1.26 in flux: the safe range ends between those two, within the next step’s estimate.',
          };
        }
        return {
          level: 'error',
          message:
            'Set the brightness to 12.5, then 12, and read whether the Star S row is a measurement or a refusal.',
        };
      },
      tool: FX({ nonlinear: 1, bright: 12 }),
    },
    {
      sid: 'safe-exposure',
      after: 'brightest-measured',
      depth: 'quantitative',
      type: 'measure',
      title: 'Choose an exposure for S',
      body: `Star S is now V = 11 and the nonlinearity is on. You will take one exposure
             of it, and a bad choice costs you the star. Choose the longest
             <strong>Exposure</strong> at which the tool still measures S. Then check it
             where the light falls most on a single pixel: set the profile width to
             <strong>1.2</strong> pixels, which undersamples it, and read the <em>Star
             S</em> row again. If the tool now refuses S, your exposure was too long for
             the place it can sit in a pixel; choose again. Give the exposure you would
             use.`,
      fields: [
        {
          id: 'texp',
          label: 'The exposure you would use for S',
          unit: 's',
          want: '5',
        },
      ],
      validate: v => {
        if (!Number.isFinite(v.texp)) return null;
        if (near(v.texp, 5, 0.01)) {
          return {
            level: 'ok',
            message:
              'At 5 seconds S is measured at a width of 2.8 pixels and still at 1.2, where its brightest pixel can hold up to 45 percent of its light. A longer exposure has more light but not one the star can keep at its worst place.',
          };
        }
        if (near(v.texp, 10, 0.01)) {
          return {
            level: 'error',
            message:
              '10 seconds is measured at a width of 2.8 pixels. Set the width to 1.2 and read the Star S row: the tool refuses it, because the brightest pixel then holds far more of the light. The limit is on a pixel, so it must hold at the star’s worst place.',
          };
        }
        if (v.texp > 10) {
          return {
            level: 'error',
            message:
              'The tool refuses S at that exposure already: the Star S row says so, and shows what the clipped sum would have read. Choose a shorter exposure and check it at a width of 1.2.',
          };
        }
        return {
          level: 'error',
          message:
            'That exposure is safe but shorter than it needs to be. The exposures step through 5, 10, 30, 60, 120 and 300 seconds; give the longest one at which S is measured at both widths.',
        };
      },
      tool: FX({ nonlinear: 1, bright: 11, exposure: 3 }),
    },
    {
      sid: 'can-you-correct-it',
      after: 'safe-exposure',
      depth: 'quantitative',
      type: 'question',
      kind: 'choice',
      title: 'Could you correct for it?',
      body: `The curve is known here, so it could be undone: a pixel that reads 46,000
             electrons tells you how many were collected. The tool refuses instead.`,
      prompt: 'Why is refusing the safer default for a real detector?',
      options: [
        'The curve of a real detector must be measured, it differs from pixel to pixel and from night to night, and a full pixel has lost its information altogether',
        'A correction is impossible in principle: no function can be inverted',
        'The correction changes the noise, so no star can be corrected',
        'Corrections are only allowed on the brightest stars',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'impossible',
          option: 1,
          say: 'A monotonic curve can be inverted when it is known (the kernel does it, and the check shows it recovers the electrons). The trouble is knowing it for a real detector.',
        },
        {
          id: 'noise',
          option: 2,
          say: 'Noise does grow where the curve is flat, but that limits a correction rather than forbidding one; the larger problem is knowing the curve and the plateau.',
        },
      ],
      hints: [
        'Could you apply the correction to a pixel that is full? What does it read, however much light arrived?',
      ],
      because:
        'The correction needs a measured curve, and it fails for a full pixel, which reads the same plateau whatever arrived. Observers keep stars below the linear limit, and measure the curve (the photon transfer curve) before they trust a correction.',
      tool: FX({ nonlinear: 1, bright: 12.5 }),
    },
    {
      sid: 'undersampled',
      after: 'a-ray',
      depth: 'advanced',
      type: 'read',
      title: 'A star narrower than two pixels',
      body: `Set the profile width to <strong>1.2 pixels</strong>. A profile needs a width of
             about 2 pixels to be sampled: narrower than that it is <em>undersampled</em>,
             and the pixels no longer follow its shape. The model already integrates the
             profile over each square pixel, so the pixels are exact; what changes is that
             where the star sits <em>within</em> its pixel now decides how much of its light
             lands in the brightest pixel. The <em>Sampling</em> row gives the range.`,
      tool: FX({ nonlinear: 1, bright: 12.5, fwhm: 1.2 }),
    },
    {
      sid: 'phase-predict',
      after: 'undersampled',
      depth: 'advanced',
      type: 'predict',
      reveal: 'peak-share-by-phase',
      title: 'Two stars, one brightness',
      body: `Two stars deliver exactly the same number of electrons. One sits at the middle
             of a pixel and the other at its corner. The profile is 1.2 pixels wide.`,
      prompt: 'The peak pixels of the two stars hold&hellip;',
      options: [
        'the same charge: the stars are equally bright',
        'charges that differ by a factor of about two, so one could saturate and the other not',
        'charges that differ by a few percent',
        'the same charge only if the stars are above the linear limit',
      ],
      answer: 1,
      hints: [
        'At the middle the star falls on one pixel; at the corner it is shared by four.',
      ],
      because:
        'About a factor of two: the peak pixel holds 45 percent of the light at the middle and 24 at the corner.',
      tool: FX({ nonlinear: 1, bright: 12.5, fwhm: 1.2 }),
    },
    {
      sid: 'peak-share-by-phase',
      after: 'phase-predict',
      depth: 'advanced',
      type: 'question',
      kind: 'choice',
      title: 'The peak pixel, by phase',
      body: `Read the <em>Sampling</em> row at a width of <strong>1.2</strong> pixels, then
             at <strong>2.8</strong>. Each time it gives the smallest and largest share
             of a star&rsquo;s light that the brightest pixel holds, by where the star
             sits in its pixel.`,
      prompt:
        'Which statement do the two readings support about how well the brightest pixel measures a star?',
      options: [
        'At 1.2 pixels it holds very different shares for stars of the same brightness, so it is a poor measure of how much light a star has; at 2.8 it is a much steadier one',
        'It is an equally good measure at both widths, since the share is always about a tenth',
        'It is a better measure at 1.2 pixels, because more of the light is in it',
        'It says nothing at either width: a pixel never holds a share of a star’s light',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'always-a-tenth',
          option: 1,
          say: 'A tenth is the share at 2.8 pixels. At 1.2 the Sampling row gives a range that spans about a factor of two.',
        },
        {
          id: 'more-is-better',
          option: 2,
          say: 'The share is larger at 1.2, but it swings with the star’s place in the pixel. A measure that moves for the same star is not a better one.',
        },
      ],
      hints: [
        'Compare how wide the range between the smallest and largest share is at each width, not how large the shares are.',
      ],
      because:
        'The range is what matters: at 1.2 pixels the peak pixel holds from about a quarter to nearly half of the light, by phase alone, while at 2.8 it holds 9 to 11 percent. Two equal stars can differ by a factor of two in their brightest pixel, so whether a star saturates depends on its place as well as its brightness.',
      tool: FX({ nonlinear: 1, bright: 12.5, fwhm: 1.2 }),
    },
    {
      sid: 'what-undersampling-costs',
      after: 'peak-share-by-phase',
      depth: 'advanced',
      type: 'question',
      kind: 'choice',
      title: 'What undersampling costs',
      body: `The photometry sums the flux in an aperture 1.5 FWHM in radius. The last
             figure in the <em>Sampling</em> row is how much that flux varies, in percent,
             as the star moves within its pixel; compare it, at 1.2 and at 2.8 pixels, with
             how much the peak pixel&rsquo;s share varies.`,
      prompt:
        'For a star that must be measured, which cost of undersampling matters most?',
      options: [
        'The peak pixel: whether it saturates depends on the star’s place in the pixel, so the linear limit has to be applied to the largest share',
        'The total flux: an undersampled star always has the wrong flux',
        'Nothing: every undersampled frame is as good as a well-sampled one',
        'The sky: undersampling changes the sky level',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'total',
          option: 1,
          say: 'The total flux in a proportional aperture varies by a fraction of a percent here; undersampling leaves the sum nearly intact and distorts how it is shared among pixels.',
        },
        {
          id: 'nothing',
          option: 2,
          say: 'It costs the peak pixel’s meaning, the centroid’s precision and the shape of the profile; photometry survives because the aperture sums the light that the pixels share.',
        },
      ],
      hints: [
        'Set the width to 1.2, then 2.8, and compare how much the peak share varies with how much the aperture flux varies.',
      ],
      because:
        'The sum survives; the peak pixel does not. A star that is safe at the corner of a pixel can saturate at its middle, so the safe exposure is set by the largest share, as in the step where you chose an exposure for S.',
      tool: FX({ nonlinear: 1, bright: 12.5, fwhm: 1.2 }),
    },
  ],
};

export const THE_SATURATED_STAR_ES = {
  title: 'La estrella saturada',
  subtitle:
    'Qué hace una estrella muy brillante a su propia medida, qué hacen el desbordamiento de carga y los rayos cósmicos a sus vecinas y dónde es segura una medida',
  objectives: [
    'Predecir qué da la medida de una estrella muy brillante, hallar la exposición con la que la herramienta la rechaza y decir por qué',
    'Decir qué hace a un catálogo el error de magnitud de un flujo recortado',
    'Decir qué hace el desbordamiento de carga a las estrellas de la columna de una estrella saturada y por qué un píxel marcado se rechaza en vez de repararse a mano',
    'Decir qué hace la traza de un rayo cósmico a las estrellas que cruza y qué hace un observador al respecto',
  ],
  steps: [
    {
      title: 'La estrella más brillante de la imagen',
      body: 'Un CCD registra la luz acumulando electrones en cada píxel, y un píxel solo puede guardar cierto número: la <strong>capacidad máxima</strong>, 50&nbsp;000 electrones aquí. La imagen muestra una estrella muy brillante, <strong>S</strong>, entre otras más débiles. La herramienta de fotometría mide cada estrella y, cuando no puede fiarse de un número, lo <em>rechaza</em> y dice por qué: una estrella que rechaza se dibuja en naranja. Con la exposición con la que se abre, S se mide como las demás.\n\nLa imagen es <strong>sintética</strong>: la hizo un modelo, y los brillos de las estrellas y los electrones que pusieron en la imagen se conocen exactamente. Nadie la observó.',
    },
    {
      title: '¿Cuál habría sido el número?',
      body: 'Con 5 segundos la herramienta mide S. Una exposición más larga deja que cada píxel reúna más electrones, y con 60 segundos la herramienta rechaza S. Supón que no lo hubiera hecho: sumaría la luz en un círculo alrededor de la estrella, como en todas las demás. Todavía no cambies la exposición.',
      prompt:
        'Sumado de todos modos con 60 segundos, el flujo de S sería&hellip;',
      options: [
        'casi el flujo verdadero, porque una estrella brillante es fácil de medir',
        'mucho menor, porque los píxeles más brillantes no pueden guardar más que la capacidad máxima',
        'mayor, porque la luz de más se derrama dentro del círculo',
        'imposible de decir sin más observaciones',
      ],
      hints: [
        'Un píxel es un cubo para electrones. ¿Qué hace una exposición más larga al cubo del centro de la estrella, donde la luz es más intensa?',
      ],
      because:
        'Mucho menor: los píxeles centrales guardan 50&nbsp;000 electrones cada uno y el resto de su luz no se registra.',
    },
    {
      title: '¿Cuándo rechaza la herramienta a S?',
      body: 'Sube la <strong>Exposición</strong> un paso cada vez y mira la fila <em>Estrella S</em>. Detente en la exposición más corta con la que la herramienta rechaza S en vez de medirla, y toma ahí la fila <em>Exposición</em>. Después sigue hasta 60 segundos y lee qué habría sido la suma recortada.',
      fields: [{ label: 'Exposición más corta con la que se rechaza S' }],
    },
    {
      title: 'Lo que el error hace a un catálogo',
      body: 'La fila <em>Estrella S</em> dice que la suma recortada sería cerca del 30 por ciento del flujo verdadero con 60 segundos, y la fila <em>Error de magnitud</em> lo convierte en magnitudes: cerca de 1,3 demasiado débil.',
      prompt:
        'Si esa suma recortada se catalogara, ¿qué haría una distancia calculada a partir del brillo de la estrella?',
      options: [
        'Saldría demasiado grande: la estrella parece más débil de lo que es, así que parece más lejana',
        'Saldría demasiado pequeña: una estrella demasiado débil parece más cercana',
        'Seguiría bien: el error de magnitud se cancela en una distancia',
        'Solo estaría mal si el color de la estrella también lo estuviera',
      ],
      misconceptions: [
        {
          say: 'Dalo la vuelta: para una estrella de potencia conocida, parecer más débil significa más distancia, no menos.',
        },
        {
          say: 'Nada en una distancia cancela un flujo equivocado. El error entra tal cual, un factor de tres en el flujo.',
        },
      ],
      hints: [
        '¿Qué parece más lejana, una vela que se ve débil o una que se ve brillante?',
      ],
      because:
        'Una distancia a partir del brillo supone que toda la luz que llegó se registró. Una estrella saturada registra menos, así que parece más débil, y la distancia sale demasiado grande; el color también sale mal, pero no es lo único que lo hace.',
    },
    {
      title: '¿Por qué demasiado débil?',
      body: 'La estrella es lo más brillante de la imagen, y la suma recortada se queda corta frente a su flujo verdadero.',
      prompt: '¿Por qué una estrella demasiado brillante sale demasiado débil?',
      options: [
        'Un píxel guarda como máximo la capacidad máxima, así que la luz de más no se registra y la suma se queda corta',
        'El telescopio no puede recoger tanta luz, así que la estrella llega atenuada',
        'La estrella es tan brillante que el ruido la oculta',
        'La herramienta resta demasiado cielo alrededor de una estrella brillante',
      ],
      misconceptions: [
        {
          say: 'La luz llegó: el modelo puso 5 millones de electrones en la imagen. Fueron los píxeles los que no pudieron guardarla.',
        },
        {
          say: 'El ruido de una estrella brillante es pequeño frente a su señal. El problema no es el ruido sino un límite duro a lo que guarda cada píxel.',
        },
        {
          say: 'El nivel del cielo es el mismo alrededor de cada estrella. El déficit está en los píxeles de la propia estrella.',
        },
      ],
      hints: [
        '¿Cuál es el mayor número de electrones que puede guardar un píxel?',
      ],
      because:
        'Cada píxel se satura en la capacidad máxima; la luz que llega cuando un píxel está lleno se pierde (o, como muestra el paso de la estela, se derrama a lo largo de la columna), y una suma de lo registrado se queda corta.',
    },
    {
      title: 'Adónde va la carga de más',
      body: 'Activa el <strong>desbordamiento de carga</strong>. En un CCD la carga que un píxel lleno no puede guardar puede derramarse a lo largo de su columna hacia los píxeles de arriba y de abajo. <strong>N1</strong> y <strong>N2</strong> son estrellas débiles en la columna de S; <strong>C</strong> es una estrella débil en otro sitio. La imagen marca ahora los píxeles que recibieron carga derramada (magenta).',
      prompt: '¿Cuáles de las tres estrellas débiles rechazará la herramienta?',
      options: [
        'Ninguna: son débiles y están lejos de S',
        'N1 y N2, las de la columna de S',
        'Solo C',
        'Las tres',
      ],
      hints: [
        'La carga derramada viaja a lo largo de una columna, no a través de la imagen.',
      ],
      because:
        'N1 y N2: la carga se derrama hacia arriba y hacia abajo por la columna de S hasta agotarse, y una estela que atraviesa el círculo de una estrella se marca y se rechaza.',
    },
    {
      title: 'La estela',
      body: 'Con el desbordamiento activado, cuenta cuántas de las estrellas débiles <strong>N1, N2 y C</strong> rechaza la herramienta, y lee en la fila <em>Desbordamiento</em> cuántos píxeles recibieron carga de píxeles saturados.',
      fields: [
        { label: 'Estrellas débiles rechazadas (de N1, N2, C)' },
        { label: 'Píxeles que recibieron carga desbordada' },
      ],
    },
    {
      title: 'Un rayo por el círculo',
      body: 'Ahora desactiva el desbordamiento y activa las <strong>trazas de rayos cósmicos</strong>, con S atenuada para que no esté saturada. Un rayo cósmico es una partícula cargada que cruza el detector y deja una traza de carga (cian). La herramienta rechaza las estrellas cuyo círculo cruza una traza.',
      prompt:
        'Una estrella débil que necesitas se rechaza porque una traza la cruza. ¿Qué hace un observador?',
      options: [
        'Tomar más exposiciones y combinarlas, de modo que ningún píxel reciba un impacto en más de una imagen',
        'Medirla de todos modos y restar el flujo de una traza típica',
        'Restar la mediana de toda la imagen',
        'Nada: un rayo cósmico es demasiado pequeño para importar',
      ],
      misconceptions: [
        {
          say: 'Una traza deposita una cantidad distinta en cada caso, fijada por el ángulo con que cruza. El número marcado está mal en una cantidad que nadie conoce; sin marcar, está mal en más de cinco veces su propio error en el modelo.',
        },
        {
          say: 'La mediana de una imagen es el cielo. No dice nada de la carga que una traza dejó en unos pocos píxeles.',
        },
        {
          say: 'Una traza pone unos mil electrones en cada píxel que cruza; una estrella débil puede tener menos que eso en su píxel más brillante.',
        },
      ],
      hints: ['Una traza cae en píxeles distintos en exposiciones distintas.'],
      because:
        'Combina varias exposiciones con un rechazo (una mediana o una media recortada): una traza está en una imagen en un lugar que las otras no tienen, y la combinación la elimina.',
    },
    {
      title: 'Qué hace un observador',
      body: `Lo que viste se reduce a una idea: <strong>un indicador de calidad es una
             negativa, y la negativa es la respuesta segura</strong>. Una estrella saturada
             se evita con una exposición más corta o con la estrella desenfocada, y se mide
             donde no se satura. Una estrella cruzada por un rayo cósmico se recupera
             combinando varias exposiciones con rechazo. Y un píxel marcado nunca se
             corrige a mano: se sustituye por una imagen mejor. Las imágenes son sintéticas
             y los efectos son modelos declarados, no un detector medido.`,
    },
  ],
};

export const THE_SATURATED_STAR_DEEPER_ES = {
  steps: [
    {
      title: 'Una respuesta que se curva antes de parar',
      body: 'Activa la <strong>no linealidad</strong>. Un detector real no registra los electrones linealmente hasta la capacidad máxima: la respuesta se curva cerca de ella. El modelo es aquí una curva declarada: lineal hasta un codo en 0,8 de la capacidad máxima y después una caída tipo tanh, de modo que un píxel lleno lee algo menos de 50&nbsp;000. El gráfico bajo la imagen muestra el máximo de cada estrella, registrado frente a la carga recogida. La línea vertical discontinua es el <strong>límite lineal</strong>, donde la respuesta está 1 por ciento por debajo de la recta.\n\nLa curva es <strong>una elección del modelo</strong>, no una medida de ningún detector. En uno real se mide, exponiéndolo a una luz uniforme y representando la salida frente a la exposición.',
    },
    {
      title: 'El límite viene antes del pozo completo',
      body: 'Con la no linealidad activada, la fila <em>Límite lineal</em> da la carga con la que la respuesta está 1 por ciento por debajo de la recta, y lo que lee un píxel lleno. La herramienta rechaza todo píxel por encima de ese límite. Un píxel de una estrella guarda 46&nbsp;000 electrones, por debajo de la capacidad máxima.',
      prompt: '¿Debería una medida de esa estrella usar el píxel?',
      options: [
        'No: está por encima del límite lineal, donde la cuenta se queda corta frente a la carga reunida, así que la línea que no hay que pasar es el límite y no la capacidad máxima',
        'Sí: está por debajo de la capacidad máxima, así que no está saturado',
        'Sí: el modelo corrige la curva, así que todo píxel por debajo de la capacidad máxima es exacto',
        'No: todo píxel con más de unos pocos miles de electrones se rechaza',
      ],
      misconceptions: [
        {
          say: 'El píxel no está lleno, pero la respuesta ya se ha curvado: por encima del límite la cuenta se queda corta en más de 1 por ciento frente a la carga. Lee el límite en la fila frente a la capacidad máxima.',
        },
        {
          say: 'La curva es aquí un modelo declarado, y la herramienta no aplica ninguna corrección; rechaza el píxel. La curva de un detector real habría que medirla antes.',
        },
        {
          say: 'El límite es una parte grande de la capacidad, no unos pocos miles de electrones. Compara los dos números de la fila Límite lineal.',
        },
      ],
      hints: [
        'Compara 46&nbsp;000 con los dos números de la fila Límite lineal: ¿cuál de ellos supera?',
      ],
      because:
        'La cuenta solo es fiable hasta el límite lineal, algo por debajo de la capacidad máxima. Un píxel entre el límite y la capacidad no está lleno, pero ya no lee lo que reunió, así que la herramienta lo rechaza.',
    },
    {
      title: '¿Cuánto puede brillar S y seguir midiéndose?',
      body: 'Con la no linealidad activada, sube la magnitud de S desde 12 (más brillante es más bajo). Halla la magnitud <strong>más brillante</strong>, con el medio punto de magnitud del control, con la que la herramienta todavía mide S en vez de rechazarla.',
      fields: [{ label: 'Magnitud más brillante aún medida' }],
    },
    {
      title: 'Elige una exposición para S',
      body: 'La estrella S es ahora de V = 11 y la no linealidad está activada. Vas a tomar una exposición de ella, y una mala elección te cuesta la estrella. Elige la <strong>Exposición</strong> más larga con la que la herramienta todavía mide S. Después compruébala donde la luz más cae sobre un solo píxel: pon la anchura del perfil en <strong>1,2</strong> píxeles, que lo submuestrea, y lee otra vez la fila <em>Estrella S</em>. Si ahora la herramienta rechaza S, tu exposición era demasiado larga para el lugar que puede ocupar en un píxel; elige de nuevo. Da la exposición que usarías.',
      fields: [{ label: 'La exposición que usarías para S' }],
    },
    {
      title: '¿Podría corregirse?',
      body: 'Aquí se conoce la curva, así que podría deshacerse: un píxel que lee 46&nbsp;000 electrones dice cuántos se recogieron. La herramienta rechaza en su lugar.',
      prompt:
        '¿Por qué rechazar es lo más seguro por defecto en un detector real?',
      options: [
        'La curva de un detector real hay que medirla, difiere de un píxel a otro y de una noche a otra, y un píxel lleno ha perdido toda su información',
        'Una corrección es imposible en principio: ninguna función puede invertirse',
        'La corrección cambia el ruido, así que ninguna estrella puede corregirse',
        'Las correcciones solo se permiten en las estrellas más brillantes',
      ],
      misconceptions: [
        {
          say: 'Una curva monótona puede invertirse cuando se conoce (el núcleo lo hace, y la comprobación muestra que recupera los electrones). La dificultad está en conocerla en un detector real.',
        },
        {
          say: 'El ruido crece donde la curva es plana, pero eso limita una corrección en vez de prohibirla; el problema mayor es conocer la curva y la meseta.',
        },
      ],
      hints: [
        '¿Podrías aplicar la corrección a un píxel lleno? ¿Qué lee, llegue la luz que llegue?',
      ],
      because:
        'La corrección necesita una curva medida, y falla en un píxel lleno, que lee la misma meseta llegue lo que llegue. Los observadores mantienen las estrellas por debajo del límite lineal y miden la curva (la curva de transferencia de fotones) antes de fiarse de una corrección.',
    },
    {
      title: 'Una estrella más estrecha que dos píxeles',
      body: 'Fija la anchura del perfil en <strong>1,2 píxeles</strong>. Un perfil necesita una anchura de unos 2 píxeles para estar muestreado: más estrecho está <em>submuestreado</em>, y los píxeles ya no siguen su forma. El modelo ya integra el perfil sobre cada píxel cuadrado, así que los píxeles son exactos; lo que cambia es que dónde está la estrella <em>dentro</em> de su píxel decide ahora cuánta luz cae en el píxel más brillante. La fila <em>Muestreo</em> da el intervalo.',
    },
    {
      title: 'Dos estrellas, un brillo',
      body: 'Dos estrellas entregan exactamente el mismo número de electrones. Una está en el centro de un píxel y la otra en su esquina. El perfil mide 1,2 píxeles de ancho.',
      prompt: 'Los píxeles más brillantes de las dos estrellas guardan&hellip;',
      options: [
        'la misma carga: las estrellas son igual de brillantes',
        'cargas que difieren en un factor de unos dos, así que una podría saturarse y la otra no',
        'cargas que difieren en unos pocos por ciento',
        'la misma carga solo si las estrellas están por encima del límite lineal',
      ],
      hints: [
        'En el centro la estrella cae en un píxel; en la esquina la comparten cuatro.',
      ],
      because:
        'Un factor de unos dos: el píxel del máximo guarda el 45 por ciento de la luz en el centro y el 24 en la esquina.',
    },
    {
      title: 'El píxel del máximo, según la fase',
      body: 'Lee la fila <em>Muestreo</em> con una anchura de <strong>1,2</strong> píxeles y luego de <strong>2,8</strong>. Cada vez da la parte menor y la mayor de la luz de una estrella que guarda el píxel más brillante, según dónde esté la estrella dentro de su píxel.',
      prompt:
        '¿Qué afirmación apoyan las dos lecturas sobre lo bien que el píxel más brillante mide una estrella?',
      options: [
        'Con 1,2 píxeles guarda partes muy distintas para estrellas del mismo brillo, así que mide mal cuánta luz tiene una estrella; con 2,8 es una medida mucho más estable',
        'Es igual de buena medida con las dos anchuras, porque la parte es siempre cerca de una décima',
        'Es mejor medida con 1,2 píxeles, porque hay más luz en él',
        'No dice nada con ninguna de las dos: un píxel nunca guarda una parte de la luz de una estrella',
      ],
      misconceptions: [
        {
          say: 'Una décima es la parte con 2,8 píxeles. Con 1,2 la fila Muestreo da un intervalo que abarca un factor de cerca de dos.',
        },
        {
          say: 'La parte es mayor con 1,2, pero oscila con el lugar de la estrella en el píxel. Una medida que se mueve para la misma estrella no es mejor.',
        },
      ],
      hints: [
        'Compara lo ancho que es el intervalo entre la parte menor y la mayor con cada anchura, no lo grandes que son las partes.',
      ],
      because:
        'Lo que importa es el intervalo: con 1,2 píxeles el píxel del máximo guarda de cerca de una cuarta parte a casi la mitad de la luz solo por la fase, mientras que con 2,8 guarda del 9 al 11 por ciento. Dos estrellas iguales pueden diferir en un factor de dos en su píxel más brillante, así que que una estrella se sature depende de su lugar además de su brillo.',
    },
    {
      title: 'Lo que cuesta el submuestreo',
      body: 'La fotometría suma el flujo en una apertura de radio 1,5 FWHM. La última cifra de la fila <em>Muestreo</em> es cuánto varía ese flujo, en porcentaje, al moverse la estrella dentro de su píxel; compárala, con 1,2 y con 2,8 píxeles, con cuánto varía la parte del píxel del máximo.',
      prompt:
        'Para una estrella que hay que medir, ¿qué coste del submuestreo importa más?',
      options: [
        'El píxel del máximo: que se sature depende del lugar de la estrella en el píxel, así que el límite lineal hay que aplicarlo a la parte mayor',
        'El flujo total: una estrella submuestreada tiene siempre el flujo equivocado',
        'Nada: toda imagen submuestreada es tan buena como una bien muestreada',
        'El cielo: el submuestreo cambia el nivel del cielo',
      ],
      misconceptions: [
        {
          say: 'El flujo total en una apertura proporcional varía aquí una fracción de por ciento; el submuestreo deja casi intacta la suma y distorsiona cómo se reparte entre píxeles.',
        },
        {
          say: 'Cuesta el significado del píxel del máximo, la precisión del centroide y la forma del perfil; la fotometría sobrevive porque la apertura suma la luz que comparten los píxeles.',
        },
      ],
      hints: [
        'Pon la anchura en 1,2 y luego en 2,8 y compara cuánto varía la parte del máximo con cuánto varía el flujo de la apertura.',
      ],
      because:
        'La suma sobrevive; el píxel del máximo no. Una estrella que es segura en la esquina de un píxel puede saturarse en su centro, así que la exposición segura la fija la parte mayor, como en el paso en que elegiste una exposición para S.',
    },
  ],
};

const CONTENT = {
  'the-saturated-star': {
    topic:
      'What a detector does to a bright star: a full pixel holds a fixed charge, so the measured flux is a fraction of the true one (30 percent for the bright star here, 1.3 magnitudes too faint); charge that cannot be held spills along the column and spoils the stars on it; a cosmic ray puts a track of charge across an aperture; a response that bends near the full well sets a linear limit (45,330 of 50,000 electrons) below which a measurement is safe; and a profile narrower than two pixels makes the peak pixel depend on where the star sits in it.',
    difficulty:
      'Introductory (a share and a magnitude); majors (a response curve and the limit on a pixel); advanced (sampling and what it costs the peak pixel and the photometry)',
    placement:
      'In a survey course after the unit on detectors and before photometry; in a majors course beside the investigations of the CCD and of exposure planning. It supports OpenStax Astronomy 2e chapter 6 (astronomical instruments). It is the investigation behind the refusals of the photometry.',
    overview:
      'Students predict what the photometry tool would read for the brightest star in a synthetic frame, raise the exposure until the tool refuses it (10 s), read what the clipped sum would have been (30 percent of the true flux at 60 s, 1.3 mag too faint), say why, then see what charge bleeding does to the stars on the bright star’s column (two of three refused) and what a cosmic-ray track does. At the quantitative depth they read the linear limit and the plateau of a stated nonlinear response, find the brightest star still measured and estimate it from the largest peak share; at the advanced depth they read how the peak pixel and the aperture flux depend on the star’s place in its pixel for an undersampled profile.',
    priorKnowledge: [
      'A CCD collects electrons in pixels',
      'Five magnitudes is a factor of 100 in brightness',
      'A star seen through a telescope is a small blur, not a point',
    ],
    keyConcepts: [
      {
        heading: 'A pixel holds a fixed charge',
        body: 'Beyond the full well the light of a bright star is not recorded (or spills). A sum of what was recorded is short, and the magnitude is too faint.',
      },
      {
        heading: 'A flag is a refusal, and the refusal is the safe answer',
        body: 'A pixel at the linear limit, a bleed trail and a cosmic-ray track are flagged in the frame’s sidecar; the tool refuses an aperture that holds one. In the model an unflagged cosmic-ray track spoils a faint star by more than five times its own error.',
      },
      {
        heading: 'The linear limit is on a pixel, the safe flux is on a star',
        body: 'A star is safe if its brightest pixel stays under the limit at the pixel’s worst place; for a well-sampled star that is about a tenth of its light.',
      },
    ],
    features: [
      {
        name: 'The detector-effects panel (its own lazy family)',
        text: 'A synthetic frame with a bright star, two faint stars on its column, a faint control and a ladder of five rising brightnesses, with toggles for the nonlinearity, charge bleeding and cosmic-ray tracks and a profile width; each star’s measurement or refusal beside the number it would have given, and the sidecar flags near it.',
      },
      {
        name: 'Depth',
        text: 'Quantitative: the linear limit, the brightest star still measured, the safe flux. Advanced: the peak pixel and the aperture flux against the position in the pixel for an undersampled profile.',
      },
      {
        name: 'Synthetic frames, stated',
        text: 'Every step says the frame is synthetic. The nonlinearity, the track deposit and the bleed rule are stated models, not the measured response of any detector.',
      },
    ],
    misconceptions: [
      {
        claim: 'A bright star is easy to measure.',
        response:
          'Until its pixels fill: the brightest star in this frame reads 30 percent of its true flux.',
      },
      {
        claim:
          'A saturated star’s extra light is just lost, and nothing else is affected.',
        response:
          'In a CCD the charge can spill along the column, and the stars on that column are then wrong too (two of three here).',
      },
      {
        claim: 'A cosmic ray is too small to matter.',
        response:
          'A track puts about a thousand electrons in each pixel it crosses, more than a faint star’s brightest pixel holds.',
      },
      {
        claim: 'The brightest pixel tells how bright a star is.',
        response:
          'It holds 9 to 11 percent of the light of a well-sampled star and 24 to 45 percent of an undersampled one, by where the star sits in its pixel.',
      },
    ],
    teachingNotes: [
      'The frame is a synthetic model: a Gaussian profile integrated over square pixels, Poisson and read noise, a full well of 50,000 electrons, a response with a knee at 0.8 of it, cosmic-ray tracks and a column spill rule (DETECTOR_EFFECTS.md has the equations). The sidecar flags are the model’s own truth; the tool judges a pixel by its value against the contract’s limit and by the bleed and cosmic-ray bits.',
      'With bleeding on, the bright star itself is refused as masked rather than saturated, because the pixels beside its core carry the bleed bit; with it off it is refused as saturated. Both are refusals of the same fact.',
      'The model is validated against its own stated curves and against an independent implementation of the track deposit and the spill rule; no authentic saturated-star frame was measured. Two checks of the committed contract failed and are reported: the Observatory’s own cosmic-ray mask finds half of the detectable track pixels (its sharpness test needs a deposit of about four times the background), and an unflagged bleed trail is still refused because its pixels sit at the full well.',
      'Inherited limits: one full well for every pixel; a stated curve; no charge-transfer loss, hot columns or persistence.',
    ],
    discussion: [
      'Why is a 30 percent flux a bigger problem for a catalog than a 30 percent error on a faint star?',
      'What would an observer do to measure the brightest star in this field?',
      'Why does a shorter exposure help with a saturated star, and what does it do to the chance of a cosmic-ray track?',
    ],
    extensions: [
      'Step S’s brightness through the ladder and watch its row go from measured to refused; note the magnitude at which it changes with a 5 second exposure.',
      'Set the profile width to 1 pixel and say what the largest peak share does to the brightest safe star.',
    ],
    modelNotes:
      'js/kernels/detector/effects.js (the response, the tracks, the spill), sampling.js (the peak share and the aperture variation), frame.js (the effects field), js/effectsField.js (the sidecar and the tool’s measurement), DETECTOR_EFFECTS.md.',
  },
};

const FLOW = {
  'the-saturated-star': [
    {
      from: 'a-bright-star',
      to: 'bright-star-predict',
      text: 'The brightest star in a synthetic frame is refused by the tool; the prediction of what its flux would read had it not been.',
    },
    {
      from: 'refusal-exposure',
      to: 'why-too-faint',
      text: 'The exposure at which the tool refuses the bright star (10 s), the 30 percent its clipped sum would read at 60 s, which is 1.3 magnitudes too faint, and why the error has a floor and not a scatter.',
    },
    {
      from: 'trail-predict',
      to: 'trail',
      text: 'Charge bleeding: which faint stars the tool refuses (the two on the column) and the 85 pixels the spill fed.',
    },
    {
      from: 'a-ray',
      to: 'what-an-observer-does',
      text: 'A cosmic-ray track through a faint star, combining exposures, and what an observer does about all three effects.',
    },
  ],
};

const EXPECTATIONS = {
  'the-saturated-star': {
    'refusal-exposure':
      'The Exposure row at the first refusal: 10 s (S, V = 9.5, is measured at 5 s). At 60 s the clipped sum would read about 30 percent of the true flux.',
    trail:
      'Two of the three faint stars refused with bleeding on, and 85 pixels fed by the spill.',
    'safe-exposure':
      'The student’s decision: the longest exposure at which S is still measured at both a profile width of 2.8 pixels and of 1.2. Accepted: 5 seconds. 10 seconds is measured at 2.8 but refused at 1.2 and has its own message; anything longer is refused already; anything shorter is safe but shorter than it needs to be. The exposures step through 5, 10, 30, 60, 120 and 300 seconds.',
  },
};

const BANDS = {
  'the-saturated-star': {
    core: 'short',
    quantitative: 'medium',
    advanced: 'long',
  },
};

/** The guides, flows, expectations and time bands of the lesson above. */
export const INSTRUCTOR = {
  content: CONTENT,
  flow: FLOW,
  expectations: EXPECTATIONS,
  bands: BANDS,
};

/** The Spanish shadows by lesson id (what instructorLocale.js spreads). */
export const SHADOWS = {
  'the-saturated-star': THE_SATURATED_STAR_ES,
};

/** The deeper steps by lesson id (what js/investigations/depth*.js read). */
export const DEPTH = {
  'the-saturated-star': THE_SATURATED_STAR_DEEPER,
};
export const DEPTH_ES = {
  'the-saturated-star': THE_SATURATED_STAR_DEEPER_ES,
};

/** The lessons, in catalog order (what js/data/investigations.js spreads). */
export default [THE_SATURATED_STAR];
