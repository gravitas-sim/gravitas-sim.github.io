// =============================================================================
// What a body is called, in the list and in the announcement
// -----------------------------------------------------------------------------
// A body with no name is still a body: it is "planet 3", by its place among
// the unnamed ones of its kind, heaviest first. The Bodies list (js/bodiesPanel.js)
// and the announcement of a selection (js/canvasSummary.js) both take the name
// from here, so a body is never called one thing in the list and another aloud.
// =============================================================================

import {
  bh_list,
  stars,
  planets,
  gas_giants,
  asteroids,
  comets,
  neutron_stars,
  white_dwarfs,
} from './physics.js';
import { t } from './i18n/index.js';

/** The kinds, in the order the list shows them and the keys step through. */
export const KIND_ORDER = Object.freeze([
  'BlackHole',
  'Star',
  'NeutronStar',
  'WhiteDwarf',
  'GasGiant',
  'Planet',
  'Asteroid',
  'Comet',
]);

/** The catalog phrase whose count of one names each kind. */
const KIND_PHRASE = {
  BlackHole: 'summary.count.blackHoles',
  Star: 'summary.count.stars',
  NeutronStar: 'summary.count.neutronStars',
  WhiteDwarf: 'summary.count.whiteDwarfs',
  GasGiant: 'summary.count.gasGiants',
  Planet: 'summary.count.planets',
  Asteroid: 'summary.count.asteroids',
  Comet: 'summary.count.comets',
  Galaxy: 'summary.count.galaxies',
};

/** A kind's name in the singular, in the language in use. */
export const kindWord = type =>
  t(KIND_PHRASE[type] ?? 'summary.count.planets', { n: 1 }).replace(
    /^1\s+/,
    ''
  );

/**
 * The live lists the bodies are drawn from, each with the type the inspector
 * dispatches on for what is in it (the type a click on the canvas passes).
 */
export const bodySources = () => [
  ['BlackHole', bh_list],
  ['Star', stars],
  ['Planet', planets],
  ['GasGiant', gas_giants],
  ['Asteroid', asteroids],
  ['Comet', comets],
  ['NeutronStar', neutron_stars],
  ['WhiteDwarf', white_dwarfs],
];

const massOf = body => Number(body.mass) || 0;

/** Heaviest first, then by id: the order that gives the numbering. */
const heaviest = (a, b) =>
  massOf(b) - massOf(a) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);

/**
 * The name of one body: its own, or its kind and its place among the unnamed
 * of that kind.
 *
 * @param {object} body - A body
 * @param {string} type - Its kind, as the inspector dispatches on it
 * @returns {string} A name; empty for a body outside the lists
 */
export function bodyName(body, type) {
  if (body?.name) return String(body.name);
  const list = bodySources().find(([kind]) => kind === type)?.[1];
  if (!list) return '';
  const unnamed = list.filter(b => b && b.alive !== false && !b.name);
  unnamed.sort(heaviest);
  const at = unnamed.indexOf(body);
  return at < 0 ? '' : `${kindWord(type)} ${at + 1}`;
}

/**
 * Give each unnamed entry its numbered name, in place.
 *
 * @param {Array<{type: string, name: string, body: object}>} entries - In rank order
 */
export function nameUnnamed(entries) {
  const unnamed = new Map();
  for (const entry of entries) {
    if (entry.name) continue;
    const n = (unnamed.get(entry.type) ?? 0) + 1;
    unnamed.set(entry.type, n);
    entry.name = `${kindWord(entry.type)} ${n}`;
  }
}
