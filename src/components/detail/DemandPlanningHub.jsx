import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  TrendingUp,
  BarChart3,
  Brain,
  ShoppingCart,
  AlertTriangle,
  Package,
  Calendar,
  Target,
  Layers,
  RefreshCw,
  CheckCircle,
} from 'lucide-react';

const tabs = [
  { id: 'forecasting', label: 'ML Forecasting', icon: Brain },
  { id: 'consolidation', label: 'Demand Consolidation', icon: Layers },
  { id: 'buyer', label: 'Buyer Workbench', icon: ShoppingCart },
  { id: 'shortage', label: 'Shortage Alerts', icon: AlertTriangle },
  { id: 'safety', label: 'Safety Stock', icon: Package },
];

// Forecasting inputs
const forecastInputs = [
  { input: 'Historical Demand', weight: 'Primary', desc: 'Past consumption patterns' },
  { input: 'Surgical Schedule', weight: 'High', desc: 'Upcoming procedures' },
  { input: 'Seasonality', weight: 'Medium', desc: 'Flu season, holidays, etc.' },
  { input: 'Demographics', weight: 'Medium', desc: 'Patient population trends' },
  { input: 'Lead Times', weight: 'High', desc: 'Supplier delivery windows' },
  { input: 'Safety Stock', weight: 'Variable', desc: 'Buffer requirements' },
];

// Consolidation benefits
const consolidationBenefits = [
  { benefit: 'Better Pricing', desc: 'Aggregate volume for tier discounts', value: '5-8%' },
  { benefit: 'Fewer POs', desc: 'Consolidated ordering reduces transactions', value: '60%' },
  { benefit: 'Optimized Inventory', desc: 'Network-wide visibility prevents overstock', value: '25%' },
  { benefit: 'Contract Compliance', desc: 'Meet commitments across IDN', value: '95%+' },
];

// Buyer workbench features
const buyerFeatures = [
  { name: 'Order Recommendations', desc: 'System-suggested orders based on forecast' },
  { name: 'Contract Visibility', desc: 'See pricing, tiers, accumulations' },
  { name: 'Substitution Alerts', desc: 'Equivalent products when primary unavailable' },
  { name: 'Approval Workflow', desc: 'Route orders for authorization' },
  { name: 'Vendor Scorecards', desc: 'Performance metrics by supplier' },
  { name: 'Spend Analytics', desc: 'Category and vendor spend tracking' },
];

// Current shortages
const currentShortages = [
  { item: 'Contrast Media 100mL', severity: 'critical', eta: '2 weeks', alternative: 'Yes' },
  { item: 'Saline 1000mL Bags', severity: 'warning', eta: '5 days', alternative: 'Yes' },
  { item: 'Lidocaine 2%', severity: 'critical', eta: 'Unknown', alternative: 'Limited' },
  { item: 'Propofol 200mg', severity: 'warning', eta: '1 week', alternative: 'Yes' },
];

export default function DemandPlanningHub() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('forecasting');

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
            <div className="w-10 h-10 rounded-lg bg-[#003B5C] flex items-center justify-center">
              <TrendingUp size={22} className="text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#003B5C]">Demand Planning</h1>
              <p className="text-sm text-slate-500">Forecasting & Order Management</p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-1 overflow-x-auto pb-px">
            {tabs.map((tab) => {
              const TabIcon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-[#003B5C] text-[#003B5C]'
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
          {activeTab === 'forecasting' && (
            <motion.div
              key="forecasting"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#003B5C] to-[#0077B6] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                  <Brain size={20} />
                  ML-Powered Forecasting
                </h3>
                <p className="text-blue-100">
                  Predict what you need, when, and where. Machine learning models analyze
                  historical patterns, schedules, and external factors.
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {forecastInputs.map((input, index) => (
                  <motion.div
                    key={input.input}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white rounded-xl shadow-sm border border-slate-200 p-4"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-semibold text-[#003B5C]">{input.input}</p>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        input.weight === 'Primary' ? 'bg-blue-100 text-blue-700' :
                        input.weight === 'High' ? 'bg-green-100 text-green-700' :
                        'bg-slate-100 text-slate-600'
                      }`}>
                        {input.weight}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600">{input.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'consolidation' && (
            <motion.div
              key="consolidation"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#2D9C4A] to-[#1e7a35] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">Demand Consolidation Across IDN</h3>
                <p className="text-green-100">
                  Aggregate demand from all facilities into consolidated purchasing orders.
                  Better pricing, less waste, fewer transactions.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {consolidationBenefits.map((item, index) => (
                  <motion.div
                    key={item.benefit}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white rounded-xl shadow-sm border border-slate-200 p-4"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-semibold text-[#003B5C]">{item.benefit}</p>
                      <span className="text-lg font-bold text-[#2D9C4A]">{item.value}</span>
                    </div>
                    <p className="text-sm text-slate-600">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'buyer' && (
            <motion.div
              key="buyer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#7C3AED] to-[#5b21b6] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">Buyer Workbench</h3>
                <p className="text-purple-100">
                  Everything buyers need in one view. Recommendations, contracts,
                  approvals, and analytics.
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {buyerFeatures.map((feature, index) => (
                  <motion.div
                    key={feature.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white rounded-xl shadow-sm border border-slate-200 p-4"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle size={18} className="text-[#7C3AED]" />
                      <p className="font-semibold text-[#003B5C]">{feature.name}</p>
                    </div>
                    <p className="text-sm text-slate-600">{feature.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'shortage' && (
            <motion.div
              key="shortage"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#003B5C] to-[#003B5C] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                  <AlertTriangle size={20} />
                  HHS Drug Shortage Integration
                </h3>
                <p className="text-red-100">
                  Real-time shortage alerts built into the ordering workflow.
                  See shortages before you order, not after.
                </p>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-slate-200">
                <div className="px-4 py-3 border-b border-slate-200">
                  <h4 className="font-semibold text-[#003B5C]">Current Shortage Alerts</h4>
                </div>
                <div className="divide-y divide-slate-100">
                  {currentShortages.map((shortage) => (
                    <div key={shortage.item} className="px-4 py-3 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <AlertTriangle size={18} className={
                          shortage.severity === 'critical' ? 'text-red-600' : 'text-amber-500'
                        } />
                        <div>
                          <p className="font-medium text-[#003B5C]">{shortage.item}</p>
                          <p className="text-xs text-slate-500">ETA: {shortage.eta}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          shortage.severity === 'critical' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                        }`}>
                          {shortage.severity}
                        </span>
                        <p className="text-xs text-slate-500 mt-1">Alt: {shortage.alternative}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'safety' && (
            <motion.div
              key="safety"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#003B5C] to-[#003B5C] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">Optimized Safety Stock</h3>
                <p className="text-blue-100">
                  Right buffer levels based on lead time, demand variability, and service level.
                  Not too much, not too little.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: 'Avg Days on Hand', value: '14', target: '10-15' },
                  { label: 'Stockout Rate', value: '0.3%', target: '<1%' },
                  { label: 'Overstock Reduction', value: '35%', target: 'vs baseline' },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 text-center">
                    <p className="text-2xl font-bold text-[#003B5C]">{stat.value}</p>
                    <p className="text-sm text-slate-600">{stat.label}</p>
                    <p className="text-xs text-slate-400 mt-1">{stat.target}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
