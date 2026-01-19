import mysql from "mysql2/promise";
import fs from "fs";

const pool = mysql.createPool({
  uri: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: true }
});

async function importUsers() {
  try {
    // 读取备份文件
    const backup = JSON.parse(fs.readFileSync("/home/ubuntu/upload/contacts_backup.json", "utf-8"));
    
    console.log(`准备导入 ${backup.users.length} 个用户...`);
    
    let imported = 0;
    let skipped = 0;
    
    for (const user of backup.users) {
      try {
        // 使用原生SQL插入
        const [result] = await pool.query(`
          INSERT INTO users (
            openId, username, name, email, loginMethod, password, passwordHash, 
            role, userType, avatar, points, familyId, sharingEnabled, 
            isLocked, failedLoginAttempts, lastFailedLogin,
            createdAt, updatedAt, lastSignedIn
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, [
          user.openId,
          user.username,
          user.name,
          user.email,
          user.loginMethod,
          null, // password字段留空
          user.passwordHash,
          user.role === 'super_admin' ? 'admin' : (user.role === 'parent' || user.role === 'baby' ? 'user' : user.role),
          user.userType,
          user.avatar,
          user.points || 0,
          user.familyId,
          user.sharingEnabled || 0,
          user.isLocked || 0,
          user.failedLoginAttempts || 0,
          user.lastFailedLogin,
          new Date(user.createdAt),
          new Date(user.updatedAt),
          new Date(user.lastSignedIn)
        ]);
        
        imported++;
        if (imported % 10 === 0) {
          console.log(`已导入 ${imported} 个用户...`);
        }
      } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
          skipped++;
        } else {
          console.error(`导入用户 ${user.openId} (${user.name}) 失败:`, error.message);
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
