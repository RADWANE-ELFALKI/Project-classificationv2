# Loan Classification System

A machine learning application for predicting loan approval status using Random Forest classifier.

## Project Structure

```
Project-classification/
├── Backend/
│   ├── resourcess/
│   │   ├── Loan_Classification.csv (training data)
│   │   ├── loan_random_forest.pkl (trained model)
│   │   ├── loan_model_columns.pkl (model columns)
│   │   └── model_traininng.ipynb (training notebook)
│   ├── utils/
│   │   └── loan_predictor.py (prediction module)
│   └── servisece/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── PredictionForm.js
│   │   │   └── ResultCard.js
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   ├── public/
│   │   └── index.html
│   └── package.json
├── server.py (Flask API)
└── requirements.txt (Python dependencies)
```

## Setup Instructions

### 1. Backend Setup

#### Install Python Dependencies
```bash
cd Project-classification
pip install -r requirements.txt
```

#### Expected requirements.txt content:
```
pandas>=1.3.0
numpy>=1.20.0
scikit-learn>=1.0.0
matplotlib>=3.4.0
jupyter>=1.0.0
ipykernel>=6.0.0
flask>=2.0.0
flask-cors>=3.0.0
```

### 2. Train the Model (Optional - Already Done)

Run the training notebook:
```bash
jupyter notebook Backend/resourcess/model_traininng.ipynb
```

This generates:
- `loan_random_forest.pkl` - Trained Random Forest model
- `loan_model_columns.pkl` - Expected feature columns

### 3. Frontend Setup

```bash
cd frontend
npm install
```

### Running the Application

#### Terminal 1: Run Backend Server
```bash
cd Project-classification
python server.py
```

The API will be available at `http://localhost:5000`

#### Terminal 2: Run React Frontend
```bash
cd frontend
npm start
```

The frontend will open at `http://localhost:3000`

## API Documentation

### Health Check
```
GET /api/health
```

### Predict Loan Approval
```
POST /api/predict
Content-Type: application/json

{
  "age": 35,
  "income": 75000,
  "credit_score": 750,
  "gender": "male",
  "occupation": "engineer",
  "education_level": "bachelor",
  "marital_status": "married"
}
```

**Response:**
```json
{
  "success": true,
  "prediction": 1,
  "status": "Approved",
  "confidence": 85.5
}
```

### Response Fields
- `prediction`: 1 = Approved, 0 = Denied
- `status`: "Approved" or "Denied"
- `confidence`: Confidence percentage (0-100)

## Features

### Frontend
- ✅ Responsive design with modern UI
- ✅ Form validation
- ✅ Real-time prediction feedback
- ✅ Confidence score visualization
- ✅ Mobile-friendly layout
- ✅ Loading states
- ✅ Error handling

### Backend
- ✅ Random Forest classifier (200 estimators)
- ✅ One-hot encoding for categorical features
- ✅ Feature normalization
- ✅ CORS enabled for frontend integration
- ✅ Error handling and validation
- ✅ Model persistence with pickle

## Model Information

- **Algorithm**: Random Forest Classifier
- **Estimators**: 200
- **Max Depth**: 10
- **Min Samples Leaf**: 2
- **Class Weight**: Balanced
- **Features**: 
  - Numerical: age, income, credit_score
  - Categorical: gender, occupation, education_level, marital_status

## Input Requirements

| Field | Type | Range | Example |
|-------|------|-------|---------|
| age | Integer | 18-100 | 35 |
| income | Float | 0+ | 75000 |
| credit_score | Integer | 300-850 | 750 |
| gender | String | male, female, other | male |
| occupation | String | See dropdown | engineer |
| education_level | String | high school, bachelor, master, phd | bachelor |
| marital_status | String | single, married, divorced, widowed | married |

## Testing

### Using cURL
```bash
curl -X POST http://localhost:5000/api/predict \
  -H "Content-Type: application/json" \
  -d '{
    "age": 35,
    "income": 75000,
    "credit_score": 750,
    "gender": "male",
    "occupation": "engineer",
    "education_level": "bachelor",
    "marital_status": "married"
  }'
```

## Troubleshooting

### Issue: Backend connection error
- Ensure backend is running on port 5000
- Check CORS is enabled in server.py
- Verify Flask installation: `pip install flask flask-cors`

### Issue: Model not found
- Ensure `loan_random_forest.pkl` exists in `Backend/resourcess/`
- Ensure `loan_model_columns.pkl` exists in `Backend/resourcess/`
- Re-run the training notebook if files are missing

### Issue: React app won't start
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again
- Ensure Node.js version >= 14

## Performance

- **Model Accuracy**: ~85-90% (from cross-validation)
- **Prediction Time**: < 100ms
- **Response Time**: < 500ms including network

## Future Improvements

- [ ] Add model retraining endpoint
- [ ] Implement user authentication
- [ ] Add prediction history/database
- [ ] Create admin dashboard
- [ ] Add batch prediction capability
- [ ] Implement model versioning
- [ ] Add advanced visualization charts
- [ ] Create API documentation (Swagger)

## License

This project is for educational purposes.
# Project-classification
