import { BETTER_AUTH_SECRET } from "$app/env/private";
import { getRequestEvent } from "$app/server";
import { schema } from "@repo/db/schema/auth";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { sveltekitCookies } from "better-auth/svelte-kit";

import { db } from "#lib/server/db";

export const auth = betterAuth({
  database: drizzleAdapter(db, { provider: "pg", schema }),

  session: {
    cookieCache: {
      enabled: true,
      maxAge: 5 * 60,
    },
  },

  secret: BETTER_AUTH_SECRET,

  emailAndPassword: {
    enabled: true,
    autoSignIn: false,
  },

  plugins: [sveltekitCookies(getRequestEvent)],
});

export type AuthSession = typeof auth.$Infer.Session;
