// server/src/config/env.config.js
//
// Purpose
//   Single source of truth for environment configuration.
//   Loads `server/.env` into process.env (via dotenv) and exports a frozen
//   `env` object, so the rest of the application never reads process.env
//   directly. Sensible defaults keep the server bootable even without a
//   `.env` file, which is why no `.env` is required for local development.

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

// Resolve this file's own directory so the `.env` path stays correct no
// matter which working directory the process is started from.
const currentDir = path.dirname(fileURLToPath(import.meta.url));

// Load server/.env. Real environment variables always win over the file —
// dotenv does not overwrite variables that are already set.
dotenv.config({ path: path.resolve(currentDir, '../../.env') });

/** Parse a port number, falling back when it is missing or invalid. */
function parsePort(raw, fallback) {
  const port = Number.parseInt(raw, 10);
  return Number.isInteger(port) && port >= 1 && port <= 65535 ? port : fallback;
}

export const env = Object.freeze({
  NODE_ENV: process.env.NODE_ENV ?? 'development',
  PORT: parsePort(process.env.PORT, 5000),
  // Origin allowed by CORS — the Vite dev server by default.
  CLIENT_ORIGIN: process.env.CLIENT_ORIGIN ?? 'http://localhost:5173',
  MONGODB_URI: process.env.MONGODB_URI,
});

export const isProduction = env.NODE_ENV === 'production';
export const isDevelopment = env.NODE_ENV === 'development';
