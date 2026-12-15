import { bindings, defineConfig } from "cf/config";

import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig(({ isPreview, mode }) => ({
  worker: {
    name: "younicorn",
    compatibilityDate: "2026-06-03",
    entrypoint,
    observability: {
      enabled: true,
    },
    env: {
      DB: bindings.d1({
        name:
          mode === "development"
            ? "younicorn-local"
            : isPreview
              ? "younicorn-staging"
              : "younicorn-prod",
        id:
          mode === "development"
            ? "younicorn-local-db"
            : isPreview
              ? "a526001d-66c5-4ecb-9893-542e4173b03c"
              : "replace-with-prod-d1-id",
      }),
    },
  },
}));
