// =============================================================================
// "Orbit this body": the dialog
// -----------------------------------------------------------------------------
// Asks for a primary, a type, a mass, an orbit (size, eccentricity, direction,
// the point of the orbit the body starts at, a bearing) and says, before
// anything is placed, what the pair is: whether each pulls the other or only the
// primary does, whether the orbit is one a two-body orbit describes here, and
// what will perturb it. The path drawn on the canvas is the engine's own motion
// for the proposed state (js/launchPreview.js helperPreview), recomputed every
// frame from the live primary, so it is the path Place gives now.
//
// Placing goes through placeBody (the one creation path: undo and the touched
// mark apply), and the precise dialog is a button here that opens with the
// proposed state filled in. The decision about what an orbit means is
// js/orbitHelper.js's, the same one the Shift and sticky snaps use. Loaded on
// first use, never at start-up; placeBody and the precise opener are handed in.
// =============================================================================

import { t, getLocale } from './i18n/index.js';
import { typedNumber } from './answerParse.js';
import { openDialog, closeDialog } from './dialog.js';
import { announce } from './notify.js';
import { SETTINGS, state } from './appState.js';
import { formatNumber } from './format.js';
import { formatTime } from './units.js';
import { ensurePlacementMessages } from './place/messages.js';
import {
  MASS_FIELD,
  PLACEABLE_TYPES,
  TYPE_NAME_KEY,
} from './place/preciseFields.js';
import {
  massChoice,
  chooseMass,
  setRandomMass,
  massFieldText,
} from './place/massChoice.js';
import { primaryChoices, proposalFor } from './launchPreview.js';

const $ = id => document.getElementById(id);
const fid = key => `orbitHelper-${key}`;

/** What the form held last, so reopening it does not lose a near-miss. */
const form = {
  type: null,
  a: 100,
  e: 0,
  ccw: true,
  point: 'periapsis',
  bearing: 0,
};

/** The deps and the primary of the open dialog. */
let deps = null;
let primaryId = null;
/** Redraws the mass field from the chosen mass (set when the fields are built). */
let resyncMass = () => {};

/** A number out of what was typed; NaN when it is not one. */
const num = raw => typedNumber(String(raw ?? ''), getLocale());

const typeLabel = type => t(TYPE_NAME_KEY[type]);

/** One labelled control in the dialog. */
function row(key, labelText, control, hint) {
  const wrap = document.createElement('div');
  wrap.className = 'precise-row';
  const lab = document.createElement('label');
  lab.htmlFor = fid(key);
  lab.textContent = labelText;
  control.id = fid(key);
  wrap.append(lab, control);
  if (hint) {
    const note = document.createElement('p');
    note.className = 'precise-hint';
    note.id = `${fid(key)}-hint`;
    note.textContent = hint;
    control.setAttribute('aria-describedby', note.id);
    wrap.append(note);
  }
  return wrap;
}

const input = (value, mode = 'decimal') => {
  const el = document.createElement('input');
  el.type = 'text';
  el.inputMode = mode;
  el.autocomplete = 'off';
  el.className = 'precise-input';
  el.value = value;
  return el;
};

function select(options, value) {
  const el = document.createElement('select');
  el.className = 'precise-input';
  for (const [v, label] of options) {
    const o = document.createElement('option');
    o.value = v;
    o.textContent = label;
    el.append(o);
  }
  el.value = value;
  return el;
}

/**
 * The request the form describes. `bad` names the fields whose text is not a
 * number (blank eccentricity and bearing mean 0, as the hints say).
 */
function readRequest() {
  const field = (key, blankIs) => {
    const raw = String($(fid(key))?.value ?? '').trim();
    return raw === '' ? blankIs : num(raw);
  };
  const a = field('a', NaN);
  const e = field('e', 0);
  const bearingDeg = field('bearing', 0);
  const bad = [];
  if (Number.isNaN(a)) bad.push('a');
  if (Number.isNaN(e)) bad.push('e');
  if (Number.isNaN(bearingDeg)) bad.push('bearing');
  return {
    primaryId,
    type: $(fid('type'))?.value,
    a,
    e: Number.isNaN(e) ? 0 : e,
    bearing: ((Number.isNaN(bearingDeg) ? 0 : bearingDeg) * Math.PI) / 180,
    ccw: $(fid('ccw'))?.value !== 'cw',
    point: $(fid('point'))?.value,
    bad,
  };
}

/** What a screen reader hears: said again only when this text changes. */
let lastSpoken = '';

/** Say what the pair is, or why there is no orbit; keep the canvas in step. */
function refresh() {
  const status = $(fid('status'));
  const placeBtn = $(fid('place'));
  const preciseBtn = $(fid('precise'));
  if (!status) return;
  const req = readRequest();
  Object.assign(form, {
    type: req.type,
    a: $(fid('a')).value,
    e: $(fid('e')).value,
    ccw: req.ccw,
    point: req.point,
    bearing: $(fid('bearing')).value,
  });
  $(fid('point')).disabled = !(req.e > 0);
  const got = proposalFor(req);
  const lines = [];
  const spoken = [];
  let offered = false;
  for (const key of ['a', 'e', 'bearing']) {
    const el = $(fid(key));
    el?.setAttribute('aria-invalid', String(req.bad.includes(key)));
  }
  if (req.bad.length) {
    const names = req.bad.map(k => t(`place.helper.field.${k}`)).join(', ');
    lines.push(t('place.helper.badNumber', { fields: names }));
    spoken.push(lines[0]);
  } else if (!got) {
    lines.push(t('place.helper.noPrimary'));
    spoken.push(lines[0]);
  } else {
    const p = got.proposal;
    const vars = { ...p.reasonVars, type: typeLabel(req.type).toLowerCase() };
    if (!p.offered) {
      if (p.reason === 'none') lines.push(t('place.helper.none', vars));
      else if (p.reason === 'softened')
        lines.push(
          t('place.helper.softened', {
            ...vars,
            periapsis: formatNumber(p.reasonVars.periapsis),
            softening: formatNumber(p.reasonVars.softening),
          })
        );
      else if (p.reason === 'mond') lines.push(t('place.helper.mond'));
      else lines.push(t('place.helper.input'));
    } else {
      offered = true;
      lines.push(
        p.pairClass === 'mutual'
          ? t('place.helper.class.mutual')
          : t('place.helper.class.oneway', { primary: p.primaryName })
      );
      for (const label of p.labels)
        lines.push(
          label.code === 'halo'
            ? t('place.preview.label.halo')
            : t('place.preview.label.perturbed', { primary: p.primaryName })
        );
      lines.push(
        t('place.helper.speed', {
          speed: formatNumber(Math.hypot(p.relVel.x, p.relVel.y)),
          primary: p.primaryName,
          period: p.elements?.bound ? formatTime(p.elements.period) : '—',
        })
      );
    }
  }
  if (got && !req.bad.length) {
    const p = got.proposal;
    // Said on a change of class, reason or label, not on each keystroke.
    spoken.length = 0;
    if (!p.offered) spoken.push(lines[0]);
    else {
      spoken.push(lines[0]);
      for (const label of p.labels)
        spoken.push(
          label.code === 'halo'
            ? t('place.preview.label.halo')
            : t('place.preview.label.perturbed', { primary: p.primaryName })
        );
      const by = p.labels.find(l => l.code === 'perturbed')?.by;
      if (by) {
        const line = t('place.helper.perturber', { by });
        lines.push(line);
        spoken.push(line);
      }
    }
  }
  const say = spoken.join(' ');
  if (say !== lastSpoken) {
    lastSpoken = say;
    const live = $(fid('live'));
    if (live) live.textContent = say;
  }
  status.textContent = '';
  for (const line of lines) {
    const para = document.createElement('p');
    para.textContent = line;
    status.append(para);
  }
  placeBtn.disabled = !offered || req.bad.length > 0;
  preciseBtn.disabled = placeBtn.disabled;
  // The canvas draws the proposal while the dialog is open.
  state.orbit_helper.request = offered && !req.bad.length ? req : null;
}

/** Put the proposed state in the world through placeBody. */
function place() {
  const req = readRequest();
  const got = proposalFor(req);
  if (!got?.proposal.offered) return;
  const p = got.proposal;
  const mass = massChoice(req.type);
  // The mass the form showed is the mass used (placeBody takes the chosen one).
  const obj = deps.placeBody(p.pos, p.vel, req.type);
  if (!obj) return;
  announce(
    t('place.helper.placed', {
      type: typeLabel(req.type).toLowerCase(),
      mass: `${formatNumber(mass.value)} ${t(`place.precise.mass.${MASS_FIELD[req.type].unit}`)}`,
      primary: p.primaryName,
    })
  );
  resyncMass();
  refresh();
}

function build() {
  const panel = document.createElement('div');
  panel.id = 'orbitHelperDialog';
  panel.className = 'modal-panel precise-dialog hidden';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-labelledby', fid('title'));
  panel.hidden = true;
  const h = document.createElement('h2');
  h.id = fid('title');
  h.textContent = t('place.helper.title');
  const intro = document.createElement('p');
  intro.className = 'precise-intro';
  intro.textContent = t('place.helper.intro');
  const fields = document.createElement('div');
  fields.id = fid('fields');
  const status = document.createElement('div');
  status.id = fid('status');
  status.className = 'precise-status';
  // Looked at, not read out on every keystroke: the live region beside it
  // carries the sentences that matter when they change.
  const live = document.createElement('div');
  live.id = fid('live');
  live.className = 'visually-hidden';
  live.setAttribute('role', 'status');
  live.setAttribute('aria-live', 'polite');
  const actions = document.createElement('div');
  actions.className = 'precise-actions';
  const mk = (key, text, primary) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.id = fid(key);
    b.className = `ui-button${primary ? ' is-primary' : ''}`;
    b.textContent = text;
    return b;
  };
  actions.append(
    mk('place', t('place.helper.place'), true),
    mk('precise', t('place.helper.precise')),
    mk('close', t('place.helper.close'))
  );
  panel.append(h, intro, fields, status, live, actions);
  document.body.append(panel);
  return panel;
}

/** Fill the fields for the current primary and form. */
function renderFields() {
  const host = $(fid('fields'));
  host.textContent = '';
  const choices = primaryChoices();
  const primary = select(
    choices.map((b, i) => [
      String(i),
      `${b.name || b.kind} (${t(TYPE_NAME_KEY[nameType(b)] || 'objectName.star')})`,
    ]),
    String(
      Math.max(
        0,
        choices.findIndex(b => b.id === primaryId)
      )
    )
  );
  const type = select(
    PLACEABLE_TYPES.map(k => [k, typeLabel(k)]),
    form.type
  );
  const mass = input('');
  const random = document.createElement('input');
  random.type = 'checkbox';
  const randomRow = document.createElement('div');
  randomRow.className = 'precise-row';
  const randomLabel = document.createElement('label');
  randomLabel.textContent = ` ${t('place.mass.random')}`;
  random.id = fid('random');
  randomLabel.htmlFor = random.id;
  randomRow.append(random, randomLabel);
  resyncMass = () => syncMass();
  const syncMass = () => {
    const c = massChoice(type.value);
    random.checked = c.random;
    mass.readOnly = c.random;
    if (document.activeElement !== mass) mass.value = massFieldText(c.value, 4);
  };
  const size = input(String(form.a));
  const ecc = input(String(form.e));
  const dir = select(
    [
      ['ccw', t('place.helper.ccw')],
      ['cw', t('place.helper.cw')],
    ],
    form.ccw ? 'ccw' : 'cw'
  );
  const point = select(
    [
      ['periapsis', t('place.helper.periapsis')],
      ['apoapsis', t('place.helper.apoapsis')],
    ],
    form.point
  );
  const bearing = input(String(form.bearing));
  const sizeRow = row(
    'a',
    t('place.helper.size', { unit: t('place.precise.unit.length') }),
    size
  );
  host.append(
    row('primary', t('place.helper.primary'), primary),
    row('type', t('place.helper.type'), type),
    row(
      'mass',
      `${t('place.mass.label')} (${t(`place.precise.mass.${MASS_FIELD[type.value].unit}`)})`,
      mass
    ),
    randomRow,
    sizeRow,
    row('e', t('place.helper.e'), ecc),
    row('ccw', t('place.helper.direction'), dir),
    row('point', t('place.helper.point'), point),
    row('bearing', t('place.helper.bearing'), bearing)
  );
  syncMass();
  primary.addEventListener('change', () => {
    primaryId = choices[primary.selectedIndex]?.id ?? primaryId;
    refresh();
  });
  type.addEventListener('change', () => {
    form.type = type.value;
    renderFields();
    // The rebuild replaced the select the reader was on: put focus back.
    $(fid('type'))?.focus();
    refresh();
  });
  mass.addEventListener('change', () => {
    const v = num(mass.value);
    if (!chooseMass(type.value, v)) {
      const spec = MASS_FIELD[type.value];
      announce(t('place.mass.invalid', { min: spec.min, max: spec.max }));
    }
    syncMass();
    refresh();
  });
  random.addEventListener('change', () => {
    setRandomMass(type.value, random.checked);
    syncMass();
    refresh();
  });
  for (const el of [size, ecc, dir, point, bearing])
    el.addEventListener('input', refresh);
  for (const el of [dir, point]) el.addEventListener('change', refresh);
}

/** The type key a body would be placed as (for its label in the list). */
function nameType(b) {
  return (
    {
      StarObject: 'Star',
      Planet: 'Planet',
      GasGiant: 'GasGiant',
      Asteroid: 'Asteroid',
      NeutronStar: 'NeutronStar',
      WhiteDwarf: 'WhiteDwarf',
      BlackHole: 'BlackHole',
    }[b.kind] || 'Star'
  );
}

/**
 * Open the Orbit helper.
 *
 * @param {object} args
 * @param {Function} args.placeBody - js/placement.js's placeBody
 * @param {Function} args.openPrecise - Opens the precise dialog, given
 *   {type, x, y, vx, vy, mass} to fill in and a trigger
 * @param {*} [args.bodyId] - The primary to start from (the selected body)
 * @param {HTMLElement} [args.trigger] - What gets focus back
 */
export async function openOrbitHelper({
  placeBody,
  openPrecise,
  bodyId,
  trigger,
} = {}) {
  await ensurePlacementMessages().catch(() => {});
  deps = { placeBody, openPrecise };
  const choices = primaryChoices();
  if (choices.length === 0) {
    announce(t('place.helper.noPrimary'));
    return;
  }
  primaryId = choices.some(b => b.id === bodyId)
    ? bodyId
    : [...choices].sort((x, y) => y.mass - x.mass)[0].id;
  form.type ??= PLACEABLE_TYPES.includes(SETTINGS.input_object_type)
    ? SETTINGS.input_object_type
    : 'Planet';

  let panel = $('orbitHelperDialog');
  if (!panel) {
    panel = build();
    $(fid('place')).addEventListener('click', place);
    $(fid('close')).addEventListener('click', () =>
      closeDialog(panel, 'close')
    );
    $(fid('precise')).addEventListener('click', () => {
      const req = readRequest();
      const got = proposalFor(req);
      if (!got?.proposal.offered) return;
      const p = got.proposal;
      closeDialog(panel, 'close', { returnFocus: false });
      deps.openPrecise(
        {
          type: req.type,
          x: p.pos.x,
          y: p.pos.y,
          vx: p.vel.x,
          vy: p.vel.y,
          mass: massChoice(req.type).value,
        },
        trigger
      );
    });
    panel.addEventListener('keydown', event => {
      if (event.key === 'Enter' && event.target?.tagName === 'INPUT')
        event.preventDefault();
    });
  }
  renderFields();
  openDialog(panel, {
    trigger,
    initialFocus: `#${fid('primary')}`,
    onClose: () => {
      state.orbit_helper.request = null;
    },
  });
  refresh();
}
