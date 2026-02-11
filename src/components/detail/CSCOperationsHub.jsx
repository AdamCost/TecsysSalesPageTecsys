import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Warehouse,
  Bot,
  Pill,
  Shield,
  TrendingUp,
  Truck,
  DollarSign,
  Package,
  CheckCircle,
  AlertTriangle,
  Thermometer,
  FlaskConical,
  Layers,
  Radio,
  Mic,
  Box,
  ArrowRight,
  RefreshCw,
  FileCheck,
  Building2,
  Home,
  BarChart3,
  Zap,
  Clock,
  ShoppingCart,
} from 'lucide-react';
import TecsysPositioning from '../shared/TecsysPositioning';

const tabs = [
  { id: 'overview', label: 'What We Do', icon: Layers },
  { id: 'automation', label: 'Warehouse Automation', icon: Bot },
  { id: 'pharmacy', label: 'Centralized Pharmacy', icon: Pill },
  { id: '340b', label: '340B & Compliance', icon: Shield },
  { id: 'demand', label: 'Demand Planning', icon: TrendingUp },
  { id: 'outbound', label: 'Outbound & Delivery', icon: Truck },
  { id: 'purchasing', label: 'Purchasing & LUOM', icon: ShoppingCart },
  { id: 'value', label: 'Value Calculator', icon: DollarSign },
];

// Automation zone data
const automationZones = [
  { name: 'Bulk Storage', tech: 'Pallet rack, forklift pick', icon: Box, throughput: 'High volume, low SKU' },
  { name: 'Case Pick', tech: 'Pick modules, voice-directed', icon: Mic, throughput: 'Medium volume' },
  { name: 'Each Pick', tech: 'Carousels, VLM, ASRS', icon: RefreshCw, throughput: 'High SKU count' },
  { name: 'High-Speed', tech: 'AutoStore, goods-to-person', icon: Bot, throughput: 'Maximum throughput' },
  { name: 'Surgical', tech: 'Case cart assembly, preference cards', icon: Layers, throughput: 'Custom picks' },
  { name: 'Pharmacy', tech: 'Controlled, cold chain, compliance', icon: Pill, throughput: 'Regulated' },
];

const maturityStages = [
  { stage: 1, name: 'PPE & Bulk', desc: 'Basic WMS, pallet operations' },
  { stage: 2, name: 'Med/Surg', desc: 'Pick modules, voice picking' },
  { stage: 3, name: 'Case Carts', desc: 'Surgical case assembly' },
  { stage: 4, name: 'Specialty', desc: 'Custom packs, kitting' },
  { stage: 5, name: 'Pharmacy', desc: 'Centralized pharma operations' },
  { stage: 6, name: 'Full Auto', desc: 'ASRS, AutoStore, robotics' },
];

// Pharmacy processes
const pharmacyProcesses = [
  { name: 'ADM Replenishment', desc: 'Automated dispensing machine restocking from central', icon: RefreshCw, status: 'active' },
  { name: 'Compounding', desc: 'Sterile & non-sterile prep, USP 795/797/800 compliant', icon: FlaskConical, status: 'active' },
  { name: 'Repackaging', desc: 'Unit dose, bar-coded, lot-tracked', icon: Package, status: 'active' },
  { name: 'Kitting', desc: 'Procedure kits, custom trays, patient-specific', icon: Layers, status: 'active' },
  { name: 'Cold Chain', desc: 'Temperature monitoring, controlled storage', icon: Thermometer, status: 'active' },
  { name: 'Hospital at Home', desc: 'Patient-specific kits, home delivery', icon: Home, status: 'active' },
];

// 340B compliance items
const complianceItems = [
  { name: '340B Neutral Inventory', desc: 'Split purchasing with virtual inventory separation', status: 'compliant' },
  { name: 'GPO Prohibition Accumulator', desc: 'Real-time tracking of GPO vs 340B accumulations', status: 'compliant' },
  { name: 'Covered Entity Routing', desc: 'Automatic routing to 340B-eligible locations', status: 'compliant' },
  { name: 'Non-Covered Shipping', desc: 'GPO pricing for non-eligible entities', status: 'compliant' },
  { name: 'DSCSA Compliance', desc: 'Full track & trace, LSPedia/Tracelink integration', status: 'compliant' },
  { name: 'QuickSort NDC Pricing', desc: 'Best contract price across accumulations', status: 'active' },
];

// Demand planning features
const demandFeatures = [
  { name: 'ML Forecasting', desc: 'Predict demand by facility, seasonality, procedure type', icon: BarChart3 },
  { name: 'Order Consolidation', desc: 'Aggregate demand across all hospitals into single orders', icon: Layers },
  { name: 'Safety Stock', desc: 'Optimized buffer levels based on lead time & variability', icon: Shield },
  { name: 'Drug Shortage Alerts', desc: 'HHS shortage data integrated into ordering workflow', icon: AlertTriangle },
  { name: 'Buyer Workbench', desc: 'Consolidated view of all purchasing needs', icon: ShoppingCart },
  { name: 'Contract Optimization', desc: 'Maximize tier pricing, meet commitments', icon: DollarSign },
];

// Outbound features
const outboundFeatures = [
  { name: 'Hospital Delivery', desc: 'Scheduled routes, consolidated shipments', icon: Building2 },
  { name: 'Hospital at Home', desc: 'Patient kits, DME, tailored delivery', icon: Home },
  { name: 'Fleet Management', desc: 'Driver dispatch, route optimization', icon: Truck },
  { name: 'Real-Time Tracking', desc: 'Package visibility, proof of delivery', icon: Radio },
  { name: 'TMS Integration', desc: 'Full transportation management', icon: RefreshCw },
  { name: 'Multi-Stop Routes', desc: 'Clinic, hospital, patient home on same run', icon: ArrowRight },
];

// Purchasing & LUOM
const purchasingFeatures = [
  { name: 'Bulk Purchasing', desc: 'Buy in manufacturer quantities for best pricing', value: 'Lower unit cost' },
  { name: 'Break Pack', desc: 'Receive bulk, store by LUOM, pick eaches', value: 'Flexible fulfillment' },
  { name: 'LUOM Management', desc: 'Track inventory at lowest unit of measure', value: 'Accurate counts' },
  { name: 'Manufacturer Direct', desc: 'Bypass distributors where possible', value: '0.05% fee savings' },
  { name: 'EDI Integration', desc: '850, 855, 832, 856, 810 transactions', value: 'Automated ordering' },
  { name: 'GHX Connectivity', desc: 'Direct manufacturer connections', value: 'Streamlined procurement' },
];

// Value metrics
const valueMetrics = [
  { label: 'CSC Savings', value: '6-12%', desc: 'On items managed through CSC' },
  { label: 'Distributor Fees', value: '0.05%', desc: 'Saved by going direct' },
  { label: 'Inventory Reduction', value: '25-40%', desc: 'Centralized vs distributed' },
  { label: 'Labor Optimization', value: '20-30%', desc: 'Automation productivity gains' },
  { label: 'Contract Compliance', value: '95%+', desc: 'Meet tier pricing thresholds' },
  { label: 'Waste Reduction', value: '40-60%', desc: 'Less expiration, better rotation' },
];

export default function CSCOperationsHub() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedMaturity, setSelectedMaturity] = useState(3);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <button
            onClick={() => navigate('/csc')}
            className="flex items-center gap-2 text-slate-600 hover:text-[#003B5C] transition-colors mb-3"
          >
            <ArrowLeft size={18} />
            <span className="text-sm font-medium">Back to CSC</span>
          </button>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#003B5C] flex items-center justify-center">
                <Warehouse size={22} className="text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-[#003B5C]">CSC Operations Hub</h1>
                <p className="text-sm text-slate-500">Consolidated Service Center Management</p>
              </div>
            </div>
            <div className="bg-green-50 text-green-700 px-3 py-1.5 rounded-lg text-sm font-medium">
              80% Market Share
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-1 overflow-x-auto pb-px">
            {tabs.map((tab) => {
              const TabIcon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                    isActive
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
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <TecsysPositioning areaId="csc" />

              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: 'Market Share', value: '80%', desc: 'In health system CSCs' },
                  { label: 'Supply Savings', value: '6-12%', desc: 'On managed items' },
                  { label: 'Inventory Reduction', value: '25-40%', desc: 'Centralized vs distributed' },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 text-center">
                    <p className="text-2xl font-bold text-[#003B5C]">{stat.value}</p>
                    <p className="text-sm font-medium text-slate-700">{stat.label}</p>
                    <p className="text-xs text-slate-500 mt-1">{stat.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Automation Tab */}
          {activeTab === 'automation' && (
            <motion.div
              key="automation"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#003B5C] to-[#0077B6] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                  <Bot size={20} />
                  One WMS That Grows With You
                </h3>
                <p className="text-blue-100">
                  Start with basic pallet operations. Add automation as volumes grow.
                  Same system, same training, same integration - from manual to fully automated.
                </p>
              </div>

              {/* Zones Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {automationZones.map((zone, index) => {
                  const ZoneIcon = zone.icon;
                  return (
                    <motion.div
                      key={zone.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="bg-white rounded-xl shadow-sm border border-slate-200 p-4"
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-lg bg-[#003B5C]/10 flex items-center justify-center">
                          <ZoneIcon size={20} className="text-[#003B5C]" />
                        </div>
                        <div>
                          <p className="font-semibold text-[#003B5C]">{zone.name}</p>
                          <p className="text-xs text-slate-500">{zone.throughput}</p>
                        </div>
                      </div>
                      <p className="text-sm text-slate-600">{zone.tech}</p>
                    </motion.div>
                  );
                })}
              </div>

              {/* Maturity Path */}
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h3 className="font-semibold text-[#003B5C] mb-4 flex items-center gap-2">
                  <TrendingUp size={18} className="text-[#2D9C4A]" />
                  Maturity Path - Start Where You Are
                </h3>
                <div className="flex items-center justify-between gap-2">
                  {maturityStages.map((stage) => (
                    <button
                      key={stage.stage}
                      onClick={() => setSelectedMaturity(stage.stage)}
                      className={`flex-1 p-3 rounded-lg border-2 transition-all text-center ${
                        selectedMaturity >= stage.stage
                          ? 'border-[#2D9C4A] bg-green-50'
                          : 'border-slate-200 bg-white'
                      }`}
                    >
                      <div className={`text-lg font-bold ${selectedMaturity >= stage.stage ? 'text-[#2D9C4A]' : 'text-slate-400'}`}>
                        {stage.stage}
                      </div>
                      <p className="text-xs font-medium text-[#003B5C]">{stage.name}</p>
                      <p className="text-xs text-slate-500 mt-1">{stage.desc}</p>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Pharmacy Tab */}
          {activeTab === 'pharmacy' && (
            <motion.div
              key="pharmacy"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#7C3AED] to-[#5b21b6] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">Centralize 80-90% of Pharmacy Operations</h3>
                <p className="text-purple-100">
                  Move purchasing, replenishment, repackaging, and compounding to the CSC.
                  Hospitals focus on dispensing and clinical pharmacy.
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {pharmacyProcesses.map((process, index) => {
                  const ProcessIcon = process.icon;
                  return (
                    <motion.div
                      key={process.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="bg-white rounded-xl shadow-sm border border-slate-200 p-4"
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                          <ProcessIcon size={20} className="text-[#7C3AED]" />
                        </div>
                        <p className="font-semibold text-[#003B5C]">{process.name}</p>
                      </div>
                      <p className="text-sm text-slate-600">{process.desc}</p>
                    </motion.div>
                  );
                })}
              </div>

              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: 'Inventory Reduction', value: '25-40%' },
                  { label: 'Productivity Gain', value: '20-30%' },
                  { label: 'Shrinkage Savings', value: '5-8%' },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 text-center">
                    <p className="text-2xl font-bold text-[#7C3AED]">{stat.value}</p>
                    <p className="text-sm text-slate-500">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* 340B Tab */}
          {activeTab === '340b' && (
            <motion.div
              key="340b"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#2D9C4A] to-[#1e7a35] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                  <Shield size={20} />
                  Compliance Automation
                </h3>
                <p className="text-green-100">
                  340B neutral inventory, GPO prohibition tracking, and automated routing
                  to covered vs non-covered entities. No spreadsheets.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {complianceItems.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white rounded-xl shadow-sm border border-slate-200 p-4"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-semibold text-[#003B5C]">{item.name}</p>
                        <p className="text-sm text-slate-600 mt-1">{item.desc}</p>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        item.status === 'compliant' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                      }`}>
                        {item.status === 'compliant' ? '✓ Compliant' : 'Active'}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Demand Planning Tab */}
          {activeTab === 'demand' && (
            <motion.div
              key="demand"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#003B5C] to-[#0077B6] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                  <TrendingUp size={20} />
                  ML-Powered Demand Planning
                </h3>
                <p className="text-blue-100">
                  Predict what you need, when, and where. Consolidate demand across all facilities.
                  Reduce overstock and stockouts.
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {demandFeatures.map((feature, index) => {
                  const FeatureIcon = feature.icon;
                  return (
                    <motion.div
                      key={feature.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="bg-white rounded-xl shadow-sm border border-slate-200 p-4"
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-lg bg-[#003B5C]/10 flex items-center justify-center">
                          <FeatureIcon size={20} className="text-[#003B5C]" />
                        </div>
                        <p className="font-semibold text-[#003B5C]">{feature.name}</p>
                      </div>
                      <p className="text-sm text-slate-600">{feature.desc}</p>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* Outbound Tab */}
          {activeTab === 'outbound' && (
            <motion.div
              key="outbound"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#F59E0B] to-[#d97706] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                  <Truck size={20} />
                  Outbound & Transportation
                </h3>
                <p className="text-amber-100">
                  Manage your fleet, optimize routes, track every package.
                  From CSC to hospital to patient home - all in one system.
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {outboundFeatures.map((feature, index) => {
                  const FeatureIcon = feature.icon;
                  return (
                    <motion.div
                      key={feature.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="bg-white rounded-xl shadow-sm border border-slate-200 p-4"
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                          <FeatureIcon size={20} className="text-[#F59E0B]" />
                        </div>
                        <p className="font-semibold text-[#003B5C]">{feature.name}</p>
                      </div>
                      <p className="text-sm text-slate-600">{feature.desc}</p>
                    </motion.div>
                  );
                })}
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 text-center">
                <p className="text-2xl font-bold text-[#F59E0B]">3-7%</p>
                <p className="text-sm text-slate-500">Fleet logistics savings</p>
              </div>
            </motion.div>
          )}

          {/* Purchasing Tab */}
          {activeTab === 'purchasing' && (
            <motion.div
              key="purchasing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#6366F1] to-[#4f46e5] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                  <ShoppingCart size={20} />
                  Buy Bulk → Store Smart → Pick LUOM
                </h3>
                <p className="text-indigo-100">
                  Purchase in manufacturer quantities for best pricing.
                  Break down to lowest unit of measure for flexible fulfillment.
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {purchasingFeatures.map((feature, index) => (
                  <motion.div
                    key={feature.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white rounded-xl shadow-sm border border-slate-200 p-4"
                  >
                    <p className="font-semibold text-[#003B5C] mb-1">{feature.name}</p>
                    <p className="text-sm text-slate-600 mb-2">{feature.desc}</p>
                    <span className="text-xs px-2 py-1 rounded-full bg-indigo-100 text-indigo-700">
                      {feature.value}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Flow Diagram */}
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h4 className="font-semibold text-[#003B5C] mb-4">LUOM Flow</h4>
                <div className="flex items-center justify-between">
                  {['Bulk Order', 'Receive', 'Break Pack', 'Store LUOM', 'Pick Eaches', 'Ship'].map((step, i) => (
                    <div key={step} className="flex items-center">
                      <div className="text-center">
                        <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center mx-auto mb-2">
                          <span className="font-bold text-indigo-600">{i + 1}</span>
                        </div>
                        <p className="text-xs text-slate-600">{step}</p>
                      </div>
                      {i < 5 && <ArrowRight size={16} className="text-slate-300 mx-2" />}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Value Calculator Tab */}
          {activeTab === 'value' && (
            <motion.div
              key="value"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#003B5C] to-[#003B5C] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                  <DollarSign size={20} />
                  CSC Value Calculator
                </h3>
                <p className="text-blue-100">
                  Average impact of 13% on total supply chain spend.
                  Here's where the value comes from.
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {valueMetrics.map((metric, index) => (
                  <motion.div
                    key={metric.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 text-center"
                  >
                    <p className="text-3xl font-bold text-[#2D9C4A]">{metric.value}</p>
                    <p className="font-medium text-[#003B5C] mt-1">{metric.label}</p>
                    <p className="text-xs text-slate-500 mt-1">{metric.desc}</p>
                  </motion.div>
                ))}
              </div>

              <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
                <p className="text-4xl font-bold text-[#2D9C4A]">13%</p>
                <p className="text-lg font-medium text-[#003B5C] mt-2">Average Impact on Total SC Spend</p>
                <p className="text-sm text-slate-600 mt-1">
                  Across all Tecsys customers including inventory reduction, labor savings, waste reduction, and revenue recovery
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
