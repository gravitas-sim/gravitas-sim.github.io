// =============================================================================
// A step revised since an activity was made: the sentence an instructor reads
// -----------------------------------------------------------------------------
// A lesson that revises a step gives it a new id and keeps the old one in its
// `retired` map with the successor and the release (the task-change contract,
// DECISION_REGISTER D-R4-306-01). An activity link made before
// the revision still names the old id. Where an instructor meets that link -
// the page that opens it (./adapted.js, in the student preview too) and the
// distribution kit's reuse check (js/teach/kit.js) - each retired step is said
// in words, and the successor is offered. Accepting goes through the existing
// re-pinning (./adapt.js repin, js/teach/activity.js reuseCheck), which makes a
// new link with a new code; the issued link is never rewritten.
//
// Pure and small, with both languages here, so the kit's route does not carry
// the builder or the lesson engine for one sentence.
// =============================================================================

/**
 * The retired steps an activity names, with what replaced each.
 *
 * @param {object} activity - A validated activity payload (`s`, step ids)
 * @param {object} lesson - The lesson as it is now
 * @returns {Array<{sid: string, release: string, to: ?string, toTitle: ?string}>}
 *   One entry per retired step, in the activity's order
 */
export function revisedSteps(activity, lesson) {
  const retired = lesson?.retired ?? {};
  const byId = new Map((lesson?.steps || []).map(s => [s.sid, s]));
  return (activity?.s || [])
    .filter(sid => Object.hasOwn(retired, sid))
    .map(sid => {
      const r = retired[sid] || {};
      const to = typeof r.to === 'string' && byId.has(r.to) ? r.to : null;
      return {
        sid,
        release: String(r.release ?? ''),
        to,
        toTitle: to ? byId.get(to).title || to : null,
      };
    });
}

const WORDS = {
  en: {
    moved: (title, release) =>
      `This investigation moved into “${title}” in version ${release}. Students who open the link get that investigation, and see their answers to the old steps as an earlier version. Set the activity again from “${title}” to choose its steps?`,
    revised: (release, title) =>
      `This step was revised in version ${release}. Students who answered before see their answer as an earlier version. Use “${title}” instead?`,
    retired: release =>
      `A step of this activity was retired in version ${release}, with nothing to replace it. Students who answered it see their answer as an earlier version.`,
  },
  es: {
    moved: (title, release) =>
      `Esta investigación pasó a «${title}» en la versión ${release}. Quien abre el enlace recibe esa investigación y ve sus respuestas a los pasos antiguos como de una versión anterior. ¿Volver a crear la actividad desde «${title}» para elegir sus pasos?`,
    revised: (release, title) =>
      `Este paso se revisó en la versión ${release}. Quien respondió antes ve su respuesta como de una versión anterior. ¿Usar «${title}» en su lugar?`,
    retired: release =>
      `Un paso de esta actividad se retiró en la versión ${release} sin otro que lo sustituya. Quien lo respondió ve su respuesta como de una versión anterior.`,
  },
};

/**
 * The sentence for a link to a lesson that moved into another.
 *
 * @param {{release: string}} moved - The record's entry (retiredTo())
 * @param {string} title - The title of the lesson it moved into
 * @param {string} [locale] - 'en' or 'es'
 * @returns {string} One notice
 */
export const movedSentence = (moved, title, locale = 'en') =>
  (locale === 'es' ? WORDS.es : WORDS.en).moved(title, moved.release);

/**
 * The sentence for one revised step.
 *
 * @param {{release: string, toTitle: ?string}} revised - From revisedSteps()
 * @param {string} [locale] - 'en' or 'es'
 * @returns {string} One notice
 */
export function revisionSentence(revised, locale = 'en') {
  const W = locale === 'es' ? WORDS.es : WORDS.en;
  return revised.toTitle
    ? W.revised(revised.release, revised.toTitle)
    : W.retired(revised.release);
}
