const ROOT_KEY = "@subhx";

/** HttpOnly cookie key for the OAuth refresh token (set by BFF API routes only). */
export const LS_KEY = {
  refresh_token: `${ROOT_KEY}:refresh`,
};

/** Shared options for the refresh token HttpOnly cookie. */
export const REFRESH_COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  maxAge: 7 * 24 * 60 * 60,
  path: "/",
};

export const RESPONSE_STATUS = {
  success: "SUCCESS",
  failure: "FAILURE",
  serverError: "SERVER_ERROR",
  badRequest: "BAD_REQUEST",
  recordNotFound: "RECORD_NOT_FOUND",
  validationError: "VALIDATION_ERROR",
  unauthorized: "UNAUTHORIZED",
};
