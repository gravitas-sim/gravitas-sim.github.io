/**
 * @jest-environment jsdom
 */
// =============================================================================
// What the sandbox says when the world changes by itself (js/sandboxAnnounce.js)
// -----------------------------------------------------------------------------
// Each thing is said once, after the change has settled, through the one live
// region; a burst is one sentence; nothing is said again on a clock; and
// nothing is said inside a lesson. Run, pause and selection are js/canvasSummary.js's
// (tests/canvasSummary.test.js holds those once-per-change).
// =============================================================================

/* global document, setTimeout, MutationObserver */
import { describe, test, expect, beforeEach } from '@jest/globals';
import {
  saidStep,
  saidMerge,
  saidEvent,
  SETTLE_MS,
  MERGE_WINDOW_MS,
} from '../js/sandboxAnnounce.js';

const wait = ms => new Promise(r => setTimeout(r, ms));
let said;

beforeEach(() => {
  document.body.className = '';
  document.body.innerHTML = '<div id="srStatus"></div>';
  said = [];
  new MutationObserver(() =>
    said.push(document.getElementById('srStatus').textContent.trim())
  ).observe(document.getElementById('srStatus'), {
    childList: true,
    characterData: true,
    subtree: true,
  });
});

describe('a step', () => {
  test('forty presses are one "stepped to", said after the pressing stops', async () => {
    for (let i = 0; i < 40; i++) saidStep();
    await wait(SETTLE_MS / 2);
    expect(said).toEqual([]);
    await wait(SETTLE_MS + 300);
    expect(said).toHaveLength(1);
    expect(said[0]).toMatch(/^Stepped to .+\.$/);
    // And not again on a clock.
    await wait(SETTLE_MS * 2);
    expect(said).toHaveLength(1);
  });
});

describe('a merger', () => {
  test('one merger names the pair and the product; a burst is a count', async () => {
    saidMerge({
      types: { primary: 'Planet', secondary: 'Planet', result: 'Planet' },
    });
    await wait(MERGE_WINDOW_MS + 300);
    expect(said).toHaveLength(1);
    expect(said[0]).toMatch(/^Merger: planet and planet became planet\.$/);

    said.length = 0;
    for (let i = 0; i < 12; i++) saidMerge({ types: {} });
    await wait(MERGE_WINDOW_MS + 300);
    expect(said).toEqual(['12 mergers.']);
  });
});

describe('an event', () => {
  test('a periapsis is said once, with the body', async () => {
    await saidEvent({ kind: 'periapsis', bodyId: 999 });
    expect(said).toHaveLength(1);
    expect(said[0]).toMatch(/^Stopped at periapsis of /);
    await wait(SETTLE_MS);
    expect(said).toHaveLength(1);
  });

  test('an unknown kind is not said', async () => {
    await saidEvent({});
    expect(said).toEqual([]);
  });
});

describe('inside a lesson', () => {
  test('nothing is said', async () => {
    document.body.classList.add('investigation-open');
    await saidEvent({ kind: 'periapsis' });
    saidMerge({ types: {} });
    await wait(MERGE_WINDOW_MS + 300);
    expect(said).toEqual([]);
  });
});
