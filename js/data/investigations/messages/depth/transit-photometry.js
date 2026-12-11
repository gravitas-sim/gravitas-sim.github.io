// Spanish for what the checks of js/data/investigations/depth/transit-photometry.js say (js/i18n/messageSpeech.js).
// Keyed by the sentence with its numbers cut out; {0}, {1}, ... are its numbers from the left,
// written the Spanish way. `node tools/lesson-messages.mjs <module> --es` lists each with its English.
export default {
  v57r1l:
    'El radio es {0} ± {1} R_Júpiter. La dispersión fotométrica es una parte pequeña de la verdadera incertidumbre: el radio de la estrella y el oscurecimiento del limbo importan más, y de eso tratan los pasos siguientes.',
};

// Its numbers come from js/format.js fixed(), already in the reader's language.
export const local = true;
