// Spanish for what the checks of js/data/investigations/depth/the-rotating-disk.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // The plotted points run from about 2.6 kpc to about 18.6 kpc: choose radii inside them, where there is something to read.
  g0i43b:
    'Los puntos trazados van de unos {0} kpc a unos {1} kpc: elige radios dentro de ese intervalo, donde haya algo que leer.',
  // Choose an outer radius at least half as far again as the inner one, so the two masses can differ.
  hbonmw:
    'Elige un radio exterior que sea al menos una vez y media el interior, para que las dos masas puedan diferir.',
  // Read the speed off the vertical axis at your radius: the points sit between about 200 and 330 km/s.
  '1i5crru':
    'Lee la rapidez en el eje vertical, en tu radio: los puntos están entre unos {0} y {1} km/s.',
  // Your inner speed does not match the points at that radius. Find your radius on the horizontal axis, go straight up to the points above it, and read the vertical axis there.
  h2ak0e:
    'Tu velocidad interior no coincide con los puntos de ese radio. Busca tu radio en el eje horizontal, sube en línea recta hasta los puntos que hay encima y lee ahí el eje vertical.',
  // Your outer speed does not match the points at that radius. Find your radius on the horizontal axis, go straight up to the points above it, and read the vertical axis there.
  '1vw8rvd':
    'Tu velocidad exterior no coincide con los puntos de ese radio. Busca tu radio en el eje horizontal, sube en línea recta hasta los puntos que hay encima y lee ahí el eje vertical.',
  // Your inner and outer speeds do not match the points at those radii. Find your radius on the horizontal axis, go straight up to the points above it, and read the vertical axis there.
  '1vxy740':
    'Tus velocidades interior y exterior no coinciden con los puntos de esos radios. Busca tu radio en el eje horizontal, sube en línea recta hasta los puntos que hay encima y lee ahí el eje vertical.',
  // Both masses are estimates, as the page’s rows say: the speeds are read from points with their own scatter, and a disk is not spherical.
  rnro52:
    'Las dos masas son estimaciones, como dicen las filas de la página: las rapideces se leen de puntos con su propia dispersión, y un disco no es esférico.',
  // The first share was not taken from the best fit with a halo. Choose “best fit, with a halo” and take it again.
  '1k37jmu':
    'La primera parte no se tomó del mejor ajuste con halo. Elige «mejor ajuste, con halo» y tómala otra vez.',
  // The second share should come from your own sliders: set Model parameters to “from my sliders” and take it again.
  m82i75:
    'La segunda parte debe salir de tus propios deslizadores: pon «Parámetros del modelo» en «de mis deslizadores» y tómala otra vez.',
  // Check the first share: it comes from “best fit, with a halo”, in the row “Halo’s share of v² at 8.3 kpc”.
  '1c5t3gb':
    'Comprueba la primera parte: sale de «mejor ajuste, con halo», en la fila «Parte del halo en v² a {0} kpc».',
  // That model fits the points too poorly for its halo share to mean anything. Keep adjusting the halo sliders until the reduced χ² comes down.
  f438yu:
    'Ese modelo ajusta los puntos demasiado mal para que su parte del halo signifique algo. Sigue ajustando los deslizadores del halo hasta que baje el χ² reducido.',
  // Check the disk mass you set: it should be lighter than the disk of the best fit, which the row “Disk mass” gives.
  '9h194i':
    'Comprueba la masa del disco que fijaste: debe ser más ligera que la del disco del mejor ajuste, que da la fila «Masa del disco».',
  // The share is not one number: it depends on what you assume about the disk, and the fit cannot tell the assumptions apart.
  gyh7li:
    'La parte no es un solo número: depende de lo que supongas sobre el disco, y el ajuste no puede distinguir entre los supuestos.',
};
