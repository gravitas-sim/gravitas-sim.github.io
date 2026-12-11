// Spanish for what the checks of js/data/investigations/the-shape-of-expansion.js say (js/i18n/messageSpeech.js).
// Keyed by the sentence with its numbers cut out; {0}, {1}, ... are its numbers from the left,
// written the Spanish way. `node tools/lesson-messages.mjs <module> --es` lists each with its English.
export default {
  my5sgl:
    'Esa lectura se tomó con Ωm = {0}. Pon Densidad de materia, Ωm (plano) en {1} y toma de nuevo el chi cuadrado de la curva elegida.',
  rezutv:
    'Un chi cuadrado de {0} para {1} grados de libertad. Una curva que describe los puntos tan bien como dicen sus errores que debería hacerlo queda cerca del número de grados de libertad, así que esta está lejos de él. Mira la imagen de residuos: la curva queda por debajo de los puntos. Compáralo con lo que predijiste, y guarda el número para el paso posterior al recorrido.',
  '1tyc8p3':
    'Pon Ωm en {0} y toma «Chi cuadrado de la curva elegida», no el del mejor ajuste.',
  '1db6cl1':
    'Dos de tus cinco lecturas se tomaron con el mismo Ωm. Cambia Densidad de materia, Ωm (plano) antes de cada lectura.',
  '69hvp9':
    'Tus cinco lecturas van solo de Ωm = {0} a {1}. Un recorrido que se queda en un rincón no puede mostrar dónde es más bajo el chi cuadrado: repártelas en un intervalo más amplio, y pon las últimas donde las primeras fueron bajas.',
  vr0os6:
    'Tu chi cuadrado más bajo está en el borde de tu recorrido, en Ωm = {0}, así que puede seguir bajando más allá. No se halla un mínimo hasta que una lectura a cada lado de la más baja sea mayor: toma lecturas más allá en ese lado, y reemplaza una que ya no necesites.',
  '19dfyk':
    'Tu lectura más baja está en Ωm = {0}, con lecturas más altas en {1} y {2}. Tu mejor Ωm debería estar entre esos dos.',
  '161j0y5':
    'El intervalo debe ir de un valor menor de Ωm a uno mayor, con tu mejor valor entre ellos.',
  w38mdk:
    'Tu lectura en Ωm = {0} está {1} por encima de tu más baja, pero cae dentro del intervalo que diste. Un intervalo en el que el chi cuadrado se mantiene a menos de {2} no puede contenerla: estrecha el intervalo, o toma lecturas entre medias para ver dónde cruza el chi cuadrado {3} por encima del más bajo.',
  '15haq57':
    'Tu lectura en Ωm = {0} está a menos de {1} de tu más baja pero cae fuera del intervalo que diste. Amplía el intervalo para incluirla.',
  '1l36aqu':
    'Tu lectura más baja está en Ωm = {0} (chi cuadrado {1}), con lecturas más altas a ambos lados, y pusiste el mejor valor entre ellas con un intervalo de {2} a {3}. Lo bien que tus lecturas lo sitúan depende de lo juntas que las tomaste cerca de la más baja. El paso siguiente lo compara con el ajuste que muestra el instrumento.',
  '1wzc479':
    'Toma «Densidad de materia del mejor ajuste, Ωm», no el chi cuadrado ni un número de tu recorrido.',
  '1k69t2u':
    'Tu valor, {0}, queda dentro del intervalo del {1} por ciento del instrumento, de {2} a {3}, alrededor de su mejor ajuste de {4}. Un recorrido de cinco lecturas halló lo que halla el ajuste, con la precisión que da el intervalo. El resto del universo en este modelo, {5}, es la constante cosmológica.',
  '5cywgp':
    'Tu valor, {0}, está cerca del mejor ajuste, {1}, pero fuera de su intervalo del {2} por ciento, de {3} a {4}. Ese es el tamaño del paso de tu recorrido: con lecturas más separadas que el intervalo, cinco lecturas no pueden situar el mínimo con más precisión. Tomar más lecturas cerca de la más baja sí lo lograría.',
  '16e06oe':
    'Tu valor, {0}, está lejos del mejor ajuste, {1}. Vuelve al recorrido y mira qué lecturas son las más bajas: el mejor valor debería estar entre las dos lecturas a cada lado de la más baja.',
  hhfbaw: 'Esa lectura se tomó con Ωm = {0}. Pon Ωm en {1} y tómala de nuevo.',
  '5uw0vf':
    '{0} por encima del mejor ajuste. Para un parámetro ajustado, un chi cuadrado {1} más alto está a {2} desviaciones típicas, si estos errores son todo lo que hay. Así que solo con errores estadísticos, {3} queda excluido.',
  lm547r: 'Pon Ωm en {0} y toma «Chi cuadrado por encima del mejor ajuste».',
  '11tawwr':
    'Una lectura se tomó con el desplazamiento en cero. Pon Error en la magnitud absoluta de las supernovas a al menos {0} magnitudes de cero y toma las tres de nuevo.',
  uef4qf:
    'El desplazamiento cambió entre lecturas. Deja Error en la magnitud absoluta de las supernovas en un solo valor y cambia solo Ωm.',
  o4m5w:
    'Dos lecturas se tomaron con el mismo Ωm. Toma una en el mejor valor que hallaste, una por debajo y una por encima.',
  '1ririi7':
    'La del medio de tus tres, en Ωm = {0}, no es la más baja. Pon el valor del medio en el mejor que hallaste en tu recorrido, con un valor por debajo y otro por encima, para poder ver si sigue siendo el más bajo.',
  '1ok0bs5':
    'Con el desplazamiento en {0} magnitudes el chi cuadrado sigue siendo el más bajo en Ωm = {1}, el del medio de tus tres, y cada lectura es la que habrías leído con el mismo Ωm sin desplazamiento: el desplazamiento no movió la mejor densidad, lo que ya puedes contrastar con lo que predijiste. El porqué es la pregunta siguiente.',
};
