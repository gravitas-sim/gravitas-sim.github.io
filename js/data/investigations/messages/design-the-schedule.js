// Spanish for what the checks of js/data/investigations/design-the-schedule.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // The irregular arm should land near 3.5 days. Check the second schedule is Irregular with scatter 0.45, and that both arms finished all eight observations.
  a1dux4:
    'El brazo irregular debería caer cerca de {0} días. Comprueba que el segundo calendario es Irregular con dispersión {1}, y que los dos brazos terminaron las ocho observaciones.',
  // The regular arm should see almost no variation - a K of a few m/s. A large K there suggests its eight nights did not land 3.52 days apart; check the baseline is 24.673 and the count is 8.
  '21javl':
    'El brazo regular debería ver casi ninguna variación: una K de unos pocos m/s. Una K grande ahí sugiere que sus ocho noches no cayeron separadas {0} días; comprueba que la línea de base es {1} y que el número de observaciones es {2}.',
  // One schedule found a Jupiter. The other, on the same star with the same instrument and the same noise, found a nearly constant velocity.
  '1keze9a':
    'Un calendario halló un Júpiter. El otro, con la misma estrella, el mismo instrumento y el mismo ruido, halló una velocidad casi constante.',
};
