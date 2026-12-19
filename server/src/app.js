// server/src/app.js
//
// Purpose
//   Builds and configures the Express application — nothing else. It wires
//   up the middleware chain and the routes, then exports the configured
//   `app`. It deliberately does NOT listen on a port: `src/server.js` owns
//   startup. That split keeps the app importable for tests without binding
//   a port, and keeps application configuration separate from process
//   concerns, which was a core requirement of this setup.

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { env } from './config/env.config.js';
import authRoutes from './routes/auth.routes.js';
import logRoutes from './routes/log.routes.js';
import { notFoundHandler, errorHandler } from './middleware/errorHandler.js';

const app = express();

// --- Middleware (order matters) ---

// Helmet sets security-related HTTP response headers (CSP, frame options,
// HSTS, no-sniff, and friends). First in the chain so every response,
// including errors, carries the security headers.
app.use(helmet());

// CORS: allow requests from the configured frontend origin (the Vite dev
// server by default). The value comes from env.config.js, so production can
// point it at the real domain without a code change.
app.use(cors({ origin: env.CLIENT_ORIGIN }));

// Parse JSON request bodies into `req.body`. Malformed JSON produces a
// body-parser error with status 400, which the centralised errorHandler
// turns into a clean JSON response.
app.use(express.json());
app.use('/api/auth', authRoutes);

// --- Routes ---

// Liveness probe for uptime checks, load balancers and orchestrators.
app.get('/api/health', (_req, res) => {
  res.status(200).json({
    success: true,
    data: {
      status: 'OK',
      service: 'loglens-api',
      environment: env.NODE_ENV,
      timestamp: new Date().toISOString(),
    },
  });
});
app.use('/api/logs', logRoutes);

// --- Error handling (must stay last) ---

// Unknown routes become a 404, and every other error funnels into one
// response shape. Both are defined in middleware/errorHandler.js.
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
