// What a star's, white dwarf's and neutron star's Appearance rows and the
// inspector's Pulsar row say, in English: colour, shape, the pulsar rule and
// the beam. Fetched on demand, the first time one of those bodies is selected
// (loadStarLook in js/bodyDrawSky.js), so no visitor pays for them at start-up.
export const EN_STARLOOK = {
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
