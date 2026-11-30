// Placing a body and setting up an orbit (docs/placing-bodies.md): the launch
// rule, the mass choice, the orbit helper's classes and domain checks, and the
// engine's own motion against what the helper placed. The bounds are
// tests/fixtures/placement-orbit-tolerances.json's, committed before the code;
// a miss is reported, never widened.
import { describe, test, expect } from '@jest/globals';
import { readFileSync } from 'node:fs';
import * as P from '../js/physics.js';
import { twoBodySettings } from '../js/twoBodySettings.js';
import { makeLab, makeStar } from '../js/validation/harness.js';
import { orbitalElements } from '../js/orbital.js';
import { pairElements } from '../js/twoBodyModel.js';
import {
  proposeOrbit,
  circularSnap,
  dominantSource,
} from '../js/orbitHelper.js';
import { simulateLaunch } from '../js/launchSim.js';
import {
  LAUNCH_SCALE,
  launchVelocity,
  dragForSpeed,
} from '../js/launchRule.js';
import {
  massChoice,
  chooseMass,
  setRandomMass,
  takeMass,
  resetMassStream,
  drawCount,
  typicalMass,
  RANDOM_RANGE,
} from '../js/place/massChoice.js';
import { toSimMass } from '../js/launchPreview.js';
import { MASS_FIELD } from '../js/place/preciseFields.js';

const TOL = JSON.parse(
  readFileSync(
    new URL('./fixtures/placement-orbit-tolerances.json', import.meta.url),
    'utf8'
  )
);
const lab = makeLab(P);

const settings = (over = {}) => ({
  gravitational_constant: 1,
  mutual_gravity: false,
  star_only_gravity: false,
  bh_behavior: 'Static',
  softening: 5,
  mondA0: 0,
  haloAt: null,
  ...over,
});
const star = (x = 0, mass = 1, extra = {}) => ({
  id: `s${x}`,
  kind: 'StarObject',
  pos: { x, y: 0 },
  vel: { x: 0, y: 0 },
  mass,
  name: 'Star',
  ...extra,
});

describe('the launch rule', () => {
  test('one scale, the typed launch is the recorded drag', () => {
    expect(LAUNCH_SCALE).toBe(TOL.launch.scale);
    const v = launchVelocity({ x: 10, y: 20 }, { x: 14, y: 17 });
    expect(v).toEqual({ x: 4 * 1.5, y: -3 * 1.5 });
    expect(dragForSpeed(Math.hypot(v.x, v.y))).toBeCloseTo(5, 12);
  });
});

describe('the mass choice', () => {
  test('the typical value per type is the dialog placeholder; nothing is random until asked', () => {
    resetMassStream('w1');
    for (const type of Object.keys(MASS_FIELD)) {
      const c = massChoice(type);
      expect(c.value).toBe(MASS_FIELD[type].placeholder);
      expect(c.random).toBe(false);
      expect(takeMass(type)).toBe(typicalMass(type));
    }
    expect(drawCount()).toBe(0);
  });

  test('an edit is kept and a value outside the dialog range is refused', () => {
    expect(chooseMass('Planet', 2.5)).toBe(true);
    expect(massChoice('Planet').value).toBe(2.5);
    expect(chooseMass('Planet', 1e9)).toBe(false);
    expect(massChoice('Planet').value).toBe(2.5);
    chooseMass('Planet', null);
    expect(massChoice('Planet').value).toBe(1);
  });

  test('Random mass draws from a seeded stream: the same world gives the same masses, the shown value is the one used', () => {
    const run = () => {
      resetMassStream('seed-a');
      setRandomMass('Planet', true);
      const out = [];
      for (let i = 0; i < 4; i++) {
        const shown = massChoice('Planet').value;
        out.push(takeMass('Planet'));
        expect(out[i]).toBe(shown);
      }
      setRandomMass('Planet', false);
      return out;
    };
    const a = run();
    expect(run()).toEqual(a);
    expect(new Set(a).size).toBe(4);
    resetMassStream('seed-b');
    setRandomMass('Planet', true);
    expect(massChoice('Planet').value).not.toBe(a[0]);
    setRandomMass('Planet', false);
    const r = RANDOM_RANGE.Planet;
    for (const m of a) {
      expect(Math.log10(m)).toBeGreaterThanOrEqual(r.lo);
      expect(Math.log10(m)).toBeLessThanOrEqual(r.hi);
    }
    expect(toSimMass('Planet', 1)).toBe(P.EARTH_MASS_UNIT);
  });
});

describe('(a) the placed state read back with the class mu', () => {
  for (const mutual of [false, true])
    for (const e of [0, 0.3, 0.8])
      for (const point of ['periapsis', 'apoapsis'])
        test(`${mutual ? 'mutual' : 'one-way'}, e = ${e}, ${point}`, () => {
          const primary = {
            ...star(0, 1),
            vel: { x: 0.01, y: -0.02 },
          };
          const s = settings({ mutual_gravity: mutual });
          const out = proposeOrbit({
            primary,
            type: 'Planet',
            mass: 0.1,
            settings: s,
            a: 100,
            e,
            bearing: 0.7,
            ccw: e > 0.5,
            point,
          });
          expect(out.offered).toBe(true);
          expect(out.pairClass).toBe(mutual ? 'mutual' : 'one-way');
          const body = { pos: out.pos, vel: out.vel, mass: 0.1 };
          const el = orbitalElements(
            body,
            primary,
            out.mu / (primary.mass + body.mass)
          );
          expect(Math.abs(el.a - 100) / 100).toBeLessThanOrEqual(
            TOL.a.aRelative
          );
          expect(Math.abs(el.e - e)).toBeLessThanOrEqual(TOL.a.eAbsolute);
          // The same reading through the pair model's own door.
          const pe = pairElements({ kind: 'Planet', ...body }, primary, s);
          expect(Math.abs(pe.a - 100) / 100).toBeLessThanOrEqual(
            TOL.a.aRelative
          );
        });
});

/** A body of a kind, the engine will keep. */
function make(kind, pos, vel, mass) {
  if (kind === 'StarObject') {
    const s = makeStar(P, pos, vel, mass);
    return s;
  }
  const b = new P.Planet({ ...pos }, { ...vel }, 1);
  b.mass = mass;
  b.persistent = true;
  return b;
}

describe('(b) isolated pairs on the engine', () => {
  for (const mutual of [true, false])
    test(`${mutual ? 'reciprocal' : 'one-way'} pair, m/M = 0.1: the separation holds over one period`, () => {
      lab.reset({
        gravitational_constant: 1,
        mutual_gravity: mutual,
        integrator: 'Velocity Verlet',
        min_interaction_distance: 5,
      });
      const M = 1;
      const m = 0.1;
      const sun = make('StarObject', { x: 0, y: 0 }, { x: 0, y: 0 }, M);
      P.stars.push(sun);
      lab.commit();
      const prop = proposeOrbit({
        primary: {
          id: sun.id,
          kind: sun.kind,
          pos: sun.pos,
          vel: sun.vel,
          mass: sun.mass,
          name: 'Star',
        },
        type: 'Planet',
        mass: m,
        settings: twoBodySettings(),
        a: 100,
        e: 0,
        bearing: 0,
      });
      expect(prop.offered).toBe(true);
      expect(prop.pairClass).toBe(mutual ? 'mutual' : 'one-way');
      const mu = mutual ? M + m : M;
      expect(prop.mu).toBeCloseTo(mu, 12);
      const planet = make('Planet', prop.pos, prop.vel, m);
      P.planets.push(planet);
      lab.commit();
      P.barycenterBodies();
      const dt = TOL.b.step;
      const T = 2 * Math.PI * Math.sqrt(100 ** 3 / mu);
      const omega = (2 * Math.PI) / T;
      const bound = 2 * (omega * dt) ** 2;
      let worst = 0;
      lab.step(dt, Math.ceil(T / dt), () => {
        const r = Math.hypot(
          planet.pos.x - sun.pos.x,
          planet.pos.y - sun.pos.y
        );
        worst = Math.max(worst, Math.abs(r - 100) / 100);
      });
      console.log(
        `placement (b) ${mutual ? 'reciprocal' : 'one-way'}: max |r-100|/100 = ${worst.toExponential(3)}, bound ${bound.toExponential(3)}`
      );
      expect(worst).toBeLessThanOrEqual(bound);
      if (!mutual) {
        // G(M+m) would have given e = m/M: the speed is not that one.
        const wrong = Math.sqrt((1 * (M + m)) / 100);
        expect(Math.hypot(prop.vel.x, prop.vel.y)).toBeLessThan(wrong);
      }
    });
});

describe('(c) the unsupported pair', () => {
  test('Earth does not pull on a planet: no proposal, the reason names the primary, and nothing changes', () => {
    const earth = {
      id: 'e',
      kind: 'Planet',
      pos: { x: 0, y: 0 },
      vel: { x: 0, y: 0 },
      mass: 1,
      name: 'Earth',
    };
    const s = settings({ mutual_gravity: false });
    const before = JSON.stringify(s);
    const out = proposeOrbit({
      primary: earth,
      type: 'Planet',
      mass: 0.01,
      settings: s,
      a: 50,
      e: 0,
    });
    expect(out.offered).toBe(false);
    expect(out.reason).toBe('none');
    expect(out.reasonVars.primary).toBe('Earth');
    expect(JSON.stringify(s)).toBe(before);
    // With mutual gravity on, the same pair is offered.
    expect(
      proposeOrbit({
        primary: earth,
        type: 'Planet',
        mass: 0.01,
        settings: settings({ mutual_gravity: true }),
        a: 50,
        e: 0,
      }).offered
    ).toBe(true);
  });
});

describe('(d) the perturbed pair', () => {
  test('a member of a binary: labelled, and the initial elements still meet (a)', () => {
    const a = star(0, 1);
    const b = star(40, 1);
    const out = proposeOrbit({
      primary: a,
      type: 'Planet',
      mass: 0.001,
      settings: settings(),
      others: [a, b],
      a: 60,
      e: 0,
      bearing: Math.PI,
    });
    expect(out.offered).toBe(true);
    expect(out.labels.map(l => l.code)).toContain('perturbed');
    const el = orbitalElements(
      { pos: out.pos, vel: out.vel, mass: 0.001 },
      a,
      out.mu / (a.mass + 0.001)
    );
    expect(Math.abs(el.a - 60) / 60).toBeLessThanOrEqual(TOL.a.aRelative);
    expect(el.e).toBeLessThanOrEqual(TOL.a.eAbsolute);
  });

  test('a moon of a planet that orbits a star: labelled, and moves with its primary', () => {
    const sun = star(0, 1000, { name: 'Sun' });
    const earth = {
      id: 'earth',
      kind: 'Planet',
      pos: { x: 100, y: 0 },
      vel: { x: 0, y: 3 },
      mass: 3,
      name: 'Earth',
    };
    const s = settings({ mutual_gravity: true });
    const out = proposeOrbit({
      primary: earth,
      type: 'Asteroid',
      mass: 1e-9,
      settings: s,
      others: [sun, earth],
      a: 12,
      e: 0,
      bearing: 0,
    });
    expect(out.offered).toBe(true);
    // The primary's own velocity is carried.
    expect(out.vel.x).toBeCloseTo(earth.vel.x + out.relVel.x, 12);
    expect(out.vel.y).toBeCloseTo(earth.vel.y + out.relVel.y, 12);
    expect(out.labels.map(l => l.code)).toContain('perturbed');
  });
});

describe('(e) outside the inverse-square domain', () => {
  test('two reciprocal stars, M = 1, m = 0.1, G = 1, r = 1, softening 5: absent, and the numbers the spec gives', () => {
    const s = settings({ mutual_gravity: true, softening: 5 });
    const out = proposeOrbit({
      primary: star(0, 1),
      type: 'Star',
      mass: 0.1,
      settings: s,
      a: 1,
      e: 0,
    });
    expect(out.offered).toBe(false);
    expect(out.reason).toBe('softened');
    const pointForce = Math.sqrt(1.1 / 1);
    const localCircular = Math.sqrt((1.1 * 1 ** 2) / 5 ** 3);
    expect(pointForce).toBeCloseTo(1.0488, 4);
    expect(localCircular).toBeCloseTo(0.0938, 4);
    expect(pointForce / localCircular).toBeCloseTo(11.18, 2);
  });

  test('a MOND world: absent', () => {
    const out = proposeOrbit({
      primary: star(0, 1),
      type: 'Planet',
      mass: 0.001,
      settings: settings({ mondA0: 1e-3 }),
      a: 100,
      e: 0,
    });
    expect(out.offered).toBe(false);
    expect(out.reason).toBe('mond');
  });

  test('a halo: offered either way; labelled approximate at or above 1 percent of the primary, not below', () => {
    const at = pos => ({ ax: -pos.x * 1e-9, ay: 0 });
    const strong = (pos, k) => ({ ax: -k, ay: 0, pos });
    // The primary's pull at r = 100: G M / r^2 = 1e-4 (M = 1). 1 percent: 1e-6.
    const mk = a => settings({ haloAt: () => ({ ax: a, ay: 0 }) });
    const above = proposeOrbit({
      primary: star(0, 1),
      type: 'Planet',
      mass: 0.001,
      settings: mk(1.2e-6),
      a: 100,
      e: 0,
    });
    const below = proposeOrbit({
      primary: star(0, 1),
      type: 'Planet',
      mass: 0.001,
      settings: mk(0.8e-6),
      a: 100,
      e: 0,
    });
    expect(above.offered && below.offered).toBe(true);
    expect(above.labels.map(l => l.code)).toContain('halo');
    expect(below.labels.map(l => l.code)).not.toContain('halo');
    void at;
    void strong;
  });
});

describe('the snap uses the helper rule', () => {
  test('the dominant source is named, a moving primary adds its velocity, a pair that does not pull is not snapped', () => {
    const sun = star(0, 1, { vel: { x: 0, y: 0.05 }, name: 'Sun' });
    const far = star(5000, 1, { name: 'Far' });
    expect(
      dominantSource({ x: 100, y: 0 }, 'Planet', [far, sun], settings()).name
    ).toBe('Sun');
    const snap = circularSnap({
      at: { x: 100, y: 0 },
      toward: { x: 0, y: 1 },
      type: 'Planet',
      mass: 0.1,
      bodies: [sun, far],
      settings: settings({ mutual_gravity: true }),
    });
    expect(snap.offered).toBe(true);
    expect(snap.primaryName).toBe('Sun');
    expect(snap.vel.y).toBeCloseTo(0.05 + Math.sqrt(1.1 / 100), 12);
    // The old rule, G M alone, would have given a different speed.
    expect(Math.sqrt(1 / 100)).not.toBeCloseTo(Math.sqrt(1.1 / 100), 3);
    // The planet does not pull and the primary is a planet: nothing to snap to.
    const planetPrimary = {
      id: 'p',
      kind: 'Planet',
      pos: { x: 0, y: 0 },
      vel: { x: 0, y: 0 },
      mass: 1,
      name: 'Earth',
    };
    expect(
      circularSnap({
        at: { x: 10, y: 0 },
        type: 'Planet',
        mass: 0.1,
        bodies: [planetPrimary],
        settings: settings(),
      })
    ).toBeNull();
  });
});

describe('the preview against a real run of the placed body', () => {
  /** The preview's world: sources as the lab built them. */
  const snapshot = (list, s) =>
    list.map(b => ({
      id: b.id,
      kind: b.kind,
      pos: { ...b.pos },
      vel: { ...b.vel },
      mass: b.mass,
      radius: b.radius,
      moves: P.canMoveNow ? true : true,
      name: b.name,
    }));

  const worlds = [
    {
      name: 'one star and a thrown body',
      mutual: false,
      stars: [[0, 0, 0, 0, 1000]],
    },
    {
      name: 'a star with a moving, mutually pulling planet',
      mutual: true,
      stars: [[0, 0, 0, 0, 1000]],
      planets: [[120, 0, 0, 4, 40]],
    },
    {
      name: 'a binary star and a thrown body',
      mutual: false,
      stars: [
        [0, 0, 0, -0.3, 500],
        [60, 0, 0, 0.3, 500],
      ],
    },
  ];
  for (const w of worlds)
    for (const integrator of ['Symplectic Euler', 'Velocity Verlet', 'RK4'])
      test(`${w.name}, ${integrator}: the same path to ${TOL.preview.bound}`, () => {
        lab.reset({
          gravitational_constant: 2,
          mutual_gravity: w.mutual,
          integrator,
          min_interaction_distance: 5,
        });
        for (const [x, y, vx, vy, m] of w.stars) {
          const s = make('StarObject', { x, y }, { x: vx, y: vy }, m);
          P.stars.push(s);
        }
        for (const [x, y, vx, vy, m] of w.planets || [])
          P.planets.push(make('Planet', { x, y }, { x: vx, y: vy }, m));
        lab.commit();
        P.barycenterBodies();
        const start = { x: 200, y: 30 };
        const vel = { x: -0.4, y: 1.1 };
        const mass = 0.3;
        const dt = 0.05;
        const steps = 400;
        const run = simulateLaunch({
          members: snapshot([...P.stars, ...P.planets]),
          body: { kind: 'Planet', pos: start, vel, mass, radius: 0.1 },
          settings: {
            ...twoBodySettings(),
            integrator,
            halo: null,
          },
          step: dt,
          steps,
          bhFactor: 0.6,
        });
        const planet = make('Planet', start, vel, mass);
        P.planets.push(planet);
        lab.commit();
        const real = [{ x: planet.pos.x, y: planet.pos.y }];
        lab.step(dt, steps, () =>
          real.push({ x: planet.pos.x, y: planet.pos.y })
        );
        let extent = 0;
        let worst = 0;
        const n = Math.min(run.points.length, real.length);
        for (let i = 0; i < n; i++) {
          extent = Math.max(
            extent,
            Math.hypot(real[i].x - start.x, real[i].y - start.y)
          );
          worst = Math.max(
            worst,
            Math.hypot(real[i].x - run.points[i].x, real[i].y - run.points[i].y)
          );
        }
        console.log(
          `preview vs engine (${w.name}, ${integrator}): ${n} points, max gap ${worst.toExponential(3)} of extent ${extent.toFixed(1)}`
        );
        expect(n).toBeGreaterThan(300);
        expect(worst / extent).toBeLessThanOrEqual(TOL.preview.bound);
      });
});
