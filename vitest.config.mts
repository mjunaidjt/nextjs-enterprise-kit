import react from "@vitejs/plugin-react";
import { loadEnv } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { defineConfig } from "vitest/config";

// More info at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon
export default defineConfig({
  plugins: [tsconfigPaths(), react()],
  test: {
    globals: true,
    // This is needed by @testing-library to be cleaned up after each test
    environment: "jsdom",
    coverage: {
      reporter: ["text", "json", "html"],
      include: ["src/**/*"],
      exclude: ["src/**/*.stories.{js,jsx,ts,tsx}", "**/*.d.ts", "**/mocks/**", "**/__tests__/**"],
    },
    projects: [{
      extends: true,
      test: {
        name: "ui",
        environment: "jsdom",
        include: ["src/**/*.{test,spec}.{tsx,jsx}", "src/hooks/**/*.{test,spec}.{ts,tsx,js,jsx}"],
      },
    }, {
      extends: true,
      test: {
        name: "unit",
        environment: "node",
        include: ["src/**/*.{test,spec}.{ts,js}"],
      },

    }],
    setupFiles: ["./vitest.setup.ts"],
    env: loadEnv("", process.cwd(), ""),
  },
});
