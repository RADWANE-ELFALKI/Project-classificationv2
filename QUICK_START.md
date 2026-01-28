# Quick Start Guide

## For Windows Users

### Step 1: Install Frontend Dependencies

Open PowerShell and navigate to the project:

```powershell
cd c:\Users\IT\Project-classification\frontend
npm install
```

### Step 2: Start Backend Server

Open a new PowerShell terminal:

```powershell
cd c:\Users\IT\Project-classification
python server.py
```

You should see:
```
Running on http://127.0.0.1:5000
```

### Step 3: Start React Frontend

Open another PowerShell terminal:

```powershell
cd c:\Users\IT\Project-classification\frontend
npm start
```

This will automatically open your browser at `http://localhost:3000`

### Step 4: Test the Application

1. Fill in the form with applicant information
2. Click "🔍 Predict" button
3. See the prediction result with confidence score

---

## Troubleshooting

### Issue: "Module not found" error
**Solution:** Ensure all Python packages are installed
```powershell
cd c:\Users\IT\Project-classification
pip install -r requirements.txt
pip install flask flask-cors
```

### Issue: Port 5000 already in use
**Solution:** Change port in server.py line:
```python
app.run(host="0.0.0.0", port=8000, debug=True)  # Change 5000 to 8000
```

Then update frontend fetch URL in `frontend/src/App.js`:
```javascript
const response = await fetch('http://localhost:8000/api/predict', {
```

### Issue: React won't start
**Solution:** Clear npm cache
```powershell
cd c:\Users\IT\Project-classification\frontend
npm cache clean --force
rm -r node_modules
rm package-lock.json
npm install
npm start
```

### Issue: "Cannot find model" error
**Solution:** Ensure model files exist
```
✓ Backend/resourcess/loan_random_forest.pkl
✓ Backend/resourcess/loan_model_columns.pkl
```

If missing, run the training notebook to regenerate them.

---

## API Testing with PowerShell

Test the prediction endpoint:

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

---

## Test Data Examples

### Likely to be Approved ✅
```json
{
  "age": 45,
  "income": 150000,
  "credit_score": 800,
  "gender": "male",
  "occupation": "manager",
  "education_level": "master",
  "marital_status": "married"
}
```

### Likely to be Denied ❌
```json
{
  "age": 25,
  "income": 20000,
  "credit_score": 500,
  "gender": "female",
  "occupation": "student",
  "education_level": "high school",
  "marital_status": "single"
}
```

---

## Key Features

✅ **Backend (Flask)**
- RESTful API
- Random Forest ML model (200 estimators)
- CORS enabled
- Error handling
- Health check endpoint

✅ **Frontend (React)**
- Modern, responsive UI
- Real-time validation
- Loading states
- Confidence visualization
- Mobile-friendly design
- Error messaging

---

## Project Files Summary

| File | Purpose |
|------|---------|
| `server.py` | Flask API server |
| `Backend/utils/loan_predictor.py` | ML prediction logic |
| `Backend/resourcess/model_traininng.ipynb` | Model training code |
| `frontend/src/App.js` | React main component |
| `frontend/src/components/` | React form & result components |
| `requirements.txt` | Python dependencies |
| `frontend/package.json` | Node/React dependencies |

---

## Next Steps

- [ ] Test with various inputs
- [ ] Customize form fields if needed
- [ ] Deploy to production (e.g., Heroku, AWS)
- [ ] Add user authentication
- [ ] Create admin dashboard
- [ ] Add data persistence/logging
