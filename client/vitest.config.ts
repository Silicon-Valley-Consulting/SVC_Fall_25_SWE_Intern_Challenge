import { defineConfig } from 'vitest/config';
import { resolve } from 'path';

export default defineConfig({
  test: {
    name: 'frontend',
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./client/vitest.setup.ts'],
    include: ['client/**/*.test.{ts,tsx}', 'client/**/*.spec.{ts,tsx}'],
    exclude: ['tests/**', 'server/**', 'node_modules/**'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov'],
      reportsDirectory: '../coverage/frontend',
      include: [
        'client/**/*.{ts,tsx}',
        '!client/**/*.d.ts',
        '!client/**/*.test.{ts,tsx}',
        '!client/**/*.spec.{ts,tsx}',
        '!client/node_modules/**',
        '!client/dist/**',
        '!client/coverage/**',
        '!client/vite-env.d.ts',
      ],
      exclude: [
        'client/**/*.test.{ts,tsx}',
        'client/**/*.spec.{ts,tsx}',
        'client/node_modules/**',
        'client/dist/**',
        'client/coverage/**',
        'client/vite-env.d.ts',
        'tests/**',
        'server/**',
      ],
      thresholds: {
        global: {
          branches: 100,
          functions: 100,
          lines: 100,
          statements: 100,
        },
      },
      all: true,
    },
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, '.'),
      '@shared': resolve(__dirname, '../shared'),
    },
  },
});
