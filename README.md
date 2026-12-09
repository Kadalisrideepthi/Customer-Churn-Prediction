# ChurnIQ — Customer Churn Prediction System

## 1. Project Overview

ChurnIQ is a machine learning-based web application that predicts whether a customer is likely to continue using a service or stop using it.

The application accepts customer information, sends it to a Python Flask backend, and displays the predicted outcome, estimated churn probability, risk level, and suggested action.

## 2. Objectives

- Predict customer churn using machine learning.
- Identify customers who may need retention attention.
- Display predictions through a simple, user-friendly dashboard.
- Help users understand estimated churn risk.

## 3. Technologies Used

- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Python, Flask
- **Machine Learning:** Scikit-learn, Logistic Regression
- **Data Processing:** Pandas
- **Model Storage:** Joblib

## 4. Input Features

The trained model uses these four features:

1. Customer tenure — number of months the customer has stayed.
2. Monthly charges — monthly amount charged to the customer.
3. Contract type — month-to-month, one year, or two year.
4. Internet service — Fiber optic, DSL, or no internet service.

The Support Calls field is present in the interface but is not currently used by the trained model.

## 5. Machine Learning Model

ChurnIQ uses Logistic Regression, a supervised machine learning algorithm for classification.

The model was trained using the Telco Customer Churn dataset. The reported test accuracy is **77.43%**.

The model and feature-column information are saved in `churn_model.pkl` and `churn_features.pkl`.

## 6. Main Features

- Customer analytics dashboard.
- Customer churn statistics and visualizations.
- Customer information form.
- Machine learning-based churn prediction.
- Estimated churn probability.
- Low, moderate, and high risk labels.
- Suggested retention actions.
- Dark navy and purple user interface.

## 7. Project Structure

```text
Customer Churn Prediction/
├── index.html
├── style.css
├── script.js
├── app.py
├── churn_model.pkl
├── churn_features.pkl
├── requirements.txt
├── README.md
└── WA_Fn-UseC_-Telco-Customer-Churn.csv
```

The dataset file is included only if it is available in the submission folder.

## 8. How to Run the Project

### Step 1: Open the project folder

Open the project folder in VS Code.

### Step 2: Install dependencies

Open the VS Code terminal and run:

```bash
py -m pip install -r requirements.txt
```

### Step 3: Start the backend

Run:

```bash
py app.py
```

Wait until Flask reports that the server is running at:

`http://127.0.0.1:5000`

Keep the terminal open while using the application.

### Step 4: Open the frontend

Open `index.html` in your browser using VS Code Live Server or your preferred local web server.

### Step 5: Make a prediction

Enter the customer information, select the required options, and click **Predict Churn Risk**.

The application displays the prediction and estimated churn probability.

## 9. Future Enhancements

- Add prediction history.
- Include additional validated customer features.
- Compare multiple machine learning algorithms.
- Improve model evaluation using precision, recall, F1-score, and a confusion matrix.
- Deploy the application online.

## 10. Conclusion

ChurnIQ demonstrates how machine learning can be integrated into a web application to estimate customer churn risk. It combines a trained classification model, a Flask API, and an interactive dashboard to present predictions in an understandable format.
