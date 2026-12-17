// =============================================================================
// DECISION_REGISTER.md stays complete
// -----------------------------------------------------------------------------
// The register is the list of decisions later work may rely on (Roadmap II,
// Prompt 45). It is only worth trusting if nothing can fall out of it:
//
//   - every *_GATE.md and *_RFC.md in the repository has a row naming it;
//   - every row's source commit is in git history;
//   - every id is unique, and every status one of the five;
//   - every prompt a row names is a number in 44-498.
//
// CI's checks job checks out the full history without file contents
// (fetch-depth 0, filter blob:none), so a commit from any time resolves.
// =============================================================================

import { describe, test, expect } from '@jest/globals';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const STATUSES = [
  'RATIFIED',
  'DELEGATED',
  'SUPERSEDED',
  'REVERSED',
  'PROPOSED',
];
const text = readFileSync('DECISION_REGISTER.md', 'utf8');
const git = (...args) => execFileSync('git', args, { encoding: 'utf8' });
// One git process answers for every name in `input` (one per line), instead of
// one process per row: each line of the answer is "<oid> commit <size>" when
// the name resolves to a commit, and "<name> missing" (or ambiguous) when not.
const gitBatchCheck = input =>
  execFileSync('git', ['cat-file', '--batch-check'], {
    encoding: 'utf8',
    input,
  })
    .trimEnd()
    .split('\n');

/** Every row of every table whose first cell is a register id. */
function rows() {
  const out = [];
  for (const line of text.split('\n')) {
    if (!line.startsWith('| D-')) continue;
    const cells = line
      .slice(1, -1)
      .split(' | ')
      .map(c => c.trim());
    out.push({
      id: cells[0],
      title: cells[1],
      source: cells[2],
      verdict: cells[3],
      status: cells[4],
      where: cells[5],
      reverse: cells[6],
      prompts: cells[7],
      cells: cells.length,
    });
  }
  return out;
}
const all = rows();

describe('the decision register', () => {
  test('has rows, each with its eight columns and an id of the form D-NAME-NN', () => {
    expect(all.length).toBeGreaterThan(30);
    for (const r of all) {
      expect([r.id, r.cells]).toEqual([r.id, 8]);
      expect(r.id).toMatch(/^D-[A-Z0-9]+(-[A-Z0-9]+)*-\d{2}$/);
      for (const k of ['title', 'source', 'verdict', 'where', 'reverse'])
        expect([r.id, k, r[k].length > 0]).toEqual([r.id, k, true]);
    }
  });

  test('every id is unique', () => {
    const ids = all.map(r => r.id);
    expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([]);
  });

  test('every status is one of the five', () => {
    for (const r of all) {
      const word = r.status.replace(/\*/g, '').split(/\s/)[0];
      expect([r.id, STATUSES.includes(word)]).toEqual([r.id, true]);
    }
  });

  test('a ratification says who ratified it, and how', () => {
    // Carl's own review, or delegation under his standing instruction: the
    // two are never allowed to look alike.
    for (const r of all.filter(x => x.status.includes('RATIFIED'))) {
      expect([r.id, /Carl/.test(r.where)]).toEqual([r.id, true]);
      expect([r.id, /reviewed by carl|by delegation/i.test(r.where)]).toEqual([
        r.id,
        true,
      ]);
      expect([r.id, /\d{4}-\d{2}-\d{2}/.test(r.where)]).toEqual([r.id, true]);
    }
  });

  test('every gate and RFC document has a row naming it, at the root or in docs/archive/', () => {
    // An archived gate (Prompt 289) keeps its row: the row names the file by its
    // path at the commit it cites, and an archived verdict is still a verdict.
    const docs = git('ls-files')
      .split('\n')
      .filter(f => /^(docs\/archive\/)?[^/]+_(GATE|RFC)\.md$/.test(f));
    expect(docs.length).toBeGreaterThan(5);
    for (const f of docs) {
      const name = f.replace(/^docs\/archive\//, '');
      expect([
        f,
        all.some(
          r => r.source.includes(`\`${f}\``) || r.source.includes(`\`${name}\``)
        ),
      ]).toEqual([f, true]);
    }
  });

  test('every source is a file in the repository or the roadmap, at a commit in history', () => {
    const files = new Set(git('ls-files').split('\n'));
    const commits = [];
    for (const r of all) {
      const m = /^`([^`]+)` \((-|[0-9a-f]{7,40})\)$/.exec(r.source);
      expect([r.id, !!m]).toEqual([r.id, true]);
      const [, file, sha] = m;
      if (file === 'roadmap') {
        // A binding decision only a roadmap states: the roadmaps live outside
        // the repository, so there is no commit to name.
        expect([r.id, sha]).toEqual([r.id, '-']);
        continue;
      }
      expect([r.id, files.has(file)]).toEqual([r.id, true]);
      commits.push([r.id, `${sha}^{commit}`]);
    }
    // Every named commit, resolved by one process. A line that is not
    // "<oid> commit <size>" is a commit that is not in history, a name that
    // matches more than one object, or an object that is not a commit.
    const answers = gitBatchCheck(
      commits.map(([, name]) => `${name}\n`).join('')
    );
    expect(answers.length).toBe(commits.length);
    commits.forEach(([id], i) =>
      expect([id, /^[0-9a-f]{40} commit \d+$/.test(answers[i])]).toEqual([
        id,
        true,
      ])
    );
  });

  test('every Roadmap IV source commit changed the file its row cites', () => {
    // A source cell is `file` (sha): the sha must be a commit that changed that
    // file (a merge commit changes nothing of its own, so cite the commit it
    // merged). Rows before Roadmap IV (D-R4-) are a legacy: not checked.
    // Rows that cannot be fixed go here, each with its reason; none today.
    const ALLOWLIST = {
      // 'D-R4-EXAMPLE-01': 'why the cited commit cannot name the file',
    };
    const wanted = [];
    for (const r of all) {
      if (!r.id.startsWith('D-R4-') || r.id in ALLOWLIST) continue;
      const m = /^`([^`]+)` \((-|[0-9a-f]{7,40})\)$/.exec(r.source);
      if (!m || m[1] === 'roadmap') continue;
      wanted.push({ id: r.id, file: m[1], name: `${m[2]}^{commit}` });
    }
    // One process resolves every name; a row whose commit is not here (a
    // shallow clone) is skipped, because the test above reports it in a full one.
    const answers = gitBatchCheck(wanted.map(w => `${w.name}\n`).join(''));
    const present = [];
    const skipped = [];
    wanted.forEach((w, i) => {
      const m = /^([0-9a-f]{40}) commit \d+$/.exec(answers[i]);
      if (m) present.push({ ...w, oid: m[1] });
      else skipped.push(w.id);
    });
    if (skipped.length)
      console.warn(
        `decisionRegister: ${skipped.length} Roadmap IV rows skipped: their source commit is not in this clone (a shallow clone; run git fetch --unshallow): ${skipped.slice(0, 5).join(', ')}...`
      );
    // One more process lists the files each distinct commit changed.
    const oids = [...new Set(present.map(w => w.oid))];
    const changed = new Map(oids.map(o => [o, new Set()]));
    let current = null;
    for (const line of execFileSync(
      'git',
      [
        '-c',
        'core.quotePath=false',
        'diff-tree',
        '--stdin',
        '-r',
        '--name-only',
      ],
      { encoding: 'utf8', input: oids.join('\n') + '\n', maxBuffer: 1 << 28 }
    ).split('\n')) {
      if (!line) continue;
      if (changed.has(line)) current = changed.get(line);
      else if (current) current.add(line);
    }
    for (const w of present)
      expect([w.id, w.file, changed.get(w.oid).has(w.file)]).toEqual([
        w.id,
        w.file,
        true,
      ]);
  });

  test('every Roadmap II prompt a row names is between 44 and 498 (Roadmaps II, III and IV)', () => {
    for (const r of all) {
      if (r.prompts === '-') continue;
      const nums = r.prompts.split(/,\s*/).map(Number);
      for (const n of nums)
        expect([r.id, Number.isInteger(n) && n >= 44 && n <= 498]).toEqual([
          r.id,
          true,
        ]);
    }
  });

  test('says how to use it', () => {
    expect(text).toContain('## How to use this register');
    for (const s of STATUSES) expect(text).toContain(`**${s}**`);
  });
});
