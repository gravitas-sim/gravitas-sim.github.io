// =============================================================================
// The H-R diagram and evolution lessons, after three short lessons were settled
// -----------------------------------------------------------------------------
// Reading the HR Diagram went into Two Clusters, Two Ages, A Star's Life in
// Numbers into Lives of Stars and Spectra Tell Temperature and Gravity into A
// Universe of Stars. What each took over, and that the three things they shared
// with a survivor (the four SDSS spectra, star D, and the one and twenty solar
// mass pair) are now read once. The retired ids, their steps and the readers of
// them are in tests/retiredInvestigation.test.js.
// =============================================================================

import { describe, expect, test } from '@jest/globals';
import { INVESTIGATIONS } from '../js/data/investigations.js';
import LIVES_DEEP from '../js/data/investigations/depth/lives-of-stars.js';
import { SPECTRAL_FEATURES, bandDepth } from '../js/stellar/spectrumIndex.js';
import {
  SPECTRUM_IDS,
  decodeSpectrum,
} from '../js/data/spectra/sdssSpectra.js';

const lesson = id => INVESTIGATIONS.find(l => l.id === id);
const sids = l => l.steps.map(s => s.sid);

describe('Two Clusters, Two Ages asks which way the distance moves the stars', () => {
  const l = lesson('two-clusters-two-ages');
  const s = l.steps.find(x => x.sid === 'which-way-the-stars-move');
  test('it is a choice that comes before the fit that reads the modulus', () => {
    expect(s.kind).toBe('choice');
    expect(sids(l).indexOf(s.sid)).toBe(sids(l).indexOf('fit-a') - 1);
    expect(s.options).toHaveLength(4);
    expect(s.options[s.answer]).toMatch(/^up the diagram, brighter/);
  });
  test('neither it nor the step before the fit states the modulus', () => {
    const text = JSON.stringify(s);
    expect(text).not.toMatch(/12\.1|12\.09/);
  });
  test('the retired lesson’s idea is the objective that carries it', () => {
    expect(l.objectives.join(' ')).toMatch(/four times fainter/);
  });
});

describe('Lives of Stars has the two deeper steps of A Star’s Life in Numbers', () => {
  const l = lesson('lives-of-stars');
  test('a quantitative step and an advanced one, each with a decision, after a core step', () => {
    expect(l.depths).toEqual(['core', 'quantitative', 'advanced']);
    expect(LIVES_DEEP.steps.map(x => [x.sid, x.depth])).toEqual([
      ['the-slope-changes', 'quantitative'],
      ['the-turnoff-as-a-clock', 'advanced'],
    ]);
    expect(sids(l)).toContain(LIVES_DEEP.steps[0].after);
    for (const d of LIVES_DEEP.steps) {
      expect(d.decides.length).toBeGreaterThan(20);
      expect(d.tool.id).toBe('stellar-evolution');
    }
  });
  test('its canvas keeps the star the playback drives, and no other lesson reads the 20 solar mass lifetime', () => {
    const readers = INVESTIGATIONS.flatMap(x =>
      x.steps
        .filter(
          s =>
            s.tool?.id === 'stellar-evolution' &&
            s.tool.track === 'm2000' &&
            s.type === 'measure'
        )
        .map(s => `${x.id}:${s.sid}`)
    );
    expect(readers).toEqual(['lives-of-stars:massive-versus-sun']);
    expect(l.canvas).not.toBe('quiet');
  });
});

describe('A Universe of Stars reads the four SDSS spectra once, and says how hydrogen and sodium differ', () => {
  const depth = (id, f) =>
    100 *
    bandDepth(
      decodeSpectrum(id),
      SPECTRAL_FEATURES.find(x => x.id === f)
    );
  const named = lesson('a-universe-of-stars').steps.find(
    s => s.sid === 'spectra-name-the-star'
  );
  test('no other lesson draws the spectra comparison', () => {
    const users = INVESTIGATIONS.filter(x =>
      x.steps.some(s =>
        ['spectra-compare', 'spectra-identify'].includes(s.tool?.id)
      )
    ).map(x => x.id);
    expect(users).toEqual(['a-universe-of-stars']);
  });
  test('the sentence in the answer holds the measured depths, and the question before it says nothing of it', () => {
    const run = f => SPECTRUM_IDS.map(id => Math.round(depth(id, f)));
    expect(run('hbeta')).toEqual([37, 14, 9, 5]);
    expect(run('nad')).toEqual([4, 9, 23, 53]);
    expect(named.because).toContain('(37, 14, 9 and 5%)');
    expect(named.because).toContain('(4, 9, 23 and 53%)');
    const before = JSON.stringify([
      named.title,
      named.body,
      named.prompt,
      named.options,
      named.tip,
    ]);
    expect(before).not.toMatch(/opposite/i);
  });
  test('no lesson teaches pressure broadening, and none of the three ids is a lesson any more', () => {
    for (const id of [
      'reading-the-hr-diagram',
      'a-stars-life-in-numbers',
      'spectra-tell-temperature-and-gravity',
    ])
      expect(lesson(id)).toBeUndefined();
    expect(JSON.stringify(INVESTIGATIONS)).not.toMatch(/pressure broaden/i);
  });
  test('star D, a hot faint star on a shelf, is in one lesson of the stellar sequence', () => {
    const users = INVESTIGATIONS.filter(x =>
      JSON.stringify(x.steps).includes('"teffK":25000')
    ).map(x => x.id);
    expect(users).toEqual(['a-universe-of-stars']);
  });
});
