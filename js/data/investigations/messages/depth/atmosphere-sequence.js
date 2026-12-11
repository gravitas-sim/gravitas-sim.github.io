// Spanish for what the checks of js/data/investigations/depth/atmosphere-sequence.js say (js/i18n/messageSpeech.js).
// Keyed by the sentence with its numbers cut out; {0}, {1}, ... are its numbers from the left,
// written the Spanish way. `node tools/lesson-messages.mjs <module> --es` lists each with its English.
export default {
  '1wdq59p':
    '{0} ± {1} grados al día, a partir de nueve marcas. Eso es {2} grados al día más lento que los {4} de G{3}, a {5} grados sur en vez de {6} grados norte. La incertidumbre de {7} es lo bien que las marcas se alinean sobre una recta, y los pasos siguientes preguntan si es la única incertidumbre que hay.',
  ntxwb5:
    'Elige G{0} (grupo {1}), el primer día {2} y el último día {3}, y lee «Velocidad sideral».',
  '1s1hi97':
    'La ley da {0} en G{1} y {2} en G{3}: el ecuador gira más deprisa, en {4} grados al día. G{5} midió {6}, {7} por debajo; G{8} midió {9}, {10} por debajo. Las dos están por debajo de la ley, y el instrumento muestra cada diferencia frente a ± {11}, el ajuste y una dispersión de {12} grados al día entre grupos.',
  igmaay:
    'Lee «La ley de referencia a esta latitud» para G{0} y luego para G{1} (el número anterior a «el grupo está a»).',
  wdo9m2:
    'mu {0} y ± {1} grados: tres veces los ± {2} grados de las marcas cercanas al centro, con los mismos {3} píxeles, porque cerca del borde un píxel cubre muchos grados de longitud. El instrumento avisa de que la marca está en escorzo y de que una velocidad que la incluye no es precisa. Añadirla al ajuste cambia la velocidad en {4} grados al día, y por eso las marcas cercanas al borde se dejan fuera de las velocidades de arriba.',
  '4cd7vd':
    'Pon el día en {0} y lee mu y ± de G{1} en la fila «Marca del autor de G{2}».',
  '1m7eff6':
    'A = {0} ± {1} grados al día frente a los {2} de la ley, {3} más baja y a menos de {4} veces la incertidumbre. Cada grupo queda a unos {5} grados al día de la curva ajustada, uno por encima y otro por debajo, y queda un grado de libertad, chi cuadrado {6}: la curva es coherente con los dos grupos. Solo se ajustó un número, y no la forma de la curva.',
  lz8ygi:
    'Elige el modo «Ajustar el término ecuatorial» y lee «Término ecuatorial A, ajustado» y su ±.',
  '4975ts':
    '{0}: las marcas se dispersan alrededor de la recta más de lo que pueden explicar {1} píxeles de colocación, así que el instrumento ha hecho {2} veces mayor la incertidumbre de la velocidad. La razón está en las imágenes: G{3} crece, de {4} píxeles oscuros el {5} de mayo a {6} el {7} de mayo, y el centro de un grupo que crece se mueve. Su longitud de Carrington pasa de {8} a {9} grados en una semana. La velocidad que lees es la del centro de un grupo cambiante, y la ley es para rasgos que no cambian así.',
  '1se863b':
    'Elige «Seguir un grupo», G{0}, el primer día {1} y el último día {2}, y lee «¿Están las marcas sobre una recta?».',
  '1jmj9av':
    '{0} en la Tierra y {1} a {2} UA. La mayor parte de lo que vería quien usara los números en bruto, {3} de los {4} vatios por metro cuadrado, es la Tierra alejándose del Sol. Lo que queda, {5} o {6} por ciento, es del Sol, y es menos de tres veces los {7} W/m² que el archivo cita como incertidumbre de cada día: no es una medida sobre la que construir mucho.',
  w6qva5:
    'Usa {0} días con la corrección puesta y lee «En la Tierra, primer y último día» y «A {1} UA, primer y último día»: las caídas.',
  d5bma1:
    '± {0} W/m² de {1}, que es un {2} por ciento, y ± {3} × {4}²² W de {5} × {6}²⁶. Así de bien concuerdan entre sí seis días, que no es lo mismo que cuánto se acerca la respuesta a la verdad.',
  '11rm4a3':
    'Usa {0} días con la corrección puesta y lee el «±» de «Media de los días usados» y de «La luminosidad del Sol».',
  '1yeedc8':
    'Unos {0}, a {1} K, frente a {2} para el Planeta X. La caída en la banda C es lo que una sola temperatura no puede producir: un cuerpo negro único tendría que situarse entre las tres bandas despejadas y la fría, y no ajusta a ninguna de las dos. Un chi cuadrado grande dice que el modelo, con su única temperatura, no describe estas cuatro profundidades.',
  '490l68':
    'Eso todavía no es el chi cuadrado más bajo. Elige el Planeta Y y mueve «Mi temperatura de cuerpo negro» en pasos más pequeños, cerca de {0} K, hasta que un paso en cualquier sentido suba el chi cuadrado; toma ahí la fila «Mi cuerpo negro frente a las cuatro profundidades».',
  '1b6pfkr':
    'Tres de cuatro. La banda A da {0} K con un intervalo de {1} a {2} K y falla por {3} K. Un intervalo del {4} por ciento falla aproximadamente una vez de cada veinte, y con solo cuatro bandas un fallo no es señal de que el método esté mal. En {5} repeticiones con semilla fija el intervalo cubre el valor verdadero el {6} por ciento de las veces.',
  '1a2l44x':
    'Lee los cuatro intervalos de las filas «Temperatura de brillo» del Planeta X con «suponer que no hay» y cuenta los que incluyen {0} K.',
  '1u4poj2':
    'De {0} a {1}, unos ±{2}. Veinticuatro puntos con un {3} por ciento de ruido cada uno fijan un albedo de Lambert con una incertidumbre de alrededor del dos por ciento. El intervalo cubre el albedo verdadero el {4} por ciento de las veces en {5} curvas con semilla fija, algo menos de {6} porque una curva que el ajuste rechaza se cuenta como no cubierta.',
  f85ns5:
    'Elige el Planeta P y lee los dos extremos del intervalo del {0} por ciento en la fila «Albedo geométrico de la esfera de Lambert que ajusta».',
};
