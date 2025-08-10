import 'dotenv/config';
import { Client } from 'pg';
import { clientConfig } from '../config.js';

const { user, password, database, host } = clientConfig;

export async function createDatabase() {
  try {
    console.log(`Creating database ${database}...`);

    const client = new Client({ user, password, host });
    await client.connect();

    const { rows } = await client.query(`
      SELECT datname FROM pg_database 
      WHERE datname = '${database}';
    `);

    if (rows.length) {
      console.log(`Database '${database}' already exists.`);
    } else {
      await client.query(`CREATE DATABASE ${database};`);

      console.log(`Database '${database}' created successfully!`);
    }
  } catch (error) {
    console.log(error);
  }
}
