// =============================================================================
// The words of a retired investigation id (js/data/retiredInvestigations.js)
// -----------------------------------------------------------------------------
// `{ old-id: { title, summary, thumbnail? } }`, title and summary each `{ en, es }`:
// the title the lesson had, the line the Library and its teaching page say
// instead of a summary, and the card picture it kept. Loaded by the line a student or instructor is shown and by the
// Library and teaching-page builds, never by the lesson route itself.
// =============================================================================

export const RETIRED_INVESTIGATION_WORDS = {
  'populations-i-and-ii': {
    thumbnail: 'images/investigations/populations-i-and-ii.webp',
    title: { en: 'Populations I and II', es: 'Poblaciones I y II' },
    summary: {
      en: 'This investigation moved into Two Clusters, Two Ages, which now teaches what a metallicity of minus a half means, what a different assumed metallicity does to a cluster’s age and distance, and which stars are left in a population twelve billion years old.',
      es: 'Esta investigación pasó a Dos cúmulos, dos edades, que ahora enseña qué significa una metalicidad de menos un medio, qué hace una metalicidad supuesta distinta a la edad y la distancia de un cúmulo, y qué estrellas quedan en una población de doce mil millones de años.',
    },
  },
  'reading-the-hr-diagram': {
    thumbnail: 'images/investigations/reading-the-hr-diagram.webp',
    title: { en: 'Reading the HR Diagram', es: 'Leer el diagrama HR' },
    summary: {
      en: 'This investigation moved into Two Clusters, Two Ages, which now asks which way the distance moves a cluster’s stars before the student fits it, and which asks about binary stars before it shows what they do. The regions of the diagram and the hot, faint star are taught in A Universe of Stars.',
      es: 'Esta investigación pasó a Dos cúmulos, dos edades, que ahora pregunta en qué sentido la distancia mueve las estrellas de un cúmulo antes de que el estudiante lo ajuste, y que pregunta por las estrellas binarias antes de mostrar qué hacen. Las regiones del diagrama y la estrella caliente y débil se enseñan en Un universo de estrellas.',
    },
  },
  'a-stars-life-in-numbers': {
    thumbnail: 'images/investigations/a-stars-life-in-numbers.webp',
    title: {
      en: 'A Star’s Life in Numbers',
      es: 'La vida de una estrella en números',
    },
    summary: {
      en: 'This investigation moved into Lives of Stars, which reads the lifetimes of a one and a twenty solar mass star once, and now has deeper steps for how the lifetime falls with mass and for a cluster’s turnoff as a clock.',
      es: 'Esta investigación pasó a Vidas de las estrellas, que lee una sola vez las vidas de una estrella de una y otra de veinte masas solares, y ahora tiene pasos más a fondo sobre cómo cae la vida con la masa y sobre el punto de giro de un cúmulo como reloj.',
    },
  },
  'spectra-tell-temperature-and-gravity': {
    thumbnail:
      'images/investigations/spectra-tell-temperature-and-gravity.webp',
    title: {
      en: 'Spectra Tell Temperature and Gravity',
      es: 'Los espectros dicen temperatura y gravedad',
    },
    summary: {
      en: 'This investigation moved into A Universe of Stars, which reads the same four SDSS spectra. No investigation shows how gravity broadens a line, because that needs the spectrum of a giant, which the bundled spectra do not include.',
      es: 'Esta investigación pasó a Un universo de estrellas, que lee los mismos cuatro espectros del SDSS. Ninguna investigación muestra cómo la gravedad ensancha una línea, porque eso exige el espectro de una gigante, que los espectros incluidos no tienen.',
    },
  },
};
