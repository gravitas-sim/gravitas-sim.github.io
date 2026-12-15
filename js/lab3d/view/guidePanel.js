// =============================================================================
// Guided investigations in the 3-D lab: the runner
// -----------------------------------------------------------------------------
// Loaded when a reader presses "Guided investigations", or with
// ?guide=<id>[&path=advanced]. The investigations are data
// (js/lab3d/guides/curriculum.js); this draws one step at a time (read, do,
// answer, choose, explain) and checks it against the lab through the page's labApi
// (js/lab3dLab.js). Progress is kept in this browser per guide and path, and
// the report is a file: the same answers make the same bytes (reportOf below).
// =============================================================================

import {
  CURRICULUM_VERSION,
  GUIDES,
  TARGETS,
  ANSWERS,
  applyEdits,
  context,
  correctOption,
  evaluateCheck,
  modeProblem,
  record,
  stepMode,
} from '../guides/curriculum.js';
import {
  answerMatches,
  parseAnswer,
  stepsOn,
} from '../../observatory/guides/core.js';
import { EN_LAB3DGUIDES } from '../../i18n/en.lab3dGuides.js';
import { put, readJson } from '../../storage/local.js';
import { KEY_LAB3D_GUIDE_PREFIX } from '../../names.js';

export const REPORT_FORMAT = 'gravitas.lab3d-guide-report';
export const REPORT_VERSION = 1;
// Spanish arrives with a reader who has it chosen (loadLanguage), not with
// the panel: an English reader never downloads it.
const CATALOGS = { en: EN_LAB3DGUIDES, es: {} };
const loadSpanish = async () => {
  if (!Object.keys(CATALOGS.es).length)
    CATALOGS.es = (await import('../../i18n/es.lab3dGuides.js')).ES_LAB3DGUIDES;
};
const STORE = KEY_LAB3D_GUIDE_PREFIX;

/** The report a reader hands in: plain data, in a fixed order, no clock. */
export function reportOf(
  guide,
  path,
  progress,
  { name = '', locale = 'en' } = {}
) {
  const steps = stepsOn(guide, path).map(s => {
    const a = progress.answers[s.id] ?? {};
    const row = { step: s.id, kind: s.kind };
    if (s.kind === 'answer') {
      row.typed = a.typed ?? null;
      row.passed = Boolean(a.passed);
      row.shown = Boolean(a.shown);
      if (a.passed || a.shown) row.expected = a.expected ?? null;
    } else if (s.kind === 'choose') {
      row.choice = a.choice ?? null;
      row.prediction = s.correct === null;
      if (s.correct !== null) row.passed = Boolean(a.passed);
    } else if (s.kind === 'explain') {
      // A written reflection: recorded, never marked (`passed` is only that it
      // reached its length).
      row.typed = a.typed ?? null;
      row.passed = Boolean(a.passed);
    } else if (s.kind === 'do') {
      row.passed = Boolean(a.passed);
      if (s.record && progress.records[s.id]) {
        const r = progress.records[s.id];
        row.recorded = { system: r.system, t: r.t };
      }
    }
    // A step that answers an earlier prediction carries what was chosen there.
    if (s.answers) row.predicted = progress.answers[s.answers]?.choice ?? null;
    return row;
  });
  // Answers under ids the guide no longer has, one fixed shape each, with its
  // `retired` entry.
  const old = { ...progress.earlier, ...progress.answers };
  const earlier = Object.keys(old)
    .filter(id => !guide.steps.some(s => s.id === id))
    .sort()
    .map(id => {
      const { typed, choice, passed } = old[id] ?? {};
      const r = Object.hasOwn(guide.retired ?? {}, id) ? guide.retired[id] : {};
      return {
        step: id,
        kind: 'earlier',
        typed: typed ?? null,
        choice: choice ?? null,
        passed: Boolean(passed),
        to: r.to ?? null,
        release: r.release ?? null,
        was: r.was ?? null,
      };
    });
  return {
    format: REPORT_FORMAT,
    formatVersion: REPORT_VERSION,
    curriculum: CURRICULUM_VERSION,
    guide: guide.id,
    path,
    locale,
    name,
    steps,
    ...(earlier.length ? { earlier } : {}),
  };
}

/**
 * A saved record as this version reads it: answers, records and place when it
 * is of this major curriculum version (a minor version only adds or retires
 * steps, and an answer under an id the guide has retired stays in `answers`,
 * where reportOf lists it); another major version is kept as `earlier` and
 * not read as answers.
 */
export function readProgress(saved, revive = r => r) {
  if (
    saved &&
    String(saved.curriculum).split('.')[0] === CURRICULUM_VERSION.split('.')[0]
  ) {
    const records = {};
    for (const [k, r] of Object.entries(saved.records || {}))
      records[k] = revive(r);
    return {
      answers: saved.answers || {},
      records,
      at: saved.at || 0,
      earlier: saved.earlier,
    };
  }
  return {
    answers: {},
    records: {},
    at: 0,
    earlier: saved && { ...saved.earlier, ...saved.answers },
  };
}

const serialize = r =>
  r && {
    ...r,
    m: [...r.m],
    x: [...r.x],
    v: [...r.v],
    alive: [...r.alive],
  };
const revive = r =>
  r && {
    ...r,
    m: Float64Array.from(r.m),
    x: Float64Array.from(r.x),
    v: Float64Array.from(r.v),
    alive: Uint8Array.from(r.alive),
  };

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === null || v === false) continue;
    if (k === 'text') node.textContent = v;
    else node.setAttribute(k, v === true ? '' : v);
  }
  for (const c of children.flat())
    if (c !== null && c !== undefined && c !== false) node.append(c);
  return node;
}

/** A button, the way every control of the panel is made. */
const btn = attrs =>
  el('button', { type: 'button', class: 'ui-button', ...attrs });

/**
 * @param {HTMLElement} root - The page's guide section (#l3-guide)
 * @param {object} lab - The page's labApi
 */
export function createGuidePanel(root, lab) {
  const tr = (id, vars) => {
    const lang = lab.language();
    const entry = CATALOGS[lang]?.[id] ?? CATALOGS.en[id];
    if (entry === undefined) return id;
    return vars
      ? entry.replace(/\{(\w+)\}/g, (w, n) =>
          Object.hasOwn(vars, n) ? String(vars[n]) : w
        )
      : entry;
  };
  const words = (g, s, part) => tr(`gd.${g.id}.${s.id}.${part}`);

  lab.addSystems(
    Object.entries(TARGETS)
      .filter(([, t]) => t.make)
      .map(([id, t]) => ({
        id,
        make: t.make,
        label: () => tr(`gd.target.${id}`),
      }))
  );

  let guide = null;
  let path = 'intro';
  let steps = [];
  let at = 0;
  let progress = null;

  const key = () => `${STORE}${guide.id}_${path}`;
  const load = () => {
    try {
      return readProgress(readJson(key()), revive);
    } catch {
      /* storage unavailable or damaged: start afresh */
    }
    return readProgress(null);
  };
  const save = () => {
    try {
      const records = {};
      for (const [k, r] of Object.entries(progress.records))
        records[k] = serialize(r);
      put(
        key(),
        JSON.stringify({
          curriculum: CURRICULUM_VERSION,
          answers: progress.answers,
          records,
          at,
          earlier: progress.earlier,
        }),
        'progress'
      );
    } catch {
      /* progress will not survive a reload; the guide still works */
    }
  };
  const ctx = () => context(lab, progress.records);
  const answerOf = s => progress.answers[s.id] ?? (progress.answers[s.id] = {});

  // --- The chooser --------------------------------------------------------------

  function chooser() {
    guide = null;
    root.dataset.holds = 'false';
    root.hidden = false;
    root.replaceChildren(
      el(
        'div',
        {},
        el('h2', { id: 'l3-guide-h', tabindex: '-1', text: tr('g3.heading') }),
        el('p', { text: tr('g3.intro') }),
        el(
          'ul',
          {},
          GUIDES.map(g =>
            el(
              'li',
              {},
              el('h3', { text: tr(`gd.${g.id}.title`) }),
              el('p', { text: tr(`gd.${g.id}.summary`) }),
              el('p', {
                class: 'ui-note',
                text: tr('g3.meta', {
                  intro: g.minutes.intro,
                  advanced: g.minutes.advanced,
                }),
              }),
              btn({
                'data-guide': g.id,
                'data-path': 'intro',
                text: tr('g3.startIntro'),
              }),
              ' ',
              btn({
                'data-guide': g.id,
                'data-path': 'advanced',
                text: tr('g3.startAdvanced'),
              })
            )
          )
        )
      )
    );
    root.querySelector('h2').focus();
  }

  root.addEventListener('click', e => {
    const b = e.target.closest('button[data-guide]');
    if (b) begin(b.dataset.guide, b.dataset.path);
  });

  // --- A guide ----------------------------------------------------------------------

  async function begin(id, p) {
    guide = GUIDES.find(g => g.id === id);
    if (!guide) return chooser();
    path = p === 'advanced' ? 'advanced' : 'intro';
    steps = stepsOn(guide, path);
    progress = load();
    at = Math.min(progress.at, steps.length - 1);
    const url = new URL(location.href);
    url.searchParams.set('guide', guide.id);
    url.searchParams.set('path', path);
    url.searchParams.delete('system');
    history.replaceState(null, '', url);
    // The system the current step works on, or the guide's first.
    const opener =
      steps
        .slice(0, at + 1)
        .reverse()
        .find(s => s.go?.open) ?? steps.find(s => s.go?.open);
    if (opener)
      await lab.open(opener.go.open, {
        ...TARGETS[opener.go.open],
        mode: stepMode(guide, opener),
      });
    draw(true);
  }

  /** Set the lab's controls a step names, with bodies by id. */
  function apply(set = {}) {
    const ids = lab.read().ids;
    const index = v => String(ids.indexOf(v));
    for (const [name, value] of Object.entries(set)) {
      let v = value;
      if (['a', 'b', 'v', 'follow'].includes(name)) v = index(value);
      if (name === 'frame' && value.startsWith('body:'))
        v = `body:${index(value.slice(5))}`;
      // The instrument first, so its body selectors exist when they are set.
      lab.set(name, v);
    }
  }

  async function go(s) {
    const mode = stepMode(guide, s);
    // A system a step opens is opened in the step's run mode, in the system's
    // own axes; a step with no system of its own is switched to its mode.
    if (
      s.go?.open &&
      (lab.read().system !== s.go.open || lab.mode() !== mode)
    ) {
      await lab.open(s.go.open, { ...TARGETS[s.go.open], mode });
      lab.set('plane', 'system');
    } else if (s.kind !== 'read' && lab.mode() !== mode)
      await lab.setMode(mode);
    if (s.go?.panel) await lab.openOrbit();
    if (s.go?.observer) lab.setObserver(s.go.observer.az, s.go.observer.el);
    const set = { ...(s.go?.set || {}) };
    if (set.tool) {
      apply({ tool: set.tool });
      delete set.tool;
    }
    apply(set);
    if (s.go?.edit) await applyEdits(lab, s.go.edit);
    if (s.go?.pause) lab.play(false);
    if (s.go?.play) lab.play(true);
    draw();
  }

  const status = s => {
    const a = progress.answers[s.id];
    if (!a) return 'open';
    if (a.shown) return 'shown';
    if (a.passed) return s.kind === 'explain' ? 'recorded' : 'passed';
    if (a.choice && s.kind === 'choose' && s.correct === null)
      return 'recorded';
    return 'tried';
  };

  /** Say whether the step shown holds an answer back (see describe.js). */
  const setHolds = (on = true) => {
    const s = steps[at];
    root.dataset.holds = String(
      on &&
        Boolean(guide) &&
        (s.holds === true ||
          (s.kind === 'answer' && !/passed|shown/.test(status(s))))
    );
  };

  function draw(focus = false) {
    if (!guide) return;
    const s = steps[at];
    root.hidden = false;
    // While a step asks for a reading or an estimate its answer is held: "Describe
    // the view" leaves the orbit numbers out (js/lab3d/view/describe.js).
    setHolds();
    const prior = s.answers && steps.find(q => q.id === s.answers);
    const list = el(
      'ol',
      { 'aria-label': tr('g3.progress') },
      steps.map((q, n) =>
        el(
          'li',
          {
            'data-status': status(q),
            'aria-current': n === at ? 'step' : null,
          },
          btn({
            class: 'ui-link',
            'data-at': String(n),
            text: `${words(guide, q, 'title')} (${tr(`g3.status.${status(q)}`)})`,
          })
        )
      )
    );
    const body = el(
      'div',
      {},
      el('p', {
        class: 'ui-note',
        text: tr('g3.where', {
          guide: tr(`gd.${guide.id}.title`),
          n: at + 1,
          of: steps.length,
          path: tr(`g3.path.${path}`),
        }),
      }),
      el('h2', {
        id: 'l3-guide-h',
        tabindex: '-1',
        text: words(guide, s, 'title'),
      }),
      el('p', { text: words(guide, s, 'text') }),
      // A read step may point at another investigation: a plain link, which
      // opens it on its introductory path.
      s.to
        ? el(
            'p',
            {},
            el('a', {
              class: 'ui-link',
              id: 'l3-guide-to',
              href: `?guide=${s.to}&path=intro`,
              text: tr('g3.pointer', { guide: tr(`gd.${s.to}.title`) }),
            })
          )
        : null,
      prior
        ? el('p', {
            class: 'ui-note',
            id: 'l3-guide-prior',
            text: progress.answers[prior.id]?.choice
              ? tr('g3.yours', {
                  choice: words(
                    guide,
                    prior,
                    `opt.${progress.answers[prior.id].choice}`
                  ),
                })
              : tr('g3.noPrediction'),
          })
        : null,
      s.kind === 'read' || s.kind === 'explain'
        ? null
        : el('p', {
            class: 'ui-note',
            id: 'l3-guide-mode',
            text: tr('g3.modeLine', {
              mode: tr(`g3.mode.${stepMode(guide, s)}`),
            }),
          }),
      stepControls(s),
      el('p', {
        class: 'ui-note',
        id: 'l3-guide-say',
        role: 'status',
        'aria-live': 'polite',
      }),
      el(
        'p',
        {},
        btn({
          id: 'l3-guide-back',
          disabled: at === 0 ? true : null,
          text: tr('g3.back'),
        }),
        ' ',
        at < steps.length - 1
          ? btn({
              class: 'ui-button is-primary',
              id: 'l3-guide-next',
              text: tr('g3.next'),
            })
          : btn({
              class: 'ui-button is-primary',
              id: 'l3-guide-finish',
              text: tr('g3.finish'),
            }),
        ' ',
        btn({
          id: 'l3-guide-list',
          text: tr('g3.all'),
        })
      )
    );
    // The steps, folded away: beside the view the panel has room for one step.
    const done = steps.filter(q =>
      ['passed', 'shown', 'recorded'].includes(status(q))
    ).length;
    root.replaceChildren(
      body,
      el(
        'nav',
        { 'aria-label': tr('g3.progress') },
        el(
          'details',
          {},
          el('summary', {
            text: tr('g3.stepsDone', { done, of: steps.length }),
          }),
          list
        )
      )
    );
    wire(s);
    refresh();
    if (focus) root.querySelector('h2').focus();
  }

  function stepControls(s) {
    if (s.kind === 'do')
      return el(
        'p',
        {},
        s.go
          ? btn({
              id: 'l3-guide-do',
              text: tr('g3.do'),
            })
          : null,
        s.record ? ' ' : null,
        s.record
          ? btn({
              id: 'l3-guide-keep',
              text: tr('g3.keep'),
            })
          : null
      );
    if (s.kind === 'answer') {
      const a = progress.answers[s.id] ?? {};
      return el(
        'p',
        {},
        el('label', {
          for: 'l3-guide-input',
          text: tr(`g3.unit.${s.expect.unit}`),
        }),
        ' ',
        el('input', {
          id: 'l3-guide-input',
          class: 'ui-input is-inline',
          type: 'text',
          inputmode: 'decimal',
          autocomplete: 'off',
          value: a.typed ?? '',
        }),
        ' ',
        btn({
          id: 'l3-guide-check',
          text: tr('g3.check'),
        }),
        ' ',
        btn({
          id: 'l3-guide-reveal',
          hidden: !(a.typed && !a.passed) ? true : null,
          text: tr('g3.reveal'),
        })
      );
    }
    if (s.kind === 'explain')
      return el(
        'p',
        {},
        el('label', {
          for: 'l3-guide-text',
          text: tr('g3.explain', { n: s.minWords }),
        }),
        el('textarea', {
          id: 'l3-guide-text',
          class: 'ui-textarea',
          rows: 6,
          autocomplete: 'off',
          text: progress.answers[s.id]?.typed ?? '',
        }),
        ' ',
        btn({ id: 'l3-guide-save-text', text: tr('g3.saveText') })
      );
    if (s.kind === 'choose') {
      const a = progress.answers[s.id] ?? {};
      return el(
        'fieldset',
        {},
        el('legend', {
          text: tr(s.correct === null ? 'g3.predict' : 'g3.choose'),
        }),
        s.options.map(o =>
          el(
            'label',
            { class: 'ui-choice is-block' },
            el('input', {
              type: 'radio',
              name: 'l3-guide-choice',
              value: o,
              checked: a.choice === o ? true : null,
            }),
            ' ',
            words(guide, s, `opt.${o}`)
          )
        ),
        btn({
          id: 'l3-guide-choose',
          text: tr(s.correct === null ? 'g3.record' : 'g3.check'),
        })
      );
    }
    return null;
  }

  const say = text => {
    const out = root.querySelector('#l3-guide-say');
    if (out && out.textContent !== text) out.textContent = text;
  };

  function wire(s) {
    const $ = id => root.querySelector(`#${id}`);
    $('l3-guide-back')?.addEventListener('click', () => move(at - 1));
    $('l3-guide-next')?.addEventListener('click', () => move(at + 1));
    $('l3-guide-list')?.addEventListener('click', chooser);
    $('l3-guide-finish')?.addEventListener('click', report);
    for (const b of root.querySelectorAll('button[data-at]'))
      b.addEventListener('click', () => move(Number(b.dataset.at)));
    $('l3-guide-do')?.addEventListener('click', () => go(s));
    $('l3-guide-keep')?.addEventListener('click', () => {
      progress.records[s.id] = record(lab);
      save();
      refresh(true);
    });
    $('l3-guide-check')?.addEventListener('click', () => checkAnswer(s));
    $('l3-guide-save-text')?.addEventListener('click', () => {
      const n = saveText(s);
      say(
        tr(n >= s.minWords ? 'g3.explainSaved' : 'g3.explainShort', {
          n: s.minWords,
          have: n,
        })
      );
    });
    $('l3-guide-text')?.addEventListener('change', () => saveText(s));
    $('l3-guide-input')?.addEventListener('keydown', e => {
      if (e.key === 'Enter') checkAnswer(s);
    });
    $('l3-guide-reveal')?.addEventListener('click', () => {
      const expected = ANSWERS[s.expect.answer](ctx());
      if (expected === null) return say(tr('g3.missing'));
      Object.assign(answerOf(s), { shown: true, expected });
      save();
      setHolds();
      say(tr('g3.revealed', { value: formatted(expected) }));
    });
    $('l3-guide-choose')?.addEventListener('click', () => {
      const picked = root.querySelector(
        'input[name="l3-guide-choice"]:checked'
      )?.value;
      if (!picked) return say(tr('g3.pick'));
      const a = answerOf(s);
      a.choice = picked;
      if (s.correct === null) {
        save();
        return say(tr('g3.recorded'));
      }
      const wrong = modeProblem(guide, s, lab.mode());
      if (wrong) return say(tr(`g3.mode.${wrong}`));
      const right = correctOption(s, ctx());
      if (right === null) return say(tr('g3.missing'));
      a.passed = picked === right;
      save();
      // A wrong turn may have its own message (`no.<option>`), else the step's.
      const own = `gd.${guide.id}.${s.id}.no.${picked}`;
      say(
        a.passed
          ? words(guide, s, 'ok')
          : tr(own) !== own
            ? tr(own)
            : words(guide, s, 'no')
      );
    });
  }

  /** Keep what is in the reflection box; its length in words. */
  function saveText(s) {
    const box = root.querySelector('#l3-guide-text');
    if (!box) return 0;
    const typed = box.value;
    const n = typed.split(/\s+/).filter(Boolean).length;
    Object.assign(answerOf(s), { typed, passed: n >= s.minWords });
    save();
    return n;
  }

  const formatted = v => {
    const r =
      Math.abs(v) >= 1e-3 || v === 0
        ? Number(v.toPrecision(4))
        : Number(v.toPrecision(3));
    return lab.language() === 'es' ? String(r).replace('.', ',') : String(r);
  };

  function checkAnswer(s) {
    const input = root.querySelector('#l3-guide-input');
    const typed = input.value;
    const value = parseAnswer(typed);
    const a = answerOf(s);
    a.typed = typed;
    if (value === null) {
      save();
      return say(tr('g3.notNumber'));
    }
    const wrong = modeProblem(guide, s, lab.mode());
    if (wrong) {
      save();
      return say(tr(`g3.mode.${wrong}`));
    }
    const expected = ANSWERS[s.expect.answer](ctx());
    if (expected === null) {
      save();
      return say(tr('g3.missing'));
    }
    a.passed = answerMatches(value, expected, s.expect.tolerance);
    if (a.passed) a.expected = expected;
    save();
    say(words(guide, s, a.passed ? 'ok' : 'no'));
    root.querySelector('#l3-guide-reveal').hidden = a.passed;
    setHolds();
  }

  /** Re-check a do step against the lab; the page calls this as it changes. */
  function refresh(announce = false, changed = false) {
    if (!guide) return;
    const s = steps[at];
    if (s.kind !== 'do') return;
    const was = Boolean(progress.answers[s.id]?.passed);
    const wrong = modeProblem(guide, s, lab.mode());
    if (wrong) return say(tr(`g3.mode.${wrong}`));
    const ok = evaluateCheck(s.check, ctx(), s);
    if (ok && !was) {
      answerOf(s).passed = true;
      save();
      // The progress list says so too.
      const item = root.querySelector(`button[data-at="${at}"]`);
      if (item) {
        item.textContent = `${words(guide, s, 'title')} (${tr('g3.status.passed')})`;
        item.parentElement.dataset.status = 'passed';
      }
    }
    if (ok) say(words(guide, s, 'ok'));
    else if (changed && s.check.any && !was) say(words(guide, s, 'no'));
    else if (announce || !was)
      say(
        tr(
          s.record && !progress.records[s.id] ? 'g3.keepWaiting' : 'g3.waiting'
        )
      );
  }
  lab.onChange(() => refresh(false, true));

  function move(n) {
    if (steps[at].kind === 'explain') saveText(steps[at]);
    at = Math.max(0, Math.min(steps.length - 1, n));
    save();
    draw(true);
  }

  function report() {
    const name = root.querySelector('#l3-guide-name')?.value ?? '';
    setHolds(false);
    const data = reportOf(guide, path, progress, {
      name,
      locale: lab.language(),
    });
    // A reflection is recorded and never marked, so it is in neither count.
    const marked = data.steps.filter(r => r.kind !== 'explain');
    const passed = marked.filter(r => r.passed).length;
    const graded = marked.filter(
      r => r.kind !== 'read' && !r.prediction
    ).length;
    root.replaceChildren(
      el(
        'div',
        {},
        el('h2', { id: 'l3-guide-h', tabindex: '-1', text: tr('g3.report') }),
        el('p', { text: tr('g3.reportSummary', { passed, graded }) }),
        el(
          'p',
          {},
          el('label', { for: 'l3-guide-name', text: tr('g3.name') }),
          ' ',
          el('input', {
            id: 'l3-guide-name',
            class: 'ui-input is-inline',
            type: 'text',
            autocomplete: 'name',
            value: name,
          })
        ),
        el(
          'ol',
          {},
          data.steps
            .filter(r => r.kind !== 'read')
            .map(r => {
              const s = steps.find(q => q.id === r.step);
              const what =
                r.kind === 'answer' || r.kind === 'explain'
                  ? (r.typed ?? '—')
                  : r.kind === 'choose'
                    ? r.choice
                      ? words(guide, s, `opt.${r.choice}`)
                      : '—'
                    : '';
              const state =
                r.prediction || (r.kind === 'explain' && r.typed)
                  ? tr('g3.status.recorded')
                  : r.shown
                    ? tr('g3.status.shown')
                    : r.passed
                      ? tr('g3.status.passed')
                      : tr('g3.status.open');
              return el('li', {
                text: `${words(guide, s, 'title')}: ${what}${what ? ' — ' : ''}${state}`,
              });
            })
        ),
        // Answers kept under a step this version has replaced, with what it asked.
        data.earlier
          ? el(
              'div',
              {},
              el('h3', { text: tr('g3.earlierHeading') }),
              el(
                'ul',
                {},
                data.earlier.map(r =>
                  el('li', {
                    text: `${r.was?.[lab.language()] ?? r.step}: ${r.typed ?? r.choice ?? '—'} — ${
                      r.to
                        ? tr('g3.earlierTo', {
                            step: tr(`gd.${guide.id}.${r.to}.title`),
                          })
                        : tr('g3.earlierGone')
                    }`,
                  })
                )
              )
            )
          : null,
        el(
          'p',
          {},
          btn({
            class: 'ui-button is-primary',
            id: 'l3-guide-save',
            text: tr('g3.save'),
          }),
          ' ',
          btn({
            id: 'l3-guide-back',
            text: tr('g3.back'),
          }),
          ' ',
          btn({
            id: 'l3-guide-list',
            text: tr('g3.all'),
          })
        )
      )
    );
    root.querySelector('h2').focus();
    root
      .querySelector('#l3-guide-back')
      .addEventListener('click', () => draw(true));
    root.querySelector('#l3-guide-list').addEventListener('click', chooser);
    root.querySelector('#l3-guide-save').addEventListener('click', () => {
      const final = reportOf(guide, path, progress, {
        name: root.querySelector('#l3-guide-name').value.trim().slice(0, 120),
        locale: lab.language(),
      });
      const blob = new Blob([JSON.stringify(final, null, 2) + '\n'], {
        type: 'application/json',
      });
      const a = el('a', {
        href: URL.createObjectURL(blob),
        download: `${guide.id}-${path}.report.json`,
      });
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });
  }

  return {
    /** Have the words of a language ready before the lab switches to it. */
    async loadLanguage(lang) {
      if (lang === 'es') await loadSpanish();
    },
    async show({ id, path: p } = {}) {
      await this.loadLanguage(lab.language());
      if (id) await begin(id, p);
      else chooser();
    },
  };
}
