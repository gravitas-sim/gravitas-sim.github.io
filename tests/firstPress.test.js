/**
 * @jest-environment jsdom
 */
// =============================================================================
// The first press, before the marking has arrived
// -----------------------------------------------------------------------------
// js/investigations/engineParts.js holds the marking off the lesson route until
// a press needs it. A choice is recorded and drawn at once (what is drawn is
// read from the step, not marked) and only its announcement waits; a numeric
// Check needs the marking to draw its verdict, so it is taken once the marking
// is in, and not at all if the box it came from has gone.
// =============================================================================
import { beforeEach, describe, expect, jest, test } from '@jest/globals';

const announce = jest.fn();
jest.unstable_mockModule('../js/notify.js', () => ({
  announce,
  toast: jest.fn(),
  loadFailed: jest.fn(),
  refuseLink: jest.fn(),
}));

const {
  bindPersistence,
  bindStepInputs,
  forgetKept,
  save,
  sessionProgress,
  stepMarkup,
} = await import('../js/investigations/stepView.js');
const parts = await import('../js/investigations/engineParts.js');

const lesson = {
  id: 'tides',
  steps: [
    {
      sid: 'pick',
      type: 'question',
      kind: 'choice',
      title: 'Pick',
      body: 'B',
      prompt: 'P',
      options: ['a', 'b', 'c'],
      answer: 1,
    },
    {
      sid: 'guess',
      type: 'question',
      kind: 'numeric',
      title: 'Guess',
      body: 'B',
      prompt: 'P',
      answer: 8,
      unit: 'years',
    },
  ],
};

let state;
let body;
let at = 0;
const key = () => `tides:${lesson.steps[at].sid}`;

function bind() {
  bindPersistence({
    state: () => ({
      active: lesson,
      stepIndex: at,
      responses: state.responses,
      attempts: state.attempts,
      visited: new Set(['pick', 'guess']),
      startedAt: '2026-11-15T00:00:00.000Z',
      depthChoice: 'core',
      deepest: 'core',
      spent: 0,
      progressNotes: [],
    }),
    authoring: () => false,
    assigned: () => false,
    assignmentKey: () => 'unused',
    els: () => ({ body }),
    clock: () => {},
  });
}

/** Draw the step and wire it, as renderStep does. */
function show() {
  const step = lesson.steps[at];
  body.innerHTML = stepMarkup(step, {
    id: key(),
    saved: state.responses[key()],
    active: lesson,
    responses: state.responses,
    visited: new Set(),
    shown: () => lesson.steps,
    predictionAnsweredHere: () => false,
    recomputeFields: () => {},
  }).join('');
  bindStepInputs({
    els: () => ({ body }),
    responses: () => state.responses,
    attempts: () => state.attempts,
    stepId: key,
    currentStep: () => step,
    steps: () => lesson.steps,
    save,
    renderStep: show,
    refreshMeasurements: () => {},
    importSelection: () => {},
  });
}

beforeEach(() => {
  state = { responses: {}, attempts: {} };
  body = document.createElement('div');
  document.body.replaceChildren(body);
  localStorage.clear();
  sessionProgress.clear();
  forgetKept();
  announce.mockClear();
  bind();
});

describe('before the marking is in', () => {
  test('a choice is recorded and drawn at once, and announced when the marking arrives', async () => {
    at = 0;
    show();
    expect(parts.have('answer')).toBe(false);
    body.querySelector('[data-option="1"]').click();
    // Recorded, counted and drawn in the click's own task.
    expect(state.responses['tides:pick']).toBe(1);
    expect(state.attempts['tides:pick']).toBe(1);
    expect(body.querySelector('.inv-option.is-chosen')).not.toBeNull();
    expect(body.querySelector('.inv-option.is-correct')).not.toBeNull();
    expect(announce).not.toHaveBeenCalled();
    await parts.part('answer');
    await Promise.resolve();
    expect(announce).toHaveBeenCalledTimes(1);
    expect(announce.mock.calls[0][0]).toMatch(/correct/i);
  });

  test('a choice made once the marking is in is announced in the same task', () => {
    at = 0;
    show();
    expect(parts.have('answer')).toBe(true);
    body.querySelector('[data-option="0"]').click();
    expect(announce).toHaveBeenCalledTimes(1);
    expect(announce.mock.calls[0][0]).not.toMatch(/^correct/i);
  });
});

describe('a numeric Check', () => {
  test('is taken, once, when the marking is in; and not if its box left the page', async () => {
    // A fresh registry for the marking, which the first test above has loaded.
    jest.resetModules();
    const fresh = await import('../js/investigations/engineParts.js');
    expect(typeof fresh.whenReady).toBe('function');
    const run = jest.fn();
    const box = document.body.appendChild(document.createElement('input'));
    const pending = fresh.whenReady(['platform'], run, box);
    box.remove();
    await pending;
    expect(run).not.toHaveBeenCalled();
    const here = document.body.appendChild(document.createElement('input'));
    await fresh.whenReady(['platform'], run, here);
    expect(run).toHaveBeenCalledTimes(1);
  });
});
