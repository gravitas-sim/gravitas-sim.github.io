// Spanish for what the checks of js/data/investigations/leavitts-law.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // The slope is negative: a longer period means a smaller magnitude, which is a brighter star. Enter it with its minus sign.
  '1bk9rsz':
    'La pendiente es negativa: un periodo más largo significa una magnitud menor, es decir, una estrella más brillante. Escríbela con su signo menos.',
  // A slope of −3.29 ± 0.02 magnitudes per factor of ten in period, and 12.60 at 10 days. Each tenfold step in period is 3.3 magnitudes. The slope comes from 339 stars and is known to better than one percent.
  xbalgu:
    'Una pendiente de {0} ± {1} magnitudes por factor diez en el periodo, y {2} con {3} días. Cada paso de un factor diez en el periodo son {4} magnitudes. La pendiente sale de {5} estrellas y se conoce con una precisión mejor que el uno por ciento.',
  // Pick “The Large Magellanic Cloud (the calibration)” and read “Slope” and “Magnitude at a period of 10 days”.
  '10irb48':
    'Elige «La Gran Nube de Magallanes (la calibración)» y lee «Pendiente» y «Magnitud con un periodo de {0} días».',
  // Stars sit within 0.09 magnitudes, about 9 percent in brightness, of the line. The dust figure is the fraction of a magnitude of dimming a Wesenheit magnitude still feels for each magnitude of V dimming: 0.04. The infrared band alone would feel 0.21, about five times as much.
  '1e6k905':
    'Las estrellas están a menos de {0} magnitudes de la recta, alrededor del {1} por ciento en brillo. La cifra del polvo es la fracción de magnitud de atenuación que una magnitud de Wesenheit sigue notando por cada magnitud de atenuación en V: {2}. La banda infrarroja sola notaría {3}, unas cinco veces más.',
  // Read “Scatter about the relation” and “Dust left in a Wesenheit magnitude, per magnitude of A_V” with the calibration selected.
  rkcrf:
    'Lee «Dispersión alrededor de la relación» y «Polvo que queda en una magnitud de Wesenheit, por magnitud de A_V» con la calibración seleccionada.',
  // The plotted Cepheids run from about 3 days to about 150 days. Choose a period inside that range, so there are stars near it to compare with.
  '3ypxn2':
    'Las cefeidas dibujadas abarcan de unos {0} días a unos {1} días. Elige un periodo dentro de ese rango, para que haya estrellas cerca con las que compararlo.',
  // The line’s magnitude is the zero point plus the slope times (log₁₀ of your period minus 1): the slope is negative, so a period longer than 10 days gives a magnitude smaller than the zero point.
  '1wx6pct':
    'La magnitud de la recta es el punto cero más la pendiente por (log₁₀ de tu periodo menos {0}): la pendiente es negativa, así que un periodo mayor de {1} días da una magnitud menor que el punto cero.',
  // Look again at the dots nearest your period on the plot: they scatter above and below the line by a few hundredths to a few tenths of a magnitude. Give about how far a typical one lies from your value.
  '1r5ggit':
    'Mira otra vez los puntos más cercanos a tu periodo en el gráfico: se dispersan por encima y por debajo de la recta unas pocas centésimas a unas pocas décimas de magnitud. Da, más o menos, a qué distancia de tu valor está uno típico.',
  // Your line value is the magnitude a Cepheid of that period is expected to have, and the stars near it miss it by about the scatter you read in the previous step, on either side. That miss is the best one Cepheid’s period can do: it is what the relation cannot tell you about a single star.
  '1pvg1wz':
    'El valor de tu recta es la magnitud que se espera de una cefeida de ese periodo, y las estrellas cercanas se desvían de él en torno a la dispersión que leíste en el paso anterior, a un lado y a otro. Esa desviación es lo mejor que puede dar el periodo de una cefeida: es lo que la relación no puede decirte de una sola estrella.',
};
