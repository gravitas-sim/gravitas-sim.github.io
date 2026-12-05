// =============================================================================
// The atmosphere investigations, deeper (Prompt 200)
// -----------------------------------------------------------------------------
// The shared deeper file of the atmosphere family: the instructor content of
// "Why Venus Is Hot" and "Two Greenhouse Models", whose deeper steps live in
// ../depth/why-venus-is-hot.js and ../depth/two-greenhouse-models.js and are
// imported here, and the deeper steps of the Sun and day-side lessons (D-R10-81;
// see ../atmosphere-sequence.js). The same instruments. Every expected value is
// recomputed (tests/atmosphereLessons.test.js).
// =============================================================================

import WHY_VENUS_IS_HOT_DEEPER from './why-venus-is-hot.js';
import TWO_GREENHOUSE_MODELS_DEEPER from './two-greenhouse-models.js';

const near = (x, target, tolerance) =>
  Number.isFinite(x) && Math.abs(x - target) <= tolerance;

// -----------------------------------------------------------------------------
// The instructor's side of both lessons.
// -----------------------------------------------------------------------------
// -----------------------------------------------------------------------------
// The Sun investigations, deeper (Prompt 194 part 2, D-R10-92): the same
// instruments (js/sunWidgets.js); every expected value is recomputed in
// tests/sunLessons.test.js.
// -----------------------------------------------------------------------------
const SF = (values = {}, hide = []) => ({ id: 'sun-frames', values, hide });
const SR = (values = {}, hide = []) => ({ id: 'sun-rotation', values, hide });
const SP = (values = {}, hide = []) => ({ id: 'sun-power', values, hide });

export const THE_TURNING_SUN_DEEPER = {
  id: 'the-turning-sun',
  steps: [
    {
      sid: 'a-southern-group',
      after: 'the-sidereal-period',
      depth: 'quantitative',
      type: 'measure',
      title: 'A second group, in the south',
      body: `G3 is the largest group in the pictures, at 20 degrees south. Choose <strong>G3</strong>
             with the same days (1 to 9) and read its <strong>sidereal rate</strong> and the uncertainty
             of that rate.`,
      fields: [
        {
          id: 'rate',
          label: 'G3’s sidereal rate (degrees a day)',
          unit: '',
          want: '13.48',
        },
        {
          id: 'sigma',
          label: 'The uncertainty of that rate (degrees a day)',
          unit: '',
          want: '0.06',
        },
      ],
      validate: v => {
        if (![v.rate, v.sigma].every(Number.isFinite)) return null;
        if (near(v.rate, 13.48, 0.08) && near(v.sigma, 0.056, 0.02)) {
          return {
            level: 'ok',
            message:
              '13.48 ± 0.06 degrees a day, from nine marks. That is 0.66 degree a day slower than G1’s 14.13, at 20 degrees south instead of 7 degrees north. The uncertainty of 0.06 is how well the marks lie on a line, and the next steps ask whether that is the only uncertainty there is.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose G3 (group 2), the first day 1 and the last day 9, and read “Sidereal rate”.',
        };
      },
      tool: SR({ group: 1, first: 1, last: 9, limb: 0, mode: 0 }, ['mode']),
    },
    {
      sid: 'the-law-at-two-latitudes',
      after: 'a-southern-group',
      depth: 'quantitative',
      type: 'measure',
      title: 'What the reference law says at each',
      body: `The reference law, Howard, Harvey and Forgach (1990), gives the rate at any latitude with a
             fixed form, <em>A</em> + <em>B</em> sin<sup>2</sup>(latitude) + <em>C</em> sin<sup>4</sup>(latitude).
             The coefficients are three fixed numbers: <em>A</em> is the rate at the equator, and <em>B</em> and <em>C</em>
             say how much slower the Sun turns toward the poles. It was measured on magnetic
             features, not sunspots, and it was typed from the paper and not re-read here. Read what it
             predicts at G1&rsquo;s latitude and at G3&rsquo;s: switch between the two groups.`,
      fields: [
        {
          id: 'law1',
          label: 'The law’s rate at G1’s latitude, 7.3 degrees (degrees a day)',
          unit: '',
          want: '14.29',
        },
        {
          id: 'law3',
          label:
            'The law’s rate at G3’s latitude, −20.1 degrees (degrees a day)',
          unit: '',
          want: '14.05',
        },
      ],
      validate: v => {
        if (![v.law1, v.law3].every(Number.isFinite)) return null;
        if (near(v.law1, 14.29, 0.03) && near(v.law3, 14.05, 0.03)) {
          return {
            level: 'ok',
            message:
              'The law gives 14.29 at G1 and 14.05 at G3: the equator turns faster, by 0.24 degree a day. G1 measured 14.13, 0.16 below; G3 measured 13.48, 0.57 below. Both are below the law, and the instrument shows each difference against ± 0.31, the fit and a 0.3 degree a day scatter between groups.',
          };
        }
        return {
          level: 'error',
          message:
            'Read “The reference law at this latitude” for G1 and then for G3 (the number before “the group is”).',
        };
      },
      tool: SR({ group: 0, first: 1, last: 9, limb: 0, mode: 0 }, ['mode']),
    },
    {
      sid: 'solid-or-not',
      after: 'the-law-at-two-latitudes',
      depth: 'quantitative',
      type: 'question',
      kind: 'choice',
      title: 'Is the Sun a solid ball?',
      body: `If the Sun turned as a solid ball every spot would have the same sidereal rate. G1 turns at
             14.13 &plusmn; 0.06 degrees a day and G3 at 13.48 &plusmn; 0.06, which differ by 0.66.`,
      prompt: 'What do these two groups say?',
      options: [
        'The difference is in the direction the law gives, the group nearer the equator faster, but groups scatter by about 0.3 degree a day from each other, so two groups are suggestive and cannot settle it alone',
        'They settle it: 0.66 is more than ten times the 0.06 uncertainty of each',
        'They are the same within error, so the Sun is a solid ball',
        'They show that the Sun’s rotation changes from day to day',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'solid',
          option: 2,
          say: 'A difference of 0.66 is far outside the 0.06 of the fit, so they are not the same by that measure. But the fit’s uncertainty is not the only one, and that is the point of the answer.',
        },
        {
          id: 'overclaim',
          option: 1,
          say: 'The 0.06 is only how well the marks of one group lie on a line. Groups also differ among themselves, by about 0.3 degree a day, for reasons a placement cannot see (they grow, they split). Against ± 0.43, the two groups’ difference is about 1.5, not 10.',
        },
        {
          id: 'daily',
          option: 3,
          say: 'Each rate is a fit over nine days of one group, so a change from day to day cannot be read from it.',
        },
      ],
      hints: [
        'What is the uncertainty of the difference once the scatter between groups is counted?',
      ],
      because:
        'The direction is right and the size is not settled by two groups: 0.66 against about 0.43 once the scatter between groups is counted. That the Sun’s surface turns faster at the equator was settled by following very many groups and features over a century; two groups are two points.',
      tool: SR({ group: 1, first: 1, last: 9, mode: 0 }, ['mode', 'limb']),
    },
    {
      sid: 'near-the-limb',
      after: 'solid-or-not',
      depth: 'quantitative',
      type: 'measure',
      title: 'A mark near the edge',
      body: `G1 is still on the disc on day 7, near the east-to-west edge. Set the day to <strong>7</strong> and read
             G1&rsquo;s <strong>mu</strong>, the cosine of the angle from the middle of the disc as seen from the Sun (1 in the
             middle, 0 at the edge), and the uncertainty of its longitude.`,
      fields: [
        { id: 'mu', label: 'G1’s mu on day 7', unit: '', want: '0.29' },
        {
          id: 'sigma',
          label: 'The uncertainty of its longitude',
          unit: 'deg',
          want: '0.64',
        },
      ],
      validate: v => {
        if (![v.mu, v.sigma].every(Number.isFinite)) return null;
        if (near(v.mu, 0.29, 0.03) && near(v.sigma, 0.64, 0.06)) {
          return {
            level: 'ok',
            message:
              'mu 0.29 and ± 0.64 degree: three times the ± 0.2 degree of the marks near the middle, from the same 1.5 pixels, because near the edge a pixel covers many degrees of longitude. The instrument warns that the mark is foreshortened and that a rate that includes it is not precise. Adding it to the fit changes the rate by 0.01 degree a day, which is why the marks near the edge are kept out of the rates above.',
          };
        }
        return {
          level: 'error',
          message:
            'Set the day to 7 and read G1’s mu and ± in the “Author’s mark of G1” row.',
        };
      },
      tool: SF({ day: 7, marks: 1 }),
    },
    {
      sid: 'fit-the-equatorial-term',
      after: 'near-the-limb',
      depth: 'advanced',
      type: 'measure',
      title: 'Fit the one coefficient the groups can fix',
      body: `Two groups, at two latitudes, give two numbers. The law has three coefficients. So fit only
             the <strong>equatorial term A</strong> and hold the other two at the law&rsquo;s values. Choose the
             mode <strong>Fit the equatorial term</strong> and read A, its uncertainty and the chi-square.`,
      fields: [
        {
          id: 'a',
          label: 'The fitted equatorial term A (degrees a day)',
          unit: '',
          want: '13.96',
        },
        {
          id: 'sigma',
          label: 'The uncertainty of A (degrees a day)',
          unit: '',
          want: '0.22',
        },
      ],
      validate: v => {
        if (![v.a, v.sigma].every(Number.isFinite)) return null;
        if (near(v.a, 13.96, 0.05) && near(v.sigma, 0.216, 0.03)) {
          return {
            level: 'ok',
            message:
              'A = 13.96 ± 0.22 degrees a day against the law’s 14.33, 0.37 lower and within 1.7 of the uncertainty. Each group lies about 0.21 degree a day from the fitted curve, one above and one below, and one degree of freedom is left, chi-square 0.92: the curve is consistent with both groups. Only one number was fitted, and the shape of the curve was not.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose the mode “Fit the equatorial term” and read “Equatorial term A, fitted” and its ±.',
        };
      },
      tool: SR({ group: 0, first: 1, last: 9, mode: 1 }, ['group', 'limb']),
    },
    {
      sid: 'three-from-two',
      after: 'fit-the-equatorial-term',
      depth: 'advanced',
      type: 'question',
      kind: 'choice',
      title: 'Why not fit all three?',
      body: `Choose the mode <strong>Fit all three coefficients</strong>. The instrument refuses.`,
      prompt: 'Why does it refuse?',
      options: [
        'Two latitudes fix two numbers: with three coefficients to find there are infinitely many curves through the two groups, and the data cannot choose',
        'The marks are too noisy: more days would let it fit',
        'The law is wrong, so it cannot be fitted',
        'Fitting three numbers is too much arithmetic for a browser',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'noise',
          option: 1,
          say: 'Noise would widen the uncertainty, not forbid the fit. More days of the same two groups would not help: they would add precision at the same two latitudes, and the curve is still free between and beyond them.',
        },
        {
          id: 'wrong',
          option: 2,
          say: 'The refusal is about how many latitudes there are, not about the law: with three or more distinct latitudes the same fit is allowed, with its uncertainties.',
        },
      ],
      hints: ['How many numbers do two groups give you?'],
      because:
        'Two latitudes give two numbers, and a curve with three free coefficients has a whole family of fits through them. The instrument says which number of latitudes it needs rather than return coefficients that look exact and mean nothing.',
      tool: SR({ group: 0, first: 1, last: 9, mode: 2 }, ['group', 'limb']),
    },
    {
      sid: 'why-the-scatter',
      after: 'three-from-two',
      depth: 'advanced',
      type: 'measure',
      title: 'Do the marks of G3 lie on a line?',
      body: `Choose <strong>Track one group</strong> and G3 again. Read the chi-square per degree of freedom: about
             1 when the marks lie on the line as far as their uncertainties say, larger when they do not.`,
      fields: [
        {
          id: 'chi',
          label: 'G3’s chi-square per degree of freedom',
          unit: '',
          want: '2.35',
        },
      ],
      validate: v => {
        if (!Number.isFinite(v.chi)) return null;
        if (near(v.chi, 2.35, 0.1)) {
          return {
            level: 'ok',
            message:
              '2.35: the marks scatter about the line more than 1.5 pixels of placement can explain, so the instrument has made the rate’s uncertainty 1.5 times larger. The reason is in the pictures: G3 grows, from 78 dark pixels on 4 May to 465 on 10 May, and the center of a growing group moves. Its Carrington longitude drifts from 351 to 347 degrees in a week. The rate you read is the rate of a changing group’s center, and the law is for features that do not change that way.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose “Track one group”, G3, the first day 1 and the last day 9, and read “Do the marks lie on a line?”.',
        };
      },
      tool: SR({ group: 1, first: 1, last: 9, mode: 0 }, ['mode', 'limb']),
    },
  ],
};

export const THE_SUNS_POWER_DEEPER = {
  id: 'the-suns-power',
  steps: [
    {
      sid: 'the-fall-and-its-cause',
      after: 'forget-the-au',
      depth: 'quantitative',
      type: 'measure',
      title: 'The flux falls over the six days',
      body: `With all six days and the correction on, read how far the flux at the Earth fell from the first
             day to the last, and how far the flux at 1 AU fell.`,
      fields: [
        {
          id: 'earth',
          label: 'The fall at the Earth (W/m²)',
          unit: '',
          want: '4.04',
        },
        { id: 'au', label: 'The fall at 1 AU (W/m²)', unit: '', want: '0.86' },
      ],
      validate: v => {
        if (![v.earth, v.au].every(Number.isFinite)) return null;
        if (near(v.earth, 4.04, 0.06) && near(v.au, 0.86, 0.06)) {
          return {
            level: 'ok',
            message:
              '4.04 at the Earth and 0.86 at 1 AU. Most of what a user of the raw numbers would see, 3.2 of the 4.0 watts per square meter, is the Earth moving away from the Sun. What is left, 0.86 or 0.06 percent, is the Sun’s, and it is under three times the 0.3 W/m² the file quotes as each day’s uncertainty: not a measurement to build much on.',
          };
        }
        return {
          level: 'error',
          message:
            'Use 6 days with the correction on, and read “At the Earth, first and last day” and “At 1 AU, first and last day”: the falls.',
        };
      },
      tool: SP({ days: 6, correct: 1 }),
    },
    {
      sid: 'how-sure-is-the-mean',
      after: 'the-fall-and-its-cause',
      depth: 'quantitative',
      type: 'measure',
      title: 'How sure is the mean?',
      body: `The mean of the six corrected days has an uncertainty from the scatter of the days divided
             by the square root of six. Read it, and the uncertainty it gives the luminosity.`,
      fields: [
        {
          id: 'se',
          label: 'The uncertainty of the mean flux (W/m²)',
          unit: '',
          want: '0.15',
        },
        {
          id: 'sl',
          label: 'The uncertainty of the luminosity (× 10²² W)',
          unit: '',
          want: '4.2',
        },
      ],
      validate: v => {
        if (![v.se, v.sl].every(Number.isFinite)) return null;
        if (near(v.se, 0.149, 0.01) && near(v.sl, 4.19, 0.3)) {
          return {
            level: 'ok',
            message:
              '± 0.15 W/m² of 1361.17, which is 0.011 percent, and ± 4.2 × 10²² W of 3.828 × 10²⁶. This is how closely six days agree with each other, which is not the same as how close the answer is to the truth.',
          };
        }
        return {
          level: 'error',
          message:
            'Use 6 days with the correction on, and read the “±” of “Mean over the days used” and of “The Sun’s luminosity”.',
        };
      },
      tool: SP({ days: 6, correct: 1 }),
    },
    {
      sid: 'seven-more-rows',
      after: 'how-sure-is-the-mean',
      depth: 'quantitative',
      type: 'question',
      kind: 'choice',
      title: 'Seven more rows',
      decides:
        'Whether seven rows that read 0.0 belong in a mean, by reasoning out what they would do to it before the instrument shows anything.',
      body: `After the six days the file has seven more rows, 10 to 16 May, each reading 0.0 with an uncertainty
             of 0.0. The mean on screen is the mean of the six days.`,
      prompt:
        'If those seven rows were counted as days in the mean, the mean would&hellip;',
      options: [
        'fall by a little more than half: six real days and seven zeros average to well under any real day, and the result would be a mistake, not a better mean',
        'stay as it is: the mean on screen already leaves them out, so nothing about it depends on them',
        'fall by a hair, inside the uncertainty it has now: seven more days only make the mean steadier',
        'rise toward the true value: more days always bring a mean closer to the truth',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'screen',
          option: 1,
          say: 'The mean on screen leaves them out because the instrument does; the question is what it would be if they were in. A zero adds nothing to a sum but still counts as a day in the divisor, so seven of them would pull the mean down hard.',
        },
        {
          id: 'steadier',
          option: 2,
          say: 'More days make a mean steadier only when each is a measurement of the same thing. Seven zeros are far from the six real values, so they would drag the mean down by far more than its uncertainty, not shrink it.',
        },
        {
          id: 'closer',
          option: 3,
          say: 'A mean moves toward the truth only with real measurements. A value that is not a measurement moves it away: here, toward zero.',
        },
      ],
      hints: [
        'Of thirteen days in a mean, how many would carry a real measurement and how many a zero?',
      ],
      because:
        'The mean would fall by a little more than half, to about 630 W/m² from 1361: six real days of about 1361 and seven of 0.0 give 6/13 of the real value, and the luminosity would follow it down. The seven rows are fill values: 0.0 with an uncertainty of 0.0 is how the file marks a day with no value, not a measurement of no sunlight (the Sun does not switch off, and an uncertainty of 0.0 would give them infinite weight in a weighted mean). The mean and the luminosity above use the six measured days only. Silent zeros in a series are one of the commonest ways for a mean to come out wrong without looking wrong.',
      tool: SP({ days: 6, correct: 1 }),
    },
    {
      sid: 'the-quoted-uncertainty',
      after: 'seven-more-rows',
      depth: 'advanced',
      type: 'question',
      kind: 'choice',
      title: 'Which uncertainty is bigger?',
      body: `The file quotes a measurement uncertainty of 0.27 to 0.32 W/m² for each day. The mean of the six
             days has an uncertainty of 0.15 W/m² from their scatter.`,
      prompt:
        'What is the relation between the two, and what does it say about the 0.15?',
      options: [
        'The quoted uncertainty is about twice the scatter-based one: the 0.15 leaves out what the instrument itself is uncertain about, which the days share, and so averaging does not remove it',
        'The 0.15 is right and the quoted one is too cautious: averaging six days divides it by √6',
        'They must be equal, since they describe the same measurement',
        'The quoted uncertainty is for one day, so it has nothing to do with the mean of six',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'average',
          option: 1,
          say: 'Averaging reduces scatter that is independent from day to day. A part of an instrument’s uncertainty, its calibration for instance, is the same on every day, so six days do not average it down.',
        },
      ],
      hints: [
        'If a calibration is off by a little, is it off by the same little each day?',
      ],
      because:
        'Twice as large. The scatter of six days says how well they agree with one another; the instrument’s quoted uncertainty also covers what they share. A fair statement of the Sun’s power from these days has the larger one in it, about 0.02 percent, and neither includes the Sun’s real change over the days.',
      tool: SP({ days: 6, correct: 1 }),
    },
  ],
};

const SUN_CONTENT = {
  'the-turning-sun': {
    topic:
      'The Sun’s rotation from its spots: the latitude and longitude of a spot read from a picture with an uncertainty, one group followed over days to a synodic and a sidereal rate and period, a second group at another latitude, a reference law of fixed form, and what two groups can and cannot show.',
    difficulty:
      'Introductory (a straight line and a division), with an upper depth on fitting',
    placement:
      'In a survey course after the unit on the Sun, and in a majors course as the first measurement from solar data; it needs no earlier investigation. It supports OpenStax Astronomy 2e chapter 16 on the Sun as a variable star; the chapter citation is the author’s and has not been checked against the book.',
    overview:
      'Students read where on the Sun a spot is, 7.1 degrees north and 7.3 east of the central meridian, from the pixel and the Sun’s tilt (both from JPL Horizons), find G1 turns 13.2 degrees a day from two days and 13.17 ± 0.06 from six (a synodic period of 27.3 days), predict that the Sun’s own period is shorter, correct for the Earth’s motion to 14.13 ± 0.06 degrees a day (25.5 days), and say what a spot is. The quantitative depth follows G3 in the south (13.48 ± 0.06), compares both with the reference law (14.29 and 14.05 degrees a day), asks whether two groups show the Sun is not a solid ball (suggestive, not settled: 0.66 against 0.43) and reads a mark near the edge (mu 0.29, three times the longitude uncertainty). The advanced depth fits only the equatorial term A (13.96 ± 0.22), shows why three coefficients cannot be fitted from two latitudes, and finds that G3, which grows, does not lie on a line (chi-square per degree of freedom 2.35).',
    priorKnowledge: [
      'The Sun turns, and a spot on it is a place that turns with it',
      'Latitude and longitude on a sphere',
      'A rate is a distance divided by a time',
    ],
    keyConcepts: [
      {
        heading: 'Synodic and sidereal',
        body: 'A rate measured from the Earth includes the Earth’s own motion around the Sun. Adding 0.96 degree a day turns the synodic rate, 13.17, into the sidereal rate, 14.13: the Sun’s own, against the stars. The synodic period, 27.3 days, is longer than the sidereal, 25.5.',
      },
      {
        heading: 'A rate has an uncertainty, and so does the comparison',
        body: 'The fit’s uncertainty (0.06) is how well the marks lie on a line. Groups also scatter by about 0.3 degree a day among themselves, so a difference of 0.66 between two groups is about 1.5 times its uncertainty, not 10. Two groups are suggestive; the law was settled with very many.',
      },
      {
        heading: 'Two latitudes, two numbers',
        body: 'The reference law has three coefficients. Two groups at two latitudes can fix one of them (the equatorial term, with the others held), and the instrument refuses to fit all three rather than return coefficients that look exact.',
      },
    ],
    features: [
      {
        name: 'Sun instruments (sun family)',
        text: 'Fourteen daily SDO continuum pictures (4 to 17 May 2024) with a crosshair the student places and the heliographic position it gives, the author’s marks of two groups, one group’s longitude against time with its rates and period, the reference law, the equatorial term fitted alone, and a refusal for three coefficients.',
      },
      {
        name: 'Depth',
        text: 'Quantitative: a second group, the law at both latitudes, whether two groups show differential rotation, and a mark near the edge. Advanced: the equatorial term, why three cannot be fitted, and a group that changes as it turns.',
      },
      {
        name: 'Predictions before answers',
        text: 'Whether the Sun’s own period is shorter or longer than the one the Earth sees is predicted before the sidereal rate is read, with no mention of the Earth’s motion in the question; the reveal sets the choice beside the student’s own synodic and sidereal periods and is never marked wrong in the report.',
      },
    ],
    misconceptions: [
      {
        claim: 'A sunspot is a hole in the Sun.',
        response:
          'It is a cooler patch of the surface, dark only beside the hotter surface around it; it belongs to the Sun, which is how tracking it follows the Sun’s turning.',
      },
      {
        claim:
          'The Sun turns as a solid ball, so every spot has the same period.',
        response:
          'The law gives 14.29 degrees a day at G1’s latitude and 14.05 at G3’s, and the two groups differ by 0.66; but two groups scatter too much to show it alone, and the investigation says so.',
      },
      {
        claim: 'The rate seen from the Earth is the Sun’s rotation rate.',
        response:
          'The Earth moves in the same direction, so a spot takes 27.3 days to face us again and 25.5 to turn once against the stars.',
      },
      {
        claim: 'A small uncertainty from the fit is the whole uncertainty.',
        response:
          'The fit’s 0.06 degree a day excludes the scatter between groups (about 0.3) and a growing group’s drifting center; against both, G3 sits 0.57 below the law.',
      },
      {
        claim: 'A picture of the Sun gives positions as exact as the pixels.',
        response:
          'Near the middle of the disc a pixel is a fraction of a degree, near the edge it is many degrees: G1’s longitude on day 7 is three times less certain, and the instrument warns.',
      },
    ],
    teachingNotes: [
      'The pictures are SDO HMI continuum BROWSE pictures: display pictures whose source says they are not for science analysis. A position read from one is an instructional reading with a placement uncertainty, labeled not astrometry (D-R10-92). The brightness is not calibrated and the picture has no coordinates of its own.',
      'The rings G1 and G3 are the author’s marks, made by a stated rule (dark clusters, tracked by solid co-rotation); no participant has marked these pictures, and NOAA’s region counts were not retrieved, so the alternative text states only the number of dark clusters the page’s detector reads.',
      'The disc geometry per day (the limb fitted to 0.07 pixel, B0 and L0 from JPL Horizons) is pinned in frames/sun-2024-05.json; the pictures have north up, so the pole angle used is 0 and Horizons’ NP.ang is only listed.',
      'The reference law’s coefficients (Howard, Harvey and Forgach 1990) were typed from the paper and not re-read; its tracer is not sunspots. A third group, G2, was tracked and its rate disagrees with the law at 4 standard errors because the rule lost the group as it split (tests/fixtures/sun/failed-legs.json); it is not used.',
    ],
    discussion: [
      'Why can the Sun turn at different rates at different latitudes when a rock cannot?',
      'What would you have to add to say how the whole law is shaped, and not only its equatorial term?',
      'How would you check that the center of a growing group is a fair tracer?',
    ],
    extensions: [
      'Add the days near the edge to a rate and see what the instrument warns about.',
      'Use the grid and read where the groups sit; do spots stay at one latitude?',
    ],
    modelNotes:
      'js/kernels/sun/ (SUN_KERNEL.md Part 2): diskToHeliographic, positionSigma, trackRotation, compareToLaw, fitRotationLaw, and the sequence readers; the authentic legs of npm run sun:validate, with three failed legs recorded.',
  },
  'the-suns-power': {
    topic:
      'The Sun’s luminosity and effective temperature from a measured irradiance: bringing a flux at the Earth to one astronomical unit, the sphere around the Sun, the Stefan–Boltzmann law, and what the interval of a six-day mean does and does not include.',
    difficulty: 'Introductory (a square, a product and a fourth root)',
    placement:
      'In a survey course after the unit on the Sun or on stellar luminosities; it needs no earlier investigation. It supports OpenStax Astronomy 2e chapter 15 (the Sun’s luminosity); the citation is the author’s and has not been checked against the book.',
    overview:
      'Students take a flux measured by TSIS-1 TIM at the Earth on 4 May 2024 (1338.90 W/m²) and bring it to 1 AU with the Earth–Sun distance (1361.60), predict the Sun’s power (about 4 × 10²⁶ W) with that flux in hand, and take it from the six measured days: 3.828 × 10²⁶ W and 5772 K, the Sun of Color and Temperature; the reveal sets the prediction beside their own flux and luminosity. Leaving out the correction gives a luminosity 1.8 percent low. The quantitative depth reads the fall over the days (4.04 at the Earth, 0.86 at 1 AU), the uncertainty of the mean (0.15 W/m²) and asks what counting the file’s seven further rows, which read 0.0, as days would do to the mean (a fall of a little over half, because they are fill values). The advanced depth sets the quoted uncertainty (about twice the scatter-based one) beside the mean’s. The comparison with the nominal solar values was retired: the nominal value was chosen from the same irradiance, so it agreed by construction, and no published satellite-era value is cited in its sources to compare with instead.',
    priorKnowledge: [
      'The inverse-square law for light',
      'The area of a sphere',
      'A black body’s power rises as the fourth power of its temperature',
    ],
    keyConcepts: [
      {
        heading: 'A flux belongs to a distance',
        body: 'A flux measured at the Earth is brought to 1 AU with the distance squared before it is compared or turned into a luminosity. Here the Earth was 0.8 to 1 percent beyond 1 AU, and leaving the correction out costs 1.8 percent.',
      },
      {
        heading: 'Luminosity and effective temperature',
        body: 'The flux at 1 AU times the area of a sphere of that radius is the Sun’s power, 3.828 × 10²⁶ W; the black-body temperature of a surface of the Sun’s size that radiates it is 5772 K.',
      },
      {
        heading: 'What an interval includes',
        body: 'The scatter of six days over √6 is 0.15 W/m²; the instrument’s quoted uncertainty, about twice that, also covers what the days share and averaging does not remove; neither includes the Sun’s real change over the days.',
      },
    ],
    features: [
      {
        name: 'Power instrument (sun family)',
        text: 'The TSIS-1 TIM daily irradiance at the Earth, the distance from JPL Horizons, the flux at 1 AU, the mean with its uncertainty, the luminosity and temperature through the radiation kernel with the nominal values beside them, and the cost of leaving out the correction. The days control covers the six measured days, so the file’s seven fill rows can never be selected; a readout row after the last day says the file has seven more rows and that none is in the days above, without saying what they are. The instrument cannot show that row only from one step on without a new control, so the question about them is answered by what the student reasons, not by hiding a row.',
      },
      {
        name: 'Depth',
        text: 'Quantitative: the fall over the days and its cause, the uncertainty of the mean, and what counting fill rows as days would do to it. Advanced: the quoted uncertainty against the mean’s.',
      },
      {
        name: 'Predictions before answers',
        text: 'The Sun’s total power is predicted before the instrument reveals it, and is never marked wrong in the report.',
      },
    ],
    misconceptions: [
      {
        claim: 'A flux measured at the Earth is the Sun’s output.',
        response:
          'It is the output spread over a sphere of the Earth’s distance; it must be brought to a stated distance, and then multiplied by that sphere’s area.',
      },
      {
        claim: 'The “solar constant” does not change.',
        response:
          'It falls by 0.86 W/m² (0.06 percent) over these six days at 1 AU, about three of the file’s daily uncertainties; the name is a convention.',
      },
      {
        claim: 'A mean of many days has a tiny uncertainty.',
        response:
          'Its scatter-based interval is 0.15 W/m² and the instrument’s own is about twice that, a part of which does not average down.',
      },
      {
        claim: 'A row of 0.0 is a measurement of no sunlight.',
        response:
          'In this file seven rows of 0.0 with an uncertainty of 0.0 are fill values. Counted as days they would pull the mean of thirteen down to 6/13 of its value; they are left out.',
      },
    ],
    teachingNotes: [
      'The irradiance is the file’s own daily TSIS-1 TIM value at the Earth; the distance is JPL Horizons’. The file’s own 1 AU column differs from this correction by 0.16 W/m² at most, which is under its quoted uncertainty (tests/fixtures/sun/failed-legs.json records the committed bound it exceeded).',
      'Only six days (4 to 9 May) are measured: the file’s other seven rows are fill values and 17 May is not in it. The first step says six measured days, thirteen rows in all and that NOAA’s region counts were not retrieved; it leaves what the seven rows are to the quantitative question, and the closing step states it for students who stay in the core. The Turning Sun’s first step states all of it for the series (fourteen pictures; six measured and seven filled irradiance days).',
      'The luminosity treats the Sun as a sphere radiating equally in every direction; 1361 W/m² is not used as a measurement, only as the nominal value to compare with.',
      'The prediction before the instrument reveals the power is held and never marked wrong; students who answer in the wrong units (watts per square meter for watts) are worth a minute, because the area of the sphere is the step that turns one into the other.',
    ],
    discussion: [
      'What else would have to be done to compare irradiance on two days a year apart?',
      'Why is a luminosity that agrees to a thousandth of a percent with the nominal value not a result that good?',
      'Which of the numbers on the screen would change if the Earth were at 2 AU, and which would not?',
      'What would you check in a file before averaging a column of it?',
    ],
    extensions: [
      'Add the days one at a time and watch the mean and its uncertainty settle.',
      'Compare 5772 K with the temperature at which a black body peaks in the middle of the visible spectrum in Color and Temperature.',
    ],
    modelNotes:
      'js/kernels/sun/ (SUN_KERNEL.md Part 2): summariseIrradiance, luminosityFromFlux and temperatureFromLuminosity through the radiation kernel; the e2 legs of npm run sun:validate.',
  },
};

const SUN_FLOW = {
  'the-turning-sun': [
    {
      from: 'fourteen-days',
      to: 'which-way',
      text: 'Fourteen pictures, and which way the spots go.',
    },
    {
      from: 'read-a-position',
      to: 'how-far-in-three-days',
      text: 'A position on the sphere with its uncertainty, and a first rate from two days.',
    },
    {
      from: 'track-the-group',
      to: 'the-sidereal-period',
      text: 'The synodic rate and period taken from the whole track, the prediction, and the correction for the Earth, with the student’s own periods beside the choice.',
    },
    {
      from: 'what-is-a-spot',
      to: 'what-you-worked-out',
      text: 'What a sunspot is, and the close.',
    },
  ],
  'the-suns-power': [
    {
      from: 'a-flux-above-the-air',
      to: 'flux-at-one-au',
      text: 'A flux measured above the air, and brought to one astronomical unit; the student takes the flux at the Earth and at 1 AU from the instrument.',
    },
    {
      from: 'power-predict',
      to: 'power-predict',
      text: 'The prediction of the Sun’s total power, made with the student’s own flux at 1 AU in hand and held until the instrument reveals it beside it.',
    },
    {
      from: 'luminosity',
      to: 'luminosity',
      text: 'The luminosity and the effective temperature from the six measured days.',
    },
    {
      from: 'forget-the-au',
      to: 'what-you-worked-out',
      text: 'What leaving out the correction costs, and the close.',
    },
  ],
};

const SUN_EXPECTATIONS = {
  'the-turning-sun': {
    'read-a-position':
      'A latitude of 7.14 degrees (within 0.3) and a longitude of −7.29 degrees (within 0.4).',
    'how-far-in-three-days':
      'A longitude of 32.44 degrees (within 0.3) on day 4 and 13.22 degrees a day (within 0.25).',
    'track-the-group':
      'A synodic rate of 13.17 degrees a day (within 0.06) and a period of 27.33 days (within 0.15).',
    'the-sidereal-period':
      'A sidereal rate of 14.13 degrees a day (within 0.06) and a period of 25.47 days (within 0.15).',
  },
  'the-suns-power': {
    'flux-at-one-au':
      'A flux of 1338.9 W/m² at the Earth (within 0.1) and 1361.6 at 1 AU (within 0.1).',
    luminosity:
      'A luminosity of 3.828 × 10²⁶ W (within 0.012) and a temperature of 5772 K (within 3).',
  },
};

const SUN_BANDS = {
  'the-turning-sun': {
    core: 'medium',
    quantitative: 'long',
    advanced: 'long',
  },
  'the-suns-power': {
    core: 'short',
    quantitative: 'medium',
    advanced: 'long',
  },
};

// -----------------------------------------------------------------------------
// How Hot Is the Day Side? and Phases and Albedo: the deeper steps (Prompt 202).
// -----------------------------------------------------------------------------
const ECL = (values = {}, more = {}) => ({
  id: 'atmosphere-eclipse',
  values,
  ...more,
});
const PHS = (values = {}, more = {}) => ({
  id: 'atmosphere-phase',
  values,
  ...more,
});
/** Where the albedo opens: far from the albedo of Planet P and of Planet Q. */
const A0 = 0.2;
/** Where the blackbody line opens: far from every temperature the lesson finds. */
const T0 = 1200;

export const HOW_HOT_IS_THE_DAY_SIDE_DEEPER = {
  id: 'how-hot-is-the-day-side',
  steps: [
    {
      sid: 'planet-y-misfit-predict',
      after: 'planet-y-cause',
      depth: 'quantitative',
      decides:
        'Whether one blackbody temperature can serve four depths when one band has dipped, held before the temperature is moved.',
      type: 'predict',
      reveal: 'planet-y-misfit',
      title: 'Can one blackbody fit these four?',
      body: `Planet X&rsquo;s four depths were fitted by one blackbody. Planet Y&rsquo;s four depths are
             the same, except in band C.`,
      prompt: 'Can one blackbody temperature fit the four depths of Planet Y?',
      options: [
        'Yes, as well as it fitted Planet X, with a temperature between the bands',
        'Yes, but only at a temperature below Planet X’s',
        'No: its lowest chi-square will be far above Planet X’s, whatever the temperature',
        'It cannot be said: a chi-square never says a model is wrong',
      ],
      answer: 2,
      hints: [
        'One temperature has to serve three bands that agree with Planet X and one that does not. Can it be right for both?',
      ],
      because:
        'No. The three clear bands pull the temperature toward Planet X’s and band C pulls it down, so any single value misses at least one of them by many times the noise. The next step finds how far.',
      tool: ECL({ dataset: 1, tPlanet: T0, reflected: 1 }),
    },
    {
      sid: 'planet-y-misfit',
      after: 'planet-y-cause',
      depth: 'quantitative',
      decides:
        'Where to stop moving the temperature: the lowest chi-square any single blackbody reaches for Planet Y, and whether that says the model fits.',
      type: 'measure',
      title: 'Can one blackbody fit Planet Y?',
      body: `Keep <strong>Planet Y</strong> and move <strong>My blackbody temperature</strong> to find
             the lowest chi-square any single temperature gives the four depths. Keep going until
             moving it either way makes the chi-square larger. Take that chi-square. Planet X&rsquo;s
             best was 6.5.`,
      fields: [
        {
          id: 'chi',
          label: 'The lowest chi-square for Planet Y',
          unit: '',
          want: '231',
          source: { tool: 'mine' },
        },
      ],
      validate: v => {
        if (!Number.isFinite(v.chi)) return null;
        if (v.chi >= 225 && v.chi <= 250) {
          return {
            level: 'ok',
            message:
              'About 231, at 1,990 K, against 6.5 for Planet X. The dip in band C is what one temperature cannot make: a single blackbody would have to sit between the three clear bands and the cool one and fits neither. A large chi-square says the model, with its one temperature, does not describe these four depths.',
          };
        }
        return {
          level: 'error',
          message:
            'That is not yet the lowest chi-square. Choose Planet Y and move “My blackbody temperature” in smaller steps, near 1,990 K, until a step either way raises the chi-square; take the “My blackbody against the four depths” row there.',
        };
      },
      tool: ECL(
        { dataset: 1, tPlanet: 1990, reflected: 1 },
        { start: { dataset: 1, tPlanet: T0, reflected: 1 } }
      ),
    },
    {
      sid: 'the-manifest',
      after: 'match-by-hand',
      depth: 'advanced',
      type: 'measure',
      title: 'Check the readings against the manifest',
      body: `The truth manifest of Planet X says its blackbody is at <strong>2,100 K</strong>. With the
             reflected light set to <strong>assume none</strong>, count how many of the four
             95 percent intervals contain 2,100 K.`,
      fields: [
        {
          id: 'n',
          label: 'Intervals that contain 2,100 K',
          unit: '',
          want: '3',
        },
      ],
      validate: v => {
        if (!Number.isFinite(v.n)) return null;
        if (v.n === 3) {
          return {
            level: 'ok',
            message:
              'Three of four. Band A reads 2,171 K with an interval from 2,104 to 2,239 K and misses by 4 K. A 95 percent interval misses about one time in twenty, and with only four bands one miss is not a sign that the method is wrong. Over 2,000 seeded repeats the interval covers the truth 95 percent of the time.',
          };
        }
        return {
          level: 'error',
          message:
            'Read the four intervals in the “Brightness temperature” rows of Planet X with “assume none” and count those that include 2,100 K.',
        };
      },
      tool: ECL({ dataset: 0, tPlanet: T0, reflected: 1 }),
    },
  ],
};

export const PHASES_AND_ALBEDO_DEEPER = {
  id: 'phases-and-albedo',
  steps: [
    {
      sid: 'the-interval',
      after: 'full-phase-albedo',
      depth: 'quantitative',
      type: 'measure',
      title: 'How well does the curve fix the albedo?',
      body: `Planet P&rsquo;s fit comes with a 95 percent interval. Read its
             <strong>lower</strong> and <strong>upper</strong> ends.`,
      fields: [
        {
          id: 'lo',
          label: 'Lower end of the interval',
          unit: '',
          want: '0.34',
        },
        {
          id: 'hi',
          label: 'Upper end of the interval',
          unit: '',
          want: '0.36',
        },
      ],
      validate: v => {
        if (![v.lo, v.hi].every(Number.isFinite)) return null;
        if (near(v.lo, 0.34, 0.006) && near(v.hi, 0.36, 0.006)) {
          return {
            level: 'ok',
            message:
              'From 0.34 to 0.36, about ±0.007. Twenty-four points with 3 percent noise each fix a Lambert albedo to about two percent. The interval covers the true albedo 94 percent of the time over 2,000 seeded curves, a little under 95 because a curve the fit refuses is counted as not covered.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose Planet P and read the two ends of the 95 percent interval in the “Geometric albedo of a Lambert sphere that fits” row.',
        };
      },
      tool: PHS({ dataset: 0, albedo: A0 }),
    },
    {
      sid: 'why-another-factor',
      after: 'planet-q-compared',
      depth: 'advanced',
      decides:
        'Whether a different surface law changes the factor between the two albedos, and why.',
      type: 'question',
      kind: 'choice',
      title: 'Another sphere, another factor',
      body: `Planet Q&rsquo;s curve was made with a <strong>Lommel-Seeliger</strong> sphere, a different
             surface law that darkens toward the edge of the disc differently from a Lambert sphere.`,
      prompt:
        'For the same full-phase brightness, why would a Lommel-Seeliger sphere have a different factor between its geometric and its Bond albedo?',
      options: [
        'The factor is the phase integral, the integral of the curve over every angle, and a different surface law gives a different curve and so a different integral',
        'The factor is 3/2 for every sphere, so the two spheres must have the same Bond albedo',
        'The factor changes with the noise of the points, which is larger for Planet Q',
        'The factor depends on how far the planet is from its star, and Planet Q is nearer',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'constant',
          option: 1,
          say: 'The 3/2 belongs to a Lambert sphere. It comes from that sphere’s phase function, and another surface law has another phase function.',
        },
        {
          id: 'noise',
          option: 2,
          say: 'Noise scatters the points; it does not change the surface law. The factor is a property of the sphere, not of the measurement.',
        },
        {
          id: 'distance',
          option: 3,
          say: 'Planet Q is at the same distance as Planet P. The distance sets how much light reaches the planet, not the factor between the two albedos.',
        },
      ],
      hints: [
        'The phase integral is the integral of the phase curve over every angle. What happens to it if the curve has a different shape?',
      ],
      because:
        'A Lommel-Seeliger sphere has a phase integral of 1.64, not the 3/2 of a Lambert sphere. For the same full-phase brightness its Bond albedo would be about 9 percent larger, 1.64 against 1.5 times the geometric albedo. So the factor between the two albedos is a property of the surface, and the instrument returns no albedo for Planet Q rather than the albedo of the wrong sphere.',
      tool: PHS({ dataset: 1, albedo: A0 }),
    },
  ],
};

const BT_CONTENT = {
  'how-hot-is-the-day-side': {
    topic:
      'The secondary eclipse depth of a hot Jupiter in four bands, the brightness temperature each gives under a stated assumption about reflected light, the scatter that noise makes, a band that reads cooler, and what a one-skin blackbody model can and cannot say.',
    difficulty:
      'Intermediate (a blackbody ratio, a chi-square by eye, a stated assumption)',
    placement:
      'In a majors course after Why Venus Is Hot, whose equilibrium temperature it extends to a planet seen only as a share of its star’s light. It supports OpenStax Astronomy 2e chapter 21 on planets around other stars; the chapter citation is the author’s and has not been checked against the book.',
    overview:
      'Students read the brightness temperature of Planet X in band C (2,094 K), find the four bands scatter from 2,067 to 2,171 K because each depth carries 40 ppm of noise, predict whether one blackbody will fit, match the four depths by hand from a line that opens at 1,200 K (chi-square 6.5 at 2,090 K), and set the prediction beside their own chi-square, see that allowing for reflected light up to an albedo of 0.3 at 8 planet radii leaves no band convertible (4,688 ppm of reflected light against a largest depth of 2,817), and take the four temperatures of Planet Y, described only as Planet X with one change, and find the band that reads 314 K cooler before they are told why. The deeper steps ask whether one blackbody can fit Planet Y, find that none does (chi-square 231), and count the intervals that contain the true 2,100 K (three of four).',
    priorKnowledge: [
      'A hotter blackbody radiates more at every wavelength',
      'The star is much brighter than the planet, so the planet is a small dip in the light',
      'Parts per million as a way of writing a small fraction',
    ],
    keyConcepts: [
      {
        heading: 'A depth is a share of the light, not a temperature',
        body: 'The depth is the planet’s radiance over the star’s times the radius ratio squared (plus any reflected light). A temperature comes from turning that round, and only under a stated assumption.',
      },
      {
        heading: 'The conversion refuses when reflected light could matter',
        body: 'At 8 planet radii an albedo of 0.3 could reflect 4,688 ppm, more than any of the four depths. The instrument says the depth is not converted; “assume none” is a statement you make.',
      },
      {
        heading:
          'A dip is consistent with a cooler layer, and says nothing more',
        body: 'The model puts one isothermal skin over the planet, at 2^(−1/4) of its temperature. A band that sees the skin reads cooler. The data are one depth in one band and do not name the absorber.',
      },
    ],
    features: [
      {
        name: 'Eclipse instrument (atmosphere family)',
        text: 'Four synthetic depths with their noise, the blackbody curve of the temperature you set, the brightness temperature of each band with its 95 percent interval, a chi-square, and a switch for the reflected-light assumption. Drawn by the plot component.',
      },
      {
        name: 'Depth',
        text: 'Quantitative: whether one blackbody can fit Planet Y. Advanced: the intervals against the truth manifest.',
      },
      {
        name: 'Synthetic data, stated',
        text: 'Every step says the depths are generated from the model with noise (seed 202) and that no published table was compared.',
      },
    ],
    misconceptions: [
      {
        claim: 'A brightness temperature is the temperature of the planet.',
        response:
          'It is the temperature of the blackbody that gives that depth in that band. A real day side is not one temperature, and the band may not see the same layer as another band.',
      },
      {
        claim:
          'If the four temperatures differ, the planet has four temperatures.',
        response:
          'Here the planet is one blackbody and the spread is noise. Scatter of tens of kelvin is expected from 40 ppm of noise.',
      },
      {
        claim: 'A band that reads cooler shows what gas is in the atmosphere.',
        response:
          'It is consistent with a cooler layer in that band under a one-skin model. It does not say which absorber, and other causes could give the same dip.',
      },
      {
        claim: 'A planet with no reflected light needs no assumption.',
        response:
          'Saying there is none is the assumption. The instrument refuses to convert a depth at 8 planet radii until you say it, because a possible albedo of 0.3 would make more light than the depth.',
      },
    ],
    teachingNotes: [
      'The depths are synthetic: seed 202 and the truth (2,100 K, radius ratio 0.12, star 6,000 K, noise 40 ppm) are in the manifest the generator returns. No published table was compared, so the authentic-data requirement of the validation contract is not met for this investigation and the register says so.',
      'The model is a uniform blackbody with one skin: no day-night structure, a flat band response, no scattering. The independent oracle agrees with the kernel to better than 1e-11 (npm run atmospheres-ii:validate).',
      '“Assume none” passes the converter a very large orbit so that its reflected-light test cannot refuse; the instrument says so and shows the refusal with the other setting.',
      'A 95 percent interval misses the truth about one time in twenty: with four bands, one miss (band A here) is expected from time to time and is not a sign that the method failed.',
    ],
    discussion: [
      'What would you need to know about the planet to turn a depth near 3 ppt at 8 planet radii into a temperature?',
      'Why does a band that dips need a cooler layer, and not a hotter one, in this model?',
      'How would you tell noise from a real difference between two bands?',
    ],
    extensions: [
      'Continue with Phases and Albedo, which measures the albedo that decides how much of a depth could be reflected light.',
      'Open the validation page and find the atmospheres group.',
    ],
    modelNotes:
      'js/kernels/atmospheres/ (ATMOSPHERES.md, Atmospheres II): eclipseDepth, brightnessTemperature, bandRadiance and slabFlux, validated against an independent numpy and scipy oracle (npm run atmospheres-ii:validate); the synthetic depths are syntheticEclipse.',
  },
  'phases-and-albedo': {
    topic:
      'The phase curve of a planet seen in reflected light, a Lambert sphere, the geometric albedo that fits and the Bond albedo it implies, a chi-square by hand, and a curve that is not a Lambert sphere and so returns no albedo.',
    difficulty:
      'Intermediate (a fitted amplitude, a chi-square, a model that refuses)',
    placement:
      'In a majors course after Phases and Eclipses, whose Moon phases it carries to a planet that cannot be resolved. It supports OpenStax Astronomy 2e chapter 2 (the Moon’s phases); the citation is the author’s and has not been checked against the book.',
    overview:
      'Students match the curve of Planet P by hand, starting at an albedo of 0.2 and stopping when moving it either way raises the chi-square (31.2 for 24 points at 0.35), then read the Lambert albedo the instrument fits (0.35, interval 0.34 to 0.36) and its Bond albedo (0.52, 3/2 of it), and say why the two differ. They predict whether a Lambert sphere describes Planet Q, fit it by hand, find that no albedo takes the chi-square below about 82, and then see the instrument return no albedo (82 for 23 degrees of freedom against a limit of 41.7) as the same finding, set beside their own prediction and minimum. The deeper steps read the interval, and ask why a Lommel-Seeliger sphere (phase integral 1.64) has a different factor.',
    priorKnowledge: [
      'The Moon shows phases because we see different amounts of its lit side',
      'Albedo is the fraction of light a surface reflects',
      'A model can fit data well or badly, and a chi-square measures how badly',
    ],
    keyConcepts: [
      {
        heading: 'A Lambert curve has one shape; its height is the albedo',
        body: 'The reflected flux is the geometric albedo times (R/a)² times a fixed function of phase angle that is 1 at full phase and 0 at 180 degrees.',
      },
      {
        heading: 'Bond is 3/2 of geometric for a Lambert sphere only',
        body: 'The factor is the phase integral of the surface. A Lommel-Seeliger sphere has 1.64. The albedo found is the albedo of the sphere assumed.',
      },
      {
        heading: 'A model that does not fit returns no number',
        body: 'Planet Q’s chi-square, 82, is far above the 41.7 that a true Lambert sphere stays under 99 times in 100. The instrument returns no albedo.',
      },
    ],
    features: [
      {
        name: 'Phase instrument (atmosphere family)',
        text: 'A synthetic phase curve with its noise, the Lambert curve of the albedo you set, the albedo that fits with its 95 percent interval, the Bond albedo, and the chi-square of your albedo and of the fit. Drawn by the plot component.',
      },
      {
        name: 'Depth',
        text: 'Quantitative: the interval. Advanced: another sphere’s phase integral.',
      },
      {
        name: 'Synthetic data, stated',
        text: 'Every step says the curves are generated from a model with noise (seed 202) and that no published table was compared.',
      },
    ],
    misconceptions: [
      {
        claim: 'The albedo from a phase curve is the planet’s albedo.',
        response:
          'It is the albedo of a Lambert sphere with that curve. A different kind of surface gives a different curve and a different factor between the two albedos.',
      },
      {
        claim: 'A good-looking fit means the model is right.',
        response:
          'Planet Q looks like Planet P by eye and fails the chi-square test by a factor of two. The look of a curve is not the test.',
      },
      {
        claim: 'The Bond albedo is twice the geometric albedo.',
        response:
          'It is 3/2 for a Lambert sphere. The factor is the surface’s phase integral.',
      },
      {
        claim:
          'A phase curve that rises to full phase must be a Lambert sphere.',
        response:
          'Many surfaces give curves that rise toward full phase. Only the shape, tested against the noise, says which: Planet Q’s shape fails the Lambert test.',
      },
    ],
    teachingNotes: [
      'Both curves are synthetic: seed 202, an albedo of 0.35 at 10 planet radii, noise 3 percent of the full-phase signal; Planet Q is a Lommel-Seeliger sphere. No published table was compared, so the authentic-data requirement is not met for this investigation.',
      'The independent oracle integrates the sphere’s surface numerically and agrees with the kernel’s closed form to better than 1e-11; the misfit flag was tested on Lommel-Seeliger and Henyey-Greenstein spheres (power at least 0.8) and on true Lambert spheres (false flags at most 2 percent).',
      'Thermal phase variation, clouds and polarization are not modeled; in a real hot Jupiter thermal emission varies with phase too.',
      'The flag that refuses an albedo is a chi-square test at the 0.99 quantile: it was tested to catch Lommel-Seeliger and Henyey-Greenstein spheres at least 80 percent of the time and to flag a true Lambert sphere at most 2 percent of the time.',
    ],
    discussion: [
      'Why does the planet’s light fall to zero at 180 degrees in the model, and would a real planet do the same?',
      'What would you want to see in a curve before trusting a Bond albedo from it?',
      'How is this like the Moon, and how is it not?',
    ],
    extensions: [
      'Go back to How Hot Is the Day Side? and find how large a reflected-light share the albedo you found implies at 8 planet radii.',
      'Open the validation page and find the atmospheres group.',
    ],
    modelNotes:
      'js/kernels/atmospheres/ (ATMOSPHERES.md, Atmospheres II): lambertPhase, phaseCurve, fitAlbedo, bondFromGeometric and the misfit flag, validated against an independent numpy and scipy oracle (npm run atmospheres-ii:validate); the synthetic curves are syntheticPhase.',
  },
};

const BT_FLOW = {
  'how-hot-is-the-day-side': [
    {
      from: 'a-planet-behind-its-star',
      to: 'four-bands',
      text: 'An eclipse depth, a brightness temperature in one band, and four bands that scatter.',
    },
    {
      from: 'why-the-scatter',
      to: 'one-blackbody-compared',
      text: 'Noise explains the scatter, a prediction is held, and one blackbody fits all four.',
    },
    {
      from: 'reflected-light',
      to: 'what-a-dip-says',
      text: 'The conversion refuses until reflected light is stated, Planet Y’s one low band is read and its cause chosen, and what a cooler band says and does not say.',
    },
    {
      from: 'what-you-worked-out',
      to: 'what-you-worked-out',
      text: 'The close: what a brightness temperature assumes.',
    },
  ],
  'phases-and-albedo': [
    {
      from: 'reflected-light-has-phases',
      to: 'match-by-hand',
      text: 'The phase curve, and the albedo found by hand.',
    },
    {
      from: 'full-phase-albedo',
      to: 'why-three-halves',
      text: 'The albedo the instrument fits, and why Bond is 3/2 of it.',
    },
    {
      from: 'planet-q-predict',
      to: 'planet-q-compared',
      text: 'A prediction, Planet Q fitted by hand, and the instrument’s refusal as the same finding.',
    },
    {
      from: 'what-you-worked-out',
      to: 'what-you-worked-out',
      text: 'The close: the albedo of a Lambert sphere, and the refusal.',
    },
  ],
};

const BT_EXPECTATIONS = {
  'how-hot-is-the-day-side': {
    'one-band': 'A brightness temperature of 2,094 K in band C (within 6).',
    'four-bands':
      'The highest of the four, 2,171 K, and the lowest, 2,067 K (each within 6).',
    'match-by-hand':
      'A temperature near 2,090 K (within 30) with the chi-square taken from the instrument at the temperature entered, between 5 and 15; the line opens at 1,200 K, so the student must move it.',
    'reflected-light':
      'No band converted (0) when reflected light is allowed for.',
    'planet-y-first-look':
      'The four brightness temperatures of Planet Y taken from the instrument: band C 1,780 K (within 8) and bands A, B and D 2,171, 2,067 and 2,088 K (each within 6).',
  },
  'phases-and-albedo': {
    'full-phase-albedo':
      'A geometric albedo of 0.35 (within 0.01) and a Bond albedo of 0.52 (within 0.015).',
    'match-by-hand':
      'An albedo near 0.35 (within 0.015) with the chi-square taken from the instrument at the albedo entered, between 28 and 45; the albedo opens at 0.2, so the student must move it.',
    'planet-q-best-fit':
      'The student’s own lowest chi-square for Planet Q, between 81 and 87, at an albedo near 0.35 (within 0.02); a stop above that fails with the message that it is not yet the lowest.',
  },
};

const BT_BANDS = {
  'how-hot-is-the-day-side': {
    core: 'short',
    quantitative: 'medium',
    advanced: 'medium',
  },
  'phases-and-albedo': {
    core: 'short',
    quantitative: 'medium',
    advanced: 'medium',
  },
};

export const INSTRUCTOR = {
  content: {
    ...SUN_CONTENT,
    ...BT_CONTENT,
    'why-venus-is-hot': {
      topic:
        'The equilibrium temperature of a planet, the gap between it and the measured surface temperature, and what closes the gap: the one-layer and the gray greenhouse models, with Venus as the case that a single layer cannot reach.',
      difficulty: 'Introductory (a fourth root and a ratio)',
      placement:
        'In a survey course after the unit on the terrestrial planets; it needs no earlier investigation. It supports OpenStax Astronomy 2e chapter 10 (section 10.3 on the atmosphere of Venus), and the chapter citation is the author’s and has not been checked against the book.',
      overview:
        'Students read the equilibrium temperature of Earth (254 K) and see the 34 K gap to its surface, predict and read Venus (229 K, cooler than Earth because it reflects 76 percent of its sunlight, against a surface at 737 K), read why that gap is a greenhouse effect for Venus and Earth but not for Jupiter, raise the emissivity of one absorbing layer to its limit and find that it cannot give Venus more than 272 K, say whether a stack of layers would help, and move the optical depth of the gray model until the ground matches 737 K (about 142, but any depth inside a few kelvin counts). The instrument opens each search at a neutral setting and does not print the answer row. The deeper steps predict and read the albedo-free Earth, ask which assumption of the gray model the fitted depth depends on, and compare the scale heights of Venus and Earth.',
      priorKnowledge: [
        'Planets reflect part of the sunlight and absorb the rest',
        'Temperature and radiated power are linked (hotter radiates more)',
        'Venus and Earth are close in size and different in atmosphere',
      ],
      keyConcepts: [
        {
          heading: 'Equilibrium temperature is not a surface temperature',
          body: 'It is the temperature of a black body that radiates the sunlight the planet absorbs. Venus’s is 229 K, cooler than Earth’s 254 K, because its albedo is 0.76.',
        },
        {
          heading: 'The gap is the finding',
          body: 'Measured minus equilibrium is 34 K for Earth, 508 K for Venus and 0.2 K for Mars. For a giant planet it is not a greenhouse gap: there is no surface and internal heat is left out.',
        },
        {
          heading: 'A model can refuse',
          body: 'One isothermal layer cannot warm the ground above 2^(1/4) times the equilibrium temperature, 272 K for Venus. The instrument reports no solution; the gray model reaches 737 K with an optical depth of about 142.',
        },
      ],
      features: [
        {
          name: 'Atmosphere instruments (atmosphere family)',
          text: 'The energy balance, the two greenhouse models side by side with the profile drawn by the plot component, and the scale height. Every readout names its model and what it leaves out.',
        },
        {
          name: 'Depth',
          text: 'Quantitative: predict, then read, Earth with no albedo. Advanced: which assumption of the gray model the fitted depth depends on, and the scale heights of Venus and Earth.',
        },
        {
          name: 'Predictions before answers',
          text: 'The Venus prediction is recorded before the instrument reveals the equilibrium temperature, then set beside the number the student read, and is never marked wrong in the report.',
        },
      ],
      misconceptions: [
        {
          claim: 'A planet nearer the Sun is hotter.',
          response:
            'Not by distance alone: a planet is heated by the sunlight it absorbs. Venus absorbs a quarter of the sunlight that reaches it and has a lower equilibrium temperature than Earth.',
        },
        {
          claim:
            'The fitted optical depth or emissivity measures the atmosphere.',
          response:
            'Each is one number fitted to one surface temperature in a model that leaves out convection, clouds and the wavelength dependence of opacity. Two models give two numbers for the same planet.',
        },
        {
          claim:
            'Every gap between measured and equilibrium temperature is a greenhouse effect.',
          response:
            'Jupiter’s 55 K is the 1 bar level against a model with no internal heat, and Jupiter has no surface. The instrument says so.',
        },
        {
          claim: 'Venus is hot because it is the planet nearest the Sun.',
          response:
            'Mercury is nearer, and its surface is cooler on average than Venus’s. What matters is the sunlight absorbed and what the atmosphere does with the heat.',
        },
      ],
      teachingNotes: [
        'The planet table (albedos, distances, temperatures) is typed from the NASA fact sheets and was read by the project’s author; it was not checked against the sources.',
        'The albedo is the Bond albedo (the fraction of all incident power reflected), not a geometric albedo.',
        'The models are not climate models: no convection, no clouds, no internal heat, gray opacity. A fitted number is not an observation of the atmosphere.',
        'No claim is made about retention of an atmosphere: the escape instrument is not built.',
      ],
      discussion: [
        'Why does the planet that absorbs less sunlight end up with the hotter surface?',
        'What would you need to measure to say the fitted optical depth of Venus is right?',
        'Why does a fourth root make the temperature change so slowly when the albedo changes?',
      ],
      extensions: [
        'Continue with Two Greenhouse Models, which fits Earth, Mars and Venus in both models.',
        'Look up the measured surface pressure of Venus and compare it with the scale height you found.',
      ],
      modelNotes:
        'js/kernels/atmospheres/ (ATMOSPHERES.md): equilibriumTemperature, oneLayer, grayGround and grayDepthFor, scaleHeight and the six-body planet table, validated against an independent numpy and scipy oracle (npm run atmospheres:validate).',
    },
    'two-greenhouse-models': {
      topic:
        'A single absorbing layer and a gray atmosphere with an optical depth fitted to Earth, Mars and Venus: what each free number means, why they differ, which model can reach Venus and where gray opacity stops being a description.',
      difficulty:
        'Intermediate (fourth roots, two models, an approximation with a stated error)',
      placement:
        'After Why Venus Is Hot, whose equilibrium temperature and gap it reuses. It supports OpenStax Astronomy 2e chapter 8 (section 8.3 on Earth’s atmosphere); the citation is the author’s and has not been checked against the book.',
      overview:
        'Students predict whether the two numbers will agree, then find Earth’s surface temperature by moving each slider, the emissivity of one layer (about 0.79) and the optical depth of a gray column (about 0.87), keep their own pair, and say why the numbers differ. They predict which model can reach Venus and push each slider to its end: one layer tops out at 272 K, the gray model passes 737 K. The depth that matches Venus is found in Why Venus Is Hot. Deeper: Mars needs almost nothing in either model (the student predicts which number is larger), one unit in each model gives 292.2 K and 302.1 K, and the Eddington profile is 3.7 percent warm at the top against the exact gray solution.',
      priorKnowledge: [
        'The equilibrium temperature and the measured-minus-equilibrium gap',
        'Energy balance: what comes in as sunlight leaves as infrared',
        'The fourth-root relation between absorbed power and temperature',
      ],
      keyConcepts: [
        {
          heading: 'Two models, two free numbers',
          body: 'An emissivity is the share of the infrared one sheet absorbs, between 0 and 1. An optical depth sets the opacity of a whole column and can be 142. They are not the same quantity.',
        },
        {
          heading: 'A ceiling is information',
          body: 'One layer cannot exceed 2^(1/4) times the equilibrium temperature. A planet that needs more refuses the model.',
        },
        {
          heading: 'The approximation has a stated error',
          body: 'The Eddington profile is 3.66 percent warm at the top against the exact gray solution (a Milne-equation calculation). The error is stated, not minimised, and it is smaller than the error of calling real opacity gray.',
        },
      ],
      features: [
        {
          name: 'Greenhouse instrument',
          text: 'Both models for Earth, Mars or Venus: the gray profile as Eddington and exact curves through the plot component, the ground temperature of each model, and the number each needs to reproduce the measured temperature.',
        },
        {
          name: 'Depth',
          text: 'Quantitative: Mars in both models, one unit in each model. Advanced: the limits of gray opacity.',
        },
        {
          name: 'A model that can refuse',
          text: 'The one-layer model returns no solution, with the reason, when the planet needs a ground warmer than 2^(1/4) times its equilibrium temperature.',
        },
      ],
      misconceptions: [
        {
          claim:
            'If both models reproduce 288 K, both describe Earth’s atmosphere correctly.',
          response:
            'Each is fitted to the one measurement. They agree on the ground temperature and disagree on everything else, and neither number is measured.',
        },
        {
          claim: 'An emissivity of 1 and an optical depth of 1 are the same.',
          response:
            'They give 302.1 K and 292.2 K for Earth: a fully absorbing sheet and a column of one optical depth are different atmospheres.',
        },
        {
          claim: 'The gray model is exact, since it is a published solution.',
          response:
            'It is the Eddington approximation of the gray problem, 3.66 percent warm at the top, and the gray assumption itself is the larger simplification.',
        },
        {
          claim: 'A model that has no solution for a planet is broken.',
          response:
            'A refusal is a result: the one layer has a ceiling and Venus is above it.',
        },
      ],
      teachingNotes: [
        'The exact gray curve uses the Hopf function in a closed approximation, checked against a numerical solution of the Milne equation to 0.5 percent.',
        'The planet table’s values were read by the project’s author and not checked against the NASA fact sheets.',
        'These are not climate models; they cannot say what a real atmosphere will do.',
        'The one number fitted to each planet is a fit to one measurement, not an observation: say so when students quote it.',
      ],
      discussion: [
        'Which of the two numbers would you expect to move if the clouds changed, and why?',
        'Why is “gray” a bigger limitation than the Eddington approximation?',
        'What would a model with two opacities, one for sunlight and one for infrared, change?',
      ],
      extensions: [
        'Open the validation page and find the atmospheres group.',
        'Compare the one-layer ceiling with the ratio of measured to equilibrium temperature of each planet in Why Venus Is Hot.',
      ],
      modelNotes:
        'js/kernels/atmospheres/ (ATMOSPHERES.md): oneLayer, oneLayerEmissivityFor, grayGround, grayDepthFor, grayTemperatureExact; the oracle results are pinned in tests/fixtures/atmospheres/.',
    },
  },
  flow: {
    ...SUN_FLOW,
    ...BT_FLOW,
    'why-venus-is-hot': [
      {
        from: 'two-temperatures',
        to: 'earth-sunlight-alone',
        text: 'The equilibrium temperature and Earth’s gap.',
      },
      {
        from: 'venus-predict',
        to: 'what-the-gap-says',
        text: 'Venus is cooler by sunlight and hotter at the surface: the gap.',
      },
      {
        from: 'six-bodies',
        to: 'find-the-depth-for-venus',
        text: 'Which gaps are a greenhouse, the most one layer can do for Venus, and the depth a gray atmosphere needs.',
      },
      {
        from: 'what-you-worked-out',
        to: 'what-you-worked-out',
        text: 'The close: what the gap and the two models say.',
      },
    ],
    'two-greenhouse-models': [
      {
        from: 'two-models',
        to: 'find-earths-emissivity',
        text: 'The two models, a prediction, and Earth fitted with an emissivity.',
      },
      {
        from: 'find-earths-depth',
        to: 'same-planet-different-numbers',
        text: 'The same planet fitted with an optical depth, and why the student’s two numbers differ.',
      },
      {
        from: 'venus-both',
        to: 'venus-the-two-limits',
        text: 'Which model can reach Venus.',
      },
      {
        from: 'what-you-worked-out',
        to: 'what-you-worked-out',
        text: 'The close: two numbers, two meanings.',
      },
    ],
  },
  expectations: {
    ...SUN_EXPECTATIONS,
    ...BT_EXPECTATIONS,
    'why-venus-is-hot': {
      'earth-sunlight-alone':
        'Earth’s equilibrium temperature 254 K (within 0.6) and a gap of 34 K (within 1).',
      'venus-sunlight-alone':
        'Venus’s equilibrium temperature 229 K (within 0.7) and a gap of 508 K (within 2).',
      'six-bodies':
        'Mars within 0.5 K of 0.2 and Jupiter’s 1 bar level 55 K above its equilibrium temperature (within 2).',
      'the-one-layer-ceiling':
        'The highest ground temperature one layer can give Venus, 272 K (within 1.5), taken from the instrument after raising the emissivity as far as it goes.',
      'find-the-depth-for-venus':
        'An optical depth at which the gray ground temperature is within 5 K of 737 K (near 141.6 and any depth inside that band), with the ground temperature taken at the depth the student entered; a stop near 400 K is answered in words.',
    },
    'two-greenhouse-models': {
      'find-earths-emissivity':
        'An emissivity at which the one-layer ground temperature is within 1 K of 288 K (near 0.79), with the ground temperature taken at the emissivity the student entered.',
      'find-earths-depth':
        'An optical depth at which the gray ground temperature is within 1 K of 288 K (near 0.87), with the ground temperature taken at the depth the student entered.',
      'venus-the-two-limits':
        'The one-layer ground temperature at its largest emissivity, 272 K (within 1.5), and the gray ground temperature at its largest depth, 748 K (within 3).',
    },
  },
  bands: {
    ...SUN_BANDS,
    ...BT_BANDS,
    'why-venus-is-hot': {
      core: 'short',
      quantitative: 'medium',
      advanced: 'medium',
    },
    'two-greenhouse-models': {
      core: 'short',
      quantitative: 'medium',
      advanced: 'medium',
    },
  },
};

/** The deeper steps by lesson id: what depthAll.js registers. */
export default {
  [WHY_VENUS_IS_HOT_DEEPER.id]: WHY_VENUS_IS_HOT_DEEPER.steps,
  [TWO_GREENHOUSE_MODELS_DEEPER.id]: TWO_GREENHOUSE_MODELS_DEEPER.steps,
  [THE_TURNING_SUN_DEEPER.id]: THE_TURNING_SUN_DEEPER.steps,
  [THE_SUNS_POWER_DEEPER.id]: THE_SUNS_POWER_DEEPER.steps,
  [HOW_HOT_IS_THE_DAY_SIDE_DEEPER.id]: HOW_HOT_IS_THE_DAY_SIDE_DEEPER.steps,
  [PHASES_AND_ALBEDO_DEEPER.id]: PHASES_AND_ALBEDO_DEEPER.steps,
};
