// dashboard.js placeholder
// ==============================================
// CARBON FOOTPRINT DASHBOARD - JAVASCRIPT
// ==============================================

// API Configuration
const API_URL = window.location.hostname === 'localhost' 
    ? 'http://localhost:5001/api' 
    : '/api';

// Company Data Structure
const companyData = {
    'all': {
        companies: 5,
        facilities: 10,
        emissions: 174800,
        offsets: 43000,
        history: [108400, 40650, 25750]
    },
    'GreenManufacturing Ltd': {
        companies: 1,
        facilities: 2,
        emissions: 85700,
        offsets: 8000,
        history: [67950, 67950, 17750]
    },
    'FastLogistics Inc': {
        companies: 1,
        facilities: 2,
        emissions: 57200,
        offsets: 10000,
        history: [31200, 26000, 0]
    },
    'TechCorp India': {
        companies: 1,
        facilities: 3,
        emissions: 25650,
        offsets: 7000,
        history: [7500, 8250, 7400]
    },
    'EcoRetail Pvt Ltd': {
        companies: 1,
        facilities: 2,
        emissions: 6250,
        offsets: 3000,
        history: [4000, 2250, 0]
    },
    'CleanEnergy Solutions': {
        companies: 1,
        facilities: 1,
        emissions: 0,
        offsets: 15000,
        history: [0, 0, 0]
    }
};

// ==============================================
// AI PREDICTION ALGORITHM
// ==============================================

/**
 * Predicts next month emissions using Linear Regression
 * @param {Array} historicalData - Array of historical emission values
 * @returns {Object} Prediction result with confidence and trend
 */
function predictNextMonth(historicalData) {
    const n = historicalData.length;
    
    // Calculate sums for linear regression
    const sumX = (n * (n + 1)) / 2;
    const sumY = historicalData.reduce((a, b) => a + b, 0);
    const sumXY = historicalData.reduce((sum, y, i) => sum + (i + 1) * y, 0);
    const sumX2 = (n * (n + 1) * (2 * n + 1)) / 6;
    
    // Calculate slope and intercept
    const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
    const intercept = (sumY - slope * sumX) / n;
    
    // Predict next value
    const prediction = slope * (n + 1) + intercept;
    
    // Calculate confidence (based on prediction error)
    const avgAbsoluteError = historicalData.reduce((sum, y, i) => {
        const predicted = slope * (i + 1) + intercept;
        return sum + Math.abs(y - predicted);
    }, 0) / n;
    
    const confidence = Math.max(0, Math.min(100, 100 - (avgAbsoluteError / (sumY / n)) * 100));
    
    return {
        prediction: Math.max(0, Math.round(prediction)),
        confidence: Math.round(confidence),
        trend: slope < 0 ? 'decreasing' : 'increasing',
        trendPercentage: Math.abs(Math.round((slope / (sumY / n)) * 100))
    };
}

// ==============================================
// AI PREDICTION EXECUTION
// ==============================================
function refreshDashboard() {
    loadDashboard();
    loadCompanies();
    
    // Show toast notification
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #22c55e;
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.3);
        z-index: 9999;
        animation: slideIn 0.3s ease;
    `;
    toast.textContent = '✅ Dashboard refreshed!';
    document.body.appendChild(toast);
    
    setTimeout(() => toast.remove(), 3000);
}

// Add animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(400px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
`;
document.head.appendChild(style);

function runAIPrediction() {
    const selectedCompany = document.getElementById('companyFilter').value;
    const data = companyData[selectedCompany];
    const result = predictNextMonth(data.history);
    
    // Show AI components
    document.getElementById('aiInsights').classList.remove('hidden');
    document.getElementById('predictionCard').classList.remove('hidden');
    document.getElementById('predictionChartCard').classList.remove('hidden');
    document.getElementById('predictedLine').classList.remove('hidden');
    document.getElementById('predictedPoint').classList.remove('hidden');
    document.getElementById('futurePrediction').classList.remove('hidden');
    
    // Calculate change percentage
    const lastMonthEmission = data.history[data.history.length - 1];
    const changePercent = ((result.prediction - lastMonthEmission) / lastMonthEmission * 100).toFixed(1);
    const changeDirection = changePercent > 0 ? '↑' : '↓';
    const changeColor = changePercent > 0 ? '#ef4444' : '#22c55e';
    
    // Update prediction text
    document.getElementById('predictionText').innerHTML = `
        Expected emissions: <strong>${result.prediction.toLocaleString()} tons CO₂</strong>
    `;
    
    // Update confidence bar
    setTimeout(() => {
        document.getElementById('confidenceBar').style.width = result.confidence + '%';
    }, 100);
    
    document.getElementById('confidenceText').textContent = 
        `${result.confidence}% confidence based on historical data`;
    
    // Update prediction card
    document.getElementById('predictedEmissions').textContent = 
        result.prediction.toLocaleString();
    
    document.getElementById('predictionChange').innerHTML = `
        <span style="color: ${changeColor}">
            ${changeDirection} ${Math.abs(changePercent)}% from last month
        </span>
    `;
    
    // Update prediction value in chart
    document.getElementById('predictionValue').textContent = 
        `${result.prediction.toLocaleString()} tons`;
    
    // Generate AI recommendations
    const recommendations = generateRecommendations(result, data);
    document.getElementById('recommendations').innerHTML = 
        recommendations.map(rec => `<li>${rec}</li>`).join('');
    
    // Generate trend analysis
    document.getElementById('trendAnalysis').textContent = 
        generateTrendAnalysis(result);
    
    // Scroll to insights
    document.getElementById('aiInsights').scrollIntoView({ 
        behavior: 'smooth', 
        block: 'nearest' 
    });
}

// ==============================================
// RECOMMENDATION GENERATOR
// ==============================================

function generateRecommendations(result, data) {
    const recommendations = [];
    
    if (result.trend === 'decreasing') {
        recommendations.push('✅ Continue current emission reduction strategies - trend is positive');
        recommendations.push('📝 Document successful practices for replication across facilities');
    } else {
        recommendations.push('⚠️ Implement immediate emission reduction measures');
        recommendations.push('🔄 Consider switching to renewable energy sources');
    }
    
    if (data.emissions > 50000) {
        recommendations.push('🌱 High emission levels detected - prioritize carbon offset programs');
        recommendations.push('💰 Invest in energy-efficient equipment and infrastructure');
    }
    
    if (data.offsets < data.emissions * 0.2) {
        recommendations.push('📈 Increase carbon offset initiatives to at least 20% of emissions');
    }
    
    recommendations.push('🔍 Conduct quarterly compliance audits and emissions reviews');
    
    return recommendations;
}

// ==============================================
// TREND ANALYSIS GENERATOR
// ==============================================

function generateTrendAnalysis(result) {
    if (result.trend === 'decreasing') {
        return `Emissions are trending downward by approximately ${result.trendPercentage}% per month. This positive trend suggests that current environmental policies and sustainability initiatives are effective. Continue monitoring to ensure sustained improvement.`;
    } else {
        return `Emissions are trending upward by approximately ${result.trendPercentage}% per month. This concerning trend requires immediate attention. Review current operations, energy consumption patterns, and implement corrective measures to reverse this trajectory.`;
    }
}

// ==============================================
// COMPANY FILTER FUNCTIONALITY
// ==============================================

document.getElementById('companyFilter')?.addEventListener('change', function() {
    const selectedCompany = this.value;
    filterData(selectedCompany);
});

function filterData(company) {
    const data = companyData[company];
    
    // Update statistics
    document.getElementById('statCompanies').textContent = data.companies;
    document.getElementById('statFacilities').textContent = data.facilities;
    document.getElementById('statEmissions').textContent = data.emissions.toLocaleString();
    document.getElementById('statOffsets').textContent = data.offsets.toLocaleString();
    
    // Filter bar chart
    const bars = document.querySelectorAll('.bar-container');
    bars.forEach(bar => {
        if (company === 'all' || bar.dataset.company === company) {
            bar.style.display = 'flex';
        } else {
            bar.style.display = 'none';
        }
    });
    
    // Filter tables
    filterTable('facilitiesTable', company);
    filterTable('complianceTable', company);
}

function filterTable(tableId, company) {
    const table = document.getElementById(tableId);
    if (!table) return;
    
    const rows = table.querySelectorAll('tr[data-company]');
    rows.forEach(row => {
        if (company === 'all' || row.dataset.company === company) {
            row.classList.remove('hidden');
        } else {
            row.classList.add('hidden');
        }
    });
}

function resetFilter() {
    document.getElementById('companyFilter').value = 'all';
    filterData('all');
    
    // Hide AI predictions
    document.getElementById('aiInsights')?.classList.add('hidden');
    document.getElementById('predictionCard')?.classList.add('hidden');
    document.getElementById('predictionChartCard')?.classList.add('hidden');
}

// ==============================================
// API DATA FETCHING (Optional - for live data)
// ==============================================
function refreshDashboard() {
    loadDashboard();
    loadCompanies();
    
    // Show toast notification
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #22c55e;
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.3);
        z-index: 9999;
        animation: slideIn 0.3s ease;
    `;
    toast.textContent = '✅ Dashboard refreshed!';
    document.body.appendChild(toast);
    
    setTimeout(() => toast.remove(), 3000);
}

// Add animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(400px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
`;
document.head.appendChild(style);
async function fetchLiveData() {
    try {
        const response = await fetch(`${API_URL}/stats`);
        const result = await response.json();
        
        if (result.success) {
            // Update stats with live data
            document.getElementById('statCompanies').textContent = 
                result.data.totalCompanies;
            document.getElementById('statFacilities').textContent = 
                result.data.totalFacilities;
            document.getElementById('statEmissions').textContent = 
                result.data.totalEmissions.toLocaleString();
            document.getElementById('statOffsets').textContent = 
                result.data.totalOffsets.toLocaleString();
        }
    } catch (error) {
        console.log('Using static data - backend not connected');
    }
}

// ==============================================
// INITIALIZATION
// ==============================================

window.addEventListener('DOMContentLoaded', function() {
    // Add fade-in animations
    const elements = document.querySelectorAll('.fade-in');
    elements.forEach((el, index) => {
        setTimeout(() => {
            el.style.opacity = '1';
        }, index * 100);
    });
    
    // Try to fetch live data (optional)
    // fetchLiveData();
    
    console.log('✅ Carbon Footprint Dashboard Loaded');
    console.log('🤖 AI Prediction Engine: Ready');
});