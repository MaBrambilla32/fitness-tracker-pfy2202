
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/setupTests.js'],
    include: ['src/**/*.test.{js,jsx}'],
    coverage: {
      provider: 'v8',
      include: [
        'src/App.jsx',
        'src/components/**/*.{js,jsx}',
        'src/services/**/*.{js,jsx}'
      ],
      thresholds: {
        statements: 90,
        functions: 90,
        lines: 90
      }
    }
  }
});
