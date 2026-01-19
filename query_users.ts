import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import { users } from "./drizzle/schema";

async function queryUsers() {
  const pool = mysql.createPool({
    uri: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: true }
  });

  const db = drizzle(pool);

  try {
    const allUsers = await db.select({
      id: users.id,
      username: users.username,
      name: users.name,
      role: users.role,
      email: users.email,
    }).from(users);
    
    console.log(`\n找到 ${allUsers.length} 个用户：\n`);
    allUsers.forEach(user => {
      console.log(`- ID: ${user.id}, 用户名: ${user.username}, 姓名: ${user.name}, 角色: ${user.role}`);
    });
    
    // 特别查找jiang和hyy329
    const jiang = allUsers.find(u => u.username === 'jiang');
    const hyy329 = allUsers.find(u => u.username === 'hyy329');
    
    console.log('\n特定账户检查：');
    console.log(`jiang账户: ${jiang ? '✓ 存在' : '✗ 不存在'}`);
    console.log(`hyy329账户: ${hyy329 ? '✓ 存在' : '✗ 不存在'}`);
    
  } catch (error) {
    console.error('查询失败:', error);
  } finally {
    await pool.end();
  }
}

queryUsers();
