# Instruments in the sandbox

The lessons have always had instruments. A student inside "Kepler's Laws" gets a
stopwatch, a ruler along the bottom of a panel, a scale bar under every drawing;
they measure something, the widget plots their readings back to them, and the
measurement is the point of the step.

The sandbox — the other ninety percent of the application, and the part an
instructor actually assigns — had none of that. A student could watch an orbit
and could not time it. They could see two bodies and could not say how far apart
they were. They could take a screenshot and hand in a picture of some dots with
no scale on it and no clock.

This pass gives the sandbox the same instruments the lessons have, out of the
same code, plus two visualizations of the thing the sandbox is actually about.

---

## What was already there, and what was not

Worth being precise, because the starting point was not what it looked like.

| | before |
| --- | --- |
| Scale bar | a real implementation in `js/blackHoleWidgets.js`, used by every panel that draws at its own zoom |
| Stopwatch | a Mark/Stop latch in `js/binaryWidgets.js`, over that widget's own analytic model |
| Ruler | axis ticks drawn inline in two `js/tidalWidgets.js` panels. Not a widget, not draggable, not reusable |
| Protractor | did not exist anywhere |
| Velocity arrows | a `show_velocity_vectors` setting in three files and **no code anywhere that drew one**. The toggle had been dead for its whole life |

So the scale bar and the stopwatch's latch semantics were extracted and are now
shared; `blackHoleWidgets.js` imports its scale bar from the shared module rather
than keeping the copy it had. The ruler, the protractor and the velocity arrows
were written, because there was nothing to reuse.

---

## Where the code lives

```
js/instruments.js      the arithmetic: nice round lengths, a scale bar, an angle
                       between two rays, a latching stopwatch. No DOM, no
                       simulation state, no physics.
js/sandboxTools.js     the tools over the live canvas: handles, dragging,
                       readouts, the always-on instrumentation panel.
js/vectorOverlay.js    velocity, acceleration and the potential-well underlay.
js/physics.js          the numbers all of the above report: the simulated clock,
                       the acceleration each body was stepped with, the
                       acceleration broken down by source, and the conserved
                       totals.
```

The split is the point. `js/instruments.js` is imported by both the lesson
widgets and the sandbox, so a lesson panel and the live simulation cannot
disagree about how long an AU is. `js/physics.js` publishes numbers and never
draws; `js/vectorOverlay.js` draws and never computes a force.

---

## The measurement tools

Three buttons in the Tools rail: **📏 Ruler**, **📐 Protractor**, **⏱ Stopwatch**.

**Every handle is stored in world coordinates.** A ruler pinned to two screen
positions would slide off the thing it was measuring the moment the view was
panned, and would report a different length at every zoom. Stored in the world,
it stays on what it was put on and its reading does not change with the zoom,
which is the only behavior that makes the number worth writing down. There is a
test that drags a handle at three different zoom levels and lands in the same
world position each time, and another that reads the ruler at five zoom levels
and gets one string.

**The ruler** reads in AU and in kilometers, always both and always in that
order: AU is the unit the scene is laid out in and kilometers is the one a
student has a feel for, and a ruler whose unit changed while you were using it
would be worse than one with no units at all.

**The protractor** measures the angle its two arms enclose, in world
coordinates rather than screen ones — the canvas flips y, and an angle read off
screen positions is the mirror image of the angle in the simulation. It is
always the enclosed angle, in [0, 180], never its reflex: a protractor that read
250 on one side and 110 on the other would be measuring the order of the clicks.
The arithmetic uses `atan2` of the cross and dot products rather than `acos` of
the dot product alone, which loses half its digits on exactly the nearly-parallel
arms a student gets when measuring a small angle.

**The stopwatch** runs on *simulated* time. Pausing the simulation pauses it and
changing the simulation speed does not change a measured period. It has the
binary widget's manual Mark/Stop pair, and a **Periapsis** latch: with a body
selected, the clock arms itself on that body's next closest approach and closes
a lap on every one after it, so timing an orbit from periapsis does not depend on
the student's reaction time — which is the largest error in the measurement they
are being asked to make.

The latch detects a periapsis as a local minimum in the distance to the body's
dominant attractor, from three consecutive samples and nothing else: no orbital
elements, no assumption that the orbit is closed, and nothing that stops working
while the orbit is being perturbed. A body at a constant radius never fires it,
which is what stops a circular orbit from reporting a period of one timestep.

---

## The always-on instrumentation

A **scale bar** and an **elapsed simulated time** readout sit in the bottom-left
corner of the canvas, with the conservation diagnostics under them. Both can be
switched off in Settings; both are on by default, because a picture of a
simulation with no scale and no clock on it cannot be cited.

All of it is painted onto the simulation canvas rather than into the page. That
is what puts it into an exported screenshot: `takeScreenshot` composites the
starfield canvas and the simulation canvas and nothing else, so there is one
rendering path and the export cannot drift away from the live view. Any
measurement tool that is out goes into the screenshot too, so an image can
document the distance or angle it was taken to show.

### What a captured frame carries that the live view does not

The clock, the stopwatch and the vector key are all in the readout panel, which
is HTML and is not part of the export, so painting them onto the canvas as well
would be saying the same thing twice — live. For the one frame a capture is
taken from, `setCaptureMode` switches them on, along with the **scenario name**
across the top left. Three facts, and they are the three a figure has to carry
to be worth citing: which run this is, how big it is, and how far into it the
picture was taken. The clock is labeled `t =` there and not in the readout,
where the row it sits in already says what it is.

The panel measures the page's own bottom-left chrome — the transport bar and the
tutorial button — a few times a second and sits above it, because both of them
move: the transport bar is centered on the window and is a different size on a
phone. On a narrow canvas the panel drops the longest row and shortens the rest
rather than running off the edge.

---

## Recording a clip

The Capture group also records a stretch of the run to a video file, through
`MediaRecorder` on a canvas stream (`js/capture.js`). Most of what this
simulation is for is motion — a resonance locking, a tidal stream peeling off —
and none of that survives a still.

Three things about it are worth knowing:

**It records a composite.** The simulation canvas is transparent and the
starfield sits behind it in a second canvas, so a stream taken off the
simulation canvas alone would be objects on black. Each frame is flattened onto
an offscreen canvas — background, starfield, simulation — and that canvas is
what is streamed, at up to 30 fps and at most 1600 px on its longest side.
Capture mode is on for the whole take, so every frame carries the title, the
scale bar and the clock. The recording indicator is HTML, over the canvas and
not in it, so it does not appear in the file.

**It is bounded.** MediaRecorder hands back chunks that have to be held in
memory until the file is assembled, so an unattended recording is an unbounded
array. A one-second timeslice means the running total is known as it grows, and
a take stops itself and saves what it has at **80 MB** or **3 minutes**,
whichever comes first. The indicator counts both.

**The container is chosen for where the clip is going, not for its own sake.**
H.264 in MP4 where the browser can encode it — which Chromium-based browsers
can — and WebM (VP9, then VP8) where it cannot. PowerPoint and Keynote will not
open a WebM at all, and a PDF reader that plays embedded video plays H.264 and
nothing else, so on Firefox the clip plays in browsers, in Google Slides and in
VLC, but a slide deck or a lab report needs a conversion step or the still
instead. The filename's extension follows whatever the browser actually
produced.

---

## Velocity, acceleration and the potential well

Three Settings toggles, all off by default:

- **Show Velocity Vectors** — one arrow along the track, its length the speed.
- **Show Acceleration Vectors** — one arrow for the total, and one dashed arrow
  per gravitational source, on the same scale as the total so the picture is a
  vector sum a student can check with a ruler.
- **Show Potential Well** — a contoured wash of the scene's gravitational
  potential, under everything else.

All of it is drawn for the **selected** body only, which keeps the picture
readable and the cost flat.

### Length is the magnitude

An arrow's length is its magnitude on one scale for the whole scene: the
fastest body's speed (and, separately, the strongest pull) among the live
bodies sets 96 CSS px, so a body half as fast has an arrow half as long and two
bodies are compared by selecting them in turn. The legend states the scale
("1 cm = 12 km/s", with 1 cm taken as CSS defines it) and gives the value of
each arrow, so the number is in the text and not only in the length. The scale
follows the scene gradually (12% of the gap each frame drawn) and resets when
the world is rebuilt. A floor (14 px) keeps a slow body's arrow visible and a
ceiling (220 px) keeps a fast one on the canvas; the legend says when either
applies, because a floored arrow is no longer proportional. Labels on the
canvas are drawn at 11 CSS px or more at any device pixel ratio (`fitFont`).

The legend also states how long trails are ("Trails: the last 19 d").

### Trails cover a stated time

`trail_length` keeps its name, its numbers and its place in saved settings,
share links and packs; what changed is its unit (`js/trailSpan.js`). One sample
is one reference step: the step the engine takes at 60 frames a second at the
speed and step cap the world was built with, which is the condition each
scenario's number was tuned under. A trail keeps its points for `trail_length`
reference steps of simulated time, so its span is the same at 30, 60 and 144
frames a second; samples are taken on that slice of time, not once per step. The
Low tier and Adaptive Detail draw fewer points along the span and do not
shorten it, and zoom no longer scales it. The speed in the reference is the one
pushed at a build or an Apply, not the live speed control's. The default stays 15
(about three days at the default gravitational constant, and the legend says
so); a longer default was considered and not adopted (D-R4-337-05), because the 20-odd
scenarios that omit the key would draw longer trails and their world digests
would be re-recorded.

### The colors are the argument

Velocity is a cool green that appears nowhere else in the application.
Acceleration is a hot magenta, its opposite on the color wheel. The per-source
arrows are a muted amber family, dashed, deliberately lower in contrast than the
total — they are components of it, and reading louder than their own sum would
be the wrong emphasis. Each source keeps its color across merges, because it is
keyed on the source's identity rather than its position in a list.

The case that decides the palette is an eccentric orbit near periapsis, where the
velocity and the acceleration are both long and close to perpendicular. That is
also the case the whole overlay exists for. The misconception that a body moves
in the direction it is pulled is the most durable wrong idea in introductory
mechanics, and an eccentric orbit refutes it every second: on the Kepler's 2nd
Law scenario's `e = 0.65` orbiter the angle between velocity and acceleration is
confined to 90° ± asin(e) = 90° ± 40.5°, so it is exactly 90° at periapsis and
apoapsis and never within forty degrees of parallel anywhere. There is a test
that sweeps a whole orbit and asserts those bounds.

### The arrows are the integrator's own numbers

`accelerationBreakdown()` in `js/physics.js` returns the acceleration the last
step was actually taken with alongside the same force law evaluated at the body's
current position, and the per-source decomposition of it. The overlay draws
those; it does not compute a force. An arrow built from a second implementation
of gravity is free to disagree with the motion it is drawn next to, and an arrow
that disagrees with the motion is worse than no arrow. A test takes the breakdown
at one instant, runs a step from the same positions, and requires the two numbers
to be identical rather than merely close.

### The potential well is affordable

`Φ(x) = -Σ G mᵢ / max(rᵢ, softening)`, on the same softening floor the force law
uses — a body that never feels a singular force should not be drawn sitting in
one. Three things keep it cheap:

- One sample per 12 screen pixels, painted into a canvas that small and scaled up
  with the browser's own smoothing. A full-resolution field would be a hundred
  times the samples for a picture that is a smooth gradient either way.
- Only the 24 heaviest sources contribute. The field is dominated by them by
  construction, and a scenario with six hundred asteroids would otherwise cost
  six hundred terms per sample for a contribution below one step of the color
  ramp.
- It is rebuilt only when the view or the masses have actually moved, and at most
  once per 90 ms.

Measured on Galactic Collision (932 bodies, 1440×900): a rebuild costs 2.2 ms and
a frame that reuses the cached field costs 0.12 ms.

The wash is contoured, one ring per fifth of a decade of depth, rather than
smooth. A smooth wash is a picture of a blur; what makes a potential well read as
a well is the contours crowding together as it steepens, for the same reason a
topographic map has contours rather than a gradient.

---

## Choosing an integrator

A Settings dropdown with three schemes.

| | order | symplectic | force evaluations |
| --- | --- | --- | --- |
| **Symplectic Euler** (default) | 1 | yes | 1 |
| Velocity Verlet | 2 | yes | 2 |
| RK4 | 4 | no | 4 |

**Symplectic Euler is the default and has to stay it.** Every scenario in the
catalog was laid out, timed and tuned against its particular error, and several
of them cap their timestep because of it. Quietly promoting a more accurate
scheme would change the dynamics of the whole catalog at once. Two checks in the
validation suite exist only to notice if that ever happens, and an e2e test loads
every scenario in the catalog &mdash; <!--fact:scenarios-->61<!--/fact--> of
them &mdash; and confirms each one comes up under the default. The test reads
the catalog rather than a list, so it does not need updating when one is added.

Switching is live and safe: the schemes share the same state — positions and
velocities — and each reads it fresh, so changing the setting mid-orbit changes
what the next step does and nothing else.

Two things are deliberately outside the selectable schemes.

**Black holes** keep their own symplectic-Euler path. Their step carries the
phenomenological orbit-decay term, and running a fourth-order scheme over a
first-order damping law would report an order it does not have. Within a body's
step the holes are frozen, which is exactly what the default already did.

**The Barnes-Hut worker's cached acceleration** is a snapshot from a previous
frame: correct to reuse once per step, wrong to reuse four times inside one.
Every stage would see the same force and the scheme would collapse to Euler while
still calling itself RK4, so the multi-stage schemes evaluate the direct sum.

What the schemes are for is in
[`PHYSICS_VALIDATION.md`](PHYSICS_VALIDATION.md#selectable-integrators), where
each one's convergence order and its bounded-versus-secular energy behavior are
measured on a bound Kepler orbit. The short version is the contrast: over a few
orbits RK4 is nine orders of magnitude more accurate than the default, and over a
few thousand it is the only one of the three still getting worse, because nothing
holds a non-symplectic scheme to a nearby Hamiltonian.

---

## Conservation diagnostics

Under the elapsed-time readout, three lines: the scheme in force, the energy
drift and the angular-momentum drift, each as a percentage of a baseline taken
when the world was built. There is a fourth line when the configuration cannot
conserve anything — a static black hole, one-way gravity, a dark-matter halo,
inspiral damping, mergers switched on — because a drift figure that did not say
so would be blamed on the integrator.

The definitions are deliberately the ones
[`tools/scenario-stability.mjs`](tools/scenario-stability.mjs) already used
offline: total kinetic plus full pairwise potential, and angular momentum about
the instantaneous center of mass, over every live massive body.
A readout that measured something slightly different from the validation harness
would let one of them pass while the other failed and leave nobody able to say
which was right.

The potential sum is O(N²) and the readout is repainted every frame, so the
totals are cached and recomputed on a budget: never more than one frame in fifty,
measured from how long the last one took. A two-body scenario refreshes ten times
a second; a nine-hundred-body one backs off to about three, on its own, with no
special case. The sum itself was rewritten over flat arrays with `Math.sqrt`
rather than `Math.hypot`, which took Galactic Collision from 29 ms to 2.8.

The scheme name and the caveats are *not* cached — they are free to compute and
can change between two frames, and a readout that named the previous integrator
for half a second after the setting changed would look like the setting had not
taken.

---

## What `max_timestep` is, and what it is not

Audited 2026-09-21, from the code rather than from the comments around it,
because a proposal for a scientific instrument rested on the opposite claim.

**The claim that was current:** *"`onPhysicsStep` makes instrument cadence
machine-independent — set `max_timestep` and every machine takes the same
sequence of integration steps, so a sampler hung off it samples at the same
simulated times everywhere."*

**That is false**, and the three lines that make it false are these.

[`gameLoop`](js/render.js) takes its frame duration from the clock:

```js
const measured = (timestamp - state.last_time) / 1000.0;
const dt_seconds = fixedStepSeconds || measured;
const dt_sim = frameAdvance(dt_seconds, SETTINGS.sim_speed, DT);
```

[`frameAdvance`](js/timestep.js) is linear in that duration below its own
0.05 s stall guard, so `dt_sim` inherits the frame rate and its jitter. And
[`substepPlan`](js/timestep.js) subdivides `dt_sim` rather than stepping at the
cap:

```js
const wanted = Math.ceil(dtSim / cap);
const substeps = Math.min(MAX_SUBSTEPS, wanted);
return { substeps, step: dtSim / substeps, capped: wanted > MAX_SUBSTEPS };
```

`step` is therefore `dtSim / ceil(dtSim / cap)`. It is bounded above by `cap`
and it is almost never equal to it.

Measured over twelve frames at `sim_speed` 5, `DT` 0.016 and `max_timestep`
0.05 — Kepler's 2nd Law's own settings:

| machine | integration steps | distinct step sizes | step range |
| --- | --- | --- | --- |
| 60 fps, held exactly | 24 | 1 | 0.033333 |
| 144 fps, held exactly | 12 | 1 | 0.027778 |
| a real tab, with jitter and one dropped frame | 25 | 10 | 0.031800 – 0.044133 |

Three machines, three different numbers of steps at three different sizes,
covering three different amounts of simulated time. At 144 fps the cap does not
engage at all: `dt_sim` is 0.0278, already under 0.05, so `substeps` is 1 and
the step is simply the frame advance. The cap is doing exactly what its own
docstring says it does — bounding the local truncation error of a symplectic
Euler step — and nothing else.

**So the rule is:**

> `max_timestep` is a numerical-accuracy ceiling, not an instrument clock.
> `onPhysicsStep` fires once per integration step, and the number, the size and
> the simulated times of those steps are all machine-dependent.

The repository already knew this, which is the strongest evidence for it:
[`setFixedStep()`](js/render.js) exists, its comment says two runs of the same
world otherwise "get different sequences of frame times, so they take different
sequences of steps, so they are not the same calculation", and the Experiment
Bench turns it on before it records anything.

### What a sampler would actually have to do

Not built, and not to be built until something needs it. Three candidates, in
the order they should be considered:

1. **Schedule against simulated time, and evaluate at the target.** The
   ingredients are already here: `onPhysicsStep(fn)` hands its listener
   `(dt, simulationTime)`, and `simulationTime` is advanced by exactly the `dt`
   that was integrated. A sampler that holds a list of target simulated times,
   watches for the step that brackets each one, and interpolates between the
   two states produces the same sample times on every machine without touching
   the loop. This is the one to reach for: it costs one comparison per step and
   it does not change what anybody sees.
2. **Run the experiment in fixed-step mode.** `setFixedStep(1/60)` already makes
   the whole sequence reproducible, which is why the bench uses it. It is the
   right answer when the experiment owns the session — a recording, a
   convergence study — and the wrong one for an instrument a reader is expected
   to use while the sandbox runs at its own pace, because it decouples
   simulated time from wall-clock time.
3. **A fixed-step accumulator in the loop itself.** The conventional fix, and
   the most invasive: it changes the integration every scenario gets, and the
   whole substep-plan design exists to avoid doing that.

Nothing above should be read as a plan. It is a note saying which of the three
is cheap, so that the next proposal starts from the right one.

---

## Orbit geometry

An inspector toggle, **Orbit geometry**, off by default, draws the selected
body's two-body ellipse about its primary: the curve, both foci, the nearest
and farthest points, and the distance between any two of them. It replaces the
"Stable Orbit" circle the inspector used to build once at selection and freeze.
The primary is the source that pulls hardest on the body, chosen from the
sources the integrator itself sums over; the ellipse is the orbit about that
primary **if only it pulled**, and the label says so.

Whether a two-body ellipse is a claim the model can make is decided in one
place, `twoBodyModel` in `js/twoBodyModel.js`: the pair's class (each pulls the
other, so mu = G(M+m); only the primary pulls, so mu = G M; or the primary
does not pull on the body at all) read from the engine's own rule for what is a
source, and whether the force is inverse-square over the distances the claim
covers. Inside the softening length, or under MOND, it is not, and no curve is
drawn.

### Tolerances, fixed before the code

Committed in `tests/fixtures/orbit-geometry-tolerances.json` before the
module, the overlay or their tests existed. A criterion that fails is reported
with its numbers and its bound is not moved.

| | What | Bound |
|---|---|---|
| (a) | a, e, periapsis direction, apsis points, foci and the 240 curve points against an independent eccentric-anomaly construction, e from 0 to 0.95, four orientations, both senses | 1e-9 of a |
| (b) | each curve point's distances to the two foci sum to 2a | 1e-9 of a |
| (c) | `keplers-2nd-law` Eccentric Orbiter (a 143 units, e 0.65), seed 1, stepped as the page steps it at 60 frames a second (about 7,300 steps an orbit), for one period: the largest distance from the ellipse drawn at the start | 0.5 percent of a (first-order step; INFERRED). Other rates reported, not judged. If the unmodified integrator misses, that is an integrator finding and the bound stays |
| (d) | star 1, planet 0.1, r = 100, v = 0.1, G = 1 (the world's gravitational constant set to 1), mutual gravity off: the overlay's a and e | a = 100 and e = 0 to 1e-9 (the default mu gives a = 91.67, e = 0.0909, and still does) |
| (d) | the engine's radius over one period, Velocity Verlet at a step of 0.1 | 2 (omega dt)^2 = 2e-8 of r, the circular-start form of the reference cases (R1) |
| (e) | reciprocal stars 1 and 0.1 at r = 1, softening 5; the same pair at r = 10 with a point-mass periapsis of 1.111; a MOND world | no curve, and the reason in words |
| sizes | `solar-system` as built: drawn Sun to Earth radius before the marker floor | 8.0, to 1e-12 |

---

## Barycenter, frame and what pulls on what

Three statements a binary needs before anything else can be read from it. A
Tools toggle, **Show barycenter**, draws the mass-weighted mean position of
either the whole system (the bodies the barycentric frame averages over,
`barycenterBodies()` in `js/engine/step.js`) or the selected body and its
primary (the primary as the orbit geometry overlay chooses it). It is a cross,
not a body: nothing is there. The frame the picture is drawn in is named in the
readout and on the canvas, with a line saying the trails are drawn in it while
a frame other than the world is active. One line says which bodies pull on
others and which only feel gravity, read from the same function the engine
calls to decide what is a source, so the two cannot differ. The marker is not
stored and changes no default, force, scenario or frame.

### Tolerances, fixed before the code

Committed in `tests/fixtures/barycentre-tolerances.json` before the marker,
the frame line, the statement or their tests existed. Both scenes set the
world's gravitational constant to 1 (the scenario's own value; the app's
default world is 2 and the integrator's bare default is 1). The separation is
the distance between the two stars at the moment judged. A criterion that
fails is reported with its numbers and its bound is not moved.

| | What | Bound |
|---|---|---|
| (a) | the marker's point against an independent mass-weighted mean (plain sums in the test, not `barycenterOf`), at five times in a run (start, then every quarter of the binary period), for the pair (selected star and its primary) and for the system, on `binary-pair` and `circumbinary-planet-lab` | 1e-9 of the separation |
| (b) | `binary-pair` as built (seed 1), stepped as the page steps it at 60 frames a second (sim speed 4, max step 0.15), for ten periods of the pair: the largest distance of the stars' centre of mass from its starting place | 1e-6 of the initial separation. Pairwise forces from one snapshot conserve momentum to rounding, so a larger drift is an engine or build defect, recorded for the gravity-rule and black-hole work and never absorbed by widening (STOP). Other rates reported, not judged |
| (c) | positions re-expressed in the barycentric frame (each position minus the frame's origin, over the bodies that frame averages): the length of sum m r' divided by the total mass, at the five times of (a), both scenes | 1e-9 of the separation |
| identity | the engine's source rule moved into one pure function: every coordinate of every body after 500 steps of each scene, at 60 frames a second, against the same run before the move; `e2e/golden/world-construction.json` | bit for bit; unchanged |
| statement | the bodies the statement says pull against the kinds in `cachedMajorSources`, under all four combinations of mutual gravity and star-only gravity, with every kind present | exact |

## Frames and following

A reader can follow one chosen body by id, and the Frame control offers five
frames: the world, centered on a body, the barycenter of the system, the
barycenter of a pair, and a frame rotating with a pair. A pair is the selected
body and its primary (the rule the barycenter marker uses), heavier body first.
Frames are view state: the integrator stays in the world frame, and no
trajectory, default or saved format changes. Links carry the first three
frames as before; the pair and rotating frames are written as the world frame,
and the share dialog says so. They would be carried only by a later version of
link extras (`x`), because a frame mode an older build does not know cannot be
ignored (`SCENARIO_REVISIONS.md`, "What a link carries").

### Who reads the frame (listed before any edit)

- **The canvas transform.** `drawScene` in `js/render.js` resolves the frame
  once per drawn frame and writes `state.frameOffset`; `ctx.translate` then
  draws in world units every body, trail, habitable-zone ring, hover ring,
  particle and black hole.
- **The shared mapping.** `worldToScreen` and `screenToWorld` in `js/utils.js`
  (wrapped as `world_to_screen` and `screen_to_world` in `js/engine/step.js`).
  Through it: body labels and the black-hole marks (`js/bodyDraw.js`,
  `js/bodyDrawSky.js`), bloom and glow positions and body marks
  (`js/render.js`), the vector overlay's origin (`js/vectorOverlay.js`), the
  orbit-geometry overlay, the Lagrange panel's markers (`js/cr3bpPanel.js`), the
  barycenter marker (`js/sceneStatement.js`), the ruler and protractor
  (`js/sandboxTools.js`), the light-curve marker, placement and its preview
  (`js/placement.js`), hit-testing and the hover ring (`findObjectAtPosition` on
  `screen_to_world`), and the potential-well underlay.
- **Direct readers of `state.frameOffset`.** The follow camera
  (`js/followCamera.js`, called from `js/engine/step.js`), the crowd's
  detail centre (`beginCrowdFrame`, `js/bodyDrawSky.js`), the lesson fit
  (`fitNow`, `js/lessonFrame.js`), and the scene-record tools, which pin the
  world frame.
- **Light direction.** `lightDirection` (`js/bodyVisuals.js`) is taken in world
  units and drawn under the canvas transform, so it follows the transform.
- **Not frame-aware, and left so.** The physics cull `is_offscreen` reads the
  pan and zoom only (its removal is the camera-independence work's); the
  starfield's parallax; the capture tool's zoom-to-box.
- **What the barycenter pilot landed.** `frameName`, `frameLine` and
  `frameMetric` in `js/sceneStatement.js` (loaded on first use): the Frame row in
  the readout, the frame line on the canvas (`js/sandboxTools.js`), and the
  sentence in the canvas description (`js/canvasSummary.js`). The new frames are
  named through these.

### Where the rotation lives

In both the shared mapping and the canvas transform, from one angle written
once per drawn frame beside `state.frameOffset` (`state.frameRotation`, a
cosine and a sine). Anything placed through the mapping is drawn in screen
space, so labels, marks and markers stay upright and the pointer selects the
body drawn under it; the vector overlay turns its arrows by the same angle;
bodies, trails and their shading are drawn under the transform and turn with
it, so the lit side still faces the star. The starfield does not turn: it is
background, not a measurement.

### Tolerances, fixed before the code

Committed in `tests/fixtures/frame-tolerances.json` before any frame, follow or
trail code. Rotating coordinates are R(-theta)(r - c): the position less the
pair's mass-weighted centre, turned by minus the angle of the line from the
heavier body A to the lighter B, so +x runs from A to B. They are read through
the frame module, not computed beside it.

| | What | Bound |
|---|---|---|
| Leg 1, geometry | an analytic circular pair (masses 1 and 0.03, separation 8, centre drifting at a constant velocity) and a point at its L4 position with the co-rotating state, through the frame's per-tick history for 100 ticks: the point's rotating coordinates, and every point of its trail as the frame redraws it, against the analytic L4 coordinates; the pair origin against plain mass-weighted sums | 1e-9 of the separation (rounding only) |
| Leg 2, engine | `lagrange-point-lab` (seed 1; mu 0.0291 under ROUTH_MU 0.0385, tracer fraction 1e-12 under MAX_TRACER_FRACTION, a circular pair) with the tracer at L4 from `lagrangePoints`, at rest in the rotating frame, stepped as the page steps it for five periods of the pair at 30, 60 and 120 frames a second: the tracer's rotating-frame displacement | 0.02 of the separation, the panel's own meaning of circular. A miss is an integrator finding for the step-policy gate and the physics step; the bound is not widened |
| Follow | a body followed by id in each of the five frames, `binary-pair` (seed 1) at 60 frames a second for 3600 frames, the camera applied as the page applies it before drawing: the body's screen position against the canvas centre | 0.5 px |
| Capture | 445's scene record for `solar-system`, put into Earth's frame at the recorded state, captured before and after | the captures match |

---

## The sandbox and the lessons, both ways

A lesson takes the canvas. Opening one keeps the reader's world (one full-state
capture, `captureSandbox` in `js/lessonScene.js`, the same payload an undo, a
share link and a controlled run are made from) and says so in one line, as a
toast (a polite live region; nothing is added to the panel's layout): "Your world is kept. It comes back when you close the investigation."
An empty canvas, or a capture that failed, says that instead ("nothing to bring
back"; "could not be kept"). There is no dialog. Closing the lesson gives the
world back, if a stage is up or a step setup was applied (`sandboxIsStillOurs`)
and the capture holds bodies; a world the reader loaded meanwhile is left alone.

From a lesson, **Explore this scene freely** (one press, a button in the panel,
reached by keyboard) makes a copy to play with. It takes the lesson's full
state, closes the panel keeping the scene, lets go of the lesson's locks, and
shows one line over the canvas: "Exploring a copy of <step> from <lesson>", with
**Back to the investigation** (reopen at the step and put the captured state back: bodies, clock, settings, camera,
selection, pause) and **Keep this world** (the copy becomes the ordinary sandbox
world; the lesson stays where it was). Loading a scenario or a link while
exploring ends the exploration, and opening another lesson does too. Everything
captured is held in memory only.

What passes at each moment (`CONTRACT` in `js/lesson/branchContract.js`;
`tests/lessonBranch.test.js` holds this table to it):

| State | Kept when the lesson opens | Given back when it closes | Explore this scene freely | Back to the investigation | Why |
|---|---|---|---|---|---|
| Bodies | yes | yes | yes | yes | Positions, velocities, masses, names, colours and ids, in the full-state payload. |
| Settings | yes | yes | yes, locks released | yes | The settings a reader can touch. The copy lets go of what the lesson set for itself (placement, the explanation labels); going back puts the lesson’s settings as they were. |
| Clock | yes | yes | yes | yes | The simulation clock. |
| Camera | yes | yes | yes | yes | Zoom and pan. |
| Selection | yes | yes | yes | yes | By body id, and only if that body is still in the restored world. |
| Pause | yes | yes | yes | yes | Paused or running. |
| Reference frame and view angles | yes | yes | yes | yes | The reference frame and the viewing angles, in the payload extras. |
| Planet surface class | yes | yes | yes | yes | A planet’s surface class: drawn, but not in the share-link body codec, so it is carried beside the payload. |
| Trails | no | no | no | no | Trails are a drawing of recent motion, not state: a restored body starts with none, as after any rebuild. |
| Timeline recording | no | started anew | started anew | started anew | Recorded frames hold the bodies of the world they were taken in, so a scrub through them would put that world back. A lesson stage, a step setup and every restore start the recording anew. |
| Undo stack | no | no | no | no | The undo stack belongs to the world it was recorded in; a rebuild that is not recorded starts it again. |
| Tool handles and open panels | no | no | no | no | Tool handles and open panels belong to the screen that opened them; the lesson closes what it opened. |
| Armed event watch | no | no | no | no | An armed event watch goes with the lesson that armed it; going back arms the step’s own again. |
| Lesson progress and answers | never written | never written | never written | never written | Answers and steps are the lesson’s own record. Nothing done in the copy writes them; going back opens the lesson at the step it was left on. |

Nothing done in the copy writes the lesson's record: the panel is closed, so
none of its code runs, and `e2e/lessonBranch.spec.js` reads every stored key
before and after a session of free play and finds them byte-identical. "Paused
at this step" is the step the lesson already saves (`stepSid`); no field was
added, so progress, assignments and reports keep their formats.

Compared field by field (`compareWorlds`, `e2e/lessonBranch.spec.js`): the full
payload (every body's position, velocity, mass and the rest of its fields, the
clock and extras, the camera, the pause), the settings as a whole, the selected
id and the planet surface classes, before a lesson opens and after it closes,
and before the branch and after the return. Two representation details are
left out of the payload and said so: how the settings are split between "as
built" and "changed since" (`d` and `a`; the settings themselves are compared
whole), and the `persistent` flag a lesson stage puts on its bodies (the copy's
bodies are ordinary; going back puts the stage's own back).

**Withheld.** A free copy can be run and changed, so on a step whose answer is
still held back (`js/lesson/held.js`) the button is off and says why. The steps
are listed in `docs/lesson-branch-withheld.md`, generated by
`node tools/lesson-branch-withheld.mjs`.

**The timeline.** A lesson stage builds its bodies without the reset event, so
the recording kept the previous world's frames and a scrub would have put that
world back. A stage now starts the recording anew; a step setup, a restore and
the copy's own world build fire the reset event, which already did.

**Found, not changed.** (a) While Black Holes by the Numbers is open
`interactive_add` reads true although its `lock` names placement; the cause was
not traced. The copy and the return follow the payload, so they agree with what
the lesson showed. (b) "Keep this world" replaces the
world the reader had before the lesson: it is not recoverable once kept.
(c) An Undo entry from before the lesson is gone after it closes (the restore
rebuilds the world), as it was before this change.

## Measuring in the free sandbox

The ruler, the protractor, the stopwatch and the inspector's numbers work as one
kit outside a lesson: a reading is kept with where it came from, a quantity is
plotted against simulated time with the plot tied to the scene, and every plot
has a table. The aim is to answer a question with the scene, not to retype
numbers the screen already knows. (Prompt 480; register rows D-R4-480-01 to
D-R4-480-05; verdict path A of the checkpoint outcome, K1 and K4 as landed.)

**Keep a reading.** A button under the tools for each of the ruler, the
protractor and the stopwatch (shown with its tool), a button for each number in
the inspector's summary, and one beside each numeric row of "All properties".
Each writes one entry of the evidence notebook, of a new source of the existing
entry, `sandbox-reading`, in the existing shape (a quantity for each printed
number, the provenance block, the note); no format changed.

- *The value is the printed value.* The text is read off the screen when the
  button is pressed and split into number and unit by the answer fields' own
  reader (`parsePrinted`, `js/sandboxReading.js`): `1.500 AU` keeps 1.5 and
  `AU`, `2.130 × 10⁸ km` keeps 2.13e8 and `km`, a Spanish `1,520 AU` keeps 1.52.
  Nothing is rounded again and nothing gets a figure the screen did not show; a
  row that is words ("not a two-body orbit here") keeps nothing and says so.
- *What was measured.* A ruler names the bodies its two ends sit on (the
  nearest body within a handle's grab radius, 14 px; a point in space says so);
  the protractor names the bodies under its vertex and arms; the stopwatch says
  whether it is latched to a body's periapsis or counts from Mark; an inspector
  row names the selected body.
- *Where it came from* (the existing provenance block, read in the press's own
  task): the simulated time from the one clock, the scenario, the world's seed,
  the reference frame, the integrator and step settings, and the unit mode.
- *Handle resolution.* A tool reading states how finely the tool could be
  placed at the zoom it was taken at: one canvas pixel in AU for the ruler, one
  pixel across the shorter arm in degrees for the protractor, one frame's
  simulated step for the stopwatch (which follows the frame rate where the
  scene does not cap its step, as the stopwatch's own row already says).
- *Said, politely.* "Kept: Ruler: Earth to Mars, 1.500 AU" is a toast (a polite
  live region). The button's own name says what it keeps ("Keep ruler reading",
  "Keep Mass"); the value is never in a button's name.
- The code behind the buttons (`js/sandboxReading.js`) is fetched when a tool is
  switched on or a body is inspected, not at start-up. If a press comes before
  it has arrived, it keeps nothing and says "Press again": it would otherwise
  read a number the screen had moved past. Nothing is taken on a timer.

**Plot over time.** "Plot over time" under the tools opens a panel for the
selected body against its primary (or any body chosen under "Relative to"):
separation, relative speed, the two-body semi-major axis and eccentricity (the
inspector's own rows), or the pair's energy (kinetic from the reduced mass,
potential, total). It is the plot component (`js/plot/`: the plot, the table and
one selection) and adds no chart type and no brush.

*Sampling rule*, stated beside every plot and in the export header: a point is
taken at the first physics step whose clock has reached the next multiple of the
interval, counted from the clock when plotting began; the interval starts as the
first step's own length (every step is a point), and when the buffer is full
(400 points) every second point is dropped and the interval doubles. The buffer
therefore holds the whole run since plotting began at the spacing the plot
states, in at most 400 points. It is on the simulation's clock (the engine's
step events, `onPhysicsStep`), not on frames: a test offers the same steps one
at a time and in bursts of 7 and 120 and gets the same points. A value is
computed only for a step that is kept. Closing the panel releases the step
listener.

*The table is the plot.* The table (a real table, reached by Tab, moved with
the arrow keys, units in its headings) has a row for each plotted point, and the
plot draws the same arrays; both print to six significant figures, as does a
kept point. While focus is in the plot or the table the view is held (a plot
that moved under the keyboard would lose the reader's place) and says how many
newer points there are, with an Update button.

*Linked views.* The plotted body is the selected body, and selecting another
body restarts the plot for it. Choosing a point or a table row selects that
time: the world is parked on the nearest recorded frame at or before it
(`scrubTo`; never Rewind, so nothing after it is dropped), the transport's
Return to live and Replay work from there, and "Replay from here" is a button.
While the world is parked or replaying, the plot's focus follows the clock. A
time older than the 900 recorded frames says so and the table still has the
value.

*Interval reading.* "Mean over an interval" takes two times typed in days, or
two rows of the table ("Select a run of rows" is the component's two-tap run),
and gives the mean, the number of points and the standard error (the sample
standard deviation over the square root of n; two figures, the mean to the same
decimals, and the note that it is the scatter of the points, not a measurement
uncertainty), as the lessons' interval reading does; "Keep reading: mean" keeps
the mean with its standard error beside it. `spanStats` in
`js/sandboxSeries.js` is the lessons' arithmetic copied, because the lesson's
copy is in a lesson route's file; `tests/sandboxSeries.test.js` holds the two to
the same numbers.

**A table for the inspector's energy chart.** Under the chart, "Table of the
energy history" lists the points the chart draws (time, kinetic, potential and
total energy, in joules, at the digits of the chart's tooltip). It is written
only while open and not while focus is in it.

**Export Data.** The trajectory file begins with a header block of `#` comment
lines: scenario, seed, the settings that differ from the scenario's own (or from
the defaults for a world with no scenario), the units, the clock origin and the
first and last row's time, the sampling rule, the simulation time unit and the
build. The rows and the column names are exactly what they were. A reader that
skips comment lines (pandas `comment='#'`, numpy's `loadtxt`, R's
`comment.char`) is unaffected, and the file's second line says so; a reader that
takes the first line as column names must skip them first. The builder returns
`csv` (the table alone, which the Export dialog's own table reads) and `header`
beside it.

**A first task for it** (for the scenario-tasks prompt to adopt; no lesson was
added). *Find Mars's period by two routes and say which is closer.* Load the
Solar System and select Mars. Route 1: switch on the stopwatch, press Periapsis
to latch it to Mars, run the simulation until a lap is closed, and keep the
stopwatch reading. Route 2: open Plot over time, choose Semi-major axis, let the
simulation run for a Mars year or more, take the mean of the axis over the whole
plot ("Mean over an interval"), keep it, and turn it into a period with
Kepler's third law (the period in years is a to the power 3/2, a in AU). Compare
both with 686.98 days (NASA Mars fact sheet) and say which is closer and what
limits each: the stopwatch is placed to one simulation step, which follows the
frame rate where the scene does not cap it, and the plot's mean has the scatter
of the axis, stated as its standard error. The task needs only the kit and
arithmetic, is done by keyboard alone, and writes two entries to My work.

## What is not done

- **The inspector's derived quantities for small bodies** — density, surface
  gravity, escape velocity — are computed from a "rough conversion" of the
  schematic drawing radius to kilometers. An asteroid is drawn at 2 simulation
  units, which is 0.02 AU, or three million kilometers. Those rows were fiction
  before this pass and are differently-scaled fiction after it. The mass row is
  correct and agrees with the slider beside it; the rest wants the radius
  question answered first.
- **The Settings panel hides the label on `option` rows below about 700px**,
  which affects Simulation Size, Placement and now Integrator equally. It is a
  pre-existing layout characteristic rather than something this pass introduced,
  and fixing it belongs with the settings panel rather than here.
- **The vector overlay draws for one selected body.** Showing them for every body
  at once would be a different feature and a different performance question.

<!-- Listed in DOCUMENTS.md. -->
