import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    name: 'unit',
    environment: 'node',
    globals: true,
    include: [
      'tests/buffer-parsing.test.ts',
      'client/lib/utils.spec.ts'
    ],
    exclude: [
      'node_modules/**',
      'dist/**',
      'coverage/**'
    ],
    // No database setup for unit tests
    setupFiles: [],
    testTimeout: 10000,
    hookTimeout: 10000,
    teardownTimeout: 10000,
  },
});
