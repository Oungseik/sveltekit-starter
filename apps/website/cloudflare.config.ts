import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "sveltekit-starter",
    compatibilityDate: "2026-12-01",
    compatibilityFlags: ["nodejs_compat"],
    env: {
      BETTER_AUTH_SECRET: bindings.secret(),
      DATABASE_URL: bindings.secret(),
    },
  },
});
