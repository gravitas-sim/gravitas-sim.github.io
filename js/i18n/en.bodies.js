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
};
