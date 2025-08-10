import { Client } from 'pg';
import { clientConfig } from './config.js';

export const client = new Client(clientConfig);
