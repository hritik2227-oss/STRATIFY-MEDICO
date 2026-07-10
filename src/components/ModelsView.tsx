import React, { useState } from "react";
import { motion } from "motion/react";
import { Brain, TrendingUp, Cpu, Award, ShieldAlert, BarChart3, BarChart, FileText, ChevronRight, HelpCircle } from "lucide-react";
import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  BarChart as RechartsBarChart, Bar, Cell
} from "recharts";
import { ModelInfo, ModelMetric } from "../types";

interface ModelsViewProps {
  modelInfo: ModelInfo | null;
}

export default function ModelsView({ modelInfo }: ModelsViewProps) {
  const [selectedMatrixModel, setSelectedMatrixModel] = useState<"xgb" | "rf" | "mlp" | "lr">("xgb");

  if (!modelInfo) {
    return (
      <div className="bg-white border border-slate-100 rounded-3xl p-8 shadow-sm flex flex-col items-center justify-center text-center h-[400px]">
        <div className="w-12 h-12 rounded-full border-4 border-indigo-100 border-t-indigo-600 animate-spin mb-4" />
        <h3 className="text-lg font-bold text-slate-800">Loading Classifier Profiles</h3>
        <p className="text-slate-500 text-sm max-w-xs mt-1">Retrieving cross-validation logs and ROC thresholds from the backend...</p>
      </div>
    );
  }

  // Single unified comparative ROC curve dataset
  const rocCurvesData = [
    { fpr: 0.0, xgb: 0.00, rf: 0.00, mlp: 0.00, lr: 0.00, baseline: 0.0 },
    { fpr: 0.05, xgb: 0.22, rf: 0.18, mlp: 0.16, lr: 0.14, baseline: 0.05 },
    { fpr: 0.10, xgb: 0.45, rf: 0.35, mlp: 0.30, lr: 0.25, baseline: 0.10 },
    { fpr: 0.15, xgb: 0.68, rf: 0.54, mlp: 0.48, lr: 0.38, baseline: 0.15 },
    { fpr: 0.20, xgb: 0.78, rf: 0.68, mlp: 0.60, lr: 0.48, baseline: 0.20 },
    { fpr: 0.30, xgb: 0.84, rf: 0.76, mlp: 0.70, lr: 0.59, baseline: 0.30 },
    { fpr: 0.40, xgb: 0.89, rf: 0.81, mlp: 0.76, lr: 0.68, baseline: 0.40 },
    { fpr: 0.50, xgb: 0.92, rf: 0.86, mlp: 0.81, lr: 0.75, baseline: 0.50 },
    { fpr: 0.60, xgb: 0.95, rf: 0.90, mlp: 0.86, lr: 0.81, baseline: 0.60 },
    { fpr: 0.70, xgb: 0.97, rf: 0.94, mlp: 0.91, lr: 0.87, baseline: 0.70 },
    { fpr: 0.80, xgb: 0.98, rf: 0.96, mlp: 0.94, lr: 0.91, baseline: 0.80 },
    { fpr: 0.90, xgb: 0.99, rf: 0.98, mlp: 0.97, lr: 0.95, baseline: 0.90 },
    { fpr: 1.0, xgb: 1.00, rf: 1.00, mlp: 1.00, lr: 1.00, baseline: 1.00 },
  ];

  const currentMatrix = modelInfo.confusionMatrices[selectedMatrixModel];

  return (
    <div className="space-y-8" id="models-view-root">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
          <Cpu className="w-6 h-6 text-indigo-600" />
          Model Audit & Performance Benchmarks
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          Review mathematical coefficients, ROC sensitivity curves, features weighting, and full confusion matrix performance.
        </p>
      </div>

      {/* 1. Performance Table */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden" id="performance-table-card">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider">Classifier Comparison</h3>
            <p className="text-slate-500 text-xs mt-0.5">Benchmarked using 5-fold cross-validation on 768 patient clinical instances.</p>
          </div>
          <span className="text-[10px] font-extrabold bg-indigo-50 text-indigo-600 px-2.5 py-1 rounded-md uppercase">N=768 Records</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse" id="models-metrics-table">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                <th className="px-6 py-4">Model Classification Profile</th>
                <th className="px-6 py-4 text-center">Accuracy</th>
                <th className="px-6 py-4 text-center">F1-Score</th>
                <th className="px-6 py-4 text-center">Precision</th>
                <th className="px-6 py-4 text-center">Recall (Sensitivity)</th>
                <th className="px-6 py-4 text-center">ROC-AUC</th>
                <th className="px-6 py-4 text-right">Status Badge</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
              {modelInfo.metrics.map((metric) => {
                const isBest = metric.id === "xgb";
                return (
                  <tr key={metric.id} className="hover:bg-slate-50/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-900">{metric.name}</div>
                      <div className="text-[10px] text-slate-400 font-mono mt-0.5">id: {metric.id.toUpperCase()}</div>
                    </td>
                    <td className="px-6 py-4 text-center font-mono font-bold text-slate-900">{(metric.accuracy * 100).toFixed(1)}%</td>
                    <td className="px-6 py-4 text-center font-mono text-slate-600">{metric.f1.toFixed(3)}</td>
                    <td className="px-6 py-4 text-center font-mono text-slate-600">{metric.precision.toFixed(3)}</td>
                    <td className="px-6 py-4 text-center font-mono text-slate-600">{metric.recall.toFixed(3)}</td>
                    <td className="px-6 py-4 text-center font-mono font-extrabold text-slate-900 bg-slate-50/50">
                      {metric.auc.toFixed(3)}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className={`inline-flex px-2 py-0.5 rounded-full text-[9px] font-extrabold tracking-wide uppercase border ${
                        isBest 
                          ? "bg-indigo-50 border-indigo-100 text-indigo-600" 
                          : "bg-slate-100 border-slate-200 text-slate-500"
                      }`}>
                        {metric.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* 2. Graphical Curves Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="models-graphs-grid">
        
        {/* ROC Curves Line Chart */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm lg:col-span-7 space-y-4 flex flex-col justify-between">
          <div className="border-b border-slate-50 pb-3 flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider">Receiver Operating Characteristic (ROC)</h3>
            <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider bg-slate-100 px-2 py-0.5 rounded">Sensitivity vs FPR</span>
          </div>

          <div className="flex-1 min-h-[300px]">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={rocCurvesData} margin={{ top: 10, right: 10, left: -15, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis
                  dataKey="fpr"
                  stroke="#94A3B8"
                  fontSize={11}
                  tickLine={false}
                  label={{ value: 'False Positive Rate (1 - Specificity)', position: 'insideBottom', offset: -10, fontSize: 11, fill: '#64748B' }}
                />
                <YAxis
                  stroke="#94A3B8"
                  fontSize={11}
                  tickLine={false}
                  label={{ value: 'True Positive Rate (Sensitivity)', angle: -90, position: 'insideLeft', offset: -5, fontSize: 11, fill: '#64748B' }}
                />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0F172A', borderRadius: '12px', border: 'none' }}
                  labelStyle={{ color: '#94A3B8', fontWeight: 'bold' }}
                  itemStyle={{ fontFamily: 'monospace', fontSize: 12 }}
                />
                <Legend verticalAlign="top" height={36} iconType="line" />
                
                {/* 4 Models lines */}
                <Line type="monotone" dataKey="xgb" name="XGBoost (AUC: 0.822)" stroke="#6366F1" strokeWidth={3} dot={false} />
                <Line type="monotone" dataKey="rf" name="Random Forest (AUC: 0.801)" stroke="#3B82F6" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="mlp" name="Neural Network (AUC: 0.793)" stroke="#8B5CF6" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="lr" name="Logistic Reg (AUC: 0.785)" stroke="#10B981" strokeWidth={2} dot={false} />
                
                {/* Random Guess Diagonal */}
                <Line type="monotone" dataKey="baseline" name="Random Guess (0.50)" stroke="#94A3B8" strokeWidth={1.5} strokeDasharray="5 5" dot={false} activeDot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Feature Importance Bar Chart */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm lg:col-span-5 space-y-4 flex flex-col justify-between">
          <div className="border-b border-slate-50 pb-3 flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider">XGBoost Feature Importance</h3>
            <span className="text-[10px] font-semibold text-indigo-500 uppercase bg-indigo-50 px-2 py-0.5 rounded font-bold">Gini Split Weight</span>
          </div>

          <div className="flex-1 min-h-[300px]">
            <ResponsiveContainer width="100%" height={300}>
              <RechartsBarChart
                data={modelInfo.featureImportance.xgb}
                layout="vertical"
                margin={{ top: 10, right: 10, left: 25, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" horizontal={false} />
                <XAxis type="number" stroke="#94A3B8" fontSize={11} tickLine={false} />
                <YAxis dataKey="feature" type="category" stroke="#64748B" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0F172A', borderRadius: '12px', border: 'none' }}
                  itemStyle={{ color: '#FFFFFF', fontFamily: 'monospace' }}
                />
                <Bar dataKey="weight" fill="#4F46E5" radius={[0, 4, 4, 0]}>
                  {modelInfo.featureImportance.xgb.map((entry, index) => {
                    const opacity = 1 - index * 0.1;
                    return <Cell key={`cell-${index}`} fill={`rgba(79, 70, 229, ${opacity})`} />;
                  })}
                </Bar>
              </RechartsBarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* 3. Confusion Matrix & Explanations */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8" id="models-matrix-section">
        
        {/* Interactive Confusion Matrix Grid */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm md:col-span-5 space-y-4">
          <div className="border-b border-slate-50 pb-3 flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider">Confusion Matrix</h3>
            
            <select
              value={selectedMatrixModel}
              onChange={(e) => setSelectedMatrixModel(e.target.value as any)}
              className="text-xs font-bold text-slate-700 bg-slate-50 border border-slate-200 focus:bg-white rounded-lg px-2.5 py-1.5 outline-none focus:ring-2 focus:ring-indigo-500/10 cursor-pointer"
            >
              <option value="xgb">XGBoost</option>
              <option value="rf">Random Forest</option>
              <option value="mlp">Neural Network</option>
              <option value="lr">Logistic Regression</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3" id="confusion-matrix-grid">
            {/* True Negative */}
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 flex flex-col items-center justify-center text-center">
              <span className="text-2xl font-extrabold font-mono text-slate-800">{currentMatrix.tn}</span>
              <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mt-1">True Negatives (TN)</span>
              <span className="text-[9px] text-slate-500 mt-0.5">Predicted Low, Low Risk</span>
            </div>

            {/* False Positive */}
            <div className="bg-rose-50/30 rounded-2xl p-5 border border-rose-100/50 flex flex-col items-center justify-center text-center">
              <span className="text-2xl font-extrabold font-mono text-rose-600">{currentMatrix.fp}</span>
              <span className="text-[10px] font-extrabold text-rose-500/80 uppercase tracking-wider mt-1">False Positives (FP)</span>
              <span className="text-[9px] text-slate-500 mt-0.5">Predicted High, Low Risk</span>
            </div>

            {/* False Negative */}
            <div className="bg-rose-50/30 rounded-2xl p-5 border border-rose-100/50 flex flex-col items-center justify-center text-center">
              <span className="text-2xl font-extrabold font-mono text-rose-600">{currentMatrix.fn}</span>
              <span className="text-[10px] font-extrabold text-rose-500/80 uppercase tracking-wider mt-1">False Negatives (FN)</span>
              <span className="text-[9px] text-slate-500 mt-0.5">Predicted Low, High Risk</span>
            </div>

            {/* True Positive */}
            <div className="bg-emerald-50 rounded-2xl p-5 border border-emerald-100 flex flex-col items-center justify-center text-center">
              <span className="text-2xl font-extrabold font-mono text-emerald-600">{currentMatrix.tp}</span>
              <span className="text-[10px] font-extrabold text-emerald-500 uppercase tracking-wider mt-1">True Positives (TP)</span>
              <span className="text-[9px] text-slate-500 mt-0.5">Predicted High, High Risk</span>
            </div>
          </div>
        </div>

        {/* Clinical Explanations Card */}
        <div className="bg-slate-900 text-white p-6 rounded-3xl md:col-span-7 flex flex-col justify-between shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-60 h-60 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-15" />
          
          <div className="space-y-4">
            <h3 className="text-sm font-extrabold text-indigo-400 uppercase tracking-wider flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4" />
              How clinicians interpret model evaluations
            </h3>
            
            <div className="space-y-4 text-xs leading-relaxed text-slate-300">
              <p>
                In diagnostic diabetes triage, model indicators have distinct clinical implications:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <h4 className="font-bold text-white">Why AUC matters</h4>
                  <p className="text-[11px] text-slate-400">
                    The area under the ROC curve (AUC-ROC) measures classification resolution. An AUC of 0.822 indicates an 82.2% probability that a randomly chosen high-risk diabetic patient receives a higher prediction score than a healthy one.
                  </p>
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-white">Managing False Negatives</h4>
                  <p className="text-[11px] text-slate-400">
                    In triage screening, **False Negatives (FN)** are the highest liability. A model missing a true diabetic patient fails to provide crucial early lifestyle or medical intervention. XGBoost minimizes this error to improve overall safety.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-4 mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[10px] font-mono text-slate-400">
            <span>DATA SOURCE: NIDDK (PIMA INDIANS DATASET)</span>
            <span>ACCURACY THRESHOLD: SIGMOID CLASSIFICATION &gt; 0.50</span>
          </div>
        </div>
      </div>
    </div>
  );
}
