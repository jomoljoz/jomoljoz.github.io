import { defineConfig } from '@playwright/test';

// Two builds: one without a GTM ID (the default) and one with a test ID.
const server = (port: number, out: string, gtm: string) => ({
  command: `npm run build -- --outDir ${out} && npm run preview -- --outDir ${out} --port ${port} --ignore-lock`,
  url: `http://localhost:${port}`,
  env: { PUBLIC_GTM_ID: gtm },
  reuseExistingServer: false,
});

export default defineConfig({
  testDir: 'tests/e2e',
  workers: 1,
  projects: [
    { name: 'no-tracking', testMatch: 'page.spec.ts', use: { baseURL: 'http://localhost:4321' } },
    { name: 'tracking', testMatch: 'tracking.spec.ts', use: { baseURL: 'http://localhost:4322' } },
  ],
  webServer: [server(4321, 'dist', ''), server(4322, 'test-results-gtm', 'GTM-TEST123')],
});
