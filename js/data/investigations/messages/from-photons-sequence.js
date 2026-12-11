// Spanish for what the checks of js/data/investigations/from-photons-sequence.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // The zero point is known to 0.003 magnitude and the calibrated target to 0.008: the target’s figure includes the extinction, the color term and the standards’ own scatter. The trace uses the larger, 0.008.
  ujnse4:
    'El punto cero se conoce a {0} magnitudes y el objetivo calibrado a {1}: la cifra del objetivo incluye la extinción, el término de color y la propia dispersión de los patrones. La traza usa la mayor, {2}.',
  // On the clear night read the “±” after “Zero point at airmass 1” and after the calibrated magnitude in “Target star”.
  '8nph8s':
    'En la noche despejada, lee el «±» después de «Punto cero a masa de aire {0}» y después de la magnitud calibrada en «Estrella objetivo».',
  // 3.2 times longer, not 4. Where the star’s photons dominate the signal-to-noise grows as the square root of the time, so doubling it costs 4; but part of the noise is read noise, which does not grow with time, so each extra second buys a little more than the square root says.
  hjiicr:
    '{0} veces más larga, no {1}. Donde dominan los fotones de la estrella, la señal a ruido crece como la raíz cuadrada del tiempo, así que duplicarla cuesta {2} veces la exposición; pero parte del ruido es ruido de lectura, que no crece con el tiempo, así que cada segundo extra rinde algo más de lo que dice la raíz cuadrada.',
  // Keep the facility, brightness 19, one exposure and airmass 1.1; set the target to 50, then to 100, and take “Total exposure”.
  '1dmdtm5':
    'Mantén la instalación, el brillo en {0}, una exposición y una masa de aire de {1}; pon el objetivo en {2}, luego en {3}, y toma «Exposición total».',
  // Keep the Las Cumbres 1.0 m in V, brightness 19, one exposure and an airmass of 1.1, set the goal to 50 and take “Total exposure”.
  '6mzjse':
    'Mantén «Las Cumbres {0} m, V», brillo {1}, una exposición y una masa de aire de {2}, pon la meta en {3} y toma «Exposición total».',
  // Step the goal up one notch at a time and read the Warnings row after each: the lowest goal at which it names flat fielding is the one to type, and the exposure to take is the one at that goal.
  wckbty:
    'Sube la meta un escalón cada vez y lee la fila «Avisos» después de cada uno: la meta más baja con la que nombra el aplanado es la que hay que escribir, y la exposición que hay que tomar es la de esa meta.',
  // Take the total exposure at the goal you typed: set the planner to that goal first.
  lghclk:
    'Toma la exposición total con la meta que escribiste: pon antes el planificador en esa meta.',
  // The warning begins just above a goal of 100, where the star’s photon term, one over the signal-to-noise, falls to the 1 percent a flat field delivers. Beyond it the exposure keeps growing while the floor does not shrink: that is where to stop.
  '8bd12':
    'El aviso empieza justo por encima de una meta de {0}, donde el término de fotones de la estrella, uno entre la señal a ruido, baja al {1} por ciento que da un aplanado. Más allá, la exposición sigue creciendo mientras el suelo no se reduce: ahí es donde hay que parar.',
};
