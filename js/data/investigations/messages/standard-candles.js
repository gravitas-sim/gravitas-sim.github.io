// Spanish for what the checks of js/data/investigations/standard-candles.js say (js/i18n/messageSpeech.js).
// Keyed by the sentence with its numbers cut out; {0}, {1}, ... are its numbers from the left,
// written the Spanish way. `node tools/lesson-messages.mjs <module> --es` lists each with its English.
export default {
  '1mu0z0q':
    '{0} supernovas y un chi cuadrado de {1} con {2} grados de libertad: la curva describe los puntos más o menos tan bien como dicen sus errores que debería. Es un buen ajuste; no dice que los errores sean toda la historia, porque son solo estadísticos.',
  '1dyc8ld':
    'Toma «Supernovas» y «Chi cuadrado del mejor ajuste, con sus grados de libertad», que es el primer número del par.',
  '1knvey3':
    'Una lectura se tomó sin desplazamiento, que es el punto de partida y no un desplazamiento. Pon Error en la magnitud absoluta de las supernovas lejos de cero en cada una de las cuatro y vuelve a tomar las lecturas.',
  rwyz0l:
    'Dos de las cuatro lecturas de la constante de Hubble se tomaron con el mismo desplazamiento. Cambia Error en la magnitud absoluta de las supernovas antes de cada lectura.',
  m60hyd:
    'Tus cuatro desplazamientos van solo de {0} a {1} magnitudes. Un recorrido que se queda cerca de un solo valor no puede mostrar cómo cambia la constante de Hubble: usa al menos un desplazamiento positivo y uno negativo, o desplazamientos separados entre sí al menos {2}.',
  '3t9rvk':
    'Se cambió la densidad de materia o la constante de Hubble de la curva entre una lectura y otra, y eso mueve el chi cuadrado. Vuelve a poner las dos donde estaban y toma las lecturas otra vez, para que solo cambie el desplazamiento.',
  '1jo84z9':
    'Ese es el cambio para una magnitud entera, unas diez veces lo que da una décima de magnitud. Divídelo para obtener el cambio por cada {0} magnitudes.',
  '11ct1en':
    'Eso parece una fracción de la constante de Hubble, no un por ciento. Multiplica por {0} para darlo en por ciento.',
  vogh8w:
    'Eso no se sigue de tus lecturas. Para cada lectura, toma su diferencia con {0} como un por ciento de {1} y divídela entre el desplazamiento en décimas de magnitud; las lecturas deben coincidir en unas pocas décimas de por ciento.',
  mt6l13:
    'La constante de Hubble se movió con cada desplazamiento y el chi cuadrado de la curva no: {0} y {1}. Cerca de un {2} por ciento por cada décima de magnitud, algo más para un desplazamiento negativo y algo menos para uno positivo grande, porque la relación es una potencia del desplazamiento y no una recta. Las supernovas no pueden decir que algo va mal: el ajuste absorbe el desplazamiento en su desfase, y lo que se mueve es la constante de Hubble que implica la calibración desplazada.',
  '1wx6zlw':
    'Una constante de Hubble es mayor que cero. Toma otra vez cada lectura del panel.',
};
