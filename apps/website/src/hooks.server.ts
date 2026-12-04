import { building } from "$app/env";
import { type Handle, sequence } from "@sveltejs/kit/hooks";
import { isAuthPath, svelteKitHandler } from "better-auth/svelte-kit";

import { paraglideMiddleware } from "#lib/paraglide/server";
import { auth } from "#lib/server/auth";
import { client } from "#lib/server/orpc/router";
import { rateLimiter } from "#lib/server/rate-limit";

globalThis.$client = client;

function getClientIP(event: Parameters<Handle>[0]["event"]): string | null {
  const cfIP = event.request.headers.get("CF-Connecting-IP")?.trim();
  if (cfIP) return cfIP;

  const forwardedFor = event.request.headers.get("X-Forwarded-For");
  if (forwardedFor) {
    const firstIP = forwardedFor.split(",")[0]?.trim();
    if (firstIP) return firstIP;
  }

  try {
    return event.getClientAddress();
  } catch {
    return null;
  }
}

function isRateLimitedPath(pathname: string): boolean {
  return pathname.startsWith("/rpc") || pathname.startsWith("/api/auth");
}

const rateLimitHandle: Handle = async ({ event, resolve }) => {
  if (building || !isRateLimitedPath(event.url.pathname)) {
    return resolve(event);
  }

  const clientIP = getClientIP(event);
  if (clientIP === null) {
    return resolve(event);
  }

  const cost = event.request.method === "GET" || event.request.method === "OPTIONS" ? 1 : 2;
  try {
    await rateLimiter.consume(clientIP, cost);
  } catch {
    return new Response("Too many requests", { status: 429 });
  }

  return resolve(event);
};

const authHandle: Handle = async ({ event, resolve }) => {
  if (!building && !isAuthPath(event.url.toString(), auth.options)) {
    event.locals.session = await auth.api.getSession({
      headers: event.request.headers,
    });
  } else {
    event.locals.session = null;
  }

  return svelteKitHandler({ event, resolve, auth, building });
};

const handleParaglide: Handle = ({ event, resolve }) =>
  paraglideMiddleware(event.request, ({ request, locale }) =>
    resolve(
      { ...event, request },
      {
        transformPageChunk: ({ html }) => html.replace("%paraglide.lang%", locale),
      },
    ),
  );

export const handle: Handle = sequence(rateLimitHandle, authHandle, handleParaglide);
