// Spanish for what the checks of js/data/investigations/telescope-sequence.js say (js/i18n/messageSpeech.js).
// Keyed by the sentence with its numbers cut out; {0}, {1}, ... are its numbers from the left,
// written the Spanish way. `node tools/lesson-messages.mjs <module> --es` lists each with its English.
export default {
  u3fgqp:
    'Sin caída a {0} cm, un {1} por ciento a {2} y {3} a {4}. Dos patrones de difracción a la separación de Rayleigh caen un {5} por ciento, así que {6} cm es más o menos la menor apertura que muestra dos. A partir de {7} cm la caída crece despacio, porque el desenfoque del aire, {8} segundos de arco, toma el relevo al del telescopio.',
  '1da0qv1':
    'Elige cada apertura por turno con el seeing en {0} segundos de arco y lee el por ciento en la fila «El par»: {1}, {2} y {3}.',
  tcw2wz:
    '{0}, {1} y {2} segundos. Duplicar la apertura cuadruplica el área, así que la misma luz llega en cerca de una cuarta parte del tiempo: la exposición necesaria baja con fuerza, aunque la lista de exposiciones es poco fina. El detector pone una estrella en la lista cuando la señal a ruido de la ecuación del CCD ronda {3}; la fila da ese número para cada ajuste.',
  hj35hf:
    'Cambia el campo a campo débil, pon el seeing en {0} y sube la exposición paso a paso hasta que la fila diga que la estrella aparece en la lista, para cada apertura.',
  iusql3:
    'Pon la apertura en {0} cm y el seeing en {1} segundos de arco, y lee la fila «FWHM medido».',
  a6hvqf:
    'Pon la apertura en {0} cm y la longitud de onda en {1} nm, y lee el número de la fila «Separación de Rayleigh» del panel.',
  '1bb8873':
    'Tu valor de {0} segundos de arco coincide con el del panel. Ten en cuenta que este es un número calculado, no medido: con {1} cm la separación de Rayleigh es de {2} segundos de arco, mientras que la anchura medida en la imagen es {3}, y son cantidades distintas. La separación de Rayleigh es un criterio para el patrón de difracción de la apertura; la anchura medida es una propiedad de la imagen.',
  '43dd5e':
    'Tu número y el del panel no coinciden. Comprueba las unidades: {0} × {1} / {2} da radianes, y un radián son {3} segundos de arco.',
  '15fyu70':
    '{0}, {1} y {2} segundos de arco. Pasar de {3} m a {4} m cambia la anchura en un dos por ciento: en tierra el desenfoque del aire pone un mínimo cerca del seeing. Un espejo mayor sigue recogiendo dieciséis veces más luz, así que ve estrellas más débiles; no resuelve un par más cercano.',
  '166x4ss':
    'Pon el seeing en {0} y lee la fila «FWHM del perfil combinado» con cada apertura.',
  '1d51km6':
    '{0} y {1} segundos de arco, en proporción a uno entre el diámetro: sin atmósfera la anchura sigue a la apertura, y un telescopio en el espacio resuelve un detalle de diez a cuarenta veces más fino que el mismo espejo en tierra. Esta es una imagen sintética con un desenfoque declarado, no una predicción para ningún sitio.',
  '1vknaym':
    'Pon el seeing en {0} y lee la fila «El FWHM propio del patrón de difracción».',
  '1urme0q':
    'Unos {0} centímetros. Más allá, un telescopio en tierra con {1} segundo de arco de seeing está limitado por el seeing; el cruce se desplaza a aperturas mayores a medida que el seeing mejora (unos {2} cm con {3} segundos de arco).',
  '111be1j':
    'Usa un seeing de {0} y una longitud de onda de {1}: {2} × {3} / ({4}/{5}) metros.',
  '4i1a3o':
    'Unos {0} segundos de arco, con una incertidumbre de unos {1}: las tres estrellas de referencia fijan bien la anchura. Es la anchura del modelo que la herramienta ajusta (un perfil de Moffat) a esta imagen, así que contiene el seeing, el patrón de la apertura y la propia forma del ajuste.',
  '1nzqed4':
    'La anchura es correcta, pero una incertidumbre nunca es cero: tómala del número que sigue al ± en la misma fila.',
  s078mk:
    'La anchura es correcta, pero la incertidumbre no es la de la fila: tómala del número que sigue al ± en la misma fila, en segundos de arco.',
};
