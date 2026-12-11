// Spanish for what the checks of js/data/investigations/cluster-membership.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // About 506 of the 993 stars are in the cluster, moving at (−1.23, −2.04) mas/yr. The other 487 or so are field stars that happen to be in the same direction.
  '1nq11nc':
    'Unas {0} de las {1} estrellas están en el cúmulo, con un movimiento de ({2}, {3}) mas/año. Las otras {4} más o menos son estrellas del campo que casualmente están en la misma dirección.',
  // Use the preset “Proper motions”: the fit with proper motion and parallax, threshold 0.5. Read the “Cluster’s proper motion” row and “Stars above the probability threshold”.
  '3gxsgd':
    'Usa el preajuste «Movimientos propios»: el ajuste con movimiento propio y paralaje, umbral {0}. Lee la fila «Movimiento propio del cúmulo» y «Estrellas por encima del umbral de probabilidad».',
  // The count moves only from 497 to 509 across almost the whole range of thresholds, because nearly every star is either clearly a member or clearly not. Only a handful sit in between.
  '1ddiyeh':
    'El recuento solo pasa de {0} a {1} en casi todo el rango de umbrales, porque casi toda estrella es claramente miembro o claramente no lo es. Solo unas pocas quedan entre medias.',
  // Use the fit with proper motion and parallax. Set the threshold to 0.99 and read “Stars above the probability threshold”, then set it to 0.1 and read it again.
  v6fe7r:
    'Usa el ajuste con movimiento propio y paralaje. Pon el umbral en {0} y lee «Estrellas por encima del umbral de probabilidad», y luego ponlo en {1} y léelo otra vez.',
  // The instrument’s uncorrected reading: a mean parallax of 0.385 mas is 1 ÷ parallax of 2.6 kpc, the catalog’s parallax with no zero point, and not the cluster’s distance. With Gaia’s zero point applied star by star to members taken from proper motion alone (not this instrument’s member list), the panel measures 2.324 kpc with a statistical interval of 2.316 to 2.332 kpc, and that interval has no systematic floor: the zero point’s own uncertainty is not known here. The distance is not validated against a published catalog distance.
  rizpa3:
    'La lectura sin corregir del instrumento: un paralaje medio de {0} mas da {1} ÷ paralaje = {2} kpc, que usa el paralaje del catálogo sin punto cero y no es la distancia del cúmulo. Con el punto cero de Gaia aplicado estrella a estrella a miembros tomados solo del movimiento propio (no de la lista de miembros de este instrumento), el panel mide {3} kpc con un intervalo estadístico de {4} a {5} kpc, y ese intervalo no tiene un mínimo por errores sistemáticos: aquí no se conoce la incertidumbre del propio punto cero. La distancia no está validada con una distancia de catálogo publicada.',
  // Set the threshold to 0.5 and read “Mean parallax of the members” and “Reading from that parallax”. The reading is 1 divided by the parallax.
  '11y1pma':
    'Pon el umbral en {0} y lee «Paralaje medio de los miembros» y «Lectura a partir de ese paralaje». La lectura es {1} dividido entre el paralaje.',
};
