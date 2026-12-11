// Spanish for what the checks of js/data/investigations/depth/keplers-laws.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // A period must be positive.
  y0dmyc: 'Un periodo debe ser positivo.',
  // From # readings the mean is # yr, uncertain by #% of itself. Quote it as # ± # yr.
  '15ahili':
    'Con {0} lecturas la media es {1} años, con una incertidumbre del {2}% de su valor. Escríbela como {3} ± {4} años.',
  // The weighted constant, # ± #, and the plain one, #, differ by # of its uncertainties: the same law, found two ways.
  '1y33htp':
    'La constante ponderada, {0} ± {1}, y la simple, {2}, difieren en {3} de sus incertidumbres: la misma ley, hallada de dos maneras.',
  // The two constants differ by # uncertainties. One row of your table is probably wrong: a period in days, or a distance from another planet.
  zsvbo5:
    'Las dos constantes difieren en {0} incertidumbres. Probablemente una fila de tu tabla está mal: un periodo en días, o una distancia de otro planeta.',
};

// Its numbers come from js/format.js fixed(), already in the reader's language.
export const local = true;
