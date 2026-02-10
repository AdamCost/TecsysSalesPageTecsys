import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Activity,
  Radio,
  Clock,
  DollarSign,
  Package,
  AlertTriangle,
  CheckCircle,
  Scan,
  FileCheck,
  Heart,
  Zap,
  TrendingDown,
  Shield,
  BarChart3,
  RefreshCw,
} from 'lucide-react';

const tabs = [
  { id: 'high-value', label: 'High-Value Tracking', icon: Radio },
  { id: 'expiry', label: 'Expiry Management', icon: Clock },
  { id: 'case-costing', label: 'Case Costing', icon: DollarSign },
  { id: 'consignment', label: 'Consignment', icon: Package },
  { id: 'technology', label: 'Technologies', icon: Scan },
];

// High-value item categories
const highValueItems = [
  { category: 'Stents', avgCost: '$2,400', tracking: 'Lot/Serial/Expiry', icon: Heart },
  { category: 'Pacemakers', avgCost: '$8,500', tracking: 'UDI + Serial', icon: Zap },
  { category: 'ICDs', avgCost: '$25,000', tracking: 'Full traceability', icon: Activity },
  { category: 'Leads', avgCost: '$1,200', tracking: 'Lot/Serial', icon: Radio },
  { category: 'Catheters', avgCost: '$800', tracking: 'Lot/Expiry', icon: Activity },
  { category: 'Balloons', avgCost: '$600', tracking: 'Lot/Expiry', icon: Heart },
];

// Expiry management stats
const expiryStats = [
  { label: 'Items Expiring <30 days', value: '12', status: 'critical' },
  { label: 'Items Expiring 30-90 days', value: '47', status: 'warning' },
  { label: 'FEFO Compliance', value: '98.5%', status: 'good' },
  { label: 'Waste Reduction', value: '65%', status: 'good' },
];

// Consignment tracking
const consignmentVendors = [
  { vendor: 'Medtronic', items: 145, value: '$2.1M', status: 'active' },
  { vendor: 'Boston Scientific', items: 89, value: '$890K', status: 'active' },
  { vendor: 'Abbott', items: 67, value: '$1.4M', status: 'active' },
  { vendor: 'Edwards', items: 34, value: '$680K', status: 'active' },
];

// Technologies
const cathLabTech = [
  { name: 'RFID Smart Cabinet', desc: 'Auto-track on door open/close', useCase: 'High-value implants', color: '#2D9C4A' },
  { name: 'Touch Screen', desc: 'Point-of-use capture', useCase: 'Consumption tracking', color: '#003B5C' },
  { name: 'Barcode Scanning', desc: 'Item verification', useCase: 'All items', color: '#7C3AED' },
  { name: 'ESL+ Labels', desc: 'Electronic shelf labels with alerts', useCase: 'Expiry visibility', color: '#F59E0B' },
];

export default function CathLabOperationsHub() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('high-value');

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
              <div className="w-10 h-10 rounded-lg bg-[#003B5C] flex items-center justify-center">
                <Activity size={22} className="text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-[#003B5C]">Cath Lab / IR Operations</h1>
                <p className="text-sm text-slate-500">High-Value Device Management</p>
              </div>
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
          {activeTab === 'high-value' && (
            <motion.div
              key="high-value"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#003B5C] to-[#003B5C] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">Every Device Tracked</h3>
                <p className="text-red-100">
                  Full traceability on every high-value implant. Lot, serial, expiry, UDI.
                  Recall-ready in seconds, not hours.
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {highValueItems.map((item, index) => {
                  const ItemIcon = item.icon;
                  return (
                    <motion.div
                      key={item.category}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="bg-white rounded-xl shadow-sm border border-slate-200 p-4"
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
                          <ItemIcon size={20} className="text-[#003B5C]" />
                        </div>
                        <div>
                          <p className="font-semibold text-[#003B5C]">{item.category}</p>
                          <p className="text-sm text-[#003B5C] font-medium">{item.avgCost}</p>
                        </div>
                      </div>
                      <p className="text-xs text-slate-500">{item.tracking}</p>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {activeTab === 'expiry' && (
            <motion.div
              key="expiry"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#F59E0B] to-[#d97706] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">FEFO - First Expiry, First Out</h3>
                <p className="text-amber-100">
                  Real-time expiry tracking with automatic FEFO logic.
                  Alerts before products expire. Redistribute before waste.
                </p>
              </div>

              <div className="grid grid-cols-4 gap-4">
                {expiryStats.map((stat) => (
                  <div key={stat.label} className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 text-center">
                    <p className={`text-2xl font-bold ${
                      stat.status === 'critical' ? 'text-red-600' :
                      stat.status === 'warning' ? 'text-amber-600' : 'text-green-600'
                    }`}>{stat.value}</p>
                    <p className="text-sm text-slate-500">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h4 className="font-semibold text-[#003B5C] mb-4">Expiry Workflow</h4>
                <div className="flex items-center justify-between">
                  {['Track Expiry', 'Alert at Threshold', 'FEFO Picking', 'Redistribute', 'Reduce Waste'].map((step, i) => (
                    <div key={step} className="flex items-center">
                      <div className="text-center">
                        <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-2">
                          <span className="font-bold text-amber-600">{i + 1}</span>
                        </div>
                        <p className="text-xs text-slate-600">{step}</p>
                      </div>
                      {i < 4 && <div className="w-8 h-px bg-slate-300 mx-2" />}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'case-costing' && (
            <motion.div
              key="case-costing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#003B5C] to-[#0077B6] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">Accurate Case Costing Without Clinical Burden</h3>
                <p className="text-blue-100">
                  RFID smart cabinets and barcode scanning capture consumption automatically.
                  Case costs calculated from actual data, not estimates.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: 'Avg Case Cost Visibility', value: '100%' },
                  { label: 'Charge Capture Rate', value: '99.8%' },
                  { label: 'Manual Entry', value: 'Zero' },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 text-center">
                    <p className="text-2xl font-bold text-[#003B5C]">{stat.value}</p>
                    <p className="text-sm text-slate-500">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'consignment' && (
            <motion.div
              key="consignment"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#7C3AED] to-[#5b21b6] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">Vendor-Owned Inventory, Your Visibility</h3>
                <p className="text-purple-100">
                  Track consignment inventory seamlessly. Know what's on your shelves,
                  who owns it, and when it's used - all in one system.
                </p>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-slate-200">
                <div className="px-4 py-3 border-b border-slate-200">
                  <h4 className="font-semibold text-[#003B5C]">Consignment Partners</h4>
                </div>
                <div className="divide-y divide-slate-100">
                  {consignmentVendors.map((vendor) => (
                    <div key={vendor.vendor} className="px-4 py-3 flex items-center justify-between">
                      <div>
                        <p className="font-medium text-[#003B5C]">{vendor.vendor}</p>
                        <p className="text-sm text-slate-500">{vendor.items} items on consignment</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-[#7C3AED]">{vendor.value}</p>
                        <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700">
                          {vendor.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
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
                <h3 className="text-lg font-bold mb-2">Purpose-Built for High-Value Environments</h3>
                <p className="text-blue-100">
                  RFID smart cabinets for automatic tracking. Touch screens for quick capture.
                  ESL labels for expiry visibility.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {cathLabTech.map((tech, index) => (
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
                        <Radio size={20} style={{ color: tech.color }} />
                      </div>
                      <p className="font-semibold text-[#003B5C]">{tech.name}</p>
                    </div>
                    <p className="text-sm text-slate-600 mb-2">{tech.desc}</p>
                    <span className="text-xs px-2 py-1 rounded-full bg-slate-100 text-slate-600">
                      {tech.useCase}
                    </span>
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
