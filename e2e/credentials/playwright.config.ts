import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: ".",
  testMatch: "credentials.fixture.ts",
  use: { baseURL: "http://localhost:4175", browserName: "chromium" },
  webServer: {
    command: "npm run dev -- --config e2e/credentials/vite.config.ts --host localhost --port 4175 --strictPort",
    cwd: "../..",
    url: "http://localhost:4175",
    reuseExistingServer: false,
  },
});
