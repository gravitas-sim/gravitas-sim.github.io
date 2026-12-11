// Spanish for what the checks of js/data/investigations/campaign-sequence.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // Five nights: the first, third, fifth, seventh and ninth. The transit returns to the same hour of the night only every second night, and the window on each of those nights holds the 4.8 hours. The nights between hold none. Your count is the number the later steps start from.
  '1mcdyyf':
    'Cinco noches: la primera, la tercera, la quinta, la séptima y la novena. El tránsito vuelve a la misma hora de la noche solo cada dos noches, y la ventana de cada una de esas noches contiene las {0} horas. Las noches intermedias no contienen ninguna. Tu recuento es el número del que parten los pasos siguientes.',
  // A night on your list has no transit in its window. A transit comes every 2 days and the nights are a day apart: place the first transit at 1.0 hour after midnight on night 1, then add 2 days at a time.
  neknn3:
    'En una noche de tu lista no hay ningún tránsito en su ventana. Un tránsito llega cada {0} días y las noches están separadas un día: coloca el primer tránsito a {1} hora después de medianoche en la noche {2}, y luego suma {3} días cada vez.',
  // A night with a whole transit is missing from your list. Add 2 days at a time to the first transit and check each night’s window in the panel against the 4.8 hours.
  '16ggq8p':
    'Falta en tu lista una noche con un tránsito entero. Suma {0} días cada vez al primer tránsito y comprueba la ventana de cada noche en el panel frente a las {1} horas.',
  // A count of clear nights is a whole number from 0 to 5: you listed five nights, so no draw can leave more than five clear.
  '1052y6':
    'Un recuento de noches despejadas es un número entero de {0} a {1}: anotaste cinco noches, así que ningún sorteo puede dejar más de cinco despejadas.',
  // Ten draws, counts from 2 to 5, and a mean of 3.1. Every draw is the same weather with a different roll: the count of clear transit nights is not one number but a spread, and the next step compares its middle with the plan.
  ncw3zz:
    'Diez sorteos, con recuentos de {0} a {1} y una media de {2}. Cada sorteo es el mismo tiempo con una tirada distinta: el recuento de noches de tránsito despejadas no es un número sino una dispersión, y el paso siguiente compara su centro con el plan.',
  // Check draw # again: set Weather draw to #, and count only the nights you listed whose visits were made, not lost to weather.
  eqo8em:
    'Vuelve a comprobar el sorteo {0}: pon el Sorteo del tiempo en {1} y cuenta solo las noches de tu lista cuyas visitas se hicieron, no las perdidas por el tiempo.',
  // At 0.9 the counts run from 0 to 5, where at 0.5 they ran from 2 to 5, and the mean of ten draws is 2.9, still close to 3. Clumped weather widens the spread of the count and leaves its middle where it was.
  '93p9ww':
    'Con {0} los recuentos van de {1} a {2}, mientras que con {3} iban de {4} a {5}, y la media de diez sorteos es {6}, todavía cercana a {7}. El tiempo en rachas ensancha la dispersión del recuento y deja su centro donde estaba.',
  // Set Weather persistence to 0.9, leave the rest, and count the clear nights among the nights you listed at each draw from 0 to 9. Then take the lowest, the highest and the mean.
  '1xxazgj':
    'Pon la Persistencia del tiempo en {0}, deja lo demás y cuenta las noches despejadas entre las de tu lista en cada sorteo de {1} a {2}. Luego toma el más bajo, el más alto y la media.',
};
