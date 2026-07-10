import React, { useState } from "react";
import { motion } from "motion/react";
import { Activity, ShieldAlert, Heart, Clipboard, User, FileText, ArrowUpRight, CheckCircle2, RotateCcw, AlertTriangle, Info, ShieldCheck, Brain } from "lucide-react";
import { PatientData, PredictionRecord } from "../types";

interface AssessViewProps {
  onPredict: (data: PatientData) => Promise<PredictionRecord | null>;
  isPredicting: boolean;
  latestPrediction: PredictionRecord | null;
  setLatestPrediction: (pred: PredictionRecord | null) => void;
}

export default function AssessView({ onPredict, isPredicting, latestPrediction, setLatestPrediction }: AssessViewProps) {
  // Form state
  const [formData, setFormData] = useState<PatientData>({
    patientName: "",
    patientId: "",
    pregnancies: 2,
    glucose: 110,
    bloodPressure: 72,
    skinThickness: 20,
    insulin: 80,
    bmi: 28.5,
    diabetesPedigree: 0.35,
    age: 32
  });

  const [formError, setFormError] = useState<string | null>(null);

  // Clinical prefill templates for demo reviewers
  const handlePrefill = (preset: "low" | "moderate" | "high") => {
    setLatestPrediction(null);
    setFormError(null);
    if (preset === "low") {
      setFormData({
        patientName: "Emily Chen",
        patientId: `P-${Math.floor(1000 + Math.random() * 9000)}`,
        pregnancies: 1,
        glucose: 85,
        bloodPressure: 68,
        skinThickness: 15,
        insulin: 0,
        bmi: 22.4,
        diabetesPedigree: 0.24,
        age: 26
      });
    } else if (preset === "moderate") {
      setFormData({
        patientName: "Eleanor Vance",
        patientId: `P-${Math.floor(1000 + Math.random() * 9000)}`,
        pregnancies: 3,
        glucose: 124,
        bloodPressure: 78,
        skinThickness: 28,
        insulin: 112,
        bmi: 31.2,
        diabetesPedigree: 0.48,
        age: 38
      });
    } else {
      setFormData({
        patientName: "Diana Ross",
        patientId: `P-${Math.floor(1000 + Math.random() * 9000)}`,
        pregnancies: 6,
        glucose: 168,
        bloodPressure: 84,
        skinThickness: 38,
        insulin: 210,
        bmi: 39.5,
        diabetesPedigree: 0.82,
        age: 48
      });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const isMeta = ["patientName", "patientId"].includes(name);
    setFormData(prev => ({
      ...prev,
      [name]: isMeta ? value : parseFloat(value) || 0
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    // Basic validation
    if (formData.glucose < 0 || formData.glucose > 300) {
      setFormError("Glucose concentration must be a logical clinical value between 0 and 300 mg/dL.");
      return;
    }
    if (formData.bmi < 10 || formData.bmi > 80) {
      setFormError("BMI must be a logical value between 10.0 and 80.0.");
      return;
    }
    if (formData.age < 1 || formData.age > 120) {
      setFormError("Patient age must be between 1 and 120 years.");
      return;
    }

    await onPredict(formData);
  };

  const handleReset = () => {
    setFormData({
      patientName: "",
      patientId: "",
      pregnancies: 0,
      glucose: 100,
      bloodPressure: 70,
      skinThickness: 20,
      insulin: 0,
      bmi: 25.0,
      diabetesPedigree: 0.35,
      age: 30
    });
    setLatestPrediction(null);
    setFormError(null);
  };

  // Dial calculations for SVG gauge
  const consensusValue = latestPrediction ? latestPrediction.consensusScore * 100 : 0;
  const radius = 50;
  const strokeWidth = 10;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (consensusValue / 100) * circumference;

  // Determine color based on consensus
  const getRiskColor = (score: number) => {
    if (score >= 0.60) return { bg: "bg-rose-50 border-rose-100", text: "text-rose-600", stroke: "#EF4444", label: "HIGH RISK" };
    if (score >= 0.30) return { bg: "bg-amber-50 border-amber-100", text: "text-amber-600", stroke: "#F59E0B", label: "MODERATE RISK" };
    return { bg: "bg-emerald-50 border-emerald-100", text: "text-emerald-600", stroke: "#10B981", label: "LOW RISK" };
  };

  const riskStyle = getRiskColor(latestPrediction?.consensusScore ?? 0);

  return (
    <div className="space-y-8" id="assess-view-root">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <Clipboard className="w-6 h-6 text-indigo-600" />
            Patient Risk Stratification
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Input clinical indicators to run parallel ML models and obtain consensus-driven risk predictions.
          </p>
        </div>

        {/* Demo Prefills */}
        <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl w-fit">
          <span className="text-xs font-semibold text-slate-500 px-2">Presets:</span>
          <button
            onClick={() => handlePrefill("low")}
            className="px-2.5 py-1 text-xs bg-white text-emerald-700 hover:text-emerald-600 font-semibold rounded-lg shadow-sm border border-slate-200 cursor-pointer"
            id="btn-prefill-low"
          >
            Low Risk
          </button>
          <button
            onClick={() => handlePrefill("moderate")}
            className="px-2.5 py-1 text-xs bg-white text-amber-700 hover:text-amber-600 font-semibold rounded-lg shadow-sm border border-slate-200 cursor-pointer"
            id="btn-prefill-mod"
          >
            Borderline
          </button>
          <button
            onClick={() => handlePrefill("high")}
            className="px-2.5 py-1 text-xs bg-white text-rose-700 hover:text-rose-600 font-semibold rounded-lg shadow-sm border border-slate-200 cursor-pointer"
            id="btn-prefill-high"
          >
            High Risk
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form Container */}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 md:p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6 lg:col-span-7"
          id="assess-form"
        >
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <User className="w-5 h-5 text-indigo-500" />
              Patient Bio-metrics & Metadata
            </h2>
          </div>

          {/* Form Error Alert */}
          {formError && (
            <div className="flex items-center gap-3 p-4 bg-rose-50 border border-rose-100 rounded-xl text-rose-700 text-sm">
              <AlertTriangle className="w-5 h-5 flex-shrink-0" />
              <span>{formError}</span>
            </div>
          )}

          {/* Metadata Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                Patient Name
              </label>
              <div className="relative">
                <input
                  type="text"
                  name="patientName"
                  value={formData.patientName}
                  onChange={handleChange}
                  placeholder="e.g. Sarah Jenkins"
                  className="w-full px-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all text-slate-800 font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                Patient Medical ID
              </label>
              <input
                type="text"
                name="patientId"
                value={formData.patientId}
                onChange={handleChange}
                placeholder="e.g. P-4821"
                className="w-full px-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all text-slate-800 font-medium"
              />
            </div>
          </div>

          <div className="border-b border-slate-100 pt-2 pb-2">
            <h2 className="text-xs font-extrabold text-indigo-600 uppercase tracking-widest flex items-center gap-1">
              <Activity className="w-4 h-4" />
              8 Bio-metric Parameters (Pima Dataset Compliant)
            </h2>
          </div>

          {/* 8-Inputs Parameter Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
            {/* Pregnancies */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Pregnancies
                </label>
                <span className="text-xs font-mono text-slate-400 bg-slate-50 px-1.5 py-0.5 rounded">0–17</span>
              </div>
              <input
                type="number"
                name="pregnancies"
                min="0"
                max="25"
                step="1"
                value={formData.pregnancies}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all text-slate-800 font-mono font-medium"
              />
              <p className="text-[11px] text-slate-400 mt-1">Number of times pregnant</p>
            </div>

            {/* Glucose */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Plasma Glucose (2-hr)
                </label>
                <span className="text-xs font-mono text-indigo-500 bg-indigo-50 px-1.5 py-0.5 rounded font-bold">Key feature</span>
              </div>
              <input
                type="number"
                name="glucose"
                min="0"
                max="350"
                step="1"
                value={formData.glucose}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all text-slate-800 font-mono font-medium"
              />
              <p className="text-[11px] text-slate-400 mt-1">Oral glucose tolerance test (mg/dL)</p>
            </div>

            {/* Blood Pressure */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Diastolic BP
                </label>
                <span className="text-xs font-mono text-slate-400 bg-slate-50 px-1.5 py-0.5 rounded">0–122</span>
              </div>
              <input
                type="number"
                name="bloodPressure"
                min="0"
                max="150"
                step="1"
                value={formData.bloodPressure}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all text-slate-800 font-mono font-medium"
              />
              <p className="text-[11px] text-slate-400 mt-1">Diastolic blood pressure (mm Hg)</p>
            </div>

            {/* Skin Thickness */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Triceps Skin Thickness
                </label>
                <span className="text-xs font-mono text-slate-400 bg-slate-50 px-1.5 py-0.5 rounded">0–99</span>
              </div>
              <input
                type="number"
                name="skinThickness"
                min="0"
                max="100"
                step="1"
                value={formData.skinThickness}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all text-slate-800 font-mono font-medium"
              />
              <p className="text-[11px] text-slate-400 mt-1">Triceps skin fold thickness (mm)</p>
            </div>

            {/* Insulin */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                  2-Hour Serum Insulin
                </label>
                <span className="text-xs font-mono text-slate-400 bg-slate-50 px-1.5 py-0.5 rounded">0–846</span>
              </div>
              <input
                type="number"
                name="insulin"
                min="0"
                max="900"
                step="1"
                value={formData.insulin}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all text-slate-800 font-mono font-medium"
              />
              <p className="text-[11px] text-slate-400 mt-1">2-Hour serum insulin (mu U/ml)</p>
            </div>

            {/* BMI */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Body Mass Index (BMI)
                </label>
                <span className="text-xs font-mono text-indigo-500 bg-indigo-50 px-1.5 py-0.5 rounded font-bold">Key feature</span>
              </div>
              <input
                type="number"
                name="bmi"
                min="0"
                max="80"
                step="0.1"
                value={formData.bmi}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all text-slate-800 font-mono font-medium"
              />
              <p className="text-[11px] text-slate-400 mt-1">Body mass index (weight kg / height m²)</p>
            </div>

            {/* Diabetes Pedigree */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Diabetes Pedigree (DPF)
                </label>
                <span className="text-xs font-mono text-slate-400 bg-slate-50 px-1.5 py-0.5 rounded">0.08–2.42</span>
              </div>
              <input
                type="number"
                name="diabetesPedigree"
                min="0"
                max="3"
                step="0.001"
                value={formData.diabetesPedigree}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all text-slate-800 font-mono font-medium"
              />
              <p className="text-[11px] text-slate-400 mt-1">Pedigree index score (heritability weight)</p>
            </div>

            {/* Age */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Age (years)
                </label>
                <span className="text-xs font-mono text-slate-400 bg-slate-50 px-1.5 py-0.5 rounded">21–81</span>
              </div>
              <input
                type="number"
                name="age"
                min="1"
                max="120"
                step="1"
                value={formData.age}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all text-slate-800 font-mono font-medium"
              />
              <p className="text-[11px] text-slate-400 mt-1">Patient chronological age</p>
            </div>
          </div>

          <div className="flex items-center gap-3 border-t border-slate-100 pt-6">
            <button
              type="button"
              onClick={handleReset}
              className="px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-xl flex items-center gap-2 transition-all cursor-pointer"
              id="btn-reset"
            >
              <RotateCcw className="w-4 h-4" />
              Reset Inputs
            </button>
            <button
              type="submit"
              disabled={isPredicting}
              className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-400 text-white font-semibold rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/10 transition-all cursor-pointer"
              id="btn-submit-predict"
            >
              {isPredicting ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Quantifying Biomarkers...
                </>
              ) : (
                <>
                  <Activity className="w-4 h-4" />
                  Compute Risk Stratification
                </>
              )}
            </button>
          </div>
        </form>

        {/* Results Container */}
        <div className="lg:col-span-5 space-y-6">
          {!latestPrediction && !isPredicting ? (
            <div className="bg-slate-50 border border-dashed border-slate-200 rounded-3xl p-8 flex flex-col items-center justify-center text-center h-full min-h-[400px]">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-slate-100 text-indigo-500 mb-4 animate-bounce">
                <Info className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-800">Awaiting Clinical Data</h3>
              <p className="text-slate-500 text-sm max-w-xs mt-2">
                Fill in the bio-metric parameters on the left or select a pre-filled preset, then click compute.
              </p>
            </div>
          ) : isPredicting ? (
            <div className="bg-white border border-slate-100 rounded-3xl p-8 shadow-sm flex flex-col items-center justify-center text-center h-full min-h-[400px] space-y-4">
              <div className="relative">
                <div className="w-16 h-16 rounded-full border-4 border-indigo-100 border-t-indigo-600 animate-spin"></div>
                <Brain className="w-6 h-6 text-indigo-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-slate-800">Compiling Ensemble Consensus</h3>
                <p className="text-slate-500 text-sm max-w-xs leading-relaxed">
                  Feeding clinical inputs through Logistic Regression, Random Forest, MLP, and XGBoost models...
                </p>
              </div>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", damping: 15 }}
              className="space-y-6"
              id="prediction-result-panel"
            >
              {/* Primary Score Dial Card */}
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Aggregate Score</span>
                  <div className={`px-2.5 py-1 rounded-full text-xs font-extrabold flex items-center gap-1 border ${riskStyle.bg} ${riskStyle.text}`}>
                    {latestPrediction.riskCategory === "High" ? <ShieldAlert className="w-3.5 h-3.5" /> : latestPrediction.riskCategory === "Moderate" ? <AlertTriangle className="w-3.5 h-3.5" /> : <ShieldCheck className="w-3.5 h-3.5" />}
                    {riskStyle.label}
                  </div>
                </div>

                {/* SVG Risk Dial */}
                <div className="flex flex-col items-center justify-center py-4" id="risk-dial-gauge">
                  <div className="relative w-36 h-36">
                    <svg className="w-full h-full transform -rotate-90">
                      {/* Gray track background */}
                      <circle
                        cx="72"
                        cy="72"
                        r={radius}
                        stroke="#F1F5F9"
                        strokeWidth={strokeWidth}
                        fill="transparent"
                      />
                      {/* Active colored track */}
                      <motion.circle
                        cx="72"
                        cy="72"
                        r={radius}
                        stroke={riskStyle.stroke}
                        strokeWidth={strokeWidth}
                        fill="transparent"
                        strokeDasharray={circumference}
                        initial={{ strokeDashoffset: circumference }}
                        animate={{ strokeDashoffset }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        strokeLinecap="round"
                      />
                    </svg>
                    {/* Centered Score text */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-3xl font-extrabold text-slate-800 font-mono tracking-tighter">
                        {consensusValue.toFixed(1)}%
                      </span>
                      <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mt-0.5">
                        Consensus Risk
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 font-medium text-center mt-3 max-w-[200px]">
                    Aggregate clinical probability across all 4 benchmark models.
                  </p>
                </div>
              </div>

              {/* Individual Model Consensus Breakdown */}
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider border-b border-slate-100 pb-2">
                  Parallel Model Outputs (Probabilities)
                </h3>
                
                <div className="space-y-3" id="consensus-progress-bars">
                  {/* XGBoost */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-indigo-600"></span>
                        XGBoost Classifier <span className="text-[9px] bg-indigo-50 text-indigo-600 px-1 py-0.2 rounded font-bold uppercase tracking-wide">Best Model</span>
                      </span>
                      <span className="font-mono font-bold text-slate-900">{(latestPrediction.xgbScore * 100).toFixed(1)}%</span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${latestPrediction.xgbScore * 100}%` }}
                        transition={{ duration: 0.8 }}
                        className="h-full bg-indigo-600 rounded-full"
                      />
                    </div>
                  </div>

                  {/* Random Forest */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                        Random Forest
                      </span>
                      <span className="font-mono font-bold text-slate-900">{(latestPrediction.rfScore * 100).toFixed(1)}%</span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${latestPrediction.rfScore * 100}%` }}
                        transition={{ duration: 0.8 }}
                        className="h-full bg-blue-500 rounded-full"
                      />
                    </div>
                  </div>

                  {/* MLP Neural Network */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-violet-500"></span>
                        MLP Neural Network
                      </span>
                      <span className="font-mono font-bold text-slate-900">{(latestPrediction.mlpScore * 100).toFixed(1)}%</span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${latestPrediction.mlpScore * 100}%` }}
                        transition={{ duration: 0.8 }}
                        className="h-full bg-violet-500 rounded-full"
                      />
                    </div>
                  </div>

                  {/* Logistic Regression */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                        Logistic Regression <span className="text-[9px] bg-slate-100 text-slate-500 px-1 py-0.2 rounded font-bold uppercase tracking-wide">Linear</span>
                      </span>
                      <span className="font-mono font-bold text-slate-900">{(latestPrediction.lrScore * 100).toFixed(1)}%</span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${latestPrediction.lrScore * 100}%` }}
                        transition={{ duration: 0.8 }}
                        className="h-full bg-emerald-500 rounded-full"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Risk Factors Panel */}
              {latestPrediction.riskFactors.length > 0 && (
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-3">
                  <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-100 pb-2">
                    <AlertTriangle className="w-4 h-4 text-amber-500" />
                    Identified Risk Factors
                  </h3>
                  <ul className="space-y-2" id="risk-factors-list">
                    {latestPrediction.riskFactors.map((factor, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-1.5 flex-shrink-0"></span>
                        <span className="font-semibold text-slate-700">{factor}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Recommendations Card */}
              <div className="bg-gradient-to-br from-indigo-50 to-slate-50 p-6 rounded-3xl border border-indigo-100/50 space-y-4">
                <h3 className="text-xs font-extrabold text-indigo-950 uppercase tracking-widest flex items-center gap-1.5">
                  <CheckCircle2 className="w-4.5 h-4.5 text-indigo-600" />
                  Evidence-Based Recommendations
                </h3>
                
                <div className="space-y-3" id="recommendations-list">
                  {latestPrediction.recommendations.map((rec, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-xs leading-relaxed text-indigo-950">
                      <span className="bg-indigo-200/50 text-indigo-800 font-bold px-1.5 py-0.5 rounded text-[10px] font-mono mt-0.5">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span>{rec}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
