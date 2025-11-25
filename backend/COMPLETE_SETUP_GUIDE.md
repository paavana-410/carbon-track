# 🚀 COMPLETE SETUP GUIDE
## Carbon Footprint Tracking System - Full Stack Project

---

## 📋 **WHAT YOU'LL HAVE WHEN DONE:**

✅ Professional full-stack web application  
✅ Frontend with 2 beautiful portals  
✅ Backend API with 20+ endpoints  
✅ MySQL database with real-time data  
✅ Deployed online (accessible from anywhere)  
✅ GitHub repository (professional portfolio piece)  

**Time Required**: 30-45 minutes  
**Difficulty**: Beginner-Friendly (I'll guide you through everything!)

---

## 🎯 **PART 1: LOCAL SETUP (15 minutes)**

### Step 1.1: Create Project Folder

```bash
# Create main folder
mkdir carbon-footprint-tracker
cd carbon-footprint-tracker

# Create subfolders
mkdir public
mkdir sql
```

Your structure should look like:
```
carbon-footprint-tracker/
├── public/
└── sql/
```

---

### Step 1.2: Download and Save ALL Files

#### A. Save Backend Server
1. **Copy** the code from artifact: "Production-Ready Backend Server"
2. **Create file**: `server.js` in main folder
3. **Paste** the code
4. **Save**

#### B. Save Package.json
1. **Copy** the code from artifact: "package.json - Complete Dependencies"
2. **Create file**: `package.json` in main folder
3. **Paste** the code
4. **Save**

#### C. Save Environment Variables
1. **Create file**: `.env` in main folder
2. **Paste** this content (UPDATE YOUR PASSWORD):

```env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=YOUR_MYSQL_PASSWORD_HERE
DB_NAME=CarbonFootprintDB

# Server Configuration
PORT=3000
NODE_ENV=development
```

**⚠️ IMPORTANT**: Replace `YOUR_MYSQL_PASSWORD_HERE` with your actual MySQL password!

#### D. Save Frontend Files
1. **Go to `public` folder**
2. **Save these 2 files**:
   - `carbon_dashboard_ai.html` (your AI dashboard - save from earlier)
   - `data_entry.html` (data entry portal - save from artifact "Carbon Footprint - Data Entry Portal")

#### E. Save SQL Files
1. **Go to `sql` folder**
2. **Save these 3 files**:
   - `create_tables.sql` (your table creation script)
   - `insert_data.sql` (your sample data script)
   - `queries.sql` (your important queries)

#### F. Create .gitignore
1. **Create file**: `.gitignore` in main folder
2. **Paste** this content:

```
node_modules/
.env
.DS_Store
*.log
```

---

### Step 1.3: Verify Your File Structure

Your folder should now look EXACTLY like this:

```
carbon-footprint-tracker/
├── server.js                      ✅
├── package.json                   ✅
├── .env                          ✅
├── .gitignore                    ✅
├── public/
│   ├── carbon_dashboard_ai.html  ✅
│   └── data_entry.html           ✅
└── sql/
    ├── create_tables.sql         ✅
    ├── insert_data.sql           ✅
    └── queries.sql               ✅
```

**Check**: Count your files. You should have **9 files total**.

---

### Step 1.4: Install Dependencies

Open terminal/command prompt in your project folder:

```bash
# Make sure you're in the right folder
cd carbon-footprint-tracker

# Install all dependencies
npm install
```

**You should see**:
```
added 57 packages in 5s
```

**If you see any errors**, make sure:
- Node.js is installed: `node --version` (should show v16 or higher)
- npm is installed: `npm --version`

---

### Step 1.5: Verify Database

1. **Open MySQL Workbench** or MySQL Command Line

2. **Check if database exists**:
```sql
SHOW DATABASES;
```

3. **If `CarbonFootprintDB` doesn't exist**, run:
```sql
SOURCE sql/create_tables.sql;
SOURCE sql/insert_data.sql;
```

4. **Verify tables**:
```sql
USE CarbonFootprintDB;
SHOW TABLES;
```

You should see 6 tables:
- Companies
- Facilities
- EnergyUsage
- Emissions
- Offsets
- Reports

---

### Step 1.6: Start Your Server! 🚀

```bash
npm start
```

**You should see this BEAUTIFUL output**:

```
========================================
🌍 CARBON FOOTPRINT TRACKER
========================================
✅ Database connected successfully!
🚀 Server running on port 3000
📊 Dashboard: http://localhost:3000/dashboard
📝 Data Entry: http://localhost:3000/data-entry
🔌 API Base: http://localhost:3000/api
💚 Health Check: http://localhost:3000/api/health
========================================
```

---

### Step 1.7: TEST EVERYTHING! ✅

#### Test 1: Open Dashboard
- Go to: http://localhost:3000/dashboard
- ✅ Should see your beautiful dashboard
- ✅ Click "Generate AI Prediction"
- ✅ Click "Generate Compliance Report"
- ✅ Try downloading PDF

#### Test 2: Open Data Entry
- Go to: http://localhost:3000/data-entry
- ✅ Should see 5 tabs
- ✅ Try adding a test company
- ✅ Check if success message appears

#### Test 3: Test API
- Go to: http://localhost:3000/api/health
- ✅ Should see JSON response:
```json
{
  "success": true,
  "message": "System is healthy",
  "data": {
    "status": "healthy",
    "database": "connected"
  }
}
```

#### Test 4: Test API Endpoints
- Go to: http://localhost:3000/api/companies
- ✅ Should see list of 5 companies in JSON format

---

## 🎊 **IF ALL TESTS PASS - CONGRATULATIONS!** 

Your full-stack application is working locally! 🎉

Now let's deploy it online so your teacher can access it from anywhere!

---

## 🌐 **PART 2: DEPLOY TO INTERNET (20 minutes)**

We'll use **Render** - it's FREE and includes MySQL database!

### Step 2.1: Create GitHub Repository

#### A. Create GitHub Account
1. Go to: https://github.com
2. Sign up (if you don't have account)
3. Verify your email

#### B. Create New Repository
1. Click "**+**" (top right) → "**New repository**"
2. **Repository name**: `carbon-footprint-tracker`
3. **Description**: `Full-stack carbon emissions tracking system with AI predictions`
4. **Public** (so teachers can see it)
5. Click "**Create repository**"

#### C. Upload Your Code

**Option A - Using GitHub Desktop (EASIEST)**:
1. Download GitHub Desktop: https://desktop.github.com/
2. Install and sign in
3. Click "Add" → "Add Existing Repository"
4. Select your `carbon-footprint-tracker` folder
5. Click "Publish repository"
6. Done! ✅

**Option B - Using Command Line**:
```bash
# In your project folder
git init
git add .
git commit -m "Initial commit - Full stack carbon tracker"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/carbon-footprint-tracker.git
git push -u origin main
```

**Verify**: Go to your GitHub repo URL - you should see all your files!

---

### Step 2.2: Deploy Database on Render

1. **Go to**: https://render.com
2. **Sign up** with GitHub
3. **Click "New +"** → **"MySQL"**
4. **Settings**:
   - Name: `carbon-footprint-db`
   - Database: `carbonfootprintdb`
   - User: `carbon_user`
   - Region: Pick closest to you
   - Plan: **FREE**
5. **Click "Create Database"**

6. **SAVE THESE DETAILS** (you'll need them):
   - **Hostname**: Something like `dpg-xxxxx-a.oregon-postgres.render.com`
   - **Port**: `3306`
   - **Database**: `carbonfootprintdb`
   - **Username**: `carbon_user`
   - **Password**: Auto-generated (copy it!)
   - **Internal Database URL**: Copy this too

---

### Step 2.3: Import Your Data to Render Database

#### Option A - Using MySQL Workbench (EASIEST):

1. **Open MySQL Workbench**
2. **Create New Connection**:
   - Connection Name: `Render Carbon DB`
   - Hostname: (paste from Render)
   - Port: `3306`
   - Username: (paste from Render)
   - Password: (paste from Render - click "Store in Keychain")
3. **Test Connection** → Should succeed!
4. **Click "OK"**

5. **Run Your SQL Scripts**:
   - Open your connection
   - **File → Run SQL Script**
   - Select `sql/create_tables.sql`
   - Run it
   - **File → Run SQL Script**
   - Select `sql/insert_data.sql`
   - Run it

6. **Verify**:
```sql
USE carbonfootprintdb;
SHOW TABLES;
SELECT * FROM Companies;
```

You should see your 5 companies! ✅

#### Option B - Using Render SQL Editor:
1. In Render dashboard, click your database
2. Click "**SQL Editor**"
3. Copy-paste contents of `create_tables.sql`
4. Click "Run"
5. Copy-paste contents of `insert_data.sql`
6. Click "Run"

---

### Step 2.4: Deploy Web App on Render

1. **In Render Dashboard**, click "**New +**" → "**Web Service**"

2. **Connect GitHub**:
   - Click "**Connect GitHub**"
   - Authorize Render
   - Select `carbon-footprint-tracker` repo

3. **Configure Settings**:
   - **Name**: `carbon-footprint-app`
   - **Region**: Same as database
   - **Branch**: `main`
   - **Root Directory**: (leave blank)
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: **FREE**

4. **Add Environment Variables**:

Click "**Advanced**" → "**Add Environment Variable**"

Add these (use YOUR Render database details):

```
DB_HOST=dpg-xxxxx-a.oregon-postgres.render.com
DB_USER=carbon_user
DB_PASSWORD=YOUR_RENDER_DB_PASSWORD
DB_NAME=carbonfootprintdb
PORT=3000
NODE_ENV=production
```

5. **Click "Create Web Service"**

6. **WAIT 5-10 minutes** - Render will:
   - Clone your GitHub repo
   - Install dependencies
   - Start your server
   - Assign you a URL

---

### Step 2.5: Test Your Live App! 🎉

Once deployment is complete:

1. **You'll see a URL** like: `https://carbon-footprint-app.onrender.com`

2. **Test these URLs**:
   - Dashboard: `https://carbon-footprint-app.onrender.com/dashboard`
   - Data Entry: `https://carbon-footprint-app.onrender.com/data-entry`
   - API Health: `https://carbon-footprint-app.onrender.com/api/health`
   - API Companies: `https://carbon-footprint-app.onrender.com/api/companies`

3. **Try adding data**:
   - Go to data entry portal
   - Add a test company
   - Go back to dashboard
   - See your new company! 🎉

---

## 🎓 **PART 3: FOR YOUR TEACHER (5 minutes)**

### Create a Professional README

Create file: `README.md` in your main folder:

```markdown
# 🌍 Carbon Footprint Tracking System

**A Full-Stack Web Application for Environmental Sustainability**

## 🎯 Project Overview

This is a comprehensive carbon emissions tracking system developed as part of the Database Laboratory course at M S Ramaiah Institute of Technology. The application enables organizations to monitor, analyze, and report their carbon footprint with AI-powered predictions and automated compliance reporting.

## ✨ Key Features

### 📊 Dashboard Portal
- Real-time emissions analytics
- Interactive visualizations (charts, graphs)
- AI-powered emission predictions
- Automated compliance report generation with PDF download
- Company-wise filtering and analysis

### 📝 Data Entry Portal
- Mobile-responsive data collection forms
- 5 data entry modules (Companies, Facilities, Energy, Emissions, Offsets)
- Real-time validation and feedback
- Direct database integration

### 🤖 AI Predictions
- Linear regression algorithm for emission forecasting
- 75-95% prediction confidence
- Trend analysis and recommendations
- Visual prediction charts

### 📄 Compliance Reporting
- ISO 14064 standards compliance
- One-click PDF generation
- Color-coded status indicators
- Downloadable reports for documentation

## 🛠️ Technology Stack

**Frontend**: HTML5, CSS3, JavaScript (ES6+), Chart.js  
**Backend**: Node.js, Express.js  
**Database**: MySQL 8.0  
**Deployment**: Render (Database + Web Service)  
**Version Control**: Git, GitHub  

## 🔗 Live Demo

- **Dashboard**: https://your-app.onrender.com/dashboard
- **Data Entry**: https://your-app.onrender.com/data-entry
- **API Documentation**: https://your-app.onrender.com/api/info

## 📸 Screenshots

[Add screenshots here]

## 🎓 Academic Information

**Institution**: M S Ramaiah Institute of Technology  
**Course**: Database Laboratory (23CSL56)  
**Semester**: 5th Semester, 2024  

**Team Members**:
- JEEVIKA R
- PAAVANA B V
- RAJURI LIKHITHA

**Faculty Guide**: [Faculty Name]

## 📊 Database Schema

The system uses 6 normalized tables:
1. Companies - Organization details
2. Facilities - Location information
3. EnergyUsage - Energy consumption records
4. Emissions - CO₂ emission data
5. Offsets - Carbon offset programs
6. Reports - Compliance documentation

## 🚀 Local Setup

See [COMPLETE_SETUP_GUIDE.md](COMPLETE_SETUP_GUIDE.md) for detailed instructions.

## 📡 API Endpoints

- `GET /api/companies` - List all companies
- `POST /api/companies` - Add new company
- `GET /api/facilities` - List all facilities
- `POST /api/energy` - Log energy usage
- `POST /api/emissions` - Record emissions
- `GET /api/dashboard/stats` - Get statistics

Full API documentation available at `/api/info`

## 📝 License

This project is created for educational purposes.

## 🙏 Acknowledgments

- MSRIT Department of Computer Science
- Database Laboratory Course Faculty
- Open source community

---

**⭐ Star this repository if you found it helpful!**
```

**Save this as `README.md`**, then push to GitHub:

```bash
git add README.md
git commit -m "Add professional README"
git push
```

---

## 🎓 **FOR YOUR PROJECT SUBMISSION:**

### Documents to Submit:

1. **Project Report** (Word/PDF) including:
   - Cover page with team names
   - Abstract
   - Introduction
   - System architecture diagram
   - Database schema (ER diagram)
   - Screenshots of both portals
   - API documentation
   - Conclusion
   - References

2. **GitHub Repository Link**:
   ```
   https://github.com/paavana-410/carbon-track.git
   ```

3. **Live Application URLs**:
   ```
   Dashboard: https://your-app.onrender.com/dashboard
   Data Entry: https://your-app.onrender.com/data-entry
   ```

4. **Demo Video** (2-3 minutes):
   - Show dashboard with live data
   - Demonstrate data entry on mobile
   - Generate AI prediction
   - Download compliance report
   - Show database records

---

## 🎬 **DEMO PRESENTATION SCRIPT**

**Opening (30 seconds)**:
> "Good [morning/afternoon]. We present the Carbon Footprint Tracking System - a full-stack web application for environmental sustainability monitoring. This system enables organizations to track, analyze, and report their carbon emissions with AI-powered predictions."

**Live Demo (2 minutes)**:
1. **Show Dashboard**:
   - "Here's our main dashboard with real-time statistics"
   - Click company filter
   - Generate AI prediction
   - Download compliance report PDF

2. **Show Data Entry**:
   - Open on mobile/phone
   - Add a test entry
   - Show instant database update

3. **Show Technical Side**:
   - Open API endpoint in browser
   - Show GitHub repository
   - Show MySQL database in Workbench

**Conclusion (30 seconds)**:
> "Our system demonstrates a complete full-stack architecture with frontend portals, backend API, MySQL database, AI predictions, and is deployed live on Render. All code is available on GitHub. Thank you!"

---

## ✅ **FINAL CHECKLIST**

Before submission, verify:

- [ ] Server runs locally without errors
- [ ] Both portals work perfectly
- [ ] Data entry saves to database
- [ ] Dashboard shows real-time data
- [ ] AI predictions generate successfully
- [ ] PDF download works
- [ ] GitHub repository is public
- [ ] README.md is professional
- [ ] Live app is deployed on Render
- [ ] All URLs work from any device
- [ ] Database has sample data
- [ ] API endpoints respond correctly
- [ ] Mobile responsive (test on phone)
- [ ] Screenshots taken for report
- [ ] Demo video recorded

---

## 🆘 **TROUBLESHOOTING**

### Issue: "Cannot connect to database"
**Solution**:
1. Check `.env` file has correct password
2. Verify MySQL is running: `mysql --version`
3. Test connection in MySQL Workbench

### Issue: "npm install fails"
**Solution**:
1. Delete `node_modules` folder
2. Delete `package-lock.json`
3. Run `npm install` again

### Issue: "Port 3000 already in use"
**Solution**:
1. Change PORT in `.env` to 3001
2. Or stop other app using port 3000

### Issue: "Render deployment failing"
**Solution**:
1. Check Render logs for error message
2. Verify environment variables are set correctly
3. Ensure database is accessible
4. Check GitHub repo has all files

---

## 🎉 **CONGRATULATIONS!**

You now have a **PRODUCTION-READY, FULL-STACK APPLICATION**!

Your teacher will be impressed because:
- ✅ It's a **real**, **working** application
- ✅ It's **deployed online** (accessible from anywhere)
- ✅ It has **AI features**
- ✅ It has **professional** documentation
- ✅ It demonstrates **full-stack** skills
- ✅ It's on **GitHub** (shows version control)
- ✅ It's **mobile-friendly**
- ✅ It has **real-time** data updates

---

**Need Help?** Create an issue on GitHub or contact the team!

**Good Luck with your presentation!** 🚀