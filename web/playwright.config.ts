import { defineConfig, devices } from "@playwright/test";
import {
  FAKE_PUBLISHABLE_KEY,
  FAKE_SUPABASE_URL,
  signedInStorageState,
} from "./tests/e2e/support/fake-auth-session";

const port = Number(process.env.PORT ?? 3100);
const baseURL = `http://localhost:${port}`;

export default defineConfig({
  testDir: "./tests/e2e",
  reporter: "list",
  globalSetup: "./tests/e2e/support/global-setup-fake-auth.ts",
  use: { baseURL, storageState: signedInStorageState },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: `npm run dev -- --port ${port}`,
    url: `${baseURL}/login`,
    reuseExistingServer: false,
    timeout: 120_000,
    env: {
      NEXT_PUBLIC_SUPABASE_URL: FAKE_SUPABASE_URL,
      NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: FAKE_PUBLISHABLE_KEY,
    },
  },
});
