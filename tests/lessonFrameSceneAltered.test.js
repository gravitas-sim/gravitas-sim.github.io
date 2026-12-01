/**
 * sceneAltered ignores the mass an instrument owns (a lives-of-stars playhead
 * rewrites its star's mass on every repaint) but still sees the student's own.
 */
/* global document, window -- jsdom's */
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  jest,
  test,
} from '@jest/globals';
let syncReset, sceneAltered, stars;

const star = (id, mass, model_owned) => ({ id, mass, model_owned });

beforeEach(async () => {
  jest.resetModules();
  ({ syncReset, sceneAltered } = await import('../js/lessonFrame.js'));
  ({ stars } = await import('../js/physics.js'));
});
afterEach(() => jest.restoreAllMocks());

function openScene() {
  syncReset({ scene: true, tool: false });
  document.body.dispatchEvent(
    new window.Event('pointerdown', { bubbles: true })
  );
  jest.spyOn(Date, 'now').mockReturnValue(Date.now() + 10000);
}

describe('sceneAltered and model-owned bodies', () => {
  test('a playhead rewriting an instrument star is not a change', () => {
    stars.push(star(1, 100, true));
    openScene();
    expect(sceneAltered()).toBe(false);
    stars[0].mass = 250;
    expect(sceneAltered()).toBe(false);
  });

  test("a student's own body that is reweighed still counts", () => {
    stars.push(star(2, 100, false));
    openScene();
    expect(sceneAltered()).toBe(false);
    stars[0].mass = 250;
    expect(sceneAltered()).toBe(true);
  });
});
