import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import { users } from "./drizzle/schema.ts";

const pool = mysql.createPool({
  uri: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: true }
});

const db = drizzle(pool);

const allUsers = await db.select().from(users);
console.log("数据库中的所有用户：");
console.log(JSON.stringify(allUsers, null, 2));

await pool.end();
