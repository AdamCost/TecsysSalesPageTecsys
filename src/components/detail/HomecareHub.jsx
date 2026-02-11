import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Home,
  Heart,
  Package,
  MapPin,
  RefreshCw,
  UserCheck,
  Layers,
  Truck,
  ClipboardCheck,
  Calendar,
  FileCheck,
  Wrench,
  Clock,
  Users,
  Target,
  TrendingUp,
} from 'lucide-react';
import TecsysPositioning from '../shared/TecsysPositioning';

const accentColor = '#2D9C4A';

const roiMetrics = [
  { label: 'Delivery Efficiency', value: '+35%', icon: Truck, color: '#2D9C4A' },
  { label: 'Patient Satisfaction', value: '95%', icon: Heart, color: '#7C3AED' },
  { label: 'DME Utilization', value: '+25%', icon: TrendingUp, color: '#0077B6' },
  { label: 'Replenishment Accuracy', value: '99.5%', icon: Target, color: '#F59E0B' },
];

const tabs = [
  { id: 'what-we-do', label: 'What We Do', icon: Layers },
  { id: 'patient-journey', label: 'Patient Journey', icon: Heart },
  { id: 'dme', label: 'DME Management', icon: Wrench },
];

const patientJourneySteps = [
  { step: 'Patient Order', desc: 'Order from EMR or physician', icon: ClipboardCheck },
  { step: 'Kit Assembly', desc: 'Patient-specific kitting', icon: Package },
  { step: 'Route Optimize', desc: 'Efficient delivery routes', icon: MapPin },
  { step: 'Delivery', desc: 'Patient-centric scheduling', icon: Truck },
  { step: 'Confirmation', desc: 'Signature & verification', icon: UserCheck },
  { step: 'Replenishment', desc: 'Auto-reorder triggers', icon: RefreshCw },
];

const dmeCapabilities = [
  {
    name: 'Equipment Tracking',
    desc: 'Track DME from acquisition through patient return. Know where every asset is at all times.',
    icon: MapPin,
    color: '#2D9C4A',
  },
  {
    name: 'Maintenance Schedules',
    desc: 'Automated PM scheduling and compliance tracking. Never miss a required maintenance window.',
    icon: Calendar,
    color: '#0077B6',
  },
  {
    name: 'Patient Assignments',
    desc: 'Track which equipment is assigned to which patient. Manage loan agreements and returns.',
    icon: Users,
    color: '#7C3AED',
  },
  {
    name: 'Utilization Analytics',
    desc: 'Understand equipment utilization rates. Identify underutilized assets for redeployment.',
    icon: TrendingUp,
    color: '#F59E0B',
  },
  {
    name: 'Return Processing',
    desc: 'Streamlined return workflow with inspection, cleaning, and refurbishment tracking.',
    icon: RefreshCw,
    color: '#003B5C',
  },
  {
    name: 'Rental vs. Own',
    desc: 'Analytics to support rent vs. buy decisions based on utilization and total cost.',
    icon: FileCheck,
    color: '#2D9C4A',
  },
];

const valueProps = [
  { title: 'Patient-Centric Delivery', desc: 'Schedule deliveries around patient availability, not warehouse convenience' },
  { title: 'DME Lifecycle Tracking', desc: 'Track equipment from acquisition through patient return with full chain of custody' },
  { title: 'Automated Replenishment', desc: 'Trigger reorders automatically based on patient consumption patterns' },
  { title: 'Proof of Delivery', desc: 'Capture patient signatures electronically with delivery confirmation' },
  { title: 'EMR Integration', desc: 'Connect with home health EMR systems for seamless order flow' },
];

export default function HomecareHub() {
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
              <div className="w-10 h-10 rounded-lg bg-[#2D9C4A] flex items-center justify-center">
                <Home size={22} className="text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-[#003B5C]">Homecare & DME Operations</h1>
                <p className="text-sm text-slate-500">Patient-Centric Home Delivery</p>
              </div>
            </div>
            <div className="bg-green-50 text-green-700 px-3 py-1.5 rounded-lg text-sm font-medium">
              Patient-First Scheduling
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
          {activeTab === 'what-we-do' && (
            <motion.div
              key="what-we-do"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <TecsysPositioning areaId="homecare" />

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
                      <div className="w-8 h-8 rounded-lg bg-[#2D9C4A] flex items-center justify-center flex-shrink-0">
                        <Heart size={16} className="text-white" />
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

          {activeTab === 'patient-journey' && (
            <motion.div
              key="patient-journey"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#2D9C4A] to-[#1e7a35] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">Patient-Centric Home Delivery</h3>
                <p className="text-green-100">
                  Every touchpoint designed around patient needs - not warehouse operations.
                  From order to replenishment, the patient comes first.
                </p>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h4 className="font-semibold text-[#003B5C] mb-6">Patient Journey</h4>
                <div className="flex items-center justify-between">
                  {patientJourneySteps.map((step, i) => {
                    const StepIcon = step.icon;
                    return (
                      <div key={step.step} className="flex items-center">
                        <div className="text-center">
                          <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-2">
                            <StepIcon size={24} className="text-[#2D9C4A]" />
                          </div>
                          <p className="text-sm font-medium text-[#003B5C]">{step.step}</p>
                          <p className="text-xs text-slate-500 max-w-[80px]">{step.desc}</p>
                        </div>
                        {i < patientJourneySteps.length - 1 && <div className="w-4 h-px bg-slate-300 mx-1" />}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
                  <h4 className="font-semibold text-[#003B5C] mb-3">Delivery Scheduling</h4>
                  <ul className="space-y-2 text-sm text-slate-600">
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#2D9C4A]" />
                      Patient-preferred time windows
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#2D9C4A]" />
                      Caregiver notification options
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#2D9C4A]" />
                      Rescheduling self-service
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#2D9C4A]" />
                      Route optimization for efficiency
                    </li>
                  </ul>
                </div>
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
                  <h4 className="font-semibold text-[#003B5C] mb-3">Replenishment Triggers</h4>
                  <ul className="space-y-2 text-sm text-slate-600">
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#0077B6]" />
                      Consumption-based auto-reorder
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#0077B6]" />
                      Scheduled recurring deliveries
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#0077B6]" />
                      Patient-initiated requests
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#0077B6]" />
                      Clinical protocol triggers
                    </li>
                  </ul>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4">
                {[
                  { label: 'On-Time Delivery', value: '97%' },
                  { label: 'First-Attempt Success', value: '94%' },
                  { label: 'Patient NPS', value: '+65' },
                  { label: 'Missed Deliveries', value: '-40%' },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 text-center">
                    <p className="text-xl font-bold text-[#2D9C4A]">{stat.value}</p>
                    <p className="text-sm text-slate-500">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'dme' && (
            <motion.div
              key="dme"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#003B5C] to-[#0077B6] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">Durable Medical Equipment Management</h3>
                <p className="text-blue-100">
                  Full lifecycle tracking for wheelchairs, hospital beds, oxygen concentrators, and more.
                  From acquisition to patient return.
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {dmeCapabilities.map((cap, index) => {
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
                <h4 className="font-semibold text-[#003B5C] mb-4">DME Lifecycle Flow</h4>
                <div className="flex items-center justify-between">
                  {['Acquire', 'Deploy to Patient', 'Monitor Usage', 'Schedule PM', 'Return & Refurb', 'Redeploy'].map((step, i) => (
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
                  { label: 'Asset Visibility', value: '100%' },
                  { label: 'PM Compliance', value: '99%' },
                  { label: 'Utilization Rate', value: '78%' },
                  { label: 'Return Processing', value: '48hrs' },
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
