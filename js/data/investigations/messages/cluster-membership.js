// Spanish for what the checks of js/data/investigations/cluster-membership.js say (js/i18n/messageSpeech.js).
// Keyed by the sentence with its numbers cut out; {0}, {1}, ... are its numbers from the left,
// written the Spanish way. `node tools/lesson-messages.mjs <module> --es` lists each with its English.
export default {
  '1nq11nc':
    'Unas {0} de las {1} estrellas están en el cúmulo, con un movimiento de ({2}, {3}) mas/año. Las otras {4} más o menos son estrellas del campo que casualmente están en la misma dirección.',
  '3gxsgd':
    'Usa el preajuste «Movimientos propios»: el ajuste con movimiento propio y paralaje, umbral {0}. Lee la fila «Movimiento propio del cúmulo» y «Estrellas por encima del umbral de probabilidad».',
  '1ddiyeh':
    'El recuento solo pasa de {0} a {1} en casi todo el rango de umbrales, porque casi toda estrella es claramente miembro o claramente no lo es. Solo unas pocas quedan entre medias.',
  v6fe7r:
    'Usa el ajuste con movimiento propio y paralaje. Pon el umbral en {0} y lee «Estrellas por encima del umbral de probabilidad», y luego ponlo en {1} y léelo otra vez.',
  rizpa3:
    'La lectura sin corregir del instrumento: un paralaje medio de {0} mas da {1} ÷ paralaje = {2} kpc, que usa el paralaje del catálogo sin punto cero y no es la distancia del cúmulo. Con el punto cero de Gaia aplicado estrella a estrella a miembros tomados solo del movimiento propio (no de la lista de miembros de este instrumento), el panel mide {3} kpc con un intervalo estadístico de {4} a {5} kpc, y ese intervalo no tiene un mínimo por errores sistemáticos: aquí no se conoce la incertidumbre del propio punto cero. La distancia no está validada con una distancia de catálogo publicada.',
  '11y1pma':
    'Pon el umbral en {0} y lee «Paralaje medio de los miembros» y «Lectura a partir de ese paralaje». La lectura es {1} dividido entre el paralaje.',
};
