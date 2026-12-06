// What a giant planet's Appearance rows say about its colour, shadow and
// rings, and what a star's, white dwarf's and neutron star's rows say, in English.
// Registered by js/bodyDraw.js and js/bodyDrawSky.js, which draw them.
export const EN_GIANTS = {
  'inspector.light.nightSide':
    'The shadowed side faces away from that star (modeled).',
  'inspector.light.classColor':
    'Its color comes from its mass class: illustration.',
  'inspector.light.drawnAsGiant':
    'Drawn as a giant planet; the model holds this body as a star, and the panel counts it as one.',
  'inspector.light.ringExtent':
    'Ring edges at {inner} and {outer} planet radii, as the scenario sets them (modeled).',
  'inspector.light.ringShadow':
    'The ring shadow falls away from that star, drawn from the drawn radii: a drawing of a shadow, not a calculation of one (schematic).',
  'inspector.light.ringTilt':
    'Ring tilt, flattening and bands are illustration: no spin axis is modeled, and the rings have no mass.',
  'inspector.sky.colorEst':
    'Color follows its temperature, {teff} K, estimated from its mass (modeled).',
  'inspector.sky.colorStored':
    'Color follows its stored temperature, {teff} K (modeled).',
  'inspector.sky.colorSet':
    'Color is set by the scenario, not drawn from its temperature, {teff} K: illustration.',
  'inspector.sky.glow':
    'Glow brightness is a fixed value, not the star’s luminosity (schematic).',
  'inspector.sky.noLimb':
    'No limb darkening, spots or granulation are drawn; the soft edge of the disc is a fixed drawing.',
  'inspector.sky.order':
    'Drawn size follows the order star, white dwarf, neutron star: an order, not a scale (schematic).',
  'inspector.sky.wdColor':
    'Color follows its temperature, {teff} K, in four bands (modeled).',
  'inspector.sky.wdShape':
    'A bright disc with a thin halo and no ring tells it from a star: illustration.',
  'inspector.sky.nsShape':
    'A small disc inside a cyan ring tells it from a star; the ring is a drawing of the magnetic field, not a measurement: illustration.',
  'inspector.sky.status': 'Pulsar: {status}.',
  'inspector.sky.beam':
    'Two beams turn with simulated time and this star’s stored spin period of {period} s (modeled angle). Real spins are shown {stretch} times slower (schematic). Paused, the beams hold still.',
  'inspector.sky.beamFast':
    'Spinning too fast to follow at this speed: a fixed double cone is drawn.',
  'inspector.sky.beamStill':
    'Reduced motion is on: the beams are held at their stored starting angle.',
  'inspector.sky.rule':
    'Which neutron stars count as pulsars is a schematic rule: a stored field strength of {min} or more, or a pulsar the scenario names. The field is a unitless draw, not an emission model.',
  'inspector.pulsar.declared.yes':
    'Yes: a named pulsar, declared by the scenario',
  'inspector.pulsar.rule.yes':
    'Yes: its stored field, {field}, is at least {min} (schematic rule)',
  'inspector.pulsar.rule.no':
    'No: its stored field, {field}, is below {min} (schematic rule)',
  'inspector.pulsar.stored.yes':
    'Yes, as stored when this world was made or saved',
  'inspector.pulsar.stored.no':
    'No, as stored when this world was made or saved',
};
