import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  use: {
    baseURL: 'https://www.codesurfer.io',
  },
  timeout: 5_000,
  projects: [
    {
      name: 'Chrome Desktop',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1725, height: 1250 } },
    },
  ]
});