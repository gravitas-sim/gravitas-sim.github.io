// Spanish for what the checks of js/data/investigations/depth/missing-mass.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // The halo holds # ± # times the visible mass. Almost all of that uncertainty is the visible mass: the speed is measured far better than the light can be turned into stars.
  o620vb:
    'El halo contiene {0} ± {1} veces la masa visible. Casi toda esa incertidumbre viene de la masa visible: la velocidad se mide mucho mejor de lo que la luz puede convertirse en estrellas.',
  // The highest ratio has to be at least as large as the lowest. Check which went in which box.
  '1gey85':
    'El cociente más alto tiene que ser al menos tan grande como el más bajo. Comprueba cuál pusiste en cada casilla.',
  // One fit is not a spread. Build a second fit that also reads FITTED, with a different core radius or disc, and read its ratio too.
  '1af2eh3':
    'Un ajuste no es una dispersión. Construye un segundo ajuste que también diga AJUSTADA, con otro radio del núcleo o del disco, y lee también su cociente.',
  // A ratio that low or that high needs a fit that is not FITTED, or a visible mass the light does not allow. Check each fit against both rules before you accept it.
  q5m0xb:
    'Un cociente tan bajo o tan alto necesita un ajuste que no diga AJUSTADA, o una masa visible que la luz no permite. Comprueba cada ajuste con las dos reglas antes de aceptarlo.',
  // Your range runs from # to #. Whatever the range, even its low end leaves the halo outweighing the visible mass: the conclusion survives the spread, and a wider range would be a reason to ask what else constrains the disc.
  '13i4aom':
    'Tu rango va de {0} a {1}. Sea cual sea el rango, incluso su extremo bajo deja al halo pesando más que la masa visible: la conclusión resiste la dispersión, y un rango más ancho sería una razón para preguntar qué más limita el disco.',
  // The measured Milky Way shows what the synthetic galaxy did: stars and gas alone miss badly, and a halo fits about ten times better. The real curve has real scatter and the fit is still not 1, so this is evidence for a halo in a simple model, not a measurement of one.
  '1sce700':
    'La Vía Láctea medida muestra lo que hizo la galaxia sintética: las estrellas y el gas solos fallan por mucho, y un halo ajusta unas diez veces mejor. La curva real tiene dispersión real y el ajuste todavía no es {0}, así que esto es evidencia de un halo en un modelo simple, no una medida de uno.',
  // In the instrument choose “best fit, stars only (no halo)” and read the reduced χ², then “best fit, with a halo” and read it again.
  '1iwt8vb':
    'En el instrumento elige «mejor ajuste, solo estrellas (sin halo)» y lee el χ² reducido, luego «mejor ajuste, con halo» y léelo otra vez.',
};

// Its numbers come from js/format.js fixed(), already in the reader's language.
export const local = true;
