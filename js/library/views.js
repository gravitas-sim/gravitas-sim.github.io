// =============================================================================
// The Library's topic page and item page
// -----------------------------------------------------------------------------
// Roadmap III Prompt 163. Both live in the Library's route (?topic=<subject>,
// ?item=<id>), not at addresses of their own, so the Library gains no
// destination. Loaded when one is asked for. No DOM here: each function returns
// markup and the words for the breadcrumb, and js/libraryPage.js puts them in
// place.
//
// The topic page lists, for one subject, its sequences, its courses, its
// investigations by level, its datasets and its scenarios, under the subject's
// own paragraph. The item page shows one entry's relations (what comes before,
// what comes next, what goes with it, its instructor page), the pathways it is
// in, and, when nothing comes after it, why.
// =============================================================================

// The controls of saved items and kept collections (Prompt 164) load with this
// module and no other: a second lazy entry point would split the Library's
// bundle into one more request (esbuild splits by the set of entries that
// reach a module).
export { drawCollections, mountSave } from './collectionsView.js';
export { bind as bindCollections } from './collections.js';

const escape = s =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const LEVELS = ['beginner', 'intro'];

/** How long, in words, or ''. */
const time = (d, t) =>
  !d
    ? ''
    : d.min === d.max
      ? t('lib.card.minutes', { n: d.max })
      : t('lib.card.range', { min: d.min, max: d.max });

/**
 * One entry as a row: a link that runs it, its time, and a link to its page.
 * @param {object} entry - A library entry
 * @param {object} c - {t, pick, shown, path} (path: 'seq:id' for the item page)
 * @returns {string} One <li>
 */
export function rowHtml(entry, c) {
  const kind = c.shown?.[entry.kind] ?? entry.kind;
  const path = c.path ? `&amp;path=${escape(c.path)}` : '';
  return `<li class="lib-row" data-entry="${escape(entry.id)}" data-kind="${escape(entry.kind)}"><a class="lib-link" href="${escape(entry.route)}">${escape(c.pick(entry.title))}</a> <span class="lib-row-meta">${escape(c.t(`lib.badge.${kind}`))}${time(entry.duration, c.t) ? ` · ${escape(time(entry.duration, c.t))}` : ''}</span> <a class="lib-details" href="?item=${escape(entry.id)}${path}">${escape(c.t('lib.card.details'))}</a></li>`;
}

const list = (rows, c, ordered = false) =>
  `<${ordered ? 'ol' : 'ul'} class="lib-rows">${rows.map(e => rowHtml(e, c)).join('')}</${ordered ? 'ol' : 'ul'}>`;

/**
 * The most rows one list of a topic page shows undivided (Prompt 287). A longer
 * list of investigations is divided into sub-topics, one heading per sequence,
 * in the sequences' own order, inside the same page: no page is added.
 */
export const MAX_TOPIC_ROWS = 30;

/**
 * Investigations grouped by the first sequence that holds each, in sequence
 * order, when there are more than MAX_TOPIC_ROWS; otherwise one list.
 */
function divided(rows, c, sequences, level = '', report = []) {
  if (rows.length <= MAX_TOPIC_ROWS) return list(rows, c);
  const at = e => sequences.findIndex(q => q.entries.includes(e.id));
  const place = e => sequences[at(e)]?.entries.indexOf(e.id) ?? 0;
  const groups = new Map();
  for (const e of [...rows].sort(
    (a, b) =>
      (at(a) < 0 ? 99 : at(a)) - (at(b) < 0 ? 99 : at(b)) || place(a) - place(b)
  ))
    groups.set(at(e), [...(groups.get(at(e)) ?? []), e]);
  return [...groups]
    .map(([i, g]) => {
      const id = `topic-${level}-${i < 0 ? 'other' : sequences[i].id}`;
      const title = i < 0 ? c.t('lib.topic.other') : c.pick(sequences[i].title);
      report.push({ id, title, n: g.length });
      return `<h5 id="${escape(id)}">${escape(title)} <span class="lib-row-meta">${g.length}</span></h5>${list(g, c)}`;
    })
    .join('');
}

const section = (id, title, body) =>
  body
    ? `<section class="lib-group"><h3 id="${id}">${escape(title)}</h3>${body}</section>`
    : '';

/**
 * The topic page of one subject.
 * @param {object} lib - The library document
 * @param {string} id - The subject id
 * @param {object} c - {t, pick, shown}
 * @returns {?{html: string, title: string}} Null when the subject is unknown
 */
export function topicView(lib, id, c) {
  const subject = lib.subjects.find(s => s.id === id);
  if (!subject) return null;
  const on = lib.entries.filter(e => e.subjects?.includes(id));
  const shown = e => c.shown?.[e.kind] ?? e.kind;
  const sequences = lib.sequences
    .map(s => [s, s.entries.filter(x => on.some(e => e.id === x)).length])
    .filter(([, n]) => n > 0)
    .map(
      ([s, n]) =>
        `<li class="lib-row"><a href="?sequence=${escape(s.id)}&amp;group=sequence">${escape(c.pick(s.title))}</a> <span class="lib-row-meta">${escape(c.t('lib.pathway.seq', { n: s.entries.length }))} · ${n}/${s.entries.length}</span></li>`
    );
  const parts = [];
  const groups = [];
  const byLevel = LEVELS.map(level => {
    const rows = on.filter(
      e => shown(e) === 'investigation' && e.level === level
    );
    if (rows.length) parts.push(rows.length);
    return rows.length
      ? `<h4>${escape(c.t(`lib.level.${level}`))}</h4>${divided(rows, c, lib.sequences, level, groups)}`
      : '';
  }).join('');
  const of = kind =>
    list(
      on.filter(e => shown(e) === kind && e.kind === kind),
      c
    );
  const count = kind =>
    on.filter(e => shown(e) === kind && e.kind === kind).length;
  // The page's own sections, in page order, with how many each lists.
  const toc = [
    ['sequences', c.t('lib.topic.sequences'), sequences.length, []],
    ['courses', c.t('lib.topic.courses'), count('course'), []],
    [
      'investigations',
      c.t('lib.topic.investigations'),
      parts.reduce((a, b) => a + b, 0),
      groups,
    ],
    ['datasets', c.t('lib.topic.datasets'), count('dataset'), []],
    ['scenarios', c.t('lib.topic.scenarios'), count('scenario'), []],
  ].filter(([, , n]) => n > 0);
  const link = (href, text, n) =>
    `<a href="${escape(href)}">${escape(text)}</a> <span class="lib-row-meta">${n}</span>`;
  const tocHtml = toc.length
    ? `<nav class="lib-toc" aria-labelledby="libTocTitle"><h2 id="libTocTitle">${escape(c.t('lib.topic.on'))}</h2><ul class="lib-toc-list">${toc
        .map(
          ([key, title, n, sub]) =>
            `<li>${link(`#topic-${key}`, title, n)}${
              sub.length
                ? `<ul>${sub.map(g => `<li>${link(`#${g.id}`, g.title, g.n)}</li>`).join('')}</ul>`
                : ''
            }</li>`
        )
        .join('')}</ul></nav>`
    : '';
  // The picture is one of the topic's own entries: the first that has one, in
  // the order of the topic's first sequence, else in catalog order.
  const first =
    lib.sequences
      .flatMap(q => q.entries)
      .map(x => on.find(e => e.id === x))
      .find(e => e?.thumbnail) ?? on.find(e => e.thumbnail);
  const html = `<article class="lib-topic" data-topic="${escape(id)}">
<div class="lib-item-head lib-topic-head${first ? '' : ' is-plain'}">${first ? `<img class="lib-shot" src="/${escape(first.thumbnail)}" alt="" decoding="async" width="640" height="360" />` : ''}<div class="lib-item-text">
<h1>${escape(c.pick(subject.label))}</h1>
<p class="lib-topic-blurb">${escape(c.pick(subject.blurb))}</p></div></div>
${on.length ? '' : `<p class="ui-state is-empty">${escape(c.t('lib.topic.empty'))}</p>`}
${tocHtml}
${section('topic-sequences', c.t('lib.topic.sequences'), sequences.length ? `<ul class="lib-rows">${sequences.join('')}</ul>` : '')}
${section('topic-courses', c.t('lib.topic.courses'), on.some(e => e.kind === 'course') ? of('course') : '')}
${section('topic-investigations', c.t('lib.topic.investigations'), byLevel)}
${section('topic-datasets', c.t('lib.topic.datasets'), on.some(e => e.kind === 'dataset') ? of('dataset') : '')}
${section('topic-scenarios', c.t('lib.topic.scenarios'), on.some(e => e.kind === 'scenario') ? of('scenario') : '')}
<p><a href="?subject=${escape(id)}">${escape(c.t('lib.topic.all'))}</a></p>
<p><a href="/teaching/alignment/">${escape(c.t('lib.topic.align'))}</a></p>
</article>`;
  return { html, title: c.pick(subject.label) };
}

/**
 * The page of one entry: its relations and its pathways.
 * @param {object} lib - The library document
 * @param {string} id - The entry id
 * @param {object} c - {t, pick, byId, shown, path, preview, facts}
 * @returns {?{html: string, title: string, pathway: ?{title: string, href: string}}}
 *   Null when the entry is unknown
 */
export function itemView(lib, id, c) {
  const entry = c.byId.get(id);
  if (!entry) return null;
  const rel = entry.rel;
  const of = ids => ids.map(x => c.byId.get(x)).filter(Boolean);
  const group = (title, ids) => {
    const rows = of(ids);
    return `<section class="lib-group"><h2>${escape(title)}</h2>${
      rows.length
        ? list(rows, c)
        : `<p class="ui-note">${escape(c.t('lib.item.none'))}</p>`
    }</section>`;
  };
  const named = (k, pid) =>
    k === 'seq'
      ? lib.sequences.find(s => s.id === pid)
      : c.byId.get(`course:${pid}`);
  const link = (href, text) => `<a href="${escape(href)}">${escape(text)}</a>`;
  const membership = (rel?.in ?? [])
    .map(([k, pid, n]) => {
      const p = named(k, pid);
      if (!p) return '';
      const seq = k === 'seq';
      const text = seq
        ? c.t('lib.item.in.seq', {
            name: c.pick(p.title),
            n: n + 1,
            total: p.entries.length,
          })
        : c.t('lib.item.in.course', { name: c.pick(p.title), n: n + 1 });
      return `<li>${link(seq ? `?sequence=${pid}&group=sequence` : p.route, text)}</li>`;
    })
    .join('');
  const [pk, pid] = String(c.path || '').split(':');
  const via = pk && named(pk, pid);
  const pathway = via
    ? {
        title: c.pick(via.title),
        href: pk === 'seq' ? `?sequence=${pid}&group=sequence` : via.route,
      }
    : null;
  const facts = c.facts(entry);
  const kind = c.shown?.[entry.kind] ?? entry.kind;
  const html = `<article class="lib-item${entry.thumbnail ? '' : ' is-plain'}" data-item="${escape(id)}">
<div class="lib-item-head">${entry.thumbnail ? `<img class="lib-shot" src="/${escape(entry.thumbnail)}" alt="" decoding="async" width="640" height="360" />` : ''}<div class="lib-item-text">
<p class="lib-badges"><span class="ui-badge">${escape(c.t(`lib.badge.${kind}`))}</span><span class="ui-badge">${escape(c.t(`lib.format.${entry.format}`))}</span></p>
<h1>${escape(c.pick(entry.title))}</h1>
${facts.length ? `<p class="lib-facts">${facts.map(f => `<span>${escape(f)}</span>`).join('')}</p>` : ''}
${entry.summary ? `<p>${escape(c.pick(entry.summary))}</p>` : ''}
<div class="lib-actions"><a class="ui-button is-primary lib-link" data-entry="${escape(id)}" href="${escape(entry.route)}">${escape(c.t('lib.item.open'))}</a>
<a class="ui-button lib-link" href="${escape(c.preview(entry))}" data-preview>${escape(c.t('lib.item.preview'))}</a>
<span class="ui-note">${escape(c.t('lib.item.preview.note'))}</span></div></div></div>${
    rel?.teach
      ? `\n<p><a href="${escape(rel.teach)}">${escape(c.t('lib.item.teach'))}</a></p>`
      : ''
  }
${membership ? `<section class="lib-group"><h2>${escape(c.t('lib.item.in'))}</h2><ul class="lib-rows">${membership}</ul></section>` : ''}
${group(c.t('lib.item.pre'), rel?.pre ?? [])}
${group(c.t('lib.item.next'), rel?.next ?? [])}
${rel?.why ? `<p class="ui-note lib-why-none">${escape(c.t(`lib.item.why.${rel.why}`))}</p>` : ''}
${group(c.t('lib.item.related'), rel?.related ?? [])}
</article>`;
  return { html, title: c.pick(entry.title), pathway };
}
