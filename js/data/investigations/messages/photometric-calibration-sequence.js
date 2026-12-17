// Spanish for what the checks of js/data/investigations/photometric-calibration-sequence.js say (js/i18n/messageSpeech.js).
// Keyed by the sentence with its numbers cut out; {0}, {1}, ... are its numbers from the left,
// written the Spanish way. `node tools/lesson-messages.mjs <module> --es` lists each with its English.
export default {
  '10aml3z':
    'Unas {0} magnitudes por masa de aire, así que una estrella con masa de aire {1} se ve unas {2} magnitudes, un tercio de magnitud, más débil que en el cenit. Muestra la verdad y la noche dice con qué se hizo: {3}. El ajuste halla {4} con una incertidumbre de {5}, la dispersión de los puntos hecha honesta.',
  '1ytpa50':
    'Lee el número de la fila «Extinción del aire, k» (la pendiente de la recta discontinua, unas {0} magnitudes por masa de aire); cuánto más débil se ve la estrella es k por {1}.',
  '5ztbzw':
    'Z{0} es {1} con una incertidumbre de {2} magnitudes, y fuera de la atmósfera el punto cero es {3} con {4}: allí no se vio ninguna estrella, así que es una extrapolación y menos segura. Z{5} es el que va con las medidas, que se hacen a través del aire, y es el punto cero a masa de aire {6} el que usa la ecuación de calibración.',
  gagswe:
    'Lee Z{0} en la fila «Punto cero a masa de aire {1}» (unos {2}) y k en la fila siguiente (unos {3}).',
  pdgafm:
    'El objetivo se calibra en {0} con una incertidumbre de {1}; la verdad es {2}, a tres milésimas de magnitud, bien dentro del error. El error no es solo el ruido del objetivo: incluye las incertidumbres del punto cero, la extinción y el término de color, y las correlaciones entre ellas.',
  c5hi8a:
    'Lee la fila «Estrella objetivo»: la magnitud calibrada (unas {0}) y el número que sigue al signo más-menos (unos {1}).',
  k6dm31:
    'Se dejan fuera seis medidas, y la extinción sin ellas es {0}, un pelo por debajo de la {1} de antes. Dejar datos fuera no es gratis; la regla se enuncia antes de ver los datos: más allá de la masa de aire {2} los patrones se marcan y no se usan, y un objetivo ahí se rechaza.',
  s08r8l:
    'Pon la mayor masa de aire en {0} y lee la fila «Excluidas» (el número de medidas) y la fila de la extinción.',
  '1wuqcdd':
    'En la noche despejada la extinción queda fijada con una precisión de unas milésimas de magnitud por masa de aire. En la noche estrecha, que abarca un intervalo de masa de aire de {0}, la herramienta no da ningún número para la extinción ni para el punto cero, ni un cero ni una conjetura, y rechaza el objetivo. El término de color sigue fijado allí ({1} con una incertidumbre de {2}), porque esos patrones sí abarcan el color.',
  '1y1t1zc':
    'Elige la noche despejada y toma el número que sigue al signo más-menos en la fila «Extinción del aire, k».',
  '1w40lvf':
    'El objetivo sale en {0} con una incertidumbre de {1}, a {2} de la verdad, dentro del intervalo del {3} por ciento ({4} a {5}) y marcado: la extinción es la citada. El coeficiente prestado era de otro sitio y otra noche, y llevó la extinción a {6}; la de la noche verdadera era {7}. La marca es la parte honesta de la respuesta.',
  yd3pvx:
    'Elige la noche estrecha, activa el coeficiente citado y lee la fila «Estrella objetivo»: unas {0} con una incertidumbre de unas {1}.',
  dd5k1w:
    'Toma la incertidumbre del objetivo con el número de patrones que elegiste: pon ese número en el control «Estrellas patrón usadas» y vuelve a tomar la lectura.',
  '1d55l5c':
    'Elige un número entero de patrones de {0} a {1}, el rango del control «Estrellas patrón usadas».',
  si81d9:
    'Con tan pocos patrones la incertidumbre del objetivo supera las {0} magnitudes que fijaste como listón, y la herramienta marca el ajuste. Dos estrellas no pueden fijar a la vez la extinción y un término de color: sube el número hasta que la incertidumbre baje del listón y vuelve a tomar la lectura.',
  dxo7d9:
    'Tres patrones dejan el objetivo incierto en unas {0} magnitudes, por debajo del listón, mientras que dos dejan {1}. El tercer patrón no es una vez y media mejor que el segundo; es la diferencia entre que un término esté determinado y que falte. Un cuarto y un quinto patrón no compran casi nada más.',
  '12w0pfk':
    'Ese número está por debajo del listón. Tres patrones ya lo alcanzan (unas {0} magnitudes), y cada patrón después del tercero no compra casi nada, así que has pagado por más de lo que pide el listón.',
  '1usoj5i':
    'El chi cuadrado baja en {0} por un término añadido, con una probabilidad de unos {1} elevado a menos {2}, y el término es {3} con una incertidumbre de {4}. Con él el ajuste es bueno (p = {5}). La noche se hizo con {6}; el ajuste halla un término dentro de aproximadamente un error estándar de él.',
  '1o8w692':
    'En la noche de la extinción que depende del color, con el modelo de primer orden, lee la fila «¿Hay más en los datos?» (unos {0}); luego elige el modelo de segundo orden y lee la fila k{1} (unos {2}).',
  '109czm3':
    'La calibración de primer orden da {0} para la estrella azul, a {1} de la verdad, con la falta de ajuste marcada y su error ensanchado a {2}; la de segundo orden da {3}, a {4}. Un modelo demasiado simple no falla con estrépito: la respuesta se equivoca en poco y la marca es la pista.',
  '1dlme7f':
    'En la noche de la extinción que depende del color pon el índice de color del objetivo en {0} y lee la fila «Estrella objetivo» en cada modelo: unas {1} en primer orden y {2} en segundo orden.',
};
