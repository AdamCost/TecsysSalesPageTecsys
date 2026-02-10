import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  BarChart3,
  PieChart,
  LineChart,
  Database,
  Layers,
  Zap,
  Bot,
  Users,
  Calendar,
  Clock,
  AlertTriangle,
  Sliders,
  ArrowRight,
} from 'lucide-react';

const tabs = [
  { id: 'dashboards', label: 'Custom Dashboards', icon: BarChart3 },
  { id: 'data', label: 'Data Sources', icon: Database },
  { id: 'ml', label: 'ML & Predictions', icon: Zap },
  { id: 'apps', label: 'Custom Apps', icon: Layers },
  { id: 'agents', label: 'AI Agents', icon: Bot },
];

const dashboardExamples = [
  { name: 'Executive Summary', desc: 'KPIs across all supply chain operations', users: 'C-Suite' },
  { name: 'Inventory Health', desc: 'Stock levels, turns, days on hand by location', users: 'SC Directors' },
  { name: 'Perioperative', desc: 'Case costs, cart accuracy, preference card utilization', users: 'OR Managers' },
  { name: 'Pharmacy Analytics', desc: '340B compliance, ADM utilization, shrinkage', users: 'Pharmacy Directors' },
  { name: 'Fleet Performance', desc: 'On-time delivery, route efficiency, driver productivity', users: 'Logistics' },
  { name: 'Contract Compliance', desc: 'Spend by vendor, tier achievement, savings', users: 'Procurement' },
];

const dataSources = [
  { source: 'Tecsys WMS', type: 'Native', data: 'Inventory, orders, transactions' },
  { source: 'Tecsys POU', type: 'Native', data: 'Consumption, charge capture' },
  { source: 'Epic/Cerner', type: 'Interface', data: 'Schedules, patient data' },
  { source: 'Workday/Oracle', type: 'API', data: 'Financials, GL posting' },
  { source: 'GHX', type: 'EDI', data: 'Orders, pricing, catalogs' },
  { source: 'ADMs', type: 'Interface', data: 'Dispense events, inventory' },
];

const mlCapabilities = [
  { capability: 'Demographic-Driven Demand', desc: 'Population health data → procedure forecasts → supply needs', icon: Users },
  { capability: 'Case Mix Predictor', desc: 'Historical case volumes by type → inventory positioning', icon: PieChart },
  { capability: 'Seasonal Pattern Engine', desc: 'Flu season, summer trauma, holiday patterns auto-detected', icon: Calendar },
  { capability: 'Surgeon Schedule Optimizer', desc: 'Know what supplies to pre-position based on OR schedules', icon: Clock },
  { capability: 'Anomaly Detection', desc: 'Identify unusual patterns in usage, cost, or consumption', icon: AlertTriangle },
  { capability: 'Optimization Engine', desc: 'ML-tuned PAR levels, reorder points, safety stock', icon: Sliders },
];

const aiAgents = [
  {
    name: 'PAR Optimizer Agent',
    desc: 'Continuously adjusts PAR levels based on consumption trends, seasonality, and upcoming schedules',
    sources: ['Tecsys POU', 'Epic Schedules'],
    impact: '$47K saved/month',
    lastAction: 'Adjusted 23 PAR levels across 4 units'
  },
  {
    name: 'Demand Forecaster',
    desc: 'Predicts demand using demographics, case history, surgeon preferences, seasonal patterns',
    sources: ['Epic', 'Tecsys WMS', 'Census Data'],
    impact: '94% forecast accuracy',
    lastAction: 'Updated Q2 surgical supply forecast'
  },
  {
    name: 'Expiry Prevention Agent',
    desc: 'Proactively redistributes near-expiry items across facilities before waste occurs',
    sources: ['Tecsys WMS', 'Fleet TMS'],
    impact: '$128K waste avoided',
    lastAction: 'Redistributed 47 items to high-use locations'
  },
  {
    name: 'Contract Compliance Agent',
    desc: 'Monitors spend against tier thresholds, alerts when close to rebate cliffs',
    sources: ['Workday', 'GHX', 'Tecsys'],
    impact: '$89K rebates secured',
    lastAction: 'Alert: $12K from Tier 2 threshold'
  },
  {
    name: 'Stockout Prevention Agent',
    desc: 'Detects consumption anomalies and triggers emergency orders before stockouts',
    sources: ['Tecsys POU', 'WMS'],
    impact: '0 critical stockouts',
    lastAction: 'Emergency order triggered for surgical gloves'
  },
  {
    name: 'Cost Anomaly Hunter',
    desc: 'Identifies price discrepancies, duplicate charges, billing errors in real-time',
    sources: ['Oracle/Workday', 'Tecsys'],
    impact: '$34K recovered',
    lastAction: 'Flagged duplicate invoice from vendor'
  },
];

const customApps = [
  {
    name: 'Surgical Case Profitability',
    desc: 'Real-time case margin tracker combining supply costs, labor, and reimbursement',
    value: 'Know which procedures make money',
    persona: 'CFO / OR Director'
  },
  {
    name: 'Nurse Time Tracker',
    desc: 'Measures supply-related tasks vs patient care time per unit',
    value: 'Quantify labor savings',
    persona: 'CNO / Nurse Manager'
  },
  {
    name: 'Physician Preference Analyzer',
    desc: 'Compare supply usage across surgeons for the same procedure',
    value: 'Drive standardization',
    persona: 'OR Director / SC'
  },
  {
    name: 'Drug Shortage Navigator',
    desc: 'HHS shortage data + alternative recommendations + auto-substitution',
    value: 'Never run out',
    persona: 'Pharmacy'
  },
  {
    name: 'Implant Utilization Dashboard',
    desc: 'Track consignment vs owned, usage patterns, contract compliance',
    value: 'Optimize high-cost items',
    persona: 'SC / CFO'
  },
  {
    name: 'Real-Time Census Impact',
    desc: 'Patient census changes → immediate supply demand adjustments',
    value: 'Proactive not reactive',
    persona: 'SC Director'
  },
];

export default function AnalyticsHub() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboards');

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-slate-600 hover:text-[#003B5C] transition-colors mb-3"
          >
            <ArrowLeft size={18} />
            <span className="text-sm font-medium">Back to Map</span>
          </button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#6366F1] flex items-center justify-center">
              <BarChart3 size={22} className="text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#003B5C]">TecsysIQ Analytics</h1>
              <p className="text-sm text-slate-500">Custom Dashboards & ML Insights</p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-1 pb-px overflow-x-auto">
            {tabs.map((tab) => {
              const TabIcon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-[#6366F1] text-[#6366F1]'
                      : 'border-transparent text-slate-500 hover:text-slate-700'
                  }`}
                >
                  <TabIcon size={16} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <AnimatePresence mode="wait">
          {activeTab === 'dashboards' && (
            <motion.div
              key="dashboards"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#6366F1] to-[#4f46e5] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">Like the Best Version of Tableau</h3>
                <p className="text-indigo-100">
                  Drag-and-drop dashboard builder. Purpose-built for healthcare supply chain.
                  Create exactly the views your team needs.
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {dashboardExamples.map((dash, index) => (
                  <motion.div
                    key={dash.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white rounded-xl shadow-sm border border-slate-200 p-4"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <PieChart size={18} className="text-[#6366F1]" />
                      <p className="font-semibold text-[#003B5C]">{dash.name}</p>
                    </div>
                    <p className="text-sm text-slate-600 mb-2">{dash.desc}</p>
                    <span className="text-xs px-2 py-1 rounded-full bg-indigo-100 text-indigo-700">
                      {dash.users}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'data' && (
            <motion.div
              key="data"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#003B5C] to-[#0077B6] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">All Data, One Platform</h3>
                <p className="text-blue-100">
                  Pull data from every module and integration into a unified analytics layer.
                  One source of truth for reporting.
                </p>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-slate-200">
                <div className="px-4 py-3 border-b border-slate-200">
                  <h4 className="font-semibold text-[#003B5C]">Connected Data Sources</h4>
                </div>
                <div className="divide-y divide-slate-100">
                  {dataSources.map((source) => (
                    <div key={source.source} className="px-4 py-3 flex items-center justify-between">
                      <div>
                        <p className="font-medium text-[#003B5C]">{source.source}</p>
                        <p className="text-sm text-slate-500">{source.data}</p>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        source.type === 'Native' ? 'bg-green-100 text-green-700' :
                        source.type === 'API' ? 'bg-blue-100 text-blue-700' :
                        'bg-slate-100 text-slate-600'
                      }`}>
                        {source.type}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'ml' && (
            <motion.div
              key="ml"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#7C3AED] to-[#5b21b6] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                  <Zap size={20} />
                  Predictive Intelligence
                </h3>
                <p className="text-purple-100">
                  Machine learning models that predict demand based on demographics, procedure types,
                  seasonality, and historical patterns. Not just reporting - actionable intelligence.
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {mlCapabilities.map((cap, index) => {
                  const CapIcon = cap.icon;
                  return (
                    <motion.div
                      key={cap.capability}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="bg-white rounded-xl shadow-sm border border-slate-200 p-4"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <CapIcon size={18} className="text-[#7C3AED]" />
                        <p className="font-semibold text-[#003B5C]">{cap.capability}</p>
                      </div>
                      <p className="text-sm text-slate-600">{cap.desc}</p>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {activeTab === 'apps' && (
            <motion.div
              key="apps"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">Hospital-Specific Visibility Apps</h3>
                <p className="text-emerald-100">
                  Beyond dashboards - create custom applications on your transaction data.
                  Workflows, alerts, and automation tailored to your operations.
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {customApps.map((app, index) => (
                  <motion.div
                    key={app.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 hover:shadow-md transition-shadow"
                  >
                    <p className="font-semibold text-[#003B5C] mb-2">{app.name}</p>
                    <p className="text-sm text-slate-600 mb-3">{app.desc}</p>
                    <p className="text-sm font-medium text-emerald-600 mb-3">{app.value}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs px-2 py-1 rounded-full bg-slate-100 text-slate-600">
                        {app.persona}
                      </span>
                      <span className="text-xs text-teal-600 font-medium flex items-center gap-1 hover:text-teal-700 cursor-pointer">
                        Build This <ArrowRight size={12} />
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'agents' && (
            <motion.div
              key="agents"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-cyan-500 to-purple-600 rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                  <Bot size={20} />
                  Autonomous Agents Working 24/7
                </h3>
                <p className="text-cyan-100">
                  Background intelligence that optimizes without human intervention.
                  These agents continuously monitor, analyze, and act on your supply chain data.
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {aiAgents.map((agent, index) => (
                  <motion.div
                    key={agent.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className="relative flex h-3 w-3">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                        </span>
                        <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                          Running
                        </span>
                      </div>
                      <Bot size={18} className="text-purple-500" />
                    </div>
                    <p className="font-semibold text-[#003B5C] mb-2">{agent.name}</p>
                    <p className="text-sm text-slate-600 mb-3">{agent.desc}</p>
                    <div className="flex flex-wrap gap-1 mb-3">
                      {agent.sources.map((source) => (
                        <span
                          key={source}
                          className="text-xs px-2 py-0.5 rounded bg-slate-100 text-slate-600"
                        >
                          {source}
                        </span>
                      ))}
                    </div>
                    <div className="pt-3 border-t border-slate-100">
                      <p className="text-lg font-bold text-cyan-600 mb-1">{agent.impact}</p>
                      <p className="text-xs text-slate-500">Last: {agent.lastAction}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
