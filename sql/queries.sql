-- queries.sql placeholder (combine important/project/test queries here)
USE CarbonFootprintDB;

-- ============================================
-- CARBON FOOTPRINT ANALYSIS QUERIES
-- ============================================

-- Query 1: Total Emissions by Company
SELECT 
    c.CompanyName,
    c.Sector,
    SUM(e.CO2Equivalent) AS TotalEmissions
FROM Companies c
JOIN Facilities f ON c.CompanyID = f.CompanyID
JOIN Emissions e ON f.FacilityID = e.FacilityID
GROUP BY c.CompanyName, c.Sector
ORDER BY TotalEmissions DESC;

-- Query 2: Net Emissions (Emissions - Offsets)
SELECT 
    c.CompanyName,
    SUM(e.CO2Equivalent) AS TotalEmissions,
    COALESCE(SUM(o.OffsetAmount), 0) AS TotalOffsets,
    SUM(e.CO2Equivalent) - COALESCE(SUM(o.OffsetAmount), 0) AS NetEmissions
FROM Companies c
JOIN Facilities f ON c.CompanyID = f.CompanyID
JOIN Emissions e ON f.FacilityID = e.FacilityID
LEFT JOIN Offsets o ON c.CompanyID = o.CompanyID
GROUP BY c.CompanyName
ORDER BY NetEmissions DESC;

-- Query 3: Top 5 Polluting Facilities
SELECT 
    f.FacilityName,
    f.Location,
    c.CompanyName,
    SUM(e.CO2Equivalent) AS TotalEmissions
FROM Facilities f
JOIN Companies c ON f.CompanyID = c.CompanyID
JOIN Emissions e ON f.FacilityID = e.FacilityID
GROUP BY f.FacilityName, f.Location, c.CompanyName
ORDER BY TotalEmissions DESC
LIMIT 5;

-- Query 4: Monthly Emissions Trend
SELECT 
    DATE_FORMAT(e.EmissionDate, '%Y-%m') AS Month,
    SUM(e.CO2Equivalent) AS MonthlyEmissions
FROM Emissions e
GROUP BY DATE_FORMAT(e.EmissionDate, '%Y-%m')
ORDER BY Month;

-- Query 5: Energy Consumption by Source
SELECT 
    eu.EnergySource,
    SUM(eu.EnergyConsumed) AS TotalEnergyConsumed,
    eu.Unit,
    COUNT(*) AS NumberOfRecords
FROM EnergyUsage eu
GROUP BY eu.EnergySource, eu.Unit
ORDER BY TotalEnergyConsumed DESC;

-- Query 6: Renewable vs Non-Renewable Energy
SELECT 
    CASE 
        WHEN EnergySource IN ('Solar', 'Wind', 'Hydro') THEN 'Renewable'
        ELSE 'Non-Renewable'
    END AS EnergyType,
    SUM(EnergyConsumed) AS TotalEnergy
FROM EnergyUsage
GROUP BY EnergyType;

-- Query 7: Compliance Status Summary
SELECT 
    ComplianceStatus,
    COUNT(*) AS NumberOfCompanies,
    AVG(NetEmissions) AS AvgNetEmissions
FROM Reports
GROUP BY ComplianceStatus;

-- Query 8: Facilities with Zero Emissions
SELECT 
    f.FacilityName,
    f.Location,
    c.CompanyName,
    eu.EnergySource
FROM Facilities f
JOIN Companies c ON f.CompanyID = c.CompanyID
JOIN Emissions e ON f.FacilityID = e.FacilityID
JOIN EnergyUsage eu ON f.FacilityID = eu.FacilityID
WHERE e.CO2Equivalent = 0
GROUP BY f.FacilityName, f.Location, c.CompanyName, eu.EnergySource;

-- Query 9: Company-wise Offset Initiatives
SELECT 
    c.CompanyName,
    o.OffsetType,
    o.OffsetAmount,
    o.Description
FROM Companies c
JOIN Offsets o ON c.CompanyID = o.CompanyID
ORDER BY c.CompanyName, o.OffsetAmount DESC;

-- Query 10: Emission Intensity (CO2 per kWh)
SELECT 
    f.FacilityName,
    c.CompanyName,
    SUM(e.CO2Equivalent) / SUM(eu.EnergyConsumed) AS EmissionIntensity
FROM Facilities f
JOIN Companies c ON f.CompanyID = c.CompanyID
JOIN Emissions e ON f.FacilityID = e.FacilityID
JOIN EnergyUsage eu ON f.FacilityID = eu.FacilityID
WHERE eu.Unit = 'kWh'
GROUP BY f.FacilityName, c.CompanyName
HAVING SUM(eu.EnergyConsumed) > 0
ORDER BY EmissionIntensity DESC;
-- End of Carbon Footprint Analysis Queries