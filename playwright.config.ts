import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: false,
  use: {
    baseURL: "http://localhost:3100",
    screenshot: "only-on-failure",
  },
  projects: [
    { name: "edge", use: { channel: "msedge" } },
    // Safari's engine with iPhone touch and screen settings; tests that set their own viewport keep it.
    { name: "iphone", use: { ...devices["iPhone 15"] } },
  ],
  webServer: {
    command: "npm start -- -p 3100",
    url: "http://localhost:3100",
    reuseExistingServer: false,
    timeout: 60000,
  },
});
