// Spanish for what the checks of js/data/investigations/depth/keplers-laws.js say (js/i18n/messageSpeech.js).
// Keyed by the sentence with its numbers cut out; {0}, {1}, ... are its numbers from the left,
// written the Spanish way. `node tools/lesson-messages.mjs <module> --es` lists each with its English.
export default {
  y0dmyc: 'Un periodo debe ser positivo.',
  '15ahili':
    'Con {0} lecturas la media es {1} años, con una incertidumbre del {2}% de su valor. Escríbela como {3} ± {4} años.',
  '1y33htp':
    'La constante ponderada, {0} ± {1}, y la simple, {2}, difieren en {3} de sus incertidumbres: la misma ley, hallada de dos maneras.',
  zsvbo5:
    'Las dos constantes difieren en {0} incertidumbres. Probablemente una fila de tu tabla está mal: un periodo en días, o una distancia de otro planeta.',
};

// Its numbers come from js/format.js fixed(), already in the reader's language.
export const local = true;
