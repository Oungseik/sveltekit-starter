import { COMMON_ERROR_STATUS_MAP } from "@orpc/server";
import { RPCHandler } from "@orpc/server/fetch";
import { BatchHandlerPlugin } from "@orpc/server/plugins";

import { validationErrorInterceptor } from "#lib/server/orpc/interceptors";
import { router } from "#lib/server/orpc/router";

import type { RequestHandler } from "./$types";

const handler = new RPCHandler(router, {
  errorStatusMap: {
    ...COMMON_ERROR_STATUS_MAP,
    INPUT_VALIDATION_FAILED: 422,
    OUTPUT_VALIDATION_FAILED: 500,
  },
  plugins: [new BatchHandlerPlugin()],
  clientInterceptors: [validationErrorInterceptor],
});

const handle: RequestHandler = async ({ request, locals }) => {
  const { response } = await handler.handle(request, {
    prefix: "/rpc",
    context: { session: locals.session ?? null },
  });

  return response ?? new Response("Not Found", { status: 404 });
};

export const POST = handle;
export const PUT = handle;
export const PATCH = handle;
export const DELETE = handle;
