import { defineConfig, devices } from "@playwright/test";

// Dedicated port: tests never talk to the dev server on 3000
const PORT = process.env["PORT"] || 3100;

export default defineConfig({
  testDir: "./e2e",
  // Client tests share one seeded account, so tests must not run in parallel
  workers: 1,
  forbidOnly: !!process.env.CI,
  reporter: "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    // Seeds a disposable database, builds the app and serves it
    command: `node e2e/start-server.mjs ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: true,
    timeout: 300_000,
  },
});
