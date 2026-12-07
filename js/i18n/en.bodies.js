// =============================================================================
// The words for the Bodies list and the pinned-body comparison, in English
// -----------------------------------------------------------------------------
// Read straight from this file by js/bodiesPanel.js and js/pinCompare.js when
// the list is opened or a second body is pinned, and not registered with the
// catalog: the catalogs every route embeds hold only the words the page itself
// needs at start-up (the rail heading and the two key labels). A kind's name
// is taken from the count phrases the canvas description already has.
// =============================================================================

export const EN_BODIES = {
  'bodies.search': 'Search bodies',
  'bodies.list': 'Bodies in this scene, grouped by kind',
  'bodies.hint':
    'Up and Down arrows move through the list and Enter selects. O selects the next body and Shift and O the previous one.',
  'bodies.prev': 'Previous body',
  'bodies.next': 'Next body',
  'bodies.selected': 'selected',
  'bodies.count.one': '1 body',
  'bodies.count.other': '{total} bodies',
  'bodies.count.capped':
    'The {shown} heaviest of {total} bodies. Search to find the rest.',
  'bodies.count.matched': '{shown} of {total} bodies match.',
  'bodies.count.matchedCapped':
    'The {shown} heaviest of {matched} matches ({total} bodies in all).',
  'bodies.noMatch': 'No body matches that search.',
  'bodies.empty': 'There are no bodies in this scene.',
  'bodies.group.BlackHole': 'Black holes',
  'bodies.group.Star': 'Stars',
  'bodies.group.NeutronStar': 'Neutron stars',
  'bodies.group.WhiteDwarf': 'White dwarfs',
  'bodies.group.GasGiant': 'Gas giants',
  'bodies.group.Planet': 'Planets',
  'bodies.group.Asteroid': 'Asteroids',
  'bodies.group.Comet': 'Comets',
  'compare.title': 'Compare',
  'compare.quantity': 'Quantity',
  'compare.caption':
    'The pinned bodies side by side, with the numbers the inspector shows for each.',
  'table.hint':
    'A table of the bodies and their numbers, in the units on screen, for reading a world that is not moving. It is rebuilt when you press Refresh table and when the world pauses, never while it runs, and it is a record of that moment, not a live display. Press a name to select that body; open Orbit on a row to read its orbit in words.',
  'table.search': 'Search the table',
  'table.tools': 'Table controls',
  'table.refresh': 'Refresh table',
  'table.region': 'Scene table, scrollable',
  'table.caption':
    'Bodies in this scene with their kind, mass, distance to their primary and speed. The table is a snapshot of the moment it was built, and it does not take the place of watching the scene.',
  'table.col.name': 'Name',
  'table.col.kind': 'Kind',
  'table.col.mass': 'Mass',
  'table.col.distance': 'Distance to primary',
  'table.col.speed': 'Speed',
  'table.col.orbit': 'Orbit',
  'table.orbit.summary': 'Orbit in words',
  'table.noPrimary': 'no primary',
  'table.select': 'Select {name}',
  'table.count.all': '{total} bodies.',
  'table.count.some':
    '{shown} of {matched} matching bodies shown ({total} in all).',
  'table.builtAt': 'Built at {time} ({reason}).',
  'table.reason.open': 'on opening',
  'table.reason.refresh': 'on refresh',
  'table.reason.pause': 'as the world paused',
  'table.reason.search': 'for this search',
  'table.refreshed': 'Table refreshed: {shown} of {total} bodies.',
  'table.lesson':
    'The Scene table is off inside an investigation, which holds some answers back. Close the investigation to use it.',
  'describe.button': 'Describe this orbit',
  'describe.none': 'Select a body first, then describe its orbit.',
  'orbit.elements':
    'Elements about its primary, from the two-body model: {rows}.',
  'orbit.apsides':
    'Nearest point (periapsis) {peri} and farthest point (apoapsis) {apo} from {primary}.',
  'orbit.foci':
    'The ellipse has two foci {d} apart: one at {primary} and one empty.',
  'orbit.noApsides':
    'No periapsis, apoapsis or foci: there is no bound ellipse about a primary for this body.',
  'orbit.barycenter.pair':
    'The barycenter of {body} and {primary} is {d} from {body}.',
  'orbit.barycenter.noPair':
    'There is no pair barycenter: nothing pulls on this body.',
  'orbit.barycenter.system':
    'The barycenter of the {n} bodies of the system is {d} from {body}.',
  'actions.title': 'Actions, their keys and one-press controls',
  'actions.caption':
    'Every action in the sandbox, the key that does it and a button that does the same. The keys - and = for speed and Shift with an arrow key keep their meanings.',
  'actions.col.action': 'Action',
  'actions.col.key': 'Key',
  'actions.col.press': 'One press',
  'actions.press': 'Do it',
  'actions.unavailable': 'That control is not available now.',
  'actions.need.body': 'Select a body first.',
  'actions.need.paused': 'Pause the simulation first, then step.',
  'actions.need.tool':
    'Turn on the ruler, the protractor or the stopwatch first.',
  'actions.name.run': 'Run',
  'actions.name.pause': 'Pause',
  'actions.name.step': 'Step once, while paused',
  'actions.name.speed': 'Faster',
  'actions.name.select': 'Select a body from the Bodies list',
  'actions.name.next': 'Next body',
  'actions.name.previous': 'Previous body',
  'actions.name.follow': 'Follow the selected body',
  'actions.name.frame': 'Next reference frame',
  'actions.name.view': 'Next overlay view',
  'actions.name.add': 'Add a body',
  'actions.name.orbit': 'Orbit this body',
  'actions.name.edit': 'Edit the selected body',
  'actions.name.undo': 'Undo',
  'actions.name.redo': 'Redo',
  'actions.name.restart': 'Restart the scenario',
  'actions.name.share': 'Share a link',
  'actions.name.keep': 'Keep the reading on screen',
  'announce.step': 'Stepped to {time}.',
  'announce.merge': 'Merger: {a} and {b} became {result}.',
  'announce.merge.many': '{n} mergers.',
  'announce.event.periapsis': 'Stopped at periapsis of {body}.',
  'announce.event.apoapsis': 'Stopped at apoapsis of {body}.',
  'announce.event.separationInward':
    'Stopped as {body} crossed inward through the chosen separation.',
  'announce.event.separationOutward':
    'Stopped as {body} crossed outward through the chosen separation.',
  'announce.event.transit': 'Stopped at the midpoint of a transit of {body}.',
  'announce.event.rvMinimum':
    'Stopped at the most negative radial velocity of {body}.',
  'announce.event.rvMaximum':
    'Stopped at the most positive radial velocity of {body}.',
};
