// The overlay list, the views and the Roche and Hill rings, in English
// (js/overlayRegistry.js, js/overlayList.js, js/overlayRings.js). Fetched when
// the rail's Overlays list is first opened or a ring is first asked for.
export const EN_OVERLAYVIEWS = {
  'overlay.title': 'Overlays',
  'overlay.views': 'Views',
  'overlay.views.label':
    'Choose a view: a set of overlays switched on together',
  'overlay.view.quiet': 'Quiet',
  'overlay.view.explore': 'Explore',
  'overlay.view.measure': 'Measure',
  'overlay.view.forces': 'Forces',
  'overlay.view.orbits': 'Orbits',
  'overlay.view.custom': 'Custom',
  'overlay.view.current': 'View: {name}',
  'overlay.view.said': 'View: {name}.',
  'drawing.label': 'Choose how bodies are drawn: automatic, schematic or rich',
  'drawing.style.auto': 'Auto',
  'drawing.style.schematic': 'Schematic',
  'drawing.style.rich': 'Rich',
  'drawing.name.auto': 'automatic',
  'drawing.name.schematic': 'schematic',
  'drawing.name.rich': 'rich',
  'drawing.why.choice': 'your choice',
  'drawing.why.auto': 'automatic',
  'drawing.why.pin': 'set by this investigation',
  'drawing.why.device': "limited by this device's quality setting",
  'drawing.now': 'Drawing: {name}, {why}.',
  'drawing.after':
    'Your choice, {name}, comes back when the investigation closes.',
  'drawing.said': 'Drawing: {name}, {why}.',
  'overlay.list.label': 'Every overlay, with its state',
  'overlay.whatIs': 'What is this?',
  'overlay.whatIs.label': 'What is this? {name}',
  'overlay.where': 'Detail: {place}',
  'overlay.perBody': 'Drawn for the selected body.',
  'overlay.state.on': 'On',
  'overlay.state.off': 'Off',
  'overlay.state.unavailable': 'Unavailable: {why}',
  'overlay.why.unknown': 'not in this version',
  'overlay.why.select': 'select a body first',
  'overlay.why.star': 'select a star',
  'overlay.why.inspector': 'open the inspector for the selected body',
  'overlay.why.lagrange': 'only in the Lagrange point lab',

  'overlay.name.names': 'Body names',
  'overlay.name.trails': 'Trails',
  'overlay.name.scale_bar': 'Scale bar',
  'overlay.name.clock': 'Elapsed time',
  'overlay.name.ruler': 'Ruler',
  'overlay.name.protractor': 'Protractor',
  'overlay.name.stopwatch': 'Stopwatch',
  'overlay.name.velocity': 'Velocity arrows',
  'overlay.name.acceleration': 'Acceleration arrows',
  'overlay.name.potential_well': 'Potential well',
  'overlay.name.orbit_geometry': 'Orbit geometry',
  'overlay.name.habitable_zone': 'Habitable zone',
  'overlay.name.swept_area': 'Swept areas',
  'overlay.name.barycenter': 'Barycenter marker',
  'overlay.name.lagrange': 'Lagrange points',
  'overlay.name.roche': 'Roche limits',
  'overlay.name.hill': 'Hill sphere',
  'overlay.name.grid': 'Grid',

  'overlay.meaning.names':
    'The name of each body, or its mass where it has no name. In a crowded scene only the selected body and the heaviest are named.',
  'overlay.meaning.trails':
    'The path each body has just followed. A trail covers a stated stretch of simulated time, not a number of steps.',
  'overlay.meaning.scale_bar':
    'A line of known length in AU or km at the zoom you are looking at. Body sizes are not drawn to this scale.',
  'overlay.meaning.clock':
    'How much simulated time has passed since the scene was set up, not time on your clock.',
  'overlay.meaning.ruler':
    'A line you drag between two points; it reads the distance between them in the units you chose.',
  'overlay.meaning.protractor':
    'Two arms you drag from a vertex; it reads the angle between them, 0 to 180 degrees.',
  'overlay.meaning.stopwatch':
    'Times the simulation clock, not yours. It can latch onto the selected body’s closest approaches to time one orbit.',
  'overlay.meaning.velocity':
    'An arrow from the selected body showing which way it moves and how fast. Longer is faster, on one scale for the whole scene.',
  'overlay.meaning.acceleration':
    'An arrow from the selected body showing the pull on it right now, with each source’s share. Velocity is not force: the two can point different ways.',
  'overlay.meaning.potential_well':
    'A shading of the gravitational field the bodies sit in: deeper where the pull is stronger. It is drawn under everything else.',
  'overlay.meaning.orbit_geometry':
    'The ellipse the selected body would follow about its primary if only that primary pulled on it, with its closest and farthest points and foci. Other pulls bend the real path away from it.',
  'overlay.meaning.habitable_zone':
    'For a star: the range of distances where a rocky planet with a suitable atmosphere could hold liquid water. Where to look, not a finding that anything is habitable.',
  'overlay.meaning.swept_area':
    'Equal-time wedges of the selected body’s orbit, to compare the areas it sweeps out. Set up in the inspector.',
  'overlay.meaning.barycenter':
    'The mass-weighted mean position of the bodies you choose. Nothing is there; it is where the system balances.',
  'overlay.meaning.lagrange':
    'The five points where a small body can hold its place relative to two large ones. Drawn in the Lagrange point lab.',
  'overlay.meaning.roche':
    'Rings about the primary at the Roche limit of the selected body: a rigid body of that size and density would be pulled apart inside the smaller ring, a fluid one inside the larger. It assumes a point-mass primary and two bodies, and needs the body’s real radius.',
  'overlay.meaning.hill':
    'A ring about the selected body at its Hill radius, the distance within which its own pull wins over its primary’s. It assumes a point-mass primary and two bodies, at the current separation.',
  'overlay.meaning.grid':
    'Lines at a round number of AU, labeled, drawn under the bodies. The spacing follows the scale bar’s steps as you zoom.',

  'overlay.where.settings': 'Settings, Visuals',
  'overlay.where.rail': 'Rail, Tools',
  'overlay.where.inspector': 'Inspector, overlay rows',
  'overlay.where.readout': 'Rail, View',
  'overlay.where.lab': 'The Lagrange point lab',
  'overlay.where.list': 'This list',

  'overlay.ring.rigid': 'Roche limit, rigid body',
  'overlay.ring.fluid': 'Roche limit, fluid body',
  'overlay.ring.hill': 'Hill sphere',
  'overlay.ring.drawn': '{name}: {value}',
  'overlay.ring.softened':
    '{name}: {value}. Point-mass value; this model softens gravity inside {length}, so nothing special happens at this radius here.',
  'overlay.ring.mond':
    '{name}: not drawn. Under MOND the point-mass value does not apply.',
  'overlay.ring.noPrimary': '{name}: not drawn. This body has no primary.',
  'overlay.ring.noRadius':
    '{name}: not drawn. This body has only a model radius, not a physical one.',
  'overlay.ring.unavailable': '{name}: not available for this pair.',
  'overlay.ring.label.rigid':
    'Roche limit, rigid body (point-mass primary, two bodies)',
  'overlay.ring.label.fluid':
    'Roche limit, fluid body (point-mass primary, two bodies)',
  'overlay.ring.label.hill': 'Hill sphere (point-mass primary, two bodies)',
};
