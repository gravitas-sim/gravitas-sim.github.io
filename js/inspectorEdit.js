// =============================================================================
// Editing a body: typed values with units, staged, checked, applied or dropped
// -----------------------------------------------------------------------------
// The inspector used to change a mass with a range slider that crossed the
// model's kind thresholds without saying so and could not set a position or a
// velocity. This is the form that replaces it (opened from the mass row).
//
//   staged    what is typed is held; the body does not change until Apply.
//             Escape or Cancel drops it. Nothing applies on blur.
//   checked   every value goes through validateEdit (js/place/propertyTable.js:
//             the table the placement dialog shares), in the decimal mark of the
//             language. A refusal names the limit and sits on its own field
//             (aria-invalid, aria-describedby); nothing is clamped.
//   said      a typed mass past a kind threshold says what the body will become
//             before Apply; a body that no other body feels says so; a moving
//             primary is named when the orbit is set about it.
//   drawn     the osculating ellipse of the staged state, dashed and labelled
//             "if applied", beside the current one (js/orbitGeometry.js: the one
//             authority for the curve). Computed when the staging changes.
//   undone    Apply is one entry of the sandbox's Undo stack (js/history.js
//             editBody: an edit, or a change of kind); a delete is another.
//
// The two-body elements form writes into the same position and velocity fields
// (js/orbitHelper.js proposeOrbit, the helper's authority), so the values it
// gives go through the same check as any typed number.
// =============================================================================

import { state } from './appState.js';
import { listeners } from './listeners.js';
import { getLocale, t, registerMessages } from './i18n/index.js';
import { announce } from './notify.js';
import { registerOverlay } from './overlays.js';
import { velocityUnitToMs } from './units.js';
import { formatNumber } from './format.js';
import { twoBodySettings } from './twoBodySettings.js';
import { isGravitySource } from './twoBodyModel.js';
import { orbitGeometry } from './orbitGeometry.js';
import { proposeOrbit } from './orbitHelper.js';
import { primaryOf } from './orbital.js';
import {
  world_to_screen,
  gravitySourcesFor,
  barycenterBodies,
} from './physics.js';
import { SIM_UNITS_PER_AU } from './constants.js';
import { TYPE_KIND } from './place/massChoice.js';
import { TYPE_NAME_KEY } from './place/preciseFields.js';
import {
  validateEdit,
  massRange,
  plainNumber,
  MASS_UNIT_SIM,
  MASS_UNIT_SYMBOL,
} from './propertyTable.js';
import { EN_INSPECTOREDIT } from './i18n/en.inspectorEdit.js';
import { ES_INSPECTOREDIT } from './i18n/es.inspectorEdit.js';

registerMessages('en', EN_INSPECTOREDIT, true);
registerMessages('es', ES_INSPECTOREDIT, true);

// Bound once: free globals are 8-25x slower in Jest's vm context.
const { Math } = globalThis;

const FIELDS = ['mass', 'x', 'y', 'vx', 'vy'];
const ID = key => `bodyEdit-${key}`;
const ERR = key => `bodyEdit-${key}-error`;
const CURRENT_INK = 'rgba(170, 200, 255, 0.6)';
const STAGED_INK = '#ffd27a';

// What one open form holds: the body it is about, the services it was given,
// and the two curves the overlay draws.
let session = null;
let removeOverlay = null;
let listen = null;

const $ = id => document.getElementById(id);

/** A number as a field's text: the locale's decimal mark, no grouping. */
const fieldText = value => {
  const text = String(Number(Number(value).toExponential(8)));
  return getLocale() === 'es' ? text.replace('.', ',') : text;
};

const typeName = type => t(TYPE_NAME_KEY[type] ?? 'objectName.planet');
const massText = (type, sim) => {
  const unit = massRange(type).unit;
  return `${formatNumber(sim / MASS_UNIT_SIM[unit], { sig: 3 })} ${MASS_UNIT_SYMBOL[unit]}`;
};
const kmsPerSim = () => velocityUnitToMs() / 1000;

/** The body's values as the fields show them. */
function currentValues(body, type) {
  const unit = massRange(type).unit;
  return {
    mass: fieldText(body.mass / MASS_UNIT_SIM[unit]),
    x: fieldText(body.pos.x / SIM_UNITS_PER_AU),
    y: fieldText(body.pos.y / SIM_UNITS_PER_AU),
    vx: fieldText(body.vel.x * kmsPerSim()),
    vy: fieldText(body.vel.y * kmsPerSim()),
  };
}

const readFields = () =>
  Object.fromEntries(FIELDS.map(key => [key, $(ID(key))?.value ?? '']));

const verdictFor = type =>
  validateEdit(type, readFields(), {
    locale: getLocale(),
    msPerSimSpeed: velocityUnitToMs(),
  });

/** Put an error on a field, or take it off. */
function setError(key, message) {
  const input = $(ID(key));
  const err = $(ERR(key));
  if (!input || !err) return;
  err.textContent = message || '';
  err.hidden = !message;
  input.setAttribute('aria-invalid', message ? 'true' : 'false');
  if (message) input.setAttribute('aria-describedby', ERR(key));
  else input.removeAttribute('aria-describedby');
}

const fieldLimit = vars => ({
  ...vars,
  min: formatNumber(vars.min, { sig: 4 }),
  max: formatNumber(vars.max, { sig: 4 }),
  limit: formatNumber(vars.limit, { sig: 4 }),
});

const errorText = e => t(e.key, fieldLimit(e.vars));

/** A fake body at the staged state, for the curve and the sources. */
function stagedBody(body, type, verdict) {
  const newType = verdict.kind?.to ?? type;
  return {
    id: body.id,
    kind: TYPE_KIND[newType],
    pos: { ...verdict.pos },
    vel: { ...verdict.vel },
    mass: verdict.mass,
  };
}

function geometryOf(body) {
  barycenterBodies();
  return orbitGeometry(body, gravitySourcesFor(body), twoBodySettings());
}

/** The sentences under the form, from one verdict. */
function sayWhatItDoes(body, type, verdict) {
  const lines = [];
  if (!verdict.ok) return lines;
  const settings = twoBodySettings();
  const newType = verdict.kind?.to ?? type;
  if (verdict.kind) {
    lines.push({
      kind: 'warn',
      text:
        t(`edit.turn.${type}`) +
        ' ' +
        t('edit.turnMasses', {
          now: massText(type, body.mass),
          typed: massText(type, verdict.mass),
          limit: `${formatNumber(verdict.kind.above, { sig: 3 })} ${MASS_UNIT_SYMBOL[verdict.kind.per]}`,
          type: typeName(type).toLowerCase(),
        }),
    });
  }
  const kind = TYPE_KIND[newType];
  if (!isGravitySource({ kind }, settings))
    lines.push({
      kind: 'note',
      text: t(kind === 'Comet' ? 'edit.noPullComet' : 'edit.noPull'),
    });
  const g = session.staged;
  if (g?.ok) {
    const speed = Math.hypot(g.primary.vel?.x ?? 0, g.primary.vel?.y ?? 0);
    lines.push({
      kind: 'preview',
      text: t('edit.preview', {
        primary: g.primary.name || t('inspector.orbit.unnamed'),
        a: formatNumber(g.a / SIM_UNITS_PER_AU, { sig: 3 }),
        e: formatNumber(g.e, { sig: 3 }),
      }),
    });
    if (speed > 1e-9)
      lines.push({
        kind: 'note',
        text: t('edit.primaryMoving', {
          primary: g.primary.name || t('inspector.orbit.unnamed'),
          speed: formatNumber(speed * kmsPerSim(), { sig: 3 }),
        }),
      });
  } else if (g) {
    lines.push({ kind: 'preview', text: t('edit.noOrbit') });
  }
  return lines;
}

/** Restage: check, show errors on touched fields, say what it does, draw. */
function restage(showAll = false) {
  if (!session) return;
  const { body, type } = session;
  const verdict = verdictFor(type);
  for (const key of FIELDS) {
    const hit = verdict.errors.find(e => e.field === key);
    const touched = showAll || session.touched.has(key);
    setError(key, hit && touched ? errorText(hit) : '');
  }
  session.staged = verdict.ok
    ? geometryOf(stagedBody(body, type, verdict))
    : null;
  const box = $('bodyEditSays');
  if (box) {
    const lines = sayWhatItDoes(body, type, verdict);
    box.replaceChildren(
      ...lines.map(line => {
        const p = document.createElement('p');
        p.className = `insp-edit-${line.kind}`;
        p.textContent = line.text;
        return p;
      })
    );
    // Said when it changes, so a keystroke that changes nothing is silent.
    const said = lines
      .filter(l => l.kind !== 'preview')
      .map(l => l.text)
      .join(' ');
    if (said !== session.said) {
      session.said = said;
      if (said) announce(said);
    }
  }
  return verdict;
}

/** The overlay: the current ellipse, and the staged one dashed. */
function drawPreview(ctx) {
  if (!session) return;
  // The inspector closed or was rebuilt under an open form: drop it.
  if (!session.toggle.isConnected || !session.panel.isConnected)
    return close(false);
  const curves = [
    [session.current, false],
    [session.staged, true],
  ];
  ctx.save();
  for (const [g, staged] of curves) {
    if (!g?.ok) continue;
    ctx.setLineDash(staged ? [10, 6] : []);
    ctx.lineWidth = staged ? 2 : 1.5;
    ctx.strokeStyle = staged ? STAGED_INK : CURRENT_INK;
    ctx.beginPath();
    let top = null;
    g.points.forEach((p, i) => {
      const s = world_to_screen(p);
      if (!top || s.y < top.y) top = s;
      if (i) ctx.lineTo(s.x, s.y);
      else ctx.moveTo(s.x, s.y);
    });
    ctx.closePath();
    ctx.stroke();
    if (staged && top) {
      ctx.setLineDash([]);
      ctx.font = 'bold 13px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      ctx.shadowColor = 'rgba(0,0,0,0.6)';
      ctx.shadowBlur = 4;
      ctx.fillStyle = STAGED_INK;
      ctx.fillText(t('edit.ifApplied'), top.x, top.y - 8);
    }
  }
  ctx.restore();
}

function fieldRow(key, labelKey, unit) {
  const row = document.createElement('div');
  row.className = 'insp-edit-row';
  const label = document.createElement('label');
  label.htmlFor = ID(key);
  label.textContent = `${t(labelKey)} (${unit})`;
  const input = document.createElement('input');
  input.type = 'text';
  input.id = ID(key);
  input.name = key;
  input.className = 'insp-edit-input';
  input.setAttribute('inputmode', 'decimal');
  input.setAttribute('autocomplete', 'off');
  input.setAttribute('aria-invalid', 'false');
  const err = document.createElement('p');
  err.id = ERR(key);
  err.className = 'insp-edit-error';
  err.hidden = true;
  row.append(label, input, err);
  return row;
}

/** Write a state into the fields from the elements form. */
function fillFromElements(body, type) {
  const primary = primaryOf(body, gravitySourcesFor(body));
  const note = $('bodyEditElementsNote');
  const say = text => {
    if (note) note.textContent = text;
    if (text) announce(text);
  };
  if (!primary) return say(t('edit.noPrimary'));
  const a = plainNumber($(ID('a'))?.value, getLocale());
  const e = plainNumber($(ID('e'))?.value, getLocale());
  const bearing = plainNumber($(ID('bearing'))?.value, getLocale());
  if (!(a > 0) || !(e >= 0 && e < 1) || !Number.isFinite(bearing))
    return say(t('edit.elementsBad'));
  const massSim = verdictFor(type).mass ?? body.mass;
  const got = proposeOrbit({
    primary: { ...primary, kind: primary.kind },
    type,
    mass: massSim,
    settings: twoBodySettings(),
    a: a * SIM_UNITS_PER_AU,
    e,
    bearing: (bearing * Math.PI) / 180,
    ccw: $(ID('sense'))?.value !== 'cw',
    others: gravitySourcesFor(body),
  });
  if (!got.offered)
    return say(t(`edit.elements.${got.reason}`, got.reasonVars));
  const kms = kmsPerSim();
  const set = (key, v) => {
    $(ID(key)).value = fieldText(v);
    session.touched.add(key);
  };
  set('x', got.pos.x / SIM_UNITS_PER_AU);
  set('y', got.pos.y / SIM_UNITS_PER_AU);
  set('vx', got.vel.x * kms);
  set('vy', got.vel.y * kms);
  say(
    t('edit.elementsFilled', {
      primary: primary.name || t('inspector.orbit.unnamed'),
    })
  );
  restage();
}

function buildPanel(panel, body, type) {
  panel.replaceChildren();
  const form = document.createElement('form');
  form.id = 'bodyEditForm';
  form.noValidate = true;
  form.setAttribute('aria-label', t('edit.title'));
  const range = massRange(type);

  const stateSet = document.createElement('fieldset');
  stateSet.className = 'insp-edit-set';
  const legend = document.createElement('legend');
  legend.textContent = t('edit.legend.state');
  stateSet.append(
    legend,
    fieldRow('mass', 'edit.field.mass', MASS_UNIT_SYMBOL[range.unit]),
    fieldRow('x', 'edit.field.x', 'AU'),
    fieldRow('y', 'edit.field.y', 'AU'),
    fieldRow('vx', 'edit.field.vx', 'km/s'),
    fieldRow('vy', 'edit.field.vy', 'km/s')
  );
  const hint = document.createElement('p');
  hint.className = 'insp-edit-hint';
  hint.textContent = t('edit.hint', {
    min: formatNumber(range.min, { sig: 4 }),
    max: formatNumber(range.max, { sig: 4 }),
    unit: MASS_UNIT_SYMBOL[range.unit],
  });
  stateSet.append(hint);

  const primary = primaryOf(body, gravitySourcesFor(body));
  const orbit = document.createElement('fieldset');
  orbit.className = 'insp-edit-set';
  const og = document.createElement('legend');
  og.textContent = primary
    ? t('edit.legend.orbit', {
        primary: primary.name || t('inspector.orbit.unnamed'),
      })
    : t('edit.legend.orbitNone');
  orbit.append(og);
  if (primary) {
    const row = (key, labelKey, unit) => {
      const r = fieldRow(key, labelKey, unit);
      r.querySelector('.insp-edit-error').remove();
      return r;
    };
    const sense = document.createElement('select');
    sense.id = ID('sense');
    sense.className = 'insp-edit-input';
    for (const [value, key] of [
      ['ccw', 'edit.sense.ccw'],
      ['cw', 'edit.sense.cw'],
    ]) {
      const option = document.createElement('option');
      option.value = value;
      option.textContent = t(key);
      sense.append(option);
    }
    const senseLabel = document.createElement('label');
    senseLabel.htmlFor = ID('sense');
    senseLabel.textContent = t('edit.field.sense');
    const senseRow = document.createElement('div');
    senseRow.className = 'insp-edit-row';
    senseRow.append(senseLabel, sense);
    const fill = document.createElement('button');
    fill.type = 'button';
    fill.className = 'ui-button insp-edit-fill';
    fill.textContent = t('edit.fill');
    const note = document.createElement('p');
    note.id = 'bodyEditElementsNote';
    note.className = 'insp-edit-hint';
    orbit.append(
      row('a', 'edit.field.a', 'AU'),
      row('e', 'edit.field.e', ''),
      row('bearing', 'edit.field.bearing', '°'),
      senseRow,
      fill,
      note
    );
  }

  const says = document.createElement('div');
  says.id = 'bodyEditSays';
  says.className = 'insp-edit-says';

  const buttons = document.createElement('div');
  buttons.className = 'insp-edit-buttons';
  const apply = document.createElement('button');
  apply.type = 'submit';
  apply.id = 'bodyEditApply';
  apply.className = 'ui-button insp-edit-apply';
  apply.textContent = t('edit.apply');
  const cancel = document.createElement('button');
  cancel.type = 'button';
  cancel.id = 'bodyEditCancel';
  cancel.className = 'ui-button';
  cancel.textContent = t('edit.cancel');
  buttons.append(apply, cancel);

  form.append(stateSet, orbit, says, buttons);
  panel.append(form);

  const values = currentValues(body, type);
  for (const key of FIELDS) $(ID(key)).value = values[key];
  if (primary) {
    const g = geometryOf(body);
    $(ID('a')).value = g.ok ? fieldText(g.a / SIM_UNITS_PER_AU) : '';
    $(ID('e')).value = g.ok ? fieldText(g.e) : '0';
    const bearing =
      (Math.atan2(body.pos.y - primary.pos.y, body.pos.x - primary.pos.x) *
        180) /
      Math.PI;
    $(ID('bearing')).value = fieldText(bearing);
  }
  return form;
}

/** Drop what is staged: close the panel and the overlay. */
function close(focus = true) {
  if (!session) return;
  const { toggle, panel } = session;
  removeOverlay?.();
  removeOverlay = null;
  listen?.off();
  listen = null;
  panel.hidden = true;
  panel.replaceChildren();
  toggle.setAttribute('aria-expanded', 'false');
  toggle.textContent = t('edit.open');
  session = null;
  if (focus) toggle.focus();
}

/** Apply: check everything, then change the body as one Undo entry. */
function submit(services) {
  const { body, type } = session;
  const verdict = restage(true);
  if (!verdict.ok) {
    const first = verdict.errors[0];
    $(ID(first.field))?.focus();
    announce(
      t('edit.invalid', { count: verdict.errors.length }) +
        ' ' +
        errorText(first)
    );
    return;
  }
  const name = body.name || typeName(type);
  const result = services.apply(body, type, {
    mass: verdict.mass,
    pos: verdict.pos,
    vel: verdict.vel,
  });
  close(false);
  services.rerender();
  $('bodyEditToggle')?.focus();
  announce(
    result.changed
      ? t('edit.appliedKind', {
          name,
          from: typeName(type).toLowerCase(),
          to: typeName(result.type).toLowerCase(),
        })
      : t('edit.applied', { name })
  );
}

/**
 * Wire the toggle the Details tab renders (#bodyEditToggle). Called each time
 * the tab is rebuilt; a form open on another body is dropped first.
 *
 * @param {{apply: Function, rerender: Function}} services - From
 *   js/inspectorView.js: apply(body, type, edit) changes the body as one Undo
 *   entry, rerender() paints the tab again
 */
export function mountBodyEdit(services) {
  const toggle = $('bodyEditToggle');
  const panel = $('bodyEditPanel');
  if (!toggle || !panel) return;
  if (session) close(false);
  toggle.textContent = t('edit.open');
  const label = $('massLabel');
  if (label) label.textContent = t('edit.field.mass');
  // The toggle belongs to the tab's markup, which is rebuilt with it; the
  // form's own listeners are taken back by close().
  const mounted = listeners();
  mounted(toggle, 'click', () => {
    if (session) return close();
    const body = state.selectedObject?.object;
    const type = state.selectedObject?.type;
    if (!body || !massRange(type)) return;
    panel.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
    toggle.textContent = t('edit.close');
    session = {
      body,
      type,
      toggle,
      panel,
      touched: new Set(),
      said: '',
      current: null,
      staged: null,
    };
    const form = buildPanel(panel, body, type);
    session.current = geometryOf(body);
    removeOverlay = registerOverlay(drawPreview);
    listen = listeners();
    listen(form, 'input', event => {
      const key = event.target?.name;
      if (key) session.touched.add(key);
      restage();
    });
    listen(form, 'click', event => {
      if (event.target?.closest?.('.insp-edit-fill'))
        fillFromElements(session.body, session.type);
    });
    listen(form, 'submit', event => {
      event.preventDefault();
      submit(services);
    });
    listen(form, 'keydown', event => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        close();
      }
    });
    listen($('bodyEditCancel'), 'click', () => close());
    restage();
    $(ID('mass')).focus();
  });
}

/** Whether a form is open (for the inspector's own Escape handling). */
export const bodyEditOpen = () => session !== null;
