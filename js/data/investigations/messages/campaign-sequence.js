// Spanish for what the checks of js/data/investigations/campaign-sequence.js say (js/i18n/messageSpeech.js).
// Keyed by the sentence with its numbers cut out; {0}, {1}, ... are its numbers from the left,
// written the Spanish way. `node tools/lesson-messages.mjs <module> --es` lists each with its English.
export default {
  '1mcdyyf':
    'Cinco noches: la primera, la tercera, la quinta, la séptima y la novena. El tránsito vuelve a la misma hora de la noche solo cada dos noches, y la ventana de cada una de esas noches contiene las {0} horas. Las noches intermedias no contienen ninguna. Tu recuento es el número del que parten los pasos siguientes.',
  neknn3:
    'En una noche de tu lista no hay ningún tránsito en su ventana. Un tránsito llega cada {0} días y las noches están separadas un día: coloca el primer tránsito a {1} hora después de medianoche en la noche {2}, y luego suma {3} días cada vez.',
  '16ggq8p':
    'Falta en tu lista una noche con un tránsito entero. Suma {0} días cada vez al primer tránsito y comprueba la ventana de cada noche en el panel frente a las {1} horas.',
  '1052y6':
    'Un recuento de noches despejadas es un número entero de {0} a {1}: anotaste cinco noches, así que ningún sorteo puede dejar más de cinco despejadas.',
  ncw3zz:
    'Diez sorteos, con recuentos de {0} a {1} y una media de {2}. Cada sorteo es el mismo tiempo con una tirada distinta: el recuento de noches de tránsito despejadas no es un número sino una dispersión, y el paso siguiente compara su centro con el plan.',
  eqo8em:
    'Vuelve a comprobar el sorteo {0}: pon el Sorteo del tiempo en {1} y cuenta solo las noches de tu lista cuyas visitas se hicieron, no las perdidas por el tiempo.',
  '93p9ww':
    'Con {0} los recuentos van de {1} a {2}, mientras que con {3} iban de {4} a {5}, y la media de diez sorteos es {6}, todavía cercana a {7}. El tiempo en rachas ensancha la dispersión del recuento y deja su centro donde estaba.',
  '1xxazgj':
    'Pon la Persistencia del tiempo en {0}, deja lo demás y cuenta las noches despejadas entre las de tu lista en cada sorteo de {1} a {2}. Luego toma el más bajo, el más alto y la media.',
};
