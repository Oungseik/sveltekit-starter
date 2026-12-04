import { ORPCError, ValidationError, onError } from "@orpc/server";

export const validationErrorInterceptor = onError((error) => {
  if (
    error instanceof ORPCError &&
    error.code === "BAD_REQUEST" &&
    error.cause instanceof ValidationError
  ) {
    const issues = error.cause.issues;
    const formErrors: string[] = [];
    const fieldErrors: Record<string, string[]> = {};

    for (const issue of issues) {
      if (!issue.path?.length) {
        formErrors.push(issue.message);
        continue;
      }

      const key = issue.path
        .map((segment) => (typeof segment === "object" ? String(segment.key) : String(segment)))
        .join(".");
      (fieldErrors[key] ??= []).push(issue.message);
    }

    throw new ORPCError("INPUT_VALIDATION_FAILED", {
      message: issues.map((issue) => issue.message).join("\n"),
      data: { formErrors, fieldErrors },
      cause: error.cause,
    });
  }

  if (
    error instanceof ORPCError &&
    error.code === "INTERNAL_SERVER_ERROR" &&
    error.cause instanceof ValidationError
  ) {
    console.error(error);
    throw new ORPCError("OUTPUT_VALIDATION_FAILED", {
      cause: error.cause,
    });
  }

  if (!(error instanceof ORPCError) || error.code === "INTERNAL_SERVER_ERROR") {
    console.error(error);
  }
});
