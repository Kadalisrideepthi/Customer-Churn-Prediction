
from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import joblib

app = Flask(__name__)
CORS(app)

# Load the trained machine learning model and training features
model = joblib.load("churn_model.pkl")
feature_columns = joblib.load("churn_features.pkl")


@app.route("/")
def home():
    return jsonify({
        "message": "Customer Churn Prediction API is running!"
    })


@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json()

        if not data:
            return jsonify({"error": "No customer data received"}), 400

        # Create one row containing the original training feature names.
        customer = pd.DataFrame([{
            "tenure": float(data["tenure"]),
            "MonthlyCharges": float(data["MonthlyCharges"]),
            "Contract": data["Contract"],
            "InternetService": data["InternetService"]
        }])

        # Convert categorical fields into the same style of columns
        # used by the training data.
        customer = pd.get_dummies(customer, dtype=int)

        # Add missing training columns and arrange them in training order.
        customer = customer.reindex(
            columns=feature_columns,
            fill_value=0
        )

        # Get the model prediction and churn probability.
        prediction = int(model.predict(customer)[0])
        probabilities = model.predict_proba(customer)[0]

        # Find the probability corresponding to class 1 (churn).
        class_positions = list(model.classes_)
        churn_index = class_positions.index(1)
        churn_probability = float(probabilities[churn_index] * 100)

        return jsonify({
            "prediction": (
                "Likely to Churn"
                if prediction == 1
                else "Likely to Stay"
            ),
            "churn_probability": round(churn_probability, 2)
        })

    except KeyError as error:
        return jsonify({
            "error": f"Missing required field: {error}"
        }), 400

    except (TypeError, ValueError) as error:
        return jsonify({
            "error": f"Invalid customer data: {error}"
        }), 400

    except Exception as error:
        app.logger.exception("Prediction failed")
        return jsonify({
            "error": "Prediction failed. Check the backend logs."
        }), 500


if __name__ == "__main__":
    app.run(debug=True, port=5000)
