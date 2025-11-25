// ============================================
// DATABASE SETUP SCRIPT
// Run: node setup-database.js
// ============================================

const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

async function setupDatabase() {
    console.log('\n╔════════════════════════════════════════╗');
    console.log('║  🌍 Carbon Footprint DB Setup         ║');
    console.log('╚════════════════════════════════════════╝\n');

    let connection;

    try {
        // Step 1: Connect to MySQL (without database)
        console.log('📡 Connecting to MySQL...');
        connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD,
            port: process.env.DB_PORT || 3306,
            multipleStatements: true
        });
        console.log('✅ Connected to MySQL\n');

        // Step 2: Create Database
        console.log('📦 Creating database...');
        await connection.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME}`);
        await connection.query(`USE ${process.env.DB_NAME}`);
        console.log(`✅ Database "${process.env.DB_NAME}" ready\n`);

        // Step 3: Read and Execute create_tables.sql
        console.log('📋 Creating tables...');
        const createTablesPath = path.join(__dirname, '../sql/create_tables.sql');
        
        if (!fs.existsSync(createTablesPath)) {
            throw new Error(`File not found: ${createTablesPath}`);
        }

        const createTablesSql = fs.readFileSync(createTablesPath, 'utf8');
        
        // Split by semicolons and execute each statement
        const statements = createTablesSql
            .split(';')
            .map(s => s.trim())
            .filter(s => s.length > 0 && !s.startsWith('--'));

        for (const statement of statements) {
            if (statement.toUpperCase().includes('CREATE TABLE') || 
                statement.toUpperCase().includes('DROP TABLE')) {
                await connection.query(statement);
            }
        }
        console.log('✅ Tables created successfully\n');

        // Step 4: Show created tables
        const [tables] = await connection.query('SHOW TABLES');
        console.log('📊 Created tables:');
        tables.forEach(table => {
            console.log(`   - ${Object.values(table)[0]}`);
        });
        console.log('');

        // Step 5: Read and Execute insert_data.sql
        console.log('📥 Inserting sample data...');
        const insertDataPath = path.join(__dirname, '../sql/insert_data.sql');
        
        if (!fs.existsSync(insertDataPath)) {
            throw new Error(`File not found: ${insertDataPath}`);
        }

        const insertDataSql = fs.readFileSync(insertDataPath, 'utf8');
        
        const insertStatements = insertDataSql
            .split(';')
            .map(s => s.trim())
            .filter(s => s.length > 0 && !s.startsWith('--'));

        for (const statement of insertStatements) {
            if (statement.toUpperCase().includes('INSERT INTO')) {
                await connection.query(statement);
            }
        }
        console.log('✅ Sample data inserted\n');

        // Step 6: Verify data
        console.log('🔍 Verifying data...');
        const [companies] = await connection.query('SELECT COUNT(*) as count FROM Companies');
        const [facilities] = await connection.query('SELECT COUNT(*) as count FROM Facilities');
        const [emissions] = await connection.query('SELECT COUNT(*) as count FROM Emissions');
        
        console.log(`   Companies: ${companies[0].count}`);
        console.log(`   Facilities: ${facilities[0].count}`);
        console.log(`   Emissions: ${emissions[0].count}`);
        console.log('');

        // Step 7: Show sample data
        console.log('📝 Sample Companies:');
        const [sampleCompanies] = await connection.query('SELECT * FROM Companies LIMIT 3');
        sampleCompanies.forEach(company => {
            console.log(`   - ${company.CompanyName} (${company.Sector})`);
        });
        console.log('');

        console.log('╔════════════════════════════════════════╗');
        console.log('║  ✅ Database Setup Complete!          ║');
        console.log('║                                        ║');
        console.log('║  Next Steps:                           ║');
        console.log('║  1. Run: npm start                     ║');
        console.log('║  2. Open: http://localhost:5000        ║');
        console.log('╚════════════════════════════════════════╝\n');

    } catch (error) {
        console.error('\n❌ Error during setup:', error.message);
        console.error('\n💡 Troubleshooting:');
        console.error('   1. Check MySQL is running');
        console.error('   2. Verify password in backend/.env');
        console.error('   3. Ensure SQL files exist in sql/ folder\n');
        process.exit(1);
    } finally {
        if (connection) {
            await connection.end();
        }
    }
}

// Run setup
setupDatabase();