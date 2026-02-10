import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Truck,
  MapPin,
  Navigation,
  Home,
  Package,
  Clock,
  Users,
  Route,
  CheckCircle,
  Radio,
  Smartphone,
  BarChart3,
} from 'lucide-react';

const tabs = [
  { id: 'fleet', label: 'Fleet Management', icon: Truck },
  { id: 'routing', label: 'Route Optimization', icon: Route },
  { id: 'tracking', label: 'Real-Time Tracking', icon: MapPin },
  { id: 'home', label: 'Home Delivery', icon: Home },
  { id: 'proof', label: 'Proof of Delivery', icon: CheckCircle },
];

// Fleet stats
const fleetStats = [
  { label: 'Active Vehicles', value: '47', icon: Truck },
  { label: 'Drivers Today', value: '52', icon: Users },
  { label: 'Deliveries Today', value: '312', icon: Package },
  { label: 'On-Time Rate', value: '98.2%', icon: Clock },
];

// Route optimization features
const routeFeatures = [
  { name: 'Multi-Stop Optimization', desc: 'Minimize miles, maximize deliveries per route' },
  { name: 'Time Window Compliance', desc: 'Meet delivery windows for each stop' },
  { name: 'Load Balancing', desc: 'Distribute workload across drivers' },
  { name: 'Dynamic Rerouting', desc: 'Adjust for traffic, emergencies, add-ons' },
  { name: 'Fuel Optimization', desc: 'Reduce empty miles and fuel consumption' },
  { name: 'Capacity Planning', desc: 'Right-size vehicle to load requirements' },
];

// Tracking capabilities
const trackingItems = [
  { type: 'Medical Supplies', icon: Package, status: 'In Transit', count: 156 },
  { type: 'Pharmacy', icon: Package, status: 'In Transit', count: 43 },
  { type: 'Lab Samples', icon: Package, status: 'Priority', count: 28 },
  { type: 'Equipment', icon: Package, status: 'Scheduled', count: 12 },
  { type: 'Mail/Documents', icon: Package, status: 'In Transit', count: 89 },
  { type: 'DME', icon: Package, status: 'In Transit', count: 34 },
];

// Home delivery services
const homeServices = [
  { service: 'Hospital at Home', desc: 'Full care kits for home-based treatment', volume: '45/day' },
  { service: 'DME Delivery', desc: 'Durable medical equipment to patients', volume: '28/day' },
  { service: 'Pharmacy to Home', desc: 'Prescription delivery for discharged patients', volume: '67/day' },
  { service: 'Infusion Supplies', desc: 'Home infusion therapy supplies', volume: '23/day' },
];

// Proof of delivery methods
const podMethods = [
  { method: 'Electronic Signature', desc: 'Capture recipient signature on mobile device' },
  { method: 'Photo Confirmation', desc: 'Photo of delivered items at location' },
  { method: 'GPS Timestamp', desc: 'Location and time verification' },
  { method: 'Barcode Verification', desc: 'Scan items at delivery point' },
];

export default function DeliveryOperationsHub() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('fleet');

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
                <h1 className="text-xl font-bold text-[#003B5C]">Delivery Operations Hub</h1>
                <p className="text-sm text-slate-500">Fleet & Transportation Management</p>
              </div>
            </div>
            <div className="bg-amber-50 text-amber-700 px-3 py-1.5 rounded-lg text-sm font-medium">
              3-7% Fleet Savings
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
          {activeTab === 'fleet' && (
            <motion.div
              key="fleet"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#F59E0B] to-[#d97706] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">Manage Your Entire Fleet</h3>
                <p className="text-amber-100">
                  Drivers, vehicles, schedules, routes - all in one system.
                  From CSC to hospital to clinic to patient home.
                </p>
              </div>

              <div className="grid grid-cols-4 gap-4">
                {fleetStats.map((stat) => {
                  const StatIcon = stat.icon;
                  return (
                    <div key={stat.label} className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 text-center">
                      <StatIcon size={24} className="text-[#F59E0B] mx-auto mb-2" />
                      <p className="text-2xl font-bold text-[#003B5C]">{stat.value}</p>
                      <p className="text-sm text-slate-500">{stat.label}</p>
                    </div>
                  );
                })}
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h4 className="font-semibold text-[#003B5C] mb-4">Fleet Workflow</h4>
                <div className="flex items-center justify-between">
                  {[
                    { step: 'Schedule', icon: Clock, desc: 'Plan delivery windows' },
                    { step: 'Dispatch', icon: Radio, desc: 'Assign drivers & vehicles' },
                    { step: 'Route', icon: Route, desc: 'Optimize multi-stop routes' },
                    { step: 'Deliver', icon: Truck, desc: 'Execute deliveries' },
                    { step: 'Confirm', icon: CheckCircle, desc: 'Capture proof of delivery' },
                  ].map((item, i) => {
                    const StepIcon = item.icon;
                    return (
                      <div key={item.step} className="flex items-center">
                        <div className="text-center">
                          <div className="w-14 h-14 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-2 group hover:bg-[#F59E0B] transition-colors cursor-default">
                            <StepIcon size={24} className="text-[#F59E0B] group-hover:text-white transition-colors" />
                          </div>
                          <p className="text-sm font-medium text-slate-700">{item.step}</p>
                          <p className="text-xs text-slate-500 mt-0.5 max-w-[100px]">{item.desc}</p>
                        </div>
                        {i < 4 && <div className="w-8 h-px bg-slate-300 mx-2" />}
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'routing' && (
            <motion.div
              key="routing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#003B5C] to-[#0077B6] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">Intelligent Route Optimization</h3>
                <p className="text-blue-100">
                  Minimize miles, maximize efficiency. Multi-stop optimization with
                  time windows, capacity constraints, and real-time adjustments.
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {routeFeatures.map((feature, index) => (
                  <motion.div
                    key={feature.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white rounded-xl shadow-sm border border-slate-200 p-4"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <Navigation size={20} className="text-[#003B5C]" />
                      <p className="font-semibold text-[#003B5C]">{feature.name}</p>
                    </div>
                    <p className="text-sm text-slate-600">{feature.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'tracking' && (
            <motion.div
              key="tracking"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#2D9C4A] to-[#1e7a35] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">Track Everything That Moves</h3>
                <p className="text-green-100">
                  Not just medical supplies. Mail, equipment, lab samples, laundry, food.
                  If your fleet carries it, Tecsys tracks it.
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {trackingItems.map((item, index) => {
                  const ItemIcon = item.icon;
                  return (
                    <motion.div
                      key={item.type}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="bg-white rounded-xl shadow-sm border border-slate-200 p-4"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <ItemIcon size={18} className="text-[#2D9C4A]" />
                          <p className="font-semibold text-[#003B5C]">{item.type}</p>
                        </div>
                        <span className="text-lg font-bold text-[#2D9C4A]">{item.count}</span>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        item.status === 'Priority' ? 'bg-red-100 text-red-700' :
                        item.status === 'In Transit' ? 'bg-green-100 text-green-700' :
                        'bg-slate-100 text-slate-600'
                      }`}>
                        {item.status}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {activeTab === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#7C3AED] to-[#5b21b6] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">Hospital at Home & Patient Delivery</h3>
                <p className="text-purple-100">
                  Extend care beyond hospital walls. DME, pharmacy, infusion supplies,
                  and full care kits delivered to patient homes.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {homeServices.map((service, index) => (
                  <motion.div
                    key={service.service}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white rounded-xl shadow-sm border border-slate-200 p-4"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-semibold text-[#003B5C]">{service.service}</p>
                      <span className="text-sm font-bold text-[#7C3AED]">{service.volume}</span>
                    </div>
                    <p className="text-sm text-slate-600">{service.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'proof' && (
            <motion.div
              key="proof"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#003B5C] to-[#003B5C] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">Complete Proof of Delivery</h3>
                <p className="text-blue-100">
                  Signature, photo, GPS, barcode scan. Know exactly what was delivered,
                  when, where, and to whom.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {podMethods.map((method, index) => (
                  <motion.div
                    key={method.method}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white rounded-xl shadow-sm border border-slate-200 p-4"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <CheckCircle size={20} className="text-[#2D9C4A]" />
                      <p className="font-semibold text-[#003B5C]">{method.method}</p>
                    </div>
                    <p className="text-sm text-slate-600">{method.desc}</p>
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
