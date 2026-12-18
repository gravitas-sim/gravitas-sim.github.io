// Spanish for what the checks of js/data/investigations/depth/signal-noise-and-exposure.js say (js/i18n/messageSpeech.js).
// Keyed by the sentence with its numbers cut out; {0}, {1}, ... are its numbers from the left,
// written the Spanish way. `node tools/lesson-messages.mjs <module> --es` lists each with its English.
export default {
  '1821e5x':
    'Dos de tus lecturas son iguales, así que dos de tus pares dieron la misma parte. Fija tres pares distintos y toma la parte de cada uno. Puedes intentarlo de nuevo.',
  wokaza:
    'Tus pares llegan a los dos lados: donde el ruido de lectura es más de la mitad del ruido al cuadrado, el par está limitado por la lectura, y donde es una parte pequeña otro término es mayor. El cambio está entre tus pares.',
  j6nnh0:
    'Ninguno de tus tres pares tiene el ruido de lectura como más de la mitad del ruido al cuadrado, así que ninguno muestra una medida limitada por la lectura. Toma uno con pocos electrones: una estrella más débil o una exposición más corta. Puedes intentarlo de nuevo.',
  '1s86vu3':
    'Ninguno de tus tres pares tiene el ruido de lectura como una parte pequeña ({0} por ciento o menos), así que ninguno muestra dónde deja de ser el término mayor. Toma uno con más electrones: una estrella más brillante o una exposición más larga. Puedes intentarlo de nuevo.',
  '1f2pkgf':
    'Una parte del ruido al cuadrado está por encima de {0} y por debajo de {1} por ciento: el ruido de lectura, la estrella y el cielo aportan cada uno algo. Vuelve a leer la parte de cada par. Puedes intentarlo de nuevo.',
};
