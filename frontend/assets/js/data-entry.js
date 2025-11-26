// data-entry.js placeholder
// ============================================
// DATA ENTRY PORTAL - FRONTEND LOGIC
// ============================================

// API Base URL - Change this for production
const API_URL = window.location.hostname === 'localhost' 
    ? 'http://localhost:5001/api' 
    : '/api';

// ============================================
// TAB NAVIGATION
// ============================================

function showForm(formName) {
    // Hide all forms
    document.querySelectorAll('.form-container').forEach(form => {
        form.classList.remove('active');
    });
    
    // Remove active class from all tabs
    document.querySelectorAll('.tab-button').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Show selected form
    document.getElementById(`${formName}-form`).classList.add('active');
    
    // Add active class to clicked tab
    event.target.classList.add('active');
    
    // Load data for dropdowns if needed
    if (formName === 'facility' || formName === 'offset') {
        loadCompanies(formName);
    }
    if (formName === 'energy' || formName === 'emission') {
        loadFacilities(formName);
    }
}

// ============================================
// LOAD DROPDOWN DATA
// ============================================

// Load Companies for dropdown
async function loadCompanies(formType) {
    try {
        const response = await fetch(`${API_URL}/companies`);
        const result = await response.json();
        
        if (result.success) {
            const selectId = formType === 'facility' ? 'facilityCompanyId' : 'offsetCompanyId';
            const select = document.getElementById(selectId);
            
            select.innerHTML = '<option value="">Select Company</option>';
            result.data.forEach(company => {
                const option = document.createElement('option');
                option.value = company.CompanyID;
                option.textContent = `${company.CompanyName} (${company.Sector})`;
                select.appendChild(option);
            });
        } else {
            console.error('Failed to load companies:', result.error);
        }
    } catch (error) {
        console.error('Error loading companies:', error);
        showMessage('error', formType, '❌ Failed to load companies. Please refresh the page.');
    }
}

// Load Facilities for dropdown
async function loadFacilities(formType) {
    try {
        const response = await fetch(`${API_URL}/facilities`);
        const result = await response.json();
        
        if (result.success) {
            const selectId = formType === 'energy' ? 'energyFacilityId' : 'emissionFacilityId';
            const select = document.getElementById(selectId);
            
            select.innerHTML = '<option value="">Select Facility</option>';
            result.data.forEach(facility => {
                const option = document.createElement('option');
                option.value = facility.FacilityID;
                option.textContent = `${facility.FacilityName} - ${facility.CompanyName} (${facility.Location})`;
                select.appendChild(option);
            });
        } else {
            console.error('Failed to load facilities:', result.error);
        }
    } catch (error) {
        console.error('Error loading facilities:', error);
        showMessage('error', formType, '❌ Failed to load facilities. Please refresh the page.');
    }
}

// ============================================
// MESSAGE DISPLAY
// ============================================

function showMessage(type, formName, message) {
    const messageDiv = document.getElementById(`${formName}-${type}`);
    messageDiv.textContent = message;
    messageDiv.classList.add('show');
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        messageDiv.classList.remove('show');
    }, 5000);
}

// ============================================
// FORM SUBMISSIONS
// ============================================

// Submit Company Form
async function submitCompany(event) {
    event.preventDefault();
    
    const data = {
        CompanyName: document.getElementById('companyName').value,
        Sector: document.getElementById('companySector').value,
        Country: document.getElementById('companyCountry').value,
        EstablishedYear: parseInt(document.getElementById('companyYear').value)
    };
    
    try {
        const response = await fetch(`${API_URL}/companies`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        
        const result = await response.json();
        
        if (result.success) {
            showMessage('success', 'company', `✅ Company "${data.CompanyName}" added successfully!`);
            event.target.reset();
        } else {
            showMessage('error', 'company', '❌ Error: ' + result.error);
        }
    } catch (error) {
        console.error('Network error:', error);
        showMessage('error', 'company', '❌ Network error. Please check if backend is running.');
    }
}

// Submit Facility Form
async function submitFacility(event) {
    event.preventDefault();
    
    const data = {
        CompanyID: parseInt(document.getElementById('facilityCompanyId').value),
        FacilityName: document.getElementById('facilityName').value,
        Location: document.getElementById('facilityLocation').value,
        FacilityType: document.getElementById('facilityType').value
    };
    
    try {
        const response = await fetch(`${API_URL}/facilities`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        
        const result = await response.json();
        
        if (result.success) {
            showMessage('success', 'facility', `✅ Facility "${data.FacilityName}" added successfully!`);
            event.target.reset();
        } else {
            showMessage('error', 'facility', '❌ Error: ' + result.error);
        }
    } catch (error) {
        console.error('Network error:', error);
        showMessage('error', 'facility', '❌ Network error. Please check if backend is running.');
    }
}

// Submit Energy Usage Form
async function submitEnergyUsage(event) {
    event.preventDefault();
    
    const data = {
        FacilityID: parseInt(document.getElementById('energyFacilityId').value),
        UsageDate: document.getElementById('energyDate').value,
        EnergySource: document.getElementById('energySource').value,
        EnergyConsumed: parseFloat(document.getElementById('energyConsumed').value),
        Unit: document.getElementById('energyUnit').value
    };
    
    try {
        const response = await fetch(`${API_URL}/energy-usage`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        
        const result = await response.json();
        
        if (result.success) {
            showMessage('success', 'energy', `✅ Energy usage of ${data.EnergyConsumed} ${data.Unit} recorded successfully!`);
            event.target.reset();
        } else {
            showMessage('error', 'energy', '❌ Error: ' + result.error);
        }
    } catch (error) {
        console.error('Network error:', error);
        showMessage('error', 'energy', '❌ Network error. Please check if backend is running.');
    }
}

// Submit Emission Form
async function submitEmission(event) {
    event.preventDefault();
    
    const data = {
        FacilityID: parseInt(document.getElementById('emissionFacilityId').value),
        EmissionDate: document.getElementById('emissionDate').value,
        CO2Equivalent: parseFloat(document.getElementById('co2Equivalent').value),
        EmissionSource: document.getElementById('emissionSource').value
    };
    
    try {
        const response = await fetch(`${API_URL}/emissions`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        
        const result = await response.json();
        
        if (result.success) {
            showMessage('success', 'emission', `✅ Emission of ${data.CO2Equivalent} tons CO₂ recorded successfully!`);
            event.target.reset();
        } else {
            showMessage('error', 'emission', '❌ Error: ' + result.error);
        }
    } catch (error) {
        console.error('Network error:', error);
        showMessage('error', 'emission', '❌ Network error. Please check if backend is running.');
    }
}

// Submit Offset Form
async function submitOffset(event) {
    event.preventDefault();
    
    const data = {
        CompanyID: parseInt(document.getElementById('offsetCompanyId').value),
        OffsetType: document.getElementById('offsetType').value,
        OffsetAmount: parseFloat(document.getElementById('offsetAmount').value),
        OffsetDate: document.getElementById('offsetDate').value,
        Description: document.getElementById('offsetDescription').value || null
    };
    
    try {
        const response = await fetch(`${API_URL}/offsets`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        
        const result = await response.json();
        
        if (result.success) {
            showMessage('success', 'offset', `✅ Offset of ${data.OffsetAmount} tons CO₂ added successfully!`);
            event.target.reset();
        } else {
            showMessage('error', 'offset', '❌ Error: ' + result.error);
        }
    } catch (error) {
        console.error('Network error:', error);
        showMessage('error', 'offset', '❌ Network error. Please check if backend is running.');
    }
}

// ============================================
// PAGE INITIALIZATION
// ============================================

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ Data Entry Portal Initialized');
    console.log('📡 API URL:', API_URL);
    
    // Load companies for the first form (facility form)
    loadCompanies('facility');
});