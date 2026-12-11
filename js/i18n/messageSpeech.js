// =============================================================================
// The Spanish of what a lesson's checks say
// -----------------------------------------------------------------------------
// A check (a step's validate()) returns { level, message } and builds the
// message inside the function, so the lesson's Spanish shadow cannot reach it.
// This module is how it is reached anyway, by what the message says: a sentence
// is looked up by a key made of its text with every number cut out, and the
// Spanish template found there takes the numbers back in the Spanish way, with
// the decimal comma and a point between thousands, as the lessons' Spanish prose
// writes them (`{0}`, `{1}`, ... count the numbers from the left in the English).
//
// A Spanish catalogue is a plain object of keys to templates, one per module of
// lesson code that has checks (js/data/investigations/messages/), and each
// Spanish lesson's shadow lists the ones its steps use. tools/lesson-messages.mjs
// reads the English source and tests/lessonMessagesEs.test.js holds each
// catalogue to it, so a sentence with no Spanish fails there and does not ship
// quietly in English.
//
// It is lazy, like the shadows: a reader in English, and every page that is not
// a Spanish lesson, never fetches it. It imports nothing, on purpose: an import
// of the i18n index would make a lazy entry that shares it, and the bundler
// would move it into a chunk that every lesson route fetches. It keys a sentence
// exactly as the catalogue of the five computing lessons does (a test holds the
// two equal) and is a copy of that file's few lines because that file must stay
// a chunk of its own.
// =============================================================================

/** A number as a check writes it: a minus sign, thousands commas, a decimal point. */
export const NUMBER =
  /(?:(?<![\w.)\]])-|−)?\d+(?:,\d{3})+(?:\.\d+)?(?:e[+−-]?\d+)?|(?:(?<![\w.)\]])-|−)?\d+(?:\.\d+)?(?:e[+−-]?\d+)?/g;

/**
 * A number a check took from the app's own formatter (js/format.js fixed()),
 * which has already written it in the reader's language: a decimal comma in
 * Spanish and no grouping. A plain digit string from the code is read too.
 */
const LOCAL = /(?:(?<![\w.)\]])-|−)?\d+(?:[.,]\d+)?/g;

/**
 * The key of a sentence, its numbers cut out (FNV-1a over the text).
 *
 * @param {string} text - The English with each number replaced by `#`
 * @returns {string} A short key
 */
export function templateKey(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++)
    h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return (h >>> 0).toString(36);
}

/**
 * A sentence in Spanish, if the catalogue has it.
 *
 * @param {Object<string,string>} catalogue - Keys to Spanish templates
 * @param {string} text - What a check returned, in English
 * @returns {string|undefined} The Spanish, its numbers written the Spanish way
 */
export function translate(catalogue, text) {
  const numbers = [];
  const template =
    catalogue[
      templateKey(
        text.replace(NUMBER, found => {
          numbers.push(found);
          return '#';
        })
      )
    ];
  return template?.replace(/\{(\d+)\}/g, (_, i) =>
    (numbers[i] ?? '').replace(/[.,]/g, c => (c === '.' ? ',' : '.'))
  );
}

/**
 * A sentence in Spanish whose numbers the code wrote in the reader's language
 * already (a catalogue that says `local`): they go back as they are, a decimal
 * point from a plain number becoming the comma.
 *
 * @param {Object<string,string>} catalogue - Keys to Spanish templates
 * @param {string} text - What a check returned
 * @returns {string|undefined} The Spanish
 */
export function translateLocal(catalogue, text) {
  const numbers = [];
  const template =
    catalogue[
      templateKey(
        text.replace(LOCAL, found => {
          numbers.push(found);
          return '#';
        })
      )
    ];
  return template?.replace(/\{(\d+)\}/g, (_, i) =>
    (numbers[i] ?? '').replace('.', ',')
  );
}

/**
 * The Spanish of a lesson's checks, from the catalogues its modules have.
 *
 * What it gives is the lesson's `messages` in the shape the loader reads
 * (js/data/investigations/loaders.js): `speak(lesson)` returns the lesson with a
 * `says(verdict)` that the engine passes every check's answer through
 * (js/investigations.js). A check that is not in the catalogue answers in
 * English, as before.
 *
 * @param {Array<function(): Promise<{default: Object<string,string>}>>} loads
 *   One import per catalogue
 * @returns {Promise<{speak: function(object): object}>}
 */
export async function speech(loads) {
  const modules = await Promise.all(
    loads.map(load => load().catch(() => ({ default: {} })))
  );
  const plain = {};
  const local = {};
  for (const m of modules) Object.assign(m.local ? local : plain, m.default);
  const says = verdict => {
    const text = verdict?.message;
    const es =
      typeof text === 'string' &&
      (translate(plain, text) ?? translateLocal(local, text));
    return es ? { ...verdict, message: es } : verdict;
  };
  return { speak: lesson => ({ ...lesson, says }) };
}
