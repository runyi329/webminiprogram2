import mysql from 'mysql2/promise';
import fs from 'fs';

const connection = await mysql.createConnection({
  host: 'gateway03.us-east-1.prod.aws.tidbcloud.com',
  port: 4000,
  user: 'XTqR3P9v8tSgKnm.2873cad20b7f',
  password: '1A7D0ngwZo6jJ4Faq9jt',
  database: 'VmDUuhTUMTJxLjPQovhMxC',
  ssl: { rejectUnauthorized: true }
});

const backup = JSON.parse(fs.readFileSync('/home/ubuntu/upload/contacts_backup.json', 'utf-8'));

console.log(`准备导入 ${backup.users.length} 个用户...`);

let imported = 0;
for (const user of backup.users) {
  try {
    await connection.execute(
      `INSERT INTO users (id, username, name, email, avatar, loginMethod, role, userType, passwordHash, familyId, parentId, birthDate, gender, points, stars, createdAt, updatedAt, lastLoginAt)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        user.id,
        user.username,
        user.name,
        user.email || null,
        user.avatar || null,
        user.loginMethod || 'password',
        user.role || 'parent',
        user.userType || 'parent',
        user.passwordHash,
        user.familyId || null,
        user.parentId || null,
        user.birthDate || null,
        user.gender || null,
        user.points || 0,
        user.stars || 0,
        user.createdAt,
        user.updatedAt,
        user.lastLoginAt || null
      ]
    );
    imported++;
  } catch (error) {
    console.error(`导入用户 ${user.username} 失败:`, error.message);
  }
}

console.log(`导入完成！成功导入 ${imported} 个用户`);
await connection.end();
