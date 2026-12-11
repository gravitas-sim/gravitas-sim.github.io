// Spanish for what the checks of js/data/investigations/binary-star-planets.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // The run should reach a full twenty periods. If it stopped early, the planet left — check the starting radius is 0.15.
  '1quoqmg':
    'La ejecución debería llegar a veinte periodos completos. Si se detuvo antes, el planeta se fue: comprueba que el radio inicial es {0}.',
  // That is much further out than this configuration goes. Check you are reading the row in binary separations rather than AU.
  '1rcah2m':
    'Eso está mucho más lejos de lo que llega esta configuración. Comprueba que lees la fila en separaciones binarias y no en UA.',
  // A quiet run: never much more than half a separation out, never near the other star, and energy conserved to a couple of parts in a million.
  mcjtsy:
    'Una ejecución tranquila: nunca mucho más de media separación hacia fuera, nunca cerca de la otra estrella, y con la energía conservada hasta un par de partes por millón.',
  // A full twenty periods means it did not leave. Check the starting radius really is 0.30 — the panel shows the value it used.
  '4q2lva':
    'Veinte periodos completos significa que no se fue. Comprueba que el radio inicial es de verdad {0}: el panel muestra el valor que usó.',
  // A few binary periods, and one close pass with the companion was enough to do it.
  '137pu8k':
    'Unos pocos periodos binarios, y un solo encuentro cercano con la compañera bastó para lograrlo.',
  // The survivor has to be inside the loss, or the two columns have been read the wrong way round.
  m2dg7o:
    'El superviviente tiene que quedar dentro de la pérdida, o las dos columnas se han leído al revés.',
  // Your last survivor is outside the published boundary of 0.177 — which the paper allows for, and which is the next question.
  ysu9kt:
    'Tu último superviviente está fuera del límite publicado de {0}, algo que el artículo admite y que es la pregunta siguiente.',
  // The change of outcome sits between your two figures. Where exactly, this sweep does not say.
  t4gvb0:
    'El cambio de resultado está entre tus dos cifras. Dónde exactamente, este barrido no lo dice.',
  // That is above the screen, so the panel would have refused to report an outcome. Check you are reading the run at step 1.0 with the planet at 0.25.
  ej2cva:
    'Eso queda por encima del filtro, así que el panel se habría negado a dar un resultado. Comprueba que lees la ejecución en el paso {0} con el planeta en {1}.',
  // Both runs conserve energy to under two parts in a million — and that is exactly what makes this case worth the trouble.
  qdoxk3:
    'Las dos ejecuciones conservan la energía con menos de dos partes por millón de error, y eso es justo lo que hace que este caso valga la pena.',
  // This configuration should record no close encounters at all. Check the starting radius is 2.0 and not something smaller.
  p6g2e4:
    'Esta configuración no debería registrar ningún encuentro cercano. Comprueba que el radio inicial es {0} y no algo menor.',
  // Ejected in a few binary periods without ever coming near a star, and with the energy conserved to seven parts in a million. Nothing about this run is numerical.
  '1eo2ffe':
    'Expulsado en unos pocos periodos binarios sin acercarse nunca a una estrella, y con la energía conservada hasta siete partes por millón. Nada de esta ejecución es numérico.',
};
