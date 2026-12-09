// Runs startup-states.spec.js against a served build; nothing else.
//   GRAVITAS_STARTUP_BASE=http://localhost:4312 \
//     node_modules/.bin/playwright test -c docs/accessibility/startup-states/playwright.config.js
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: '.',
  testMatch: /startup-states\.spec\.js/,
  workers: 1,
  retries: 0,
  reporter: [['list']],
  timeout: 60_000,
  use: {
    baseURL: process.env.GRAVITAS_STARTUP_BASE || 'http://localhost:4173',
    serviceWorkers: 'block',
    trace: 'off',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
