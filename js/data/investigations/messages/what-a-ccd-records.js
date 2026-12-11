// Spanish for what the checks of js/data/investigations/what-a-ccd-records.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // A level of 500 counts and a read noise of 8 electrons. The camera adds the same 500 counts to every frame, whatever the light; the noise of 8 electrons is what each read adds at random, and no exposure can be shorter than it.
  sliklm:
    'Un nivel de {0} cuentas y un ruido de lectura de {1} electrones. La cámara suma las mismas {2} cuentas a cada imagen, sea cual sea la luz; el ruido de {3} electrones es lo que cada lectura añade al azar, y ninguna exposición, por corta que sea, se libra de él.',
  // Choose “A bias frame” and read “Master bias level” in counts and “Read noise” in electrons.
  '1wpxc82':
    'Elige «Una imagen de sesgo» y lee «Nivel del sesgo maestro» en cuentas y «Ruido de lectura» en electrones.',
  // 0.1 electron a second, so 12 electrons in two minutes. It is small: a pixel that holds 50,000 electrons gains almost nothing in a minute. A few hot pixels make 20 to 50 times as many, which is why a dark frame is subtracted pixel by pixel, not as one number.
  '79phfc':
    '{0} electrones por segundo, así que {1} electrones en dos minutos. Es poco: un píxel que contiene {2} electrones apenas gana nada en un minuto. Unos pocos píxeles calientes producen de {3} a {4} veces más, y por eso la imagen de oscuro se resta píxel a píxel y no como un solo número.',
  // Choose “A dark frame”, read “Dark current (median pixel)” and multiply it by the 120 seconds of the dark frames.
  '18f3qoy':
    'Elige «Una imagen oscura», lee «Corriente oscura (píxel mediano)» y multiplícala por los {0} segundos de las imágenes de oscuro.',
  // The corner receives about three quarters of the light the center does, the optics and the dust dimming the edge. And each count stands for about 1.5 electrons. The flat is the camera’s own map of how much light each pixel turns into counts.
  rpd4sv:
    'La esquina recibe cerca de tres cuartos de la luz que recibe el centro, porque la óptica y el polvo atenúan el borde. Y cada cuenta equivale a unos {0} electrones. El campo plano es el mapa propio de la cámara de cuánta luz convierte en cuentas cada píxel.',
  // Choose “A flat field” and read “Flat field: corner as a share of the center” in percent and the gain in electrons per count.
  '1shvlvn':
    'Elige «Un campo plano» y lee «Campo plano: la esquina como parte del centro» en porcentaje y la ganancia en electrones por cuenta.',
  // Take the first reading with Frame shown set to “The raw picture of the stars”, before any calibration.
  '1i47t6w':
    'Toma la primera lectura con Imagen mostrada en «La imagen cruda de las estrellas», antes de cualquier calibración.',
  // About 47,300 electrons raw and 54,100 calibrated, against a truth of 54,000. Subtracting the bias and the dark moved star B by only a percent or two; dividing by the flat raised it by about 14 percent. Raw, star B read about 12 percent low. Star A, in the middle, goes the other way: its raw light is about 12 percent high.
  '1gk2rlk':
    'Unos {0} electrones en bruto y {1} calibrados, frente al valor verdadero de {2}. Restar el sesgo y el oscuro movió la estrella B solo uno o dos por ciento; dividir por el campo plano la elevó cerca de un {3} por ciento. En bruto, la estrella B leía cerca de un {4} por ciento por debajo. La estrella A, en el centro, va al revés: su luz en bruto está cerca de un {5} por ciento por encima.',
  // That calibration leaves star B about 12 percent low. Bias and dark are counts the camera added, and taking them off hardly moves a star near the corner; the dimming of the corner is a sensitivity, which a later level of calibration corrects. Choose another level and take star B again.
  p09kjm:
    'Esa calibración deja la estrella B cerca de un {0} por ciento por debajo. El sesgo y el oscuro son cuentas que añadió la cámara, y quitarlos apenas mueve una estrella cerca de la esquina; la atenuación de la esquina es una sensibilidad, que corrige un nivel de calibración posterior. Elige otro nivel y toma otra vez la estrella B.',
  // Take “Star B: net light in the aperture” in the raw picture and again at the calibration you chose, in electrons.
  '7cq26o':
    'Toma «Estrella B: luz neta en la abertura» en la imagen cruda y otra vez en la calibración que elegiste, en electrones.',
  // Four pixels flagged, every cosmic-ray pixel the model added, and 13 saturated. A cosmic ray is a single pixel of thousands of electrons that no star made, and it is replaced by the median of its neighbors. The saturated pixels cannot be repaired.
  lyq143:
    'Cuatro píxeles marcados, todos los píxeles de rayos cósmicos que añadió el modelo, y {0} saturados. Un rayo cósmico es un solo píxel de miles de electrones que ninguna estrella produjo, y se sustituye por la mediana de sus vecinos. Los píxeles saturados no se pueden reparar.',
  // Choose “Cosmic rays masked” and read “Cosmic-ray pixels flagged” and “Saturated pixels in the raw picture”, with the 60 second exposure.
  '1b5h44s':
    'Elige «Rayos cósmicos enmascarados» y lee «Píxeles de rayos cósmicos marcados» y «Píxeles saturados en la imagen cruda», con la exposición de {0} segundos.',
};
