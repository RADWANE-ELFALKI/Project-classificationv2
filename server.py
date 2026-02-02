from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import os
import sys

# =========================
# Path configuration
# =========================
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, BASE_DIR)

from Backend.utils.loan_predictor import predict_loan_approval

# =========================
# App initialization
# =========================
app = Flask(__name__, static_folder="frontend/build")  # optional: if you serve React
CORS(app)

# =========================
# ROOT → redirect info
# =========================
@app.route("/", methods=["GET"])
def root():
    return jsonify({
        "message": "Use POST /api/predict to get loan prediction",
        "endpoint": "/api/predict",
        "method": "POST",
        "example_body": {
            "age": 31,
            "income": 68000,
            "credit_score": 690,
            "gender": "Female",
            "occupation": "Analyst",
            "education_level": "Bachelor's",
            "marital_status": "Single"
        }
    }), 200

# =========================
# PREDICT ENDPOINT
# =========================
@app.route("/api/predict", methods=["GET", "POST"])
def predict():
    # ---------- GET (browser) ----------
    if request.method == "GET":
        return jsonify({
            "message": "Loan prediction endpoint",
            "method": "POST",
            "description": "Send JSON body to get prediction",
            "example": {
                "age": 31,
                "income": 68000,
                "credit_score": 690,
                "gender": "Female",
                "occupation": "Analyst",
                "education_level": "Bachelor's",
                "marital_status": "Single"
            }
        }), 200

    # ---------- POST (real prediction) ----------
    try:
        data = request.get_json(force=True)

        if not data:
            return jsonify({
                "success": False,
                "error": "JSON body required"
            }), 400

        required_fields = [
            "age",
            "income",
            "credit_score",
            "gender",
            "occupation",
            "education_level",
            "marital_status"
        ]

        missing = [f for f in required_fields if f not in data]
        if missing:
            return jsonify({
                "success": False,
                "error": f"Missing fields: {', '.join(missing)}"
            }), 400

        result = predict_loan_approval(data)

        return jsonify({
            "success": True,
            "prediction": result.get("prediction"),
            "status": result.get("status"),
            "confidence": round(result.get("confidence", 0) * 100, 2)
        }), 200

    except ValueError as e:
        return jsonify({
            "success": False,
            "error": str(e)
        }), 400

    except Exception:
        return jsonify({
            "success": False,
            "error": "Internal server error"
        }), 500

# =========================
# OPTIONAL: Serve React build
# =========================
@app.route("/<path:path>")
def serve_react(path):
    if path != "" and os.path.exists(os.path.join(app.static_folder, path)):
        return send_from_directory(app.static_folder, path)
    return send_from_directory(app.static_folder, "index.html")

# =========================
# MAIN
# =========================
if __name__ == "__main__":
    import os
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 8080)), debug=True)
