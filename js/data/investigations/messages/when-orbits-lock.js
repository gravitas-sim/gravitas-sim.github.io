// Spanish for what the checks of js/data/investigations/when-orbits-lock.js say (js/i18n/messageSpeech.js).
// Keyed by the sentence with its numbers cut out; {0}, {1}, ... are its numbers from the left,
// written the Spanish way. `node tools/lesson-messages.mjs <module> --es` lists each with its English.
export default {
  h0qzel: 'Da a cada par un puesto distinto: {0}, {1} y {2}, una vez cada uno.',
  '1we0egp':
    'Vuelve a mirar la última cifra de cada fila. El par con la cifra «más cerca que el azar» más grande es el del puesto {0}, y la ejecución tiene que haberse asentado para que el orden sea estable.',
  '1xd8yku':
    'Ese es el orden que da el instrumento. La pregunta siguiente es de qué es prueba ese orden.',
  '1qphgfb':
    'El centro debería estar a pocos grados de {0}. Un valor cercano a {1} suele indicar que el ángulo se leyó con el signo cambiado.',
  '8y9zb3':
    'Una amplitud superior a {0}° es más que el círculo entero e indicaría que el ángulo había circulado.',
  g4a7mx:
    'Esa amplitud sigue creciendo: se tomó antes de que el ángulo se diera la vuelta, así que solo es una cota inferior. Deja que la ejecución siga hasta que el veredicto diga LIBRACIÓN y tómala otra vez.',
  '1hv550y':
    'El periodo de libración debería salir cerca de {0} días. Un valor mucho más corto suele indicar que el instrumento todavía da un periodo provisional a partir de una sola oscilación.',
  '1i6xvi':
    'Eso es lo que da este modelo, y conviene compararlo con la realidad: el periodo de libración de Laplace observado es de {0} días. La amplitud no es comparable: la real es de unas pocas centésimas de grado (de {1} a {2} según la fuente), porque las lunas reales están mucho más cerca del centro exacto de la resonancia que estas condiciones iniciales.',
  o3a3xu:
    'El centro debería estar cerca de {0}°. Un centro cercano a {1} significaría conjunciones en el perihelio de Plutón, lo contrario de lo que lo protege.',
  '1ywfkej':
    'Esa amplitud es solo una cota: el instrumento aún no había visto que el ángulo se diera la vuelta dos veces. Deja que la ejecución siga hasta que el veredicto diga LIBRACIÓN y tómala otra vez.',
  '1srh8ve':
    'Se esperaba una amplitud cercana a {0}°. Un valor tan grande suele indicar que se leyó el ángulo desplegado en lugar de la amplitud.',
  '5nuzho':
    'Se esperaban unos {0} años. El instrumento da días: divide entre {1}, y comprueba que has leído el periodo y no el número de ciclos de conjunción que hay a su lado.',
  '12j7y3v':
    'Esos valores se acercan a los publicados: {0}°, unos {1}° y un periodo de unos {2} años (las fuentes dan de {3} a {4}). El periodo del modelo está dentro de un {5} % de ese, y lo logra con un modelo bidimensional que parte exactamente de la resonancia {6}:{7}.',
  xicm54:
    'Ese es L{0}, el punto delantero. Patroclo está en el grupo de atrás, así que su centro debería estar cerca de {1}°, que el instrumento da como unos {2}°.',
  qgf70b:
    'Se esperaba un centro cerca de {0}°: eso es {1}° por detrás de Júpiter, que es L{2}.',
  txaux:
    'Esa amplitud se tomó antes de que el instrumento diera por hecha una libración, así que no es la oscilación que hace Patroclo. Deja que la ejecución siga y tómala otra vez.',
  '1t7f1hy':
    'Se esperaban unos {0} años ({1} años de Júpiter), frente a unos {2} teóricos. Un valor cercano a {3} indica que has leído el periodo orbital propio de Júpiter.',
  gy4nvp:
    'Esa es la órbita de renacuajo. El periodo medido está unos pocos por ciento por encima de los {0} años ({1} años de Júpiter) que da la teoría lineal para una oscilación infinitesimal, y una libración de {2}° no lo es, así que la diferencia es de esperar. La cifra que lees varía un poco con la duración de la ejecución.',
};
