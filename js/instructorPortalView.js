// =============================================================================
// The unlocked instructor view: what is drawn once the bundle is open
// -----------------------------------------------------------------------------
// Moved out of js/instructorPortal.js, which keeps the part that decides who may
// see this (the passphrase, the key, the decryption) and the downloads. This
// file holds the drawing, and it was moved for two reasons: the words it draws
// are now read from the catalog pair js/i18n/en.instructorPortal.js and
// es.instructorPortal.js through js/instructorPortalText.js, and the module
// that holds the cryptography should not also be the one that holds the
// layout. It reads the manifest it is given, hands a document to the function
// it is given, and decides nothing about access.
//
// What it draws, in order: the general resources, the classroom activities and
// the investigation materials. The investigations are a list of compact rows
// (one row each: title, the facts, the documents), because there are 120 of
// them and a card each put the search behind a long scroll.
//
// What stays as the bundle and the data carry it, in English: a document's own
// name and label, an investigation's title, subtitle, topic and difficulty, and
// the scenario id of an activity. In the Spanish page those are marked
// `lang="en"` so a screen reader pronounces them as what they are.
// =============================================================================

// The manifest, not the lessons: this page lists titles, durations and step
// counts, and pulling in 225KB of lesson text to render a filter and ten cards
// would be the same mistake the student-facing browser used to make.
import { MANIFEST as INVESTIGATIONS } from './data/investigations/registry.js';
import { ACTIVITIES } from './data/activities.js';
import { activityTeachingFor } from './data/activityTeaching.js';
import { activityHash } from './activities/activityBridge.js';
import { INSTRUCTOR_CONTENT } from './data/instructorContent.js';
import { t, teaching, language } from './instructorPortalText.js';

const $ = id => document.getElementById(id);

/** What the view is given: the manifest, and what to do with a document. */
let ctx = null;

const byId = id => ctx.manifest?.files.find(f => f.id === id) ?? null;

let activeFilter = 'all';
let searchTerm = '';

/**
 * An element, with a class and text when they are given.
 * @param {string} tag - Tag name
 * @param {string} [className] - Its class
 * @param {string} [text] - Its text
 * @returns {HTMLElement} The element
 */
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

/**
 * Mark an element whose text is data written in English, inside a Spanish page.
 * @param {HTMLElement} node - The element
 * @returns {HTMLElement} The same element
 */
function inEnglish(node) {
  if (language() === 'es') node.lang = 'en';
  return node;
}

/** A span of English data, for the middle of a Spanish sentence. */
const dataSpan = text => inEnglish(el('span', '', text));

/** Stands where a piece of English data goes in a message. */
const HOLE = '\u0000';

/**
 * Fill a sentence that carries one piece of English data in the middle.
 * @param {HTMLElement} node - What receives the sentence
 * @param {string} message - The message, with HOLE where the data goes
 * @param {string} data - The data that fills it
 * @returns {HTMLElement} The same element
 */
function sentence(node, message, data) {
  const [before, after = ''] = message.split(HOLE);
  node.append(before, dataSpan(data), after);
  return node;
}

/** "1 step" and "N steps". */
const stepsOf = n =>
  n === 1 ? t('ipo.steps.one') : t('ipo.steps.many', { n });

/** "1 format" and "N formats". */
const formatsOf = n =>
  n === 1 ? t('ipo.act.formats.one') : t('ipo.act.formats.many', { n });

/**
 * A document button whose visible words are the kind of document and whose name
 * is complete: the owner's title is in the name for a screen reader and is not
 * drawn, because the row it sits in already says it. Ten identical "Instructor
 * Guide" buttons would otherwise be ten buttons with the same name.
 * @param {string} owner - The title the document belongs to
 * @param {string} label - What the document is, as a message
 * @param {boolean} [quiet] - A secondary button
 * @returns {HTMLButtonElement} The button
 */
function documentButton(owner, label, quiet = false) {
  const btn = el('button', `ui-button${quiet ? ' is-quiet' : ''}`);
  btn.type = 'button';
  const prefix = el('span', 'gs-vh');
  prefix.append(dataSpan(owner), ': ');
  btn.append(prefix, label);
  return btn;
}

/** Approximate minutes, for the duration filter. */
function minutesOf(duration) {
  const nums = String(duration).match(/\d+/g)?.map(Number) ?? [];
  return nums.length ? nums[nums.length - 1] : 0;
}

// --- General resources ----------------------------------------------------------

/**
 * The general documents, by the id they have in the bundle. The ids a card is
 * written from are literals so the catalog audit can see them.
 */
const GENERAL = [
  {
    id: 'adopters-guide',
    name: () => t('ipo.gen.adopters.name'),
    text: () => t('ipo.gen.adopters.text'),
  },
  {
    id: 'curriculum-map',
    name: () => t('ipo.gen.curriculum.name'),
    text: () => t('ipo.gen.curriculum.text'),
  },
  {
    id: 'exoplanet-observatory-guide',
    name: () => t('ipo.gen.exoplanet.name'),
    text: () => t('ipo.gen.exoplanet.text'),
  },
  {
    id: 'exoplanet-observatory-key',
    name: () => t('ipo.gen.exoplanetKey.name'),
    text: () => t('ipo.gen.exoplanetKey.text'),
  },
  {
    id: 'populations-observatory-guide',
    name: () => t('ipo.gen.populations.name'),
    text: () => t('ipo.gen.populations.text'),
  },
  {
    id: 'populations-observatory-key',
    name: () => t('ipo.gen.populationsKey.name'),
    text: () => t('ipo.gen.populationsKey.text'),
  },
];

/** A card with a heading, a sentence and one action. */
function card(heading, text, action) {
  const node = el('article', 'res-card');
  node.append(
    typeof heading === 'string' ? el('h3', '', heading) : heading,
    el('p', '', text),
    action
  );
  return node;
}

/** A link drawn as a button. */
function linkButton(href, text) {
  const a = el('a', 'ui-button', text);
  a.href = href;
  return a;
}

function renderGeneral() {
  const general = $('generalResources');
  general.replaceChildren();
  for (const g of GENERAL) {
    const file = byId(g.id);
    if (!file) continue;
    // The document is English by decision: its name stays the English name,
    // said as English, and the Spanish message says so.
    const btn = sentence(
      el('button', 'ui-button'),
      t('ipo.gen.download', { name: HOLE }),
      g.name()
    );
    btn.type = 'button';
    btn.addEventListener('click', () => ctx.download(file));
    const heading = el('h3');
    heading.append(dataSpan(g.name()));
    general.append(card(heading, g.text(), btn));
  }

  general.append(
    card(
      t('ipo.teaching.name'),
      t('ipo.teaching.text'),
      linkButton('/teaching/', t('ipo.teaching.open'))
    ),
    card(
      t('ipo.model.name'),
      t('ipo.model.text'),
      linkButton('/model/', t('ipo.model.open'))
    )
  );

  const zipBtn = el('button', 'ui-button', t('ipo.zip.button'));
  zipBtn.type = 'button';
  zipBtn.addEventListener('click', ctx.downloadAll);
  general.append(
    card(
      t('ipo.zip.name'),
      t('ipo.zip.text', { n: ctx.manifest.files.length }),
      zipBtn
    )
  );
}

// --- Classroom activities -------------------------------------------------------

/**
 * The eight activity documents, one card per activity and one row per format.
 *
 * They were only ever reachable through the 54-document ZIP. An instructor
 * planning one period wants one guide and one worksheet, and had to download
 * every answer key in the catalog to get them.
 */
function renderActivities() {
  const list = $('activityResources');
  if (!list) return;
  list.replaceChildren();
  let documents = 0;

  for (const activity of ACTIVITIES) {
    const lesson = INVESTIGATIONS.find(i => i.id === activity.lesson);
    const title = teaching(activity.titleId) || activity.id;
    const guide = byId(`activity-${activity.id}-guide`);

    const node = el('article', 'res-card is-investigation');

    const meta = el('div');
    const chips = el('p', 'res-meta');
    chips.append(
      el('span', '', t('ipo.act.kind')),
      el('span', '', formatsOf(activity.formats.length)),
      sentence(
        el('span'),
        t('ipo.act.built', { lesson: HOLE }),
        lesson ? lesson.title : activity.lesson
      ),
      activity.scenario
        ? dataSpan(activity.scenario)
        : el('span', '', t('ipo.act.noScenario'))
    );
    meta.append(
      el('h3', '', title),
      el('p', 'res-sub', teaching(activity.forId)),
      chips
    );
    node.append(meta);

    if (guide) {
      const actions = el('div', 'res-actions');
      const btn = el('button', 'ui-button', `${title}: ${t('ipo.act.guide')}`);
      btn.type = 'button';
      btn.addEventListener('click', () => ctx.download(guide));
      actions.append(btn);
      node.append(actions);
      documents++;
    }

    const formats = el('ul', 'res-formats');
    for (const format of activity.formats) {
      const hasTeaching = activityTeachingFor(activity.id, format.id);
      const sheet = byId(`activity-${activity.id}-${format.id}-worksheet`);
      const name = teaching(format.nameId) || format.id;

      const row = el('li', 'res-format');
      const formatChips = el('p', 'res-meta');
      formatChips.append(
        el('span', '', t('ipo.fmt.minutes', { n: format.minutes })),
        el('span', '', stepsOf(format.steps.length)),
        el('span', '', teaching(format.forId))
      );
      row.append(
        el('p', 'res-format-name', name),
        formatChips,
        el('p', 'res-format-purpose', teaching(format.introId))
      );

      const rowActions = el('div', 'res-actions');
      if (sheet) {
        const w = el(
          'button',
          'ui-button',
          `${name}: ${t('ipo.fmt.worksheet')}`
        );
        w.type = 'button';
        w.addEventListener('click', () => ctx.download(sheet));
        rowActions.append(w);
        documents++;
      } else {
        // The demonstration is projected and answered aloud, so it has no
        // worksheet. Saying so beats an absent button nobody can ask about.
        rowActions.append(el('p', 'res-none', t('ipo.fmt.none')));
      }
      for (const f of ctx.manifest.files.filter(
        f =>
          f.kind === 'key' &&
          f.activity === activity.id &&
          f.format === format.id
      )) {
        const k = el(
          'button',
          'ui-button is-quiet',
          `${name}: ${f.locale === 'es' ? t('ipo.fmt.keyEs') : t('ipo.fmt.key')}`
        );
        k.type = 'button';
        k.addEventListener('click', () => ctx.download(f));
        rowActions.append(k);
        documents++;
      }
      rowActions.append(
        Object.assign(
          el('a', 'ui-button is-quiet', t('ipo.fmt.open', { name })),
          {
            href: `/${hasTeaching ? activityHash(activity.id, format.id) : ''}`,
          }
        )
      );
      row.append(rowActions);
      formats.append(row);
    }
    node.append(formats);
    list.append(node);
  }

  const count = $('activityCount');
  if (count) {
    count.textContent = t('ipo.act.count', {
      n: ACTIVITIES.length,
      docs: documents,
    });
  }
}

// --- Investigation materials ----------------------------------------------------

/**
 * Whether an investigation passes the duration or topic filter and the search.
 * @param {Object} inv - The investigation's manifest entry
 * @param {Object} c - Its instructor content
 * @returns {boolean} Whether its row is drawn
 */
function passes(inv, c) {
  const mins = minutesOf(inv.duration);
  if (activeFilter === 'short' && mins > 45) return false;
  if (activeFilter === 'long' && mins <= 45) return false;
  if (
    activeFilter !== 'all' &&
    activeFilter !== 'short' &&
    activeFilter !== 'long' &&
    c.topic !== activeFilter
  ) {
    return false;
  }
  if (searchTerm) {
    const haystack =
      `${inv.title} ${inv.subtitle} ${c.topic} ${c.difficulty}`.toLowerCase();
    if (!haystack.includes(searchTerm)) return false;
  }
  return true;
}

/** The documents beyond the guide, the key and the Spanish notes. */
function extraDocuments(inv) {
  return ctx.manifest.files.filter(
    f =>
      f.investigation === inv.id &&
      f.kind !== 'worksheet' &&
      f.kind !== 'notes' &&
      !f.activity &&
      !(f.locale === 'en' && f.variant === 'full')
  );
}

/** One investigation's row. */
function investigationRow(inv, c) {
  const node = el('article', 'res-card is-investigation');
  const meta = el('div');
  const chips = el('p', 'res-meta');
  chips.append(
    dataSpan(c.topic),
    el('span', '', inv.duration),
    el('span', '', stepsOf(inv.stepCount)),
    dataSpan(c.difficulty)
  );
  meta.append(
    inEnglish(el('h3', '', inv.title)),
    inEnglish(el('p', 'res-sub', inv.subtitle)),
    chips
  );
  node.append(meta);

  const actions = el('div', 'res-actions');
  for (const [suffix, label] of [
    ['guide', t('ipo.inv.guide')],
    ['key', t('ipo.inv.key')],
  ]) {
    const file = byId(`${inv.id}-${suffix}`);
    if (!file) continue;
    const btn = documentButton(inv.title, label);
    btn.addEventListener('click', () => ctx.download(file));
    actions.append(btn);
  }
  // The generated Spanish structured notes sit beside the guide and the key,
  // where an instructor who reads Spanish looks first. The label says what they
  // are: generated, and not the guide.
  const notes = byId(`${inv.id}-notes-es`);
  if (notes) {
    const btn = documentButton(inv.title, t('ipo.inv.notes'));
    btn.addEventListener('click', () => ctx.download(notes));
    actions.append(btn);
  }
  const preview = documentLink(
    inv.title,
    t('ipo.inv.open'),
    `/#investigation=${encodeURIComponent(inv.id)}`
  );
  const adoption = documentLink(
    inv.title,
    t('ipo.inv.adopt'),
    `/teaching/investigation/${encodeURIComponent(inv.id)}/`
  );
  actions.append(preview, adoption);
  node.append(actions);

  // The Spanish and per-depth documents sit in a disclosure on the same line as
  // the two links, with the date the documents were generated at its foot: the
  // same stamp on every row, which is a fact about the documents and not a row's
  // own. A row with no further documents keeps it as a line of its own.
  const first = byId(`${inv.id}-guide`);
  const stamp = el(
    'p',
    'res-stamp',
    first?.lessonVersion
      ? t('ipo.inv.stampVersion', {
          generated: ctx.manifest.generated,
          version: first.lessonVersion,
        })
      : t('ipo.inv.stamp', { generated: ctx.manifest.generated })
  );
  const extras = extraDocuments(inv);
  if (extras.length) {
    const more = el('details', 'res-more');
    more.append(el('summary', '', t('ipo.inv.more', { n: extras.length })));
    for (const f of extras) {
      const btn = el('button', 'ui-button is-quiet');
      btn.type = 'button';
      const percent =
        f.status && f.status.total
          ? ` — ${t('ipo.inv.percentEs', { pct: Math.round((100 * f.status.done) / f.status.total) })}`
          : '';
      btn.append(
        dataSpan(f.label || f.name),
        `${f.locale === 'es' ? ` ${t('ipo.inv.suffixEs')}` : ''}${percent} (PDF)`
      );
      btn.addEventListener('click', () => ctx.download(f));
      more.append(btn);
    }
    more.append(stamp);
    actions.append(more);
  } else {
    node.append(stamp);
  }
  return node;
}

/** A link that reads as a short label and is named in full. */
function documentLink(owner, label, href) {
  const a = el('a', 'ui-button is-quiet');
  a.href = href;
  const prefix = el('span', 'gs-vh');
  prefix.append(dataSpan(owner), ': ');
  a.append(prefix, label);
  return a;
}

function renderInvestigations() {
  const list = $('investigationResources');
  list.replaceChildren();
  let shown = 0;

  for (const inv of INVESTIGATIONS) {
    const c = INSTRUCTOR_CONTENT[inv.id];
    if (!c || !passes(inv, c)) continue;
    shown++;
    list.append(investigationRow(inv, c));
  }

  $('noMatches').hidden = shown > 0;
  const count = $('investigationCount');
  if (count) {
    count.textContent =
      shown === INVESTIGATIONS.length
        ? t('ipo.inv.countAll', {
            n: INVESTIGATIONS.length,
            docs: ctx.manifest.files.filter(f => f.investigation && !f.activity)
              .length,
          })
        : t('ipo.inv.countSome', { shown, n: INVESTIGATIONS.length });
  }
}

/**
 * Three duration buttons, and a select for the topics.
 *
 * Every topic used to be its own pill. There are twenty-two investigations and
 * very nearly as many distinct topics, so the filter row rendered as
 * twenty-five buttons - four lines of them above the list on a laptop, and a
 * wall on a phone. A row of pills is a good control for three or four choices
 * and a bad one for twenty-two; a select is the same capability in one line,
 * with the platform's own keyboard handling and its own long-list behavior.
 */
function buildFilters() {
  const topics = [
    ...new Set(
      INVESTIGATIONS.map(i => INSTRUCTOR_CONTENT[i.id]?.topic).filter(Boolean)
    ),
  ].sort((a, b) => a.localeCompare(b));

  const box = $('resourceFilters');
  box.replaceChildren();
  box.setAttribute('aria-label', t('ipo.filter.label'));

  /** How many investigations a filter would leave showing. */
  const countFor = id => {
    if (id === 'all') return INVESTIGATIONS.length;
    return INVESTIGATIONS.filter(inv => {
      const c = INSTRUCTOR_CONTENT[inv.id];
      if (!c) return false;
      if (id === 'short') return minutesOf(inv.duration) <= 45;
      if (id === 'long') return minutesOf(inv.duration) > 45;
      return c.topic === id;
    }).length;
  };

  // The count is part of the label, so a filter that would show nothing says so
  // before it is pressed rather than after.
  const buttons = [
    { id: 'all', label: n => t('ipo.filter.all', { n }) },
    { id: 'short', label: n => t('ipo.filter.short', { n }) },
    { id: 'long', label: n => t('ipo.filter.long', { n }) },
  ];
  const paint = () => {
    box
      .querySelectorAll('.res-filter')
      .forEach(node =>
        node.setAttribute(
          'aria-pressed',
          String(node.dataset.filter === activeFilter)
        )
      );
    const sel = $('topicFilter');
    if (sel)
      sel.value = buttons.some(b => b.id === activeFilter) ? '' : activeFilter;
  };

  for (const o of buttons) {
    const b = el('button', 'res-filter', o.label(countFor(o.id)));
    b.type = 'button';
    b.dataset.filter = o.id;
    b.setAttribute('aria-pressed', String(activeFilter === o.id));
    b.addEventListener('click', () => {
      activeFilter = o.id;
      paint();
      renderInvestigations();
    });
    box.append(b);
  }

  const wrap = el('div', 'res-topic');
  const label = el('label', 'res-topic-label', t('ipo.filter.topic'));
  label.htmlFor = 'topicFilter';
  const select = el('select', 'res-topic-select');
  select.id = 'topicFilter';
  const any = el(
    'option',
    '',
    t('ipo.filter.anyTopic', { n: INVESTIGATIONS.length })
  );
  any.value = '';
  select.append(any);
  for (const topic of topics) {
    const o = inEnglish(el('option', '', `${topic} (${countFor(topic)})`));
    o.value = topic;
    select.append(o);
  }
  select.addEventListener('change', () => {
    activeFilter = select.value || 'all';
    paint();
    renderInvestigations();
  });
  wrap.append(label, select);
  box.append(wrap);
  paint();
}

// --- The dashboard --------------------------------------------------------------

/**
 * Draw the whole view for a manifest.
 * @param {Object} options - What the view needs from the page
 * @param {Object} options.manifest - The decrypted manifest
 * @param {Function} options.download - Hands one document to the browser
 * @param {Function} options.downloadAll - Hands the ZIP of every document over
 */
export function renderDashboard({ manifest, download, downloadAll }) {
  ctx = { manifest, download, downloadAll };
  buildFilters();
  renderGeneral();
  renderActivities();
  renderInvestigations();

  const search = $('resourceSearch');
  if (search) {
    search.placeholder = t('ipo.search.placeholder');
    if (!search.dataset.wired) {
      search.dataset.wired = 'yes';
      search.addEventListener('input', () => {
        searchTerm = search.value.trim().toLowerCase();
        renderInvestigations();
      });
    }
  }
  $('materialsVersion').textContent = t('ipo.version', {
    version: manifest.version,
    n: manifest.files.length,
    generated: manifest.generated,
  });
}
