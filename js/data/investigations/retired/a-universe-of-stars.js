// =============================================================================
// The steps of Spectra Tell Temperature and Gravity, retired into A Universe of Stars
// -----------------------------------------------------------------------------
// js/data/retiredInvestigations.js names the lesson that took the place of the
// retired one; this is the `retired` map of that lesson (CONTRIBUTING_CONTENT.md):
// each step the old lesson had, the step here that took its place (`to` null:
// none did), the release, and what it asked in both languages. The same four SDSS
// spectra are read here once; what the old lesson asked of gravity needs the
// spectrum of a giant, which the bundled spectra do not include, so those steps
// have no successor. It is a module of its own so that the lesson's file keeps
// the size it had.
// =============================================================================

/** A step this lesson took over from a retired lesson, and what took its place. */
const gone = (to, en, es) => ({ to, release: '3.1', was: { en, es } });

export const RETIRED = {
  'a-thermometer-and-a-scale': gone(
    'spectra-the-light-itself',
    'What temperature and gravity each do to a spectrum, and what the four SDSS spectra are.',
    'Qué hacen la temperatura y la gravedad a un espectro, y qué son los cuatro espectros del SDSS.'
  ),
  'the-deepest-balmer': gone(
    'spectra-two-features',
    'Which of the four stars has the deepest Hβ line.',
    'Cuál de las cuatro estrellas tiene la línea Hβ más profunda.'
  ),
  'read-the-depths': gone(
    'spectra-two-features',
    'Read the depth of Hβ in the A star and in the M star.',
    'Leer la profundidad de Hβ en la estrella A y en la M.'
  ),
  'the-opposite-orderings': gone(
    'spectra-name-the-star',
    'What it means that the Na D line deepens from the A star to the M star while Hβ becomes shallower.',
    'Qué significa que la línea Na D se profundice de la estrella A a la M mientras Hβ se hace más débil.'
  ),
  'what-gravity-does': gone(
    null,
    'Which of a dwarf and a giant at one temperature shows the broader lines.',
    'Cuál de una enana y una gigante a la misma temperatura muestra las líneas más anchas.'
  ),
  'the-pack-has-no-giant': gone(
    'spectra-four-is-four',
    'What the four spectra cannot show: they hold no giant to set against a dwarf.',
    'Lo que los cuatro espectros no pueden mostrar: no incluyen ninguna gigante para ponerla frente a una enana.'
  ),
  'the-peak-of-the-a-star': gone(
    'spectra-color-is-enough-here',
    'The wavelength at which the A star’s light peaks, from Wien’s law, against the first sample of the dataset.',
    'La longitud de onda en que alcanza su máximo la luz de la estrella A, según la ley de Wien, frente a la primera muestra del conjunto de datos.'
  ),
  'samples-across-the-doublet': gone(
    null,
    'How many samples the dataset keeps across the sodium doublet.',
    'Cuántas muestras guarda el conjunto de datos a través del doblete del sodio.'
  ),
  'gravity-in-numbers': gone(
    null,
    'How many powers of ten the surface gravity of a one solar mass model falls between the start of its main sequence and the tip of its giant branch.',
    'Cuántas potencias de diez cae la gravedad superficial de un modelo de una masa solar entre el comienzo de su secuencia principal y la punta de su rama de gigantes.'
  ),
  'resolved-or-not': gone(
    null,
    'Whether a spectrograph with a resolving power of 1,800 resolves the two sodium lines.',
    'Si un espectrógrafo con poder de resolución de 1.800 resuelve las dos líneas del sodio.'
  ),
};
