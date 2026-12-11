import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const root = (path) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      infra: root("./infra"),
      tests: root("./tests"),
    },
  },
  test: {
    fileParallelism: false,
    testTimeout: 60000,
    hookTimeout: 60000,
  },
});
