import { defineConfig} from '@playwright/test';
import { ENV } from './config/env';


// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  /* Configuration for api project */
  projects: [
   {
    name: 'api',
    use: {
      baseURL: ENV.baseUrl,
      extraHTTPHeaders: {
        'Content-Type': 'application/json',
      },
    },
  },

  ],

});
