export default {
  testEnvironment: 'jsdom',
  transform: {},
  testMatch: ['**/tests/**/*.test.js'],
  // Agent worktrees nested in a checkout hold full copies of the tests; without
  // this a local run collects every copy and multiplies the suite.
  testPathIgnorePatterns: ['/node_modules/', '<rootDir>/.claude/worktrees/'],
  modulePathIgnorePatterns: ['<rootDir>/.claude/worktrees/'],
  // The long suites start first; see the file for why. Order only.
  testSequencer: '<rootDir>/tools/jest-sequencer.mjs',
  // The CI runner has four cores and Jest's default leaves one of them to the
  // main process, which only collects results while the workers run suites
  // that block on child processes (detection, physics validation). The
  // suite is bound by summed suite time over the workers, so CI uses all four.
  // A developer machine is capped at two workers: some suites hold 2-4 GB
  // each, and Jest's default (cores - 1) exhausted a 24 GB machine.
  // --maxWorkers still overrides.
  maxWorkers: process.env.CI ? '100%' : 2,
  setupFilesAfterEnv: ['<rootDir>/tests/setup.js'],
  collectCoverageFrom: [
    'js/**/*.js',
    '!js/main.js', // Exclude main.js as it's primarily UI initialization
  ],
  coverageDirectory: 'coverage',
  coverageReporters: ['text', 'lcov', 'html'],
};

// End of the test runner configuration.
