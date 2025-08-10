import 'dotenv/config';
import express from 'express';
import { router } from './router.js';
import { client } from './database/index.js';
import { createDatabase } from './database/utils/create-database.js';
import { runMigrations } from './database/utils/run-migrations.js';

process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
});

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled Rejection:', reason);
});

const PORT = process.env.APP_PORT || 3000;

const app = express();

app.use(express.json());
app.use(router);

await client.connect();
await createDatabase();
console.log('Connected to the database');
await runMigrations();

app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});
