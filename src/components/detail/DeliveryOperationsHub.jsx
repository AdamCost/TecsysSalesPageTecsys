import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Truck,
  MapPin,
  Home,
  Package,
  Clock,
  Route,
  CheckCircle,
  Layers,
  Warehouse,
  ClipboardCheck,
  Thermometer,
  Mail,
  Shirt,
  UtensilsCrossed,
  Microscope,
  Bed,
  DollarSign,
  Timer,
  Fuel,
  Users,
} from 'lucide-react';
import TecsysPositioning from '../shared/TecsysPositioning';

const tabs = [
  { id: 'overview', label: 'What We Do', icon: Layers },
  { id: 'staging', label: 'Staging & Loading', icon: Warehouse },
  { id: 'routing', label: 'Route Optimization', icon: Route },
  { id: 'ancillary', label: 'Ancillary Services', icon: Mail },
  { id: 'home', label: 'Home Delivery', icon: Home },
  { id: 'value', label: 'Value Drivers', icon: DollarSign },
];

// Staging workflow steps
const stagingSteps = [
  {
    step: 'Wave Planning',
    icon: ClipboardCheck,
    desc: 'Group orders by route, priority, and delivery window',
    detail: 'System creates waves based on cut-off times and route assignments'
  },
  {
    step: 'Pick & Pack',
    icon: Package,
    desc: 'Orders picked from warehouse, packed for delivery',
    detail: 'Barcode verification ensures right products for right destination'
  },
  {
    step: 'Stage by Route',
    icon: Warehouse,
    desc: 'Organize shipments in staging lanes by route',
    detail: 'Visual staging boards show what goes on each truck'
  },
  {
    step: 'Load Verification',
    icon: CheckCircle,
    desc: 'Scan-verified loading confirms everything on truck',
    detail: 'Nothing leaves without verification - catch errors before they roll'
  },
  {
    step: 'Dispatch',
    icon: Truck,
    desc: 'Driver gets optimized route on mobile device',
    detail: 'Turn-by-turn with time windows and special instructions'
  },
];

// Ancillary services - the "everything else"
const ancillaryServices = [
  {
    name: 'Interoffice Mail',
    icon: Mail,
    desc: 'Campus mail, documents, specimens between facilities',
    why: 'Often 20-30% of fleet activity - track it or lose it'
  },
  {
    name: 'Linen & Laundry',
    icon: Shirt,
    desc: 'Clean linen delivery, soiled pickup schedules',
    why: 'Coordinate with EVS - right linen at right time'
  },
  {
    name: 'Food Service',
    icon: UtensilsCrossed,
    desc: 'Cafeteria supplies, patient meal support',
    why: 'Temperature-sensitive, time-critical deliveries'
  },
  {
    name: 'Lab Specimens',
    icon: Microscope,
    desc: 'STAT specimens, routine lab pickups',
    why: 'Chain of custody, temperature monitoring, priority routing'
  },
  {
    name: 'Equipment Transport',
    icon: Bed,
    desc: 'Beds, pumps, wheelchairs between facilities',
    why: 'Know where equipment is, reduce rental costs'
  },
  {
    name: 'Biomed & IT',
    icon: Package,
    desc: 'Device repairs, IT equipment moves',
    why: 'Track high-value assets in transit'
  },
  {
    name: 'Home Health Supplies',
    icon: Home,
    desc: 'Wound care, ostomy, diabetic supplies for home patients',
    why: 'Growing homecare population needs reliable supply delivery'
  },
];

// Home delivery programs
const homePrograms = [
  {
    name: 'Hospital at Home',
    desc: 'Full care kits for acute care at home programs',
    value: 'Reduce readmissions, extend hospital capacity without beds'
  },
  {
    name: 'DME Delivery',
    desc: 'Walkers, oxygen, hospital beds to patient homes',
    value: 'Faster discharge when equipment arrives same-day'
  },
  {
    name: 'Pharmacy to Home',
    desc: 'Discharge prescriptions, specialty meds, refills',
    value: 'Medication adherence, reduced ER visits'
  },
  {
    name: 'Infusion Supplies',
    desc: 'Home infusion therapy supplies and equipment',
    value: 'Outpatient infusion saves $1000s per treatment'
  },
];

// Value drivers with real outcomes
const valueDrivers = [
  {
    metric: '3-7%',
    label: 'Fleet Cost Reduction',
    icon: DollarSign,
    how: 'Route optimization, load consolidation, reduced empty miles'
  },
  {
    metric: '25%',
    label: 'Fewer Miles Driven',
    icon: Fuel,
    how: 'Multi-stop optimization eliminates redundant trips'
  },
  {
    metric: '15-20%',
    label: 'Driver Productivity',
    icon: Users,
    how: 'More stops per route, less windshield time'
  },
  {
    metric: '98%+',
    label: 'On-Time Delivery',
    icon: Timer,
    how: 'Time window compliance with dynamic rerouting'
  },
  {
    metric: '100%',
    label: 'POD Capture',
    icon: CheckCircle,
    how: 'Electronic signature, photo, GPS timestamp on every delivery'
  },
  {
    metric: '↓ 50%',
    label: 'Delivery Complaints',
    icon: MapPin,
    how: 'Visibility eliminates "where is my stuff?" calls'
  },
];

export default function DeliveryOperationsHub() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [activeStep, setActiveStep] = useState(null);

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <button
            onClick={() => navigate('/delivery')}
            className="flex items-center gap-2 text-slate-600 hover:text-[#003B5C] transition-colors mb-3"
          >
            <ArrowLeft size={18} />
            <span className="text-sm font-medium">Back to Delivery</span>
          </button>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#F59E0B] flex items-center justify-center">
                <Truck size={22} className="text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-[#003B5C]">Delivery & Fleet Operations</h1>
                <p className="text-sm text-slate-500">Staging, Shipping & Transportation Management</p>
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
                      ? 'border-[#F59E0B] text-[#F59E0B]'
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
              <TecsysPositioning areaId="delivery" />

              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h3 className="font-semibold text-[#003B5C] mb-4">More Than Medical Supplies</h3>
                <p className="text-slate-600 mb-4">
                  Your fleet moves everything - mail, linen, food, specimens, equipment.
                  Most systems only track medical supplies. We track it all.
                </p>
                <div className="flex flex-wrap gap-2">
                  {['Medical Supplies', 'Pharmacy', 'Mail', 'Linen', 'Food', 'Lab Specimens', 'Equipment', 'DME'].map((item) => (
                    <span key={item} className="px-3 py-1.5 bg-amber-50 text-amber-700 rounded-full text-sm font-medium">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Staging Tab */}
          {activeTab === 'staging' && (
            <motion.div
              key="staging"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#F59E0B] to-[#d97706] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                  <Warehouse size={20} />
                  From Warehouse to Truck - Nothing Falls Through
                </h3>
                <p className="text-amber-100">
                  Staging and loading is where errors happen. Scan-verified workflows
                  ensure the right products get on the right truck for the right route.
                </p>
              </div>

              {/* Workflow Steps */}
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h4 className="font-semibold text-[#003B5C] mb-6">Staging Workflow</h4>
                <div className="flex items-start justify-between">
                  {stagingSteps.map((item, i) => {
                    const StepIcon = item.icon;
                    const isActive = activeStep === i;
                    return (
                      <div key={item.step} className="flex items-center flex-1">
                        <button
                          onClick={() => setActiveStep(isActive ? null : i)}
                          className="text-center flex-1 group"
                        >
                          <div className={`w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-2 transition-all ${
                            isActive
                              ? 'bg-[#F59E0B] ring-4 ring-amber-200'
                              : 'bg-amber-100 group-hover:bg-amber-200'
                          }`}>
                            <StepIcon size={24} className={isActive ? 'text-white' : 'text-[#F59E0B]'} />
                          </div>
                          <p className="text-sm font-medium text-slate-700">{item.step}</p>
                          <p className="text-xs text-slate-500 mt-0.5 max-w-[120px] mx-auto">{item.desc}</p>
                        </button>
                        {i < stagingSteps.length - 1 && (
                          <ArrowRight size={20} className="text-slate-300 mx-1 flex-shrink-0" />
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Expanded detail */}
                <AnimatePresence>
                  {activeStep !== null && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-6 pt-6 border-t border-slate-200"
                    >
                      <div className="bg-amber-50 rounded-lg p-4">
                        <p className="font-medium text-[#003B5C] mb-1">{stagingSteps[activeStep].step}</p>
                        <p className="text-sm text-slate-600">{stagingSteps[activeStep].detail}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: 'Load Accuracy', value: '99.9%', desc: 'Scan verification catches errors' },
                  { label: 'Staging Time', value: '↓ 30%', desc: 'Visual lanes, wave planning' },
                  { label: 'Truck Utilization', value: '↑ 20%', desc: 'Better load consolidation' },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 text-center">
                    <p className="text-2xl font-bold text-[#F59E0B]">{stat.value}</p>
                    <p className="text-sm font-medium text-slate-700">{stat.label}</p>
                    <p className="text-xs text-slate-500 mt-1">{stat.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Routing Tab */}
          {activeTab === 'routing' && (
            <motion.div
              key="routing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#003B5C] to-[#0077B6] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                  <Route size={20} />
                  Fewer Miles, More Deliveries
                </h3>
                <p className="text-blue-100">
                  Multi-stop optimization considers time windows, vehicle capacity,
                  driver hours, and traffic patterns. Dynamic rerouting handles the unexpected.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { name: 'Multi-Stop Optimization', desc: 'Sequence stops to minimize total miles while meeting time windows', icon: Route },
                  { name: 'Time Window Compliance', desc: 'Respect delivery windows - clinics open 8-5, OR needs by 6am', icon: Clock },
                  { name: 'Load Balancing', desc: 'Distribute stops evenly across drivers and vehicles', icon: Users },
                  { name: 'Dynamic Rerouting', desc: 'Traffic, emergencies, add-on stops - system adjusts in real-time', icon: MapPin },
                ].map((feature, index) => {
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

          {/* Ancillary Services Tab */}
          {activeTab === 'ancillary' && (
            <motion.div
              key="ancillary"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#6366F1] to-[#4f46e5] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                  <Mail size={20} />
                  Track Everything Your Fleet Moves
                </h3>
                <p className="text-indigo-100">
                  Medical supplies are only part of the picture. Mail, linen, food, specimens,
                  equipment - if your fleet carries it, you should track it.
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {ancillaryServices.map((service, index) => {
                  const ServiceIcon = service.icon;
                  return (
                    <motion.div
                      key={service.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="bg-white rounded-xl shadow-sm border border-slate-200 p-4"
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center">
                          <ServiceIcon size={20} className="text-[#6366F1]" />
                        </div>
                        <p className="font-semibold text-[#003B5C]">{service.name}</p>
                      </div>
                      <p className="text-sm text-slate-600 mb-2">{service.desc}</p>
                      <p className="text-xs text-indigo-600 font-medium">{service.why}</p>
                    </motion.div>
                  );
                })}
              </div>

              <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4">
                <p className="text-sm text-indigo-800">
                  <span className="font-semibold">Why it matters:</span> Ancillary services often represent
                  20-40% of fleet activity but are invisible in most systems. You can't optimize what you can't see.
                </p>
              </div>
            </motion.div>
          )}

          {/* Home Delivery Tab */}
          {activeTab === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#7C3AED] to-[#5b21b6] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                  <Home size={20} />
                  Extend Care Beyond Hospital Walls
                </h3>
                <p className="text-purple-100">
                  Hospital at Home, DME, pharmacy, infusion - patient delivery is a growth area.
                  Same fleet, same system, new destinations.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {homePrograms.map((program, index) => (
                  <motion.div
                    key={program.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white rounded-xl shadow-sm border border-slate-200 p-4"
                  >
                    <p className="font-semibold text-[#003B5C] mb-1">{program.name}</p>
                    <p className="text-sm text-slate-600 mb-3">{program.desc}</p>
                    <div className="bg-purple-50 rounded-lg p-2">
                      <p className="text-xs text-purple-700 font-medium">{program.value}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
                <h4 className="font-semibold text-[#003B5C] mb-3">Home Delivery Requirements</h4>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Patient address verification',
                    'Delivery window scheduling',
                    'Cold chain monitoring',
                    'Signature capture',
                    'Photo confirmation',
                    'Special instructions',
                    'Caregiver notification',
                  ].map((req) => (
                    <span key={req} className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 rounded-full text-sm text-slate-700">
                      <CheckCircle size={14} className="text-[#2D9C4A]" />
                      {req}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Value Drivers Tab */}
          {activeTab === 'value' && (
            <motion.div
              key="value"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#2D9C4A] to-[#1e7a35] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                  <DollarSign size={20} />
                  Where the Value Comes From
                </h3>
                <p className="text-green-100">
                  Fleet optimization delivers 3-7% savings on transportation costs.
                  Here's how that breaks down.
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {valueDrivers.map((driver, index) => {
                  const DriverIcon = driver.icon;
                  return (
                    <motion.div
                      key={driver.label}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.05 }}
                      className="bg-white rounded-xl shadow-sm border border-slate-200 p-4"
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                          <DriverIcon size={20} className="text-[#2D9C4A]" />
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-[#2D9C4A]">{driver.metric}</p>
                          <p className="text-sm font-medium text-slate-700">{driver.label}</p>
                        </div>
                      </div>
                      <p className="text-xs text-slate-500">{driver.how}</p>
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
