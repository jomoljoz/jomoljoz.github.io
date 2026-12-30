import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests/e2e',
  use: { baseURL: 'http://localhost:4399' },
  webServer: {
    command: 'npm run build && npm run preview -- --port 4399',
    url: 'http://localhost:4399',
    reuseExistingServer: false,
  },
});
