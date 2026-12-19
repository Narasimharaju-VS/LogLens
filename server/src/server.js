import app from './app.js';
import { env } from './config/env.config.js';
import connectDB from './config/db.config.js';
import mongoose from 'mongoose';

let server;

const startServer = async () => {
  try {
    // Step 1: Connect to MongoDB
    await connectDB();

    // Step 2: Start Express server
    server = app.listen(env.PORT, () => {
      console.log(
        `LogLens API listening on http://localhost:${env.PORT} [${env.NODE_ENV}]`
      );
    });
  } catch (error) {
    console.error('Server startup failed:', error.message);
    process.exit(1);
  }
};

// Graceful shutdown
const shutdown = async (signal) => {
  console.log(`\n${signal} received. Shutting down...`);

  if (server) {
    server.close(async () => {
      await mongoose.disconnect();
      console.log('HTTP server and MongoDB connection closed.');
      process.exit(0);
    });
  } else {
    await mongoose.disconnect();
    process.exit(0);
  }
};

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

startServer();