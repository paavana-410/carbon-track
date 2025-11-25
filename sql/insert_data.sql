-- insert_data.sql placeholder (seed data goes here)
USE CarbonFootprintDB;

-- Insert Companies
INSERT INTO Companies (CompanyName, Sector, Country, EstablishedYear) VALUES
('TechCorp India', 'IT Services', 'India', 2010),
('GreenManufacturing Ltd', 'Manufacturing', 'India', 2005),
('EcoRetail Pvt Ltd', 'Retail', 'India', 2015),
('FastLogistics Inc', 'Transportation', 'India', 2012),
('CleanEnergy Solutions', 'Energy', 'India', 2018);

-- Insert Facilities
INSERT INTO Facilities (CompanyID, FacilityName, Location, FacilityType) VALUES
(1, 'Bangalore Data Center', 'Bangalore, Karnataka', 'Data Center'),
(1, 'Mumbai Office', 'Mumbai, Maharashtra', 'Office'),
(1, 'Delhi Branch', 'Delhi, NCR', 'Office'),
(2, 'Pune Factory', 'Pune, Maharashtra', 'Factory'),
(2, 'Chennai Plant', 'Chennai, Tamil Nadu', 'Factory'),
(3, 'Hyderabad Warehouse', 'Hyderabad, Telangana', 'Warehouse'),
(3, 'Kolkata Store', 'Kolkata, West Bengal', 'Store'),
(4, 'Mumbai Depot', 'Mumbai, Maharashtra', 'Depot'),
(4, 'Bangalore Hub', 'Bangalore, Karnataka', 'Hub'),
(5, 'Rajasthan Solar Farm', 'Jaipur, Rajasthan', 'Power Plant');

-- Insert EnergyUsage
INSERT INTO EnergyUsage (FacilityID, UsageDate, EnergySource, EnergyConsumed, Unit) VALUES
(1, '2024-01-15', 'Grid Electricity', 15000.00, 'kWh'),
(1, '2024-02-15', 'Grid Electricity', 16500.00, 'kWh'),
(1, '2024-03-15', 'Grid Electricity', 14800.00, 'kWh'),
(2, '2024-01-20', 'Solar', 3000.00, 'kWh'),
(2, '2024-02-20', 'Solar', 3200.00, 'kWh'),
(3, '2024-01-25', 'Grid Electricity', 5000.00, 'kWh'),
(4, '2024-01-10', 'Coal', 25000.00, 'kWh'),
(4, '2024-02-10', 'Coal', 26000.00, 'kWh'),
(4, '2024-03-10', 'Coal', 24500.00, 'kWh'),
(5, '2024-01-12', 'Natural Gas', 18000.00, 'kWh'),
(5, '2024-02-12', 'Natural Gas', 17500.00, 'kWh'),
(6, '2024-01-18', 'Grid Electricity', 8000.00, 'kWh'),
(7, '2024-01-22', 'Grid Electricity', 4500.00, 'kWh'),
(8, '2024-01-14', 'Diesel', 12000.00, 'Liters'),
(9, '2024-01-16', 'Diesel', 10000.00, 'Liters'),
(10, '2024-01-20', 'Solar', 50000.00, 'kWh');

-- Insert Emissions
INSERT INTO Emissions (FacilityID, EmissionDate, CO2Equivalent, EmissionSource) VALUES
(1, '2024-01-15', 7500.00, 'Electricity'),
(1, '2024-02-15', 8250.00, 'Electricity'),
(1, '2024-03-15', 7400.00, 'Electricity'),
(2, '2024-01-20', 0.00, 'Solar Energy'),
(2, '2024-02-20', 0.00, 'Solar Energy'),
(3, '2024-01-25', 2500.00, 'Electricity'),
(4, '2024-01-10', 22500.00, 'Coal Power'),
(4, '2024-02-10', 23400.00, 'Coal Power'),
(4, '2024-03-10', 22050.00, 'Coal Power'),
(5, '2024-01-12', 9000.00, 'Natural Gas'),
(5, '2024-02-12', 8750.00, 'Natural Gas'),
(6, '2024-01-18', 4000.00, 'Electricity'),
(7, '2024-01-22', 2250.00, 'Electricity'),
(8, '2024-01-14', 31200.00, 'Diesel'),
(9, '2024-01-16', 26000.00, 'Diesel'),
(10, '2024-01-20', 0.00, 'Solar Energy');

-- Insert Offsets
INSERT INTO Offsets (CompanyID, OffsetType, OffsetAmount, OffsetDate, Description) VALUES
(1, 'Renewable Energy Credits', 5000.00, '2024-01-30', 'Purchased wind energy certificates'),
(1, 'Tree Plantation', 2000.00, '2024-02-15', 'Planted 1000 trees in Karnataka'),
(2, 'Carbon Credits', 8000.00, '2024-01-20', 'Bought carbon offset credits'),
(3, 'Solar Installation', 3000.00, '2024-02-10', 'Installed rooftop solar panels'),
(4, 'Renewable Energy Credits', 10000.00, '2024-01-25', 'Wind and solar credits'),
(5, 'Direct Air Capture', 15000.00, '2024-03-01', 'Carbon capture technology investment');

-- Insert Reports
INSERT INTO Reports (CompanyID, ReportPeriod, TotalEmissions, TotalOffsets, NetEmissions, ComplianceStatus, GeneratedDate) VALUES
(1, 'Q1 2024', 23150.00, 7000.00, 16150.00, 'Compliant', '2024-03-31'),
(2, 'Q1 2024', 67950.00, 8000.00, 59950.00, 'Compliant', '2024-03-31'),
(3, 'Q1 2024', 6250.00, 3000.00, 3250.00, 'Compliant', '2024-03-31'),
(4, 'Q1 2024', 57200.00, 10000.00, 47200.00, 'Non-Compliant', '2024-03-31'),
(5, 'Q1 2024', 0.00, 15000.00, -15000.00, 'Excellent', '2024-03-31');