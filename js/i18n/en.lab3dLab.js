// The 3-D lab (/3d/): its English. Spanish in ./es.lab3dLab.js, with the same
// ids. Read by js/lab3d/view/i18n.js.

export const EN_LAB3DLAB = {
  'l3.canvas':
    'A 3-D view of the system; the tables below hold every number it shows',
  'l3.region.state': 'Positions and speeds',
  'l3.region.elements': 'Orbits',
  'l3.lang': 'Language',
  'l3.title': 'The 3-D lab',
  'l3.intro':
    'Small systems of bodies in three dimensions, run by the validated 3-D kernel in a Worker. Move around them, change the frame they are seen in, and measure distances, angles and orbits. Every number the picture shows is also in the tables below it, which work without graphics.',
  'l3.diagnostics': "The kernel's diagnostics",
  'l3.about':
    "Run and view systems here. The kernel's checks against its reference problems are on a separate page:",
  'l3.transport': 'Play the system',
  'l3.docs': 'How it works (LAB3D.md)',
  'l3.keys':
    'With the view focused: arrow keys orbit, Shift and an arrow pans, + and − zoom, 1 to 5 choose a look, 0 frames everything, and Space plays or pauses.',
  'l3.pad': 'Turn, move and zoom the view without dragging',
  'l3.pad.mode': 'Arrows',
  'l3.pad.turn': 'turn the view',
  'l3.pad.move': 'move the view',
  'l3.pad.turn.left': 'Turn the view left',
  'l3.pad.turn.right': 'Turn the view right',
  'l3.pad.turn.up': 'Turn the view up',
  'l3.pad.turn.down': 'Turn the view down',
  'l3.pad.move.left': 'Move the view left',
  'l3.pad.move.right': 'Move the view right',
  'l3.pad.move.up': 'Move the view up',
  'l3.pad.move.down': 'Move the view down',
  'l3.pad.in': 'Zoom in',
  'l3.pad.out': 'Zoom out',
  'l3.describe': 'Describe the view',
  'l3.cam.above':
    'Looking from {above}° above the reference plane, {around}° around it. The view is {size} times as tall as the system.',
  'l3.cam.below':
    'Looking from {above}° below the reference plane, {around}° around it. The view is {size} times as tall as the system.',

  'l3.system': 'System',
  'l3.system.choose': 'Open',
  'l3.system.file': 'A system file…',
  'l3.file': 'System file',
  'l3.ref.R1': 'An inclined Kepler orbit',
  'l3.ref.R2': 'A binary on the move',
  'l3.ref.R3': 'A star and two planets',
  'l3.ref.R4': 'L4 and L1 in the restricted three-body problem',
  'l3.ref.R5': 'The figure-eight',
  'l3.ref.R6': 'Kozai-Lidov cycles',
  'l3.ref.R7': 'A close approach',
  'l3.ref.R8': 'Mergers',
  'l3.play': 'Play',
  'l3.pause': 'Pause',
  'l3.step': 'Step',
  'l3.restart': 'Restart',
  'l3.speed': 'Speed',
  'l3.speed.x': '×{x}',

  'l3.view': 'View',
  'l3.frame': 'Frame',
  'l3.frame.barycentric': 'Barycentric',
  'l3.frame.inertial': "The system's own coordinates",
  'l3.frame.body': 'Centered on {name}',
  'l3.frame.corotating': 'Rotating with {a} and {b}',
  'l3.preset': 'Look',
  'l3.preset.oblique': 'From above, at an angle',
  'l3.preset.top': 'Down onto the reference plane',
  'l3.preset.side': 'Along the reference plane',
  'l3.preset.faceOn': 'Face-on to the orbit',
  'l3.preset.edgeOn': 'Edge-on to the orbit',
  'l3.projection': 'Projection',
  'l3.projection.perspective': 'Perspective',
  'l3.projection.orthographic': 'Orthographic (true to scale)',
  'l3.follow': 'Keep centered',
  'l3.follow.none': 'The frame’s origin',
  'l3.size': 'Body size',
  'l3.size.marker': 'Equal markers',
  'l3.size.radius10': 'Radius × 10',
  'l3.size.radius': 'True radius',
  'l3.trails': 'Trails',
  'l3.drops': 'Height lines',
  'l3.grid': 'Reference plane',
  'l3.arrows': 'Velocity arrows',
  'l3.labels': 'Names',
  'l3.low': 'Low quality',
  'l3.reduced': 'Reduce motion',
  'l3.clearTrails': 'Clear trails',

  'l3.measure': 'Measure',
  'l3.tool': 'Instrument',
  'l3.tool.none': 'None',
  'l3.tool.distance': 'Distance',
  'l3.tool.angle': 'Angle',
  'l3.tool.elements': 'Orbit',
  'l3.tool.relative': 'Relative velocity',
  'l3.tool.a': 'Body',
  'l3.tool.from': 'From',
  'l3.tool.vertex': 'At',
  'l3.tool.b': 'To',
  'l3.read.pick': 'Choose two different bodies.',
  'l3.read.distance': 'From {a} to {b}: {d}.',
  'l3.read.relative':
    '{b} relative to {a}: {v}; the distance is changing at {rate}.',
  'l3.read.angle': 'The angle at {v} between {a} and {b}: {angle}.',
  'l3.read.elements':
    '{a} about {p}: a = {sma}, e = {e}, i = {i}, period {period}.',
  'l3.read.unbound': '{a} is not bound to {p}: e = {e}, i = {i}.',
  'l3.read.radial':
    '{a} moves on a radial path about {p}, straight along the line between them: a = {sma}, e = 1, energy {energy}. Its plane, node, periapsis and phase are not defined for a radial path, and it has no repeat period.',
  'l3.read.noPrimary': '{a} is the heaviest body: it orbits nothing here.',

  'l3.legend.frame.barycentric': 'Frame: barycentric.',
  'l3.legend.frame.inertial': "Frame: the system's own coordinates.",
  'l3.legend.frameBody': 'Frame: centered on {name}.',
  'l3.legend.frameCorotating':
    'Frame: rotating with {a} and {b}, which stay on the x axis.',
  'l3.legend.scale': '{len}',
  'l3.legend.scalePerspective': '{len} at the center of the view',
  'l3.legend.size.marker': 'Bodies are markers of equal size, not to scale.',
  'l3.legend.size.radius10':
    'Bodies drawn at 10 times their radius; point masses as dots.',
  'l3.legend.size.radius': 'Bodies at their true radius; point masses as dots.',
  'l3.legend.trails': 'Trails: the last {span}.',
  'l3.legend.drops': 'Height lines drop to the reference plane, z = 0.',
  'l3.legend.grid': 'Grid squares: {step}.',
  'l3.legend.arrows': 'Arrows: where a body would be in {per} at its speed.',

  'l3.clock': 't = {t}, speed {speed}.',
  'l3.clock.behind':
    'The kernel is behind: it is running as fast as this device allows.',
  'l3.unit.length1': 'length unit',
  'l3.unit.time1': 'time unit',
  'l3.unit.length': 'length units',
  'l3.unit.time': 'time units',
  'l3.unit.mass': 'mass units',
  'l3.unit.speed': 'length units per time unit',
  'l3.unit.au': 'AU',
  'l3.unit.day': 'd',
  'l3.unit.msun': 'M☉',
  'l3.speed.solar': '{au} AU/d ({km} km/s)',

  'l3.scene.heading': 'What is in the view',
  'l3.scene.hint':
    'The bodies, which body each orbits, where they are and how fast they move, in the frame chosen above.',
  'l3.tree.root': '{name}, the heaviest body',
  'l3.tree.orbits': '{name}, orbiting {primary}',
  'l3.tree.particle': '{name}, a test particle, orbiting {primary}',
  'l3.tree.merged': 'Merged away: {names}',
  'l3.table.state': 'Positions and speeds at t = {t}. {frame}',
  'l3.table.elements':
    'Orbits: each body about the body it orbits (osculating elements)',
  'l3.col.body': 'Body',
  'l3.col.mass': 'Mass',
  'l3.col.fromOrigin': 'From the origin',
  'l3.col.speed': 'Speed',
  'l3.col.about': 'About',
  'l3.col.a': 'Semi-major axis',
  'l3.col.e': 'Eccentricity',
  'l3.col.i': 'Inclination',
  'l3.col.Omega': 'Ascending node',
  'l3.col.omega': 'Argument of periapsis',
  'l3.col.period': 'Period',
  'l3.col.unbound': 'unbound',
  'l3.col.radial': 'not defined for a radial path',
  'l3.conserved':
    'Since the start: energy has changed by a fraction {e}, angular momentum by {l} and momentum by {p}. The kernel conserves all three; these are its errors.',
  'l3.conserved.merged':
    'Since the start: energy has changed by a fraction {e}, angular momentum by {l} and momentum by {p}. A merger removes kinetic energy by design, so the energy change includes it.',
  'l3.refresh': 'Update the tables',
  'l3.liveTables': 'Update while playing',

  'l3.events.heading': 'Events',
  'l3.event.merger': 'At {t}, {a} and {b} merged.',
  'l3.event.close': 'At {t}, {a} and {b} passed within {d}.',
  'l3.event.crossing.ascending':
    'At {t}, {a} crossed the reference plane going up.',
  'l3.event.crossing.descending':
    'At {t}, {a} crossed the reference plane going down.',
  'l3.event.escape': 'At {t}, {a} escaped, {d} from the rest.',
  'l3.event.unresolved':
    'Warning: the fixed step is too coarse for the close approach of {a} and {b}. Its numbers there are not trustworthy.',
  'l3.event.nonSymplectic':
    'Warning: {scheme} does not conserve energy over long runs; its drift is its own, not the system’s.',
  'l3.event.stopped': 'At {t}, the run stopped ({status}).',
  'l3.event.continued':
    'At {t}, the run went on as a new run from the same numbers.',

  'l3.status.starting': 'Starting the kernel…',
  'l3.status.chooseFile': 'Choose a system file.',
  'l3.status.refused': 'The kernel refused this system: {why}.',
  'l3.status.failed': 'The run failed: {why}.',
  'l3.status.tooLarge': 'That file is larger than any system needs.',
  'l3.status.notJson': 'That file is not JSON.',
  'l3.status.noWebgl':
    'This browser cannot draw in 3-D here (no WebGL). The run and the tables below still work.',
  'l3.status.lost':
    'The graphics context was lost. The run and the tables go on, and the picture comes back when the browser restores it.',
  'l3.guides': 'Guided investigations',
  'l3.ev.open': 'Evidence and observing',
  'l3.status.badLink':
    'This link does not hold a system the lab can open ({why}). The lab opened a reference system instead.',
  'l3.status.noSystem':
    'The lab has no reference system named "{name}" (R1 to R8). It opened a reference system instead.',
  'l3.status.noSaved':
    'No saved system with that name is in this browser. Open one from My work.',
  'l3.tool.sky': 'On the sky, seen from here',
  'l3.tool.between': 'Between two orbits',
  'l3.read.sky':
    'Seen from here, {b} is {across} from {a} across the line of sight and {along} along it; {nearer} is nearer.',
  'l3.read.between':
    'The orbits of {a} and {b} are inclined to each other by {angle}.',
  'l3.read.betweenNone':
    'Both bodies must orbit something: the heaviest body has no orbit here.',
  // --- Run mode, reference plane, orbit panel (Prompt 271)
  'l3.mode': 'Run mode',
  'l3.mode.nbody': 'N-body (the integrator)',
  'l3.mode.kepler': 'Kepler-only',
  'l3.mode.info.nbody':
    'Run mode: N-body, {scheme}, step {step}; one tick is {tick}. Every body pulls on every other.',
  'l3.mode.info.adaptive':
    'Run mode: N-body, {scheme}, tolerance {tol}, sampled every tick of {tick}. Every body pulls on every other.',
  'l3.mode.info.kepler':
    'Run mode: Kepler-only. Each body follows its own two-body orbit about the body it orbits, so no orbit ever changes: this mode cannot show libration, precession or an exchange of tilt. One tick is {tick}.',
  'l3.mode.info.precomputed':
    'Run mode: a precomputed run played back ({source}). One tick is {tick}.',
  'l3.event.keplerOnly':
    'A Kepler-only run: the orbits are held fixed, and the conserved quantities are those of the N-body system the motion only approximates.',
  'l3.plane': 'Reference plane',
  'l3.plane.system': 'The system’s own axes (the ecliptic for a solar system)',
  'l3.plane.equatorial': 'Equatorial (the ecliptic tilted by the obliquity)',
  'l3.plane.invariable': 'Invariable plane (total angular momentum)',
  'l3.plane.sky': 'An observer’s sky (line of sight along z)',
  'l3.plane.refused':
    'That plane cannot be made for this system: the equatorial plane needs a system in solar units, and the invariable plane needs angular momentum. The system’s own axes are kept.',
  'l3.legend.plane.equatorial':
    'Axes: equatorial, the ecliptic tilted by the obliquity about +x (J2000).',
  'l3.legend.plane.invariable':
    'Axes: the invariable plane, +z along the total angular momentum.',
  'l3.legend.plane.sky':
    'Axes: an observer’s sky, +z toward the observer, so an inclination is measured from face-on.',
  'l3.orbit.open': 'Orbit editor and sky view',
};
