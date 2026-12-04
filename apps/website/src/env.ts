import { building } from "$app/env";
import { defineEnvVars } from "@sveltejs/kit/env";

function requiredAtRuntime(name: string) {
  return (value: string | undefined): string => {
    if (value && value.length > 0) {
      return value;
    }
    if (building) {
      return "";
    }
    throw new Error(`${name} must be set at runtime`);
  };
}

export const variables = defineEnvVars({
  BETTER_AUTH_SECRET: {
    description: "Secret used by Better Auth to sign cookies and tokens.",
    schema: requiredAtRuntime("BETTER_AUTH_SECRET"),
  },
  DATABASE_URL: {
    description: "PostgreSQL connection string.",
    schema: requiredAtRuntime("DATABASE_URL"),
  },
});
