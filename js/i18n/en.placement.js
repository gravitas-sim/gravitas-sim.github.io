// =============================================================================
// The words for typed placement and for the tables behind the plots, in English
// -----------------------------------------------------------------------------
// Split out of ./en.deferred.js for the reason ./en.activities.js was split
// out of the teaching catalog: the deferred catalog is embedded in four
// separate bundles - the application's lazy chunks, the instructor portal and
// the validation worker among them - so a string added there is downloaded four
// times by somebody who needs it once, and by three readers who cannot reach
// the feature at all.
//
// These fifty-odd strings cost 5.7 KB of source and 16 KB across those bundles,
// which was the whole of a deferred-budget overrun. Here they are imported by
// js/precisePlacement.js and js/seriesTable.js, both of which are loaded on
// demand, and registered for the one locale in use rather than both.
// =============================================================================

export const EN_PLACEMENT = {
  'place.precise.field.x': 'X position ({unit})',
  'place.precise.field.y': 'Y position ({unit})',
  'place.precise.field.vx': 'X velocity ({unit})',
  'place.precise.field.vy': 'Y velocity ({unit})',
  'place.precise.field.mass': 'Mass ({unit})',
  'place.precise.unit.length': 'simulation length units',
  'place.precise.unit.speed': 'simulation length units per time unit',
  'place.precise.mass.suns': 'solar masses',
  'place.precise.mass.earths': 'Earth masses',
  'place.precise.mass.jupiters': 'Jupiter masses',
  'place.precise.mass.ceres': 'Ceres masses',
  'place.precise.mass.halleys': 'Halley masses',
  'place.precise.limitHint':
    'Between \u2212{limit} and {limit}. Leave blank for zero.',
  'place.precise.massHint':
    'Between {min} and {max}. Leave blank to use the mass chosen for this type (shown when placement is armed; the typical value is {placeholder}).',
  'place.precise.auHint': 'That position is {x} AU, {y} AU from the origin.',
  'place.precise.error.number': 'Enter a number.',
  'place.precise.error.range': 'Must be between \u2212{limit} and {limit}.',
  'place.precise.error.massRange': 'Must be between {min} and {max}.',
  'place.precise.error.type': '{type} is not a type that can be placed.',
  'place.precise.error.failed':
    'The body could not be created. Check the values and try again.',
  'place.precise.invalid':
    '{count} field needs attention. Focus has moved to the first one.',
  'place.precise.placed':
    '{type} added at {x}, {y}. The form is still open; add another or choose Done.',
  'place.precise.placedShort': 'Added {type} at {x}, {y}.',
  'series.table.all': '{name}: all {rows} rows, as a table.',
  'series.table.sampled':
    '{name}: {shown} of {rows} rows, every {stride}th sample. Download the CSV for all of them.',
  'series.table.empty': '{name}: nothing recorded yet.',
  'series.unit.days': 'days',
  'series.unit.au': 'AU',
  'series.unit.kms': 'km/s',
  'series.unit.ms': 'm/s',
  'series.unit.solar': 'solar masses',
  'series.unit.deg': 'degrees',
  'series.unit.relative': 'relative',
  'series.unit.pc': 'parsecs',
  'series.unit.mas': 'milliarcseconds',
  'series.column.t_days': 'Time',
  'series.column.flux_relative': 'Brightness',
  'series.column.in_transit': 'In transit',
  'series.column.transit_number': 'Transit number',
  'series.column.rv_ms': 'Radial velocity',
  'series.column.rv_err_ms': 'Uncertainty',
  'series.column.r_au': 'Radius',
  'series.column.v_kms': 'Orbital speed',
  'series.column.v_tangential_kms': 'Tangential speed',
  'series.column.mass_solar': 'Mass',
  'series.column.name': 'Name',
  'place.mass.label': 'Mass',
  'place.mass.random': 'Random mass',
  'place.mass.reason.random':
    'A seeded draw from this type\u2019s range. The next one is shown before you place it.',
  'place.mass.reason.chosen': 'Your value. Typical: {typical}.',
  'place.mass.reason.Star': 'The Sun, the usual reference star.',
  'place.mass.reason.Planet': 'Earth, the reference planet.',
  'place.mass.reason.GasGiant': 'Jupiter, the reference giant.',
  'place.mass.reason.Asteroid': 'Ceres, the largest asteroid.',
  'place.mass.reason.Comet':
    'A typical comet is far lighter than Halley\u2019s: 0.01 of it.',
  'place.mass.reason.WhiteDwarf':
    'About 0.6 solar masses, where most white dwarfs sit.',
  'place.mass.reason.NeutronStar':
    'About 1.4 solar masses, the usual neutron star.',
  'place.mass.reason.BlackHole': 'A stellar-mass hole of 10 solar masses.',
  'place.mass.invalid':
    'Enter a mass between {min} and {max}. The mass was not changed.',
  'place.mass.set': '{type} mass set to {mass}.',
  'place.mass.randomOn': 'Random mass on. The next one is {mass}.',
  'place.mass.randomOff': 'Random mass off. The mass is {mass}.',
  'place.snap.shift': 'Placed on a circular orbit about {primary}.',
  'place.preview.line': 'Next {time} under current gravity.',
  'place.preview.rule': 'Pulling: {sources}. The other bodies move too.',
  'place.preview.cut': 'Shorter horizon: this scene is large.',
  'place.preview.src.core': 'black holes, stars, galaxies',
  'place.preview.src.giants': 'giants, neutron stars, white dwarfs',
  'place.preview.src.minor': 'planets, asteroids',
  'place.preview.snap': 'Circular about {primary}',
  'place.preview.label.halo': 'Approximate: the halo also pulls.',
  'place.preview.label.perturbed':
    'Two-body orbit about {primary}; other bodies will perturb it.',
  'place.helper.title': 'Orbit this body',
  'place.helper.intro':
    'Place a body on an orbit about the body you choose. The path drawn on the canvas is the engine\u2019s own motion for it.',
  'place.helper.primary': 'Orbit about',
  'place.helper.type': 'Object type',
  'place.helper.size':
    'Orbit size, semi-major axis ({unit}); for a circle, its radius',
  'place.helper.e': 'Eccentricity (0 is a circle)',
  'place.helper.direction': 'Direction',
  'place.helper.ccw': 'Counter-clockwise',
  'place.helper.cw': 'Clockwise',
  'place.helper.point': 'Place the body at',
  'place.helper.periapsis': 'The closest point (periapsis)',
  'place.helper.apoapsis': 'The farthest point (apoapsis)',
  'place.helper.bearing': 'Bearing, degrees from the right-hand direction',
  'place.helper.place': 'Place the body',
  'place.helper.precise': 'Precise placement\u2026',
  'place.helper.close': 'Done',
  'place.helper.none':
    '{primary} does not pull on a {type} in this scene\u2019s gravity model. The Mutual Gravity setting decides whether planets and asteroids pull; the helper does not change it.',
  'place.helper.softened':
    'The closest point, {periapsis} from {primary}, is inside the softening length ({softening}), where the pull grows with distance. A two-body orbit does not describe it. Choose a larger orbit.',
  'place.helper.mond':
    'This scene runs MOND, where the pull is not inverse-square. A two-body orbit does not describe it.',
  'place.helper.input':
    'Enter a size above zero and an eccentricity of at least 0 and below 1.',
  'place.helper.class.mutual': 'Each pulls the other: the orbit uses G(M+m).',
  'place.helper.class.oneway': 'Only {primary} pulls here: the orbit uses G M.',
  'place.helper.speed': 'Speed {speed} relative to {primary}. Period {period}.',
  'place.helper.placed':
    'Placed a {type} of {mass} on an orbit about {primary}.',
  'place.helper.noPrimary':
    'Nothing here can be orbited yet. Add a star or a black hole first.',
  'place.helper.field.a': 'size',
  'place.helper.field.e': 'eccentricity',
  'place.helper.field.bearing': 'bearing',
  'place.helper.badNumber':
    'Enter a number in: {fields}. Nothing can be placed until it is fixed.',
  'place.helper.perturber': 'The strongest other pull here is {by}.',
};
