// Spanish for what the checks of js/data/investigations/telescope-sequence.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // No dip at 10 cm, 27 percent at 20 and 50 at 40. Two diffraction patterns at the Rayleigh separation dip by 26.5 percent, so 20 cm is just about the smallest aperture that shows two. Past 40 cm the dip grows slowly, because the blur of the air, 0.6 arcseconds, takes over from the telescope’s.
  u3fgqp:
    'Sin caída a {0} cm, un {1} por ciento a {2} y {3} a {4}. Dos patrones de difracción a la separación de Rayleigh caen un {5} por ciento, así que {6} cm es más o menos la menor apertura que muestra dos. A partir de {7} cm la caída crece despacio, porque el desenfoque del aire, {8} segundos de arco, toma el relevo al del telescopio.',
  // Choose each aperture in turn with the seeing at 0.6 arcsec and read the percent in the “The pair” row: 0, 27 and 50.
  '1da0qv1':
    'Elige cada apertura por turno con el seeing en {0} segundos de arco y lee el por ciento en la fila «El par»: {1}, {2} y {3}.',
  // 600, 120 and 60 seconds. Doubling the aperture quadruples the area, so the same light arrives in about a quarter of the time: the exposure needed falls steeply, though the list of exposures is coarse. The detector lists a star when the CCD equation’s signal to noise is near 7; the row gives that number for each setting.
  tcw2wz:
    '{0}, {1} y {2} segundos. Duplicar la apertura cuadruplica el área, así que la misma luz llega en cerca de una cuarta parte del tiempo: la exposición necesaria baja con fuerza, aunque la lista de exposiciones es poco fina. El detector pone una estrella en la lista cuando la señal a ruido de la ecuación del CCD ronda {3}; la fila da ese número para cada ajuste.',
  // Switch the field to the faint field, set the seeing to 1.0 and step the exposure up until the row says the star is listed, for each aperture.
  hj35hf:
    'Cambia el campo a campo débil, pon el seeing en {0} y sube la exposición paso a paso hasta que la fila diga que la estrella aparece en la lista, para cada apertura.',
  // About 0.77 arcseconds, with an uncertainty of a few thousandths: the three reference stars fix the width well. It is the width of the model the tool fits (a Moffat profile) to this frame, so it contains the seeing, the aperture’s pattern and the fit’s own shape.
  o6246y:
    'Unos {0} segundos de arco, con una incertidumbre de unas pocas milésimas: las tres estrellas de referencia fijan bien la anchura. Es la anchura del modelo que la herramienta ajusta (un perfil de Moffat) a esta imagen, así que contiene el seeing, el patrón de la apertura y la propia forma del ajuste.',
  // Set the aperture to 20 cm and the seeing to 0.6 arcsec, then read the “Measured FWHM” row.
  iusql3:
    'Pon la apertura en {0} cm y el seeing en {1} segundos de arco, y lee la fila «FWHM medido».',
  // Set the aperture to 60 cm and the wavelength to 700 nm, then read the number in the “Rayleigh separation” row of the panel.
  a6hvqf:
    'Pon la apertura en {0} cm y la longitud de onda en {1} nm, y lee el número de la fila «Separación de Rayleigh» del panel.',
  // Your 0.29 arcseconds and the panel’s agree. Note that this is a computed number, not a measured one: at 20 cm the Rayleigh separation is 0.69 arcseconds while the width measured in the frame is 0.77, and they are different quantities. The Rayleigh separation is a criterion for the aperture’s diffraction pattern; the measured width is a property of the frame.
  '1bb8873':
    'Tu valor de {0} segundos de arco coincide con el del panel. Ten en cuenta que este es un número calculado, no medido: con {1} cm la separación de Rayleigh es de {2} segundos de arco, mientras que la anchura medida en la imagen es {3}, y son cantidades distintas. La separación de Rayleigh es un criterio para el patrón de difracción de la apertura; la anchura medida es una propiedad de la imagen.',
  // Your number and the panel’s do not agree. Check the units: 1.22 × 700e-9 / 0.60 gives radians, and one radian is 206,265 arcseconds.
  '43dd5e':
    'Tu número y el del panel no coinciden. Comprueba las unidades: {0} × {1} / {2} da radianes, y un radián son {3} segundos de arco.',
  // 1.19, 1.03 and 1.01 arcseconds. Going from 1 m to 4 m changes the width by two percent: on the ground the air’s blur sets a floor near the seeing. A bigger mirror still collects sixteen times the light, so it sees fainter stars; it does not resolve a closer pair.
  '15fyu70':
    '{0}, {1} y {2} segundos de arco. Pasar de {3} m a {4} m cambia la anchura en un dos por ciento: en tierra el desenfoque del aire pone un mínimo cerca del seeing. Un espejo mayor sigue recogiendo dieciséis veces más luz, así que ve estrellas más débiles; no resuelve un par más cercano.',
  // Set the seeing to 1.0 and read the “FWHM of the combined profile” row at each aperture.
  '166x4ss':
    'Pon el seeing en {0} y lee la fila «FWHM del perfil combinado» con cada apertura.',
  // 0.117 and 0.029 arcseconds, in proportion to one over the diameter: with no atmosphere the width follows the aperture, and a telescope in space resolves ten to forty times finer detail than the same mirror on the ground. This is a synthetic frame with a stated blur, not a prediction for any site.
  '1d51km6':
    '{0} y {1} segundos de arco, en proporción a uno entre el diámetro: sin atmósfera la anchura sigue a la apertura, y un telescopio en el espacio resuelve un detalle de diez a cuarenta veces más fino que el mismo espejo en tierra. Esta es una imagen sintética con un desenfoque declarado, no una predicción para ningún sitio.',
  // Set the seeing to 0 and read the “The diffraction pattern’s own FWHM” row.
  '1vknaym':
    'Pon el seeing en {0} y lee la fila «El FWHM propio del patrón de difracción».',
  // About 11.7 centimeters. Beyond that a ground telescope under 1 arcsecond of seeing is seeing-limited; the crossover moves out to larger apertures as the seeing improves (about 23 cm at 0.5 arcsecond).
  '1urme0q':
    'Unos {0} centímetros. Más allá, un telescopio en tierra con {1} segundo de arco de seeing está limitado por el seeing; el cruce se desplaza a aperturas mayores a medida que el seeing mejora (unos {2} cm con {3} segundos de arco).',
  // Use a seeing of 1.0 and a wavelength of 550: 1.029 × 550e-9 / (1/206,265) meters.
  '111be1j':
    'Usa un seeing de {0} y una longitud de onda de {1}: {2} × {3} / ({4}/{5}) metros.',
};
