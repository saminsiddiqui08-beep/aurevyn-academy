import { defineConfig, devices } from "@playwright/test";

const port = Number(process.env.PORT ?? 3200);
const chromePath = process.env.CHROME_PATH;

export default defineConfig({
  testDir: "tests/e2e",
  timeout: 60_000,
  expect: { timeout: 10_000 },
  fullyParallel: false,
  workers: process.env.CI ? 2 : 1,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"]],
  use: {
    baseURL: `http://localhost:${port}`,
    timezoneId: "Asia/Dhaka",
    locale: "en-GB",
    trace: "retain-on-failure",
  },
  webServer: {
    command: `npx next start -p ${port}`,
    url: `http://localhost:${port}`,
    reuseExistingServer: true,
    timeout: 120_000,
  },
  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1440, height: 900 },
        ...(chromePath ? { launchOptions: { executablePath: chromePath } } : {}),
      },
    },
    ...(process.env.WEBKIT
      ? [
          {
            name: "webkit",
            use: { ...devices["Desktop Safari"], viewport: { width: 1440, height: 900 } },
          },
        ]
      : []),
  ],
});
