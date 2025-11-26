const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
const path = require('path');
require('dotenv').config();
const app = express();
const PORT = process.env.PORT || 5001;

// Production CORS configuration
// Production CORS configuration
// Production CORS configuration
const allowedOrigins = [
    'https://carbon-tracker-mocha.vercel.app',  // Your Vercel frontend
    'http://localhost:5001',  // Local development
    'http://localhost:3000'   // Alternative local port
];

app.use(cors({
    origin: function(origin, callback) {
        if (!origin) return callback(null, true);
        
        if (allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(null, true); // Allow all for now
        }
    },
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../frontend')));

// Database connection pool with SSL for Aiven
const isProduction = process.env.NODE_ENV === 'production';

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT || 3306,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    // Only use SSL in production (Aiven)
    ...(isProduction && {
        ssl: {
            rejectUnauthorized: false  // Aiven uses self-signed certs
        }
    })
});
// Test database connection
pool.getConnection()
    .then(conn => {
        console.log('✅ Database connected successfully!');
        conn.release();
    })
    .catch(err => {
        console.error('❌ Database connection failed:', err.message);
        console.error('💡 Fix: Check environment variables and Aiven MySQL credentials');
    });

// ============================================
// AI PREDICTION LOGIC
// ============================================
function predictEmissions(historicalData) {
    if (historicalData.length < 2) {
        return { 
            predictions: [], 
            trend: 'insufficient_data',
            recommendation: 'Need more historical data for predictions'
        };
    }

    // Simple linear regression
    const n = historicalData.length;
    let sumX = 0, sumY = 0, sumXY = 0, sumX2 = 0;
    
    historicalData.forEach((point, i) => {
        sumX += i;
        sumY += point.emissions;
        sumXY += i * point.emissions;
        sumX2 += i * i;
    });
    
    const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
    const intercept = (sumY - slope * sumX) / n;
    
    // Generate 3-month predictions
    const predictions = [];
    for (let i = 0; i < 3; i++) {
        const monthIndex = n + i;
        const predicted = slope * monthIndex + intercept;
        predictions.push({
            month: i + 1,
            predicted_emissions: Math.max(0, Math.round(predicted * 100) / 100)
        });
    }
    
    const trend = slope > 5 ? 'increasing' : slope < -5 ? 'decreasing' : 'stable';
    const avgEmissions = sumY / n;
    
    let recommendation = '';
    if (trend === 'increasing') {
        recommendation = 'Emissions are rising. Consider: 1) Renewable energy adoption 2) Process optimization 3) Carbon offset programs';
    } else if (trend === 'decreasing') {
        recommendation = 'Good progress! Maintain current initiatives and explore further reductions.';
    } else {
        recommendation = 'Emissions are stable. Set reduction targets and track progress.';
    }
    
    return { 
        predictions, 
        trend, 
        recommendation, 
        avgEmissions: Math.round(avgEmissions) 
    };
}

// ============================================
// API ROUTES
// ============================================

// Health check
app.get('/api/health', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT 1');
        res.json({ 
            status: 'healthy',
            database: 'connected',
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        res.status(500).json({ 
            status: 'unhealthy',
            database: 'disconnected',
            error: error.message 
        });
    }
});

// ==================== COMPANIES API ====================

// Get all companies
app.get('/api/companies', async (req, res) => {
    try {
        const [rows] = await pool.query(
            'SELECT DISTINCT CompanyID, CompanyName, Sector, Country, EstablishedYear FROM Companies ORDER BY CompanyName'
        );
        res.json({ success: true, data: rows });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Add company
app.post('/api/companies', async (req, res) => {
    try {
        const { CompanyName, Sector, Country, EstablishedYear } = req.body;
        const [result] = await pool.query(
            'INSERT INTO Companies (CompanyName, Sector, Country, EstablishedYear) VALUES (?, ?, ?, ?)',
            [CompanyName, Sector, Country, EstablishedYear]
        );
        res.json({ 
            success: true, 
            message: 'Company added successfully',
            companyId: result.insertId 
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// ==================== FACILITIES API ====================

// Get all facilities
app.get('/api/facilities', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT f.*, c.CompanyName 
            FROM Facilities f
            JOIN Companies c ON f.CompanyID = c.CompanyID
            ORDER BY f.FacilityName
        `);
        res.json({ success: true, data: rows });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Add facility
app.post('/api/facilities', async (req, res) => {
    try {
        const { CompanyID, FacilityName, Location, FacilityType } = req.body;
        const [result] = await pool.query(
            'INSERT INTO Facilities (CompanyID, FacilityName, Location, FacilityType) VALUES (?, ?, ?, ?)',
            [CompanyID, FacilityName, Location, FacilityType]
        );
        res.json({ 
            success: true, 
            message: 'Facility added successfully',
            facilityId: result.insertId 
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// ==================== ENERGY USAGE API ====================

// Get all energy usage
app.get('/api/energy-usage', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT e.*, f.FacilityName, c.CompanyName
            FROM EnergyUsage e
            JOIN Facilities f ON e.FacilityID = f.FacilityID
            JOIN Companies c ON f.CompanyID = c.CompanyID
            ORDER BY e.UsageDate DESC
        `);
        res.json({ success: true, data: rows });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Add energy usage
app.post('/api/energy-usage', async (req, res) => {
    try {
        const { FacilityID, UsageDate, EnergySource, EnergyConsumed, Unit } = req.body;
        const [result] = await pool.query(
            'INSERT INTO EnergyUsage (FacilityID, UsageDate, EnergySource, EnergyConsumed, Unit) VALUES (?, ?, ?, ?, ?)',
            [FacilityID, UsageDate, EnergySource, EnergyConsumed, Unit]
        );
        res.json({ 
            success: true, 
            message: 'Energy usage logged successfully',
            usageId: result.insertId 
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// ==================== EMISSIONS API ====================

// Get all emissions
app.get('/api/emissions', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT e.*, f.FacilityName, c.CompanyName
            FROM Emissions e
            JOIN Facilities f ON e.FacilityID = f.FacilityID
            JOIN Companies c ON f.CompanyID = c.CompanyID
            ORDER BY e.EmissionDate DESC
        `);
        res.json({ success: true, data: rows });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Add emission
app.post('/api/emissions', async (req, res) => {
    try {
        const { FacilityID, EmissionDate, CO2Equivalent, EmissionSource } = req.body;
        const [result] = await pool.query(
            'INSERT INTO Emissions (FacilityID, EmissionDate, CO2Equivalent, EmissionSource) VALUES (?, ?, ?, ?)',
            [FacilityID, EmissionDate, CO2Equivalent, EmissionSource]
        );
        res.json({ 
            success: true, 
            message: 'Emission recorded successfully',
            emissionId: result.insertId 
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// ==================== OFFSETS API ====================

// Get all offsets
app.get('/api/offsets', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT o.*, c.CompanyName
            FROM Offsets o
            JOIN Companies c ON o.CompanyID = c.CompanyID
            ORDER BY o.OffsetDate DESC
        `);
        res.json({ success: true, data: rows });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Add offset
app.post('/api/offsets', async (req, res) => {
    try {
        const { CompanyID, OffsetType, OffsetAmount, OffsetDate, Description } = req.body;
        const [result] = await pool.query(
            'INSERT INTO Offsets (CompanyID, OffsetType, OffsetAmount, OffsetDate, Description) VALUES (?, ?, ?, ?, ?)',
            [CompanyID, OffsetType, OffsetAmount, OffsetDate, Description]
        );
        res.json({ 
            success: true, 
            message: 'Offset added successfully',
            offsetId: result.insertId 
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// ==================== ANALYTICS API ====================

// Get dashboard statistics
app.get('/api/stats', async (req, res) => {
    try {
        const [companies] = await pool.query('SELECT COUNT(*) as count FROM Companies');
        const [facilities] = await pool.query('SELECT COUNT(*) as count FROM Facilities');
        const [emissions] = await pool.query('SELECT COALESCE(SUM(CO2Equivalent), 0) as total FROM Emissions');
        const [offsets] = await pool.query('SELECT COALESCE(SUM(OffsetAmount), 0) as total FROM Offsets');
        
        res.json({
            success: true,
            data: {
                totalCompanies: companies[0].count,
                totalFacilities: facilities[0].count,
                totalEmissions: emissions[0].total,
                totalOffsets: offsets[0].total
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Get emissions by company
app.get('/api/emissions-by-company', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT 
                c.CompanyName,
                c.Sector,
                SUM(e.CO2Equivalent) AS TotalEmissions
            FROM Companies c
            JOIN Facilities f ON c.CompanyID = f.CompanyID
            JOIN Emissions e ON f.FacilityID = e.FacilityID
            GROUP BY c.CompanyID, c.CompanyName, c.Sector
            ORDER BY TotalEmissions DESC
        `);
        res.json({ success: true, data: rows });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// ==================== AI PREDICTIONS API ====================

// Get AI predictions for company
app.get('/api/predictions/:companyId', async (req, res) => {
    try {
        const { companyId } = req.params;
        
        let query = `
            SELECT 
                DATE_FORMAT(e.EmissionDate, '%Y-%m') as month,
                SUM(e.CO2Equivalent) as emissions
            FROM Emissions e
            JOIN Facilities f ON e.FacilityID = f.FacilityID
        `;
        
        const params = [];
        if (companyId) {
            query += ` WHERE f.CompanyID = ?`;
            params.push(companyId);
        }
        
        query += ` GROUP BY DATE_FORMAT(e.EmissionDate, '%Y-%m') ORDER BY month`;
        
        const [rows] = await pool.query(query, params);
        const predictions = predictEmissions(rows);
        
        res.json({ success: true, ...predictions });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// ==================== FRONTEND ROUTES ====================

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

app.get('/dashboard', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/dashboard.html'));
});

app.get('/data-entry', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/data-entry.html'));
});

app.get('/app', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/app.html'));
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

// ==================== START SERVER ====================

app.listen(PORT, () => {
    console.log('\n');
    console.log('    ╔════════════════════════════════════════╗');
    console.log('    ║  🌍 Carbon Footprint Tracker          ║');
    console.log('    ║                                        ║');
    console.log('    ║  Status: ✅ Running                    ║');
    console.log(`    ║  Port: ${PORT}                           ║`);
    console.log(`    ║  Environment: ${process.env.NODE_ENV || 'development'}           ║`);
    console.log('    ║                                        ║');
    console.log('    ║  Endpoints:                            ║');
    console.log(`    ║  http://localhost:${PORT}/             ║`);
    console.log(`    ║  http://localhost:${PORT}/api/health   ║`);
    console.log('    ╚════════════════════════════════════════╝');
    console.log('\n');
});

// Graceful shutdown
process.on('SIGTERM', async () => {
    console.log('👋 SIGTERM received, closing database connections...');
    await pool.end();
    process.exit(0);
});

process.on('SIGINT', async () => {
    console.log('\n👋 SIGINT received, shutting down gracefully...');
    await pool.end();
    process.exit(0);
});