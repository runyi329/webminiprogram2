import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import { users } from "./drizzle/schema.ts";
import fs from "fs";

const pool = mysql.createPool({
  uri: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: true }
});

const db = drizzle(pool);

async function importUsers() {
  try {
    // 读取备份文件
    const backup = JSON.parse(fs.readFileSync("/home/ubuntu/upload/contacts_backup.json", "utf-8"));
    
    console.log(`准备导入 ${backup.users.length} 个用户...`);
    
    let imported = 0;
    let skipped = 0;
    
    for (const user of backup.users) {
      try {
        await db.insert(users).values({
          openId: user.openId,
          name: user.name,
          email: user.email,
          loginMethod: user.loginMethod,
          role: user.role === 'super_admin' ? 'admin' : user.role,
          password: user.passwordHash, // 使用password字段存储passwordHash
          createdAt: new Date(user.createdAt),
          updatedAt: new Date(user.updatedAt),
          lastSignedIn: new Date(user.lastSignedIn),
        });
        imported++;
        if (imported % 10 === 0) {
          console.log(`已导入 ${imported} 个用户...`);
        }
      } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
          skipped++;
        } else {
          console.error(`导入用户 ${user.openId} 失败:`, error.message);
        }
      }
    }
    
    console.log(`\n导入完成！`);
    console.log(`- 成功导入: ${imported} 个用户`);
    console.log(`- 跳过重复: ${skipped} 个用户`);
    
  } catch (error) {
    console.error("导入失败:", error);
  } finally {
    await pool.end();
  }
}

importUsers();
