# How to Run Your Loan Classification Application

## Prerequisites Check

Before starting, ensure you have:
- ✅ Python 3.7+ installed
- ✅ Node.js 14+ installed
- ✅ Virtual environment activated (`.venv`)
- ✅ All dependencies installed

## Step-by-Step Instructions

### Step 1: Verify Installation (First Time Only)

If you haven't installed dependencies yet:

```powershell
# Install Python packages
pip install -r requirements.txt
pip install flask flask-cors

# Install React dependencies
cd frontend
npm install
cd ..
```

### Step 2: Start the Backend Server

Open a PowerShell terminal and run:

```powershell
# Navigate to project directory
cd c:\Users\IT\Project-classification

# Activate virtual environment (if needed)
.venv\Scripts\Activate.ps1

# Start the server
python server.py
```

**Expected Output:**
```
 * Serving Flask app 'server'
 * Debug mode: on
 * Running on http://127.0.0.1:5000
```

✅ Backend is ready when you see this message!

### Step 3: Start the React Frontend

Open a NEW PowerShell terminal and run:

```powershell
# Navigate to frontend directory
cd c:\Users\IT\Project-classification\frontend

# Start React development server
npm start
```

**Expected Output:**
```
Compiled successfully!
You can now view loan-classification-frontend in the browser.
Local: http://localhost:3000
```

✅ Frontend is ready when browser opens automatically to http://localhost:3000

### Step 4: Test the Application

1. **Wait for both servers to be running**
   - Backend: http://localhost:5000
   - Frontend: http://localhost:3000

2. **Fill out the form with sample data:**
   - Age: 35
   - Annual Income: $75,000
   - Credit Score: 750
   - Gender: Male
   - Occupation: Engineer
   - Education Level: Bachelor
   - Marital Status: Married

3. **Click the "🔍 Predict" button**

4. **View the result** (should show "Approved" with confidence score)

---

## Testing Different Scenarios

Try these examples to see the model in action:

### Example 1: Likely Approved ✅
```
Age: 45
Income: $150,000
Credit Score: 800
Gender: Male
Occupation: Manager
Education: Master's
Marital Status: Married
```
**Expected:** Approved (90%+)

### Example 2: Likely Denied ❌
```
Age: 22
Income: $25,000
Credit Score: 550
Gender: Female
Occupation: Student
Education: High School
Marital Status: Single
```
**Expected:** Denied (85%+)

### Example 3: Borderline 🤔
```
Age: 32
Income: $60,000
Credit Score: 680
Gender: Male
Occupation: Teacher
Education: Bachelor
Marital Status: Married
```
**Expected:** Approved/Denied (50-70% confidence)

---

## Troubleshooting

### Problem: Backend won't start

**Error:** `ModuleNotFoundError: No module named 'flask'`

**Solution:**
```powershell
pip install flask flask-cors
```

### Problem: Port 5000 already in use

**Error:** `Address already in use`

**Solution:**
```powershell
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process (replace <PID> with number from above)
taskkill /PID <PID> /F

# Or change port in server.py and restart
```

### Problem: Frontend won't start

**Error:** `npm: command not found` or npm install errors

**Solution:**
```powershell
# Install Node.js from https://nodejs.org/
# Then restart PowerShell and try again

# Or clear npm cache
npm cache clean --force
cd frontend
rm -r node_modules
rm package-lock.json
npm install
npm start
```

### Problem: "Cannot connect to server" message

**Solution:**
1. Verify backend is running on port 5000
2. Test: `http://localhost:5000/api/health` in browser
3. Check for firewall blocking port 5000
4. Ensure both are on same machine/network

### Problem: Form shows loading then disappears

**Error:** Check browser console (F12)

**Solution:**
1. Open Developer Tools (F12)
2. Check Console for error messages
3. Check Network tab for failed requests
4. Verify backend URL is correct
5. Check CORS is enabled

---

## How to Stop the Application

To stop either server:

```powershell
# In the PowerShell window where it's running:
Press Ctrl + C

# Or kill by port:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

---

## Testing the API Directly

If you want to test the API without the frontend:

### Using PowerShell:
```powershell
$body = @{
    age = 35
    income = 75000
    credit_score = 750
    gender = "male"
    occupation = "engineer"
    education_level = "bachelor"
    marital_status = "married"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/predict" `
    -Method POST `
    -Headers @{"Content-Type"="application/json"} `
    -Body $body
```

### Using Python:
```python
import requests

data = {
    "age": 35,
    "income": 75000,
    "credit_score": 750,
    "gender": "male",
    "occupation": "engineer",
    "education_level": "bachelor",
    "marital_status": "married"
}

response = requests.post("http://localhost:5000/api/predict", json=data)
print(response.json())
```

---

## Verify Everything Works

### Checklist:

- [ ] Backend server starts without errors
- [ ] Backend shows "Running on http://127.0.0.1:5000"
- [ ] Frontend opens automatically in browser
- [ ] Frontend URL is http://localhost:3000
- [ ] Form is visible and interactive
- [ ] All form fields can be filled
- [ ] "Predict" button can be clicked
- [ ] Result shows after clicking predict
- [ ] Result shows status (Approved/Denied)
- [ ] Result shows confidence percentage

If all ✅, your application is working perfectly!

---

## Summary of URLs

| Service | URL | Purpose |
|---------|-----|---------|
| Frontend | http://localhost:3000 | Web application |
| Backend API | http://localhost:5000 | REST API server |
| Health Check | http://localhost:5000/api/health | Verify backend status |
| Predict API | http://localhost:5000/api/predict | Make predictions |

---

## File Locations

| Component | Location |
|-----------|----------|
| Backend Server | `server.py` |
| ML Model | `Backend/resourcess/loan_random_forest.pkl` |
| Predictor | `Backend/utils/loan_predictor.py` |
| Frontend | `frontend/src/App.js` |
| Form | `frontend/src/components/PredictionForm.js` |
| Config | `package.json`, `requirements.txt` |

---

## Next Steps

1. **Test** - Run the application with sample data
2. **Customize** - Modify form fields or styling if needed
3. **Learn** - Review the code and understand how it works
4. **Extend** - Add new features or improve the model
5. **Deploy** - Deploy to production when ready

---

## Getting Help

1. **Check the documentation:**
   - `README.md` - Full project documentation
   - `QUICK_START.md` - Quick start guide
   - `PROJECT_REPORT.md` - Complete report
   - `frontend/FRONTEND_GUIDE.md` - Frontend guide

2. **Review console errors** - F12 in browser

3. **Check network requests** - Network tab in DevTools

4. **Verify backend is accessible** - Visit http://localhost:5000/api/health

---

## Quick Command Reference

```powershell
# Change to project directory
cd c:\Users\IT\Project-classification

# Activate Python environment
.venv\Scripts\Activate.ps1

# Start backend
python server.py

# Start frontend (in different terminal)
cd frontend
npm start

# Test health check
Invoke-WebRequest -Uri "http://localhost:5000/api/health"

# Kill backend
taskkill /FI "WINDOWTITLE eq python server.py" /T
```

---

## Support Contacts

For issues with:
- **Python/Backend:** Check Python installation and virtual environment
- **React/Frontend:** Check Node.js installation and npm
- **Database:** Not used in current version
- **Deployment:** See deployment guides

---

**Enjoy using your Loan Classification System!** 🎉

For detailed information, please refer to the documentation files included in the project.
