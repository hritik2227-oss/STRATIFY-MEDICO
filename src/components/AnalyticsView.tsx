import React, { useState } from "react";
import { motion } from "motion/react";
import {
  TrendingUp, Users, Search, ChevronRight, Activity, Award, User, RefreshCw, BarChart3,
  PieChart as LucidePieChart, Compass, ExternalLink
} from "lucide-react";
import {
  ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend,
  ScatterChart, Scatter, XAxis, YAxis, CartesianGrid,
  BarChart, Bar
} from "recharts";
import { AnalyticsData, PredictionRecord } from "../types";

interface AnalyticsViewProps {
  analytics: AnalyticsData | null;
  history: PredictionRecord[];
  onLoadPatient: (patient: PredictionRecord) => void;
  onRefresh: () => void;
  isRefreshing: boolean;
}

export default function AnalyticsView({ analytics, history, onLoadPatient, onRefresh, isRefreshing }: AnalyticsViewProps) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredHistory = history.filter(record => {
    const nameMatch = record.patientName?.toLowerCase().includes(searchTerm.toLowerCase());
    const idMatch = record.patientId?.toLowerCase().includes(searchTerm.toLowerCase());
    const categoryMatch = record.riskCategory?.toLowerCase().includes(searchTerm.toLowerCase());
    return nameMatch || idMatch || categoryMatch;
  });

  const totalCount = analytics?.totalCount ?? 0;

  // Custom tooltips for nice clinical presentation
  const renderPieTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-slate-900 text-white p-3 rounded-xl border border-slate-800 text-xs shadow-lg space-y-1">
          <p className="font-bold">{data.name}</p>
          <p className="font-mono">{data.value} patient{data.value !== 1 ? "s" : ""} ({Math.round((data.value / (totalCount || 1)) * 100)}%)</p>
        </div>
      );
    }
    return null;
  };

  const renderScatterTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-slate-900 text-white p-3 rounded-xl border border-slate-800 text-xs shadow-lg space-y-1 font-sans">
          <p className="font-bold text-indigo-300">{data.name}</p>
          <p className="text-slate-300">Glucose: <span className="font-mono text-white font-semibold">{data.glucose} mg/dL</span></p>
          <p className="text-slate-300">BMI: <span className="font-mono text-white font-semibold">{data.bmi}</span></p>
          <p className="text-slate-300">Consensus: <span className="font-mono text-emerald-400 font-bold">{Math.round(data.consensusScore * 100)}%</span></p>
          <p className="text-slate-300">Risk Class: <span className={`font-bold uppercase ${data.risk === "High" ? "text-rose-400" : data.risk === "Moderate" ? "text-amber-400" : "text-emerald-400"}`}>{data.risk}</span></p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-8" id="analytics-view-root">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-indigo-600" />
            Registry Population Analytics
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Dynamic statistical overview, correlation distribution, and full cohort record archives.
          </p>
        </div>

        <button
          onClick={onRefresh}
          disabled={isRefreshing}
          className="flex items-center gap-2 px-4 py-2 bg-white text-slate-700 hover:text-slate-800 hover:border-slate-300 active:scale-95 transition-all text-xs font-semibold rounded-xl border border-slate-200 shadow-sm cursor-pointer disabled:opacity-50"
          id="btn-refresh-analytics"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin" : ""}`} />
          Recalculate Statistics
        </button>
      </div>

      {analytics && (
        <>
          {/* Main Analytics Graphs Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="analytics-charts-grid">
            
            {/* Pie Chart Card - Left Column */}
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm lg:col-span-4 flex flex-col justify-between space-y-6">
              <div className="border-b border-slate-50 pb-3 flex items-center gap-2">
                <LucidePieChart className="w-4 h-4 text-indigo-500" />
                <h3 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider">Risk Prevalence</h3>
              </div>
              
              <div className="flex-1 flex items-center justify-center min-h-[220px]">
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Pie
                      data={analytics.riskDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={65}
                      outerRadius={85}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {analytics.riskDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip content={renderPieTooltip} />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Legend Summary */}
              <div className="space-y-2 pt-2">
                {analytics.riskDistribution.map((entry, index) => {
                  const percentage = totalCount > 0 ? Math.round((entry.value / totalCount) * 100) : 0;
                  return (
                    <div key={index} className="flex items-center justify-between text-xs font-medium">
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }} />
                        <span className="text-slate-600 font-semibold">{entry.name}</span>
                      </div>
                      <span className="text-slate-900 font-mono font-bold">
                        {entry.value} ({percentage}%)
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Scatter Correlation Card - Center Column */}
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm lg:col-span-8 space-y-4 flex flex-col">
              <div className="border-b border-slate-50 pb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Compass className="w-4 h-4 text-indigo-500" />
                  <h3 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider">Glucose vs. BMI Correlation</h3>
                </div>
                <span className="text-[10px] font-extrabold bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded uppercase font-sans">Stratified Scatter</span>
              </div>

              <div className="flex-1 min-h-[300px]">
                <ResponsiveContainer width="100%" height={300}>
                  <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                    <XAxis
                      type="number"
                      dataKey="glucose"
                      name="Glucose"
                      unit=" mg/dL"
                      domain={[60, 220]}
                      stroke="#94A3B8"
                      fontSize={11}
                      fontFamily="JetBrains Mono"
                      tickLine={false}
                    />
                    <YAxis
                      type="number"
                      dataKey="bmi"
                      name="BMI"
                      domain={[15, 60]}
                      stroke="#94A3B8"
                      fontSize={11}
                      fontFamily="JetBrains Mono"
                      tickLine={false}
                    />
                    <Tooltip content={renderScatterTooltip} cursor={{ strokeDasharray: '3 3' }} />
                    <Legend verticalAlign="top" height={36} iconSize={10} iconType="circle" />
                    
                    {/* Separate scatter series to support Legend colors mapping correctly */}
                    <Scatter
                      name="High Risk"
                      data={analytics.scatters.filter(p => p.risk === "High")}
                      fill="#EF4444"
                      shape="circle"
                    />
                    <Scatter
                      name="Moderate Risk"
                      data={analytics.scatters.filter(p => p.risk === "Moderate")}
                      fill="#F59E0B"
                      shape="circle"
                    />
                    <Scatter
                      name="Low Risk"
                      data={analytics.scatters.filter(p => p.risk === "Low")}
                      fill="#10B981"
                      shape="circle"
                    />
                  </ScatterChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Histogram Glucose Spread - Span All */}
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm lg:col-span-12 space-y-4">
              <div className="border-b border-slate-50 pb-3 flex items-center gap-2">
                <Activity className="w-4 h-4 text-indigo-500" />
                <h3 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider">Glucose Density Distribution</h3>
              </div>

              <div className="min-h-[220px]">
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={analytics.glucoseDistribution} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                    <XAxis
                      dataKey="range"
                      stroke="#94A3B8"
                      fontSize={11}
                      tickLine={false}
                    />
                    <YAxis
                      stroke="#94A3B8"
                      fontSize={11}
                      tickLine={false}
                      allowDecimals={false}
                    />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#0F172A', borderRadius: '12px', border: 'none' }}
                      labelStyle={{ color: '#94A3B8', fontWeight: 'bold' }}
                      itemStyle={{ color: '#FFFFFF', fontFamily: 'monospace' }}
                    />
                    <Bar
                      dataKey="count"
                      name="Patient Count"
                      fill="#6366F1"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Cohort Registry Archives */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden" id="registry-archives-container">
        <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">Registry Archives</h3>
            <p className="text-slate-500 text-xs mt-0.5">Browse historical bio-metric evaluations. Click Load Profile to re-stratify.</p>
          </div>

          {/* Search Box */}
          <div className="relative max-w-xs w-full flex-shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search name, ID, or risk..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 focus:bg-white rounded-xl text-xs outline-none focus:ring-2 focus:ring-indigo-500/15 focus:border-indigo-500 font-medium transition-all text-slate-800"
            />
          </div>
        </div>

        {/* Archives Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse" id="registry-table">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                <th className="px-6 py-4">Patient Profile</th>
                <th className="px-6 py-4">Bio-Metrics</th>
                <th className="px-6 py-4">Glucose</th>
                <th className="px-6 py-4">BMI</th>
                <th className="px-6 py-4 text-center">Consensus Score</th>
                <th className="px-6 py-4 text-center">Risk Classification</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
              {filteredHistory.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-slate-400 font-medium">
                    No matching patient profiles found in the active registry.
                  </td>
                </tr>
              ) : (
                filteredHistory.map((record) => {
                  const percentScore = Math.round(record.consensusScore * 100);
                  const isHigh = record.riskCategory === "High";
                  const isMod = record.riskCategory === "Moderate";

                  return (
                    <tr key={record.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-semibold text-slate-900">{record.patientName || "Anonymous"}</div>
                        <div className="text-[10px] text-slate-400 font-mono mt-0.5">{record.patientId || "No ID"}</div>
                      </td>
                      <td className="px-6 py-4 text-slate-500 font-medium">
                        Age {record.age} • Preg {record.pregnancies}
                      </td>
                      <td className="px-6 py-4 font-mono font-semibold text-slate-900">
                        {record.glucose} <span className="text-[10px] text-slate-400 font-sans">mg/dL</span>
                      </td>
                      <td className="px-6 py-4 font-mono font-semibold text-slate-900">
                        {record.bmi}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="font-mono font-bold text-slate-900">{percentScore}%</span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-extrabold border ${
                          isHigh
                            ? "bg-rose-50 border-rose-100 text-rose-600"
                            : isMod
                            ? "bg-amber-50 border-amber-100 text-amber-600"
                            : "bg-emerald-50 border-emerald-100 text-emerald-600"
                        }`}>
                          {record.riskCategory.toUpperCase()}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => onLoadPatient(record)}
                          className="inline-flex items-center gap-1 text-indigo-600 hover:text-indigo-800 font-bold hover:underline cursor-pointer"
                        >
                          Load Profile
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
