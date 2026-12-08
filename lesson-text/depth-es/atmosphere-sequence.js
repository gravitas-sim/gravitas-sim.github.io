// Las investigaciones de atmósfera, más a fondo: las palabras en español, paso a paso con ../atmosphere-sequence.js (D-R10-81).
// Sin lectura por una persona que lea español con fluidez.

// Por qué Venus es caliente, pasos más profundos: paso a paso con el inglés.
export const WHY_VENUS_IS_HOT_DEEPER = {
  steps: {
    'earth-without-clouds-predict': {
      title: 'La Tierra sin albedo: tu estimación',
      body: 'La Tierra refleja el 30,6 por ciento de la luz solar que le llega, y con ese albedo su temperatura de equilibrio es 254 K. Supón que no reflejara nada: un planeta que lo absorbe todo. La temperatura va como la raíz cuarta de la luz solar absorbida.\n\nComprométete con un número. Queda sin marcar hasta que hayas leído el instrumento.',
      prompt:
        'La temperatura de equilibrio de la Tierra con albedo 0 será de unos',
    },
    'earth-without-clouds': {
      title: 'La Tierra sin albedo',
      body: 'El albedo de Bond fija cuánta luz solar absorbe un planeta. Pon el planeta en <strong>Tierra</strong>, cambia el albedo a <strong>la mía</strong> y ponlo en <strong>0</strong>: un planeta que lo absorbe todo. Lee la nueva temperatura de equilibrio y cuánto más cálida es que con el propio albedo de la Tierra, 254 K.',
      fields: [
        { label: 'Temperatura de equilibrio de la Tierra con albedo 0' },
        { label: 'Cuánto más cálida que con su propio albedo' },
      ],
    },
    'earth-without-clouds-compared': {
      title: 'Tu estimación y el instrumento',
      body: 'Debajo están tu estimación y la temperatura de equilibrio que leíste con albedo 0.',
      compare:
        'Pon tu estimación junto a la lectura: perder todo el albedo calienta la Tierra en menos de una décima, porque la temperatura sigue la raíz cuarta de la luz solar absorbida.',
    },
    'what-the-depth-depends-on': {
      title: 'De qué depende la profundidad ajustada',
      body: 'Hallaste la profundidad óptica con la que el modelo gris da a Venus su temperatura superficial medida. Un número ajustado depende de los supuestos del modelo en el que se ajustó.',
      prompt:
        '¿De qué supuesto del modelo gris depende más directamente la profundidad que hallaste?',
      options: [
        'De que la opacidad es la misma en todas las longitudes de onda: con la opacidad real, que depende de la longitud de onda, haría falta otra profundidad',
        'De que las nubes de Venus son de ácido sulfúrico',
        'De que la atmósfera termina en el nivel de 1 bar',
        'De nada: una profundidad óptica es una propiedad medida de la atmósfera, no un número ajustado',
      ],
      misconceptions: [
        {
          say: 'El modelo no sabe de qué están hechas las nubes ni el gas. Tiene un número libre, la profundidad óptica, y la temperatura de equilibrio de la que parte.',
        },
        {
          say: 'Nada en el modelo se fija a 1 bar. La columna gris tiene un tope, con profundidad óptica cero, donde se encuentra con el espacio, y ningún otro nivel fijo.',
        },
        {
          say: 'Aquí la profundidad se ajusta a una temperatura, no se mide. El mismo planeta dio dos números en dos modelos, y un modelo con otros supuestos daría un tercero.',
        },
      ],
      hints: [
        '¿Qué palabra del nombre del modelo es un supuesto sobre la longitud de onda?',
      ],
      because:
        'La profundidad se ajusta bajo el supuesto de que la opacidad es gris, la misma en todas las longitudes de onda, sin convección, sin nubes y sin luz solar absorbida dentro de la atmósfera. La opacidad real depende de la longitud de onda, y la luz solar y el infrarrojo del planeta se absorben de maneras muy distintas, así que la profundidad que reproduce una temperatura superficial depende del supuesto.',
    },
    'how-thick-is-venus': {
      title: '¿Con qué rapidez se enrarece el aire?',
      body: 'En una atmósfera isoterma la presión baja en el mismo factor, 1/e o un 37 por ciento, en cada <strong>altura de escala</strong> <em>H</em> = <em>kT</em>/(<em>μm</em><sub>u</sub><em>g</em>). No es el grosor de la atmósfera: no hay un tope. Lee la altura de escala de <strong>Venus</strong> a su temperatura superficial, y la de la <strong>Tierra</strong>.',
      fields: [
        { label: 'Altura de escala de Venus' },
        { label: 'Altura de escala de la Tierra' },
      ],
    },
  },
};

// Dos modelos de efecto invernadero, pasos más profundos: paso a paso con el inglés.
export const TWO_GREENHOUSE_MODELS_DEEPER = {
  steps: {
    'mars-predict': {
      title: 'Marte: ¿qué número es mayor?',
      body: 'Marte tiene una atmósfera fina, y su temperatura superficial medida, 210 K, está a una fracción de kelvin de su temperatura de equilibrio. Los dos modelos se ajustarán a esa temperatura.',
      prompt: 'El número que da a Marte 210 K será mayor para&hellip;',
      options: [
        'el modelo de una capa: su emisividad',
        'el modelo gris: su profundidad óptica',
        'ninguno: los dos números serán iguales',
        'ninguno: Marte necesita un número grande en los dos modelos',
      ],
      hints: [
        'Para un número muy pequeño, ¿qué modelo calienta más el suelo por cada unidad? El modelo que calienta más deprisa necesita menos de su número para cerrar la misma diferencia pequeña.',
      ],
      because:
        'La emisividad es la mayor de las dos. Con valores pequeños, la columna gris calienta el suelo más deprisa por unidad de su número que una capa, así que necesita menos para cerrar la misma diferencia pequeña. Los dos números son diminutos, porque la temperatura medida de Marte está a una fracción de kelvin de su temperatura de equilibrio.',
    },
    'mars-barely-a-greenhouse': {
      title: 'Marte en los dos modelos',
      body: 'Pon el planeta en <strong>Marte</strong> y lee la emisividad de una capa y la profundidad óptica que dan su temperatura superficial medida, 210 K.',
      fields: [
        { label: 'Emisividad que da 210 K' },
        { label: 'Profundidad óptica que da 210 K' },
      ],
    },
    'one-unit-two-models': {
      title: 'Una unidad en cada modelo',
      body: 'Los dos modelos tienen números libres distintos, así que para compararlos en pie de igualdad da a cada uno el mismo número, 1: es la comparación de números iguales, y la unidad se elige solo para poder poner lado a lado las dos temperaturas del suelo. Pon el planeta en <strong>Tierra</strong>. Da al modelo de una capa una emisividad de <strong>1</strong> (una capa que absorbe todo el infrarrojo) y al modelo gris una profundidad óptica de <strong>1</strong>. Lee la temperatura del suelo que da cada uno.',
      fields: [
        {
          label: 'Temperatura del suelo, modelo gris con profundidad óptica 1',
        },
        { label: 'Temperatura del suelo, una capa con emisividad 1' },
      ],
    },
    'limits-of-gray': {
      title: 'Dónde se detiene el modelo gris',
      body: 'El perfil gris es la solución de Eddington. Existe una solución gris numéricamente exacta y el instrumento la dibuja discontinua. Mira lo alto de la atmósfera, con profundidad óptica 0, y lee cuánto más cálida es la curva de Eddington que la gris exacta, como porcentaje.\n\nEsa diferencia es el error de la aproximación. Un límite mayor es la palabra <em>gris</em>: la opacidad real depende de la longitud de onda, y la luz solar y el infrarrojo del planeta se absorben de maneras muy distintas, algo que este modelo no puede representar.',
      fields: [{ label: 'Eddington frente al gris exacto, arriba' }],
    },
  },
};

// El Sol que gira, pasos más profundos: paso a paso con el inglés (Prompt 194, parte 2).
export const THE_TURNING_SUN_DEEPER = {
  steps: {
    'a-southern-group': {
      title: 'Un segundo grupo, en el sur',
      body: 'G3 es el grupo más grande de las imágenes, a 20 grados al sur. Elige <strong>G3</strong> con los mismos días (1 a 9) y lee su <strong>velocidad sideral</strong> y la incertidumbre de esa velocidad.',
      fields: [
        { label: 'Velocidad sideral de G3 (grados por día)' },
        { label: 'La incertidumbre de esa velocidad (grados por día)' },
      ],
    },
    'the-law-at-two-latitudes': {
      title: 'Lo que dice la ley de referencia en cada uno',
      body: 'La ley de referencia, Howard, Harvey y Forgach (1990), da la velocidad a cualquier latitud con una forma fija, <em>A</em> + <em>B</em> sen<sup>2</sup>(latitud) + <em>C</em> sen<sup>4</sup>(latitud). Los coeficientes son tres números fijos: <em>A</em> es la velocidad en el ecuador, y <em>B</em> y <em>C</em> dicen cuánto más despacio gira el Sol hacia los polos. Se midió sobre rasgos magnéticos, no sobre manchas, y se copió del artículo sin volver a leerlo aquí. Lee lo que predice a la latitud de G1 y a la de G3: cambia entre los dos grupos.',
      fields: [
        {
          label:
            'La velocidad de la ley a la latitud de G1, 7,3 grados (grados por día)',
        },
        {
          label:
            'La velocidad de la ley a la latitud de G3, −20,1 grados (grados por día)',
        },
      ],
    },
    'solid-or-not': {
      title: '¿Es el Sol una bola sólida?',
      body: 'Si el Sol girara como una bola sólida, todas las manchas tendrían la misma velocidad sideral. G1 gira a 14,13 &plusmn; 0,06 grados al día y G3 a 13,48 &plusmn; 0,06, que difieren en 0,66.',
      prompt: '¿Qué dicen estos dos grupos?',
      options: [
        'La diferencia va en el sentido que da la ley, el grupo más cercano al ecuador más rápido, pero los grupos se dispersan unos 0,3 grados al día entre sí, así que dos grupos sugieren y no pueden decidirlo solos',
        'Lo deciden: 0,66 es más de diez veces la incertidumbre de 0,06 de cada uno',
        'Son iguales dentro del error, así que el Sol es una bola sólida',
        'Muestran que la rotación del Sol cambia de un día a otro',
      ],
      misconceptions: [
        {
          say: 'Una diferencia de 0,66 queda muy fuera del 0,06 del ajuste, así que por esa medida no son iguales. Pero la incertidumbre del ajuste no es la única, y ese es el punto de la respuesta.',
        },
        {
          say: 'El 0,06 es solo lo bien que las marcas de un grupo caen sobre una recta. Los grupos también difieren entre sí, unos 0,3 grados al día, por motivos que una colocación no ve (crecen, se dividen). Frente a ± 0,43, la diferencia de los dos grupos es de cerca de 1,5, no de 10.',
        },
        {
          say: 'Cada velocidad es un ajuste a nueve días de un grupo, así que de ella no se puede leer un cambio de un día a otro.',
        },
      ],
      hints: [
        '¿Cuál es la incertidumbre de la diferencia una vez que se cuenta la dispersión entre grupos?',
      ],
      because:
        'El sentido es el correcto y el tamaño no lo deciden dos grupos: 0,66 frente a unos 0,43 una vez contada la dispersión entre grupos. Que la superficie del Sol gira más deprisa en el ecuador se estableció siguiendo muchísimos grupos y rasgos durante un siglo; dos grupos son dos puntos.',
    },
    'near-the-limb': {
      title: 'Una marca cerca del borde',
      body: 'G1 sigue en el disco el día 7, cerca del borde. Pon el día en <strong>7</strong> y lee el <strong>mu</strong> de G1, el coseno del ángulo desde el centro del disco visto desde el Sol (1 en el centro, 0 en el borde), y la incertidumbre de su longitud.',
      fields: [
        { label: 'El mu de G1 el día 7' },
        { label: 'La incertidumbre de su longitud' },
      ],
    },
    'fit-the-equatorial-term': {
      title: 'Ajustar el único coeficiente que los grupos pueden fijar',
      body: 'Dos grupos, a dos latitudes, dan dos números. La ley tiene tres coeficientes. Así que ajusta solo el <strong>término ecuatorial A</strong> y mantén los otros dos en los valores de la ley. Elige el modo <strong>Ajustar el término ecuatorial</strong> y lee A, su incertidumbre y el chi cuadrado.',
      fields: [
        { label: 'El término ecuatorial A ajustado (grados por día)' },
        { label: 'La incertidumbre de A (grados por día)' },
      ],
    },
    'three-from-two': {
      title: '¿Por qué no ajustar los tres?',
      body: 'Elige el modo <strong>Ajustar los tres coeficientes</strong>. El instrumento lo rechaza.',
      prompt: '¿Por qué lo rechaza?',
      options: [
        'Dos latitudes fijan dos números: con tres coeficientes que hallar hay infinitas curvas que pasan por los dos grupos, y los datos no pueden elegir',
        'Las marcas tienen demasiado ruido: con más días podría ajustarlo',
        'La ley está mal, así que no se puede ajustar',
        'Ajustar tres números es demasiada aritmética para un navegador',
      ],
      misconceptions: [
        {
          say: 'El ruido ensancharía la incertidumbre, no prohibiría el ajuste. Más días de los mismos dos grupos no ayudarían: añadirían precisión a las mismas dos latitudes, y la curva sigue libre entre ellas y más allá.',
        },
        {
          say: 'El rechazo trata de cuántas latitudes hay, no de la ley: con tres o más latitudes distintas se permite el mismo ajuste, con sus incertidumbres.',
        },
      ],
      hints: ['¿Cuántos números te dan dos grupos?'],
      because:
        'Dos latitudes dan dos números, y una curva con tres coeficientes libres tiene toda una familia de ajustes por ellos. El instrumento dice cuántas latitudes necesita en vez de devolver coeficientes que parecen exactos y no significan nada.',
    },
    'why-the-scatter': {
      title: '¿Están las marcas de G3 sobre una recta?',
      body: 'Elige <strong>Seguir un grupo</strong> y G3 otra vez. Lee el chi cuadrado por grado de libertad: cerca de 1 cuando las marcas caen sobre la recta hasta donde dicen sus incertidumbres, mayor cuando no.',
      fields: [{ label: 'Chi cuadrado por grado de libertad de G3' }],
    },
  },
};

// El poder del Sol, pasos más profundos: paso a paso con el inglés (Prompt 194, parte 2).
export const THE_SUNS_POWER_DEEPER = {
  steps: {
    'the-fall-and-its-cause': {
      title: 'El flujo cae a lo largo de los seis días',
      body: 'Con los seis días y la corrección activada, lee cuánto cayó el flujo en la Tierra del primer día al último, y cuánto cayó el flujo a 1 UA.',
      fields: [
        { label: 'La caída en la Tierra (W/m²)' },
        { label: 'La caída a 1 UA (W/m²)' },
      ],
    },
    'how-sure-is-the-mean': {
      title: '¿Cuán segura es la media?',
      body: 'La media de los seis días corregidos tiene una incertidumbre dada por la dispersión de los días dividida entre la raíz de seis. Léela, y la incertidumbre que da a la luminosidad.',
      fields: [
        { label: 'La incertidumbre del flujo medio (W/m²)' },
        { label: 'La incertidumbre de la luminosidad (× 10²² W)' },
      ],
    },
    'seven-more-rows': {
      title: 'Siete filas más',
      body: 'Después de los seis días el archivo tiene siete filas más, del 10 al 16 de mayo, cada una con 0,0 y una incertidumbre de 0,0. La media de la pantalla es la media de los seis días.',
      prompt:
        'Si esas siete filas se contaran como días en la media, la media&hellip;',
      options: [
        'bajaría algo más de la mitad: seis días reales y siete ceros dan un promedio muy inferior a cualquier día real, y el resultado sería un error, no una media mejor',
        'quedaría igual: la media de la pantalla ya las deja fuera, así que nada de ella depende de ellas',
        'bajaría un pelo, dentro de la incertidumbre que tiene ahora: siete días más solo hacen la media más estable',
        'subiría hacia el valor verdadero: más días acercan siempre una media a la verdad',
      ],
      misconceptions: [
        {
          say: 'La media de la pantalla las deja fuera porque el instrumento lo hace; la pregunta es qué sería si estuvieran dentro. Un cero no suma nada, pero cuenta como un día en el divisor, así que siete de ellos bajarían mucho la media.',
        },
        {
          say: 'Más días hacen una media más estable solo cuando cada uno es una medida de lo mismo. Siete ceros están muy lejos de los seis valores reales, así que bajarían la media mucho más que su incertidumbre, no la reducirían.',
        },
        {
          say: 'Una media se acerca a la verdad solo con medidas reales. Un valor que no es una medida la aleja: aquí, hacia cero.',
        },
      ],
      hints: [
        'De trece días en una media, ¿cuántos llevarían una medida real y cuántos un cero?',
      ],
      because:
        'La media bajaría algo más de la mitad, a unos 630 W/m² desde 1361: seis días reales de unos 1361 y siete de 0,0 dan 6/13 del valor real, y la luminosidad bajaría con ella. Las siete filas son valores de relleno: 0,0 con una incertidumbre de 0,0 es como el archivo marca un día sin valor, no una medida de ausencia de luz solar (el Sol no se apaga, y una incertidumbre de 0,0 les daría un peso infinito en una media ponderada). La media y la luminosidad de arriba usan solo los seis días medidos. Los ceros silenciosos en una serie son una de las formas más comunes de que una media salga mal sin parecerlo.',
    },
    'the-quoted-uncertainty': {
      title: '¿Qué incertidumbre es mayor?',
      body: 'El archivo cita una incertidumbre de medida de 0,27 a 0,32 W/m² para cada día. La media de los seis días tiene una incertidumbre de 0,15 W/m² por su dispersión.',
      prompt: '¿Qué relación hay entre las dos, y qué dice sobre el 0,15?',
      options: [
        'La citada es cerca del doble de la basada en la dispersión: el 0,15 deja fuera de lo que el propio instrumento es incierto, que los días comparten, y por eso promediar no lo quita',
        'El 0,15 es correcto y la citada es demasiado cauta: promediar seis días la divide entre √6',
        'Deben ser iguales, pues describen la misma medida',
        'La citada es para un día, así que nada tiene que ver con la media de seis',
      ],
      misconceptions: [
        {
          say: 'Promediar reduce la dispersión que es independiente de un día a otro. Una parte de la incertidumbre de un instrumento, su calibración por ejemplo, es la misma cada día, así que seis días no la reducen.',
        },
      ],
      hints: [
        'Si una calibración se desvía un poco, ¿se desvía lo mismo cada día?',
      ],
      because:
        'El doble. La dispersión de seis días dice cuán bien concuerdan entre sí; la incertidumbre citada del instrumento cubre además lo que comparten. Una afirmación justa de la potencia del Sol con estos días lleva la mayor, cerca de un 0,02 por ciento, y ninguna incluye el cambio real del Sol a lo largo de los días.',
    },
  },
};

// ¿Qué tan caliente está el lado diurno? y Fases y albedo, pasos más profundos: paso a paso con el inglés (Prompt 202).
export const HOW_HOT_IS_THE_DAY_SIDE_DEEPER = {
  steps: {
    'planet-y-misfit-predict': {
      title: '¿Pueden ajustarse estas cuatro con un cuerpo negro?',
      body: 'Un cuerpo negro ajustó las cuatro profundidades del planeta X. Las cuatro del planeta Y son las mismas, salvo en la banda C.',
      prompt:
        '¿Puede una sola temperatura de cuerpo negro ajustar las cuatro profundidades del planeta Y?',
      options: [
        'Sí, tan bien como ajustó al planeta X, con una temperatura entre las bandas',
        'Sí, pero solo a una temperatura menor que la del planeta X',
        'No: su chi cuadrado más bajo estará muy por encima del del planeta X, sea cual sea la temperatura',
        'No se puede decir: un chi cuadrado nunca dice que un modelo esté mal',
      ],
      hints: [
        'Una sola temperatura tiene que servir para tres bandas que coinciden con el planeta X y una que no. ¿Puede acertar con ambas?',
      ],
      because:
        'No. Las tres bandas transparentes llevan la temperatura hacia la del planeta X y la banda C la baja, así que cualquier valor único falla al menos una de ellas por muchas veces el ruido. El paso siguiente halla cuánto.',
    },
    'planet-y-misfit': {
      title: '¿Puede un cuerpo negro ajustar al planeta Y?',
      body: 'Quédate con el <strong>Planeta Y</strong> y mueve <strong>Mi temperatura de cuerpo negro</strong> para hallar el chi cuadrado más bajo que da una sola temperatura a las cuatro profundidades. Sigue hasta que moverla en cualquier sentido haga mayor el chi cuadrado. Toma ese chi cuadrado. El mejor del planeta X fue 6,5.',
      fields: [{ label: 'El chi cuadrado más bajo del planeta Y' }],
    },
    'the-manifest': {
      title: 'Compara las lecturas con el manifiesto',
      body: 'El manifiesto de verdad del planeta X dice que su cuerpo negro está a <strong>2100 K</strong>. Con la luz reflejada en <strong>suponer que no hay</strong>, cuenta cuántos de los cuatro intervalos del 95 por ciento contienen 2100 K.',
      fields: [{ label: 'Intervalos que contienen 2100 K' }],
    },
  },
};

export const PHASES_AND_ALBEDO_DEEPER = {
  steps: {
    'the-interval': {
      title: '¿Qué tan bien fija la curva el albedo?',
      body: 'El ajuste del planeta P viene con un intervalo del 95 por ciento. Lee sus extremos <strong>inferior</strong> y <strong>superior</strong>.',
      fields: [
        { label: 'Extremo inferior del intervalo' },
        { label: 'Extremo superior del intervalo' },
      ],
    },
    'why-another-factor': {
      title: 'Otra esfera, otro factor',
      body: 'La curva del planeta Q se hizo con una esfera de <strong>Lommel-Seeliger</strong>, una ley de superficie distinta que se oscurece hacia el borde del disco de otra manera que una esfera de Lambert.',
      prompt:
        'Para el mismo brillo a fase llena, ¿por qué una esfera de Lommel-Seeliger tendría otro factor entre su albedo geométrico y su albedo de Bond?',
      options: [
        'El factor es la integral de fase, la integral de la curva sobre todos los ángulos, y otra ley de superficie da otra curva y por tanto otra integral',
        'El factor es 3/2 para toda esfera, así que las dos esferas deben tener el mismo albedo de Bond',
        'El factor cambia con el ruido de los puntos, que es mayor para el planeta Q',
        'El factor depende de lo lejos que esté el planeta de su estrella, y el planeta Q está más cerca',
      ],
      misconceptions: [
        {
          say: 'El 3/2 es propio de una esfera de Lambert. Viene de la función de fase de esa esfera, y otra ley de superficie tiene otra función de fase.',
        },
        {
          say: 'El ruido dispersa los puntos; no cambia la ley de superficie. El factor es una propiedad de la esfera, no de la medida.',
        },
        {
          say: 'El planeta Q está a la misma distancia que el planeta P. La distancia fija cuánta luz llega al planeta, no el factor entre los dos albedos.',
        },
      ],
      hints: [
        'La integral de fase es la integral de la curva de fase sobre todos los ángulos. ¿Qué le pasa si la curva tiene otra forma?',
      ],
      because:
        'Una esfera de Lommel-Seeliger tiene una integral de fase de 1,64 y no el 3/2 de una esfera de Lambert. Para el mismo brillo a fase llena su albedo de Bond sería cerca de un 9 por ciento mayor, 1,64 frente a 1,5 veces el albedo geométrico. Así que el factor entre los dos albedos es una propiedad de la superficie, y el instrumento no da albedo para el planeta Q en lugar del albedo de la esfera equivocada.',
    },
  },
};

export default {
  'why-venus-is-hot': WHY_VENUS_IS_HOT_DEEPER,
  'two-greenhouse-models': TWO_GREENHOUSE_MODELS_DEEPER,
  'the-turning-sun': THE_TURNING_SUN_DEEPER,
  'the-suns-power': THE_SUNS_POWER_DEEPER,
  'how-hot-is-the-day-side': HOW_HOT_IS_THE_DAY_SIDE_DEEPER,
  'phases-and-albedo': PHASES_AND_ALBEDO_DEEPER,
};
