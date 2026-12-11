// Spanish for what the checks of js/data/investigations/when-orbits-lock.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // Give each pair a different rank: 1, 2 and 3, once each.
  h0qzel: 'Da a cada par un puesto distinto: {0}, {1} y {2}, una vez cada uno.',
  // Look at the last figure in each row again. The pair with the largest "closer than chance" figure is 1, and the run has to have settled before the order is steady.
  '1we0egp':
    'Vuelve a mirar la última cifra de cada fila. El par con la cifra «más cerca que el azar» más grande es el del puesto {0}, y la ejecución tiene que haberse asentado para que el orden sea estable.',
  // That is the order the instrument gives. The next question is what the order is evidence of.
  '1xd8yku':
    'Ese es el orden que da el instrumento. La pregunta siguiente es de qué es prueba ese orden.',
  // The center should be within a few degrees of 180. A value near 0 usually means the angle was read with a sign reversed.
  '1qphgfb':
    'El centro debería estar a pocos grados de {0}. Un valor cercano a {1} suele indicar que el ángulo se leyó con el signo cambiado.',
  // An amplitude above 180° is more than the whole circle and would mean the angle had circulated.
  '8y9zb3':
    'Una amplitud superior a {0}° es más que el círculo entero e indicaría que el ángulo había circulado.',
  // That amplitude is still growing: it was taken before the angle had turned back, so it is only a lower bound. Let the run go on until the verdict reads LIBRATION and take it again.
  g4a7mx:
    'Esa amplitud sigue creciendo: se tomó antes de que el ángulo se diera la vuelta, así que solo es una cota inferior. Deja que la ejecución siga hasta que el veredicto diga LIBRACIÓN y tómala otra vez.',
  // The libration period should come out near 2,100 days. A much shorter value usually means the instrument is still reporting a provisional period from a single swing.
  '1hv550y':
    'El periodo de libración debería salir cerca de {0} días. Un valor mucho más corto suele indicar que el instrumento todavía da un periodo provisional a partir de una sola oscilación.',
  // That is what this model gives, and it is worth comparing with the real thing: the observed Laplace libration period is 2,071 days. The amplitude is not comparable — the real one is a few hundredths of a degree (0.03 to 0.06 depending on the source), because the real moons sit far closer to the exact center of the resonance than these starting conditions do.
  '1i6xvi':
    'Eso es lo que da este modelo, y conviene compararlo con la realidad: el periodo de libración de Laplace observado es de {0} días. La amplitud no es comparable: la real es de unas pocas centésimas de grado (de {1} a {2} según la fuente), porque las lunas reales están mucho más cerca del centro exacto de la resonancia que estas condiciones iniciales.',
  // The center should be close to 180°. A center near 0 would mean conjunctions at Pluto’s perihelion, which is the opposite of what protects it.
  o3a3xu:
    'El centro debería estar cerca de {0}°. Un centro cercano a {1} significaría conjunciones en el perihelio de Plutón, lo contrario de lo que lo protege.',
  // That amplitude is only a bound: the instrument had not yet seen the angle turn back twice. Let the run go on until the verdict reads LIBRATION and take it again.
  '1ywfkej':
    'Esa amplitud es solo una cota: el instrumento aún no había visto que el ángulo se diera la vuelta dos veces. Deja que la ejecución siga hasta que el veredicto diga LIBRACIÓN y tómala otra vez.',
  // Expected an amplitude near 80°. A value this large usually means the unwrapped angle was read instead of the amplitude.
  '1srh8ve':
    'Se esperaba una amplitud cercana a {0}°. Un valor tan grande suele indicar que se leyó el ángulo desplegado en lugar de la amplitud.',
  // Expected about 19,600 years. The instrument gives days: divide by 365.25, and check you have read the period and not the number of conjunction cycles beside it.
  '5nuzho':
    'Se esperaban unos {0} años. El instrumento da días: divide entre {1}, y comprueba que has leído el periodo y no el número de ciclos de conjunción que hay a su lado.',
  // Those are close to the published values: 180°, about 82°, and a period of about 20,000 years (sources give 19,900 to 20,000). The model’s period is within about 2% of that, and it does it with a two-dimensional model that starts exactly on the 3:2.
  '12j7y3v':
    'Esos valores se acercan a los publicados: {0}°, unos {1}° y un periodo de unos {2} años (las fuentes dan de {3} a {4}). El periodo del modelo está dentro de un {5} % de ese, y lo logra con un modelo bidimensional que parte exactamente de la resonancia {6}:{7}.',
  // That is L4, the leading point. Patroclus is in the trailing camp, so its center should be near −60°, which the instrument reports as about 296°.
  xicm54:
    'Ese es L{0}, el punto delantero. Patroclo está en el grupo de atrás, así que su centro debería estar cerca de {1}°, que el instrumento da como unos {2}°.',
  // Expected a center near 296° — that is 60° behind Jupiter, which is L5.
  qgf70b:
    'Se esperaba un centro cerca de {0}°: eso es {1}° por detrás de Júpiter, que es L{2}.',
  // That amplitude was taken before the instrument had committed to a libration, so it is not the swing Patroclus makes. Let the run go on and take it again.
  txaux:
    'Esa amplitud se tomó antes de que el instrumento diera por hecha una libración, así que no es la oscilación que hace Patroclo. Deja que la ejecución siga y tómala otra vez.',
  // Expected about 154 years (13 Jupiter years), against a theoretical 148. A value near 12 means you have read Jupiter’s own orbital period instead.
  '1t7f1hy':
    'Se esperaban unos {0} años ({1} años de Júpiter), frente a unos {2} teóricos. Un valor cercano a {3} indica que has leído el periodo orbital propio de Júpiter.',
  // That is the tadpole. The measured period is a few percent above the 148 years (12.47 Jupiter years) that the linear theory gives for a vanishingly small swing, and a 24° libration is not one, so the gap is expected. The figure you read moves a little with the length of the run.
  gy4nvp:
    'Esa es la órbita de renacuajo. El periodo medido está unos pocos por ciento por encima de los {0} años ({1} años de Júpiter) que da la teoría lineal para una oscilación infinitesimal, y una libración de {2}° no lo es, así que la diferencia es de esperar. La cifra que lees varía un poco con la duración de la ejecución.',
};
