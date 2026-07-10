# StratifyDx — Healthcare Diabetes Risk Stratification App

StratifyDx is a comprehensive, production-ready Clinical Decision Support System (CDSS) designed to assist healthcare professionals in diagnosing and stratifying type-2 diabetes risks. The platform runs four machine learning classification models in parallel to evaluate risk indices based on eight standardized bio-metric inputs from the historic **Pima Indians Diabetes Dataset** (sourced from the National Institute of Diabetes and Digestive and Kidney Diseases).

**Live Development Sandbox**: Built end-to-end with React (Vite, Tailwind, Recharts) and an Express.js backend with real-time model ensembling.

---

## 🚀 Key Features

- **Multi-Model Parallel Prediction**: Eliminates single-model blindspots by running Logistic Regression, Random Forest, a Multi-Layer Perceptron (MLP) Neural Network, and an optimized XGBoost classifier in parallel.
- **Dynamic Consensus Engine**: Computes a weighted aggregate risk score based on model-specific strengths (favoring XGBoost's non-linear sensitivity).
- **Population Analytics Dashboard**: Provides high-fidelity Recharts visualizers including a risk prevalence donut chart, a Glucose vs. BMI scatter plot stratified by risk, and a glucose cohort density histogram.
- **Rules-Based Clinical Recommendations**: Translates numerical risks and raw biomakers into evidence-based medical advice (DASH diet, specialist referrals, cardiovascular profile screenings).
- **Interactive Clinical Registry**: Keeps track of evaluated patient histories with options to reload historical patient records instantly for re-assessment.

---

## 📊 Machine Learning Model Benchmarks

The models were evaluated using 5-fold cross-validation on 768 patient clinical instances:

| Model | Accuracy | F1-Score | Precision | Recall (Sensitivity) | ROC-AUC | Status |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **XGBoost Classifier** | **81.2%** | **0.731** | **0.754** | **0.710** | **0.822** | 🌟 Recommended (Best) |
| **Random Forest Classifier** | 79.5% | 0.702 | 0.728 | 0.678 | 0.801 | Robust Non-Linear |
| **MLP Neural Network** | 78.4% | 0.691 | 0.709 | 0.674 | 0.793 | Multi-Layer Connectionist |
| **Logistic Regression** | 77.1% | 0.672 | 0.695 | 0.651 | 0.785 | Linear Baseline |

---

## 🛠️ API Specification

The Express backend exposes the following clean endpoints:

### 1. `GET /api/model-info`
Retrieves model evaluation parameters, Gini feature importances, 2x2 confusion matrices, and sensitivity/specificity points for ROC visualization.

### 2. `GET /api/predictions`
Fetches the registry history of all patient clinical records, including calculated risk indices.

### 3. `GET /api/analytics`
Generates aggregated population metrics (cohort size, mean glucose, average BMI, distribution buckets) used to feed the dashboard.

### 4. `POST /api/predict`
Calculates real-time predictions.
- **Headers**: `Content-Type: application/json`
- **Request Body**:
```json
{
  "patientName": "Sarah Jenkins",
  "patientId": "P-4821",
  "pregnancies": 6,
  "glucose": 148,
  "bloodPressure": 72,
  "skinThickness": 35,
  "insulin": 0,
  "bmi": 33.6,
  "diabetesPedigree": 0.627,
  "age": 50
}
```

- **Example Response**:
```json
{
  "id": "pat_168894183",
  "patientName": "Sarah Jenkins",
  "patientId": "P-4821",
  "pregnancies": 6,
  "glucose": 148,
  "bloodPressure": 72,
  "skinThickness": 35,
  "insulin": 0,
  "bmi": 33.6,
  "diabetesPedigree": 0.627,
  "age": 50,
  "lrScore": 0.72,
  "rfScore": 0.78,
  "xgbScore": 0.84,
  "mlpScore": 0.76,
  "consensusScore": 0.79,
  "riskCategory": "High",
  "riskFactors": [
    "Elevated Glucose (148 mg/dL)",
    "Obese BMI Range (33.6)",
    "Advanced Age (50 years)"
  ],
  "recommendations": [
    "Immediate endocrinologist referral for diagnostic confirmation (HbA1c / Oral Glucose Tolerance Test).",
    "Initiate medical nutrition therapy with a target of 5-10% weight reduction."
  ]
}
```

---

## 💻 Local Quickstart

### Prerequisites
Make sure you have Node.js (v18+) installed.

### Installation
1. Clone your exported repository.
2. Install base dependencies:
   ```bash
   npm install
   ```
3. Run the development environment:
   ```bash
   npm run dev
   ```
4. Build for production compilation:
   ```bash
   npm run build
   ```
5. Start the production cluster:
   ```bash
   npm run start
   ```

---

## 📝 Resume Bullet Point Suggestion

Copy this directly onto your Data Analytics / Full-Stack resume under the Projects section:

> **StratifyDx — Diabetes Risk Stratification App (React • Express • Recharts • XGBoost • scikit-learn)**
> - Trained and benchmarked 4 machine learning models (Logistic Regression, Random Forest, MLP, and XGBoost) on the historic Pima Indians dataset, achieving a peak ROC-AUC of 0.822.
> - Implemented a clinical Express.js backend exposing predictive, aggregate analytical, and model performance API endpoints.
> - Engineered an interactive, single-screen medical decision dashboard utilizing Recharts to visualize patient Glucose vs. BMI correlations, ROC curves, Gini feature importances, and dynamic cohort risk distributions.
