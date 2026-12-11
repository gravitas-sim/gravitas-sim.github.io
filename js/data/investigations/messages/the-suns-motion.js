// Spanish for what the checks of js/data/investigations/the-suns-motion.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // Check which side of each axis the cross sits on: left of the vertical axis is a negative U, below the horizontal axis a negative V.
  '5xc077':
    'Comprueba a qué lado de cada eje queda la cruz: a la izquierda del eje vertical la U es negativa, y por debajo del eje horizontal la V es negativa.',
  // Read the cross against the axes again: from the cross, run straight across to the U axis and straight over to the V axis.
  '11fen9s':
    'Vuelve a leer la cruz contra los ejes: desde la cruz, traza una línea recta hasta el eje U y otra recta hasta el eje V.',
  // The cross is the stars’ mean velocity as the Sun sees it. The Sun’s own motion is minus that mean, so its signs are the opposite of the stars’.
  '1dg1moi':
    'La cruz es la velocidad media de las estrellas tal como la ve el Sol. El movimiento propio del Sol es menos esa media, así que sus signos son los opuestos a los de las estrellas.',
  // The list gives V against the frame set under “Measure the Sun’s V against”. Set it to the mean of these stars, then take V again.
  of2ap1:
    'La lista da la V respecto del sistema fijado en «Medir la V del Sol respecto de». Ponlo en la media de estas estrellas y luego toma V otra vez.',
  // Each value comes with an uncertainty, the scatter of the stars divided by the square root of how many there are. Relative to these stars the Sun is moving toward the Galactic center, along the rotation and northward, at the speed the page worked out.
  icvip1:
    'Cada valor viene con una incertidumbre, la dispersión de las estrellas dividida entre la raíz cuadrada de cuántas hay. Respecto de estas estrellas el Sol se mueve hacia el centro galáctico, a lo largo de la rotación y hacia el norte, con la rapidez que calculó la página.',
  // Set “Use stars closer than” to 100 pc and “Measure the Sun’s V against” to the mean of these stars, then take the Sun’s U, V and W from the list.
  '13yyvxf':
    'Pon «Usar estrellas más cercanas que» en {0} pc y «Medir la V del Sol respecto de» en la media de estas estrellas, y luego toma la U, la V y la W del Sol de la lista.',
  // The smaller sample holds so few stars that its uncertainty is several km/s and U could land almost anywhere in it. Choose a larger limit for the smaller sample.
  v5wa4n:
    'La muestra menor tiene tan pocas estrellas que su incertidumbre es de varios km/s y la U podría caer casi en cualquier parte dentro de ella. Elige un límite mayor para la muestra menor.',
  // Your two samples hold nearly the same number of stars, so the uncertainty cannot change much between them. Choose limits that change the number of stars by at least half again.
  '1ihu4aq':
    'Tus dos muestras tienen casi el mismo número de estrellas, así que la incertidumbre no puede cambiar mucho entre ellas. Elige límites con los que una muestra tenga al menos la mitad más de estrellas que la otra.',
  // The sample with more stars should have the smaller uncertainty. Check that the smaller sample is in the first three rows.
  psn2d3:
    'La muestra con más estrellas debería tener la menor incertidumbre. Comprueba que la muestra menor esté en las tres primeras filas.',
  // Both samples give a U close to the other, and the larger sample has the smaller uncertainty: an uncertainty of a mean is the stars’ scatter divided by the square root of how many there are.
  '4kd11j':
    'Las dos muestras dan una U cercana a la de la otra, y la muestra mayor tiene la menor incertidumbre: la incertidumbre de una media es la dispersión de las estrellas dividida entre la raíz cuadrada de cuántas hay.',
  // The first value was not taken in the Strömberg frame. Set “Measure the Sun’s V against” to the LSR by Strömberg’s correction and take V again.
  joennm:
    'El primer valor no se tomó en el sistema de Strömberg. Pon «Medir la V del Sol respecto de» en el LSR por la corrección de Strömberg y toma V otra vez.',
  // The second value was not taken in the Schönrich frame. Set “Measure the Sun’s V against” to the LSR of Schönrich et al. and take V again.
  '1wlvnas':
    'El segundo valor no se tomó en el sistema de Schönrich. Pon «Medir la V del Sol respecto de» en el LSR de Schönrich et al. y toma V otra vez.',
  // Both are published, and your two values differ by far more than the uncertainty of either. The sample does not decide: the choice is an assumption, and everything that follows (the Sun’s speed against the LSR, the apex) depends on it.
  tjc6h1:
    'Ambos están publicados, y tus dos valores difieren en mucho más que la incertidumbre de cualquiera de ellos. La muestra no decide: la elección es un supuesto, y todo lo que sigue (la rapidez del Sol respecto del LSR, el ápex) depende de ella.',
  // Use 100 pc. Take V with the Strömberg frame, then with the Schönrich frame. If a value is far from both, check the distance limit; if the two are alike, check that the frame control changed between them.
  '13ue9qj':
    'Usa {0} pc. Toma V con el sistema de Strömberg y luego con el de Schönrich. Si un valor está lejos de ambos, comprueba el límite de distancia; si los dos se parecen, comprueba que el control del sistema cambió entre ellos.',
};
