import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: ".",
  testMatch: "gallery.fixture.ts",
  use: { baseURL: "http://localhost:4174", browserName: "chromium" },
  webServer: {
    command: "npm run dev -- --config e2e/gallery/vite.config.ts --host localhost --port 4174 --strictPort",
    cwd: "../..",
    url: "http://localhost:4174",
    reuseExistingServer: false,
  },
});
