-- create_tables.sql placeholder (schema goes here)
    -- Create Database
CREATE DATABASE IF NOT EXISTS CarbonFootprintDB;
USE CarbonFootprintDB;

-- 1. Companies Table
CREATE TABLE Companies (
    CompanyID INT PRIMARY KEY AUTO_INCREMENT,
    CompanyName VARCHAR(100) NOT NULL,
    Sector VARCHAR(50),
    Country VARCHAR(50),
    EstablishedYear INT
);

-- 2. Facilities Table
CREATE TABLE Facilities (
    FacilityID INT PRIMARY KEY AUTO_INCREMENT,
    CompanyID INT,
    FacilityName VARCHAR(100) NOT NULL,
    Location VARCHAR(100),
    FacilityType VARCHAR(50),
    FOREIGN KEY (CompanyID) REFERENCES Companies(CompanyID) ON DELETE CASCADE
);

-- 3. EnergyUsage Table
CREATE TABLE EnergyUsage (
    UsageID INT PRIMARY KEY AUTO_INCREMENT,
    FacilityID INT,
    UsageDate DATE,
    EnergySource VARCHAR(50),
    EnergyConsumed DECIMAL(10,2),
    Unit VARCHAR(20) DEFAULT 'kWh',
    FOREIGN KEY (FacilityID) REFERENCES Facilities(FacilityID) ON DELETE CASCADE
);

-- 4. Emissions Table
CREATE TABLE Emissions (
    EmissionID INT PRIMARY KEY AUTO_INCREMENT,
    FacilityID INT,
    EmissionDate DATE,
    CO2Equivalent DECIMAL(10,2),
    EmissionSource VARCHAR(50),
    FOREIGN KEY (FacilityID) REFERENCES Facilities(FacilityID) ON DELETE CASCADE
);

-- 5. Offsets Table
CREATE TABLE Offsets (
    OffsetID INT PRIMARY KEY AUTO_INCREMENT,
    CompanyID INT,
    OffsetType VARCHAR(100),
    OffsetAmount DECIMAL(10,2),
    OffsetDate DATE,
    Description TEXT,
    FOREIGN KEY (CompanyID) REFERENCES Companies(CompanyID) ON DELETE CASCADE
);

-- 6. Reports Table
CREATE TABLE Reports (
    ReportID INT PRIMARY KEY AUTO_INCREMENT,
    CompanyID INT,
    ReportPeriod VARCHAR(50),
    TotalEmissions DECIMAL(10,2),
    TotalOffsets DECIMAL(10,2),
    NetEmissions DECIMAL(10,2),
    ComplianceStatus VARCHAR(20),
    GeneratedDate DATE,
    FOREIGN KEY (CompanyID) REFERENCES Companies(CompanyID) ON DELETE CASCADE
);