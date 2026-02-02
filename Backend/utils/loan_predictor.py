import pickle
import pandas as pd
import os

# Get the directory of the model files
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODELS_DIR = os.path.join(BASE_DIR, "resourcess")
MODEL_PATH = os.path.join(MODELS_DIR, "loan_random_forest.pkl")
COLS_PATH = os.path.join(MODELS_DIR, "loan_model_columns.pkl")

# Load model and columns
try:
    with open(MODEL_PATH, "rb") as f:
        model = pickle.load(f)
    
    with open(COLS_PATH, "rb") as f:
        model_columns = pickle.load(f)
except Exception as e:
    print(f"Error loading model: {e}")
    model = None
    model_columns = None
    
def prepare_input(data):
    """
    Prepare input data for prediction.
    
    Expected input format:
    {
        "age": int,
        "income": float,
        "credit_score": int,
        "gender": str,
        "occupation": str,
        "education_level": str,
        "marital_status": str
    }
    """
    try:
        # Extract numerical features
        numerical_features = {
            "age": float(data.get("age", 0)),
            "income": float(data.get("income", 0)),
            "credit_score": float(data.get("credit_score", 0))
        }
        
        # Extract categorical features (lowercase)
        categorical_features = {
            "gender": str(data.get("gender", "")).lower(),
            "occupation": str(data.get("occupation", "")).lower(),
            "education_level": str(data.get("education_level", "")).lower(),
            "marital_status": str(data.get("marital_status", "")).lower()
        }
        
        # Create a dataframe with numerical features
        df_input = pd.DataFrame([numerical_features])
        
        # One-hot encode categorical features
        df_cat = pd.DataFrame([categorical_features])
        df_cat_encoded = pd.get_dummies(df_cat, drop_first=False)
        
        # Combine features
        df_prepared = pd.concat([df_input, df_cat_encoded], axis=1)
        
        # Reindex to match model's expected columns
        df_prepared = df_prepared.reindex(columns=model_columns, fill_value=0)
        
        return df_prepared
    
    except Exception as e:
        raise ValueError(f"Error preparing input: {str(e)}")


def predict_loan_approval(data):
    """
    Predict loan approval status.
    
    Returns:
    {
        "prediction": 1 or 0 (1=Approved, 0=Denied),
        "confidence": probability (0-1),
        "status": "Approved" or "Denied"
    }
    """
    try:
        if model is None or model_columns is None:
            raise RuntimeError("Model not loaded properly")
        
        # Prepare the input
        X_prepared = prepare_input(data)
        
        # Make prediction
        prediction = model.predict(X_prepared)[0]
        confidence = model.predict_proba(X_prepared)[0]
        
        # Get the probability for the predicted class
        pred_confidence = float(confidence[int(prediction)])
        
        return {
            "prediction": int(prediction),
            "confidence": pred_confidence,
            "status": "Approved" if prediction == 1 else "Denied"
        }
    
    except Exception as e:
        raise ValueError(f"Error making prediction: {str(e)}")
