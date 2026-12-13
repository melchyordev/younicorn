import { defineConfig } from "oxfmt";

export default defineConfig({
  sortImports: true,
  sortPackageJson: {
    sortScripts: true,
  },
  sortTailwindcss: {
    stylesheet: "./src/client/styles/global.css",
  },
  ignorePatterns: [".cloudflare/types/index.d.ts", "worker-configuration.d.ts"],
});
