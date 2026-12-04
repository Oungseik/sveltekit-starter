// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
import type { RouterClient } from "@orpc/server";
import type { DehydratedState } from "@tanstack/svelte-query";

import type { AuthSession } from "#lib/server/auth";
import type { Router } from "#lib/server/orpc/router";

declare global {
  namespace App {
    // interface Error {}
    interface Locals {
      session: AuthSession | null;
    }
    // interface PageData {}
    // interface PageState {}
    // interface Platform {}
  }

  var $client: RouterClient<Router> | undefined;
  interface Window {
    dehydrated: DehydratedState;
  }
}
