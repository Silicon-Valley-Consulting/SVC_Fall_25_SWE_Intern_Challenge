import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    name: 'mock',
    environment: 'node',
    globals: true,
    include: [
      'tests/**/*.test.ts',
      'client/lib/utils.spec.ts'
    ],
    exclude: [
      'node_modules/**',
      'dist/**',
      'coverage/**',
      'tests/buffer-parsing.test.ts'
    ],
    // Mock database setup to skip real database connections
    setupFiles: ['./tests/setup-mock.ts'],
    testTimeout: 10000,
    hookTimeout: 10000,
    teardownTimeout: 10000,
  },
});
