#!/usr/bin/env node
// =============================================================================
// The sentences a lesson's checks can return: what they say, read from source
// -----------------------------------------------------------------------------
// A step's validate() returns { level, message }, and the message is English
// text built inside a function, so no shadow of the lesson's data can reach it
// (js/i18n/lesson.js says why). A Spanish catalogue of those sentences is kept
// beside each module that has checks (js/data/investigations/messages/), keyed
// by the sentence with its numbers cut out (js/i18n/messageSpeech.js). This
// module is the other half: it reads a module's source and lists every sentence
// its checks can produce, so a test can hold the catalogue to the list in both
// directions and name the lesson and the sentence that has no Spanish.
//
//   node tools/lesson-messages.mjs            the sentences of every module
//   node tools/lesson-messages.mjs <module>   one module, with its keys
//   node tools/lesson-messages.mjs <module> --es   each sentence beside its Spanish
//
// What it reads: every `message:` of a validate() function, and of the local
// functions a validate() calls. A message is a string, a template literal, a
// concatenation, a conditional, or a name bound to those; the text a hole
// computes is a number (cut out of the key) unless it is a conditional of
// strings, which gives one sentence per branch. Anything else - a hole that is a
// name or a joined list, a message read out of a table by position - is
// reported as unresolved, and the test holds that list to a named exception.
//
// Nothing here is part of the published site.
// =============================================================================

import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as acorn from 'acorn';
import { NUMBER, templateKey } from '../js/i18n/messageSpeech.js';

export const ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '..'
);
export const INV = path.join(ROOT, 'js', 'data', 'investigations');
/** Where the Spanish catalogues of those sentences are kept. */
export const MESSAGES = path.join(INV, 'messages');

/** The most variants one message may expand to before it is called unresolved. */
const LIMIT = 64;

const PLANETS = [
  'Mercury',
  'Venus',
  'Earth',
  'Mars',
  'Jupiter',
  'Saturn',
  'Uranus',
  'Neptune',
];

/** Every non-empty choice of some of `words`, in order, joined as the lesson joins them. */
const some = (words, join) => {
  const out = [];
  for (let m = 1; m < 1 << words.length; m++)
    out.push(words.filter((_, i) => m & (1 << i)).join(join));
  return out;
};

/**
 * Messages whose words come from a list the source does not spell out beside
 * them (a name read off a body, a joined list of the rows that are wrong).
 * `match` is a piece of the message's source; `holes` gives, for each variant,
 * the text of each `${}` in order, `null` for a number. A message that has a
 * shorter list of variants than the choices it makes (the plural that goes with
 * a joined pair) lists only the combinations the code can produce.
 */
export const PINNED = {
  'keplers-laws.js': [
    {
      match: '${off.name} (row',
      holes: PLANETS.map(n => [null, null, n, null]),
    },
    { match: "${near.b.name}'s distance", holes: PLANETS.map(n => [n, n]) },
    {
      match: '${P[nearest].name} is the planet',
      holes: PLANETS.map(n => [n, n]),
    },
  ],
  'depth/the-rotating-disk.js': [
    {
      match: "wrong.join(' and ')",
      holes: [
        ['inner', 'speed does', 'that radius'],
        ['outer', 'speed does', 'that radius'],
        ['inner and outer', 'speeds do', 'those radii'],
      ],
    },
  ],
  'where-galaxies-live.js': [
    {
      match: 'bad[2]',
      holes: [
        [null, null, 'near'],
        [null, null, 'far'],
      ],
    },
  ],
  'lives-of-stars.js': [
    {
      match: "bad.join(' and ')",
      holes: [['first'], ['second'], ['first and second']],
    },
  ],
  'goldilocks-question.js': [
    {
      match: "off.join(', ')",
      holes: some(['e', 'f', 'g', 'inner', 'outer'], ', ').map(w => [w]),
    },
  ],
};

/** Every node under `node`, depth first. */
function walk(node, visit) {
  if (!node || typeof node.type !== 'string') return;
  visit(node);
  for (const k of Object.keys(node)) {
    const v = node[k];
    if (Array.isArray(v)) v.forEach(c => walk(c, visit));
    else if (v && typeof v.type === 'string') walk(v, visit);
  }
}

const propName = p =>
  p.computed
    ? null
    : (p.key.name ?? (p.key.type === 'Literal' ? String(p.key.value) : null));

/** A sentence with its numbers cut out: what the catalogue is keyed by. */
export const cut = text => text.replace(NUMBER, '#');

/** The catalogue key of a sentence, as a reader of the page would see it. */
export const keyOf = text => templateKey(cut(text));

/** What the numbers cut from a sentence say about its Spanish template. */
export const numbersIn = text =>
  (text.match(new RegExp(`#|${NUMBER.source}`, 'g')) ?? []).length;

/**
 * Read one module: the sentences its checks can return.
 *
 * @param {string} file - Absolute path of a lesson, depth or sequence module
 * @returns {{sentences: Array<{text: string, key: string, line: number}>, unresolved: Array<{line: number, source: string, why: string}>}}
 */
export function readModule(file) {
  const rel = path.relative(INV, file);
  const pins = PINNED[rel] ?? [];
  const src = readFileSync(file, 'utf8');
  const ast = acorn.parse(src, {
    ecmaVersion: 'latest',
    sourceType: 'module',
    locations: true,
  });
  const lineOf = n => n.loc.start.line;
  const text = n => src.slice(n.start, n.end);

  // Names: every initialiser and assignment of a name, anywhere in the module,
  // and every function a name stands for.
  const bound = new Map();
  const funcs = new Map();
  const add = (map, name, node) =>
    map.set(name, [...(map.get(name) ?? []), node]);
  walk(ast, n => {
    if (
      n.type === 'VariableDeclarator' &&
      n.id.type === 'Identifier' &&
      n.init
    ) {
      if (/Function/.test(n.init.type)) add(funcs, n.id.name, n.init);
      else add(bound, n.id.name, n.init);
    } else if (n.type === 'FunctionDeclaration' && n.id)
      add(funcs, n.id.name, n);
    else if (
      n.type === 'AssignmentExpression' &&
      n.left.type === 'Identifier' &&
      (n.operator === '=' || n.operator === '+=')
    )
      add(
        bound,
        n.left.name,
        n.operator === '+=' ? { type: 'Plus', node: n.right } : n.right
      );
  });

  const unresolved = [];
  const pinnedTexts = new Set();
  const fail = (node, why) => {
    throw Object.assign(new Error(why), { node });
  };

  /** The texts an expression can be, as an array; throws when it cannot say. */
  function texts(n, seen = new Set()) {
    if (!n) fail(n, 'empty');
    switch (n.type) {
      case 'Literal':
        if (typeof n.value === 'string') return [n.value];
        return ['#'];
      case 'TemplateLiteral': {
        const pin = pins.find(p => text(n).includes(p.match));
        if (pin) {
          const made = limit(
            pin.holes.map(h =>
              n.quasis.reduce(
                (acc, q, i) =>
                  acc +
                  q.value.cooked +
                  (i < n.expressions.length ? (h[i] ?? '#') : ''),
                ''
              )
            ),
            n
          );
          for (const m of made) pinnedTexts.add(m);
          return made;
        }
        let out = [''];
        n.quasis.forEach((q, i) => {
          out = out.map(s => s + q.value.cooked);
          if (n.expressions[i])
            out = product(out, hole(n.expressions[i], seen));
        });
        return limit(out, n);
      }
      case 'BinaryExpression':
        if (n.operator !== '+') fail(n, 'arithmetic in a message');
        return limit(product(texts(n.left, seen), texts(n.right, seen)), n);
      case 'ConditionalExpression':
        return limit(
          [...texts(n.consequent, seen), ...texts(n.alternate, seen)],
          n
        );
      case 'LogicalExpression':
        return limit([...texts(n.left, seen), ...texts(n.right, seen)], n);
      case 'ParenthesizedExpression':
        return texts(n.expression, seen);
      case 'Identifier': {
        if (n.name === 'undefined') return [''];
        const inits = bound.get(n.name);
        if (!inits || seen.has(n.name))
          fail(n, `the name ${n.name} is not a known string`);
        seen = new Set(seen).add(n.name);
        let out = [];
        for (const i of inits)
          out = out.concat(
            i.type === 'Plus' ? texts(i.node, seen) : texts(i, seen)
          );
        return limit(out, n);
      }
      case 'MemberExpression': {
        // A table of sentences read by name (CHECKS.positive).
        if (n.object.type === 'Identifier' && !n.computed) {
          const inits = bound.get(n.object.name);
          const obj = inits?.find(i => i.type === 'ObjectExpression');
          const prop = obj?.properties.find(
            p => propName(p) === n.property.name
          );
          if (prop) return texts(prop.value, seen);
        }
        if (n.computed && n.object.type === 'Identifier') {
          const obj = bound
            .get(n.object.name)
            ?.find(i => i.type === 'ObjectExpression');
          if (obj)
            return limit(
              obj.properties.flatMap(p => texts(p.value, seen)),
              n
            );
        }
        // A message read from a row of a table by position.
        if (n.computed && n.property.type === 'Literal') {
          const rows = literalsOf(n.object);
          if (rows.length) return limit(rows, n);
        }
        fail(n, `${text(n)} is not a string the module spells out`);
        break;
      }
      case 'CallExpression': {
        const callee = n.callee;
        // A local function that returns a sentence.
        if (
          callee.type === 'Identifier' &&
          funcs.has(callee.name) &&
          !seen.has(callee.name)
        ) {
          seen = new Set(seen).add(callee.name);
          let out = [];
          for (const f of funcs.get(callee.name))
            out = out.concat(returned(f, seen));
          return limit(out, n);
        }
        fail(n, `${text(n)} is not a string the module spells out`);
        break;
      }
      default:
        fail(n, `${n.type} in a message`);
    }
  }

  /**
   * The strings of the tables a name was found in: `off[2]` where `off` is a row
   * found in an array of [value, want, message] rows.
   */
  function literalsOf(id) {
    const out = [];
    const seenArrays = new Set();
    const visitInit = init => {
      if (!init) return;
      // `rows.find(...)` and the like: the array the name was taken from.
      let root = init;
      while (
        root.type === 'CallExpression' &&
        root.callee.type === 'MemberExpression'
      )
        root = root.callee.object;
      if (root.type === 'Identifier')
        for (const i of bound.get(root.name) ?? [])
          visitInit(i.type === 'Plus' ? i.node : i);
      else if (root.type === 'ArrayExpression' && !seenArrays.has(root)) {
        seenArrays.add(root);
        for (const row of root.elements)
          if (row?.type === 'ArrayExpression')
            for (const cell of row.elements)
              if (cell?.type === 'Literal' && typeof cell.value === 'string')
                out.push(cell.value);
      }
    };
    if (id.type === 'Identifier')
      for (const i of bound.get(id.name) ?? []) visitInit(i);
    return out;
  }

  /** The texts a function returns. */
  function returned(f, seen) {
    if (f.body.type !== 'BlockStatement') return texts(f.body, seen);
    const out = [];
    walk(f.body, n => {
      if (n.type === 'ReturnStatement' && n.argument)
        out.push(...texts(n.argument, seen));
    });
    return out;
  }

  /** What a template hole computes: a number, or the branches of a conditional of strings. */
  function hole(e, seen) {
    if (e.type === 'ConditionalExpression' || e.type === 'LogicalExpression') {
      try {
        const t = texts(e, seen);
        if (t.every(s => typeof s === 'string')) return t;
      } catch {
        /* a number on one side: fall through */
      }
    }
    if (
      e.type === 'CallExpression' &&
      e.callee.type === 'Identifier' &&
      funcs.has(e.callee.name)
    ) {
      try {
        return texts(e, seen);
      } catch {
        /* a number-valued helper */
      }
    }
    // A name bound to words (`dir`, `hint`) is those words, branch by branch.
    if (e.type === 'Identifier' && bound.has(e.name)) {
      try {
        const t = texts(e, seen);
        if (t.some(w => /[A-Za-z]/.test(w))) return t;
      } catch {
        /* a number */
      }
    }
    // A word the module does not spell out is not a number.
    const s = text(e);
    if (/\.join\(|\.name\b|\.title\b|\bnamed\(|\.label\b/.test(s))
      fail(e, `the hole \${${s}} is words, not a number`);
    return ['#'];
  }

  const product = (a, b) => a.flatMap(x => b.map(y => x + y));
  const limit = (out, n) => {
    const set = [...new Set(out)];
    if (set.length > LIMIT) fail(n, `more than ${LIMIT} variants`);
    return set;
  };

  // The validators and the local functions they call.
  const validators = [];
  walk(ast, n => {
    if (
      n.type === 'Property' &&
      propName(n) === 'validate' &&
      /Function/.test(n.value.type)
    )
      validators.push(n.value);
  });
  const reached = new Set(validators);
  const queue = [...validators];
  while (queue.length) {
    const f = queue.pop();
    walk(f.body, n => {
      if (n.type === 'CallExpression' && n.callee.type === 'Identifier')
        for (const g of funcs.get(n.callee.name) ?? [])
          if (!reached.has(g)) {
            reached.add(g);
            queue.push(g);
          }
    });
  }

  const sentences = new Map();
  const seenNodes = new Set();
  for (const f of reached) {
    walk(f.body, n => {
      if (
        n.type !== 'Property' ||
        propName(n) !== 'message' ||
        seenNodes.has(n)
      )
        return;
      seenNodes.add(n);
      try {
        for (const t of texts(n.value)) {
          // A check that says nothing (an empty string) has nothing to translate.
          if (!t.trim()) continue;
          const key = keyOf(t);
          if (!sentences.has(key))
            sentences.set(key, {
              text: t,
              key,
              line: lineOf(n),
              pinned: pinnedTexts.has(t),
            });
        }
      } catch (err) {
        unresolved.push({
          line: lineOf(err.node ?? n),
          source: text(err.node ?? n)
            .replace(/\s+/g, ' ')
            .slice(0, 140),
          why: err.message,
        });
      }
    });
  }
  return { sentences: [...sentences.values()], unresolved };
}

/** Every module under the lessons' directory that has a validate(). */
export function modulesWithChecks() {
  const out = [];
  (function dir(d) {
    for (const name of readdirSync(d)) {
      const p = path.join(d, name);
      if (statSync(p).isDirectory()) {
        if (!['es', 'messages'].includes(name)) dir(p);
      } else if (
        name.endsWith('.js') &&
        /\bvalidate\b/.test(readFileSync(p, 'utf8'))
      )
        out.push(p);
    }
  })(INV);
  return out.sort();
}

/** The ids of the lessons, from the generated loader table. */
export function lessonIds() {
  const src = readFileSync(path.join(INV, 'loaders.js'), 'utf8');
  return [
    ...src.matchAll(
      /^\s+'?([a-z0-9-]+)'?: \(\) =>\s*import\('\.\/([a-z0-9-]+)\.js'\)/gm
    ),
  ]
    .filter(m => m[1] === m[2])
    .map(m => m[1]);
}

/** The modules a file imports from the lessons' directory, by relative path. */
const importCache = new Map();
function importsOf(file) {
  if (importCache.has(file)) return importCache.get(file);
  const ast = acorn.parse(readFileSync(file, 'utf8'), {
    ecmaVersion: 'latest',
    sourceType: 'module',
  });
  const out = [];
  for (const n of ast.body)
    if (
      n.source &&
      /^(ImportDeclaration|Export(Named|All)Declaration)$/.test(n.type)
    )
      if (n.source.value.startsWith('.')) {
        const p = path.resolve(path.dirname(file), n.source.value);
        if (p.startsWith(INV + path.sep) && existsSync(p)) out.push(p);
      }
  importCache.set(file, out);
  return out;
}

/**
 * The modules that have checks and that a lesson's steps can come from: the
 * lesson, its deeper steps, and what each imports from the lessons' directory.
 *
 * @param {string} id - A lesson id
 * @returns {string[]} Absolute paths, sorted
 */
const modulesCache = new Map();
export function modulesOf(id) {
  if (modulesCache.has(id)) return modulesCache.get(id);
  const seen = new Set();
  const visit = file => {
    if (seen.has(file)) return;
    seen.add(file);
    importsOf(file).forEach(visit);
  };
  for (const f of [`${id}.js`, path.join('depth', `${id}.js`)]) {
    const p = path.join(INV, f);
    if (existsSync(p)) visit(p);
  }
  return [...seen]
    .filter(f => /\bvalidate\b/.test(readFileSync(f, 'utf8')))
    .sort();
}

/** The catalogue file of a module, or where it will be. */
export const catalogueOf = file =>
  path.join(MESSAGES, path.relative(INV, file));

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const only = process.argv.slice(2).find(a => !a.startsWith('--'));
  const withSpanish = process.argv.includes('--es');
  let n = 0;
  let u = 0;
  for (const file of modulesWithChecks()) {
    const rel = path.relative(INV, file);
    if (only && rel !== only) continue;
    const { sentences, unresolved } = readModule(file);
    n += sentences.length;
    u += unresolved.length;
    console.log(
      `${rel}: ${sentences.length} sentences, ${unresolved.length} unresolved`
    );
    if (only) {
      const catalogue = withSpanish
        ? ((await import(catalogueOf(file)).catch(() => ({}))).default ?? {})
        : {};
      for (const s of sentences) {
        console.log(`  ${s.key}  ${s.text}`);
        if (withSpanish)
          console.log(`        ${catalogue[s.key] ?? '(none here)'}`);
      }
      for (const x of unresolved)
        console.log(`  ? line ${x.line}: ${x.why}: ${x.source}`);
    }
  }
  console.log(`total ${n} sentences, ${u} unresolved`);
}
