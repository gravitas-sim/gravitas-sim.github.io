// The instructor content of the survey lessons (Deep or Wide?, Two Telescopes One Question and
// Propose an Observation): moved out of survey-sequence.js, which passed the module-size default.
// Only the instructor modules (js/data/instructor*.js) import it, so it stays off the student
// lesson route; the sequence file does not import or re-export it.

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
      to: 'predict-euclid-end',
      text: 'Two ways to spend ten nights, and the predictions for a steeply rising class and for the Euclidean class, before the panel shows either.',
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
    'measure-the-exponent':
      'Steep class: about 5.66 million sources found at 1000 s and 8.35 million at 3162 s. The page works out the power p between them from the student’s two readings and accepts about 0.34 (within 0.04). The exposures must be the two the step names.',
  },
  'two-telescopes-one-question': {
    'choose-a-goal':
      'Any goal the student chooses: two hours taken from the First and Second rows, with the second smaller than the first (Rubin finishing first) and not the hours of the goal the panel opened with.',
    'the-closest-race':
      'The student searches for the closest ratio they can find in the Ratio row. Accept 0.7 or more and below 1; 1 or more is an error (check which facility is first) and below 0.7 draws a warning to try the smallest goal. No goal puts the 1.0 m first. The nearest race is one visit in one pointing: about 107 s for Rubin against 133 s for the 1.0 m at 100 s a visit, a ratio of 0.80.',
  },
  'propose-an-observation': {
    'what-the-plan-reaches':
      'Two readings taken from the panel set to the student’s own plan (not the readings of the panel as it opened): the depth in magnitudes and the sources per square degree, which the student sets beside the ranges predicted before.',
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
    advanced: 'short',
  },
};

/** The guides, flows, expectations and time bands of the lessons above. */
export const INSTRUCTOR = {
  content: CONTENT,
  flow: FLOW,
  expectations: EXPECTATIONS,
  bands: BANDS,
};
