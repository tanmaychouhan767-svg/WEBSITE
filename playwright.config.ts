import { defineConfig } from "@playwright/test";
import { bookingFixture, testOrigin } from "./tests/fixtures";

const mode = process.env.E2E_MODE ?? "missing";
const configured = mode === "configured" || mode === "preview";
const port = 3182;

export default defineConfig({
  testDir: "./tests",
  workers: 2,
  forbidOnly: Boolean(process.env.CI),
  use: {
    baseURL: "http://127.0.0.1:" + port,
    browserName: "chromium",
    launchOptions: {
      executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
    },
    trace: "retain-on-failure",
  },
  webServer: {
    command: "npm run build && npm start -- --hostname 127.0.0.1 --port " + port,
    port,
    timeout: 120_000,
    env: {
      NEXT_TELEMETRY_DISABLED: "1",
      NEXT_PUBLIC_CALENDLY_URL: configured
        ? bookingFixture
        : mode === "invalid"
          ? "https://calendly.com.invalid/owner/event"
          : "",
      NEXT_PUBLIC_SITE_URL: configured ? testOrigin : "",
      SITE_INDEXABLE: configured ? "true" : "false",
      CONTEXT: mode === "preview" ? "deploy-preview" : "",
    },
  },
});
