// =============================================================================
// The three image measurement investigations, deeper (English)
// -----------------------------------------------------------------------------
// The deeper steps of How Far Is That Star?, A Binary Star's Orbit and What Is in
// This Field?, moved out of measurement-sequence.js, which re-exports them, so that
// file stays under its line ceiling (D-R4-404-01 to -09). The instruments are
// js/imagingWidgets.js and every expected value is recomputed
// (tests/imageInvestigations.test.js, tests/fieldLesson.test.js).
// =============================================================================

const near = (x, target, tolerance) =>
  Number.isFinite(x) && Math.abs(x - target) <= tolerance;
// -----------------------------------------------------------------------------
// The image investigations, deeper (Prompt 191). Same rules as above; the
// instruments are js/imagingWidgets.js and every expected value is recomputed
// (tests/imageInvestigations.test.js).
// -----------------------------------------------------------------------------
/** A field read from the instrument row `tool` by Take reading (a reading with its provenance, not a typed number). */
const TAKE = (id, label, tool, extra = {}) => ({
  id,
  label,
  source: { tool },
  ...extra,
});
const SP = (values = {}, hide = ['zero'], start = null) => ({
  id: 'star-parallax',
  values,
  hide,
  ...(start ? { start } : {}),
});
const BO = (values = {}, hide = ['plx'], start = null) => ({
  id: 'binary-orbit',
  values,
  hide,
  ...(start ? { start } : {}),
});

export const HOW_FAR_IS_THAT_STAR_DEEPER = {
  id: 'how-far-is-that-star',
  steps: [
    {
      sid: 'the-distance-by-hand',
      after: 'say-what-relative-means',
      depth: 'quantitative',
      type: 'question',
      kind: 'numeric',
      title: 'The distance by hand',
      body: `Take the relative parallax from the panel with all 14 epochs. Turn it into a distance, in parsecs, by hand.`,
      prompt: 'The distance, 1 over the parallax',
      unit: 'pc',
      answer: 16.59,
      tolerance: 0.05,
      hints: [
        'A parallax of p arcseconds is a distance of 1/p parsecs. Convert the milliarcseconds first.',
      ],
      worked:
        '60.29 mas is 0.06029 arcsecond, and 1 ÷ 0.06029 = 16.59 parsecs. It is the middle of an interval, 16.18 to 17.02 at 68 percent, not an exact distance.',
      feedback: {
        close: 'Close. 1000 divided by the parallax in milliarcseconds.',
        'wrong-order-of-magnitude':
          'A power of ten out: milliarcseconds to arcseconds first.',
        off: '1000 ÷ 60.29.',
      },
      tool: SP({ fit: 2, n: 14 }),
    },
    {
      sid: 'the-parallax-error-share',
      after: 'the-distance-by-hand',
      depth: 'quantitative',
      type: 'question',
      kind: 'numeric',
      title: 'How much of the parallax is its uncertainty',
      body: `A parallax is only a measurement when its uncertainty is a small share of it. With all
             14 epochs, take the parallax and its uncertainty from the panel. The panel prints the
             parallax over its uncertainty; this share is the other way up.`,
      prompt: 'The uncertainty as a percentage of the parallax',
      unit: '%',
      answer: 2.5,
      tolerance: 0.2,
      hints: ['Divide the uncertainty by the parallax, and multiply by 100.'],
      worked:
        '1.53 ÷ 60.29 = 0.0254, 2.5 percent: the parallax is about forty times its own error, so the distance is well determined, to about 2.5 percent. The same share holds for the distance, since one over a number carries its fractional error.',
      feedback: {
        close: 'Close. The uncertainty over the parallax, times 100.',
        'wrong-order-of-magnitude':
          'A power of ten out: both are in milliarcseconds, and the share is a few percent.',
        off: '(uncertainty ÷ parallax) × 100.',
      },
      tool: SP({ fit: 2, n: 14 }),
    },
    {
      sid: 'fewer-epochs-wider',
      after: 'the-parallax-error-share',
      depth: 'quantitative',
      type: 'question',
      kind: 'numeric',
      title: 'Fewer epochs, a wider bar',
      body: `Read the uncertainty of the parallax with all 14 epochs, then set <strong>Epochs used</strong>
             to the fewest count you found that gives a parallax, keeping parallax and motion,
             and read it again.`,
      prompt: 'By what factor is the uncertainty larger with 8 epochs?',
      unit: '',
      answer: 1.47,
      tolerance: 0.07,
      hints: [
        'The uncertainty with your fewest count, divided by the uncertainty with all 14 epochs.',
      ],
      worked:
        'About 2.25 ÷ 1.53 = 1.47. Eight epochs are the least the tool accepts, and they cover only 1.03 years, so the parallax is known to 2.25 mas and the distance to about 4 percent instead of 2.5.',
      feedback: {
        close:
          'Close. Divide the 8-epoch uncertainty by the 14-epoch uncertainty.',
        'wrong-order-of-magnitude': 'A factor near 1 and a half, not ten.',
        off: '(uncertainty with 8 epochs) ÷ (uncertainty with 14 epochs).',
      },
      tool: SP({ fit: 2, n: 8 }, undefined, { fit: 2, n: 14 }),
    },
    {
      sid: 'a-zero-point',
      after: 'fewer-epochs-wider',
      depth: 'advanced',
      type: 'measure',
      title: 'A correction to absolute',
      body: `The reference stars are not at infinity: a relative parallax is smaller than the
             absolute one by their mean parallax. Suppose, as an assumption this investigation states
             and does not measure, that mean is 1.0 mas with an uncertainty of 0.5. Set the
             <strong>Correction</strong> to 1.0 mas, with 14 epochs and the parallax fit, and read
             the absolute parallax and the distance.`,
      fields: [
        TAKE('abs', 'Parallax, absolute', 'absolute', {
          unit: 'mas',
          want: '61.3',
        }),
        TAKE('d', 'Distance, 1 over the parallax', 'distance', {
          unit: 'pc',
          want: '16.3',
        }),
      ],
      validate: v => {
        if (![v.abs, v.d].every(Number.isFinite)) return null;
        if (near(v.abs, 61.29, 0.3) && near(v.d, 16.32, 0.1)) {
          return {
            level: 'ok',
            message:
              'The absolute parallax is 61.3 ± 1.6 mas and the distance 16.3 pc, 0.3 pc less than the relative one gave. The uncertainty is a little larger, because the correction brings its own 0.5 mas.',
          };
        }
        return {
          level: 'error',
          message:
            'Set the correction to 1.0 mas with parallax and motion and 14 epochs, then read “Parallax, absolute” and the distance.',
        };
      },
      tool: SP({ fit: 2, n: 14, zero: 1 }, [], { zero: 0 }),
    },
    {
      sid: 'which-way-does-it-move',
      after: 'a-zero-point',
      depth: 'advanced',
      type: 'question',
      kind: 'choice',
      title: 'Which way the distance moves',
      body: `Switch the correction on and off and compare the distance the panel gives for the
             relative parallax with the distance it gives for the absolute one.`,
      prompt:
        'Which way does the correction move the distance, and why, if the reference stars have a parallax of their own?',
      options: [
        'Larger: the reference stars are nearer than the star, so they pull its parallax down',
        'Smaller: the star’s parallax is measured against stars that have a small parallax of their own, so the relative parallax is the difference and is too small, and 1 over it is too large',
        'Larger: a relative parallax is always larger than the absolute one',
        'It does not move: the distance is the same whichever frame is used',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'nearer-references',
          option: 0,
          say: 'The reference stars are farther than the star, which is why they make a reference: what matters is that they are not at infinity, so each moves a little too.',
        },
        {
          id: 'same-distance',
          option: 3,
          say: 'The two differ by 0.3 pc here, and by a larger share for a more distant star, whose parallax is closer to the correction.',
        },
      ],
      hints: ['What is measured when the reference stars also move a little?'],
      because:
        'The reference stars have a parallax of their own, so the star is measured against a frame that moves a little in the same way. What is measured is the difference, which is too small, and one over a number that is too small is too large. The tool says so beside every distance.',
      tool: SP({ fit: 2, n: 14, zero: 0 }, []),
    },
    {
      sid: 'what-limits-the-distance',
      after: 'which-way-does-it-move',
      depth: 'advanced',
      type: 'question',
      kind: 'short',
      rubric:
        'Full credit for naming two limits that are not in the stated interval and saying how each moves the distance: the reference stars’ own parallax (the zero point of the frame: the relative distance reads high), the number and spread of the epochs (too few are refused and few give a wide interval), errors that are not independent from epoch to epoch (the interval is too narrow), or orbital motion if the star is a binary (it looks like a parallax). Do not credit saying the interval already includes everything.',
      title: 'What limits the distance',
      body: `The 68 percent interval of 16.18 to 17.02 pc covers the random errors of the fourteen
             positions, with the assumptions the tool states.`,
      prompt:
        'In two or three sentences: name two limits on this distance that the interval does not include, and say which way each moves it.',
      tool: SP({ fit: 2, n: 14 }),
    },
  ],
};

export const A_BINARY_STARS_ORBIT_DEEPER = {
  id: 'a-binary-stars-orbit',
  steps: [
    {
      sid: 'the-mass-by-hand',
      after: 'say-what-the-sum-needs',
      depth: 'quantitative',
      type: 'question',
      kind: 'numeric',
      title: 'The mass by hand',
      body: `Use Kepler&rsquo;s third law, M = a&sup3;/P&sup2;, with the semi-major axis you turned into
             astronomical units and the period you took from the orbit fitted with twelve epochs.`,
      prompt: 'The mass sum',
      unit: 'M_sun',
      answer: 3.75,
      tolerance: 0.1,
      hints: ['Cube the axis in au, square the period in years, and divide.'],
      worked:
        '9.08³ ÷ 14.13² = 748.6 ÷ 199.7 = 3.75 solar masses, which the tool’s 3.76 matches. By hand there is no interval: the tool carries the uncertainties of the orbit and of the parallax through the same formula.',
      feedback: {
        close: 'Close. a cubed over P squared, with a in au and P in years.',
        'wrong-order-of-magnitude':
          'A power of ten out: check the cube of the axis in au and the square of the period in years.',
        off: 'The axis in au cubed, over the period in years squared.',
      },
      tool: BO({ n: 12, model: 0 }),
    },
    {
      sid: 'a-nearer-star',
      after: 'the-mass-by-hand',
      depth: 'quantitative',
      type: 'question',
      kind: 'numeric',
      title: 'If the parallax were 80 mas',
      body: `Set <strong>Parallax, relative</strong> to 80 mas, with the elliptical orbit and all
             twelve epochs, and read the mass sum. The orbit is the same.`,
      prompt: 'The mass sum at 80 mas',
      unit: 'M_sun',
      answer: 7.3,
      tolerance: 0.4,
      hints: [
        'The orbit in au grows as the parallax falls, and the mass goes as its cube.',
      ],
      worked:
        'About 7.3 solar masses: at 80 mas the axis is 0.908 ÷ 0.080 = 11.35 au and 11.35³ ÷ 14.13² = 7.3. A change of 20 percent in the parallax doubled the mass, which is why the distance is the weakest link.',
      feedback: {
        close: 'Close. Read the mass sum with the parallax at 80 mas.',
        'wrong-order-of-magnitude': 'A factor of two from 3.76, not ten.',
        off: 'The mass sum with the parallax set to 80 mas.',
      },
      // Opens at the 100 mas the lesson started with, so the mass at 80 mas is the student's to read.
      tool: BO({ n: 12, model: 0, plx: 80 }, [], { n: 12, model: 0, plx: 100 }),
    },
    {
      sid: 'eight-epochs',
      after: 'a-nearer-star',
      depth: 'advanced',
      type: 'question',
      kind: 'numeric',
      title: 'Eight epochs, a wider period',
      body: `Use the uncertainty of the period you took at 8 epochs and at 12 epochs, with the
             elliptical model.`,
      prompt:
        'By what factor is the period’s uncertainty larger with 8 epochs than with 12?',
      unit: '',
      answer: 2.5,
      tolerance: 0.3,
      hints: [
        'The uncertainty you took at 8 epochs divided by the one you took at 12.',
      ],
      worked:
        'About 0.16 ÷ 0.064 = 2.5. The first eight epochs cover 0.74 of a period and the twelve 1.16: the orbit has not yet come round once, and the period is held by less of the arc.',
      feedback: {
        close: 'Close. The 8-epoch uncertainty over the 12-epoch one.',
        'wrong-order-of-magnitude': 'A factor of two or three, not ten.',
        off: '(period uncertainty, 8 epochs) ÷ (period uncertainty, 12 epochs).',
      },
      tool: BO({ n: 8, model: 0 }, undefined, { n: 12 }),
    },
    {
      sid: 'the-node',
      after: 'eight-epochs',
      depth: 'advanced',
      type: 'question',
      kind: 'choice',
      title: 'The node',
      body: `The tool gives the ascending node as 34.7 &plusmn; 0.7 degrees and says that positions
             alone cannot tell which of the two crossings of the sky is ascending, so it gives the
             node from 0 to 180 degrees.`,
      prompt: 'What would settle which crossing is ascending?',
      options: [
        'More positions on the sky',
        'A smaller parallax uncertainty',
        'The radial velocities of the stars, which say which one moves toward us',
        'A circular model',
      ],
      answer: 2,
      misconceptions: [
        {
          id: 'more-positions',
          option: 0,
          say: 'The ambiguity is in the geometry, not the noise: an orbit and its mirror in depth make the same path on the sky, however many positions are taken.',
        },
        {
          id: 'circular',
          option: 3,
          say: 'The circular model is refused for this binary, and it would not fix the ambiguity either.',
        },
      ],
      hints: ['What is the one thing a picture on the sky does not give?'],
      because:
        'Radial velocities. Positions are the sky’s two directions; which side of the orbit is nearer to us is the third, and only motion along the line of sight, measured from the spectrum, tells it.',
      tool: BO({ n: 12, model: 0 }),
    },
    {
      sid: 'the-reference-frame',
      after: 'the-node',
      depth: 'advanced',
      type: 'question',
      kind: 'choice',
      title: 'A relative parallax and the mass',
      body: `The 100 mas is a parallax relative to reference stars, whose own mean parallax the
             tool does not know.`,
      prompt:
        'If the reference stars’ mean parallax is not zero, the true mass sum is…',
      options: [
        'higher than 3.8 solar masses, because the star is nearer',
        'lower than 3.8 solar masses: the absolute parallax is larger, the star is nearer, the orbit smaller in au, and the mass goes as the cube',
        'the same, because the mass does not depend on distance',
        'higher, because the period is longer',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'higher',
          option: 0,
          say: 'A nearer star has a smaller orbit in au for the same angle, and the mass goes as the cube of the orbit. Nearer means lighter, not heavier.',
        },
        {
          id: 'no-distance',
          option: 2,
          say: 'The angle on the sky is fixed; turning it into au, and so into mass, needs the distance. That is why the sum carries the parallax’s uncertainty.',
        },
      ],
      hints: [
        'Which way does the distance move, and what does the orbit in au do?',
      ],
      because:
        'Lower. The absolute parallax is larger than the relative one, so the star is nearer, the same angle is a smaller orbit in au, and the mass sum, which goes as that size cubed, is smaller. The relative mass sum is an upper side of the truth.',
      tool: BO({ n: 12, model: 0 }),
    },
  ],
};

const FCO = (values = {}, hide = [], start = null) => ({
  id: 'field-completeness',
  values,
  hide,
  ...(start ? { start } : {}),
});

export const WHAT_IS_IN_THIS_FIELD_DEEPER = {
  id: 'what-is-in-this-field',
  steps: [
    {
      sid: 'a-lower-threshold',
      after: 'the-curve',
      depth: 'quantitative',
      type: 'measure',
      title: 'A threshold of 3 sigma',
      body: `Set <strong>Threshold</strong> to 3 sigma, with the width at 3 pixels. Read the magnitude at
             which half of the added stars are found, and nine in ten.`,
      fields: [
        TAKE('m50', 'Magnitude at 50 percent found', 'm50', {
          unit: 'mag',
          want: '-2.14',
        }),
        TAKE('m90', 'Magnitude at 90 percent found', 'm90', {
          unit: 'mag',
          want: '-2.53',
        }),
      ],
      validate: v => {
        if (![v.m50, v.m90].every(Number.isFinite)) return null;
        if (near(v.m50, -2.14, 0.03) && near(v.m90, -2.53, 0.03)) {
          return {
            level: 'ok',
            message:
              'Half at −2.14 and nine in ten at −2.53: a third of a magnitude fainter than at 4 sigma, from the same frame. Nothing about the sky or the camera changed, only the setting. At 3 sigma this frame lists no source that is only noise, so the lower setting cost nothing here; at 2.5 it did.',
          };
        }
        return {
          level: 'error',
          message:
            'Set “Threshold” to 3 σ and “Width of added stars” to 3 px, then read “Magnitude at 50 percent found” and “Magnitude at 90 percent found”.',
        };
      },
      tool: FCO({ sigma: 3, width: 3 }, ['truth'], { sigma: 4 }),
    },
    {
      sid: 'not-the-same-search',
      after: 'a-lower-threshold',
      depth: 'quantitative',
      type: 'question',
      kind: 'choice',
      title: 'Which search does the curve describe?',
      body: `With the threshold at 3 sigma, read <strong>Describes the first instrument&rsquo;s
             search</strong>. The first instrument searched this frame at 4 sigma.`,
      prompt: 'You have the 3 sigma curve. What can you say with it?',
      options: [
        'It is also the completeness of the 4 sigma search, because it is the same frame',
        'It is the completeness of the 3 sigma search of this frame and of no other: the tool says it differs in its detection settings',
        'It is the completeness of every search of every frame whose stars have this width',
        'It is wrong, because its half point differs from the one at 4 sigma',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'same-frame',
          option: 0,
          say: 'Same frame, different search: the half points differ by a third of a magnitude. The tool refuses to call the curve the 4 sigma completeness and names the setting that differs.',
        },
        {
          id: 'every-frame',
          option: 2,
          say: 'The sky, the exposure and the noise are part of it: a frame with twice the sky noise needs brighter stars. The tool refuses a frame whose noise differs by more than ten percent.',
        },
        {
          id: 'wrong-curve',
          option: 3,
          say: 'Two curves from two searches should differ; that is what a threshold does. Neither is wrong.',
        },
      ],
      hints: ['What does the tool say in the line that starts “Describes”?'],
      because:
        'A curve is the answer for the search it was measured under: its width, its noise, its threshold and its minimum area. It is not a property of the frame alone, so a curve for another setting is a different curve, and the tool says so instead of lending one to the other.',
      tool: FCO({ sigma: 3, width: 3 }, ['truth']),
    },
    {
      sid: 'the-curve-and-the-field',
      after: 'not-the-same-search',
      depth: 'quantitative',
      type: 'measure',
      title: 'The curve against the stars that are there',
      body: `Set the threshold to 4 sigma and the width to 3 pixels and switch <strong>Field&rsquo;s own stars</strong> to shown. The curve was measured on stars added
             at random places, so it is an average. It gives each star of the field a chance of
             being found at its own magnitude, and the chances add up to how many of the forty a
             search finds on average. The search of this one frame is a single draw. Read how many
             of the forty stars the curve says a search finds, and how many the search listed.`,
      fields: [
        TAKE(
          'expected',
          'Stars of the field this curve says a search finds',
          'expected',
          {
            unit: '',
            want: '27.2',
          }
        ),
        TAKE('found', 'Stars of the field the search listed', 'foundField', {
          unit: '',
          want: '30',
        }),
      ],
      validate: v => {
        if (![v.expected, v.found].every(Number.isFinite)) return null;
        if (near(v.expected, 27.2, 0.3) && v.found === 30) {
          return {
            level: 'ok',
            message:
              'The curve says 27.2 of the forty and the search listed 30. The curve is an average over 240 added stars; the search of this frame is one draw, in which each of the forty stars was found or missed. The difference, 2.8, is 1.7 times the scatter of 1.6 that forty stars, each found with a chance and not a certainty, would show: the two are consistent, though not identical. The curve was measured on added stars and was never shown the field’s own: that it predicts them is the test.',
          };
        }
        return {
          level: 'error',
          message:
            'Use the threshold 4 σ and the width 3 px, switch “Field’s own stars” to shown, then read “Stars of the field this curve says a search finds” and “Stars of the field the search listed”.',
        };
      },
      tool: FCO({ sigma: 4, width: 3, truth: 1 }, [], { truth: 0 }),
    },
    {
      sid: 'a-wrong-width',
      after: 'how-faint',
      depth: 'advanced',
      type: 'measure',
      title: 'Stars of the wrong width',
      body: `Set <strong>Width of added stars</strong> to 4.5 pixels, with the threshold at 4
             sigma, as if the measurement had given a worse focus. Read the magnitude at 50 percent
             found, and the share found in the brightest bin.`,
      fields: [
        TAKE('m50', 'Magnitude at 50 percent found', 'm50', {
          unit: 'mag',
          want: '-2.79',
        }),
        TAKE('bright', 'Found, magnitude −3.4 to −3.1', 'bin-34', {
          unit: '%',
          want: '90',
        }),
      ],
      validate: v => {
        if (![v.m50, v.bright].every(Number.isFinite)) return null;
        if (near(v.m50, -2.79, 0.04) && near(v.bright, 90, 1)) {
          return {
            level: 'ok',
            message:
              'Half at −2.79, a third of a magnitude brighter than for stars of 3 pixels (−2.47), and the curve never reaches nine in ten: even the brightest bin finds 90 percent. A wider star spreads its light over more pixels, so each is dimmer against the same noise. The tool also says this curve differs from the first search in its width: it describes a field of fatter stars than this one.',
          };
        }
        return {
          level: 'error',
          message:
            'Set “Width of added stars” to 4.5 px with the threshold at 4 σ, then read “Magnitude at 50 percent found” and the share in “Magnitude −3.4 to −3.1”.',
        };
      },
      tool: FCO({ sigma: 4, width: 4.5 }, ['truth'], { width: 3 }),
    },
    {
      sid: 'say-what-a-curve-needs',
      after: 'a-wrong-width',
      depth: 'advanced',
      type: 'question',
      kind: 'short',
      rubric:
        'Full credit for saying that the curve is a statement about one search of one frame (not about the telescope), and for naming what must match before it is used on another frame: the width of the stars, the noise (sky and exposure), and the detection settings (the threshold and the smallest source), with isolated stars only. Credit also saying that a faintest listed source or one magnitude limit is not the same answer. Do not credit saying that the curve is a property of the telescope or that it carries over to any frame.',
      title: 'What a curve needs',
      body: `You have a completeness curve for this frame, at 4 sigma, for stars 3 pixels wide.`,
      prompt:
        'In two or three sentences: what is the curve a statement about, and what would have to match before you used it on a different frame?',
      tool: FCO({ sigma: 4, width: 3 }, ['truth']),
    },
  ],
};
