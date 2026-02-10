import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Pill,
  RefreshCw,
  Shield,
  Thermometer,
  Lock,
  Building2,
  Radio,
  Scan,
  CheckCircle,
  Package,
  AlertTriangle,
  Zap,
  TrendingDown,
  DollarSign,
  Target,
  Users,
} from 'lucide-react';

// ROI metrics from pharmacy solution
const roiMetrics = [
  { label: 'Inventory Reduction', value: '25-40%', icon: TrendingDown, color: '#2D9C4A' },
  { label: 'Shrinkage Reduction', value: '5-8%', icon: Shield, color: '#7C3AED' },
  { label: 'Price Accuracy', value: '5-7%', icon: DollarSign, color: '#F59E0B' },
  { label: 'Productivity Gains', value: '20-30%', icon: Users, color: '#003B5C' },
];

// Competitive differentiation
const competitive = [
  { us: 'Works with ANY ADM vendor', them: 'BD/Omnicell only work with their own hardware' },
  { us: 'Full WMS + ERP + EMR integration', them: 'Point solutions with limited connectivity' },
  { us: 'Centralized 340B + GPO prohibition', them: 'Basic 340B tracking only' },
  { us: 'DSCSA compliance built-in', them: 'Requires separate compliance tools' },
  { us: 'Enterprise-wide visibility', them: 'Visibility limited to their cabinets' },
];

const tabs = [
  { id: 'overview', label: 'ROI Overview', icon: Target },
  { id: 'adm', label: 'ADM Replenishment', icon: RefreshCw },
  { id: '340b', label: '340B + GPO Prohibition', icon: Shield },
  { id: 'controlled', label: 'Controlled Substances', icon: Lock },
  { id: 'satellites', label: 'Satellites & Clinics', icon: Building2 },
  { id: 'technology', label: 'Technologies', icon: Radio },
];

// ADM vendors supported
const admVendors = [
  { name: 'Omnicell', status: 'integrated', items: 'Full replenishment' },
  { name: 'BD Pyxis', status: 'integrated', items: 'Full replenishment' },
  { name: 'Parata', status: 'integrated', items: 'Carousel integration' },
  { name: 'ScriptPro', status: 'integrated', items: 'Robotics integration' },
];

// 340B workflow - centralized at CPSC with TPA integration
const workflow340b = [
  { step: 'TPA Integration', desc: 'Connect to 340B TPA for eligibility' },
  { step: 'Central Split', desc: 'EDI 850/855 split PO generation' },
  { step: 'GPO Prohibition', desc: 'Automatic accumulator tracking' },
  { step: 'Compliance', desc: 'Audit trail + reporting ready' },
];

// 340B integrations from PDF
const tpaPartners = [
  { name: 'LSPedia', type: 'DSCSA + 340B' },
  { name: 'Tracelink', type: 'Serialization' },
  { name: 'Inmar', type: 'Returns + 340B' },
  { name: 'Axway', type: 'EDI Gateway' },
];

// Controlled substance tracking
const controlledFeatures = [
  { name: 'Chain of Custody', desc: 'Track every hand-off from receiving to administration', icon: Lock },
  { name: 'Witness Verification', desc: 'Two-person verification for waste and administration', icon: CheckCircle },
  { name: 'Diversion Detection', desc: 'Pattern analysis to identify potential diversion', icon: AlertTriangle },
  { name: 'DEA Compliance', desc: 'Full audit trail for regulatory requirements', icon: Shield },
];

// Satellite locations
const satelliteTypes = [
  { type: 'Infusion Centers', count: 12, tech: 'RFID + Barcode' },
  { type: 'Blood Bank', count: 3, tech: 'Temperature + RFID' },
  { type: 'Radiology', count: 8, tech: 'Barcode' },
  { type: 'Lab', count: 6, tech: 'Barcode' },
  { type: 'Clinics', count: 24, tech: 'Mobile + PAR' },
  { type: 'Rehab', count: 4, tech: 'PAR Cart' },
];

// Technologies
const pharmaTech = [
  { name: 'ADM Integration', desc: 'Direct connection to all major ADM vendors', color: '#003B5C' },
  { name: 'Barcode Verification', desc: '5 rights checking at point of administration', color: '#2D9C4A' },
  { name: 'RFID Cabinets', desc: 'Controlled substance and high-value tracking', color: '#7C3AED' },
  { name: 'Temperature Monitoring', desc: 'Cold chain compliance for refrigerated meds', color: '#0077B6' },
  { name: 'Carousel Integration', desc: 'High-density storage picking', color: '#F59E0B' },
  { name: 'Robotics', desc: 'Automated dispensing and packaging', color: '#003B5C' },
];

export default function HospitalPharmacyHub() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen bg-slate-50">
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
              <div className="w-10 h-10 rounded-lg bg-[#7C3AED] flex items-center justify-center">
                <Pill size={22} className="text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-[#003B5C]">Hospital Pharmacy Operations</h1>
                <p className="text-sm text-slate-500">Agnostic Orchestration Layer</p>
              </div>
            </div>
            <div className="bg-purple-50 text-purple-700 px-3 py-1.5 rounded-lg text-sm font-medium">
              Works with any ADM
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
                      ? 'border-[#7C3AED] text-[#7C3AED]'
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
          {activeTab === 'overview' && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {/* ROI Metrics */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {roiMetrics.map((metric, index) => {
                  const MetricIcon = metric.icon;
                  return (
                    <motion.div
                      key={metric.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 text-center"
                    >
                      <div
                        className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3"
                        style={{ backgroundColor: `${metric.color}15` }}
                      >
                        <MetricIcon size={24} style={{ color: metric.color }} />
                      </div>
                      <p className="text-2xl font-bold" style={{ color: metric.color }}>{metric.value}</p>
                      <p className="text-sm text-slate-500">{metric.label}</p>
                    </motion.div>
                  );
                })}
              </div>

              {/* CPSC Model */}
              <div className="bg-gradient-to-r from-[#7C3AED] to-[#5b21b6] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-3">Centralized Pharmacy Service Center (CPSC)</h3>
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-white/10 rounded-lg p-4">
                    <p className="text-3xl font-bold">80-90%</p>
                    <p className="text-purple-200">At CPSC</p>
                    <p className="text-sm text-purple-100 mt-2">Purchasing, replenishment, repackaging, compounding, 340B</p>
                  </div>
                  <div className="bg-white/10 rounded-lg p-4">
                    <p className="text-3xl font-bold">10-20%</p>
                    <p className="text-purple-200">At Hospitals</p>
                    <p className="text-sm text-purple-100 mt-2">Dispensing, clinical pharmacy, patient care focus</p>
                  </div>
                </div>
              </div>

              {/* Competitive Differentiation */}
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h4 className="font-semibold text-[#003B5C] mb-4">Why Tecsys vs. BD / Omnicell / Trulla</h4>
                <div className="space-y-3">
                  {competitive.map((item, index) => (
                    <div key={index} className="grid grid-cols-2 gap-4">
                      <div className="flex items-center gap-2 bg-green-50 rounded-lg p-3">
                        <CheckCircle size={16} className="text-green-600 flex-shrink-0" />
                        <span className="text-sm text-green-800">{item.us}</span>
                      </div>
                      <div className="flex items-center gap-2 bg-red-50 rounded-lg p-3">
                        <AlertTriangle size={16} className="text-red-400 flex-shrink-0" />
                        <span className="text-sm text-red-700">{item.them}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'adm' && (
            <motion.div
              key="adm"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#7C3AED] to-[#5b21b6] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">One System, Any ADM</h3>
                <p className="text-purple-100">
                  Manage replenishment for all your ADMs from Tecsys - regardless of vendor.
                  Omnicell, BD Pyxis, Parata, ScriptPro - one workflow, one system.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {admVendors.map((vendor, index) => (
                  <motion.div
                    key={vendor.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white rounded-xl shadow-sm border border-slate-200 p-4"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-[#003B5C]">{vendor.name}</p>
                        <p className="text-sm text-slate-500">{vendor.items}</p>
                      </div>
                      <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700">
                        {vendor.status}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h4 className="font-semibold text-[#003B5C] mb-4">Replenishment Workflow</h4>
                <div className="flex items-center justify-between">
                  {['ADM Signals Low', 'Order Generated', 'Pick in Pharmacy', 'Verify & Deliver', 'ADM Restocked'].map((step, i) => (
                    <div key={step} className="flex items-center">
                      <div className="text-center">
                        <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center mx-auto mb-2">
                          <span className="font-bold text-[#7C3AED]">{i + 1}</span>
                        </div>
                        <p className="text-xs text-slate-600 max-w-[80px]">{step}</p>
                      </div>
                      {i < 4 && <div className="w-6 h-px bg-slate-300 mx-1" />}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === '340b' && (
            <motion.div
              key="340b"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#2D9C4A] to-[#1e7a35] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">Centralized 340B with GPO Prohibition</h3>
                <p className="text-green-100">
                  340B managed at CPSC level with TPA integration for central split purchasing.
                  Automatic GPO prohibition accumulator. EDI 850/855 split PO workflow.
                </p>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h4 className="font-semibold text-[#003B5C] mb-4">Central Split Workflow</h4>
                <div className="flex items-center justify-between">
                  {workflow340b.map((step, i) => (
                    <div key={step.step} className="flex items-center">
                      <div className="text-center">
                        <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-2">
                          <CheckCircle size={24} className="text-[#2D9C4A]" />
                        </div>
                        <p className="text-sm font-medium text-[#003B5C]">{step.step}</p>
                        <p className="text-xs text-slate-500 max-w-[100px]">{step.desc}</p>
                      </div>
                      {i < workflow340b.length - 1 && <div className="w-6 h-px bg-slate-300 mx-1" />}
                    </div>
                  ))}
                </div>
              </div>

              {/* TPA Partners */}
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h4 className="font-semibold text-[#003B5C] mb-4">TPA & DSCSA Partners</h4>
                <div className="grid grid-cols-4 gap-3">
                  {tpaPartners.map((partner) => (
                    <div key={partner.name} className="text-center p-3 bg-slate-50 rounded-lg">
                      <p className="font-medium text-[#2D9C4A]">{partner.name}</p>
                      <p className="text-xs text-slate-500">{partner.type}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4">
                {[
                  { label: 'GPO Prohibition', value: 'Auto-tracked' },
                  { label: 'Central Split', value: 'EDI 850/855' },
                  { label: 'Shrinkage', value: '5%' },
                  { label: 'Audit Trail', value: '100%' },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 text-center">
                    <p className="text-xl font-bold text-[#2D9C4A]">{stat.value}</p>
                    <p className="text-sm text-slate-500">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'controlled' && (
            <motion.div
              key="controlled"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#003B5C] to-[#003B5C] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">Controlled Substance Management</h3>
                <p className="text-red-100">
                  Full chain of custody from receiving to administration.
                  Diversion detection. DEA-compliant audit trails.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {controlledFeatures.map((feature, index) => {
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

          {activeTab === 'satellites' && (
            <motion.div
              key="satellites"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#003B5C] to-[#0077B6] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">POU Everywhere</h3>
                <p className="text-blue-100">
                  Point-of-use tracking in every pharmacy touchpoint.
                  Satellites, infusion, blood bank, radiology, lab, clinics, rehab.
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {satelliteTypes.map((sat, index) => (
                  <motion.div
                    key={sat.type}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white rounded-xl shadow-sm border border-slate-200 p-4"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-semibold text-[#003B5C]">{sat.type}</p>
                      <span className="text-lg font-bold text-[#003B5C]">{sat.count}</span>
                    </div>
                    <p className="text-xs text-slate-500">{sat.tech}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'technology' && (
            <motion.div
              key="technology"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#003B5C] to-[#003B5C] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">Hardware Agnostic Orchestration</h3>
                <p className="text-blue-100">
                  Works with whatever you have. ADMs, carousels, robotics, RFID.
                  One orchestration layer above everything.
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {pharmaTech.map((tech, index) => (
                  <motion.div
                    key={tech.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white rounded-xl shadow-sm border border-slate-200 p-4"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center"
                        style={{ backgroundColor: `${tech.color}15` }}
                      >
                        <Zap size={20} style={{ color: tech.color }} />
                      </div>
                      <p className="font-semibold text-[#003B5C]">{tech.name}</p>
                    </div>
                    <p className="text-sm text-slate-600">{tech.desc}</p>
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
