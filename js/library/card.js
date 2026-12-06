// =============================================================================
// One card for every kind of thing in the Library
// -----------------------------------------------------------------------------
// A lesson, a guide, a classroom format, a world, a dataset, a course and an
// experiment are all one card: a picture when the source has one, what it is
// and where it runs, its title and summary, the facts a reader chooses by
// (time, steps, level, arithmetic) and how far they have got. The whole card
// is one link, to the page that runs the thing: the Library never runs
// anything itself, so its links are the canonical ones (LIBRARY.md).
//
// No DOM here: the page puts the markup in place. `t` and `pick` are the
// page's translator and its {en, es} reader.
// =============================================================================

const escape = s =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const DEPTHS = ['core', 'quantitative', 'advanced'];

/** How long it takes, in words, or ''. */
export function durationText(d, t) {
  if (!d) return '';
  return d.min === d.max
    ? t('lib.card.minutes', { n: d.max })
    : t('lib.card.range', { min: d.min, max: d.max });
}

/** The versions it comes in, by name ("Versions: core, quantitative, advanced"), or ''. */
function versionsText(entry, t) {
  const names = entry.versions ?? (entry.depths === 3 ? DEPTHS : []);
  return names.length
    ? t('lib.card.versions', {
        list: names.map(d => t(`lib.version.${d}`)).join(', '),
      })
    : '';
}

/** The facts a reader chooses by: time, steps, depths, level, arithmetic. */
export function factsOf(entry, t) {
  return [
    durationText(entry.duration, t),
    entry.steps && entry.kind !== 'course'
      ? t('lib.card.steps', { n: entry.steps })
      : '',
    versionsText(entry, t),
    entry.level ? t(`lib.level.${entry.level}`) : '',
    entry.calculation ? t(`lib.calculation.${entry.calculation}`) : '',
  ].filter(Boolean);
}

/**
 * The card.
 * @param {object} entry - A library.json entry
 * @param {object} o
 * @param {Function} o.t - Translator
 * @param {Function} o.pick - Reads an {en, es} pair
 * @param {string} o.progress - 'new', 'going' or 'done'
 * @param {object} [o.shown] - Each internal kind to the kind a student sees
 * @param {string} [o.why] - The fields a search matched, in words
 * @param {boolean} [o.details] - Add the link to the item's own page
 * @param {string} [o.path] - The pathway it is listed in ('seq:<id>')
 * @param {object} [o.before] - A prerequisite not yet finished: advice, a link
 * @param {boolean} [o.compact] - One row to scan: a small picture, the title and
 *   one line of kind, progress and facts; no summary (a long list uses it)
 * @returns {string} One <li>
 */
export function libraryCardHtml(
  entry,
  { t, pick, progress, shown, why, details, path, before, compact }
) {
  const facts = factsOf(entry, t);
  const badge =
    progress && progress !== 'new'
      ? `<span class="ui-badge is-accent lib-progress" data-progress="${progress}">${escape(t(`lib.progress.${progress}`))}</span>`
      : '';
  const shot = entry.thumbnail
    ? `<img class="lib-shot" src="/${escape(entry.thumbnail)}" alt="" loading="lazy" decoding="async" width="640" height="360" />`
    : '';
  const kind = shown?.[entry.kind] ?? entry.kind;
  const tail = `${before ? `<span class="lib-before">${escape(t('lib.card.before'))} <a href="${escape(before.route)}">${escape(pick(before.title))}</a></span>` : ''}${details ? `<a class="lib-details" href="?item=${escape(entry.id)}${path ? `&amp;path=${escape(path)}` : ''}">${escape(t('lib.card.details'))}</a>` : ''}`;
  // One line: the time, the steps and the level; the rest is on the item page.
  const brief = [
    durationText(entry.duration, t),
    entry.steps && entry.kind !== 'course'
      ? t('lib.card.steps', { n: entry.steps })
      : '',
    entry.level ? t(`lib.level.${entry.level}`) : '',
  ].filter(Boolean);
  if (compact)
    return `<li class="lib-card is-compact${shot ? '' : ' is-plain'}" data-entry="${escape(entry.id)}" data-kind="${escape(entry.kind)}">
<a class="lib-link" href="${escape(entry.route)}">${shot}<span class="lib-body">
<span class="lib-title">${escape(pick(entry.title))}</span>
<span class="lib-badges lib-meta"><span class="ui-badge">${escape(t(`lib.badge.${kind}`))}</span>${badge}${brief.length ? `<span class="lib-facts">${brief.map(f => `<span>${escape(f)}</span>`).join('')}</span>` : ''}</span>
</span></a>${tail}</li>`;
  return `<li class="lib-card${shot ? '' : ' is-plain'}" data-entry="${escape(entry.id)}" data-kind="${escape(entry.kind)}">
<a class="lib-link" href="${escape(entry.route)}">${shot}<span class="lib-body">
<span class="lib-badges"><span class="ui-badge">${escape(t(`lib.badge.${kind}`))}</span><span class="ui-badge">${escape(t(`lib.format.${entry.format}`))}</span>${badge}</span>
<span class="lib-title">${escape(pick(entry.title))}</span>
${entry.summary ? `<span class="lib-summary">${escape(pick(entry.summary))}</span>` : ''}
${why ? `<span class="lib-why">${escape(why)}</span>` : ''}
${facts.length ? `<span class="lib-facts">${facts.map(f => `<span>${escape(f)}</span>`).join('')}</span>` : ''}
</span></a>${tail}</li>`;
}
