// Spanish for what the checks of js/data/investigations/the-beat-of-a-star.js say (js/i18n/messageSpeech.js).
// Keyed by the sentence with its numbers cut out; {0}, {1}, ... are its numbers from the left,
// written the Spanish way. `node tools/lesson-messages.mjs <module> --es` lists each with its English.
export default {
  '11p8wj6':
    'Un periodo de {0} días, {1} horas, con un pico de {2} días de ancho. El pico es estrecho porque la serie contiene casi cuarenta ciclos: un periodo equivocado dejaría los últimos ciclos muy desfasados respecto del primero.',
  penhh4:
    'Elige «SU Draconis (una estrella RR Lyrae), toda la serie» y «La búsqueda de periodo», y lee «Pico más alto de la búsqueda de periodo» y «Anchura de ese pico (a media potencia)», ambos en días.',
  '7wxiqm':
    '{0} ± {1} días, una precisión del {2} por ciento, y una estrella que varía {3} magnitudes, un factor de {4} en brillo, en la banda de TESS. El periodo publicado es {5} días: esta serie lo obtiene con una precisión de una parte en {6}. El bootstrap trata los puntos como independientes, así que su error es una cota inferior.',
  '408y3p':
    'Elige «Plegada con un periodo» (o quédate en la búsqueda) y lee «Periodo (refinado con una serie de Fourier)», «Error del periodo (bootstrap)» y «Amplitud, de pico a pico».',
  g6j41r:
    '{0} días, el doble de {1}. La curva es tan delgada como antes y ahora se repite dentro del pliegue: un pliegue con el doble del periodo (o con cualquier múltiplo entero) no es erróneo, solo redundante, y por eso el periodo que hay que dar es el más corto que pliega la curva sobre sí misma. Prueba también «la mitad del periodo»: cada pliegue cubre entonces medio ciclo, y las dos mitades de la curva verdadera caen una sobre otra como una banda, no como una sola curva.',
  zf5oui:
    'Pon «Plegar con» en «el doble del periodo», con «Plegada con un periodo» como imagen, y lee «Periodo que usa el pliegue».',
  '1u21gp0':
    '{0} días, {1} días más largo de lo debido. Parece poco, pero es un error nuevo en cada ciclo, y {2} ciclos de ellos se suman: el último ciclo queda desfasado respecto del primero en buena parte de un ciclo, así que los puntos ya no se alinean. Una búsqueda de periodo es la búsqueda del periodo con el que sí lo hacen.',
  '11155hl':
    'Pon «Plegar con» en «el periodo», «Periodo, por encima o por debajo del mejor» en +{0} %, y lee «Periodo que usa el pliegue».',
  gu9wjg:
    '{0} ± {1} días en {2} ciclos. El periodo publicado es {3} días, del que dista un {4} por ciento. El error aquí es un {5} por ciento del periodo, frente a un {6} por ciento para SU Draconis, y el pico de la búsqueda de periodo tiene {7} días de ancho: con tan pocos ciclos la serie no puede distinguir periodos cercanos.',
  '15c4xes':
    'Elige «Eta Aquilae (una cefeida), toda la serie» y lee «Periodo (refinado con una serie de Fourier)», «Error del periodo (bootstrap)» y «Ciclos en la serie».',
  '1lliu2j':
    'Una lectura se tomó de una estrella distinta de la que nombra su fila. Toma la primera en «SU Draconis, toda la serie» y las otras dos en «SU Draconis, vista una vez por noche», ambas con la búsqueda de periodo.',
  '1ebc5kd':
    'La serie completa tiene su pico en el periodo verdadero; vista una vez por noche, el pico más alto está en {0} días, tres veces el periodo verdadero de la estrella, y es la respuesta equivocada. La búsqueda tiene además picos en {1} y {2} días con una potencia a menos de un dos por ciento de la suya; con estos datos nada en los números dice cuál es el de la estrella. Plegada con {3} días la estrella parece variar {4} magnitudes, el doble de las {5} de la serie completa. Los {6} días de anchura son lo bien que {7} puntos nocturnos pueden situar un pico, así que {8} vale por cualquier periodo dentro de ese ancho, y el paso siguiente halla los falsos periodos que caen ahí.',
  icb3xv:
    'Elige «SU Draconis, toda la serie» con «La búsqueda de periodo» y lee «Pico más alto de la búsqueda de periodo»; luego elige «SU Draconis, vista una vez por noche» y lee «Pico más alto de la búsqueda de periodo» y «Anchura de ese pico (a media potencia)».',
  '1xby94i':
    'Elige «SU Draconis (una estrella RR Lyrae), toda la serie» y lee «Primer alias, {0} por día más largo» y «Segundo alias, {1} por día más corto».',
  '1v022et':
    'Mira la búsqueda de la serie completa: solo se alza el pico alto en el periodo verdadero; las otras dos marcas están sobre una búsqueda casi vacía. Luego mira la búsqueda de una vez por noche, donde hay picos en las tres.',
  gfql2s:
    '{0} y {1} días: en la búsqueda de una vez por noche se alzan picos casi exactamente en esos periodos, uno de ellos el más alto, y desaparecen en la serie completa, donde solo el periodo verdadero es un pico. Pertenecen al muestreo, no a la estrella. Un alias es una frecuencia que difiere de la verdadera en un número entero de muestreos por día. La frecuencia verdadera es {2} por día, y {3} − {4} y {5} + {6} dan {7} días y {8} días.',
};
