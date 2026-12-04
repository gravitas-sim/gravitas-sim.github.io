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
};
