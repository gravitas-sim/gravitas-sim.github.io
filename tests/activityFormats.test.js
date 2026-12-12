// =============================================================================
// Each built-in activity format matches its text, and its launch link opens
// -----------------------------------------------------------------------------
// tests/activities.test.js checks that formats resolve. This file checks what a
// format SAYS against what it RUNS: the orbital-speed formats are nested
// subsets of one task, the binary-planets route's resolved list starts with the
// baseline run it describes, the star-sizes route carries the diagram its last
// step reads, no format names a retired step, each intro says what it assesses,
// and the six `#activity=<activity>/<format>` links reach a format whose first
// step is there to open. Everything is read from the resolved lists, because
// the authored ones leave out the setup step and each `requires`.
// =============================================================================

import { describe, test, expect } from '@jest/globals';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

import {
  ACTIVITIES,
  activityById,
  formatById,
  allFormats,
} from '../js/data/activities.js';
import {
  assignmentForFormat,
  resolvedSteps,
} from '../js/activities/activities.js';
import {
  activityHash,
  activityLaunchUrl,
  parseActivityHash,
} from '../js/activities/activityBridge.js';
import { INVESTIGATIONS } from '../js/data/investigations.js';
import { EN_ACTIVITIES } from '../js/i18n/en.activities.js';
import { ES_ACTIVITIES } from '../js/i18n/es.activities.js';
import { routeProblem, routeTables } from '../tools/library-routes.mjs';

const REPO = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const lessonFor = activity =>
  INVESTIGATIONS.find(l => l.id === activity.lesson);
const resolved = (activityId, formatId) => {
  const activity = activityById(activityId);
  return resolvedSteps(lessonFor(activity), formatById(activity, formatId))
    .sids;
};
const subset = (small, big) => small.every(s => big.includes(s));

describe('the orbital-speed formats are subsets of one task', () => {
  const demo = resolved('orbital-speed', 'demonstration');
  const route = resolved('orbital-speed', 'route');
  const guided = resolved('orbital-speed', 'guided');
  const lab = resolved('orbital-speed', 'lab');

  test('route inside guided inside lab, each a proper subset', () => {
    expect(subset(route, guided) && route.length < guided.length).toBe(true);
    expect(subset(guided, lab) && guided.length < lab.length).toBe(true);
  });

  test('the demonstration is inside the guided format and the lab', () => {
    // It is not inside the route: it shows the wedges, which the route leaves
    // out, and takes no measurement, which the route takes.
    expect(subset(demo, guided) && subset(demo, lab)).toBe(true);
    expect(subset(demo, route)).toBe(false);
  });

  test('every one is a subset of the lesson, in the lesson order', () => {
    const lesson = lessonFor(activityById('orbital-speed'));
    const order = lesson.steps.map(s => s.sid);
    for (const list of [demo, route, guided, lab]) {
      expect(subset(list, order)).toBe(true);
      const at = list.map(s => order.indexOf(s));
      expect(at).toEqual([...at].sort((a, b) => a - b));
    }
  });

  test('the shape of each, from the resolved lists', () => {
    // The route is the whole cycle: a held prediction, the run, the measurement
    // with the event tool, one written answer.
    expect(route).toEqual(
      expect.arrayContaining([
        'where-does-it-move-fastest',
        'watch-it-happen',
        'fast-and-slow-in-numbers',
        'why-the-speed-changes',
      ])
    );
    expect(route).not.toContain('change-the-shape');
    expect(route).not.toContain('equal-areas-however-you-slice');
    // The guided format is the route plus the slider and the wedges.
    expect(guided).toEqual(
      expect.arrayContaining([
        'change-the-shape',
        'equal-areas-however-you-slice',
      ])
    );
    expect(demo).toContain('equal-areas-however-you-slice');
  });

  test('no format names a retired step, authored or resolved', () => {
    for (const { activity, format } of allFormats()) {
      const lesson = lessonFor(activity);
      const retired = Object.keys(lesson.retired || {});
      for (const sid of [
        ...format.steps,
        ...resolved(activity.id, format.id),
      ]) {
        expect([format.id, sid, retired.includes(sid)]).toEqual([
          format.id,
          sid,
          false,
        ]);
      }
    }
  });
});

describe('the route text claims only what the route does', () => {
  const route = resolved('orbital-speed', 'route');
  const lesson = lessonFor(activityById('orbital-speed'));
  const steps = route.map(sid => lesson.steps.find(s => s.sid === sid));

  test('no step computes speed times distance, and the closing does not say it was found', () => {
    const computed = steps
      .flatMap(s => s.fields || [])
      .filter(f => typeof f.compute === 'function');
    // The one computed field is the ratio of the two speeds.
    expect(computed.map(f => f.id)).toEqual(['v_ratio']);
    for (const cat of [EN_ACTIVITIES, ES_ACTIVITIES]) {
      const closing = cat['teach.activity.orbital-speed.route.closing'];
      expect(closing).not.toMatch(/mediste el producto|measured the product/i);
    }
  });
});

describe('the binary-planets route', () => {
  const list = resolved('binary-planets', 'route');
  const lesson = lessonFor(activityById('binary-planets'));
  const byId = new Map(lesson.steps.map(s => [s.sid, s]));

  test('adds no step to its authored list, and the resolver supplies the baseline run', () => {
    const format = formatById(activityById('binary-planets'), 'route');
    // Four are authored; the baseline is not among them.
    expect(format.steps).not.toContain('run-the-default');
    expect(list).toEqual([
      'run-the-default',
      'move-it-out',
      'run-it-at-030',
      'when-did-it-leave',
      'ejected-means-what',
    ]);
  });

  test('both runs are there, in order, with the prediction between them', () => {
    const kinds = list.map(sid => byId.get(sid).type);
    expect(kinds).toEqual([
      'explore',
      'predict',
      'explore',
      'measure',
      'question',
    ]);
    // The first run is the lesson's own setup, so the format opens on a world.
    expect(byId.get(list[0]).setup).toBeTruthy();
  });

  test('the measure step prints no number before the student reads one', () => {
    const fields = byId.get('when-did-it-leave').fields;
    for (const f of fields) {
      expect(f.want).toBeUndefined();
      expect(f.placeholder).toBeUndefined();
      expect(String(f.hint ?? '')).not.toMatch(/\d/);
    }
  });

  test('its text describes the five steps', () => {
    const intro = EN_ACTIVITIES['teach.activity.binary-planets.route.intro'];
    expect(intro).toMatch(/0\.15/);
    expect(intro).toMatch(/0\.30/);
    expect(
      EN_ACTIVITIES['teach.activity.binary-planets.route.closing']
    ).toMatch(/two runs/i);
  });
});

describe('the star-sizes route', () => {
  const list = resolved('star-sizes', 'route');

  test('shows the diagram before it moves along it', () => {
    expect(list).toEqual([
      'predict-which-is-bigger',
      'measure-the-radius-ratio',
      'the-two-axes',
      'sideways-at-one-luminosity',
    ]);
  });

  test('its second objective claims what the four steps do', () => {
    // The lesson has no step that asks which of temperature, luminosity and
    // radius was measured and which derived, and an activity may not add one,
    // so the objective names what the route does and the intro says what it
    // does not ask.
    for (const [cat, no] of [
      [EN_ACTIVITIES, /which of temperature, luminosity and radius/],
      [ES_ACTIVITIES, /cuál de temperatura, luminosidad y radio/],
    ]) {
      const objective = cat['teach.activity.star-sizes.objective.2'];
      expect(objective).not.toMatch(/derived|dedujo/);
      expect(cat['teach.activity.star-sizes.route.intro']).toMatch(no);
    }
  });
});

describe('every format says what it assesses or leaves out, in both languages', () => {
  test.each(
    allFormats().map(({ activity, format }) => [
      `${activity.id}/${format.id}`,
      format,
    ])
  )('%s', (_id, format) => {
    expect(EN_ACTIVITIES[format.introId]).toMatch(/assesses|leaves out/i);
    expect(ES_ACTIVITIES[format.introId]).toMatch(/evalúa|deja fuera/i);
  });

  test('no activity sets markingNote: each written answer it carries states the answer or has no note', () => {
    for (const activity of ACTIVITIES) {
      expect(activity.markingNote).toBeUndefined();
    }
    // The reason, pinned: the orbital-speed written answer's note is the
    // answer, so printing it under the student's sentence would hand it over.
    const why = lessonFor(activityById('orbital-speed')).steps.find(
      s => s.sid === 'why-the-speed-changes'
    );
    expect(why.rubric).toMatch(/Angular momentum/);
  });
});

describe('the launch links open', () => {
  const library = JSON.parse(
    readFileSync(path.join(REPO, 'library/library.json'), 'utf8')
  );
  const entry = (a, f) =>
    library.entries.find(e => e.id === `activity:${a}/${f}`);

  test.each(
    allFormats().map(({ activity, format }) => [
      `${activity.id}/${format.id}`,
      activity,
      format,
    ])
  )('%s', async (_id, activity, format) => {
    // The link parses to this very format.
    const hash = activityHash(activity.id, format.id);
    expect(parseActivityHash(hash)).toEqual({
      activity: activity.id,
      format: format.id,
    });
    expect(activityLaunchUrl(activity.id, format.id)).toContain(hash);

    // It builds an assignment whose first step is the first resolved step,
    // and that step exists in the lesson.
    const lesson = lessonFor(activity);
    const built = assignmentForFormat(lesson, activity, format, 'T', 'I');
    expect(built.ok).toBe(true);
    const first = resolved(activity.id, format.id)[0];
    expect(lesson.steps.some(s => s.sid === first)).toBe(true);
    expect(built.assignment.s[0].sid ?? built.assignment.s[0]).toBeTruthy();

    // The Library card for it opens the same format and links its lesson.
    const card = entry(activity.id, format.id);
    expect(card).toBeTruthy();
    expect(card.route).toBe(
      `/?activity=${activity.id}&format=${format.id}#activity=${activity.id}/${format.id}`
    );
    expect(await routeProblem(card.route, await routeTables())).toBeNull();
    expect(card.rel.related).toContain(`investigation:${activity.lesson}`);
    // Where a longer format of the same activity exists, one is linked.
    const longer = activity.formats.filter(
      f =>
        resolved(activity.id, f.id).length >
        resolved(activity.id, format.id).length
    );
    if (longer.length) {
      expect(
        longer.some(f =>
          card.rel.related.includes(`activity:${activity.id}/${f.id}`)
        )
      ).toBe(true);
    }

    // And its page on /teaching/ carries the link the card points back to.
    const page = readFileSync(
      path.join(REPO, 'teaching/activity', activity.id, 'index.html'),
      'utf8'
    );
    expect(page).toContain(`#activity=${activity.id}/${format.id}`);
  });
});
