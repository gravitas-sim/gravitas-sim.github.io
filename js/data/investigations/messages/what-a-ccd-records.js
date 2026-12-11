// Spanish for what the checks of js/data/investigations/what-a-ccd-records.js say (js/i18n/messageSpeech.js).
// Keyed by the sentence with its numbers cut out; {0}, {1}, ... are its numbers from the left,
// written the Spanish way. `node tools/lesson-messages.mjs <module> --es` lists each with its English.
export default {
  sliklm:
    'Un nivel de {0} cuentas y un ruido de lectura de {1} electrones. La cámara suma las mismas {2} cuentas a cada imagen, sea cual sea la luz; el ruido de {3} electrones es lo que cada lectura añade al azar, y ninguna exposición, por corta que sea, se libra de él.',
  '1wpxc82':
    'Elige «Una imagen de sesgo» y lee «Nivel del sesgo maestro» en cuentas y «Ruido de lectura» en electrones.',
  '79phfc':
    '{0} electrones por segundo, así que {1} electrones en dos minutos. Es poco: un píxel que contiene {2} electrones apenas gana nada en un minuto. Unos pocos píxeles calientes producen de {3} a {4} veces más, y por eso la imagen de oscuro se resta píxel a píxel y no como un solo número.',
  '18f3qoy':
    'Elige «Una imagen oscura», lee «Corriente oscura (píxel mediano)» y multiplícala por los {0} segundos de las imágenes de oscuro.',
  rpd4sv:
    'La esquina recibe cerca de tres cuartos de la luz que recibe el centro, porque la óptica y el polvo atenúan el borde. Y cada cuenta equivale a unos {0} electrones. El campo plano es el mapa propio de la cámara de cuánta luz convierte en cuentas cada píxel.',
  '1shvlvn':
    'Elige «Un campo plano» y lee «Campo plano: la esquina como parte del centro» en porcentaje y la ganancia en electrones por cuenta.',
  '1i47t6w':
    'Toma la primera lectura con Imagen mostrada en «La imagen cruda de las estrellas», antes de cualquier calibración.',
  '1gk2rlk':
    'Unos {0} electrones en bruto y {1} calibrados, frente al valor verdadero de {2}. Restar el sesgo y el oscuro movió la estrella B solo uno o dos por ciento; dividir por el campo plano la elevó cerca de un {3} por ciento. En bruto, la estrella B leía cerca de un {4} por ciento por debajo. La estrella A, en el centro, va al revés: su luz en bruto está cerca de un {5} por ciento por encima.',
  p09kjm:
    'Esa calibración deja la estrella B cerca de un {0} por ciento por debajo. El sesgo y el oscuro son cuentas que añadió la cámara, y quitarlos apenas mueve una estrella cerca de la esquina; la atenuación de la esquina es una sensibilidad, que corrige un nivel de calibración posterior. Elige otro nivel y toma otra vez la estrella B.',
  '7cq26o':
    'Toma «Estrella B: luz neta en la abertura» en la imagen cruda y otra vez en la calibración que elegiste, en electrones.',
  lyq143:
    'Cuatro píxeles marcados, todos los píxeles de rayos cósmicos que añadió el modelo, y {0} saturados. Un rayo cósmico es un solo píxel de miles de electrones que ninguna estrella produjo, y se sustituye por la mediana de sus vecinos. Los píxeles saturados no se pueden reparar.',
  '1b5h44s':
    'Elige «Rayos cósmicos enmascarados» y lee «Píxeles de rayos cósmicos marcados» y «Píxeles saturados en la imagen cruda», con la exposición de {0} segundos.',
};
