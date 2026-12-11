// Spanish for what the checks of js/data/investigations/depth/atmosphere-sequence.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // 13.48 ± 0.06 degrees a day, from nine marks. That is 0.66 degree a day slower than G1’s 14.13, at 20 degrees south instead of 7 degrees north. The uncertainty of 0.06 is how well the marks lie on a line, and the next steps ask whether that is the only uncertainty there is.
  '1wdq59p':
    '{0} ± {1} grados al día, a partir de nueve marcas. Eso es {2} grados al día más lento que los {4} de G{3}, a {5} grados sur en vez de {6} grados norte. La incertidumbre de {7} es lo bien que las marcas se alinean sobre una recta, y los pasos siguientes preguntan si es la única incertidumbre que hay.',
  // Choose G3 (group 2), the first day 1 and the last day 9, and read “Sidereal rate”.
  ntxwb5:
    'Elige G{0} (grupo {1}), el primer día {2} y el último día {3}, y lee «Velocidad sideral».',
  // The law gives 14.29 at G1 and 14.05 at G3: the equator turns faster, by 0.24 degree a day. G1 measured 14.13, 0.16 below; G3 measured 13.48, 0.57 below. Both are below the law, and the instrument shows each difference against ± 0.31, the fit and a 0.3 degree a day scatter between groups.
  '1s1hi97':
    'La ley da {0} en G{1} y {2} en G{3}: el ecuador gira más deprisa, en {4} grados al día. G{5} midió {6}, {7} por debajo; G{8} midió {9}, {10} por debajo. Las dos están por debajo de la ley, y el instrumento muestra cada diferencia frente a ± {11}, el ajuste y una dispersión de {12} grados al día entre grupos.',
  // Read “The reference law at this latitude” for G1 and then for G3 (the number before “the group is”).
  igmaay:
    'Lee «La ley de referencia a esta latitud» para G{0} y luego para G{1} (el número anterior a «el grupo está a»).',
  // mu 0.29 and ± 0.64 degree: three times the ± 0.2 degree of the marks near the middle, from the same 1.5 pixels, because near the edge a pixel covers many degrees of longitude. The instrument warns that the mark is foreshortened and that a rate that includes it is not precise. Adding it to the fit changes the rate by 0.01 degree a day, which is why the marks near the edge are kept out of the rates above.
  wdo9m2:
    'mu {0} y ± {1} grados: tres veces los ± {2} grados de las marcas cercanas al centro, con los mismos {3} píxeles, porque cerca del borde un píxel cubre muchos grados de longitud. El instrumento avisa de que la marca está en escorzo y de que una velocidad que la incluye no es precisa. Añadirla al ajuste cambia la velocidad en {4} grados al día, y por eso las marcas cercanas al borde se dejan fuera de las velocidades de arriba.',
  // Set the day to 7 and read G1’s mu and ± in the “Author’s mark of G1” row.
  '4cd7vd':
    'Pon el día en {0} y lee mu y ± de G{1} en la fila «Marca del autor de G{2}».',
  // A = 13.96 ± 0.22 degrees a day against the law’s 14.33, 0.37 lower and within 1.7 of the uncertainty. Each group lies about 0.21 degree a day from the fitted curve, one above and one below, and one degree of freedom is left, chi-square 0.92: the curve is consistent with both groups. Only one number was fitted, and the shape of the curve was not.
  '1m7eff6':
    'A = {0} ± {1} grados al día frente a los {2} de la ley, {3} más baja y a menos de {4} veces la incertidumbre. Cada grupo queda a unos {5} grados al día de la curva ajustada, uno por encima y otro por debajo, y queda un grado de libertad, chi cuadrado {6}: la curva es coherente con los dos grupos. Solo se ajustó un número, y no la forma de la curva.',
  // Choose the mode “Fit the equatorial term” and read “Equatorial term A, fitted” and its ±.
  lz8ygi:
    'Elige el modo «Ajustar el término ecuatorial» y lee «Término ecuatorial A, ajustado» y su ±.',
  // 2.35: the marks scatter about the line more than 1.5 pixels of placement can explain, so the instrument has made the rate’s uncertainty 1.5 times larger. The reason is in the pictures: G3 grows, from 78 dark pixels on 4 May to 465 on 10 May, and the center of a growing group moves. Its Carrington longitude drifts from 351 to 347 degrees in a week. The rate you read is the rate of a changing group’s center, and the law is for features that do not change that way.
  '4975ts':
    '{0}: las marcas se dispersan alrededor de la recta más de lo que pueden explicar {1} píxeles de colocación, así que el instrumento ha hecho {2} veces mayor la incertidumbre de la velocidad. La razón está en las imágenes: G{3} crece, de {4} píxeles oscuros el {5} de mayo a {6} el {7} de mayo, y el centro de un grupo que crece se mueve. Su longitud de Carrington pasa de {8} a {9} grados en una semana. La velocidad que lees es la del centro de un grupo cambiante, y la ley es para rasgos que no cambian así.',
  // Choose “Track one group”, G3, the first day 1 and the last day 9, and read “Do the marks lie on a line?”.
  '1se863b':
    'Elige «Seguir un grupo», G{0}, el primer día {1} y el último día {2}, y lee «¿Están las marcas sobre una recta?».',
  // 4.04 at the Earth and 0.86 at 1 AU. Most of what a user of the raw numbers would see, 3.2 of the 4.0 watts per square meter, is the Earth moving away from the Sun. What is left, 0.86 or 0.06 percent, is the Sun’s, and it is under three times the 0.3 W/m² the file quotes as each day’s uncertainty: not a measurement to build much on.
  '1jmj9av':
    '{0} en la Tierra y {1} a {2} UA. La mayor parte de lo que vería quien usara los números en bruto, {3} de los {4} vatios por metro cuadrado, es la Tierra alejándose del Sol. Lo que queda, {5} o {6} por ciento, es del Sol, y es menos de tres veces los {7} W/m² que el archivo cita como incertidumbre de cada día: no es una medida sobre la que construir mucho.',
  // Use 6 days with the correction on, and read “At the Earth, first and last day” and “At 1 AU, first and last day”: the falls.
  w6qva5:
    'Usa {0} días con la corrección puesta y lee «En la Tierra, primer y último día» y «A {1} UA, primer y último día»: las caídas.',
  // ± 0.15 W/m² of 1361.17, which is 0.011 percent, and ± 4.2 × 10²² W of 3.828 × 10²⁶. This is how closely six days agree with each other, which is not the same as how close the answer is to the truth.
  d5bma1:
    '± {0} W/m² de {1}, que es un {2} por ciento, y ± {3} × {4}²² W de {5} × {6}²⁶. Así de bien concuerdan entre sí seis días, que no es lo mismo que cuánto se acerca la respuesta a la verdad.',
  // Use 6 days with the correction on, and read the “±” of “Mean over the days used” and of “The Sun’s luminosity”.
  '11rm4a3':
    'Usa {0} días con la corrección puesta y lee el «±» de «Media de los días usados» y de «La luminosidad del Sol».',
  // About 231, at 1,990 K, against 6.5 for Planet X. The dip in band C is what one temperature cannot make: a single blackbody would have to sit between the three clear bands and the cool one and fits neither. A large chi-square says the model, with its one temperature, does not describe these four depths.
  '1yeedc8':
    'Unos {0}, a {1} K, frente a {2} para el Planeta X. La caída en la banda C es lo que una sola temperatura no puede producir: un cuerpo negro único tendría que situarse entre las tres bandas despejadas y la fría, y no ajusta a ninguna de las dos. Un chi cuadrado grande dice que el modelo, con su única temperatura, no describe estas cuatro profundidades.',
  // That is not yet the lowest chi-square. Choose Planet Y and move “My blackbody temperature” in smaller steps, near 1,990 K, until a step either way raises the chi-square; take the “My blackbody against the four depths” row there.
  '490l68':
    'Eso todavía no es el chi cuadrado más bajo. Elige el Planeta Y y mueve «Mi temperatura de cuerpo negro» en pasos más pequeños, cerca de {0} K, hasta que un paso en cualquier sentido suba el chi cuadrado; toma ahí la fila «Mi cuerpo negro frente a las cuatro profundidades».',
  // Three of four. Band A reads 2,171 K with an interval from 2,104 to 2,239 K and misses by 4 K. A 95 percent interval misses about one time in twenty, and with only four bands one miss is not a sign that the method is wrong. Over 2,000 seeded repeats the interval covers the truth 95 percent of the time.
  '1b6pfkr':
    'Tres de cuatro. La banda A da {0} K con un intervalo de {1} a {2} K y falla por {3} K. Un intervalo del {4} por ciento falla aproximadamente una vez de cada veinte, y con solo cuatro bandas un fallo no es señal de que el método esté mal. En {5} repeticiones con semilla fija el intervalo cubre el valor verdadero el {6} por ciento de las veces.',
  // Read the four intervals in the “Brightness temperature” rows of Planet X with “assume none” and count those that include 2,100 K.
  '1a2l44x':
    'Lee los cuatro intervalos de las filas «Temperatura de brillo» del Planeta X con «suponer que no hay» y cuenta los que incluyen {0} K.',
  // From 0.34 to 0.36, about ±0.007. Twenty-four points with 3 percent noise each fix a Lambert albedo to about two percent. The interval covers the true albedo 94 percent of the time over 2,000 seeded curves, a little under 95 because a curve the fit refuses is counted as not covered.
  '1u4poj2':
    'De {0} a {1}, unos ±{2}. Veinticuatro puntos con un {3} por ciento de ruido cada uno fijan un albedo de Lambert con una incertidumbre de alrededor del dos por ciento. El intervalo cubre el albedo verdadero el {4} por ciento de las veces en {5} curvas con semilla fija, algo menos de {6} porque una curva que el ajuste rechaza se cuenta como no cubierta.',
  // Choose Planet P and read the two ends of the 95 percent interval in the “Geometric albedo of a Lambert sphere that fits” row.
  f85ns5:
    'Elige el Planeta P y lee los dos extremos del intervalo del {0} por ciento en la fila «Albedo geométrico de la esfera de Lambert que ajusta».',
};
