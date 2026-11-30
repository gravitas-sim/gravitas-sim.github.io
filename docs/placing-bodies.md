# Placing a body and setting up an orbit

How a body placed in the sandbox gets its velocity and its mass, what the
preview shows, and what the "Orbit this body" helper promises. Written before
the code that meets it; the figures it commits are in
`tests/fixtures/placement-orbit-tolerances.json` and are not moved after a
result.

## What the code did (read at 36f304176)

Three launch scales for one gesture:

| Input         | Release          | Where                                       |
| ------------- | ---------------- | ------------------------------------------- |
| Mouse         | drag x 1.5       | `js/placement.js` mouseup                   |
| Keyboard      | aim offset x 1.5 | `js/placement.js` `commitKeyboardPlacement` |
| Touch         | drag x 3         | `js/ui.js` touchend                         |
| Preview (all) | drag x 3         | `js/preview.js`                             |

A mouse launch therefore ran at half the speed its preview showed. The preview
also multiplied gravity by `preview_gravity_boost` (default 4, unlabelled),
summed planets, asteroids and comets as sources always (the engine does not),
left out galaxies, kept the sources fixed and took 240 symplectic-Euler steps of
0.02. Touch never set `isHolding`, so a touch drag had no grey path. The two
circular snaps used the primary's mass alone (`computeCircularVelocity`, the
sticky snap), not its velocity or the new body's mass.

A placed body took an unseeded random mass from its constructor:

| Type         | Draw                                      | Unit           |
| ------------ | ----------------------------------------- | -------------- |
| Planet       | 10^(-1.0 to 0.2)                          | Earth masses   |
| Gas giant    | 10^(-0.5 to 1.3)                          | Jupiter masses |
| Star         | 10^(-0.7 to 0.8)                          | solar masses   |
| Neutron star | 1.4 to 2.0                                | solar masses   |
| White dwarf  | 0.5 to 1.1                                | solar masses   |
| Comet        | 10^(-3 to -1)                             | Halley masses  |
| Asteroid     | 1                                         | Ceres masses   |
| Black hole   | 0.5 to 1.5 times the largest in the world | solar masses   |

## The decision

**One launch rule.** `LAUNCH_SCALE = 1.5` (`js/launchRule.js`), the scale the
typed-launch test records ("a typed launch is the recorded drag",
`e2e/interactionContract.spec.js`). Mouse, touch, keyboard and the preview use
`launchVelocity`. A typed velocity in the precise dialog is the launch vector
itself, so it is the speed a drag of |v| / 1.5 gives. Touch releases now launch
at half their old speed and a mouse release is unchanged; this is the visible
change.

**The preview** is the engine's step done on copies (`js/launchSim.js`): the
engine's source set (black holes, stars, galaxies; giants, neutron stars and
white dwarfs unless `star_only_gravity`; planets and asteroids only with mutual
gravity), the sources moved by the pulls the relation gives them, the scene's
integrator at the step the engine takes, the softening floor, the halo or MOND.
No boost. A line near the path states the horizon, the source rule and that the
other bodies move. A large world draws the shorter horizon its budget affords,
labelled "next N days under current gravity". Touch draws it too.

**The mass** is shown in the armed pill with its unit before the press. The
default per type is the dialog's typical value (`MASS_FIELD` placeholder), with
a reason, editable in the pill and the dialog. "Random mass" is an explicit
choice and draws from a seeded stream (the world's seed and a count of draws),
so the next value is known and shown before the press. Constructors keep their
random defaults for scenario builds; the world golden does not move.

**The helper** takes a (or a radius), e, a direction and an orbit point for a
selected primary. The pair's class comes from `twoBodyModel`: mutual
(mu = G(M+m)), one-way (mu = G M), or none. The state is about the primary plus
the primary's velocity. Not offered, with the reason, where the primary does not
pull on the type (the reason names the Mutual Gravity setting and changes
nothing), where the proposed periapsis is inside the softening length, or under
MOND. Under a halo it is offered as a two-body orbit, labelled "approximate: the
halo also pulls" and claiming no circle where the halo's pull at the orbit is 1
percent or more of the primary's. Where another source's pull at the orbit point
is more than 1 percent of the primary's it says other bodies will perturb it.
The Shift snap and the sticky snap call the same function and name the body
they orbit.

## Tolerances (committed before the code)

See the fixture. In words:

- (a) the placed state read back with the class's own mu matches the request to
  1e-9 in a (relative) and in e (absolute).
- (b) on the engine, Velocity Verlet at step 0.1, one period of an isolated
  pair at G = 1, M = 1, m = 0.1, r = 100: max |r - r0| / r0 at most
  2 (omega dt)^2 (the commitment of `tests/fixtures/orbit-geometry-tolerances.json`
  d.engine, no looser), for a reciprocal pair (mu = 1.1) and a one-way pair
  (mu = 1, where G(M+m) would give e = 0.1).
- The preview against a real run of the placed body: 1e-9 of the path's extent.
- (c) to (e): as the fixture says.

A miss is reported, never widened.

## Results

Filled in when the checks have run.
