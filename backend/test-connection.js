// test-connection.js
// Quick script to test database connection

const mysql = require('mysql2/promise');
require('dotenv').config();

const config = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || 'CarbonFootprintDB'
};

console.log('\n🔍 Testing Database Connection...\n');
console.log('Configuration:');
console.log(`Host: ${config.host}`);
console.log(`User: ${config.user}`);
console.log(`Database: ${config.database}`);
console.log('\n-----------------------------------\n');

async function testConnection() {
    let connection;
    
    try {
        // Test connection
        console.log('1️⃣ Connecting to database...');
        connection = await mysql.createConnection(config);
        console.log('   ✅ Connection successful!\n');
        
        // Test query
        console.log('2️⃣ Testing query...');
        const [rows] = await connection.query('SELECT DATABASE() as db');
        console.log(`   ✅ Connected to: ${rows[0].db}\n`);
        
        // Check tables
        console.log('3️⃣ Checking tables...');
        const [tables] = await connection.query('SHOW TABLES');
        console.log(`   ✅ Found ${tables.length} tables:\n`);
        
        tables.forEach((table, index) => {
            const tableName = Object.values(table)[0];
            console.log(`      ${index + 1}. ${tableName}`);
        });
        
        // Count records
        console.log('\n4️⃣ Counting records...\n');
        
        const queries = [
            { name: 'Companies', query: 'SELECT COUNT(*) as count FROM Companies' },
            { name: 'Facilities', query: 'SELECT COUNT(*) as count FROM Facilities' },
            { name: 'EnergyUsage', query: 'SELECT COUNT(*) as count FROM EnergyUsage' },
            { name: 'Emissions', query: 'SELECT COUNT(*) as count FROM Emissions' },
            { name: 'Offsets', query: 'SELECT COUNT(*) as count FROM Offsets' },
            { name: 'Reports', query: 'SELECT COUNT(*) as count FROM Reports' }
        ];
        
        for (const { name, query } of queries) {
            const [result] = await connection.query(query);
            console.log(`      ${name}: ${result[0].count} records`);
        }
        
        console.log('\n-----------------------------------');
        console.log('🎉 ALL TESTS PASSED!');
        console.log('✅ Your database is ready to use!');
        console.log('-----------------------------------\n');
        
    } catch (error) {
        console.log('\n-----------------------------------');
        console.log('❌ CONNECTION FAILED!');
        console.log('-----------------------------------\n');
        console.error('Error details:', error.message);
        console.log('\n💡 Troubleshooting tips:\n');
        console.log('1. Check your .env file exists');
        console.log('2. Verify DB_PASSWORD is correct');
        console.log('3. Make sure MySQL is running');
        console.log('4. Confirm database "CarbonFootprintDB" exists');
        console.log('\nRun this in MySQL to create database:');
        console.log('   CREATE DATABASE CarbonFootprintDB;');
        console.log('\n');
        process.exit(1);
    } finally {
        if (connection) {
            await connection.end();
        }
    }
}

testConnection();