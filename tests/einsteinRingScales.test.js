// The scales the Einstein-ring lesson states: the angles of a star's ring and a galaxy's ring differ by about 630,
// the lens masses by 1e11, and the physical radii by about 1.6e8; no objective says a factor of a million.
import { describe, test, expect } from '@jest/globals';
import { INVESTIGATIONS } from '../js/data/investigations.js';
import ES_RINGS from '../js/data/investigations/es/einstein-rings-and-arcs.js';
import { planeView } from '../js/lensingWidgets.js';

const lesson = INVESTIGATIONS.find(i => i.id === 'einstein-rings-and-arcs');
const star = planeView({
  kind: 0,
  logM: 0,
  logD: Math.log10(4),
  y: 0,
  size: 0.1,
});
const galaxy = planeView({ kind: 0, logM: 11, logD: 6, y: 0, size: 0.1 });

describe('Einstein rings: the star and the galaxy', () => {
  test('the angles differ by about 630, the masses by 1e11, the physical radii by about 1.6e8', () => {
    expect(star.thetaEMas).toBeCloseTo(1.0091, 3);
    expect(galaxy.thetaEArcsec).toBeCloseTo(0.6382, 4);
    expect((galaxy.thetaEArcsec * 1000) / star.thetaEMas).toBeCloseTo(632.5, 0);
    expect(galaxy.mSun / star.mSun).toBe(1e11);
    // the galaxy's ring is a RADIUS of 3.094 kpc at the lens (6.19 kpc across)
    expect(galaxy.thetaE * galaxy.dlKpc).toBeCloseTo(3.094, 3);
    const au = (galaxy.thetaE * galaxy.dlKpc * 1000 * 206264.806) / star.rEau;
    expect(au / 1e8).toBeCloseTo(1.58, 2);
  });
  test('the objective names the factor of the angles, 600, in both languages, and not a million', () => {
    const en = lesson.objectives.join(' ');
    expect(en).not.toMatch(/million/i);
    expect(en).toMatch(/about 600 times larger/);
    const es = ES_RINGS.objectives.join(' ');
    expect(es).not.toMatch(/mill[oó]n/i);
    expect(es).toMatch(/unas 600 veces mayor/);
  });
});
