// Spanish for what the checks of js/data/investigations/the-rotating-disk.js say (js/i18n/messageSpeech.js).
// Keyed by the sentence with its numbers cut out; {0}, {1}, ... are its numbers from the left,
// written the Spanish way. `node tools/lesson-messages.mjs <module> --es` lists each with its English.
export default {
  o2rcq9:
    'A es positiva y B negativa, cada una con una incertidumbre de un par de km/s/kpc. Los valores publicados (Bovy {0}) son {1} y {2}: A está a {3} de su incertidumbre de ese valor y B, a {4}. Las estrellas más viejas se rezagan respecto del movimiento circular, lo que según una prueba sintética puede desplazar A en unos {5} km/s/kpc, así que estas son las constantes del movimiento propio de esta muestra, y no está garantizado que sean iguales a las de las órbitas circulares dentro del intervalo.',
  '150rwlc':
    'Cambia «El ajuste de Oort pondera las estrellas» entre sus dos opciones, compara la curva con los puntos agrupados en cada una, y toma las filas «A de Oort» y «B de Oort» de la opción cuya curva los sigue.',
  '1d6dbzs':
    'Una rapidez del halo mayor que {0} pone un halo en el modelo. Para un ajuste solo con estrellas, pon Rapidez del halo, lejos en {1} y ajusta otra vez.',
  ie0vbo:
    'Ese disco es más pesado de lo que pueden dar las estrellas, {0} en estas unidades. Baja la masa del disco y ajusta otra vez.',
  '1ywiu9u':
    'Un ajuste solo con estrellas tan bueno necesitaría un halo o un disco más pesado que la cota. Revisa la rapidez del halo y la masa del disco que pusiste.',
  q00fx6:
    'Eso no mejora la estimación inicial. Con la rapidez del halo en {0}, mueve la masa del disco y la longitud de escala del disco para acercar la curva a los puntos.',
  dls4yb:
    'Has bajado el ajuste a mano, y el χ² reducido sigue muy por encima de {0}: sin halo y con un disco acotado, estos dos deslizadores no pueden hacer que la curva siga los puntos. Los pasos siguientes dejan que el instrumento busque el mejor.',
  '3ybwbv':
    'Esa lectura no se tomó del mejor ajuste solo con estrellas. Elige «mejor ajuste, solo estrellas (sin halo)» en Parámetros del modelo y toma la lectura otra vez.',
  zofp35:
    'Un χ² reducido de {0} es un ajuste que se equivoca por mucho más que los errores, y el disco está pegado a la cota de {1} × {2}¹⁰ masas solares: el ajuste pediría más si se le permitiera. Las estrellas y el gas solos no producen esta curva.',
  '1texmi0':
    'Elige «mejor ajuste, solo estrellas (sin halo)» y toma «χ² reducido» y «Masa del disco» (en unidades de {0}¹⁰).',
  i2wme9:
    'Esa lectura no se tomó del mejor ajuste con halo. Elige «mejor ajuste, con halo» en Parámetros del modelo y toma las lecturas otra vez.',
  '1h0k90b':
    'El χ² reducido es mucho menor que el valor solo con estrellas, con un halo que lleva unos {0} km/s lejos. Sigue estando muy por encima de {1}: el modelo es sencillo (un bulbo puntual, un disco, una forma de halo) y los puntos se combinan a partir de trazadores distintos. Un buen ajuste muestra que basta con un halo, no que sea la única posibilidad.',
  '1mg5md3':
    'Elige «mejor ajuste, con halo» y toma «χ² reducido», «Rapidez del halo, lejos» y el total de la fila «A {0} kpc».',
  '6fa2bh':
    'Un disco tiene una masa mayor que cero, y un χ² reducido nunca es menor que cero. Vuelve a tomar las dos lecturas del panel.',
};
