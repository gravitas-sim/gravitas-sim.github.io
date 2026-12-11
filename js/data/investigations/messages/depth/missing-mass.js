// Spanish for what the checks of js/data/investigations/depth/missing-mass.js say (js/i18n/messageSpeech.js).
// Keyed by the sentence with its numbers cut out; {0}, {1}, ... are its numbers from the left,
// written the Spanish way. `node tools/lesson-messages.mjs <module> --es` lists each with its English.
export default {
  o620vb:
    'El halo contiene {0} ± {1} veces la masa visible. Casi toda esa incertidumbre viene de la masa visible: la velocidad se mide mucho mejor de lo que la luz puede convertirse en estrellas.',
  '1gey85':
    'El cociente más alto tiene que ser al menos tan grande como el más bajo. Comprueba cuál pusiste en cada casilla.',
  '1af2eh3':
    'Un ajuste no es una dispersión. Construye un segundo ajuste que también diga AJUSTADA, con otro radio del núcleo o del disco, y lee también su cociente.',
  q5m0xb:
    'Un cociente tan bajo o tan alto necesita un ajuste que no diga AJUSTADA, o una masa visible que la luz no permite. Comprueba cada ajuste con las dos reglas antes de aceptarlo.',
  '13i4aom':
    'Tu rango va de {0} a {1}. Sea cual sea el rango, incluso su extremo bajo deja al halo pesando más que la masa visible: la conclusión resiste la dispersión, y un rango más ancho sería una razón para preguntar qué más limita el disco.',
  '1sce700':
    'La Vía Láctea medida muestra lo que hizo la galaxia sintética: las estrellas y el gas solos fallan por mucho, y un halo ajusta unas diez veces mejor. La curva real tiene dispersión real y el ajuste todavía no es {0}, así que esto es evidencia de un halo en un modelo simple, no una medida de uno.',
  '1iwt8vb':
    'En el instrumento elige «mejor ajuste, solo estrellas (sin halo)» y lee el χ² reducido, luego «mejor ajuste, con halo» y léelo otra vez.',
};

// Its numbers come from js/format.js fixed(), already in the reader's language.
export const local = true;
