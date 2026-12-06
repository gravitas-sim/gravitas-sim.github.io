// The inspector's body editor (js/inspectorEdit.js), in English: the form's labels,
// the refusals that name a limit, what a change of kind and an unfelt mass say,
// and what Apply and a delete announce. Registered with the inspector card.
export const EN_INSPECTOREDIT = {
  'edit.open': 'Edit',
  'edit.close': 'Close editor',
  'edit.title': 'Edit this body',
  'edit.legend.state': 'Mass, position and velocity',
  'edit.legend.orbit': 'Or set the orbit about {primary}',
  'edit.legend.orbitNone':
    'Orbit (no body pulls on this one, so there is none to set)',
  'edit.field.massLabel': 'Mass',
  'edit.field.mass': 'Mass',
  'edit.field.x': 'Position x',
  'edit.field.y': 'Position y',
  'edit.field.vx': 'Velocity x',
  'edit.field.vy': 'Velocity y',
  'edit.field.a': 'Semi-major axis',
  'edit.field.e': 'Eccentricity',
  'edit.field.bearing': 'Direction from the primary',
  'edit.field.sense': 'Sense of the orbit',
  'edit.sense.ccw': 'Counter-clockwise',
  'edit.sense.cw': 'Clockwise',
  'edit.fill': 'Fill position and velocity from the orbit',
  'edit.hint':
    'Type a number, with its unit if you like. Mass is {min} to {max} {unit}. Nothing changes until you choose Apply; Escape drops it.',
  'edit.apply': 'Apply',
  'edit.cancel': 'Cancel',
  'edit.invalid': 'Some values need fixing ({count}).',
  'edit.error.blank': 'Type a number.',
  'edit.error.number': 'This is not a number.',
  'edit.error.unit': 'This field takes {unit}.',
  'edit.error.range': 'Must be between -{limit} and {limit} {unit}.',
  'edit.error.massRange': 'Mass must be between {min} and {max} {unit}.',
  'edit.error.type': 'This body cannot be edited.',
  'edit.turn.Star': 'This will turn the star into a black hole.',
  'edit.turn.NeutronStar': 'This will turn the neutron star into a black hole.',
  'edit.turn.WhiteDwarf': 'This will turn the white dwarf into a neutron star.',
  'edit.turn.Planet': 'This will turn the planet into a gas giant.',
  'edit.turn.GasGiant': 'This will turn the gas giant into a star.',
  'edit.turn.Asteroid': 'This will turn the asteroid into a planet.',
  'edit.turn.Comet': 'This will turn the comet into an asteroid.',
  'edit.turnMasses':
    'Now {now}; typed {typed}, above the {limit} limit for a {type}.',
  'edit.noPull':
    'Other bodies do not feel this mass while mutual gravity is off.',
  'edit.noPullComet':
    'Other bodies do not feel this mass: a comet never pulls on other bodies.',
  'edit.preview':
    'If applied: orbit about {primary}, semi-major axis {a} AU, eccentricity {e}.',
  'edit.noOrbit': 'If applied: no two-body orbit is drawn for this state.',
  'edit.primaryMoving':
    '{primary} is moving at {speed} km/s, so an orbit set about it adds its velocity.',
  'edit.ifApplied': 'if applied',
  'edit.noPrimary': 'No body pulls on this one, so there is no orbit to set.',
  'edit.elementsBad':
    'Semi-major axis must be above 0, eccentricity from 0 up to but not including 1, and the direction a number of degrees.',
  'edit.elements.input': 'These elements do not give an orbit.',
  'edit.elements.none':
    '{primary} does not pull on this body in this scene, so there is no orbit about it. The Mutual Gravity setting decides whether planets and asteroids pull.',
  'edit.elements.softened':
    'That orbit comes inside the softening length, where the pull is not inverse-square, so it is not offered.',
  'edit.elements.mond':
    'Modified gravity (MOND) is on, so an inverse-square orbit is not offered.',
  'edit.elementsFilled':
    'Position and velocity filled in for the orbit about {primary}. Choose Apply to make the change.',
  'edit.applied':
    '{name} changed. The drift readouts restart from this state. Undo restores it.',
  'edit.appliedKind':
    '{name} is now a {to}; it was a {from}. The drift readouts restart from this state. Undo restores it.',
  'edit.deleted': '{name} deleted. Undo brings it back.',
  'edit.summary.label': 'Summary of the selected body',
  'edit.summary.speed': 'Speed',
  'edit.summary.more': 'All properties',
  'edit.section': 'Edit this body',
};
