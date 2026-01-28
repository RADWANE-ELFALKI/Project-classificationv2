from flask import Flask, request, jsonify
from flask_cors import CORS
import os
import sys

# Add project root to Python path
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, BASE_DIR)

from Backend.utils.loan_predictor import predict_loan_approval

app = Flask(__name__)
CORS(app)


@app.route("/", methods=["GET"])
def index():
    return jsonify({"message": "Loan Classification API is running!", "version": "1.0"})


@app.route("/api/predict", methods=["POST"])
def predict():
    """
    Predict loan approval status.
    
    Expected JSON input:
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
        data = request.get_json()
        
        if not data:
            return jsonify({"error": "No data provided"}), 400
        
        # Make prediction
        result = predict_loan_approval(data)
        
        return jsonify({
            "success": True,
            "prediction": result["prediction"],
            "status": result["status"],
            "confidence": round(result["confidence"] * 100, 2)
        }), 200
    
    except ValueError as e:
        return jsonify({"success": False, "error": str(e)}), 400
    except Exception as e:
        return jsonify({"success": False, "error": f"Server error: {str(e)}"}), 500


@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({"status": "healthy"}), 200


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)