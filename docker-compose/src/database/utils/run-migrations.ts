import 'dotenv/config';
import { Client } from 'pg';
import { clientConfig } from '../config.js';

const { user, password, database, host } = clientConfig;

export async function runMigrations() {
  try {
    console.log(`Running migrations for database ${database}...`);

    const client = new Client({ user, password, host, database });
    await client.connect();

    const { rows } = await client.query(`
        SELECT table_name
        FROM information_schema.tables
        WHERE table_schema = 'public'
        AND table_name = 'users';
    `);

    if (rows.length) {
      console.log(`Table 'users' already exists.`);
    } else {
      await client.query(`
        CREATE TABLE users (
          id SERIAL PRIMARY KEY,
          name VARCHAR(100) NOT NULL,
          email VARCHAR(100) NOT NULL UNIQUE
        );
      `);

      console.log(`Table 'users' created successfully!`);
    }
  } catch (error) {
    console.log(error);
  }
}
