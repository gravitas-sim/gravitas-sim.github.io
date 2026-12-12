// =============================================================================
// The words for the mission lab (/mission/lab/), in English
// -----------------------------------------------------------------------------
// Imported by js/mission/lab/i18n.js alone. The guides' words are in
// ./en.missionLabGuides.js.
// =============================================================================

export const EN_MISSIONLAB = {
  'ml.doc.title': 'Mission lab | Gravitas',
  'ml.title': 'Mission lab: to Mars in 2026',
  'ml.intro':
    'A mission to Mars on JPL’s DE441 ephemeris, in three guided parts: meeting a depot in Earth orbit, choosing a day to leave in the 2026 launch window, and comparing the patched-conic design with the spacecraft flown directly under the Sun and the planets. Edit the plan, compute, and read every number in the tables.',
  'ml.notFor':
    'Educational software, not operational mission design or navigation. The planets’ positions are JPL’s, to a few kilometers; everything else is a teaching model, and the list at the end of the page says what it leaves out.',
  'ml.lang': 'Language',
  'ml.core': 'The mission-design core',
  'ml.about':
    "Plan and compute a mission here. The core's checks against its reference answers are on a separate page:",
  'ml.docs': 'How the lab works (MISSION_LAB.md)',
  'ml.compute': 'Compute the mission',
  'ml.cancel': 'Cancel',
  'ml.savePlan': 'Save the plan as a file',
  'ml.ev.open': 'Evidence and My work',

  'ml.plan.heading': 'The plan',
  'ml.plan.hint':
    'Every maneuver of the mission, in order. Altitudes are above the equator in km; the departure date is 00:00 on that day; the time of flight is in whole days.',
  'ml.plan.earth': 'In Earth orbit',
  'ml.plan.parking': 'Parking orbit altitude (km)',
  'ml.plan.depot': 'Depot orbit altitude (km)',
  'ml.plan.phase': 'Depot ahead of you by (degrees)',
  'ml.plan.departure': 'Departure',
  'ml.plan.date': 'Departure date (YYYY-MM-DD)',
  'ml.plan.tof': 'Time of flight (days)',
  'ml.plan.arrival': 'Arrival at Mars',
  'ml.plan.peri': 'Capture orbit periapsis altitude (km)',
  'ml.plan.apo': 'Capture orbit apoapsis altitude (km)',
  'ml.plan.correction': 'Correction on the way',
  'ml.plan.correctOn': 'Correct the course',
  'ml.plan.correctDay': 'On day (after departure)',
  'ml.plan.vehicle': 'The spacecraft',
  'ml.plan.dry': 'Dry mass (kg)',
  'ml.plan.isp': 'Specific impulse (s)',
  'ml.plan.direct': 'The direct flight',
  'ml.plan.start': 'Start from',
  'ml.plan.startPeriapsis': 'the depot orbit, as a real spacecraft would',
  'ml.plan.startCenter': 'the Earth’s center, as the patched conic assumes',

  'ml.body.venus': 'Venus',
  'ml.body.earth': 'Earth',
  'ml.body.mars': 'Mars',
  'ml.body.jupiter': 'Jupiter',

  'ml.status.working': 'Working…',
  'ml.status.done': 'Done.',
  'ml.status.refused': 'Refused: {why}',
  'ml.status.failed': 'Failed: {why}',
  'ml.refused.input': 'a number is missing or out of range.',
  'ml.refused.sameOrbit': 'the parking orbit and the depot orbit are the same.',
  'ml.refused.revolutions': 'multi-revolution transfers are not supported.',
  'ml.refused.collinear':
    'the Earth and Mars are in the same direction from the Sun at those dates.',
  'ml.refused.antipodal':
    'the Earth and Mars are within 0.06 degrees of opposite each other from the Sun: the transfer plane is then set by rounding. Move the date or the time of flight by a day.',
  'ml.refused.branchAmbiguous':
    'the transfer plane contains the ecliptic pole.',
  'ml.refused.tooFast': 'no orbit can make the transfer in that time.',
  'ml.refused.noConvergence':
    'the solver, or the correction’s aiming, did not converge within its limit.',
  'ml.refused.checkFailed':
    'the transfer could not be confirmed by carrying it forward independently.',
  'ml.problem': '{field}: {why}',
  'ml.problem.value': 'a number is missing or out of range.',
  'ml.problem.sameOrbit': 'it must differ from the parking orbit.',
  'ml.problem.date': 'it must be a date, YYYY-MM-DD.',
  'ml.problem.outOfRange':
    'the ephemeris covers 2025-01-01 to 2045-01-01, arrival included.',
  'ml.problem.planet': 'choose a planet of the ephemeris.',
  'ml.problem.samePlanet': 'choose two different planets.',
  'ml.problem.steps': 'too many steps.',
  'ml.problem.cells': 'too many cells.',
  'ml.field.parking.altitude': 'Parking orbit altitude',
  'ml.field.depot.altitude': 'Depot orbit altitude',
  'ml.field.depot.phaseDeg': 'Depot lead',
  'ml.field.depart.date': 'Departure date',
  'ml.field.depart.tofDays': 'Time of flight',
  'ml.field.arrive.periapsisAltitude': 'Capture periapsis',
  'ml.field.arrive.apoapsisAltitude':
    'Capture apoapsis (at least the periapsis)',
  'ml.field.correct.day':
    'Correction day (at least 1, and 10 days before arrival)',
  'ml.field.vehicle.dryKg': 'Dry mass',
  'ml.field.vehicle.ispS': 'Specific impulse',
  'ml.field.direct.bodies': 'Bodies',
  'ml.field.direct.start': 'Start',

  'ml.timeline.table': 'The timeline, as a table',
  'ml.timeline.heading': 'The mission timeline',
  'ml.timeline.slider': 'Day of the cruise',
  'ml.timeline.show': 'Show',
  'ml.timeline.caption': 'Every event, in order',
  'ml.timeline.at':
    'Day {day} ({date}): the patched-conic spacecraft is {patched} from Mars, the directly flown one {direct}.',
  'ml.event.parking': 'In the parking orbit',
  'ml.event.meet1': 'Rendezvous burn 1',
  'ml.event.meet2': 'Rendezvous burn 2',
  'ml.event.docked': 'Docked at the depot, refueled',
  'ml.event.depart': 'Departure burn',
  'ml.event.soi': 'Leaves the Earth’s sphere of influence',
  'ml.event.correct': 'Correction burn',
  'ml.event.closest': 'Closest to Mars (direct flight)',
  'ml.event.arrive': 'Arrival and capture',
  'ml.event.capture': 'Capture burn',

  'ml.col.quantity': 'Quantity',
  'ml.col.value': 'Value',
  'ml.col.event': 'Event',
  'ml.col.date': 'Date',
  'ml.col.dv': 'Delta-v',
  'ml.col.view': 'In the views',
  'ml.col.body': 'Body',
  'ml.col.sun': 'From the Sun',
  'ml.col.mars': 'From Mars',
  'ml.col.burn': 'Burn',
  'ml.col.propellant': 'Propellant',
  'ml.col.massBefore': 'Mass before',
  'ml.col.choice': 'Choice',
  'ml.col.tof': 'Flight',
  'ml.col.c3': 'C3',
  'ml.col.vinf': 'Arrival excess speed',
  'ml.col.total': 'Both burns',
  'ml.col.use': 'Use it',

  'ml.views.table': 'Positions on the chosen day, as a table',
  'ml.views.heading': 'The geometry',
  'ml.views.positions': 'Where everything is on {date}',
  'ml.views.earth': 'Earth',
  'ml.views.mars': 'Mars',
  'ml.views.patched': 'Spacecraft, patched conic',
  'ml.views.direct': 'Spacecraft, flown directly',
  'ml.views.top': 'From above the ecliptic',
  'ml.views.topAlt':
    'The Sun at the center; the Earth’s and Mars’s orbits during the cruise; the patched-conic transfer and the directly flown spacecraft (dashed). The dots are where each is on the chosen day.',
  'ml.views.side': 'From the ecliptic’s edge, heights stretched {k} times',
  'ml.views.sideAlt':
    'The same seen edge-on, with every height above the ecliptic stretched {k} times so that the tilts can be seen.',
  'ml.views.departure':
    'Leaving the Earth, {k} depot-orbit radii across each way',
  'ml.views.departureAlt':
    'The depot orbit, {rp} from the Earth’s center at {vc}, and the first 20 hours of the departure hyperbola.',

  'ml.results.table': "The mission's numbers, as tables",
  'ml.results.heading': 'The mission in numbers',
  'ml.results.earthOrbit': 'In Earth orbit',
  'ml.results.lead': 'Depot lead the transfer needs',
  'ml.results.wait': 'Wait before the first burn',
  'ml.results.rvTime': 'Transfer time',
  'ml.results.rvTotal': 'The rendezvous, both burns',
  'ml.results.turn5': 'Turning the depot orbit’s plane by 5 degrees would cost',
  'ml.results.patched': 'The patched-conic design',
  'ml.results.depart': 'Departure',
  'ml.results.arrive': 'Arrival',
  'ml.results.c3': 'Departure C3',
  'ml.results.vinfDep': 'Departure excess speed',
  'ml.results.declination': 'Its declination (above the ecliptic)',
  'ml.results.vinfArr': 'Arrival excess speed',
  'ml.results.departDv': 'Departure burn',
  'ml.results.captureDv': 'Capture burn',
  'ml.results.captureOrbit': 'Capture orbit period',
  'ml.results.direct': 'The same spacecraft, flown directly',
  'ml.results.bodies': 'Pulled by',
  'ml.results.sunOnly': 'the Sun alone',
  'ml.results.start': 'Started from',
  'ml.results.miss': 'Distance from Mars at the planned arrival',
  'ml.results.closest': 'Closest approach to Mars',
  'ml.results.closestValue': '{km}, on {date}',
  'ml.results.drift': 'Mars in the integration, from Mars in the ephemeris',
  'ml.results.correction': 'The correction',
  'ml.results.correctionDay': 'After departure',
  'ml.results.correctionDv': 'Its delta-v',
  'ml.results.aims': 'Aims before it hit',
  'ml.results.missAfter': 'Then misses Mars by',
  'ml.results.budget': 'Delta-v and propellant, burn by burn',
  'ml.results.total': 'Total',
  'ml.results.resources': 'Where the propellant comes from',
  'ml.results.launchLoad':
    'Left in the tanks by the launch, for the rendezvous',
  'ml.results.depotLoad': 'Loaded at the depot, for the rest',
  'ml.results.exhaust': 'Exhaust speed',
  'ml.results.solver': 'How the Lambert solver did',
  'ml.results.solverStatus': 'Status',
  'ml.results.solverOk': 'Converged and confirmed',
  'ml.results.iterations': 'Iterations',
  'ml.results.residual': 'Time-of-flight residual (relative)',
  'ml.results.solverMiss': 'Independent check: miss at Mars (relative)',

  'ml.unit.ms': '{v} m/s',
  'ml.unit.kms': '{v} km/s',
  'ml.unit.km': '{v} km',
  'ml.unit.kg': '{v} kg',
  'ml.unit.days': '{v} days',
  'ml.unit.c3': '{v} km²/s²',
  'ml.unit.deg': '{v}°',
  'ml.unit.h': '{v} h',
  'ml.unit.min': '{v} min',
  'ml.unit.au': '{v} AU',

  'ml.window.heading': 'The 2026 launch window',
  'ml.window.hint':
    'A Lambert transfer for every departure day from 2026-09-01 to 2027-01-29 and every time of flight from 150 to 400 days, between the Earth’s and Mars’s ephemeris positions in three dimensions: the total of the departure burn from the depot orbit and the capture burn into the capture orbit’s periapsis.',
  'ml.window.go': 'Compute the window',
  'ml.window.running': 'Working: {percent}%',
  'ml.window.ok': 'Finished: {n} cells.',
  'ml.window.canceled': 'Canceled: the cells computed so far are shown.',
  'ml.window.timeLimit':
    'Stopped at the time limit: the cells computed so far are shown.',
  'ml.window.alt':
    'Transfer window from Earth to Mars: departure from {d1} (left) to {d2} (right), time of flight {t1} to {t2} days (bottom to top). Darker is cheaper; the cheapest cell is {best}, leaving {date} for {tof} days.',
  'ml.window.cheap': 'Cheapest, {v}',
  'ml.window.dear': 'Twice that, {v}, or more',
  'ml.window.axes':
    'Across: departure date. Up: time of flight. Gray: refused.',
  'ml.window.candidates': 'Four ways to choose',
  'ml.window.cheapest': 'Cheapest in delta-v',
  'ml.window.lowC3': 'Lowest departure C3 (the launch vehicle’s view)',
  'ml.window.lowVinf': 'Slowest arrival (the lander’s view)',
  'ml.window.fastest': 'Shortest trip within 10% of the cheapest',
  'ml.window.use': 'Use this',

  'ml.check.heading': 'The reference cases',
  'ml.check.hint':
    'The ephemeris against held-out JPL states and published elements, and every step of the mission flown by the validated 3-D kernel, run in the Worker. Every tolerance is fixed in advance.',
  'ml.check.go': 'Run the reference cases',
  'ml.check.caption': 'Each measure against its tolerance',
  'ml.check.case': 'Case',
  'ml.check.measure': 'Measured',
  'ml.check.expected': 'Expected',
  'ml.check.result': 'Result',
  'ml.check.pass': 'pass',
  'ml.check.fail': 'fail',
  'ml.check.done': 'Finished: {n} measures, {failed} failed.',

  'ml.limits.heading': 'What this model leaves out',
  'ml.limits.intro':
    'The planets’ positions are JPL’s DE441, to a few kilometers from 2025 to 2045. Everything else is a teaching model:',
  'ml.limits.impulsive':
    'Every burn is instantaneous: no finite burns, no gravity losses, no engine start-up or throttling.',
  'ml.limits.soi':
    'The design is a patched conic: inside a planet’s sphere of influence only the planet pulls, outside it only the Sun. The direct flight shows what that costs.',
  'ml.limits.pullers':
    'The direct flight is pulled only by the Sun and the planets ticked: not Mercury, Saturn, Uranus, Neptune, the Moon or the asteroids.',
  'ml.limits.moon':
    'The Moon is left out entirely, though it pulls hardest on a spacecraft leaving the Earth.',
  'ml.limits.shape':
    'Every body is a point mass: no oblateness (the Earth’s J2 turns a parking orbit’s plane), no atmosphere, no drag.',
  'ml.limits.relativity':
    'No radiation pressure, no outgassing, no relativity.',
  'ml.limits.ephemeris':
    'The planets in the direct flight start at their ephemeris states and then move under the model’s own pulls, so by arrival they have drifted from JPL’s by up to a few thousand kilometers.',
  'ml.limits.aiming':
    'The correction aims at Mars’s center as the heliocentric leg does, with Mars not pulling: a real mission aims at a point beside Mars (the B-plane), which this lab does not support.',
  'ml.limits.launch':
    'There is no launch: the spacecraft starts in its parking orbit, and the depot is a given.',
  'ml.limits.operations':
    'There is no navigation, no tracking and no uncertainty: every state is known exactly. Real missions design with far more complete models and fly with orbit determination.',
  'ml.limits.why':
    'That is why this is educational software and not operational mission design: it keeps the ideas a mission rests on and shows how large what it leaves out can be, which is what a design tool must never do.',

  'ml.guide.heading': 'Guided mission',
  'ml.guide.path': 'Path',
  'ml.guide.intro': 'Introductory',
  'ml.guide.advanced': 'Advanced',
  'ml.guide.steps': 'All the steps',
  'ml.guide.name': 'Your name, for the report (optional)',
  'ml.guide.report': 'Save the report as a file',
  'ml.guide.count': 'Step {n} of {of}',
  'ml.guide.choose': 'Choose one',
  'ml.guide.answer': 'Your answer ({unit})',
  'ml.guide.explain': 'Your explanation (at least {n} words)',
  'ml.guide.check': 'Check',
  'ml.guide.checkDo': 'Check that it is done',
  'ml.guide.showMe': 'Show me',
  'ml.guide.back': 'Back',
  'ml.guide.next': 'Next',
  'ml.guide.notYet': 'Not yet: the lab does not show it done.',
  'ml.guide.tooShort': 'Write at least {n} words; that is {have}.',
  'ml.guide.computeFirst':
    'Compute the mission first: the answer is read from it.',
  'ml.guide.wrong': 'Not quite. Look again at the tables, or ask to be shown.',
  'ml.guide.shown': 'The answer: {answer}.',
  'ml.guide.passed': 'passed',
  'ml.guide.wasShown': 'shown',
  'ml.guide.said': 'Your prediction: {said}.',
  'ml.guide.beside': 'You predicted: {said}. Your lab shows: {found}.',
  'ml.guide.earlier': 'answered in an earlier version',
  'ml.guide.block.twoAltitudes':
    'Compute the mission at a second depot altitude first: the comparison is read from your own runs.',
  'ml.guide.block.drawWindow':
    'Draw the window first: the answer is read from it.',
  'ml.guide.block.windowStale':
    'The window was drawn for other altitudes than the plan’s. Draw it again.',
  'ml.guide.block.insideWindow':
    'The plan’s date or time of flight is outside the window. Choose one inside it, and compute.',
  'ml.guide.block.pickOther':
    'The plan still has the date and time of flight it opened with. Choose others, and compute.',
  'ml.guide.block.runTest':
    'Run the Sun-alone test from the Earth’s center first.',
  'ml.guide.block.tryBoth':
    'Compute once with Venus, Mars and Jupiter ticked (not the Earth) from the Earth’s center, and once with no planet from the depot orbit.',
};
