import { motion } from "motion/react";
import { Activity, ShieldAlert, Heart, TrendingUp, Users, ArrowRight, Brain, ClipboardList, Database } from "lucide-react";
import { AnalyticsData } from "../types";

interface HomeViewProps {
  analytics: AnalyticsData | null;
  onNavigate: (tab: string) => void;
}

export default function HomeView({ analytics, onNavigate }: HomeViewProps) {
  // Compute nice stats
  const totalCount = analytics?.totalCount ?? 0;
  
  const highRiskItem = analytics?.riskDistribution.find(r => r.name === "High Risk");
  const highRiskValue = highRiskItem?.value ?? 0;
  const highRiskPercent = totalCount > 0 ? Math.round((highRiskValue / totalCount) * 100) : 0;

  const avgGlucose = analytics?.averages.glucose ?? 0;
  const avgBmi = analytics?.averages.bmi ?? 0;

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-8"
      id="home-view-container"
    >
      {/* Hero Banner */}
      <motion.div
        variants={itemVariants}
        className="relative overflow-hidden bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-950 rounded-3xl p-8 md:p-12 text-white shadow-xl"
        id="home-hero-card"
      >
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 -mb-16 w-80 h-80 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        
        <div className="relative max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-xs font-semibold uppercase tracking-wider">
            <Brain className="w-3.5 h-3.5 text-indigo-400" />
            Machine Learning Diagnostics
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight" id="home-title">
            StratifyDx
          </h1>
          <p className="text-lg text-slate-300 font-normal leading-relaxed">
            A secure clinical decision support system utilizing advanced ensemble classifiers trained on the historic Pima Indians Dataset. Stratify, analyze, and diagnose diabetes risk with 8 key bio-metric metrics.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={() => onNavigate("assess")}
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 active:scale-95 transition-all text-white font-medium rounded-xl flex items-center gap-2 shadow-lg shadow-indigo-600/20 group cursor-pointer"
              id="btn-nav-assess"
            >
              New Patient Assessment
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => onNavigate("models")}
              className="px-6 py-3 bg-slate-800 hover:bg-slate-700/80 active:scale-95 transition-all text-slate-200 font-medium rounded-xl border border-slate-700/50 flex items-center gap-2 cursor-pointer"
              id="btn-nav-models"
            >
              Audit Model Benchmarks
            </button>
          </div>
        </div>
      </motion.div>

      {/* Population Quick Stats */}
      <motion.div variants={itemVariants} className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-indigo-600" />
            Active Registry Indicators
          </h2>
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest bg-slate-100 px-2.5 py-1 rounded-md">Live Cohort Summary</span>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" id="stats-grid">
          {/* Card 1: Total Cohort Size */}
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4 hover:border-slate-200 transition-all">
            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Cohort Size</p>
              <h3 className="text-2xl font-bold text-slate-900 font-mono mt-0.5">{totalCount}</h3>
              <p className="text-xs text-slate-500 mt-1">Evaluated registry records</p>
            </div>
          </div>

          {/* Card 2: High Risk Prevalence */}
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4 hover:border-slate-200 transition-all">
            <div className="p-3 bg-rose-50 text-rose-600 rounded-xl">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">High Risk Rate</p>
              <h3 className="text-2xl font-bold text-rose-600 font-mono mt-0.5">{highRiskPercent}%</h3>
              <p className="text-xs text-slate-500 mt-1">{highRiskValue} patients classified high risk</p>
            </div>
          </div>

          {/* Card 3: Mean Plasma Glucose */}
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4 hover:border-slate-200 transition-all">
            <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
              <Activity className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Mean Glucose</p>
              <h3 className="text-2xl font-bold text-slate-900 font-mono mt-0.5">{avgGlucose} <span className="text-xs font-sans text-slate-400">mg/dL</span></h3>
              <p className="text-xs text-slate-500 mt-1">Cohort plasma glucose average</p>
            </div>
          </div>

          {/* Card 4: Mean BMI */}
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4 hover:border-slate-200 transition-all">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
              <Heart className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Average BMI</p>
              <h3 className="text-2xl font-bold text-slate-900 font-mono mt-0.5">{avgBmi}</h3>
              <p className="text-xs text-slate-500 mt-1">Cohort body mass index mean</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Feature Highlight & Clinical Context */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="context-grid">
        <motion.div
          variants={itemVariants}
          className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4"
        >
          <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center">
            <ClipboardList className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">8 Clinical Inputs</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Input non-invasive diagnostic parameters including Glucose, BMI, Pedigree, Pregnancies, and Insulin. All values are standardized according to established clinical thresholds derived from the National Institute of Diabetes and Digestive and Kidney Diseases.
          </p>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4"
        >
          <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center">
            <Brain className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">4-Model Consensus</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Eliminate single-model blindspots. The platform runs Logistic Regression, Random Forest, MLP Neural Network, and an optimized XGBoost classifier in parallel. The aggregate risk score represents a weighted average tailored to model strengths.
          </p>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4"
        >
          <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center">
            <Database className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Population Trends</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Every diagnosed profile is logged securely and fed into our live analytics. This enables clinicians to visualize cohort-wide glucose density, glucose-to-BMI scatter correlations, and stratified risk trends across the entire patient base.
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}
