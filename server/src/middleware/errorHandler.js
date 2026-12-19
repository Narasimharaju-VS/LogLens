// server/src/middleware/errorHandler.js
//
// Purpose
//   Centralised error handling for the whole API. Any route can call
//   `next(err)` — and in Express 5 a thrown error in an async handler is
//   forwarded automatically — and this module turns it into one consistent
//   JSON response shape, so errors never look different from endpoint to
//   endpoint.
//
//   Exports:
//     - ApiError        : error class for expected ("operational") failures,
//                         e.g. `next(new ApiError(400, 'Invalid input'))`
//     - notFoundHandler : middleware that converts unknown routes into a 404
//     - errorHandler    : the final error-handling middleware (must stay last)

import { isProduction } from '../config/env.config.js';

/** Error for known, expected failures — bad input, missing route, and so on. */
export class ApiError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
    this.isOperational = true;
  }
}

/**
 * Catches requests that matched no route and forwards them to the error
 * handler as a 404, so unknown paths get the same JSON shape as other errors.
 */
export function notFoundHandler(req, _res, next) {
  next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`));
}

/**
 * Final error-handling middleware. Express recognises it by its 4-parameter
 * signature (err, req, res, next) — all four parameters must stay, even the
 * unused ones, or Express will treat it as normal middleware.
 *
 * Unexpected errors (no statusCode) are logged in full on the server and
 * reported to the client as a generic 500, so stack traces and internal
 * details never leak in production.
 */
export function errorHandler(err, _req, res, _next) {
  const statusCode = err?.statusCode ?? err?.status ?? 500;
  const isOperational = statusCode !== 500 || err?.isOperational === true;

  // Full detail goes to the server log. A proper structured logger replaces
  // console.error once the logging module of LogLens itself is built.
  console.error(`[error] ${statusCode} — ${err?.message ?? err}`);
  if (!isOperational && err?.stack) {
    console.error(err.stack);
  }

  const message =
    isOperational || !isProduction
      ? err?.message ?? 'Internal server error'
      : 'Internal server error';

  res.status(statusCode).json({
    success: false,
    error: {
      statusCode,
      message,
    },
  });
}
