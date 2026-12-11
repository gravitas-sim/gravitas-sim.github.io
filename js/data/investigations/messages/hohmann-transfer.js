// Spanish for what the checks of js/data/investigations/hohmann-transfer.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // That is not the speed at the top of the arc. Read “Its speed now” in the readout while the run is stopped, in km/s.
  '9v95dt':
    'Esa no es la velocidad en lo alto del arco. Lee «Su velocidad ahora» en la lectura mientras la simulación está detenida, en km/s.',
  // Both numbers, in AU. The readout gives them as “top of its current arc” and “bottom of it”.
  '8jkp3p':
    'Los dos números, en UA. La lectura los da como «lo alto de su arco actual» y «lo bajo de él».',
  // The top of the arc should be the station’s orbit, 2.5 AU, to within about 0.15. If the run has not reached the top yet, let it finish and read it again.
  '1ldixd8':
    'Lo alto del arco debería ser la órbita de la estación, {0} UA, con un margen de unos {1}. Si la simulación aún no ha llegado a lo alto, déjala terminar y vuelve a leer.',
  // The bottom should still be 1 AU, to within about 0.15. Nothing has changed it since the first burn — check you are reading the bottom row and not the current distance.
  ouwhim:
    'Lo bajo debería seguir siendo {0} UA, con un margen de unos {1}. Nada lo ha cambiado desde el primer impulso: comprueba que lees la fila de lo bajo y no la distancia actual.',
  // The bottom is still 1 AU — where you started. The transfer ellipse is a closed orbit and the spacecraft is at the far end of it, not at rest.
  sdniuq:
    'Lo bajo sigue siendo {0} UA, donde empezaste. La elipse de transferencia es una órbita cerrada y la nave está en su extremo lejano, no en reposo.',
  // Both numbers, in AU: the top and the bottom of the arc the spacecraft is on now.
  '1uc1cag':
    'Los dos números, en UA: lo alto y lo bajo del arco en el que va ahora la nave.',
  // That is the station’s orbit, which is where the burn at the top of the arc put you. Undo, run on to a quarter of the transfer orbit, and make the burn then.
  '8afu29':
    'Esa es la órbita de la estación, que es donde te dejó el impulso en lo alto del arco. Deshaz, deja correr hasta un cuarto de la órbita de transferencia y haz el impulso entonces.',
  // The top should be the larger of the two. Check which row is which in the readout.
  rab7cb:
    'Lo alto debería ser el mayor de los dos. Comprueba qué fila es cuál en la lectura.',
  // The far side is not at the station’s orbit. The burn was the size you worked out, and it was made at the wrong moment.
  ufzqdi:
    'El lado lejano no está en la órbita de la estación. El impulso tuvo el tamaño que calculaste, y se hizo en el momento equivocado.',
};
