const form = document.getElementById("churnForm");
const result = document.getElementById("prediction");

const predictionDescription =
    document.getElementById("predictionDescription");
const probabilityBar =
    document.getElementById("probabilityBar");
const probabilityText =
    document.getElementById("probabilityText");

form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const tenure = Number(document.getElementById("tenure").value);
    const monthlyCharges = Number(
        document.getElementById("monthlyCharges").value
    );
    const contract = document.getElementById("contract").value;
    const internetService =
        document.getElementById("internetService").value;

    result.textContent = "Analyzing customer data...";

    const customerData = {
        tenure: tenure,
        MonthlyCharges: monthlyCharges,
        Contract: contract === "monthly"
            ? "Month-to-month"
            : contract === "yearly"
                ? "One year"
                : "Two year",
        InternetService: internetService === "fiber"
            ? "Fiber optic"
            : internetService === "dsl"
                ? "DSL"
                : "No"
    };

    try {
        const response = await fetch(
            "http://127.0.0.1:5000/predict",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(customerData)
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Prediction failed.");
        }

        result.textContent = data.prediction;
        
        const riskLevel = document.getElementById("riskLevel");
        const suggestedAction = document.getElementById("suggestedAction");

        if (riskLevel && suggestedAction) {
            const probability = data.churn_probability;

            if (probability >= 60) {
                riskLevel.textContent = "Risk level: High";
                suggestedAction.textContent =
                    "Consider a personalized retention offer and follow-up to understand the customer's concerns.";
            } else if (probability >= 30) {
                riskLevel.textContent = "Risk level: Moderate";
                suggestedAction.textContent =
                    "Review the customer's contract and service experience, and consider a suitable retention offer.";
            } else {
                riskLevel.textContent = "Risk level: Low";
                suggestedAction.textContent =
                    "Continue regular engagement and monitor the customer's experience.";
            }
        }


        const resultCard = document.getElementById("result");

        if (resultCard) {
            resultCard.classList.remove("churn-risk", "stay-risk");

            if (data.prediction === "Likely to Churn") {
                resultCard.classList.add("churn-risk");
            } else {
                resultCard.classList.add("stay-risk");
        }
}

        if (predictionDescription) {
            predictionDescription.textContent =
                data.prediction === "Likely to Churn"
                    ? "This customer may need additional retention attention."
                    : "The model predicts this customer is more likely to stay.";
        }

        if (probabilityBar) {
            probabilityBar.style.width =
                `${data.churn_probability}%`;
        }

        if (probabilityText) {
            probabilityText.textContent =
                `Estimated churn probability: ${data.churn_probability}%`;
        }

    } catch (error) {
        console.error("Prediction error:", error);

        result.textContent =
            "Unable to get a prediction. Please check the backend.";

        if (probabilityText) {
            probabilityText.textContent =
                "Prediction could not be completed.";
        }
    }
});
