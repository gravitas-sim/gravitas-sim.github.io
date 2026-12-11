// Spanish for what the checks of js/data/investigations/depth/weighing-stars.js say (js/i18n/messageSpeech.js).
// Keyed by the sentence with its numbers cut out; {0}, {1}, ... are its numbers from the left,
// written the Spanish way. `node tools/lesson-messages.mjs <module> --es` lists each with its English.
export default {
  greyl8: 'El par pesa {0} ± {1} masas solares. Cita los dos números.',
};

// Its numbers come from js/format.js fixed(), already in the reader's language.
export const local = true;
