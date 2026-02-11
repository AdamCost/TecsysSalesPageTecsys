import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Boxes,
  UtensilsCrossed,
  FileText,
  Wrench,
  Building2,
  Layers,
  Target,
  TrendingDown,
  Users,
  BarChart3,
  Clock,
  CheckCircle,
  Calendar,
  Archive,
  Trash2,
  Settings,
  Activity,
} from 'lucide-react';
import TecsysPositioning from '../shared/TecsysPositioning';

const accentColor = '#7C3AED';

const roiMetrics = [
  { label: 'Inventory Reduction', value: '20-30%', icon: TrendingDown, color: '#2D9C4A' },
  { label: 'Equipment Uptime', value: '99.2%', icon: Activity, color: '#7C3AED' },
  { label: 'Tray Accuracy', value: '99.8%', icon: Target, color: '#0077B6' },
  { label: 'Retrieval SLA', value: '<2hrs', icon: Clock, color: '#F59E0B' },
];

const tabs = [
  { id: 'what-we-do', label: 'What We Do', icon: Layers },
  { id: 'food', label: 'Food Services', icon: UtensilsCrossed },
  { id: 'documents', label: 'Document Mgmt', icon: FileText },
  { id: 'equipment', label: 'Equipment', icon: Wrench },
];

const foodCapabilities = [
  {
    name: 'Tray Assembly Accuracy',
    desc: 'Barcode verification ensures correct items for patient dietary requirements and allergies.',
    icon: CheckCircle,
    color: '#2D9C4A',
  },
  {
    name: 'Dietary Compliance',
    desc: 'Track and enforce dietary restrictions. Flag conflicts with patient profiles automatically.',
    icon: Target,
    color: '#7C3AED',
  },
  {
    name: 'Inventory-to-Menu',
    desc: 'Connect food inventory to menu planning. Auto-adjust menus based on available ingredients.',
    icon: BarChart3,
    color: '#0077B6',
  },
  {
    name: 'Waste Reduction',
    desc: 'Track food waste by category and source. Identify opportunities to reduce overproduction.',
    icon: TrendingDown,
    color: '#F59E0B',
  },
];

const documentCapabilities = [
  {
    name: 'Chart Location Tracking',
    desc: 'Know exactly where every physical chart is at all times. Eliminate search time.',
    icon: FileText,
    color: '#0077B6',
  },
  {
    name: 'Storage Box Management',
    desc: 'Track retention schedules by box. Manage off-site storage locations and retrievals.',
    icon: Archive,
    color: '#7C3AED',
  },
  {
    name: 'Retrieval SLAs',
    desc: 'Define and track retrieval SLAs. Prioritize urgent requests automatically.',
    icon: Clock,
    color: '#2D9C4A',
  },
  {
    name: 'Destruction Scheduling',
    desc: 'Automated destruction scheduling based on retention policies. Full audit trail.',
    icon: Trash2,
    color: '#F59E0B',
  },
];

const equipmentCapabilities = [
  {
    name: 'Asset Lifecycle Tracking',
    desc: 'Track biomedical equipment from acquisition through disposal. Full history at your fingertips.',
    icon: Settings,
    color: '#003B5C',
  },
  {
    name: 'PM Scheduling Integration',
    desc: 'Connect to CMMS for preventive maintenance scheduling. Never miss a required service.',
    icon: Calendar,
    color: '#2D9C4A',
  },
  {
    name: 'Utilization Analytics',
    desc: 'Understand equipment usage patterns. Identify underutilized assets for redeployment.',
    icon: BarChart3,
    color: '#7C3AED',
  },
  {
    name: 'Rental vs. Own Decisions',
    desc: 'Data-driven analysis to support rent vs. buy decisions based on utilization and cost.',
    icon: Activity,
    color: '#0077B6',
  },
];

const valueProps = [
  { title: 'Unified Non-Clinical Inventory', desc: 'Single system for food, documents, and equipment - no more silos' },
  { title: 'Equipment Lifecycle Management', desc: 'Track biomedical assets from acquisition through disposal with full audit trail' },
  { title: 'Food Service Excellence', desc: 'Tray accuracy and dietary compliance tracking reduces errors and improves satisfaction' },
  { title: 'Document Compliance', desc: 'Retention scheduling and destruction tracking for regulatory compliance' },
  { title: 'Cross-Department Visibility', desc: 'Analytics and reporting across all ancillary services in one dashboard' },
];

export default function AncillaryServicesHub() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('what-we-do');

  return (
    <div className="min-h-screen bg-slate-50">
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
              <div className="w-10 h-10 rounded-lg bg-[#7C3AED] flex items-center justify-center">
                <Boxes size={22} className="text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-[#003B5C]">Ancillary Services Operations</h1>
                <p className="text-sm text-slate-500">Food, Documents & Equipment</p>
              </div>
            </div>
            <div className="bg-purple-50 text-purple-700 px-3 py-1.5 rounded-lg text-sm font-medium">
              Unified Non-Clinical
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
          {activeTab === 'what-we-do' && (
            <motion.div
              key="what-we-do"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <TecsysPositioning areaId="ancillary-services" />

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

              {/* Service Lines Overview */}
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-5 text-white">
                  <UtensilsCrossed size={28} className="mb-3" />
                  <h4 className="font-bold mb-1">Food Services</h4>
                  <p className="text-sm text-orange-100">Tray tracking, dietary compliance, waste reduction</p>
                </div>
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-5 text-white">
                  <FileText size={28} className="mb-3" />
                  <h4 className="font-bold mb-1">Document Management</h4>
                  <p className="text-sm text-blue-100">Chart tracking, storage, retention, destruction</p>
                </div>
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-5 text-white">
                  <Wrench size={28} className="mb-3" />
                  <h4 className="font-bold mb-1">Equipment</h4>
                  <p className="text-sm text-purple-100">Biomedical lifecycle, PM, utilization</p>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h4 className="font-semibold text-[#003B5C] mb-4">Key Value Propositions</h4>
                <div className="space-y-3">
                  {valueProps.map((prop, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
                      <div className="w-8 h-8 rounded-lg bg-[#7C3AED] flex items-center justify-center flex-shrink-0">
                        <Boxes size={16} className="text-white" />
                      </div>
                      <div>
                        <p className="font-medium text-[#003B5C]">{prop.title}</p>
                        <p className="text-sm text-slate-600">{prop.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'food' && (
            <motion.div
              key="food"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">Food Services Management</h3>
                <p className="text-orange-100">
                  Tray assembly accuracy, dietary compliance tracking, and waste reduction.
                  Connect inventory to menu planning.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {foodCapabilities.map((cap, index) => {
                  const CapIcon = cap.icon;
                  return (
                    <motion.div
                      key={cap.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="bg-white rounded-xl shadow-sm border border-slate-200 p-4"
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center"
                          style={{ backgroundColor: `${cap.color}15` }}
                        >
                          <CapIcon size={20} style={{ color: cap.color }} />
                        </div>
                        <p className="font-semibold text-[#003B5C]">{cap.name}</p>
                      </div>
                      <p className="text-sm text-slate-600">{cap.desc}</p>
                    </motion.div>
                  );
                })}
              </div>

              <div className="grid grid-cols-4 gap-4">
                {[
                  { label: 'Tray Accuracy', value: '99.8%' },
                  { label: 'Dietary Errors', value: '-95%' },
                  { label: 'Food Waste', value: '-20%' },
                  { label: 'Patient Satisfaction', value: '+15%' },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 text-center">
                    <p className="text-xl font-bold text-orange-500">{stat.value}</p>
                    <p className="text-sm text-slate-500">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'documents' && (
            <motion.div
              key="documents"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#0077B6] to-[#005a8c] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">Document & Records Management</h3>
                <p className="text-blue-100">
                  Chart location tracking, storage box management, retrieval SLAs, and compliant destruction scheduling.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {documentCapabilities.map((cap, index) => {
                  const CapIcon = cap.icon;
                  return (
                    <motion.div
                      key={cap.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="bg-white rounded-xl shadow-sm border border-slate-200 p-4"
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center"
                          style={{ backgroundColor: `${cap.color}15` }}
                        >
                          <CapIcon size={20} style={{ color: cap.color }} />
                        </div>
                        <p className="font-semibold text-[#003B5C]">{cap.name}</p>
                      </div>
                      <p className="text-sm text-slate-600">{cap.desc}</p>
                    </motion.div>
                  );
                })}
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h4 className="font-semibold text-[#003B5C] mb-4">Document Lifecycle</h4>
                <div className="flex items-center justify-between">
                  {['Create/Receive', 'Active Use', 'Archive', 'Off-Site Storage', 'Retention Period', 'Destruction'].map((step, i) => (
                    <div key={step} className="flex items-center">
                      <div className="text-center">
                        <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-2">
                          <span className="font-bold text-[#0077B6]">{i + 1}</span>
                        </div>
                        <p className="text-xs text-slate-600 max-w-[70px]">{step}</p>
                      </div>
                      {i < 5 && <div className="w-4 h-px bg-slate-300 mx-1" />}
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4">
                {[
                  { label: 'Retrieval SLA', value: '<2hrs' },
                  { label: 'Location Accuracy', value: '99.9%' },
                  { label: 'Compliance Rate', value: '100%' },
                  { label: 'Search Time', value: '-80%' },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 text-center">
                    <p className="text-xl font-bold text-[#0077B6]">{stat.value}</p>
                    <p className="text-sm text-slate-500">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'equipment' && (
            <motion.div
              key="equipment"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#7C3AED] to-[#5b21b6] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">Biomedical Equipment Management</h3>
                <p className="text-purple-100">
                  Asset lifecycle tracking, preventive maintenance scheduling, utilization analytics,
                  and rent vs. own decision support.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {equipmentCapabilities.map((cap, index) => {
                  const CapIcon = cap.icon;
                  return (
                    <motion.div
                      key={cap.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="bg-white rounded-xl shadow-sm border border-slate-200 p-4"
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center"
                          style={{ backgroundColor: `${cap.color}15` }}
                        >
                          <CapIcon size={20} style={{ color: cap.color }} />
                        </div>
                        <p className="font-semibold text-[#003B5C]">{cap.name}</p>
                      </div>
                      <p className="text-sm text-slate-600">{cap.desc}</p>
                    </motion.div>
                  );
                })}
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h4 className="font-semibold text-[#003B5C] mb-4">Equipment Lifecycle</h4>
                <div className="flex items-center justify-between">
                  {['Acquire', 'Commission', 'Deploy', 'Monitor', 'Maintain', 'Dispose'].map((step, i) => (
                    <div key={step} className="flex items-center">
                      <div className="text-center">
                        <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center mx-auto mb-2">
                          <span className="font-bold text-[#7C3AED]">{i + 1}</span>
                        </div>
                        <p className="text-xs text-slate-600 max-w-[70px]">{step}</p>
                      </div>
                      {i < 5 && <div className="w-4 h-px bg-slate-300 mx-1" />}
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4">
                {[
                  { label: 'Equipment Uptime', value: '99.2%' },
                  { label: 'PM Compliance', value: '98%' },
                  { label: 'Utilization Rate', value: '72%' },
                  { label: 'Cost Avoidance', value: '$1.2M' },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 text-center">
                    <p className="text-xl font-bold text-[#7C3AED]">{stat.value}</p>
                    <p className="text-sm text-slate-500">{stat.label}</p>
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
