// =============================================================================
// /library/: everything a student or instructor can open, in one place
// Reads library/library.json (tools/build-library.mjs). Four views on one page:
// start (where you left off, where to start, pathways, topics), browse (the full
// catalog with facets and a search that says why each result matched), topic
// (?topic=) and item (?item=). Filters live in the address; the one stored
// record is the resume record (js/storage/local.js).
// =============================================================================

import {
  NO_FILTERS,
  PROGRESSES,
  progressBucket,
} from './data/investigations/browse.js';
import { LENGTHS, CALCULATIONS } from './data/investigations/sequences.js';
import { factsOf, libraryCardHtml } from './library/card.js';
import { checkLibrary, entryIdOfItem, previewRoute } from './library/format.js';
import { progressOf } from './library/progress.js';
import {
  pick,
  loadLanguage,
  preferred,
  setLanguage,
  t,
  translatePage,
} from './library/i18n.js';
import { mountShell } from './shell.js';
import { ID_COURSE_PACK, KEY_COLLECTIONS, KEY_NEXT_CONTEXT } from './names.js';
import {
  get,
  noteResume,
  put,
  readJson,
  readResume,
  writeJson,
} from './storage/local.js';

const $ = id => document.getElementById(id);
const LEVELS = ['beginner', 'intro'];
/** How many cards the list draws at once, then in each following task. */
const FIRST_CARDS = 48;
const CHUNK = 96;
const MATHEMATICS = ['none', 'arithmetic', 'algebra', 'logarithms'];
const GROUPS = ['all', 'subject', 'level', 'sequence'];
/** The filters the default row offers, then the ones behind "More filters". */
const EXTRA = ['mathematics', 'data', 'depth', 'prereq', 'sequence'];
const EMPTY = Object.freeze({
  ...NO_FILTERS,
  ...Object.fromEntries(EXTRA.map(k => [k, ''])),
});
/** The filters, in the address's words. `q` is the search box. */
const PARAMS = {
  q: 'query',
  ...Object.fromEntries(
    Object.keys(EMPTY)
      .filter(k => k !== 'query')
      .map(k => [k, k])
  ),
};

const state = {
  library: null,
  filters: { ...EMPTY },
  group: 'all',
  browse: false,
  topic: '',
  item: '',
  path: '',
};
let byId = new Map();
let localized = [];
let shown = {};
let students = [];
let progressCache = new Map();
/** The search's matches for the current query: id to {score, why}. */
let hits = null;
let searchModule = null;
let objectives = null;
let crumbsOriginal = null;

const escape = s =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/** Read what a link opened the page with. */
function readAddress() {
  const params = new URLSearchParams(location.search);
  for (const [param, key] of Object.entries(PARAMS))
    if (params.has(param)) state.filters[key] = params.get(param).trim();
  const group = params.get('group');
  if (GROUPS.includes(group)) state.group = group;
  state.browse = params.get('browse') === '1';
  state.topic = params.get('topic') || '';
  state.item = params.get('item') || '';
  state.path = params.get('path') || '';
}

/** Write it back, so the address is always a link to what is on screen. */
function writeAddress() {
  const params = new URLSearchParams();
  for (const [param, key] of Object.entries(PARAMS))
    if (state.filters[key]) params.set(param, state.filters[key]);
  if (state.group !== 'all') params.set('group', state.group);
  if (state.browse) params.set('browse', '1');
  if (state.topic) params.set('topic', state.topic);
  if (state.item) params.set('item', state.item);
  if (state.path) params.set('path', state.path);
  const query = params.toString();
  history.replaceState(null, '', query ? `?${query}` : location.pathname);
}

const narrowed = () => Object.values(state.filters).some(v => v !== '');

/** Which view the address asks for. */
const viewOf = () =>
  state.topic
    ? 'topic'
    : state.item
      ? 'item'
      : state.browse || narrowed()
        ? 'browse'
        : 'start';

/** The entries in the reader's language: what the search looks through. */
function localize() {
  localized = state.library.entries.map(e => ({
    ...e,
    title: pick(e.title),
    summary: pick(e.summary),
  }));
}

function progressFor(id) {
  if (!progressCache.has(id)) progressCache.set(id, progressOf(byId.get(id)));
  return progressCache.get(id);
}
const finished = id => progressBucket(progressFor(id)) === 'done';

/** The sequences each entry is in, for the sequence facet. */
let inSequences = new Map();

/** The facets, in the order the page offers them. */
const FACET_KEYS = [
  'subject',
  'level',
  'length',
  'kind',
  'mathematics',
  'calculation',
  'data',
  'depth',
  'prereq',
  'sequence',
  'progress',
];

/** What an entry is, as each facet reads it: the values it can be filed under. */
function valuesOf(entry, key) {
  switch (key) {
    case 'subject':
      return entry.subjects ?? [];
    case 'kind':
      return [shown[entry.kind] ?? entry.kind, entry.kind];
    case 'depth':
      return (entry.depths ?? 0) >= 2 ? ['deeper'] : [];
    case 'prereq':
      return (entry.rel?.pre ?? []).every(finished) ? ['met'] : [];
    case 'sequence':
      return inSequences.get(entry.id) ?? [];
    case 'progress':
      return [progressBucket(progressFor(entry.id))];
    default:
      return entry[key] ? [entry[key]] : [];
  }
}

/** Whether an entry passes what is not a facet: the search and a hidden format. */
const passesQuery = (entry, f) =>
  (!f.query || !hits || hits.has(entry.id)) &&
  (!f.format || entry.format === f.format);

/**
 * The rows a filter set leaves, ranked by the search when there is a query.
 * Each carries the progress the card shows and the fields the search matched.
 */
function match(f) {
  const rows = [];
  for (const entry of localized) {
    if (!passesQuery(entry, f)) continue;
    if (FACET_KEYS.some(k => f[k] && !valuesOf(entry, k).includes(f[k])))
      continue;
    rows.push({
      entry,
      progress: progressBucket(progressFor(entry.id)),
      ...(f.query && hits ? { why: hits.get(entry.id).why } : {}),
    });
  }
  if (f.query && hits)
    rows.sort(
      (a, b) => hits.get(b.entry.id).score - hits.get(a.entry.id).score
    );
  return rows;
}

/**
 * How many entries each option of each facet would leave, in one pass: an
 * entry counts toward every facet when it passes them all, and toward the one
 * facet it fails when it fails just that one (so an option shows what choosing
 * it would give, the other choices held).
 */
function facetCounts(f) {
  const out = Object.fromEntries(FACET_KEYS.map(k => [k, new Map()]));
  for (const entry of localized) {
    if (!passesQuery(entry, f)) continue;
    const failing = FACET_KEYS.filter(
      k => f[k] && !valuesOf(entry, k).includes(f[k])
    );
    if (failing.length > 1) continue;
    for (const k of failing.length ? failing : FACET_KEYS)
      for (const v of valuesOf(entry, k))
        out[k].set(v, (out[k].get(v) ?? 0) + 1);
  }
  return out;
}

function fillSelect(id, key, values, labelOf, anyLabel, counts) {
  const select = $(id);
  if (!select) return;
  const current = state.filters[key];
  select.innerHTML = [
    `<option value="">${escape(anyLabel)}</option>`,
    ...values.map(
      v =>
        `<option value="${escape(v)}">${escape(
          t('lib.filter.option', {
            label: labelOf(v),
            n: counts[key].get(v) ?? 0,
          })
        )}</option>`
    ),
  ].join('');
  select.value = values.includes(current) ? current : '';
}

function fillMenus() {
  const lib = state.library;
  const counts = facetCounts(state.filters);
  const word = prefix => v => t(`lib.${prefix}.${v}`);
  fillSelect(
    'libSubject',
    'subject',
    lib.subjects.map(s => s.id),
    id => pick(lib.subjects.find(s => s.id === id).label),
    t('lib.filter.subject.any'),
    counts
  );
  fillSelect(
    'libLevel',
    'level',
    LEVELS,
    word('level'),
    t('lib.filter.level.any'),
    counts
  );
  fillSelect(
    'libLength',
    'length',
    LENGTHS,
    word('length'),
    t('lib.filter.length.any'),
    counts
  );
  fillSelect(
    'libKind',
    'kind',
    students,
    word('kind'),
    t('lib.filter.kind.any'),
    counts
  );
  fillSelect(
    'libMathematics',
    'mathematics',
    MATHEMATICS,
    word('mathematics'),
    t('lib.filter.mathematics.any'),
    counts
  );
  fillSelect(
    'libCalculation',
    'calculation',
    CALCULATIONS,
    word('calculation'),
    t('lib.filter.calculation.any'),
    counts
  );
  fillSelect(
    'libData',
    'data',
    ['authentic', 'synthetic'],
    word('data'),
    t('lib.filter.data.any'),
    counts
  );
  fillSelect(
    'libDepth',
    'depth',
    ['deeper'],
    word('depth'),
    t('lib.filter.depth.any'),
    counts
  );
  fillSelect(
    'libPrereq',
    'prereq',
    ['met'],
    word('prereq'),
    t('lib.filter.prereq.any'),
    counts
  );
  fillSelect(
    'libSequence',
    'sequence',
    lib.sequences.map(s => s.id),
    id => pick(lib.sequences.find(s => s.id === id).title),
    t('lib.filter.sequence.any'),
    counts
  );
  fillSelect(
    'libProgress',
    'progress',
    PROGRESSES,
    word('progress'),
    t('lib.filter.progress.any'),
    counts
  );
  const group = $('libGroup');
  group.innerHTML = GROUPS.map(
    g => `<option value="${g}">${escape(t(`lib.group.${g}`))}</option>`
  ).join('');
  group.value = state.group;
}

const whyText = row =>
  row.why?.length
    ? t('lib.why', {
        fields: row.why.map(f => t(`lib.why.${f}`)).join(', '),
      })
    : '';

/** An unfinished prerequisite (Prompt 276): advice on the card, never a lock. */
const beforeOf = entry =>
  finished(entry.id)
    ? null
    : (entry.prerequisites ?? [])
        .map(id => byId.get(id))
        .find(p => p?.format === 'lesson' && !finished(p.id));

/**
 * A long list that nobody narrowed is drawn as compact rows (a picture, the
 * title, one line of facts); a narrowed list keeps full cards. Set by render().
 */
let compactList = false;

const cards = (rows, extra = {}) =>
  rows
    .map(row =>
      libraryCardHtml(byId.get(row.entry.id), {
        t,
        pick,
        shown,
        progress: row.progress,
        why: whyText(row),
        details: true,
        before: beforeOf(byId.get(row.entry.id)),
        compact: compactList,
        ...extra,
      })
    )
    .join('');

/** The groups of the list on screen, for the links above it (set by section). */
let groupLinks = [];
let groupSerial = 0;

/** One line above a sequence: how many are finished and which comes next. */
function sequenceLine(order) {
  const done = order.filter(finished).length;
  const next = byId.get(order.find(id => !finished(id)));
  const text = t('lib.seq.progress', { done, total: order.length });
  return `<p class="ui-note lib-seqline">${escape(text)}${
    next ? ` ${escape(t('lib.seq.next', { title: pick(next.title) }))}` : ''
  }</p>`;
}

/**
 * A titled list of cards; `ordered` for a sequence, whose order means something.
 * A sequence with a second tier (`tier`: {at, id}, library.json) shows that
 * tier's entries under a heading of their own, in the same order.
 */
function section(title, blurb, rows, ordered = false, seq = '', tier = null) {
  const tag = ordered ? 'ol' : 'ul';
  const id = `lib-g-${groupSerial++}`;
  groupLinks.push({ id, title, n: rows.length });
  const order = seq
    ? state.library.sequences.find(q => q.id === seq).entries
    : [];
  // Each card of a sequence keeps its place in the whole sequence (a filter
  // can hide some): a counter set from --pos, drawn by css in library/index.html.
  const placed = list =>
    seq
      ? list
          .map(r =>
            cards([r], { path: `seq:${seq}` }).replace(
              '<li ',
              `<li style="--pos:${order.indexOf(r.entry.id) + 1}" `
            )
          )
          .join('')
      : cards(list);
  const part = list =>
    list.length
      ? `<${tag} class="lib-list${compactList ? ' is-compact' : ''}"${seq ? ` data-seq="${escape(seq)}"` : ''}>${placed(list)}</${tag}>`
      : '';
  const cut = tier
    ? rows.findIndex(r => order.indexOf(r.entry.id) >= tier.at)
    : -1;
  const body =
    cut < 0
      ? part(rows)
      : `${part(rows.slice(0, cut))}<h3>${escape(t(`lib.tier.${tier.id}`))}</h3>${part(rows.slice(cut))}`;
  return `<section class="lib-group"><h2 id="${id}">${escape(title)}</h2>${
    blurb ? `<p class="ui-note">${escape(blurb)}</p>` : ''
  }${seq ? sequenceLine(order) : ''}${body}</section>`;
}

function grouped(rows) {
  const lib = state.library;
  if (state.group === 'subject') {
    const out = lib.subjects
      .map(s => [s, rows.filter(r => r.entry.subjects?.includes(s.id))])
      .filter(([, list]) => list.length)
      .map(([s, list]) => section(pick(s.label), '', list));
    const none = rows.filter(r => !r.entry.subjects);
    if (none.length) out.push(section(t('lib.group.noSubject'), '', none));
    return out.join('');
  }
  if (state.group === 'level') {
    const out = LEVELS.map(level => [
      level,
      rows.filter(r => r.entry.level === level),
    ])
      .filter(([, list]) => list.length)
      .map(([level, list]) => section(t(`lib.level.${level}`), '', list));
    const none = rows.filter(r => !r.entry.level);
    if (none.length) out.push(section(t('lib.group.noLevel'), '', none));
    return out.join('');
  }
  if (state.group === 'sequence') {
    const shownRows = new Map(rows.map(r => [r.entry.id, r]));
    const out = lib.sequences
      .map(s => [s, s.entries.map(id => shownRows.get(id)).filter(Boolean)])
      .filter(([, list]) => list.length)
      .map(([s, list]) =>
        section(pick(s.title), pick(s.blurb), list, true, s.id, s.tiers?.[0])
      );
    return out.length
      ? out.join('')
      : `<p class="ui-state is-empty">${escape(t('lib.group.noSequence'))}</p>`;
  }
  return `<ul class="lib-list${compactList ? ' is-compact' : ''}">${cards(rows)}</ul>`;
}

/** The links to the groups of an arranged list: a labelled list, in order. */
function groupNavHtml() {
  if (groupLinks.length < 2) return '';
  return `<nav class="lib-groupnav" aria-labelledby="libGroupNavTitle"><p id="libGroupNavTitle" class="lib-groupnav-title">${escape(t('lib.groups.jump'))}</p><ul class="lib-links">${groupLinks
    .map(
      g =>
        `<li><a href="#${g.id}">${escape(g.title)}</a> <span class="ui-note">${g.n}</span></li>`
    )
    .join('')}</ul></nav>`;
}

// --- The default view ---------------------------------------------------------

/** What an entry is called, from the index or, failing that, from the record. */
const titleOf = item => {
  const e = byId.get(item.id);
  return e
    ? pick(e.title)
    : item.title?.[document.documentElement.lang] ||
        item.title?.en ||
        item.title?.es ||
        '';
};

/**
 * Where you left off: the newest item of the one resume record, then the two
 * before it. A reader with no record yet but lessons begun still sees them,
 * from the progress records themselves.
 */
function fillContinue() {
  const items = readResume()
    .map(item => ({ item, title: titleOf(item) }))
    .filter(x => x.title);
  const link = ({ item, title }, label) => {
    const p = byId.has(item.id) ? progressFor(item.id) : null;
    const seen =
      p?.total && p.started && p.done < p.total
        ? ` <span class="ui-note">${escape(t('lib.continue.of', { n: p.done, total: p.total }))}</span>`
        : '';
    const shown = item.id.startsWith('assignment:')
      ? t('lib.continue.assignment', { title })
      : (label ?? title);
    return `<li><a class="lib-resume" data-entry="${escape(item.id)}" href="${escape(item.route)}">${escape(shown)}</a>${seen}</li>`;
  };
  let html = '';
  if (items.length) {
    const [last, ...recent] = items;
    html = `<ul id="libContinueList">${link(last, t('lib.continue.last', { title: last.title }))}</ul>${
      recent.length
        ? `<h3>${escape(t('lib.recent.title'))}</h3><ul>${recent
            .slice(0, 2)
            .map(x => link(x))
            .join('')}</ul>`
        : ''
    }`;
  } else {
    const going = localized
      .map(e => ({ e, p: progressFor(e.id) }))
      .filter(
        ({ e, p }) => e.format === 'lesson' && p.started && p.done < p.total
      )
      .slice(0, 3);
    if (going.length)
      html = `<ul id="libContinueList">${going
        .map(
          ({ e, p }) =>
            `<li><a class="lib-resume" data-entry="${escape(e.id)}" href="${escape(e.route)}">${escape(e.title)}</a> ${escape(t('lib.continue.of', { n: p.done, total: p.total }))}</li>`
        )
        .join('')}</ul>`;
  }
  $('libContinue').hidden = !html;
  $('libContinueBody').innerHTML = html;
}

/**
 * What the lazy collection code is handed (js/library/collections.js says why
 * it imports none of this itself).
 */
const collectionDeps = {
  read: () => readJson(KEY_COLLECTIONS, null),
  write: record => writeJson(KEY_COLLECTIONS, record, 'courses'),
  entryIdOfItem,
  format: ID_COURSE_PACK,
};

/**
 * The collections the student saved or kept (Prompt 164). The module that
 * draws them loads only when the record exists.
 */
async function fillCollections() {
  const box = $('libCollections');
  let any = false;
  try {
    any = get(KEY_COLLECTIONS) !== null;
  } catch {
    /* no storage: nothing is kept */
  }
  if (!any) {
    box.hidden = true;
    return;
  }
  const { bindCollections, drawCollections } =
    await import('./library/views.js');
  bindCollections(collectionDeps);
  const n = drawCollections($('libCollectionsBody'), {
    t,
    pick,
    byId,
    redraw: fillCollections,
  });
  box.hidden = viewOf() !== 'start' || !n;
}

function startHtml() {
  const lib = state.library;
  const groups = lib.starts
    .map(g => {
      // A start that is a collection (Prompt 164) is drawn from its items.
      const ids = g.collection
        ? g.collection.units[0].items.map(entryIdOfItem)
        : g.entries;
      const rows = ids
        .map(id => byId.get(id))
        .filter(Boolean)
        .map(e =>
          libraryCardHtml(e, {
            t,
            pick,
            shown,
            progress: progressBucket(progressFor(e.id)),
          })
        );
      return `<div class="lib-start-group"><h3>${escape(pick(g.audience))}</h3><ul class="lib-list">${rows.join('')}</ul></div>`;
    })
    .join('');
  const seqs = lib.sequences
    .filter(s => !s.id.startsWith('observatory-'))
    .map(
      s =>
        `<li><a href="?sequence=${escape(s.id)}&amp;group=sequence">${escape(pick(s.title))}</a> <span class="ui-note">${escape(t('lib.pathway.seq', { n: s.entries.length }))}</span></li>`
    );
  // The built-in courses; a course package someone installed is found under
  // Browse and on its topics, not in this short list (Prompt 287).
  const courses = lib.entries
    .filter(e => e.kind === 'course' && e.format === 'course')
    .map(
      e =>
        `<li class="lib-pathway-course" data-entry="${escape(e.id)}"><a href="${escape(e.route)}">${escape(pick(e.title))}</a> <span class="ui-note">${escape(t('lib.pathway.course'))}</span></li>`
    );
  const topics = lib.subjects.map(
    s =>
      `<li><a href="?topic=${escape(s.id)}">${escape(pick(s.label))}</a> <span class="ui-note">${s.count}</span></li>`
  );
  return `<nav class="lib-toc" aria-label="${escape(t('lib.toc'))}"><ul class="lib-links"><li><a href="#libStartTitle">${escape(t('lib.start.title'))}</a></li><li><a href="#libPathTitle">${escape(t('lib.pathways.title'))}</a></li><li><a href="#libTopicsTitle">${escape(t('lib.topics.title'))}</a></li></ul></nav>
<section class="lib-start" aria-labelledby="libStartTitle"><h2 id="libStartTitle">${escape(t('lib.start.title'))}</h2><p class="ui-note">${escape(t('lib.start.note'))}</p><div class="lib-start-grid">${groups}</div></section>
<section class="lib-pathways" aria-labelledby="libPathTitle"><h2 id="libPathTitle">${escape(t('lib.pathways.title'))}</h2><p class="ui-note">${escape(t('lib.pathways.note'))}</p><ul class="lib-links">${seqs.join('')}${courses.join('')}</ul></section>
<section class="lib-topics" aria-labelledby="libTopicsTitle"><h2 id="libTopicsTitle">${escape(t('lib.topics.title'))}</h2><p class="ui-note">${escape(t('lib.topics.note'))}</p><ul class="lib-links">${topics.join('')}</ul></section>`;
}

// --- Breadcrumb ---------------------------------------------------------------

/** The shell's breadcrumb, with the topic or the pathway and item appended. */
function setCrumbs(extra) {
  const ol = document.querySelector('.gs-crumbs ol');
  if (!ol) return;
  crumbsOriginal ??= ol.innerHTML;
  ol.innerHTML = crumbsOriginal;
  if (!extra.length) return;
  const here = ol.lastElementChild;
  here.removeAttribute('aria-current');
  here.innerHTML = `<a href="${escape(location.pathname)}">${here.innerHTML}</a>`;
  extra.forEach((x, i) => {
    const li = document.createElement('li');
    if (i === extra.length - 1) {
      li.setAttribute('aria-current', 'page');
      li.textContent = x.label;
    } else li.innerHTML = `<a href="${escape(x.href)}">${escape(x.label)}</a>`;
    ol.append(li);
  });
}

// --- Render -------------------------------------------------------------------

let drawn = 0;

async function renderDetail(kind) {
  const mine = ++drawn;
  const { topicView, itemView, mountSave, bindCollections } =
    await import('./library/views.js');
  if (mine !== drawn) return;
  const c = {
    t,
    pick,
    shown,
    byId,
    path: state.path,
    preview: previewRoute,
    facts: e => factsOf(e, t),
  };
  const lib = state.library;
  const out =
    kind === 'topic'
      ? topicView(lib, state.topic, c)
      : itemView(lib, state.item, c);
  const box = $('libDetail');
  if (!out) {
    box.innerHTML = `<p class="ui-state is-empty">${escape(t(kind === 'topic' ? 'lib.topic.unknown' : 'lib.item.unknown'))}</p>`;
    setCrumbs([]);
    return;
  }
  box.innerHTML = out.html;
  if (kind === 'item') {
    bindCollections(collectionDeps);
    mountSave(box, byId.get(state.item), { t });
  }
  document.title = `${out.title} | ${t('lib.doc.title')}`;
  setCrumbs(
    kind === 'topic'
      ? [{ label: out.title }]
      : [
          ...(out.pathway
            ? [{ label: out.pathway.title, href: out.pathway.href }]
            : []),
          { label: out.title },
        ]
  );
}

let listToken = 0;

/**
 * The one list of cards, drawn in pieces: the first screenful at once, the
 * rest in the tasks that follow, so a catalog of any size answers a filter
 * before it has finished drawing (the scale test holds it to a budget).
 */
function drawList(rows) {
  const mine = ++listToken;
  const box = $('libResults');
  box.innerHTML = `<ul class="lib-list${compactList ? ' is-compact' : ''}">${cards(rows.slice(0, FIRST_CARDS))}</ul>`;
  const list = box.firstElementChild;
  let at = FIRST_CARDS;
  const more = () => {
    if (mine !== listToken || at >= rows.length) return;
    list.insertAdjacentHTML('beforeend', cards(rows.slice(at, at + CHUNK)));
    at += CHUNK;
    setTimeout(more, 0);
  };
  setTimeout(more, 0);
}

/**
 * A page that arrives on a sequence (`?sequence=`) is for following it, so the
 * Find card folds behind its own heading, closed, and the path's title, its
 * line and its first card begin the page; the search stays one Tab stop away.
 * The card is opened by the reader and stays open while the sequence is. Only
 * a page that arrived on a sequence folds: choosing a sequence from the card's
 * own menu does not take the menus away.
 */
let foldOnSequence = false;
let findOpen = false;

function foldFind(view) {
  if (!state.filters.sequence) foldOnSequence = false;
  const folded = foldOnSequence && view === 'browse';
  if (!folded) findOpen = false;
  const toggle = $('libFindToggle');
  toggle.hidden = !folded;
  $('libFindName').hidden = folded;
  toggle.setAttribute('aria-expanded', String(folded && findOpen));
  $('libFindBody').hidden = folded && !findOpen;
  $('libFind').classList.toggle('is-compact', folded);
  $('libFind').classList.toggle('is-folded', folded && !findOpen);
}

/** Put focus where the search is: its field, or the heading that opens it. */
const focusFind = () =>
  ($('libFindBody').hidden ? $('libFindToggle') : $('libSearch')).focus();

function render() {
  if (!state.library) return;
  translatePage();
  localize();
  progressCache = new Map();
  fillContinue();
  fillCollections();
  fillMenus();
  const view = viewOf();
  const f = state.filters;
  document.documentElement.dataset.view = view;
  $('libStart').hidden = view !== 'start';
  $('libFind').hidden = view === 'topic' || view === 'item';
  foldFind(view);
  $('libDetail').hidden = view !== 'topic' && view !== 'item';
  // On a topic or an item page the page's one h1 is the topic's or the
  // item's own title (drawn in the article); the generic title and its
  // introduction are not repeated over it.
  const generic = document.querySelector('main > h1');
  const own = view === 'topic' || view === 'item';
  if (generic) {
    generic.hidden = own;
    if (generic.nextElementSibling?.tagName === 'P')
      generic.nextElementSibling.hidden = own;
  }
  $('libContinue').hidden = view !== 'start' || !$('libContinueBody').innerHTML;
  $('libMore').hidden = view !== 'browse';
  $('libBrowse').textContent = t(
    view === 'start' ? 'lib.browse' : 'lib.browse.back'
  );
  $('libClear').hidden = !narrowed();
  setCrumbs([]);
  listToken++;
  $('libResults').innerHTML = '';
  $('libDetail').innerHTML = '';
  $('libEmpty').hidden = true;
  $('libCount').textContent = '';

  if (view !== 'start') $('libStart').innerHTML = '';
  if (view === 'start') {
    $('libStart').innerHTML = startHtml();
  } else if (view === 'browse') {
    const rows = match(f);
    const total = localized.length;
    $('libCount').textContent = narrowed()
      ? t('lib.count', { n: rows.length, total })
      : t('lib.count.all', { total });
    compactList = !narrowed() && rows.length > FIRST_CARDS;
    groupLinks = [];
    groupSerial = 0;
    if (state.group === 'all' && rows.length) drawList(rows);
    else {
      const body = rows.length ? grouped(rows) : '';
      $('libResults').innerHTML = groupNavHtml() + body;
    }
    $('libEmpty').hidden = rows.length > 0;
    if (!rows.length) {
      $('libEmptyText').textContent = f.query
        ? t('lib.empty.search', { query: f.query })
        : t('lib.empty.filters');
      const relax = looseningOf(f);
      const button = $('libRelax');
      button.hidden = !relax;
      if (relax) {
        button.dataset.relax = relax.key;
        button.textContent = t('lib.empty.relax', {
          filter: t(`lib.filter.${relax.key}`),
          n: relax.count,
        });
      }
    }
  } else {
    renderDetail(view);
  }
  writeAddress();
}

/** A filter to drop that brings something back: browse.js's, over this file's rows. */
function looseningOf(f) {
  const keys = Object.keys(f).filter(k => f[k] && k !== 'format');
  let best = null;
  for (const key of keys) {
    const n = match({ ...f, [key]: '' }).length;
    if (n && (!best || n > best.count)) best = { key, count: n };
  }
  return best;
}

async function setFilter(key, value) {
  state.filters = { ...state.filters, [key]: value };
  if (key === 'query') await refreshHits();
  render();
}

/** Load the search the first time a query needs it, and rank for the query. */
async function refreshHits() {
  const q = state.filters.query;
  if (!q) {
    hits = null;
    return;
  }
  searchModule ??= await import('./library/search.js');
  objectives ??= await fetch(new URL('search-index.json', document.baseURI))
    .then(r => (r.ok ? r.json() : { objectives: {} }))
    .then(j => j.objectives)
    .catch(() => ({}));
  const lang = document.documentElement.lang === 'es' ? 'es' : 'en';
  const lib = state.library;
  localize();
  hits = searchModule.rank(localized, q, {
    subjects: e =>
      (e.subjects ?? []).map(id =>
        pick(lib.subjects.find(s => s.id === id)?.label)
      ),
    facts: e =>
      [
        t(`lib.badge.${shown[e.kind] ?? e.kind}`),
        e.level && t(`lib.level.${e.level}`),
        e.length && t(`lib.length.${e.length}`),
        e.mathematics && t(`lib.mathematics.${e.mathematics}`),
        e.data && t(`lib.data.${e.data}`),
      ].filter(Boolean),
    where: e => [t(`lib.format.${e.format}`)],
    objectives: id => (objectives[id]?.[lang] ?? []).join(' '),
  });
}

function wire() {
  const search = $('libSearch');
  search.value = state.filters.query;
  let timer = null;
  // An item opened from the Library is the one to continue from, and one
  // opened from a sequence remembers which, so finishing it can offer the next
  // (js/investigations/next.js).
  document.addEventListener('click', e => {
    const link = e.target.closest('.lib-link, .lib-resume');
    const row = link?.closest('[data-entry]');
    const entry = row && byId.get(row.dataset.entry);
    if (!entry) return;
    const seq = link.closest('[data-seq]')?.dataset.seq;
    try {
      noteResume({
        id: entry.id,
        route: entry.route,
        title: entry.title,
        ...(seq ? { path: { k: 'seq', id: seq } } : {}),
      });
      if (seq)
        put(
          KEY_NEXT_CONTEXT,
          JSON.stringify({ k: 'seq', id: seq }),
          'preferences'
        );
    } catch {
      /* no storage: nothing to resume, no next offered */
    }
  });
  search.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(() => setFilter('query', search.value.trim()), 150);
  });
  search.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || !search.value) return;
    e.preventDefault();
    clearTimeout(timer);
    search.value = '';
    setFilter('query', '');
  });
  for (const [id, key] of [
    ['libKind', 'kind'],
    ['libSubject', 'subject'],
    ['libLength', 'length'],
    ['libLevel', 'level'],
    ['libMathematics', 'mathematics'],
    ['libCalculation', 'calculation'],
    ['libData', 'data'],
    ['libDepth', 'depth'],
    ['libPrereq', 'prereq'],
    ['libSequence', 'sequence'],
    ['libProgress', 'progress'],
  ])
    $(id).addEventListener('change', e => setFilter(key, e.target.value));
  $('libGroup').addEventListener('change', e => {
    state.group = e.target.value;
    render();
  });
  $('libBrowse').addEventListener('click', () => {
    if (viewOf() === 'start') state.browse = true;
    else {
      state.browse = false;
      state.filters = { ...EMPTY };
      state.group = 'all';
      search.value = '';
      hits = null;
    }
    render();
    $('libBrowse').focus();
  });
  $('libFindToggle').addEventListener('click', () => {
    findOpen = !findOpen;
    foldFind(viewOf());
  });
  $('libClear').addEventListener('click', () => {
    clearTimeout(timer);
    search.value = '';
    hits = null;
    state.filters = { ...EMPTY };
    render();
    search.focus();
  });
  $('libRelax').addEventListener('click', async e => {
    const key = e.currentTarget.dataset.relax;
    if (key === 'query') search.value = '';
    await setFilter(key, '');
    focusFind();
  });
}

/** Fetch and check the index. */
async function load() {
  const res = await fetch(new URL('library.json', document.baseURI));
  if (!res.ok) throw new Error(String(res.status));
  return checkLibrary(await res.json());
}

async function start() {
  const lang = preferred();
  await loadLanguage(lang);
  setLanguage(lang);
  translatePage();
  mountShell({
    onLanguage: async lang => {
      await loadLanguage(lang);
      setLanguage(lang);
      translatePage();
      await refreshHits();
      render();
    },
  });
  readAddress();
  const status = $('libLoad');
  status.textContent = t('lib.loading');
  try {
    state.library = await load();
  } catch {
    status.className = 'ui-state is-error';
    status.textContent = t('lib.loadFailed');
    $('main').removeAttribute('aria-busy');
    document.documentElement.dataset.ready = 'error';
    return;
  }
  status.hidden = true;
  $('main').removeAttribute('aria-busy');
  byId = new Map(state.library.entries.map(e => [e.id, e]));
  shown = state.library.kindShown ?? {};
  // A link that names a sequence by an id it has since been folded into
  // (sequenceAliases) opens the sequence that took it over.
  const moved = state.library.sequenceAliases ?? {};
  state.filters.sequence =
    moved[state.filters.sequence] ?? state.filters.sequence;
  foldOnSequence = state.filters.sequence !== '';
  state.path = state.path.replace(
    /^seq:(.+)$/,
    (m, id) => `seq:${moved[id] ?? id}`
  );
  inSequences = new Map();
  for (const sq of state.library.sequences)
    for (const id of sq.entries)
      inSequences.set(id, [...(inSequences.get(id) ?? []), sq.id]);
  students = [...new Set(state.library.kinds.map(k => shown[k] ?? k))];
  wire();
  await refreshHits();
  render();
  document.documentElement.dataset.ready = 'true';
}

start();
