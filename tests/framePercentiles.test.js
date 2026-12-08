// The nearest-rank percentile the frame-time probe reports (tools/perf-trace.mjs).
// The probe itself needs a browser and is not run in CI.

import { describe, test, expect } from '@jest/globals';
import { framePercentiles, nearestRank } from '../tools/perf-trace.mjs';

describe('nearestRank', () => {
  test('one frame is every percentile', () => {
    for (const p of [0, 50, 95, 100]) expect(nearestRank([7], p)).toBe(7);
  });

  test('two frames: p50 is the first, p95 the second', () => {
    expect(nearestRank([9, 3], 50)).toBe(3);
    expect(nearestRank([9, 3], 95)).toBe(9);
    expect(nearestRank([9, 3], 100)).toBe(9);
  });

  test('ties return the tied value', () => {
    expect(nearestRank([4, 4, 4, 4], 50)).toBe(4);
    expect(nearestRank([1, 5, 5, 5, 9], 50)).toBe(5);
    expect(nearestRank([1, 5, 5, 5, 9], 95)).toBe(9);
  });

  test('p95 of 20 frames is the 19th smallest, not the largest', () => {
    const times = Array.from({ length: 20 }, (_, i) => 20 - i); // 20..1, unsorted
    expect(nearestRank(times, 95)).toBe(19);
    expect(nearestRank(times, 50)).toBe(10);
    expect(nearestRank(times, 100)).toBe(20);
  });

  test('does not change its input and returns null for none', () => {
    const times = [3, 1, 2];
    nearestRank(times, 50);
    expect(times).toEqual([3, 1, 2]);
    expect(nearestRank([], 95)).toBeNull();
  });
});

describe('framePercentiles', () => {
  test('counts the frames and reports p50, p95 and the maximum', () => {
    const times = Array.from({ length: 20 }, (_, i) => i + 1);
    expect(framePercentiles(times)).toEqual({
      frames: 20,
      p50: 10,
      p95: 19,
      max: 20,
    });
  });

  test('no frames gives nulls', () => {
    expect(framePercentiles([])).toEqual({
      frames: 0,
      p50: null,
      p95: null,
      max: null,
    });
  });
});
