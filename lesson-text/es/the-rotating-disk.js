// El disco que gira - español, paso a paso con ../the-rotating-disk.js.
export default {
  title: 'El disco que gira',
  subtitle:
    'Las constantes de Oort y la curva de rotación de la Vía Láctea, a partir de datos, y luego un modelo de masa',
  objectives: [
    'Medir las constantes de Oort A y B a partir de los movimientos propios de estrellas cercanas, con incertidumbres',
    'Decir qué significa A − B y convertirlo en la rapidez circular del Sol',
    'Comparar la curva de rotación medida de la Vía Láctea con la curva que harían solo sus estrellas y su gas',
    'Añadir un halo, leer cuánto mejora el ajuste y decir qué muestra y qué no muestra ese ajuste',
    'Declarar los supuestos del modelo: las cotas del disco y la distancia y la rapidez del Sol',
  ],
  steps: {
    'a-wave-in-the-proper-motions': {
      title: 'La rotación de la Galaxia, en estrellas cercanas',
      body: '¿Cómo gira la Galaxia, y pueden decírnoslo las estrellas cercanas? El Sol y las estrellas cercanas giran alrededor del centro galáctico, pero no a una rapidez común: las estrellas más próximas al centro dan la vuelta más deprisa. Vistas desde el Sol, eso hace que las estrellas cercanas se desplacen por el cielo según un patrón que depende de la <strong>longitud galáctica</strong>, la dirección en que miras a lo largo del plano de la Galaxia. Dos números, las <strong>constantes de Oort A y B</strong>, lo describen.\n\nEl instrumento guarda los movimientos propios de 1.570 estrellas de Gaia, a lo largo del plano, agrupados en 12 intervalos de longitud, en km/s por kiloparsec, con el movimiento propio del Sol ya quitado. Las estrellas fuera del plano se corrigen con cos&nbsp;b, la distancia dentro del plano sobre la distancia. Antes de verlo, vas a predecir qué forma hacen los intervalos al dar una vuelta.',
    },
    'predict-the-wave': {
      title: '¿Qué forma?',
      body: 'Dando una vuelta al plano de la Galaxia, de la longitud 0° a 360°, piensa en los movimientos propios agrupados a lo largo del plano. El instrumento llega en el paso siguiente, con la respuesta.',
      prompt:
        'Los movimientos propios agrupados a lo largo del plano harán&hellip;',
      options: [
        'una onda doble: dos máximos y dos mínimos en una vuelta',
        'una onda simple: un máximo y un mínimo',
        'una línea plana, porque todas las estrellas se mueven igual',
        'dispersión al azar sin ningún patrón',
      ],
      hints: [
        'Piensa en dos estrellas a lados opuestos del Sol, en las longitudes l y l + 180°: ¿qué hace la rotación de la Galaxia con cada una?',
      ],
      because:
        'Una onda doble. La rotación diferencial produce un patrón en que las longitudes separadas 180° coinciden (las estrellas en l y l + 180° se mueven en el mismo sentido a lo largo del plano), así que la curva se repite dos veces en una vuelta: A cos 2l más una constante B.',
    },
    'measure-a-and-b': {
      title: 'Mide A y B',
      body: 'El ajuste es la curva de la imagen: <strong>A</strong> fija la altura de la onda doble y <strong>B</strong> dónde está centrada. El instrumento se abre contando todas las estrellas por igual. Cambia <strong>El ajuste pondera las estrellas</strong> entre sus dos opciones y compara la curva con los puntos agrupados en cada una. Toma <strong>A de Oort</strong> y <strong>B de Oort</strong> de la opción cuya curva creas.',
      fields: [
        {
          label: 'A de Oort',
          misconceptions: [
            {
              say: 'Ese es el ajuste con todas las estrellas contadas por igual. Compara la curva con los puntos en las dos opciones: ¿cuál los sigue, con barras de error menores? Toma A y B de esa.',
            },
          ],
        },
        {
          label: 'B de Oort',
          misconceptions: [
            {
              say: 'Ese es el ajuste con todas las estrellas contadas por igual. Compara la curva con los puntos en las dos opciones y toma B de la que los sigue.',
            },
          ],
        },
      ],
    },
    'why-weight-by-distance': {
      title: '¿Por qué ponderar las estrellas?',
      body: 'Contar todas las estrellas por igual dio A y B distintos de ponderarlas por la distancia, e incertidumbres mucho mayores.',
      prompt: '¿Por qué falla un ajuste sin ponderar?',
      options: [
        'La dispersión de rapidez de una estrella se vuelve una dispersión en estas unidades proporcional a su paralaje, así que las más cercanas son las más ruidosas y dominan',
        'Las estrellas más cercanas son las más lejanas',
        'Las estrellas cercanas de Gaia no tienen velocidades radiales',
        'Las estrellas a todas las distancias se mueven igual, así que ponderar no cambia nada',
      ],
      hints: [
        'La cantidad es una rapidez dividida entre una distancia: ¿qué hace una dispersión fija de rapidez a distancias pequeñas?',
      ],
      because:
        'Las unidades son km/s por kpc, rapidez ÷ distancia. Una rapidez aleatoria dada (unos pocos km/s) se vuelve un número mayor cuanto más cerca está la estrella, así que las cercanas se dispersan más en esta cantidad. Ponderar por 1 ÷ paralaje² da a cada estrella el peso que merece su dispersión.',
    },
    'what-v0-needs': {
      title: 'De A y B a una rapidez',
      body: 'A − B es la velocidad angular de una órbita circular en el Sol, en km/s por kpc: la lista la da, a partir de tu A y tu B. Para convertirla en la rapidez circular del Sol hace falta una cosa más.',
      prompt: '¿Qué más necesita la rapidez circular del Sol?',
      options: [
        'La distancia del Sol al centro galáctico, que aquí se supone y no se mide',
        'La masa del Sol',
        'Las velocidades radiales de las estrellas',
        'Nada: A − B ya es una rapidez',
      ],
      misconceptions: [
        {
          say: 'Mira la unidad: A − B está en km/s por kpc, una velocidad angular. Una rapidez está en km/s.',
        },
      ],
      hints: ['Compara la unidad de A − B con la unidad de una rapidez.'],
      because:
        'La distancia. Una velocidad angular por una distancia es una rapidez: (A − B) × 8,3 kpc son unos 247 km/s, con una incertidumbre de unos 26 km/s. Coincide con los 244 km/s de la curva de rotación dentro de ella, con datos completamente distintos (movimientos propios, no corrimientos Doppler). Los 8,3 kpc son un supuesto, así que la rapidez vale tanto como él.',
    },
    'the-rotation-curve': {
      title: 'La curva entera',
      body: 'Las constantes de Oort dicen cómo gira la Galaxia aquí. ¿Cómo gira en todas partes? Los puntos son la <strong>rapidez circular</strong> de la Vía Láctea desde el centro hasta unos 19 kpc (el ajuste usa los 15 puntos entre 2,6 y 18,6 kpc), de Bhattacharjee, Chaudhury y Kundu (2014), que combinaron muchos trazadores. Supone que el Sol está a 8,3 kpc y se mueve a 244 km/s (su artículo tabula otros dos conjuntos). Las curvas son un modelo: un bulbo y un disco (rayas verdes), un halo (puntos naranja) y su total (azul). Cuatro deslizadores lo fijan: la masa y la longitud de escala del disco, y la rapidez y el radio del núcleo del halo. Empiezan en una conjetura, que ajusta mal.',
    },
    'predict-stars-alone': {
      title: 'Estrellas y gas solos',
      body: 'Vas a probar a mano un ajuste con solo un bulbo y un disco, sin halo, y luego dejarás que el instrumento halle el mejor, con la masa del disco acotada por lo que pueden ser razonablemente las estrellas de la Galaxia (8 × 10<sup>10</sup> masas solares como máximo). Todavía no elijas el mejor ajuste del instrumento.',
      prompt: 'Pasados unos 10 kpc, la mejor curva solo con estrellas&hellip;',
      options: [
        'caerá, por debajo de los puntos medidos',
        'se mantendrá plana, igual que los puntos medidos',
        'seguirá subiendo, por encima de los puntos medidos',
        'será imposible de trazar',
      ],
      hints: [
        'En un Sistema Solar, donde la masa está en el centro, las rapideces caen con la distancia. Un disco es parecido muy lejos de él.',
      ],
      because:
        'Cae. Más allá de donde está la mayor parte de las estrellas y el gas, la rapidez que sostiene su masa baja con la distancia, como en el Sistema Solar. Los puntos medidos siguen planos, que es lo que cuantifican los pasos siguientes.',
    },
    'fit-by-hand': {
      title: 'Un ajuste a mano, solo con estrellas',
      body: 'Pon <strong>Parámetros del modelo</strong> en <strong>desde mis deslizadores</strong> y <strong>Rapidez del halo, lejos</strong> en 0: un modelo solo con estrellas no tiene halo. Luego mueve <strong>Masa del disco</strong> y <strong>Longitud de escala del disco</strong> para acercar la curva azul a los puntos todo lo que puedas. El disco no puede ser más pesado de lo que dan las estrellas, 8 × 10<sup>10</sup> masas solares, que es cerca de 10<sup>10,9</sup> en el deslizador de masa. Cuando pares, toma el <strong>χ² reducido</strong> (χ² por grado de libertad: cerca de 1 es un ajuste tan bueno como los errores) y la <strong>masa del disco</strong>.',
      fields: [
        {
          label: 'χ² reducido de tu ajuste',
          misconceptions: [
            {
              say: 'Una rapidez del halo mayor que 0 pone un halo en el modelo. Para un ajuste solo con estrellas, pon Rapidez del halo, lejos en 0 y ajusta otra vez.',
            },
          ],
        },
        {
          label: 'Masa del disco, en 10¹⁰ masas solares',
          misconceptions: [
            {
              say: 'Ese disco es más pesado de lo que dan las estrellas. Baja la masa del disco a 10^10,9 o menos y ajusta otra vez.',
            },
          ],
        },
      ],
    },
    'fit-stars-only': {
      title: 'Mejor ajuste, solo estrellas',
      body: 'Pon <strong>Parámetros del modelo</strong> en <strong>mejor ajuste, solo estrellas (sin halo)</strong>. Toma el χ² reducido (χ² por grado de libertad: cerca de 1 es un ajuste tan bueno como los errores) y la masa del disco.',
      compare:
        'Tu propio mejor ajuste solo con estrellas es el número que hay que poner junto al del instrumento: si el mejor del instrumento no es mucho menor que el tuyo, el límite es el modelo y no tus deslizadores.',
      fields: [
        { label: 'χ² reducido' },
        { label: 'Masa del disco, en 10¹⁰ masas solares' },
      ],
    },
    'read-the-halo-fit': {
      title: 'Añade un halo',
      body: 'Ahora elige <strong>mejor ajuste, con halo</strong>. Toma el χ² reducido, la rapidez del halo lejos y la rapidez total a 8,3 kpc, la distancia del Sol, de la fila «A 8,3 kpc».',
      fields: [
        { label: 'χ² reducido' },
        { label: 'Rapidez del halo, lejos' },
        { label: 'Rapidez total que da el modelo a 8,3 kpc' },
        {
          label:
            'Esa rapidez menos los 244 km/s adoptados para el Sol, calculada por la página',
        },
      ],
    },
    'is-the-halo-fit-good': {
      title: '¿Basta el ajuste con halo?',
      body: 'Un χ² reducido de cerca de 1 es un ajuste tan bueno como los errores. Tienes en tus lecturas el valor solo con estrellas y el valor con halo.',
      prompt: '¿Qué dice el χ² reducido del ajuste con halo?',
      options: [
        'El ajuste es mucho mejor que solo con estrellas pero no tan bueno como los errores: al modelo aún le falta algo',
        'El ajuste es bueno: un halo explica la curva por completo',
        'El ajuste no es mejor que solo con estrellas, porque el valor sigue por encima de 1',
        'El ajuste es tan bueno como los errores, así que el halo tiene exactamente esta forma',
      ],
      misconceptions: [
        {
          say: 'Un ajuste que explicara los puntos por completo tendría un χ² reducido cerca de 1. Compara tu valor con el halo con 1.',
        },
        {
          say: 'Compara tus dos lecturas entre sí, no solo con 1: el valor con halo es muy inferior al de solo estrellas.',
        },
      ],
      hints: ['Compara tus dos valores de χ² reducido entre sí y luego con 1.'],
      because:
        'Mucho mejor, no tan bueno como los errores. El halo hace la mayor parte del trabajo de ajustar la curva, y la diferencia que queda dice que el modelo simple (un bulbo puntual, un disco, una forma de halo) o la distancia y la rapidez supuestas del Sol dejan algo fuera. La diferencia a 8,3 kpc que calculó la página es parte de eso: la rapidez del modelo en el Sol supera los 244 km/s adoptados para él.',
    },
    'where-the-halo-matters': {
      title: 'Dónde importa el halo',
      body: 'Con el ajuste con halo, lee la fila de la rapidez a 8,3 kpc (el Sol): reparte la rapidez entre estrellas y gas, y halo. Compárala con la gráfica lejos, a 20 kpc.',
      prompt: '¿Qué enunciado concuerda con el modelo?',
      options: [
        'En el Sol las estrellas y el gas aportan más que el halo; lejos, aporta más el halo',
        'El halo aporta más en todas partes',
        'El halo no aporta nada en el Sol',
        'Las estrellas y el gas aportan más en todas partes',
      ],
      misconceptions: [
        {
          say: 'Mira la fila de 8,3 kpc: el número de estrellas y gas es el mayor allí. El halo toma el relevo pasado el disco.',
        },
      ],
      hints: [
        'Compara los dos números de la fila de 8,3 kpc, y luego las curvas verde y naranja a 20 kpc.',
      ],
      because:
        'A 8,3 kpc las estrellas y el gas dan unos 203 km/s frente a los 178 del halo, la parte mayor pero no toda, en total 270, sobre los 244 supuestos para el Sol. A 20 kpc el disco ha caído y el halo es el mayor. El halo es una parte grande de la fuerza aquí y la mayor parte lejos.',
    },
    'say-what-it-assumes': {
      title: 'Lo que supone el ajuste',
      body: 'El χ² reducido bajó del valor solo con estrellas al valor con halo que tomaste. Eso es una comparación de modelos, no una medición de un halo. La rapidez del modelo en el Sol tampoco es del todo los 244 km/s adoptados para él.',
      prompt:
        'Nombra dos supuestos de la comparación entre solo estrellas y halo y di qué depende de cada uno. Luego di cuál cambiarías primero, y qué sugiere sobre él la rapidez del modelo en el Sol frente a los 244 km/s adoptados.',
    },
    'what-you-worked-out': {
      title: 'Lo que has deducido',
      body: 'Preguntaste cómo gira la Galaxia y si pueden decírnoslo las estrellas. Los movimientos propios de las estrellas cercanas hacen una onda doble en la longitud, cuya altura y centro son las constantes de Oort: A cerca de 14,5 y B cerca de −15,2&nbsp;km/s/kpc, así que la rapidez circular del Sol es cerca de 247&nbsp;km/s. La curva de rotación medida se mantiene más o menos plana hasta unos 19&nbsp;kpc, el último de sus puntos; un bulbo y un disco, acotados en masa, la ajustan mal (χ² reducido de 50) por mucho que los ajustes, y añadir un halo lo reduce diez veces, a 4,8, aún muy por encima de 1. Eso muestra que un halo basta dentro de un modelo simple con supuestos declarados: la cota del disco, y la distancia y la rapidez del Sol, que la rapidez ajustada en el Sol sobrepasa. La masa que falta usa la misma curva.',
    },
  },
};

export const messages = () =>
  import('../../../i18n/messageSpeech.js').then(
    m =>
      m.speech([
        () => import('../messages/depth/the-rotating-disk.js'),
        () => import('../messages/the-rotating-disk.js'),
      ]),
    () => {}
  );
