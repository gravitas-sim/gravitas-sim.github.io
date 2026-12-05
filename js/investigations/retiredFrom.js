// =============================================================================
// A lesson that took another lesson's place (js/data/retiredInvestigations.js)
// -----------------------------------------------------------------------------
// Opened by the lesson engine only for a lesson that other ids moved into, or
// for one opened under a retired id; every other lesson never loads it. It does
// three things.
//
//  - `carryOver` keeps the work done under the old id: the saved progress (or an
//    assignment's) is re-keyed to the lesson it moved into. The old step ids
//    are in that lesson's `retired` map, so the answers read as "answered in an
//    earlier version", never marked against a step of the lesson.
//  - `say` tells the student, in their language, where the old link went.
//  - `rekeySubmission` does the first for a report or a backup handed to the
//    instructor's review page.
// =============================================================================

import {
  movedInto as idsMovedInto,
  retiredTo,
} from '../data/retiredInvestigations.js';
import { RETIRED_INVESTIGATION_WORDS as WORDS } from '../data/retiredInvestigationWords.js';
import { KEY_INVESTIGATION_PREFIX } from '../names.js';
import { get, put, drop } from '../storage/local.js';
import { announce, toast } from '../notify.js';

/** Whether the retired id `from` moved into the lesson `to` (a backup made under it restores there). */
export const movedInto = (from, to) => retiredTo(from)?.to === to;

/** The tables of a saved record whose keys begin with the lesson id. */
const TABLES = ['responses', 'attempts', 'drafts', 'counted'];

/** A table with the keys of one lesson moved to another; a key already there wins. */
export function rekeyTable(table, from, to) {
  if (!table || typeof table !== 'object' || Array.isArray(table)) return table;
  const out = { ...table };
  for (const [key, value] of Object.entries(table)) {
    if (!key.startsWith(`${from}:`)) continue;
    delete out[key];
    out[`${to}:${key.slice(from.length + 1)}`] ??= value;
  }
  return out;
}

/** A saved record with every table re-keyed. */
export function rekeyRecord(data, from, to) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return data;
  const out = { ...data };
  for (const name of TABLES)
    if (name in out) out[name] = rekeyTable(out[name], from, to);
  return out;
}

/**
 * Keep the answers saved under the ids that moved into a lesson.
 *
 * @param {object} inv - The lesson now opened
 * @param {?string} assignmentKey - The storage key of an assignment's progress,
 *   which keeps the retired id its link was made with; null for the lesson's own
 */
export function carryOver(inv, assignmentKey = null) {
  try {
    for (const from of idsMovedInto(inv.id)) {
      if (assignmentKey) {
        const raw = get(assignmentKey);
        if (raw)
          put(
            assignmentKey,
            JSON.stringify(rekeyRecord(JSON.parse(raw), from, inv.id)),
            'assignments'
          );
        continue;
      }
      const old = `${KEY_INVESTIGATION_PREFIX}${from}`;
      const raw = get(old);
      if (!raw) continue;
      const moved = rekeyRecord(JSON.parse(raw), from, inv.id);
      const key = `${KEY_INVESTIGATION_PREFIX}${inv.id}`;
      const here = get(key);
      const kept = here ? JSON.parse(here) : null;
      const record = { ...(kept ?? moved), lesson: inv.id };
      if (kept) {
        // The lesson's own answers win; the earlier ones are added beside them.
        for (const name of TABLES)
          if (moved[name] || kept[name])
            record[name] = { ...moved[name], ...kept[name] };
      } else {
        // Where the reader was and what they had seen name the old lesson's steps.
        record.visited = [];
        delete record.stepSid;
      }
      put(key, JSON.stringify(record), 'progress');
      drop(old);
    }
  } catch {
    /* storage refused or unreadable: the lesson opens as if nothing was saved */
  }
}

const SAY = {
  en: (from, to, release) =>
    `“${from}” moved into “${to}” in version ${release}. Answers you gave to its steps are kept as an earlier version.`,
  es: (from, to, release) =>
    `«${from}» pasó a «${to}» en la versión ${release}. Las respuestas que diste a sus pasos se conservan como de una versión anterior.`,
};

/** The line for a link to a retired id, in one language; `to` is the new lesson's title. */
export function movedLine(id, to, release, locale = 'en') {
  const lang = locale === 'es' ? 'es' : 'en';
  return SAY[lang](WORDS[id]?.title?.[lang] ?? id, to, release);
}

/** Say where an old link went: `id` is the retired id, `inv` the lesson it opened. */
export function say(id, inv, locale) {
  const line = movedLine(id, inv.title, retiredTo(id)?.release, locale);
  toast(line);
  announce(line);
}

/**
 * A report or backup made under a retired id, as the lesson it moved into reads
 * it. The old step ids are in that lesson's `retired` map, so the review page
 * shows the answers as earlier ones and marks none of them.
 *
 * @param {object} submission - A token's payload, or a backup wrapped as one
 * @param {?string} to - The lesson id the report's lesson moved into
 * @returns {object} The submission, re-keyed (the same object when nothing moved)
 */
export function rekeySubmission(submission, to) {
  const from = submission?.b?.lesson?.id;
  if (!to || !from || from === to) return submission;
  const progress = rekeyRecord(submission.b.progress, from, to);
  return {
    ...submission,
    b: {
      ...submission.b,
      lesson: { ...submission.b.lesson, id: to },
      progress,
    },
  };
}
