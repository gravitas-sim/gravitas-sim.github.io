// =============================================================================
// The measurement and claim investigations (Prompt 190)
// -----------------------------------------------------------------------------
// Three short investigations on synthetic truth, in one module (Prompt 195 adds three
// crater investigations at the end, D-R10-85): "What Is a
// Measurement?" (survey), "What Does ± Claim?" (majors) and "When the Method
// Must Refuse" (upper). One file holds the three because the instructor bundle's
// closure is capped by file count (D-R10-67); the per-lesson paths every loader
// and tool builds from an id are one-line re-exports of the named exports here.
//
// Content only; the one import is the Moon lesson, which has its own file: every number a step states is a row of the claim
// family's readout (js/claimWidgets.js), and tests/claimInvestigations.test.js
// recomputes each of them. The data are synthetic, the truth is known, and each
// lesson says so; no authentic data are used here on purpose (the truth is the
// point). Every step carries a `sid`, an opaque stable id that student progress
// is keyed by: reword a step, move it, translate it, never change its sid.
// The instructor guides, flows and expectations at the end of this file are
// merged into the instructor registries (js/data/instructor*.js).
// =============================================================================

import { MEASURING_THE_MOON } from './measuring-the-moon.js';

export { MEASURING_THE_MOON };

import * as CLAIMS from './measurement-claims.js';

export const {
  WHAT_IS_A_MEASUREMENT,
  WHAT_DOES_PLUS_MINUS_CLAIM,
  WHEN_THE_METHOD_MUST_REFUSE,
} = CLAIMS;

import * as IMAGES from './measurement-images.js';

export const {
  HOW_FAR_IS_THAT_STAR,
  A_BINARY_STARS_ORBIT,
  WHAT_IS_IN_THIS_FIELD,
} = IMAGES;
/** A field read from the instrument row `tool` by Take reading (a reading with its provenance, not a typed number). */
const TAKE = (id, label, tool, extra = {}) => ({
  id,
  label,
  source: { tool },
  ...extra,
});
const near = (x, target, tolerance) =>
  Number.isFinite(x) && Math.abs(x - target) <= tolerance;

// -----------------------------------------------------------------------------
// 7. Which surface is older? (Prompt 195, CRATER_COUNTING.md; the crater
//    instruments in js/craterWidgets.js, D-R10-85)
// -----------------------------------------------------------------------------
// Three more investigations, appended here and not in a file of their own
// because the instructor bundle's closure is capped by file count (D-R10-85).
// Every number is recomputed in tests/craterLessons.test.js from the kernel
// (js/measure/craters.js) and the committed regions (frames/craters-regions.json):
// the circles are a catalog's, made by its authors, and nobody has marked these
// pictures. No age in years is computed anywhere (Prompt 196's gate).
// `extra` is a step's `start` (the state it opens in, when that is not the state it asks for) and
// `withhold` (the readout rows it keeps off the panel until the step that asks for them).
const CRG = (values = {}, hide = [], extra = {}) => ({
  id: 'crater-regions',
  values,
  hide,
  ...extra,
});
const CSF = (values = {}, hide = [], extra = {}) => ({
  id: 'crater-sfd',
  values,
  hide,
  ...extra,
});
const CBD = (values = {}, hide = [], extra = {}) => ({
  id: 'crater-budget',
  values,
  hide,
  ...extra,
});

export const WHICH_SURFACE_IS_OLDER = {
  id: 'which-surface-is-older',
  thumbnail: 'images/investigations/which-surface-is-older.webp',
  title: 'Which Surface Is Older?',
  subtitle:
    'Craters per area in two regions of the Moon and of Mars, and the ratio that says which is older',
  duration: '15-25 min',
  level: 'Introductory astronomy',
  audience: 'intro',
  textbook: { chapter: 9, section: '9.2' },
  courseLevel: 'survey',
  depths: ['core', 'quantitative', 'advanced'],
  mathematics: 'arithmetic',
  prerequisites: [],
  tags: ['solar-system', 'observing'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  objectives: [
    'Say why craters per area, and not craters, say which of two surfaces is older',
    'Count the craters above one diameter in two regions, find each density with its interval, and predict which is older before reading the ratio',
    'Read a density ratio and its interval, and say what an interval that holds 1 does and does not mean',
    'Name what can make a surface look older or younger than it is: resurfacing, saturation and secondary craters',
  ],
  steps: [
    {
      sid: 'two-surfaces',
      type: 'read',
      title: 'Two surfaces, one clock',
      body: `A surface starts with no craters and collects them as it is hit.
             \n\nThe instrument shows two regions of the Moon (a highland and a dark,
             smooth mare) and two of Mars. The circles on the pictures are the craters
             that a <strong>catalog</strong> lists, made by its authors from other data.
             Nobody has marked these pictures, and nothing here is a count you made. What
             you do is choose a diameter, read the numbers, and say what they do and do not
             show. A density ratio is <em>not</em> an age in years.`,
      // The density rows, the ratio and the verdict are what `which-is-older-predict` asks for: held
      // until `count-the-moon`, the step that reads them.
      tool: CRG({ pair: 0, view: 0, dmin: 30 }, [], {
        withhold: ['regionA', 'regionB', 'ratio', 'verdict'],
      }),
    },
    {
      sid: 'which-is-older-predict',
      type: 'predict',
      reveal: 'ratio-moon',
      title: 'Which has more?',
      body: `Think about two regions of the Moon: a bright, rough highland in the south, and the dark,
             smooth Mare Tranquillitatis. Count only craters at least 30 km across.`,
      prompt: 'Per area, the highland will have&hellip;',
      options: [
        'about the same density of craters as the mare',
        'a much higher density of craters than the mare',
        'a much lower density of craters than the mare, because the mare is the larger region',
        'a higher density only if it is the larger region: density is just the count',
      ],
      answer: 1,
      hints: [
        'Decide first whether the size of a region should matter when you compare how crowded two surfaces are.',
      ],
      because:
        'A much higher density. Lava buried the craters that were already there on the mare, so it started counting again from the flood. The next steps read the counts and the densities.',
    },
    {
      sid: 'count-the-moon',
      type: 'measure',
      title: 'Count the craters at least 30 km across',
      body: `Choose the <strong>Moon</strong> and set the diameter to <strong>30 km</strong>. Read how many
             craters at least 30 km across the highland has, and how many the mare has.`,
      fields: [
        { id: 'highland', label: 'Craters in the lunar highland', want: '40' },
        { id: 'mare', label: 'Craters in the lunar mare', want: '7' },
      ],
      validate: v => {
        if (![v.highland, v.mare].every(Number.isFinite)) return null;
        if (v.highland === 40 && v.mare === 7) {
          return {
            level: 'ok',
            message:
              'Forty and seven. The highland has about six times as many, but the regions are not the same size, so the count alone is not the comparison: it has to be per area.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose the Moon, set “Count craters at least” to 30 km and read the number of craters in each region.',
        };
      },
      tool: CRG({ pair: 0, view: 0, dmin: 30, circles: 1 }, [], {
        start: { pair: 1, view: 0, dmin: 50, circles: 1 },
      }),
    },
    {
      sid: 'per-area',
      type: 'measure',
      title: 'Per million square kilometers',
      body: `With the Moon at 30 km, the highland covers about 305 thousand km² and the mare about 341
             thousand, so the counts are not on the same footing. Read the <strong>density</strong> of each, in
             craters per million km², from the two region rows.`,
      fields: [
        {
          id: 'highland',
          label: 'Highland density, per million km²',
          want: '131.2',
        },
        { id: 'mare', label: 'Mare density, per million km²', want: '20.5' },
      ],
      validate: v => {
        if (![v.highland, v.mare].every(Number.isFinite)) return null;
        if (near(v.highland, 131.2, 0.6) && near(v.mare, 20.5, 0.3)) {
          return {
            level: 'ok',
            message:
              '131.2 and 20.5 per million km². Each comes with a 95 percent Poisson interval, 93.7 to 178.6 for the highland and 8.3 to 42.3 for the mare: a count is itself uncertain, because chance decides how many craters landed in an area.',
          };
        }
        return {
          level: 'error',
          message:
            'Keep the Moon at 30 km and read the number “per million km²” in each of the two region rows.',
        };
      },
      tool: CRG({ pair: 0, view: 0, dmin: 30, circles: 1 }, [], {
        start: { pair: 1, view: 0, dmin: 50, circles: 1 },
      }),
    },
    {
      sid: 'ratio-moon',
      type: 'measure',
      title: 'How much denser, and how sure?',
      evidence: ['highland', 'mare'].map(f => ({ step: 'per-area', field: f })),
      compare:
        'Set your prediction beside your two densities: a surface that has had longer to collect craters has more per area, so the denser highland is the older surface, relative to the mare, which lava resurfaced and which started counting later.',
      body: `With the Moon at 30 km, read the <strong>density ratio</strong>, highland over mare, and the <strong>lower
             end of its 95 percent interval</strong>. The interval is computed exactly from the
             two counts (a Clopper&ndash;Pearson interval on the share of craters that fall in the
             highland).`,
      fields: [
        {
          id: 'ratio',
          label: 'Density ratio, highland over mare',
          want: '6.39',
        },
        { id: 'lo', label: 'Lower end of the interval', want: '2.83' },
      ],
      validate: v => {
        if (![v.ratio, v.lo].every(Number.isFinite)) return null;
        if (near(v.ratio, 6.39, 0.1) && near(v.lo, 2.83, 0.1)) {
          return {
            level: 'ok',
            message:
              'The ratio is 6.39 and the interval runs from 2.83 to 16.9. The whole interval is above 1, so the highland is denser, and the instrument says so. How much denser is far less certain: anywhere from under three times to nearly seventeen.',
          };
        }
        return {
          level: 'error',
          message:
            'Stay on the Moon at 30 km and read “Density ratio, first over second”: the first number, then the lower end of the interval in brackets.',
        };
      },
      tool: CRG({ pair: 0, view: 0, dmin: 30, circles: 1 }, [], {
        start: { pair: 1, view: 0, dmin: 50, circles: 1 },
      }),
    },
    {
      sid: 'reading-the-interval',
      type: 'question',
      kind: 'choice',
      title: 'What does the interval say?',
      body: `Look at the density ratio and its interval for the Moon at 30 km in the instrument.`,
      prompt: 'Which statement is the best reading?',
      options: [
        'The highland is denser than the mare; how much denser is uncertain by a factor of about six',
        'The highland is 6.4 times older than the mare, in years',
        'The interval is so wide that the counts tell us nothing',
        'The ratio is 6.4, and the interval is only the uncertainty of the area',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'years',
          option: 1,
          say: 'A density ratio is not a ratio of ages in years. Craters accumulate at a rate that has changed, and turning a density into years needs a chronology and corrections this investigation does not apply.',
        },
        {
          id: 'useless',
          option: 2,
          say: 'The interval excludes 1, and that is a finding: the two densities differ. A wide interval limits the size of the difference, not its direction.',
        },
        {
          id: 'area',
          option: 3,
          say: 'The interval is the chance variation in how many craters landed in each area. The areas have their own, smaller uncertainty, which is not in it.',
        },
      ],
      hints: [
        'The interval holds the ratios that the counts cannot rule out. Is 1 one of them?',
      ],
      because:
        'The ratio is 6.4, with an interval from 2.8 to 16.9. The interval does not contain 1, so the highland is denser. Its width is the honest uncertainty of a count of 40 and a count of 7.',
      tool: CRG({ pair: 0, view: 0, dmin: 30, circles: 1 }),
    },
    {
      sid: 'mars-pair',
      type: 'measure',
      title: 'The same question on Mars',
      body: `Switch to <strong>Mars</strong>: a highland (Terra Sabaea) and young lava plains
             (Elysium Planitia), 12&deg; by 12&deg; each. On Mars the count is complete from
             20 km, so set the diameter to <strong>20 km</strong>. Read the density ratio, highland over
             plains, and the lower end of its interval.`,
      fields: [
        {
          id: 'ratio',
          label: 'Density ratio, highland over plains',
          want: '6.50',
        },
        { id: 'lo', label: 'Lower end of the interval', want: '3.68' },
      ],
      validate: v => {
        if (![v.ratio, v.lo].every(Number.isFinite)) return null;
        if (near(v.ratio, 6.5, 0.1) && near(v.lo, 3.68, 0.1)) {
          return {
            level: 'ok',
            message:
              'The ratio is 6.50, from 91 and 14 craters, with an interval from 3.68 to 12.4. The same finding on another world: the highland is denser. The Martian interval is narrower than the lunar one because more craters were counted.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose Mars, set “Count craters at least” to 20 km and read “Density ratio, first over second”.',
        };
      },
      tool: CRG({ pair: 1, view: 0, dmin: 20, circles: 1 }, [], {
        start: { pair: 0, view: 0, dmin: 30, circles: 1 },
      }),
    },
    {
      sid: 'fewer-craters',
      type: 'question',
      kind: 'choice',
      title: 'When the verdict is “no significant difference”',
      body: `Raise the diameter on Mars to 60 km and read the verdict the instrument gives.`,
      prompt: 'What does that verdict mean?',
      options: [
        'The two surfaces have the same age',
        'These counts, at this diameter, cannot tell the two apart: the interval holds 1',
        'The count at 60 km is wrong, because the verdict at 20 km was different',
        'The plains are older, because 4 is a smaller number than 12',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'same',
          option: 0,
          say: '“No significant difference” is not a finding of equality. The interval from 0.91 to 12.8 includes ratios near 1 and ratios near 13: the counts leave all of them open.',
        },
        {
          id: 'wrong',
          option: 2,
          say: 'Both are right. Raising the diameter keeps the largest craters only, so there are fewer of them and the interval is wider. The verdict at 20 km was drawn from 105 craters, this one from 16.',
        },
      ],
      hints: ['How many craters is the ratio drawn from now?'],
      because:
        'Only 12 highland craters and 4 plains craters are that large, and the instrument reads a ratio of 3.0 with an interval from 0.91 to 12.8, and the verdict &ldquo;no significant difference&rdquo;. The interval holds 1. With 12 and 4 craters, chance alone can give a ratio of 3 from two equally old surfaces. Counting down to smaller craters, where there are more of them, is what narrows the interval again.',
      tool: CRG({ pair: 1, view: 0, dmin: 60, circles: 1 }),
    },
    {
      sid: 'what-can-go-wrong',
      type: 'question',
      kind: 'choice',
      title: 'What could make a surface look older than it is?',
      body: `A density ratio assumes that craters landed independently, at a steady rate, and stayed.
             Real surfaces break these assumptions. One large impact throws out debris that digs thousands
             of small <strong>secondary craters</strong> nearby, all at once.`,
      prompt:
        'If those secondaries are counted as ordinary craters, the surface will look&hellip;',
      options: [
        'older than it is: it has more craters than its own impact history made',
        'younger than it is: so many craters overlap that they erase each other',
        'no different, because small craters count the same as large ones',
        'no different, because the Poisson interval already allows for it',
      ],
      answer: 0,
      misconceptions: [
        {
          id: 'saturation',
          option: 1,
          say: 'Erasing craters is saturation, which makes a very old surface look younger than it is: new craters destroy older ones, and the count stops growing. Secondaries do the opposite.',
        },
        {
          id: 'small',
          option: 2,
          say: 'Small craters do not count the same: they are the ones most affected by secondaries and by saturation, and the hardest to see completely. That is why a count is made above a diameter at which it is complete.',
        },
        {
          id: 'poisson',
          option: 3,
          say: 'The interval allows for chance in the number of independent craters. Secondaries are not independent: they arrive in clusters, and the interval is then too narrow.',
        },
      ],
      hints: [
        'A secondary crater is made by a piece of one large impact, not by an impact of its own.',
      ],
      because:
        'Older than it is. Resurfacing hides old craters and makes a surface look younger; saturation does the same; secondaries add craters that are not independent and make it look older. A relative age rests on none of them having happened, and says so.',
      tool: CRG({ pair: 0, view: 0, dmin: 30, circles: 1 }),
    },
    {
      sid: 'what-you-worked-out',
      type: 'read',
      title: 'What you worked out',
      body: `Above 30 km the lunar highland has 131 craters per million km² and the mare 20.5, a ratio
             of 6.4 with a 95 percent interval from 2.8 to 17: the highland is the denser. On Mars above
             20 km the highland is 6.5 times the plains, from 3.7 to 12.4. Raise the diameter and the counts
             fall and the intervals widen, until on Mars at 60 km the verdict becomes &ldquo;no significant
             difference&rdquo;, which is not the same as &ldquo;the same age&rdquo;. The ratio is not an age
             in years: it assumes one production function, no saturation, no large share of secondaries and
             a count that is complete. The deeper steps look at how the interval depends on the diameter,
             and at what the instrument refuses.`,
      tool: CRG({ pair: 0, view: 0, dmin: 30, circles: 1 }),
    },
  ],
};

// -----------------------------------------------------------------------------
// 8. Craters by size
// -----------------------------------------------------------------------------
export const CRATERS_BY_SIZE = {
  id: 'craters-by-size',
  thumbnail: 'images/investigations/craters-by-size.webp',
  title: 'Craters by Size',
  subtitle:
    'The size-frequency plot with its error bars, the slope with its interval, and a count that stops short',
  duration: '10-20 min',
  level: 'Majors and upper-level astronomy',
  audience: 'intro',
  textbook: { chapter: 9, section: '9.2' },
  courseLevel: 'majors',
  depths: ['core', 'quantitative', 'advanced'],
  mathematics: 'algebra',
  prerequisites: ['which-surface-is-older'],
  tags: ['solar-system', 'observing'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  objectives: [
    'Read a cumulative size-frequency plot: the number of craters at least as large as D, per area, with a Poisson interval on each point',
    'Find the slope of a power law, with its interval, and say how the number of craters in the fit sets the width of the interval',
    'Show that a count that stops short at small diameters bends the plot, and say what the flag on the slope does and does not tell you',
    'Say why the slope of the plot and the level of the plot answer different questions',
  ],
  steps: [
    {
      sid: 'a-plot-of-counts',
      type: 'read',
      title: 'A plot of how many, at least this big',
      body: `Small craters are many and large craters are few. The <strong>cumulative</strong>
             size-frequency plot counts, for each diameter <em>D</em>, all the craters at least
             that large, per area. Both axes are logarithmic, so a power law
             <em>N</em>(≥<em>D</em>) ∝ <em>D</em><sup>&minus;<em>b</em></sup> is a straight line
             whose slope is &minus;<em>b</em>. Each point carries a 95 percent Poisson interval:
             a count is uncertain because chance decides how many craters landed.
             \n\nThe craters are a catalog&rsquo;s, not marks on the picture. A dashed line is the
             power law fitted above the diameter you choose, and the readout gives its index <em>b</em> with
             an interval. Below the diameter at which the count is <em>complete</em>, points are drawn
             in a different color and are not trusted.`,
      tool: CSF({ region: 0, dmin: 30, miss: 0 }, ['miss']),
    },
    {
      sid: 'highland-slope',
      type: 'measure',
      title: 'The slope of the lunar highland',
      body: `Choose the <strong>lunar highland</strong> and fit craters at least <strong>30 km</strong>
             across, the diameter above which its count is complete. Read the cumulative index
             <em>b</em> and the two ends of its 95 percent interval.`,
      fields: [
        { id: 'b', label: 'Index b', want: '1.71' },
        { id: 'lo', label: 'Lower end of the interval', want: '1.22' },
        { id: 'hi', label: 'Upper end of the interval', want: '2.28' },
      ],
      validate: v => {
        if (![v.b, v.lo, v.hi].every(Number.isFinite)) return null;
        if (
          near(v.b, 1.71, 0.03) &&
          near(v.lo, 1.22, 0.03) &&
          near(v.hi, 2.28, 0.03)
        ) {
          return {
            level: 'ok',
            message:
              'An index of 1.71, from 1.22 to 2.28, from 40 craters. For a power law the cumulative count falls as D to the power minus 1.7: doubling the diameter leaves about 30 percent as many craters.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose the lunar highland, set “Fit craters at least” to 30 km and leave the count as given. Read the index and the two ends of its 95 percent interval.',
        };
      },
      tool: CSF({ region: 0, dmin: 30, miss: 0 }, ['miss'], {
        start: { region: 1, dmin: 50, miss: 0 },
      }),
    },
    {
      sid: 'count-both-highlands',
      type: 'measure',
      title: 'How many craters does each fit hold?',
      body: `Fit the <strong>lunar highland</strong> from <strong>30 km</strong>, then the
             <strong>Martian highland</strong> from <strong>20 km</strong>, the diameters above which
             their counts are complete. For each, take the number of craters in the fit.`,
      fields: [
        TAKE('moon', 'Craters in the lunar highland fit', 'n'),
        TAKE('mars', 'Craters in the Martian highland fit', 'n'),
      ],
      validate: v => {
        if (![v.moon, v.mars].every(Number.isFinite)) return null;
        const ok = v.moon === 40 && v.mars === 91;
        return {
          level: ok ? 'ok' : 'error',
          message: ok
            ? 'Forty craters in the lunar fit and 91 in the Martian one. Keep both numbers in mind.'
            : 'Take “Craters in the fit” for the lunar highland fitted from 30 km, then for the Martian highland fitted from 20 km.',
        };
      },
      // The index and its interval are what `narrower-predict` asks about: held until `mars-slope`.
      tool: CSF({ region: 1, dmin: 30, miss: 0 }, ['miss'], {
        withhold: ['index', 'unbiased', 'constancy'],
      }),
    },
    {
      sid: 'narrower-predict',
      type: 'predict',
      reveal: 'mars-slope',
      title: 'Whose slope is better known?',
      body: `You have read how many craters each fit holds. The lunar highland gave an index
             with an interval 1.06 wide.`,
      prompt: 'The interval of the Martian highland’s index will be&hellip;',
      options: [
        'wider, because Martian craters are harder to measure',
        'narrower, because there are more craters in the fit',
        'the same, because a slope is a slope whatever it is fitted to',
        'impossible to say without the slope',
      ],
      answer: 1,
      hints: ['What sets how well a maximum-likelihood fit knows its slope?'],
      because:
        'Narrower. The interval of an index from n craters shrinks roughly as one over the square root of n, so 91 craters know the slope better than 40. The next step reads it.',
    },
    {
      sid: 'mars-slope',
      type: 'measure',
      title: 'The slope of the Martian highland',
      body: `Choose the <strong>Martian highland</strong> and fit craters at least
             <strong>20 km</strong> across. Read the two ends of the interval of its index.`,
      fields: [
        { id: 'lo', label: 'Lower end of the interval', want: '1.39' },
        { id: 'hi', label: 'Upper end of the interval', want: '2.09' },
      ],
      validate: v => {
        if (![v.lo, v.hi].every(Number.isFinite)) return null;
        if (near(v.lo, 1.39, 0.03) && near(v.hi, 2.09, 0.03)) {
          return {
            level: 'ok',
            message:
              'The index is 1.72, from 1.39 to 2.09: an interval about 0.7 wide, against 1.06 on the Moon. The two highlands have the same slope to within what their counts can say.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose the Martian highland (2), set “Fit craters at least” to 20 km and read the two ends of the interval of the index.',
        };
      },
      tool: CSF({ region: 2, dmin: 20, miss: 0 }, ['miss'], {
        start: { region: 0, dmin: 30, miss: 0 },
      }),
    },
    {
      sid: 'thin-mare',
      type: 'measure',
      title: 'A slope from seven craters',
      body: `Choose the <strong>lunar mare</strong>, fitted from <strong>30 km</strong>. Only seven craters are
             that large. Read its index and the upper end of its interval.`,
      fields: [
        { id: 'b', label: 'Index b', want: '3.47' },
        { id: 'hi', label: 'Upper end of the interval', want: '6.47' },
      ],
      validate: v => {
        if (![v.b, v.hi].every(Number.isFinite)) return null;
        if (near(v.b, 3.47, 0.05) && near(v.hi, 6.47, 0.08)) {
          return {
            level: 'ok',
            message:
              'An index of 3.5, but the interval runs from 1.4 to 6.5. Seven craters fix a slope very loosely: this number is almost all uncertainty.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose the lunar mare (1), set “Fit craters at least” to 30 km and read the index and the upper end of its interval.',
        };
      },
      tool: CSF({ region: 1, dmin: 30, miss: 0 }, ['miss'], {
        start: { region: 0, dmin: 50, miss: 0 },
      }),
    },
    {
      sid: 'does-mare-differ',
      type: 'question',
      kind: 'choice',
      title: 'Is the mare’s slope different?',
      body: `The mare&rsquo;s index is 3.5, from 1.4 to 6.5. The lunar highland&rsquo;s is 1.7, from 1.2 to 2.3.`,
      prompt: 'What can you say?',
      options: [
        'The mare has proportionally fewer large craters: 3.5 is twice 1.7',
        'The two intervals overlap widely, so seven craters cannot separate the slopes',
        'The mare must be the older surface, because its slope is steeper',
        'The mare’s index is wrong, because it is above every published value',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'number',
          option: 0,
          say: 'An index is only as good as its interval. The interval from 1.4 to 6.5 includes 1.7, so a slope equal to the highland’s is not ruled out.',
        },
        {
          id: 'steeper',
          option: 2,
          say: 'The slope is the shape of the size distribution: how fast the counts fall with diameter. The level of the plot, how many craters there are in all, is what the age rests on. A steeper slope is not an older surface.',
        },
      ],
      hints: ['Does the highland’s 1.7 lie inside the mare’s interval?'],
      because:
        'The highland’s 1.7 lies inside the mare’s interval, which is wide because it rests on seven craters. The data neither show nor rule out a difference in slope.',
      tool: CSF({ region: 1, dmin: 30, miss: 0 }, ['miss']),
    },
    {
      sid: 'roll-off',
      type: 'measure',
      title: 'A count that stops short',
      body: `A count of a picture misses the small craters first. Choose the <strong>lunar highland</strong>,
             fit craters at least <strong>20 km</strong>, below its completeness limit of 30 km, and set
             <strong>A count that stops short</strong> to <strong>100 %</strong>: every crater under 30 km is
             left out of the list, as a count of the picture would miss it. Read the index and the
             <strong>z</strong> of the check on the slope higher up: z compares the slope of the fit with
             the slope fitted only above twice its diameter, in units of the uncertainty of their
             difference, and the instrument flags a z beyond 2.`,
      fields: [
        { id: 'b', label: 'Index b', want: '1.01' },
        {
          id: 'z',
          label: 'z of the check above twice the fit diameter',
          want: '2.77',
        },
      ],
      validate: v => {
        if (![v.b, v.z].every(Number.isFinite)) return null;
        if (near(v.b, 1.01, 0.04) && near(v.z, 2.77, 0.1)) {
          return {
            level: 'ok',
            message:
              'An index of 1.0, against 1.56 with the list complete from 20 km, and a flag: above twice the fit diameter the index is 1.96, and z of 2.8 says the two slopes differ. The list made by leaving out small craters is no longer one power law.',
          };
        }
        return {
          level: 'error',
          message:
            'Choose the lunar highland (0), set “Fit craters at least” to 20 km and “A count that stops short” to 100 %, then read the index and the z in the slope check.',
        };
      },
      tool: CSF({ region: 0, dmin: 20, miss: 100 }, [], {
        start: { region: 0, dmin: 30, miss: 0 },
      }),
    },
    {
      sid: 'what-the-flag-says',
      type: 'question',
      kind: 'choice',
      title: 'What does the flag say?',
      body: `The instrument reports that the slope is not constant: the index above 40 km differs from the index
             of 1.0 fitted from 20 km.`,
      prompt: 'What should you conclude?',
      options: [
        'The surface really has few small craters, so 1.0 is its true slope',
        'The list does not follow one power law down to 20 km, so one index cannot describe it; the flag cannot say whether the cause is an incomplete count, saturation or a real break',
        'Nothing: small craters count the same as large ones, so the index is fine at any diameter',
        'The fit failed, because fewer than five craters were used',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'real',
          option: 0,
          say: 'Here the bend was made by leaving craters out, so the surface itself has not changed. A real roll-off from saturation or resurfacing would bend the plot in the same way, and the plot alone cannot say which.',
        },
        {
          id: 'small',
          option: 2,
          say: 'Small craters do not count the same: they are the most numerous and the hardest to count completely, and they are first to be lost to saturation. That is why the fit starts at a diameter where the count is complete.',
        },
      ],
      hints: ['What was done to the list before the fit?'],
      because:
        'The flag says the list is not one power law. It does not correct anything and it does not name a cause: a stopped-short count, saturation, resurfacing and a real change in the impactors can all bend the plot. The remedy is to fit only above the diameter where the count is complete.',
      tool: CSF({ region: 0, dmin: 20, miss: 100 }),
    },
    {
      sid: 'what-you-worked-out',
      type: 'read',
      title: 'What you worked out',
      body: `A cumulative size-frequency plot counts the craters at least as large as each diameter, per area, with a
             Poisson interval on every point. The lunar highland&rsquo;s slope is 1.71 from 1.22 to 2.28
             (40 craters) and the Martian highland&rsquo;s 1.72 from 1.39 to 2.09 (91 craters): more craters,
             a narrower interval. The mare&rsquo;s 3.5 from 7 craters is nearly all uncertainty. Leave out the
             small craters and the fit drops to 1.0 and the slope check flags it: the flag says a list is not one
             power law, not why. The roll-off is <em>not</em> corrected here. The deeper steps look at how the
             interval widens as the fit rises, and at why the fit is not a line drawn through the plotted points.`,
      tool: CSF({ region: 0, dmin: 30, miss: 0 }, ['miss']),
    },
  ],
};

// -----------------------------------------------------------------------------
// 9. What a crater diameter is worth
// -----------------------------------------------------------------------------
export const WHAT_A_CRATER_DIAMETER_IS_WORTH = {
  id: 'what-a-crater-diameter-is-worth',
  thumbnail: 'images/investigations/what-a-crater-diameter-is-worth.webp',
  title: 'What a Crater Diameter Is Worth',
  subtitle:
    'One circle on a map, the four terms of its uncertainty, and why no age in years is reported',
  duration: '10-20 min',
  level: 'Upper-level astronomy',
  audience: 'intro',
  textbook: { chapter: 9, section: null },
  courseLevel: 'upper',
  depths: ['core', 'quantitative', 'advanced'],
  mathematics: 'algebra',
  prerequisites: ['which-surface-is-older'],
  tags: ['solar-system', 'observing'],
  lock: { placement: true, inspector: true },
  canvas: 'quiet',
  retired: {
    'the-budget': {
      to: 'the-budget-by-setting',
      release: '3.1',
      was: {
        en: 'Read the uncertainty from placing the circle and from where the rim is, each as a percentage of the diameter, with the rim term at the 5 percent it starts at.',
        es: 'Leer la incertidumbre de colocar el círculo y de dónde está el borde, cada una como porcentaje del diámetro, con el término del borde en el 5 por ciento con que empieza.',
      },
    },
  },
  objectives: [
    'Read the diameter of a circle on a map, with the scale and the view stated',
    'Name the four terms of a diameter’s uncertainty (the scale, placing the circle, where the rim is, the view) and say which is largest',
    'Say why a correction larger than its own uncertainty is still a correction, and what leaving it out costs',
    'Say why this investigation reports a diameter and a density ratio but no age in years',
  ],
  steps: [
    {
      sid: 'a-circle-and-a-scale',
      type: 'read',
      title: 'From a circle to a diameter',
      body: `A diameter on a map is a length in pixels times the scale of the map. Here the map is a
             Clementine picture of the Moon&rsquo;s southern highlands at 2.02 km per pixel, and
             your circle has a <strong>center</strong> and a <strong>rim point</strong>. The instrument turns
             the circle&rsquo;s radius into kilometers, corrects for the view if you let it, and gives
             the diameter with four terms of its uncertainty: the scale, how well a hand places a circle, where
             the rim really is, and the view.
             \n\nThe map is a view of a sphere. Near the edge of the disc a circular crater is seen
             at a slant, and is squeezed along the direction toward the center of the disc. The instrument draws the
             ground circle as the ellipse it makes. The circle on the picture starts on one crater of the catalog,
             and the catalog&rsquo;s own circles can be shown to compare.`,
      // The four terms and the largest are what `largest-term-predict` asks for, and the diameter
      // without the correction is what `the-correction` asks for: held until those steps.
      tool: CBD({}, ['dmin', 'catalog', 'correct', 'recognition'], {
        withhold: [
          'scaleTerm',
          'fitTerm',
          'recognitionTerm',
          'foreshorteningTerm',
          'big',
          'flat',
        ],
      }),
    },
    {
      sid: 'read-the-diameter',
      type: 'measure',
      title: 'Read the diameter',
      body: `The circle is set on a large crater, with its rim point 25 pixels from the center, in the direction
             toward the center of the disc, and the view corrected. Read the <strong>diameter</strong> and its
             uncertainty.`,
      fields: [
        { id: 'D', label: 'Diameter', unit: 'km', want: '112.0' },
        {
          id: 'sigma',
          label: 'Its uncertainty (one sigma)',
          unit: 'km',
          want: '5.9',
        },
      ],
      validate: v => {
        if (![v.D, v.sigma].every(Number.isFinite)) return null;
        if (near(v.D, 112.0, 0.6) && near(v.sigma, 5.9, 0.3)) {
          return {
            level: 'ok',
            message:
              'A diameter of 112.0 km with an uncertainty of 5.9 km, 5.3 percent. The uncertainty is as large as it is for a reason the next steps take apart.',
          };
        }
        return {
          level: 'error',
          message:
            'Leave the circle as it is (center 113, 76; rim point 25 pixels away at 95 degrees; recognition 5 percent; view corrected) and read “Diameter”.',
        };
      },
      tool: CBD({}, ['dmin', 'catalog'], {
        withhold: [
          'scaleTerm',
          'fitTerm',
          'recognitionTerm',
          'foreshorteningTerm',
          'big',
          'flat',
        ],
      }),
    },
    {
      sid: 'largest-term-predict',
      type: 'predict',
      reveal: 'the-budget-by-setting',
      title: 'Which term is largest?',
      body: `The uncertainty of the diameter is built from four terms: the scale of the map, how
             well the circle is placed, where the rim really is, and the view. The rim term is
             a fraction of the diameter that a person chooses; the instrument starts it at 5 percent.`,
      prompt: 'With the rim term at 5 percent, the largest term is&hellip;',
      options: [
        'the scale of the map',
        'how well the circle is placed',
        'the rim, a weathered ridge with no sharp edge',
        'the view, because the crater is near the edge of the disc',
      ],
      answer: 2,
      hints: [
        'Compare the four as shares of the diameter, and ask how large each could be.',
      ],
      because:
        'Where the rim is, at 5 percent. A crater’s rim is a ridge, weathered and overlapped, and two careful people disagree about it by a few percent of the diameter. The placement of a hand and the scale are both much smaller, and the view is known well. Whether the rim stays the largest as its setting changes is what the next step tests.',
    },
    {
      sid: 'the-budget-by-setting',
      type: 'measure',
      title: 'The largest term at three settings',
      body: `The rim term is the one a person sets. Set <strong>Where the rim is:
             uncertainty</strong> to <strong>1</strong>, then <strong>5</strong>, then
             <strong>10</strong> percent, and at each setting take the size of the
             <strong>largest term</strong>. Then say which setting you would defend.`,
      fields: [
        TAKE('big1', 'Largest term, first setting, in percent', 'big'),
        TAKE('big2', 'Largest term, second setting, in percent', 'big'),
        TAKE('big3', 'Largest term, third setting, in percent', 'big'),
        { id: 'defend', label: 'The rim setting you would defend, in percent' },
      ],
      validate: (v, _ctx, got = {}) => {
        const ks = ['big1', 'big2', 'big3'];
        if (![...ks.map(k => v[k]), v.defend].every(Number.isFinite))
          return null;
        const at = ks.map(k => got[k]?.s?.recognition);
        const known = at.filter(Number.isFinite);
        // Placing the circle is 1.6 percent; the rim is the setting; the scale and the view are 0.06.
        const bad = ks.some((k, i) =>
          Number.isFinite(at[i])
            ? Math.abs(v[k] - Math.max(1.6, at[i])) > 0.15
            : v[k] < 1.5 || v[k] > 20
        );
        const same = new Set(known).size < known.length;
        const out = v.defend < 0 || v.defend > 20;
        const ok = !(bad || same || out);
        return {
          level: ok ? 'ok' : 'error',
          message: ok
            ? 'The largest term moved with your setting: placing the circle (1.6 percent) is the largest only while the rim term is set below it, and above it the largest term is the rim itself, whatever you set. The scale and the view stay near 0.06 percent. The setting is a claim about how closely two careful people would place the same rim, and the page cannot check it for you.'
            : same
              ? 'Two readings were taken at the same setting. Change the rim setting between readings, then take the largest term again.'
              : 'A reading does not match the largest term at the setting it was taken at, or the setting you would defend is outside 0 to 20 percent. Set the rim term, then take the largest term again.',
        };
      },
      tool: CBD({}, ['dmin', 'catalog'], { withhold: ['flat'] }),
    },
    {
      sid: 'the-correction',
      type: 'measure',
      title: 'Leave the view out',
      body: `Switch <strong>Correct for the view</strong> off: the view is taken as straight down, and the
             circle is drawn round. Read the diameter and by how much, as a percentage, it falls.`,
      fields: [
        {
          id: 'D',
          label: 'Diameter without the correction',
          unit: 'km',
          want: '101.1',
        },
        {
          id: 'pct',
          label: 'How much smaller than with it',
          unit: '%',
          want: '9.8',
        },
      ],
      validate: v => {
        if (![v.D, v.pct].every(Number.isFinite)) return null;
        if (near(v.D, 101.1, 0.6) && near(v.pct, 9.8, 0.5)) {
          return {
            level: 'ok',
            message:
              '101.1 km, 9.8 percent less than 112.0. The correction changes the diameter by about ten percent, and its own uncertainty is 0.06 percent: leaving it out is a systematic error of nearly two of the circle’s own sigmas.',
          };
        }
        return {
          level: 'error',
          message:
            'Set “Correct for the view” to off and read the diameter; the percentage is (112.0 minus that diameter) over 112.0.',
        };
      },
      // It opens with the correction on, so the diameter without it is the student's to read.
      tool: CBD({ correct: 0 }, ['dmin', 'catalog'], {
        start: { correct: 1 },
        withhold: ['flat'],
      }),
    },
    {
      sid: 'big-correction-small-uncertainty',
      type: 'question',
      kind: 'choice',
      title: 'A big correction, a small uncertainty',
      body: `The view changes the diameter by ten percent and adds 0.06 percent to its uncertainty.`,
      prompt: 'What does that say?',
      options: [
        'The correction is unimportant, because its uncertainty is tiny',
        'The correction is large and well known, so leaving it out would be a systematic error, not a small uncertainty',
        'The correction should be dropped, because the picture looks round without it',
        'The correction is as uncertain as the diameter, because both come from the same circle',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'tiny',
          option: 0,
          say: 'A small uncertainty in a correction says it is known well, not that it is small. A known, large effect has to be applied: leaving it out shifts every diameter the same way.',
        },
        {
          id: 'round',
          option: 2,
          say: 'The picture does look round because the squeeze is along one direction and mild at this place. The ellipse the instrument draws is the circle on the ground as the camera sees it.',
        },
      ],
      hints: [
        'How does the size of an effect differ from how well it is known?',
      ],
      because:
        'A correction can be large and certain. The view is fixed by where the crater is on the disc, which is known to a pixel. Leaving it out is not a larger error bar: it is a wrong answer by about ten percent, every time, in the same direction.',
      tool: CBD({ correct: 1 }, ['dmin', 'catalog']),
    },
    {
      sid: 'why-no-age',
      type: 'question',
      kind: 'choice',
      title: 'Why no age in years?',
      body: `This investigation, and the two before it, give a diameter, a density and a ratio of two
             densities. None gives an age in years.`,
      prompt: 'Why not?',
      options: [
        'The diameter’s uncertainty is too large to give an age',
        'An age needs a production function, corrections for saturation and secondary craters, and a completeness correction checked on craters of known size; none of that has passed its test here',
        'Craters cannot be dated, because impacts do not happen at a steady rate',
        'The Poisson intervals are too wide to give an age',
      ],
      answer: 1,
      misconceptions: [
        {
          id: 'diameter',
          option: 0,
          say: 'A diameter good to five percent is good enough for a count. The obstacles to an age are elsewhere: what the impact rate was, and how complete and how clean the count is.',
        },
        {
          id: 'steady',
          option: 2,
          say: 'Craters can be dated, by calibrating the density against samples of known age: that is exactly the chronology function an age would need. The rate is not steady, and the calibration says how it changed.',
        },
        {
          id: 'poisson',
          option: 3,
          say: 'The intervals are one part of the uncertainty of an age, and often not the largest. The count has to be complete, free of secondaries and below saturation before the density means anything in years.',
        },
      ],
      hints: ['Which of these has not been tested here?'],
      because:
        'An age needs several things that are not here: a production function and a chronology to turn a density into years, corrections for saturation and secondary craters, and a correction for what a count misses, checked on craters whose sizes are known. Until they pass their test, a density ratio is the finding, and it says which surface is older, not by how many years.',
      tool: CBD({}, ['dmin', 'catalog']),
    },
    {
      sid: 'what-you-worked-out',
      type: 'read',
      title: 'What you worked out',
      body: `A circle with a center and a rim point 25 pixels away gave a diameter of 112.0 &plusmn; 5.9 km: the scale
             of the map, the placement of the circle, where the rim is, and the view, added in quadrature, with the rim,
             a fraction you set, the largest. The view changes the diameter by about ten percent and its uncertainty
             by 0.06 percent: it is a correction to apply, not an error to quote. A diameter and a density ratio are
             what this investigation reports. An age in years is not, because it needs a production function, corrections
             for saturation and secondary craters, and a completeness correction that has not passed its test.`,
      tool: CBD({}, ['dmin', 'catalog']),
    },
  ],
};

/** The lessons, in order: what the barrel registers. */
export default [
  WHAT_IS_A_MEASUREMENT,
  WHAT_DOES_PLUS_MINUS_CLAIM,
  WHEN_THE_METHOD_MUST_REFUSE,
  MEASURING_THE_MOON,
  HOW_FAR_IS_THAT_STAR,
  A_BINARY_STARS_ORBIT,
  WHICH_SURFACE_IS_OLDER,
  CRATERS_BY_SIZE,
  WHAT_A_CRATER_DIAMETER_IS_WORTH,
  WHAT_IS_IN_THIS_FIELD,
];
