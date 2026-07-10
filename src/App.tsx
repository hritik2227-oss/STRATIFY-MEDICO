import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Activity, Users, TrendingUp, ShieldAlert, Brain, ClipboardList, BarChart3, Cpu,
  Home, Heart, ChevronRight, Menu, X
} from "lucide-react";

import HomeView from "./components/HomeView";
import AssessView from "./components/AssessView";
import AnalyticsView from "./components/AnalyticsView";
import ModelsView from "./components/ModelsView";
import { PatientData, PredictionRecord, ModelInfo, AnalyticsData } from "./types";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Clinical registries state
  const [history, setHistory] = useState<PredictionRecord[]>([]);
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [modelInfo, setModelInfo] = useState<ModelInfo | null>(null);
  const [latestPrediction, setLatestPrediction] = useState<PredictionRecord | null>(null);

  // Sync state loaders
  const [isPredicting, setIsPredicting] = useState<boolean>(false);
  const [loadingHistory, setLoadingHistory] = useState<boolean>(true);
  const [loadingModelInfo, setLoadingModelInfo] = useState<boolean>(true);
  const [refreshingAnalytics, setRefreshingAnalytics] = useState<boolean>(false);

  // Pull backend data
  const fetchPredictions = async () => {
    try {
      setLoadingHistory(true);
      const res = await fetch("/api/predictions");
      if (res.ok) {
        const data = await res.json();
        setHistory(data);
      }
    } catch (err) {
      console.error("Failed to sync patient histories:", err);
    } finally {
      setLoadingHistory(false);
    }
  };

  const fetchAnalytics = async () => {
    try {
      setRefreshingAnalytics(true);
      const res = await fetch("/api/analytics");
      if (res.ok) {
        const data = await res.json();
        setAnalytics(data);
      }
    } catch (err) {
      console.error("Failed to sync population analytics:", err);
    } finally {
      setRefreshingAnalytics(false);
    }
  };

  const fetchModelInfo = async () => {
    try {
      setLoadingModelInfo(true);
      const res = await fetch("/api/model-info");
      if (res.ok) {
        const data = await res.json();
        setModelInfo(data);
      }
    } catch (err) {
      console.error("Failed to sync classifier benchmarks:", err);
    } finally {
      setLoadingModelInfo(false);
    }
  };

  // Initial Sync
  useEffect(() => {
    fetchPredictions();
    fetchAnalytics();
    fetchModelInfo();
  }, []);

  // Post clinical metrics for evaluation
  const handlePredict = async (data: PatientData): Promise<PredictionRecord | null> => {
    try {
      setIsPredicting(true);
      const res = await fetch("/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });

      if (res.ok) {
        const prediction: PredictionRecord = await res.json();
        
        // Append to active history list
        setHistory(prev => [prediction, ...prev]);
        setLatestPrediction(prediction);
        
        // Recalculate global metrics
        fetchAnalytics();
        return prediction;
      }
    } catch (err) {
      console.error("Error evaluating patient risks:", err);
    } finally {
      setIsPredicting(false);
    }
    return null;
  };

  // Interactive profile linking helper
  const handleLoadPatient = (patient: PredictionRecord) => {
    setLatestPrediction(patient);
    setActiveTab("assess");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Switch tabs
  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 flex flex-col" id="app-wrapper">
      
      {/* Top Professional Navigation Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100" id="main-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Brand Logo */}
            <div
              onClick={() => handleTabChange("home")}
              className="flex items-center gap-2 cursor-pointer select-none group"
              id="brand-logo"
            >
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-md shadow-indigo-600/10 group-hover:bg-indigo-500 transition-colors">
                <Brain className="w-5.5 h-5.5" />
              </div>
              <div>
                <span className="text-lg font-extrabold text-slate-900 tracking-tight">StratifyDx</span>
                <span className="text-indigo-600 font-extrabold">.</span>
                <p className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest mt-0.5">Clinical Decision Support</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1" id="desktop-nav">
              <button
                onClick={() => handleTabChange("home")}
                className={`px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTab === "home"
                    ? "bg-indigo-50 text-indigo-600"
                    : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
                }`}
                id="tab-home"
              >
                <Home className="w-3.5 h-3.5" />
                Home
              </button>
              
              <button
                onClick={() => handleTabChange("assess")}
                className={`px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTab === "assess"
                    ? "bg-indigo-50 text-indigo-600"
                    : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
                }`}
                id="tab-assess"
              >
                <ClipboardList className="w-3.5 h-3.5" />
                Assess Patient
              </button>
              
              <button
                onClick={() => handleTabChange("analytics")}
                className={`px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTab === "analytics"
                    ? "bg-indigo-50 text-indigo-600"
                    : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
                }`}
                id="tab-analytics"
              >
                <BarChart3 className="w-3.5 h-3.5" />
                Cohort Analytics
              </button>
              
              <button
                onClick={() => handleTabChange("models")}
                className={`px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTab === "models"
                    ? "bg-indigo-50 text-indigo-600"
                    : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
                }`}
                id="tab-models"
              >
                <Cpu className="w-3.5 h-3.5" />
                Model Benchmarks
              </button>
            </nav>

            {/* Registry Quick Indicator */}
            <div className="hidden md:flex items-center gap-3">
              <div className="h-6 w-[1px] bg-slate-200" />
              <div className="text-right">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Registry Size</span>
                <span className="text-xs font-bold font-mono text-slate-800 block mt-0.5">{history.length} Profiles</span>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-slate-500 hover:text-slate-800 focus:outline-none"
                id="btn-mobile-menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
              id="mobile-nav-drawer"
            >
              <div className="px-2 pt-2 pb-4 space-y-1">
                <button
                  onClick={() => handleTabChange("home")}
                  className={`w-full text-left px-4 py-3 text-sm font-semibold rounded-xl flex items-center gap-2 ${
                    activeTab === "home" ? "bg-indigo-50 text-indigo-600" : "text-slate-500 hover:bg-slate-50"
                  }`}
                >
                  <Home className="w-4 h-4" />
                  Home
                </button>
                <button
                  onClick={() => handleTabChange("assess")}
                  className={`w-full text-left px-4 py-3 text-sm font-semibold rounded-xl flex items-center gap-2 ${
                    activeTab === "assess" ? "bg-indigo-50 text-indigo-600" : "text-slate-500 hover:bg-slate-50"
                  }`}
                >
                  <ClipboardList className="w-4 h-4" />
                  Assess Patient
                </button>
                <button
                  onClick={() => handleTabChange("analytics")}
                  className={`w-full text-left px-4 py-3 text-sm font-semibold rounded-xl flex items-center gap-2 ${
                    activeTab === "analytics" ? "bg-indigo-50 text-indigo-600" : "text-slate-500 hover:bg-slate-50"
                  }`}
                >
                  <BarChart3 className="w-4 h-4" />
                  Cohort Analytics
                </button>
                <button
                  onClick={() => handleTabChange("models")}
                  className={`w-full text-left px-4 py-3 text-sm font-semibold rounded-xl flex items-center gap-2 ${
                    activeTab === "models" ? "bg-indigo-50 text-indigo-600" : "text-slate-500 hover:bg-slate-50"
                  }`}
                >
                  <Cpu className="w-4 h-4" />
                  Model Benchmarks
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Container Stage */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full" id="main-content-container">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.15 }}
          >
            {activeTab === "home" && (
              <HomeView analytics={analytics} onNavigate={handleTabChange} />
            )}
            
            {activeTab === "assess" && (
              <AssessView
                onPredict={handlePredict}
                isPredicting={isPredicting}
                latestPrediction={latestPrediction}
                setLatestPrediction={setLatestPrediction}
              />
            )}
            
            {activeTab === "analytics" && (
              <AnalyticsView
                analytics={analytics}
                history={history}
                onLoadPatient={handleLoadPatient}
                onRefresh={fetchAnalytics}
                isRefreshing={refreshingAnalytics}
              />
            )}
            
            {activeTab === "models" && (
              <ModelsView modelInfo={modelInfo} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Standard Clinical Decision Support Footer */}
      <footer className="bg-white border-t border-slate-100 py-6 text-center text-xs text-slate-400 font-medium" id="app-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 select-none">
            <span className="font-bold text-slate-600">StratifyDx</span>
            <span>•</span>
            <span>Decision Support System MVP v1.0.0</span>
          </div>
          <div className="flex items-center gap-1 text-[10px] font-mono">
            <span>TRAINED ON HISTORIC NIDDK PATIENT DATASET</span>
            <span>•</span>
            <span>PROBABILISTIC CLASSIFIERS</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
