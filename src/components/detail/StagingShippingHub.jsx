import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  PackageCheck,
  Truck,
  Route,
  Timer,
  BarChart3,
  Layers,
  Target,
  Boxes,
  Scale,
  Clock,
  DollarSign,
  TrendingDown,
  Users,
  Zap,
} from 'lucide-react';
import TecsysPositioning from '../shared/TecsysPositioning';

const accentColor = '#0077B6';

const roiMetrics = [
  { label: 'Freight Cost Reduction', value: '15-25%', icon: TrendingDown, color: '#2D9C4A' },
  { label: 'Labor Utilization', value: '+20-30%', icon: Users, color: '#0077B6' },
  { label: 'Shipping Accuracy', value: '99.8%', icon: Target, color: '#7C3AED' },
  { label: 'Dock Throughput', value: '+40%', icon: BarChart3, color: '#F59E0B' },
];

const tabs = [
  { id: 'what-we-do', label: 'What We Do', icon: Layers },
  { id: 'workflow', label: 'Workflow', icon: Route },
  { id: 'capabilities', label: 'Capabilities', icon: PackageCheck },
];

const workflowSteps = [
  { step: 'Order Pool', desc: 'Consolidate orders across facilities', icon: Boxes },
  { step: 'Wave Planning', desc: 'Optimize pick sequences', icon: BarChart3 },
  { step: 'Pick/Pack', desc: 'Efficient picking & packing', icon: PackageCheck },
  { step: 'Carrier Select', desc: 'Multi-carrier rate shopping', icon: Scale },
  { step: 'Ship/Track', desc: 'Real-time tracking', icon: Truck },
];

const capabilities = [
  {
    name: 'Parcel Optimization',
    desc: 'Cartonization algorithms find the optimal box size, reducing dimensional weight charges and material waste.',
    icon: Boxes,
    color: '#0077B6',
  },
  {
    name: 'Multi-Carrier Integration',
    desc: 'Rate shop across UPS, FedEx, USPS, regional carriers. Auto-select best rate for service level.',
    icon: Truck,
    color: '#2D9C4A',
  },
  {
    name: 'Real-Time Tracking',
    desc: 'Unified tracking dashboard across all carriers. Proactive exception alerts for delayed shipments.',
    icon: Route,
    color: '#7C3AED',
  },
  {
    name: 'Dock Scheduling',
    desc: 'Appointment scheduling for inbound and outbound. Eliminate dock congestion and driver wait times.',
    icon: Clock,
    color: '#F59E0B',
  },
  {
    name: 'Wave-Based Picking',
    desc: 'Group orders by carrier cutoff, zone, or priority. Maximize labor utilization with balanced waves.',
    icon: Timer,
    color: '#003B5C',
  },
  {
    name: 'Delivery Confirmation',
    desc: 'Proof of delivery with signature capture. Automated receiving confirmation at destination.',
    icon: PackageCheck,
    color: '#0077B6',
  },
];

const valueProps = [
  { title: 'Consolidated Shipments', desc: 'Reduce freight costs 15-25% by consolidating orders across facilities into fewer shipments' },
  { title: 'Wave-Based Picking', desc: 'Optimize labor utilization by grouping picks into balanced waves based on carrier cutoffs' },
  { title: 'Multi-Carrier Rate Shopping', desc: 'Automatically find the best rate across carriers for each shipment\'s service requirements' },
  { title: 'Real-Time Tracking', desc: 'Unified tracking across all carriers with proactive exception alerts and delivery confirmation' },
  { title: 'Dock Scheduling', desc: 'Eliminate congestion with appointment scheduling for inbound and outbound shipments' },
];

export default function StagingShippingHub() {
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
              <div className="w-10 h-10 rounded-lg bg-[#0077B6] flex items-center justify-center">
                <Truck size={22} className="text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-[#003B5C]">Staging & Shipping Operations</h1>
                <p className="text-sm text-slate-500">Order Consolidation to Final Mile</p>
              </div>
            </div>
            <div className="bg-blue-50 text-blue-700 px-3 py-1.5 rounded-lg text-sm font-medium">
              Multi-Carrier Integration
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
                      ? `border-[${accentColor}] text-[${accentColor}]`
                      : 'border-transparent text-slate-500 hover:text-slate-700'
                  }`}
                  style={activeTab === tab.id ? { borderColor: accentColor, color: accentColor } : {}}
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
              <TecsysPositioning areaId="staging-shipping" />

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

              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h4 className="font-semibold text-[#003B5C] mb-4">Key Value Propositions</h4>
                <div className="space-y-3">
                  {valueProps.map((prop, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
                      <div className="w-8 h-8 rounded-lg bg-[#0077B6] flex items-center justify-center flex-shrink-0">
                        <DollarSign size={16} className="text-white" />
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

          {activeTab === 'workflow' && (
            <motion.div
              key="workflow"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#0077B6] to-[#005a8c] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">End-to-End Shipping Workflow</h3>
                <p className="text-blue-100">
                  From order consolidation through final mile delivery. Optimize every step of the outbound process.
                </p>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h4 className="font-semibold text-[#003B5C] mb-6">Shipping Workflow</h4>
                <div className="flex items-center justify-between">
                  {workflowSteps.map((step, i) => {
                    const StepIcon = step.icon;
                    return (
                      <div key={step.step} className="flex items-center">
                        <div className="text-center">
                          <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-2">
                            <StepIcon size={24} className="text-[#0077B6]" />
                          </div>
                          <p className="text-sm font-medium text-[#003B5C]">{step.step}</p>
                          <p className="text-xs text-slate-500 max-w-[100px]">{step.desc}</p>
                        </div>
                        {i < workflowSteps.length - 1 && <div className="w-8 h-px bg-slate-300 mx-2" />}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
                  <h4 className="font-semibold text-[#003B5C] mb-3">Wave Planning Benefits</h4>
                  <ul className="space-y-2 text-sm text-slate-600">
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#0077B6]" />
                      Group orders by carrier cutoff times
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#0077B6]" />
                      Balance workload across shifts
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#0077B6]" />
                      Prioritize urgent/stat orders
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#0077B6]" />
                      Optimize travel paths in warehouse
                    </li>
                  </ul>
                </div>
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
                  <h4 className="font-semibold text-[#003B5C] mb-3">Carrier Selection Logic</h4>
                  <ul className="space-y-2 text-sm text-slate-600">
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#2D9C4A]" />
                      Rate shop across all carriers
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#2D9C4A]" />
                      Match service level requirements
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#2D9C4A]" />
                      Consider delivery zone performance
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#2D9C4A]" />
                      Apply business rules and preferences
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'capabilities' && (
            <motion.div
              key="capabilities"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#003B5C] to-[#0077B6] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">Shipping Capabilities</h3>
                <p className="text-blue-100">
                  Complete outbound logistics management from parcel optimization to delivery confirmation.
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {capabilities.map((cap, index) => {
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
                  { label: 'Carriers Supported', value: '50+' },
                  { label: 'Daily Shipments', value: '10K+' },
                  { label: 'On-Time Delivery', value: '98.5%' },
                  { label: 'Cost Savings', value: '15-25%' },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 text-center">
                    <p className="text-xl font-bold text-[#0077B6]">{stat.value}</p>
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
