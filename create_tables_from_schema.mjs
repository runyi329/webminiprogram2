import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import * as schema from './drizzle/schema.ts';

const connection = await mysql.createConnection({
  host: 'gateway03.us-east-1.prod.aws.tidbcloud.com',
  port: 4000,
  user: 'XTqR3P9v8tSgKnm.2873cad20b7f',
  password: '1A7D0ngwZo6jJ4Faq9jt',
  database: 'VmDUuhTUMTJxLjPQovhMxC',
  ssl: { rejectUnauthorized: true }
});

const db = drizzle(connection, { schema, mode: 'default' });

console.log('Database connection established');
console.log('Tables will be created by drizzle-kit push');

await connection.end();
