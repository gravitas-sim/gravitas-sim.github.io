// =============================================================================
// The steps of Propose an Observation, with the plan panel's opening state and the
// plan step's fields (Prompt 215, SURVEY_DESIGN.md)
// -----------------------------------------------------------------------------
// Moved out of survey-sequence.js, which passed the 1,500-line module default. The sequence
// file imports it and keeps the lesson, its retired steps and its Spanish; the steps are the
// same objects the lesson carried, in the same order. No instructor text lives here (the
// instructor content is survey-instructor.js, imported only by the instructor modules).
//
// The capstone's plan step has no single right plan: it is judged by the survey kernel for
// feasibility (js/surveyDesignPlan.js). No plan is written into any field.
// =============================================================================

const near = (x, target, tolerance) =>
  Number.isFinite(x) && Math.abs(x - target) <= tolerance;

/** The plan panel: LCO 1.0 m, the flattened class, a goal of 22.5 mag over 100 deg2. */
export const PLAN = (values = {}) => ({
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
/** The plan step's fields: a plan, and what the student says it reaches. */
export const PLAN_FIELDS = [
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
export const PLAN_SPEC = {
  class: 'flattened',
  goal: { depth: 22.5, areaDeg2: 100, minReliability: 0.95, maxNights: 10 },
  tolerance: { depth: 0.15, countsPct: 10 },
};
/** The plan written before the panel shows what it reaches: the five inputs only, and no depth or density is stated back. */
export const PLAN_SPEC_FIRST = { ...PLAN_SPEC, held: true, noPrediction: true };

/** The core steps of Propose an Observation. */
export const PROPOSE_STEPS = [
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
      if (v.d <= 0 || v.n < 0)
        return {
          level: 'error',
          message:
            'A depth is a magnitude above zero and a number of sources is not negative. Take both readings from the panel again.',
        };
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
];

/** The deeper steps of Propose an Observation. */
export const PROPOSE_DEEPER_STEPS = [
  {
    sid: 'a-second-plan',
    after: 'justify-the-plan',
    depth: 'quantitative',
    type: 'measure',
    title: 'A second plan',
    body: `Now propose a second plan that also meets the goal, on a different facility
             from your first. Use the panel to try it before you write it.`,
    decides: 'Which different facility, and what exposure and stack it needs.',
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
];
