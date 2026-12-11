// Spanish for what the checks of js/data/investigations/inside-a-star.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // 76 g/cm³ and 11.8 million kelvin. The real center is denser and hotter, about 150 g/cm³ and 15.7 million kelvin, because the real Sun is more concentrated than n = 3. The model gets the order of magnitude, from the weight alone.
  '113nr88':
    '{0} g/cm³ y {1} millones de kelvin. El centro real es más denso y más caliente, de unos {2} g/cm³ y {3} millones de kelvin, porque el Sol real está más concentrado que un modelo con n = {4}. El modelo acierta el orden de magnitud, solo a partir del peso.',
  // Set “Polytropic index n” to 3, the mass to 1 and the radius to 1, then read “Central density” and “Central temperature, in millions of kelvin”.
  '1ddzr6u':
    'Pon «Índice politrópico n» en {0}, la masa en {1} y el radio en {2}, y lee «Densidad central» y «Temperatura central, en millones de kelvin».',
  // Half the mass lies inside 28 percent of the radius, which is only 2 percent of the volume. A star like this is mostly a dense center with a long, thin outside.
  '17ztd69':
    'La mitad de la masa está dentro del {0} por ciento del radio, que es solo el {1} por ciento del volumen. Una estrella así es sobre todo un centro denso con un exterior largo y delgado.',
  // Keep n = 3, mass 1 and radius 1, and read “Radius holding half the mass” and “Central density divided by the mean density”.
  knqhjz:
    'Mantén n = {0}, masa {1} y radio {2}, y lee «Radio que contiene la mitad de la masa» y «Densidad central dividida por la densidad media».',
  // Masses, radii and temperatures are positive numbers.
  s5duk9: 'Las masas, los radios y las temperaturas son números positivos.',
  // Row # has a mass or a radius that is not where the sliders were when you took its temperature. Type the settings you used, or take the reading again.
  dzl8n3:
    'La fila {0} tiene una masa o un radio que no es el que marcaban los deslizadores cuando tomaste su temperatura. Escribe los ajustes que usaste o vuelve a tomar la lectura.',
  // Keep the polytropic index at 3 for all four settings, so that only the mass and the radius change.
  d5kxl9:
    'Mantén el índice politrópico en {0} en los cuatro ajustes, para que solo cambien la masa y el radio.',
  // The temperature in row # does not belong to the mass and radius beside it. Set the sliders to that mass and radius, read “Central temperature, in millions of kelvin”, and enter it again.
  '9f4er3':
    'La temperatura de la fila {0} no corresponde a la masa y el radio que tiene al lado. Pon los deslizadores en esa masa y ese radio, lee «Temperatura central, en millones de kelvin» y escríbela de nuevo.',
  // Between rows # and # you changed both the mass and the radius, so nothing says which of them moved the temperature. Change one slider at a time.
  '1krb81f':
    'Entre las filas {0} y {1} cambiaste a la vez la masa y el radio, así que nada dice cuál de los dos movió la temperatura. Cambia un deslizador cada vez.',
  // Rows # and # are the same setting. Move the mass or the radius between them.
  '2uzd3m':
    'Las filas {0} y {1} son el mismo ajuste. Mueve la masa o el radio entre ellas.',
  // All your changes moved the same slider. Move the other one too, so that your readings can say how the temperature follows each.
  odrbf1:
    'Todos tus cambios movieron el mismo deslizador. Mueve también el otro, para que tus lecturas puedan decir cómo sigue la temperatura a cada uno.',
  // Spread the masses over a factor of two or more, and the radii as well: a narrower range hides the law inside the rounding.
  oixi0:
    'Reparte las masas en un factor de dos o más, y los radios también: un rango más estrecho esconde la ley dentro del redondeo.',
  // Four settings, one slider moved at a time, each temperature read where you said. The next step asks what law they follow.
  '1lcqm4i':
    'Cuatro ajustes, un deslizador movido cada vez, cada temperatura leída donde dijiste. El paso siguiente pregunta qué ley siguen.',
  // The temperature goes as M ÷ R: more weight raises it, and a smaller star, with the same weight closer in, raises it by the same factor. It is the law the model satisfies, not one you were told.
  jos9cn:
    'La temperatura va como M ÷ R: más peso la sube, y una estrella más pequeña, con el mismo peso más cerca del centro, la sube en el mismo factor. Es la ley que cumple el modelo, no una que te hayan dado.',
  // The mass exponent fits, but the radius exponent has the wrong sign: in your rows, a smaller radius gave a hotter center. Divide the temperatures the other way round.
  '1484d2d':
    'El exponente de la masa encaja, pero el del radio tiene el signo equivocado: en tus filas, un radio menor dio un centro más caliente. Divide las temperaturas al revés.',
  // Pick two of your rows where only the mass moved and take log(T₂ ÷ T₁) ÷ log(M₂ ÷ M₁); then two where only the radius moved and take log(T₂ ÷ T₁) ÷ log(R₂ ÷ R₁).
  '1ywap4d':
    'Elige dos de tus filas donde solo se movió la masa y calcula log(T₂ ÷ T₁) ÷ log(M₂ ÷ M₁); luego dos donde solo se movió el radio y calcula log(T₂ ÷ T₁) ÷ log(R₂ ÷ R₁).',
  // The center is only 6 times denser than the average, against 54 for the Sun model, and 6.7 million kelvin, cooler than the Sun’s because the star is lighter for its size. A red dwarf’s fusion is slow, and the star is almost uniformly mixed.
  c7rssv:
    'El centro es solo {0} veces más denso que la media, frente a {1} del modelo del Sol, y su temperatura es de {2} millones de kelvin, menor que la del Sol porque la estrella es más ligera para su tamaño. La fusión de una enana roja es lenta, y la estrella está casi uniformemente mezclada.',
  // The instrument opens on the red dwarf, n = 3/2, mass 0.2 and radius 0.22 (the preset “A red dwarf as n = 3/2” sets it again). Read “Central temperature, in millions of kelvin” and “Central density divided by the mean density”.
  '1joh58l':
    'El instrumento se abre con la enana roja, n = {0}/{1}, masa {2} y radio {3} (el preajuste «Una enana roja como n = {4}/{5}» lo vuelve a poner). Lee «Temperatura central, en millones de kelvin» y «Densidad central dividida por la densidad media».',
  // 1.00 and 0.79, the cube root of one half. A real star lies between this and the most concentrated models, and the index n says where: a higher n holds more of the mass near the center.
  cfkqnp:
    '{0} y {1}, la raíz cúbica de un medio. Una estrella real está entre esto y los modelos más concentrados, y el índice n dice dónde: un n mayor guarda más masa cerca del centro.',
  // The instrument opens on n = 0, mass 1 and radius 1 (the preset “Uniform density, n = 0” sets it again). Read “Central density divided by the mean density” and “Radius holding half the mass”.
  r6dm0d:
    'El instrumento se abre con n = {0}, masa {1} y radio {2} (el preajuste «Densidad uniforme, n = {3}» lo vuelve a poner). Lee «Densidad central dividida por la densidad media» y «Radio que contiene la mitad de la masa».',
};
