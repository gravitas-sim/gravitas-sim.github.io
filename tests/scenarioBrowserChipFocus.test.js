/**
 * @jest-environment jsdom
 */
// A concept chip redraws the chips when pressed; focus has to stay on that chip
// (by its tag), so a keyboard user keeps their place.
import { jest } from '@jest/globals';
import {
  initScenarioBrowser,
  openScenarioBrowser,
  SCENARIO_LIST_MARKUP,
} from '../js/scenarioBrowser.js';

test('pressing a concept chip keeps focus on the chip with that tag', async () => {
  document.body.innerHTML = `<button id="loadScenarioBtn"></button>${SCENARIO_LIST_MARKUP}`;
  initScenarioBrowser({ onScenarioSelected: jest.fn() });
  await openScenarioBrowser();
  const chips = () => [
    ...document.querySelectorAll('#scenarioTagChips [data-tag]'),
  ];
  const target = chips().find(c => c.dataset.tag !== 'all') ?? chips()[1];
  target.focus();
  target.click();
  const now = document.activeElement;
  expect(now).not.toBe(target);
  expect(now.dataset.tag).toBe(target.dataset.tag);
  expect(now.getAttribute('aria-pressed')).toBe('true');
});
