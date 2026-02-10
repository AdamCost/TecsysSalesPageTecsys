import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Syringe,
  ShoppingCart,
  Scan,
  DollarSign,
  RefreshCw,
  Layers,
  FileCheck,
  Radio,
  CheckCircle,
  Clock,
  Heart,
  Package,
  TrendingUp,
  User,
  AlertCircle,
  Zap,
  ArrowRight,
  BarChart3,
  Clipboard,
  Settings,
} from 'lucide-react';

const tabs = [
  { id: 'case-cart', label: 'Case Cart Management', icon: ShoppingCart },
  { id: 'consumption', label: 'Consumption Capture', icon: Scan },
  { id: 'costing', label: 'Case Costing', icon: DollarSign },
  { id: 'preference', label: 'Preference Cards', icon: Clipboard },
  { id: 'implants', label: 'Implant Tracking', icon: Radio },
  { id: 'integration', label: 'EMR Integration', icon: FileCheck },
  { id: 'technology', label: 'OR Technologies', icon: Settings },
];

// Case cart workflow steps
const caseCartSteps = [
  { step: 1, name: 'Schedule Sync', desc: 'Pull surgical schedule from EMR', icon: Clock },
  { step: 2, name: 'Preference Card', desc: 'Load surgeon-specific pick list', icon: Clipboard },
  { step: 3, name: 'Pick & Verify', desc: 'Voice/scan-directed picking', icon: Scan },
  { step: 4, name: 'Stage Cart', desc: 'Verified cart ready for delivery', icon: Package },
  { step: 5, name: 'Deliver to OR', desc: 'Tracked delivery to room', icon: ArrowRight },
];

// Consumption capture features
const consumptionFeatures = [
  { name: 'Scan & Go', desc: 'Scan item as opened - 3 seconds per item', benefit: 'No manual entry' },
  { name: 'Auto Lot/Serial', desc: 'Lot, serial, expiry captured automatically', benefit: 'Full traceability' },
  { name: 'Real-Time Decrement', desc: 'Inventory updates as items used', benefit: 'Accurate counts' },
  { name: 'RFID Smart Cabinet', desc: 'Auto-detect items removed without scanning', benefit: 'Zero-touch' },
  { name: 'Touch Screen', desc: 'Large targets for quick selection', benefit: 'Easy for staff' },
  { name: 'EMR Sync', desc: 'Charges post to patient record instantly', benefit: 'No missed charges' },
];

// Case costing breakdown
const costingCategories = [
  { category: 'Supplies', percent: 35, color: '#003B5C', items: 'Disposables, consumables' },
  { category: 'Implants', percent: 45, color: '#2D9C4A', items: 'Devices, high-value items' },
  { category: 'Instruments', percent: 15, color: '#7C3AED', items: 'Reusable, sterilized' },
  { category: 'Other', percent: 5, color: '#F59E0B', items: 'Misc, added items' },
];

// Preference card optimization
const prefCardOptimization = [
  { metric: 'Cards Analyzed', value: '847', trend: 'up' },
  { metric: 'Recommendations', value: '124', trend: 'up' },
  { metric: 'Items Removed', value: '312', trend: 'down' },
  { metric: 'Waste Reduced', value: '$48K/mo', trend: 'up' },
];

const prefCardActions = [
  { action: 'Remove unused items', count: 67, impact: 'Reduce pick time' },
  { action: 'Right-size quantities', count: 34, impact: 'Less waste' },
  { action: 'Add frequently-requested', count: 23, impact: 'Fewer delays' },
];

// Implant tracking features
const implantFeatures = [
  { name: 'UDI Capture', desc: 'FDA-compliant unique device identification', icon: Scan },
  { name: 'Lot/Serial/Expiry', desc: 'Full traceability on every implant', icon: FileCheck },
  { name: 'Consignment Tracking', desc: 'Vendor-owned inventory managed seamlessly', icon: Package },
  { name: 'Recall Ready', desc: 'Instant patient lookup if recall occurs', icon: AlertCircle },
  { name: 'RFID Smart Cabinet', desc: 'Auto-track high-value items', icon: Radio },
  { name: 'Tissue Tracking', desc: 'Biological materials with full chain', icon: Heart },
];

// EMR integration points
const emrIntegrations = [
  { system: 'Epic', feature: 'Embedded tab in Optime', status: 'native' },
  { system: 'Cerner', feature: 'Integrated workflow', status: 'native' },
  { system: 'MEDITECH', feature: 'Interface connection', status: 'supported' },
  { system: 'Schedule Sync', feature: 'Real-time surgical schedule', status: 'active' },
  { system: 'Charge Capture', feature: 'Auto-post to patient account', status: 'active' },
  { system: 'Documentation', feature: 'Procedure record updates', status: 'active' },
];

// OR technologies
const orTechnologies = [
  { name: 'Touch Screen Terminals', desc: 'Wall-mounted, sterile-compatible', useCase: 'Point-of-use capture', icon: Scan },
  { name: 'RFID Smart Cabinets', desc: 'Automatic tracking on door open/close', useCase: 'High-value items', icon: Radio },
  { name: 'Barcode Scanners', desc: 'Handheld and fixed-mount', useCase: 'Item verification', icon: Scan },
  { name: 'ESL Pick-to-Light', desc: 'Electronic labels guide picking', useCase: 'Case cart assembly', icon: Zap },
  { name: 'Voice Picking', desc: 'Hands-free directed workflows', useCase: 'Surgical case picking', icon: Settings },
  { name: 'Mobile Devices', desc: 'iOS/Android apps', useCase: 'Flexible capture', icon: Package },
];

export default function OROperationsHub() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('case-cart');

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <button
            onClick={() => navigate('/in-hospital')}
            className="flex items-center gap-2 text-slate-600 hover:text-[#003B5C] transition-colors mb-3"
          >
            <ArrowLeft size={18} />
            <span className="text-sm font-medium">Back to Hospital</span>
          </button>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#2D9C4A] flex items-center justify-center">
                <Syringe size={22} className="text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-[#003B5C]">OR Operations Hub</h1>
                <p className="text-sm text-slate-500">Perioperative Supply Chain Management</p>
              </div>
            </div>
            <div className="bg-green-50 text-green-700 px-3 py-1.5 rounded-lg text-sm font-medium">
              8-10% Periop Value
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
                      ? 'border-[#2D9C4A] text-[#2D9C4A]'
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
          {/* Case Cart Tab */}
          {activeTab === 'case-cart' && (
            <motion.div
              key="case-cart"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#003B5C] to-[#0077B6] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">Case Cart Management</h3>
                <p className="text-blue-100">
                  From surgical schedule to verified cart at the OR door.
                  No running around. No missing items. No cancelled cases.
                </p>
              </div>

              {/* Workflow Steps */}
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h4 className="font-semibold text-[#003B5C] mb-4">Case Cart Workflow</h4>
                <div className="flex items-center justify-between">
                  {caseCartSteps.map((step, i) => {
                    const StepIcon = step.icon;
                    return (
                      <div key={step.step} className="flex items-center">
                        <div className="text-center">
                          <div className="w-14 h-14 rounded-full bg-[#003B5C]/10 flex items-center justify-center mx-auto mb-2">
                            <StepIcon size={24} className="text-[#003B5C]" />
                          </div>
                          <p className="text-sm font-medium text-[#003B5C]">{step.name}</p>
                          <p className="text-xs text-slate-500 mt-1">{step.desc}</p>
                        </div>
                        {i < caseCartSteps.length - 1 && (
                          <ArrowRight size={20} className="text-slate-300 mx-4" />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: 'Cart Accuracy', value: '99.5%+' },
                  { label: 'Cancelled Cases', value: '↓ 85%' },
                  { label: 'Pick Time', value: '↓ 40%' },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 text-center">
                    <p className="text-2xl font-bold text-[#003B5C]">{stat.value}</p>
                    <p className="text-sm text-slate-500">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Consumption Capture Tab */}
          {activeTab === 'consumption' && (
            <motion.div
              key="consumption"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#2D9C4A] to-[#1e7a35] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                  <Heart size={20} />
                  Time Back to Patient Care
                </h3>
                <p className="text-green-100">
                  Scan & go documentation. 3 seconds per item.
                  No manual entry. No post-case fixing. Nurses stay with patients.
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {consumptionFeatures.map((feature, index) => (
                  <motion.div
                    key={feature.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white rounded-xl shadow-sm border border-slate-200 p-4"
                  >
                    <p className="font-semibold text-[#003B5C]">{feature.name}</p>
                    <p className="text-sm text-slate-600 mt-1">{feature.desc}</p>
                    <span className="inline-block mt-2 text-xs px-2 py-1 rounded-full bg-green-100 text-green-700">
                      {feature.benefit}
                    </span>
                  </motion.div>
                ))}
              </div>

              <div className="bg-green-50 border border-green-200 rounded-xl p-6">
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <p className="text-4xl font-bold text-[#2D9C4A]">10%</p>
                    <p className="text-sm text-slate-600">Clinical labor recovered</p>
                  </div>
                  <div className="h-16 w-px bg-green-200" />
                  <div className="flex-1">
                    <p className="font-medium text-[#003B5C]">Documentation happens during the case, not after</p>
                    <p className="text-sm text-slate-600 mt-1">
                      No reconciliation. No hunting for lot numbers. No missed charges.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Case Costing Tab */}
          {activeTab === 'costing' && (
            <motion.div
              key="costing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#F59E0B] to-[#d97706] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">True Cost Per Procedure</h3>
                <p className="text-amber-100">
                  Know exactly what each case costs based on actual consumption.
                  Better budgeting, contracting, and payer negotiations.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {/* Cost Breakdown */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                  <h4 className="font-semibold text-[#003B5C] mb-4">Typical Case Cost Breakdown</h4>
                  <div className="space-y-3">
                    {costingCategories.map((cat) => (
                      <div key={cat.category}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-slate-600">{cat.category}</span>
                          <span className="font-medium">{cat.percent}%</span>
                        </div>
                        <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                          <motion.div
                            className="h-full rounded-full"
                            style={{ backgroundColor: cat.color }}
                            initial={{ width: 0 }}
                            animate={{ width: `${cat.percent}%` }}
                            transition={{ duration: 0.5 }}
                          />
                        </div>
                        <p className="text-xs text-slate-400 mt-1">{cat.items}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Benefits */}
                <div className="space-y-4">
                  {[
                    { title: 'Accurate Budgeting', desc: 'Real data, not estimates' },
                    { title: 'Contract Optimization', desc: 'See actual utilization by product' },
                    { title: 'Payer Negotiations', desc: 'Defend reimbursement with data' },
                    { title: 'Variance Analysis', desc: 'Compare actual vs expected' },
                  ].map((item) => (
                    <div key={item.title} className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
                      <div className="flex items-center gap-3">
                        <CheckCircle size={20} className="text-[#F59E0B]" />
                        <div>
                          <p className="font-medium text-[#003B5C]">{item.title}</p>
                          <p className="text-sm text-slate-500">{item.desc}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Preference Cards Tab */}
          {activeTab === 'preference' && (
            <motion.div
              key="preference"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#7C3AED] to-[#5b21b6] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                  <RefreshCw size={20} />
                  The Full Circle: Pick → Use → Return → Optimize
                </h3>
                <p className="text-purple-100">
                  Every case makes the next case better. Returns data feeds back into
                  preference card optimization automatically.
                </p>
              </div>

              <div className="grid grid-cols-4 gap-4">
                {prefCardOptimization.map((metric) => (
                  <div key={metric.metric} className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 text-center">
                    <p className="text-2xl font-bold text-[#7C3AED]">{metric.value}</p>
                    <p className="text-sm text-slate-500">{metric.metric}</p>
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h4 className="font-semibold text-[#003B5C] mb-4">Active Recommendations</h4>
                <div className="space-y-3">
                  {prefCardActions.map((action) => (
                    <div key={action.action} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-sm font-bold text-[#7C3AED]">
                          {action.count}
                        </span>
                        <span className="text-[#003B5C]">{action.action}</span>
                      </div>
                      <span className="text-sm text-slate-500">{action.impact}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Implant Tracking Tab */}
          {activeTab === 'implants' && (
            <motion.div
              key="implants"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#003B5C] to-[#003B5C] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">High-Value Device Tracking</h3>
                <p className="text-red-100">
                  Full traceability on every implant. UDI capture, lot/serial tracking,
                  consignment management. Recall-ready in seconds.
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {implantFeatures.map((feature, index) => {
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
                        <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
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

          {/* EMR Integration Tab */}
          {activeTab === 'integration' && (
            <motion.div
              key="integration"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#6366F1] to-[#4f46e5] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">Embedded in Your EMR</h3>
                <p className="text-indigo-100">
                  Tecsys runs as a tab inside Epic. Clinicians don't switch systems.
                  Supply data flows directly into the clinical record.
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {emrIntegrations.map((integration, index) => (
                  <motion.div
                    key={integration.system}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white rounded-xl shadow-sm border border-slate-200 p-4"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-semibold text-[#003B5C]">{integration.system}</p>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        integration.status === 'native' ? 'bg-green-100 text-green-700' :
                        integration.status === 'active' ? 'bg-blue-100 text-blue-700' :
                        'bg-slate-100 text-slate-600'
                      }`}>
                        {integration.status}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600">{integration.feature}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Technology Tab */}
          {activeTab === 'technology' && (
            <motion.div
              key="technology"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#003B5C] to-[#003B5C] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">Hardware Agnostic</h3>
                <p className="text-blue-100">
                  Mix and match technologies based on OR needs. Touch screens for general capture,
                  RFID for high-value items, voice for case cart picking.
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {orTechnologies.map((tech, index) => {
                  const TechIcon = tech.icon;
                  return (
                    <motion.div
                      key={tech.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="bg-white rounded-xl shadow-sm border border-slate-200 p-4"
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-lg bg-[#003B5C]/10 flex items-center justify-center">
                          <TechIcon size={20} className="text-[#003B5C]" />
                        </div>
                        <p className="font-semibold text-[#003B5C]">{tech.name}</p>
                      </div>
                      <p className="text-sm text-slate-600 mb-2">{tech.desc}</p>
                      <span className="text-xs px-2 py-1 rounded-full bg-slate-100 text-slate-600">
                        {tech.useCase}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
