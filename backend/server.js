const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
require('dotenv').config();

const db = require('./config/db');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static frontend files
app.use(express.static(path.join(__dirname, '../frontend')));

// ============================================
// API ROUTES
// ============================================

// Health check
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        message: 'Carbon Footprint API is running',
        timestamp: new Date().toISOString()
    });
});

// ------ COMPANIES ------

// Get all companies
app.get('/api/companies', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM Companies ORDER BY CompanyName');
        res.json({ success: true, data: rows });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Add new company
app.post('/api/companies', async (req, res) => {
    try {
        const { CompanyName, Sector, Country, EstablishedYear } = req.body;
        
        const [result] = await db.query(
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

// ------ FACILITIES ------

// Get all facilities
app.get('/api/facilities', async (req, res) => {
    try {
        const [rows] = await db.query(`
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

// Add new facility
app.post('/api/facilities', async (req, res) => {
    try {
        const { CompanyID, FacilityName, Location, FacilityType } = req.body;
        
        const [result] = await db.query(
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

// ------ ENERGY USAGE ------

// Get all energy usage
app.get('/api/energy-usage', async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT eu.*, f.FacilityName, c.CompanyName
            FROM EnergyUsage eu
            JOIN Facilities f ON eu.FacilityID = f.FacilityID
            JOIN Companies c ON f.CompanyID = c.CompanyID
            ORDER BY eu.UsageDate DESC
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
        
        const [result] = await db.query(
            'INSERT INTO EnergyUsage (FacilityID, UsageDate, EnergySource, EnergyConsumed, Unit) VALUES (?, ?, ?, ?, ?)',
            [FacilityID, UsageDate, EnergySource, EnergyConsumed, Unit]
        );
        
        res.json({ 
            success: true, 
            message: 'Energy usage recorded successfully',
            usageId: result.insertId 
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// ------ EMISSIONS ------

// Get all emissions
app.get('/api/emissions', async (req, res) => {
    try {
        const [rows] = await db.query(`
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

// Add emission record
app.post('/api/emissions', async (req, res) => {
    try {
        const { FacilityID, EmissionDate, CO2Equivalent, EmissionSource } = req.body;
        
        const [result] = await db.query(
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

// ------ OFFSETS ------

// Get all offsets
app.get('/api/offsets', async (req, res) => {
    try {
        const [rows] = await db.query(`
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

// Add offset record
app.post('/api/offsets', async (req, res) => {
    try {
        const { CompanyID, OffsetType, OffsetAmount, OffsetDate, Description } = req.body;
        
        const [result] = await db.query(
            'INSERT INTO Offsets (CompanyID, OffsetType, OffsetAmount, OffsetDate, Description) VALUES (?, ?, ?, ?, ?)',
            [CompanyID, OffsetType, OffsetAmount, OffsetDate, Description]
        );
        
        res.json({ 
            success: true, 
            message: 'Offset recorded successfully',
            offsetId: result.insertId 
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// ------ ANALYTICS ------

// Get dashboard statistics
app.get('/api/stats', async (req, res) => {
    try {
        const [companies] = await db.query('SELECT COUNT(*) as count FROM Companies');
        const [facilities] = await db.query('SELECT COUNT(*) as count FROM Facilities');
        const [emissions] = await db.query('SELECT SUM(CO2Equivalent) as total FROM Emissions');
        const [offsets] = await db.query('SELECT SUM(OffsetAmount) as total FROM Offsets');
        
        res.json({
            success: true,
            data: {
                totalCompanies: companies[0].count,
                totalFacilities: facilities[0].count,
                totalEmissions: emissions[0].total || 0,
                totalOffsets: offsets[0].total || 0
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Get emissions by company
app.get('/api/analytics/emissions-by-company', async (req, res) => {
    try {
        const [rows] = await db.query(`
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

// ------ SERVE FRONTEND ------

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

app.get('/dashboard', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/dashboard.html'));
});

app.get('/data-entry', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/data-entry.html'));
});

// ============================================
// START SERVER
// ============================================

app.listen(PORT, () => {
    console.log(`
    ╔════════════════════════════════════════╗
    ║  🌍 Carbon Footprint API Server       ║
    ║                                        ║
    ║  Status: ✅ Running                    ║
    ║  Port: ${PORT}                           ║
    ║  Environment: ${process.env.NODE_ENV}           ║
    ║                                        ║
    ║  Endpoints:                            ║
    ║  http://localhost:${PORT}/             ║
    ║  http://localhost:${PORT}/api/health   ║
    ╚════════════════════════════════════════╝
    `);
});