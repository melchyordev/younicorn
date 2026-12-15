import { defineConfig } from "oxfmt";

export default defineConfig({
  sortImports: true,
  sortPackageJson: {
    sortScripts: true,
  },
  sortTailwindcss: {
    stylesheet: "./client/src/styles/global.css",
  },
  ignorePatterns: ["./server/.cloudflare/types/index.d.ts"],
});
