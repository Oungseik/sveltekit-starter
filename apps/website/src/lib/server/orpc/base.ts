import { os as base } from "@orpc/server";
import { type } from "arktype";

import type { AuthSession } from "#lib/server/auth";

export type ORPCContext = {
  session: AuthSession | null;
};

const inputValidationErrorData = type({
  formErrors: "string[]",
  fieldErrors: "Record<string, string[]>",
});

export const os = base.$context<ORPCContext>().errors({
  FORBIDDEN: {},
  NOT_FOUND: {},
  INTERNAL_SERVER_ERROR: {},
  INPUT_VALIDATION_FAILED: {
    data: inputValidationErrorData,
  },
});

export const authMiddleware = os
  .errors({
    UNAUTHORIZED: {},
  })
  .middleware(async ({ context, next, errors }) => {
    const session = context.session;
    if (!session) {
      throw errors.UNAUTHORIZED();
    }

    return next({ context: { session } });
  });

export const authedOs = os.use(authMiddleware);
