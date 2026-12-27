import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    globalSetup: ["tests/global-setup.js"],
    expect: { requireAssertions: true },
    testTimeout: 15000,
    hookTimeout: 60000,
  },
});
