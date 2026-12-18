// Spanish for what the checks of js/data/investigations/the-suns-motion.js say (js/i18n/messageSpeech.js).
// Keyed by the sentence with its numbers cut out; {0}, {1}, ... are its numbers from the left,
// written the Spanish way. `node tools/lesson-messages.mjs <module> --es` lists each with its English.
export default {
  '5xc077':
    'Comprueba a qué lado de cada eje queda la cruz: a la izquierda del eje vertical la U es negativa, y por debajo del eje horizontal la V es negativa.',
  '11fen9s':
    'Vuelve a leer la cruz contra los ejes: desde la cruz, traza una línea recta hasta el eje U y otra recta hasta el eje V.',
  '1fxoqot':
    'La cruz es la velocidad media de las estrellas tal como la ve el Sol. Toma la U, la V y la W del Sol de la lista con los botones de lectura, y comprueba el signo de cada una con la cruz y los ejes.',
  of2ap1:
    'La lista da la V respecto del sistema fijado en «Medir la V del Sol respecto de». Ponlo en la media de estas estrellas y luego toma V otra vez.',
  icvip1:
    'Cada valor viene con una incertidumbre, la dispersión de las estrellas dividida entre la raíz cuadrada de cuántas hay. Respecto de estas estrellas el Sol se mueve hacia el centro galáctico, a lo largo de la rotación y hacia el norte, con la rapidez que calculó la página.',
  '13yyvxf':
    'Pon «Usar estrellas más cercanas que» en {0} pc y «Medir la V del Sol respecto de» en la media de estas estrellas, y luego toma la U, la V y la W del Sol de la lista.',
  v5wa4n:
    'La muestra menor tiene tan pocas estrellas que su incertidumbre es de varios km/s y la U podría caer casi en cualquier parte dentro de ella. Elige un límite mayor para la muestra menor.',
  '1ihu4aq':
    'Tus dos muestras tienen casi el mismo número de estrellas, así que la incertidumbre no puede cambiar mucho entre ellas. Elige límites con los que una muestra tenga al menos la mitad más de estrellas que la otra.',
  psn2d3:
    'La muestra con más estrellas debería tener la menor incertidumbre. Comprueba que la muestra menor esté en las tres primeras filas.',
  '4kd11j':
    'Las dos muestras dan una U cercana a la de la otra, y la muestra mayor tiene la menor incertidumbre: la incertidumbre de una media es la dispersión de las estrellas dividida entre la raíz cuadrada de cuántas hay.',
  joennm:
    'El primer valor no se tomó en el sistema de Strömberg. Pon «Medir la V del Sol respecto de» en el LSR por la corrección de Strömberg y toma V otra vez.',
  '1wlvnas':
    'El segundo valor no se tomó en el sistema de Schönrich. Pon «Medir la V del Sol respecto de» en el LSR de Schönrich et al. y toma V otra vez.',
  tjc6h1:
    'Ambos están publicados, y tus dos valores difieren en mucho más que la incertidumbre de cualquiera de ellos. La muestra no decide: la elección es un supuesto, y todo lo que sigue (la rapidez del Sol respecto del LSR, el ápex) depende de ella.',
  '13ue9qj':
    'Usa {0} pc. Toma V con el sistema de Strömberg y luego con el de Schönrich. Si un valor está lejos de ambos, comprueba el límite de distancia; si los dos se parecen, comprueba que el control del sistema cambió entre ellos.',
};
