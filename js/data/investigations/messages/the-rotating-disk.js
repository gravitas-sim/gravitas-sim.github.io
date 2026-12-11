// Spanish for what the checks of js/data/investigations/the-rotating-disk.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // A is positive and B negative, each with an uncertainty of a couple of km/s/kpc. The published values (Bovy 2017) are 15.3 and −11.9: A is 0.3 of its uncertainty from that and B 1.8. The older stars lag the circular motion, which a synthetic test showed can shift A by about 2 km/s/kpc, so these are the constants of this sample’s own motion, not guaranteed to equal the circular-orbit ones inside the interval.
  o2rcq9:
    'A es positiva y B negativa, cada una con una incertidumbre de un par de km/s/kpc. Los valores publicados (Bovy {0}) son {1} y {2}: A está a {3} de su incertidumbre de ese valor y B, a {4}. Las estrellas más viejas se rezagan respecto del movimiento circular, lo que según una prueba sintética puede desplazar A en unos {5} km/s/kpc, así que estas son las constantes del movimiento propio de esta muestra, y no está garantizado que sean iguales a las de las órbitas circulares dentro del intervalo.',
  // Switch “Oort fit weights the stars” between its two settings, compare the curve with the binned points in each, then take the rows “Oort A” and “Oort B” from the setting whose curve follows them.
  '150rwlc':
    'Cambia «El ajuste de Oort pondera las estrellas» entre sus dos opciones, compara la curva con los puntos agrupados en cada una, y toma las filas «A de Oort» y «B de Oort» de la opción cuya curva los sigue.',
  // A halo speed above 0 puts a halo in the model. For a stars-only fit, set Halo speed, far out to 0 and fit again.
  '1d6dbzs':
    'Una rapidez del halo mayor que {0} pone un halo en el modelo. Para un ajuste solo con estrellas, pon Rapidez del halo, lejos en {1} y ajusta otra vez.',
  // That disk is heavier than the stars can supply, 8 in these units. Lower the disk mass and fit again.
  ie0vbo:
    'Ese disco es más pesado de lo que pueden dar las estrellas, {0} en estas unidades. Baja la masa del disco y ajusta otra vez.',
  // A stars-only fit this good would need either a halo or a disk heavier than the bound. Check the halo speed and the disk mass you set.
  '1ywiu9u':
    'Un ajuste solo con estrellas tan bueno necesitaría un halo o un disco más pesado que la cota. Revisa la rapidez del halo y la masa del disco que pusiste.',
  // That is no better than the starting guess. With the halo speed at 0, move the disk mass and the disk scale length to bring the curve toward the points.
  q00fx6:
    'Eso no mejora la estimación inicial. Con la rapidez del halo en {0}, mueve la masa del disco y la longitud de escala del disco para acercar la curva a los puntos.',
  // You brought the fit down by hand, and the reduced χ² is still far above 1: with no halo and a bounded disk these two sliders cannot make the curve follow the points. The next steps let the instrument search for the best one.
  dls4yb:
    'Has bajado el ajuste a mano, y el χ² reducido sigue muy por encima de {0}: sin halo y con un disco acotado, estos dos deslizadores no pueden hacer que la curva siga los puntos. Los pasos siguientes dejan que el instrumento busque el mejor.',
  // That reading was not taken from the stars-only best fit. Choose “best fit, stars only (no halo)” under Model parameters and take the reading again.
  '3ybwbv':
    'Esa lectura no se tomó del mejor ajuste solo con estrellas. Elige «mejor ajuste, solo estrellas (sin halo)» en Parámetros del modelo y toma la lectura otra vez.',
  // A reduced χ² of 50 is a fit that is wrong by far more than the errors, and the disk is pressed against the 8 × 10¹⁰ solar-mass bound: the fit would take more if allowed. Stars and gas alone do not make this curve.
  zofp35:
    'Un χ² reducido de {0} es un ajuste que se equivoca por mucho más que los errores, y el disco está pegado a la cota de {1} × {2}¹⁰ masas solares: el ajuste pediría más si se le permitiera. Las estrellas y el gas solos no producen esta curva.',
  // Choose “best fit, stars only (no halo)”, then take “Reduced χ²” and “Disk mass” (in units of 10¹⁰).
  '1texmi0':
    'Elige «mejor ajuste, solo estrellas (sin halo)» y toma «χ² reducido» y «Masa del disco» (en unidades de {0}¹⁰).',
  // That reading was not taken from the best fit with a halo. Choose “best fit, with a halo” under Model parameters and take the readings again.
  i2wme9:
    'Esa lectura no se tomó del mejor ajuste con halo. Elige «mejor ajuste, con halo» en Parámetros del modelo y toma las lecturas otra vez.',
  // The reduced χ² is far below the stars-only value, with a halo that carries about 250 km/s far out. It is still well above 1: the model is simple (a point bulge, one disk, one halo shape) and the points are combined from different tracers. A good fit shows a halo is enough, not that it is the only possibility.
  '1h0k90b':
    'El χ² reducido es mucho menor que el valor solo con estrellas, con un halo que lleva unos {0} km/s lejos. Sigue estando muy por encima de {1}: el modelo es sencillo (un bulbo puntual, un disco, una forma de halo) y los puntos se combinan a partir de trazadores distintos. Un buen ajuste muestra que basta con un halo, no que sea la única posibilidad.',
  // Choose “best fit, with a halo”, then take “Reduced χ²”, “Halo speed, far out” and the total in the row “At 8.3 kpc”.
  '1mg5md3':
    'Elige «mejor ajuste, con halo» y toma «χ² reducido», «Rapidez del halo, lejos» y el total de la fila «A {0} kpc».',
};
