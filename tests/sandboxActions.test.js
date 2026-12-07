/**
 * @jest-environment jsdom
 */
// =============================================================================
// The action list is complete (Prompt 484)
// -----------------------------------------------------------------------------
// Every workspace action of the sandbox has a key registered in the shortcut
// list (or is a key of the surface the contract names) and a control that
// exists; the rows of the contract and of js/sandboxActions.js are one list;
// the seven keys the sandbox did not have are free, none is a pan letter, and
// the declared conflicts K1 and K3 are untouched.
// =============================================================================

import { describe, test, expect } from '@jest/globals';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { ACTIONS } from '../js/sandboxActions.js';
import { ACTION_KEYS } from '../js/actionKeys.js';

const ROOT = path.resolve(import.meta.dirname, '..');
const read = f => readFileSync(path.join(ROOT, f), 'utf8');
const contract = JSON.parse(read('tools/interaction-contract.json'));

/** Every registerShortcut({...}) of the two files that register keys, as {match, shift}. */
function registered() {
  const found = [];
  for (const file of ['js/controls.js', 'js/placement.js']) {
    for (const [, body] of read(file).matchAll(
      /registerShortcut\(\{([\s\S]*?)\n\s*\}\);/g
    )) {
      const match = /match:\s*'([^']*)'/.exec(body)?.[1];
      if (match === undefined) continue;
      found.push({ match, shift: /shift:\s*true/.test(body) });
    }
  }
  // The loop in js/controls.js registers the keys of js/actionKeys.js.
  expect(read('js/controls.js')).toMatch(/for \(const a of ACTION_KEYS\)/);
  for (const a of ACTION_KEYS)
    found.push({ match: a.match, shift: Boolean(a.shift) });
  return found;
}

const pageIds = () => {
  const text = [read('index.html')];
  const walk = dir => {
    for (const e of readdirSync(path.join(ROOT, dir), {
      withFileTypes: true,
    })) {
      const rel = `${dir}/${e.name}`;
      if (e.isDirectory()) walk(rel);
      else if (e.name.endsWith('.js') || e.name.endsWith('.html'))
        text.push(read(rel));
    }
  };
  walk('js');
  return text.join('\n');
};

describe('the action list', () => {
  const all = ACTIONS.map(a => a.id);

  test('it names every action the sandbox offers, once each', () => {
    expect(all).toEqual([
      'run',
      'pause',
      'step',
      'speed',
      'select',
      'next',
      'previous',
      'follow',
      'frame',
      'view',
      'add',
      'orbit',
      'edit',
      'undo',
      'redo',
      'restart',
      'share',
      'keep',
    ]);
    expect(new Set(all).size).toBe(all.length);
  });

  test('the contract and the module hold one list', () => {
    expect(contract.sandboxActions.rows).toEqual(
      JSON.parse(JSON.stringify(ACTIONS))
    );
  });

  test('every action has a registered key, or a key of the surface the contract names', () => {
    const keys = registered();
    const missing = [];
    for (const a of ACTIONS) {
      if (a.surface) {
        const surface = contract.surfaces.find(s => s.id === a.surface);
        if (!surface?.keys.some(k => k.key.toLowerCase() === a.match))
          missing.push(`${a.id}: ${a.keys} is not a key of ${a.surface}`);
      } else if (
        !keys.some(k => k.match === a.match && k.shift === Boolean(a.shift))
      )
        missing.push(`${a.id}: ${a.keys} is not registered`);
    }
    expect(missing).toEqual([]);
  });

  test('every action has a control that exists, and the two keys of one control are one key', () => {
    const source = pageIds();
    const missing = ACTIONS.filter(
      a =>
        !(
          source.includes(`id="${a.control}"`) ||
          source.includes(`'${a.control}'`) ||
          new RegExp(`id\\s*[:=]\\s*['"]${a.control}['"]`).test(source)
        )
    ).map(a => `${a.id}: #${a.control}`);
    expect(missing).toEqual([]);
    // Run and pause are the one key on the one button.
    const [run, pause] = ACTIONS;
    expect([run.keys, run.control]).toEqual([pause.keys, pause.control]);
  });

  test('no two actions share a key unless they are the one control', () => {
    const seen = new Map();
    for (const a of ACTIONS) {
      const k = `${a.shift ? 'S+' : ''}${a.match}`;
      if (seen.has(k)) expect(seen.get(k)).toBe(a.control);
      seen.set(k, a.control);
    }
  });

  test('the seven new keys are not pan letters and move no existing key', () => {
    const pan = ['w', 'a', 's', 'd', 'p'];
    const existing = registered().slice(0, -ACTION_KEYS.length);
    const taken = [];
    for (const a of ACTION_KEYS) {
      expect(pan).not.toContain(a.match);
      if (
        existing.some(k => k.match === a.match && k.shift === Boolean(a.shift))
      )
        taken.push(a.keys);
    }
    expect(taken).toEqual([]);
    // K1 and K3 stay declared, and the sandbox's speed keys are still the speed keys.
    const ids = contract.conflicts.map(c => c.id);
    expect(ids).toEqual(expect.arrayContaining(['K1', 'K3']));
    expect(read('js/placement.js')).toMatch(
      /e\.key === '-'[\s\S]*adjustSimSpeed\(SETTINGS\.sim_speed, -1\)/
    );
    expect(read('js/placement.js')).toMatch(
      /e\.key === '='[\s\S]*adjustSimSpeed\(SETTINGS\.sim_speed, \+1\)/
    );
  });

  test('every key has a label in both languages', () => {
    for (const file of ['js/i18n/en.actionKeys.js', 'js/i18n/es.actionKeys.js'])
      for (const a of ACTION_KEYS)
        expect(read(file)).toContain(`'shortcut.act.${a.id}'`);
  });
});
