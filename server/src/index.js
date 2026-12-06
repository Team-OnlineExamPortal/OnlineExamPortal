'use strict';

require('dotenv').config();
const mongoose = require('mongoose');
const { createApp } = require('./app');
const { Attempt } = require('./models');
const { startDeadlineWorker } = require('./deadlines');

async function main() {
  const { MONGO_URI, JWT_SECRET, PORT = 5000 } = process.env;
  if (!MONGO_URI) throw new Error('MONGO_URI is not set (see server/.env.example)');
  if (!JWT_SECRET) throw new Error('JWT_SECRET is not set (see server/.env.example)');
  if (JWT_SECRET.length < 32) {
    console.warn('[warn] JWT_SECRET is short; use at least 32 random characters.');
  }

  await mongoose.connect(MONGO_URI);
  await Attempt.init();
  console.log('MongoDB connected');

  const stopDeadlineWorker = startDeadlineWorker();
  const server = createApp().listen(PORT, () => console.log(`OEP API listening on port ${PORT}`));
  // Outlast nginx's upstream keepalive_timeout (55s) so reused connections are never closed under it.
  server.keepAliveTimeout = 65000;
  server.headersTimeout = 66000;
  server.once('close', stopDeadlineWorker);
}

main().catch((err) => {
  console.error('Failed to start server:', err.message);
  process.exit(1);
});
