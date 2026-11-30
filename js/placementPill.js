// =============================================================================
// The mass in the armed-type pill
// -----------------------------------------------------------------------------
// The pill (#placementStatus, js/placement.js) says what the next click will
// do; this is the part of it that says what mass the body will have, with its
// unit and the reason, before the press: the dialog's typical value until the
// student edits it, or the next seeded draw when "Random mass" is on
// (js/place/massChoice.js). The words come from the placement catalog
// (js/place/messages.js), fetched when placement is armed; until they are here
// the row stays hidden rather than showing message ids.
// =============================================================================

import { t, getLocale } from './i18n/index.js';
import { typedNumber } from './answerParse.js';
import { announce } from './notify.js';
import { SETTINGS } from './appState.js';
import { MASS_FIELD, TYPE_NAME_KEY } from './place/preciseFields.js';
import {
  massChoice,
  chooseMass,
  setRandomMass,
  formatMass,
  massFieldText,
} from './place/massChoice.js';
import { ensurePlacementMessages } from './place/messages.js';

const $ = id => document.getElementById(id);

/**
 * The row's markup, built here rather than carried in index.html (which is held
 * to a served-size ceiling): the mass field, its unit, the Random mass toggle
 * and the reason, inside the pill's text column.
 */
function mountRow() {
  if ($('placementMassRow')) return;
  const host = document.querySelector(
    '#placementStatus .placement-status-text'
  );
  if (!host) return;
  const el = (tag, props = {}) =>
    Object.assign(document.createElement(tag), props);
  const row = el('span', {
    id: 'placementMassRow',
    className: 'placement-status-mass',
    hidden: true,
  });
  const input = el('input', {
    id: 'placementMass',
    className: 'placement-mass-input',
    type: 'text',
    inputMode: 'decimal',
    autocomplete: 'off',
    size: 7,
  });
  row.append(
    el('label', { id: 'placementMassLabel', htmlFor: 'placementMass' }),
    input,
    el('span', { id: 'placementMassUnit' }),
    el('button', {
      id: 'placementMassRandom',
      className: 'placement-mass-random',
      type: 'button',
    })
  );
  row.lastChild.setAttribute('aria-pressed', 'false');
  host.append(
    row,
    el('span', {
      id: 'placementMassReason',
      className: 'placement-status-hint',
    })
  );
}

/** A number for the mass field: four figures, no trailing noise. */
const massText = value => massFieldText(value, 4);

/**
 * Show the armed type's mass in the pill.
 * @param {string} type - The armed type
 * @param {function(): void} again - Redraws the pill once the words arrive
 */
export function syncPillMass(type, again) {
  mountRow();
  const row = $('placementMassRow');
  const input = $('placementMass');
  if (!row || !input) return;
  const unitKey = `place.precise.mass.${MASS_FIELD[type]?.unit}`;
  if (t(unitKey) === unitKey) {
    row.hidden = true;
    ensurePlacementMessages()
      .then(again)
      .catch(() => {});
    return;
  }
  const choice = massChoice(type);
  row.hidden = false;
  $('placementMassLabel').textContent = t('place.mass.label');
  if (document.activeElement !== input) input.value = massText(choice.value);
  input.readOnly = choice.random;
  $('placementMassUnit').textContent = t(unitKey);
  const random = $('placementMassRandom');
  random.textContent = t('place.mass.random');
  random.setAttribute('aria-pressed', String(choice.random));
  const edited = !choice.random && choice.value !== choice.typical;
  $('placementMassReason').textContent = choice.random
    ? t('place.mass.reason.random')
    : edited
      ? t('place.mass.reason.chosen', {
          typical: formatMass(type, choice.typical),
        })
      : t(choice.reasonKey);
}

/**
 * Wire the pill's two controls once.
 * @param {function(): void} again - Redraws the pill after a change
 */
export function initPillMass(again) {
  mountRow();
  const input = $('placementMass');
  const random = $('placementMassRandom');
  if (!input || !random || input.dataset.wired) return;
  input.dataset.wired = '1';
  const type = () => SETTINGS.input_object_type;
  const name = () => t(TYPE_NAME_KEY[type()]);
  input.addEventListener('change', () => {
    const text = input.value.trim();
    const v = text === '' ? null : typedNumber(text, getLocale());
    if (!chooseMass(type(), v)) {
      const spec = MASS_FIELD[type()];
      announce(t('place.mass.invalid', { min: spec.min, max: spec.max }));
    } else {
      announce(
        t('place.mass.set', {
          type: name(),
          mass: formatMass(type(), massChoice(type()).value),
        })
      );
    }
    input.value = massText(massChoice(type()).value);
    again();
  });
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') input.blur();
  });
  random.addEventListener('click', () => {
    const on = !massChoice(type()).random;
    setRandomMass(type(), on);
    announce(
      t(on ? 'place.mass.randomOn' : 'place.mass.randomOff', {
        mass: formatMass(type(), massChoice(type()).value),
      })
    );
    again();
  });
}
