import mysql from 'mysql2/promise';

const DATABASE_URL = process.env.DATABASE_URL || 'mysql://XTqR3P9v8tSgKnm.a50f4dd2e0aa:Ba9vOSxsX44g116pXAKU@gateway03.us-east-1.prod.aws.tidbcloud.com:4000/dWfvfUieyVkmVGc44bjad7?ssl={"rejectUnauthorized":true}';

async function testConnection() {
  try {
    console.log('Testing database connection...');
    
    const connection = await mysql.createConnection(DATABASE_URL);
    console.log('✅ Connected to database');
    
    // Test 1: Count tables
    const [tables] = await connection.query(`
      SELECT COUNT(*) as count 
      FROM information_schema.tables 
      WHERE table_schema = 'dWfvfUieyVkmVGc44bjad7'
    `);
    console.log(`✅ Tables count: ${tables[0].count}`);
    
    // Test 2: Count users
    const [users] = await connection.query('SELECT COUNT(*) as count FROM users');
    console.log(`✅ Users count: ${users[0].count}`);
    
    // Test 3: Get jiang user
    const [jiangUser] = await connection.query('SELECT id, username, name, role FROM users WHERE username = ?', ['jiang']);
    if (jiangUser.length > 0) {
      console.log('✅ Found jiang user:', jiangUser[0]);
    } else {
      console.log('❌ jiang user not found');
    }
    
    // Test 4: Count contacts for jiang
    if (jiangUser.length > 0) {
      const [contacts] = await connection.query('SELECT COUNT(*) as count FROM contacts WHERE parent_user_id = ?', [jiangUser[0].id]);
      console.log(`✅ Contacts for jiang: ${contacts[0].count}`);
    }
    
    // Test 5: Check feature_definitions table
    const [features] = await connection.query('SELECT COUNT(*) as count FROM feature_definitions');
    console.log(`✅ Feature definitions count: ${features[0].count}`);
    
    await connection.end();
    console.log('\n✅ All tests passed! Database is working correctly.');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

testConnection();
