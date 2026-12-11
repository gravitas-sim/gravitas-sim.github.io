// Spanish for what the checks of js/data/investigations/the-limit.js say (js/i18n/messageSpeech.js).
// Each entry: the sentence it translates (its numbers as #), then its key and its Spanish; {0}, {1}, ...
// are the numbers of the English from the left, written the Spanish way.
export default {
  // 0.60 solar masses in a ball 1.4 times the Earth’s radius: the mass of the Sun’s core and the size of a planet. Typical white dwarfs measured in the sky are about 0.6 solar masses, which the model reproduces in kind; the model’s radius is a few percent larger than the best published relations.
  '4q8s94':
    '{0} masas solares en una bola de {1} veces el radio de la Tierra: la masa del núcleo del Sol y el tamaño de un planeta. Las enanas blancas típicas medidas en el cielo tienen unas {2} masas solares, que el modelo reproduce en lo esencial; el radio del modelo es unos pocos por ciento mayor que el de las mejores relaciones publicadas.',
  // Use the preset “A typical dwarf, 0.6 solar masses” (central density 3.2 million g/cm³, two nucleons per electron), then read “Mass” and “Radius, in kilometers”.
  '2qsthu':
    'Usa el preajuste «Una enana típica, {0} masas solares» (densidad central {1} millones de g/cm³, dos nucleones por electrón) y lee «Masa» y «Radio, en kilómetros».',
  // 1.37 solar masses in 2,470 km: the mass more than doubled and the radius fell to a quarter, so the density rose a hundredfold on average. Heavier is smaller. Notice how close to 1.4 the mass is getting.
  pkcze7:
    '{0} masas solares en {1} km: la masa se ha más que duplicado y el radio ha caído a la cuarta parte, así que la densidad ha subido cien veces en promedio. Cuanto más pesada, más pequeña. Fíjate en lo cerca que está la masa de {2}.',
  // Set “Central density” to 10⁹ g/cm³ (slider at 9) with two nucleons per electron, then read “Mass” and “Radius, in kilometers”.
  '3tqwor':
    'Pon «Densidad central» en {0}⁹ g/cm³ (deslizador en {1}) con dos nucleones por electrón, y lee «Masa» y «Radio, en kilómetros».',
  // 1.450 against a limit of 1.456. A hundred times the density added six percent of the mass, and the next hundredfold would add far less: the mass climbs toward 1.456 and never passes it. Nothing in the integration contains that number; it emerges from the equations as the electrons become relativistic.
  '1spb0q6':
    '{0} frente a un límite de {1}. Cien veces la densidad añadió un seis por ciento de la masa, y el siguiente aumento de cien veces añadiría mucho menos: la masa sube hacia {2} y nunca lo supera. Nada en la integración contiene ese número; surge de las ecuaciones cuando los electrones se vuelven relativistas.',
  // Set “Central density” to 10¹¹ g/cm³ (the end of the slider) with two nucleons per electron, then read “Mass” and “Limiting mass for this μₑ”.
  '1h8dac5':
    'Pon «Densidad central» en {0}¹¹ g/cm³ (el final del deslizador) con dos nucleones por electrón, y lee «Masa» y «Masa límite para este μₑ».',
  // Set the nucleons per electron back to 2, the value for carbon and oxygen, and read the radius and the mass again.
  zowdb0:
    'Vuelve a poner los nucleones por electrón en {0}, el valor del carbono y el oxígeno, y lee de nuevo el radio y la masa.',
  // The model’s radius at that density is not the measured one yet. Move the central density up to shrink the star and down to enlarge it, until the Radius row is 0.008 solar radii.
  az776z:
    'El radio del modelo a esa densidad todavía no es el medido. Sube la densidad central para encoger la estrella y bájala para agrandarla, hasta que la fila «Radio» marque {0} radios solares.',
  // The density and the mass you entered do not belong to the radius you matched. Set the density you entered, and read the radius and the mass there.
  '14vzg7p':
    'La densidad y la masa que escribiste no corresponden al radio que ajustaste. Pon la densidad que escribiste y lee ahí el radio y la masa.',
  // The model matches the radius at a central density near 3 × 10⁷ g/cm³, and there its mass is about 1.02 solar masses: within a few percent of the round figure for the measured star. The model uses nothing about Sirius B; it agrees because electron degeneracy fixes mass and radius together. The measured values are approximate here, so the agreement is only as good as they are.
  '17u0xac':
    'El modelo coincide con el radio a una densidad central de en torno a {0} × {1}⁷ g/cm³, y allí su masa es de unas {2} masas solares: a pocos por ciento de la cifra redonda de la estrella medida. El modelo no usa nada de Sirio B; coincide porque la degeneración de los electrones fija la masa y el radio a la vez. Los valores medidos son aproximados aquí, así que la coincidencia solo vale lo que valen ellos.',
  // Four times as much: the limit goes as 1 ÷ μₑ², and halving μₑ multiplies it by 4. Real white dwarfs are made of what the star burned, carbon and oxygen or helium, with two nucleons per electron, so their limit is the 1.4 and not the 5.8.
  cvhnk6:
    'Cuatro veces más: el límite va como {0} ÷ μₑ², y al reducir μₑ a la mitad se multiplica por {1}. Las enanas blancas reales están hechas de lo que quemó la estrella, carbono y oxígeno o helio, con dos nucleones por electrón, así que su límite es el de {2} y no el de {3}.',
  // Use the preset “A hypothetical hydrogen star, μₑ = 1”, then read “Limiting mass for this μₑ”.
  j0bjgk:
    'Usa el preajuste «Una estrella de hidrógeno hipotética, μₑ = {0}» y lee «Masa límite para este μₑ».',
  // 1.26 solar masses for μₑ = 2.15: lower than 1.46 because there are more nucleons per electron. The real collapse mass of an iron core is higher (heat and shells matter), so this is the cold, ideal gas bound and not the mass of any actual star.
  qq5yxa:
    '{0} masas solares para μₑ = {1}: menos que {2} porque hay más nucleones por electrón. La masa de colapso real de un núcleo de hierro es mayor (importan el calor y las capas), así que esta es la cota del gas ideal y frío y no la masa de ninguna estrella real.',
  // Set “Nucleons per electron, μₑ” to 2.15 and read “Limiting mass for this μₑ”.
  e5upgy:
    'Pon «Nucleones por electrón, μₑ» en {0} y lee «Masa límite para este μₑ».',
};
