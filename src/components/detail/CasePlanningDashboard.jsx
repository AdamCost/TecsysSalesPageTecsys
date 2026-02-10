import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Calendar,
  Clock,
  User,
  Package,
  AlertTriangle,
  AlertCircle,
  CheckCircle,
  TrendingUp,
  Scan,
  Radio,
  Zap,
  RefreshCw,
  ShoppingCart,
  ArrowRight,
  MapPin,
} from 'lucide-react';

// Sample data for tomorrow's cases
const tomorrowsCases = [
  {
    id: 1,
    time: '07:30',
    procedure: 'Total Knee Replacement',
    surgeon: 'Dr. Martinez',
    itemCount: 47,
    status: 'ready',
  },
  {
    id: 2,
    time: '09:00',
    procedure: 'Laparoscopic Cholecystectomy',
    surgeon: 'Dr. Chen',
    itemCount: 32,
    status: 'ready',
  },
  {
    id: 3,
    time: '10:30',
    procedure: 'Cardiac Catheterization',
    surgeon: 'Dr. Thompson',
    itemCount: 28,
    status: 'pending',
  },
  {
    id: 4,
    time: '13:00',
    procedure: 'Hip Arthroplasty',
    surgeon: 'Dr. Williams',
    itemCount: 52,
    status: 'issues',
  },
  {
    id: 5,
    time: '15:00',
    procedure: 'Rotator Cuff Repair',
    surgeon: 'Dr. Patel',
    itemCount: 24,
    status: 'ready',
  },
];

// Sample shortage alerts
const shortageAlerts = [
  {
    id: 1,
    item: 'Surgical Gloves Size 7.5',
    severity: 'warning',
    current: 24,
    needed: 50,
    affectedCases: ['Hip Arthroplasty'],
    availableAt: [{ location: 'North Campus', qty: 120 }, { location: 'CSC Warehouse', qty: 500 }],
  },
  {
    id: 2,
    item: 'Suture 3-0 Vicryl',
    severity: 'critical',
    current: 2,
    needed: 15,
    affectedCases: ['Hip Arthroplasty', 'Rotator Cuff Repair'],
    availableAt: [{ location: 'East Wing OR', qty: 8 }],
  },
  {
    id: 3,
    item: 'Hemostatic Clips Medium',
    severity: 'warning',
    current: 8,
    needed: 12,
    affectedCases: ['Laparoscopic Cholecystectomy'],
    availableAt: [{ location: 'Cath Lab', qty: 15 }, { location: 'South Campus', qty: 24 }],
  },
];

// Availability forecast data
const availabilityForecast = [
  { period: 'Tomorrow', items: 183, available: 176, status: 'warning' },
  { period: 'Next 3 Days', items: 412, available: 398, status: 'good' },
  { period: 'This Week', items: 687, available: 645, status: 'warning' },
];

// Inventory management technologies
const inventoryTechnologies = [
  {
    id: 'barcode',
    name: 'Barcode Scanning',
    icon: Scan,
    description: 'Handheld and fixed scanners for item verification and consumption capture',
    useCase: 'Case cart verification, item pick confirmation, charge capture',
    color: '#003B5C',
  },
  {
    id: 'rfid',
    name: 'RFID Cabinets',
    icon: Radio,
    description: 'Smart cabinets with automatic inventory tracking and replenishment triggers',
    useCase: 'High-value implants, consignment tracking, automatic reorder',
    color: '#2D9C4A',
  },
  {
    id: 'esl',
    name: 'Electronic Shelf Labels',
    icon: Zap,
    description: 'Smart labels that light up to guide picking and confirm item locations',
    useCase: 'Case cart assembly, pick-to-light workflows, visual confirmation',
    color: '#7C3AED',
  },
  {
    id: 'par-carts',
    name: 'PAR / Exchange Carts',
    icon: RefreshCw,
    description: 'Pre-stocked carts exchanged on schedule for consistent supply availability',
    useCase: 'Nursing units, procedural areas, high-turn items',
    color: '#F59E0B',
  },
];

const statusConfig = {
  ready: { icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50', label: 'Ready' },
  pending: { icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50', label: 'Pending' },
  issues: { icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-50', label: 'Issues' },
};

export default function CasePlanningDashboard() {
  const navigate = useNavigate();
  const [selectedTech, setSelectedTech] = useState(null);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <button
            onClick={() => navigate('/in-hospital/operating-rooms')}
            className="flex items-center gap-2 text-slate-600 hover:text-[#003B5C] transition-colors mb-3"
          >
            <ArrowLeft size={18} />
            <span className="text-sm font-medium">Back to Operating Rooms</span>
          </button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#003B5C] flex items-center justify-center">
              <Calendar size={22} className="text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#003B5C]">Case Planning Dashboard</h1>
              <p className="text-sm text-slate-500">Central Sterile Supply Management</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Tomorrow's Cases */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-sm border border-slate-200"
          >
            <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between">
              <h2 className="font-semibold text-[#003B5C] flex items-center gap-2">
                <Calendar size={18} className="text-[#003B5C]" />
                Tomorrow's Cases
              </h2>
              <span className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded-full">
                {tomorrowsCases.length} scheduled
              </span>
            </div>
            <div className="divide-y divide-slate-100">
              {tomorrowsCases.map((caseItem) => {
                const status = statusConfig[caseItem.status];
                const StatusIcon = status.icon;
                return (
                  <div key={caseItem.id} className="px-4 py-3 hover:bg-slate-50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex gap-3">
                        <div className="text-sm font-mono text-slate-600 bg-slate-100 px-2 py-1 rounded">
                          {caseItem.time}
                        </div>
                        <div>
                          <p className="font-medium text-[#003B5C]">{caseItem.procedure}</p>
                          <div className="flex items-center gap-3 mt-1 text-xs text-slate-500">
                            <span className="flex items-center gap-1">
                              <User size={12} />
                              {caseItem.surgeon}
                            </span>
                            <span className="flex items-center gap-1">
                              <Package size={12} />
                              {caseItem.itemCount} items
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs ${status.bg} ${status.color}`}>
                        <StatusIcon size={12} />
                        {status.label}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Shortage Alerts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl shadow-sm border border-slate-200"
          >
            <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between">
              <h2 className="font-semibold text-[#003B5C] flex items-center gap-2">
                <AlertTriangle size={18} className="text-amber-500" />
                Shortage Alerts
              </h2>
              <span className="text-xs text-red-600 bg-red-50 px-2 py-1 rounded-full font-medium">
                {shortageAlerts.length} items
              </span>
            </div>
            <div className="divide-y divide-slate-100">
              {shortageAlerts.map((alert) => (
                <div key={alert.id} className="px-4 py-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        {alert.severity === 'critical' ? (
                          <AlertCircle size={16} className="text-red-600" />
                        ) : (
                          <AlertTriangle size={16} className="text-amber-500" />
                        )}
                        <p className="font-medium text-[#003B5C]">{alert.item}</p>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">
                        On hand: <span className="font-medium text-red-600">{alert.current}</span> / Needed: {alert.needed}
                      </p>
                      <p className="text-xs text-slate-400 mt-1">
                        Affects: {alert.affectedCases.join(', ')}
                      </p>
                      {alert.availableAt && alert.availableAt.length > 0 && (
                        <div className="mt-2 flex items-start gap-1">
                          <MapPin size={12} className="text-green-600 mt-0.5 flex-shrink-0" />
                          <div className="text-xs text-green-700">
                            <span className="font-medium">Available at: </span>
                            {alert.availableAt.map((loc, idx) => (
                              <span key={loc.location}>
                                {loc.location} ({loc.qty})
                                {idx < alert.availableAt.length - 1 && ', '}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="flex gap-2 flex-shrink-0 ml-3">
                      <button className="text-xs px-2 py-1 rounded bg-[#003B5C] text-white hover:bg-[#b71c1c] transition-colors">
                        Reorder
                      </button>
                      <button className="text-xs px-2 py-1 rounded border border-slate-300 text-slate-600 hover:bg-slate-50 transition-colors">
                        Transfer
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Item Availability Forecast */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl shadow-sm border border-slate-200"
          >
            <div className="px-4 py-3 border-b border-slate-200">
              <h2 className="font-semibold text-[#003B5C] flex items-center gap-2">
                <TrendingUp size={18} className="text-[#2D9C4A]" />
                Item Availability Forecast
              </h2>
            </div>
            <div className="p-4 space-y-4">
              {availabilityForecast.map((forecast, index) => {
                const percentage = Math.round((forecast.available / forecast.items) * 100);
                const statusColor = forecast.status === 'good' ? 'bg-green-500' : forecast.status === 'warning' ? 'bg-amber-500' : 'bg-red-500';
                return (
                  <div key={index}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-[#003B5C]">{forecast.period}</span>
                      <span className="text-sm text-slate-500">
                        {forecast.available} / {forecast.items} items ({percentage}%)
                      </span>
                    </div>
                    <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full ${statusColor} rounded-full`}
                        initial={{ width: 0 }}
                        animate={{ width: `${percentage}%` }}
                        transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                      />
                    </div>
                  </div>
                );
              })}
              <div className="flex items-center justify-center gap-6 pt-4 border-t border-slate-100 text-xs text-slate-500">
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-green-500 rounded-full" />
                  <span>95%+ Available</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-amber-500 rounded-full" />
                  <span>90-95% Available</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-red-500 rounded-full" />
                  <span>&lt;90% Available</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Inventory Management Technologies */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-xl shadow-sm border border-slate-200"
          >
            <div className="px-4 py-3 border-b border-slate-200">
              <h2 className="font-semibold text-[#003B5C] flex items-center gap-2">
                <ShoppingCart size={18} className="text-[#7C3AED]" />
                Inventory Management Technologies
              </h2>
            </div>
            <div className="p-4 grid grid-cols-2 gap-3">
              {inventoryTechnologies.map((tech) => {
                const TechIcon = tech.icon;
                const isSelected = selectedTech === tech.id;
                return (
                  <motion.button
                    key={tech.id}
                    onClick={() => setSelectedTech(isSelected ? null : tech.id)}
                    className={`p-3 rounded-lg border-2 text-left transition-all ${
                      isSelected
                        ? 'border-[#003B5C] bg-[#E8F4F8]'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center"
                        style={{ backgroundColor: `${tech.color}15` }}
                      >
                        <TechIcon size={18} style={{ color: tech.color }} />
                      </div>
                      <span className="font-medium text-sm text-[#003B5C]">{tech.name}</span>
                    </div>
                    <p className="text-xs text-slate-500 line-clamp-2">{tech.description}</p>
                    {isSelected && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="mt-2 pt-2 border-t border-slate-200"
                      >
                        <p className="text-xs text-[#003B5C]">
                          <span className="font-medium">Use cases:</span> {tech.useCase}
                        </p>
                      </motion.div>
                    )}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Value proposition callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-6 bg-gradient-to-r from-[#003B5C] to-[#003B5C] rounded-xl p-6 text-white"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold mb-2">Case planning tied to actual inventory</h3>
              <p className="text-blue-100 text-sm max-w-2xl">
                Real-time inventory check against the surgical schedule. If an item isn't available,
                the system flags it before the case is confirmed. No more cancelled cases due to supply issues.
              </p>
            </div>
            <button
              onClick={() => navigate('/in-hospital/operating-rooms')}
              className="flex items-center gap-2 bg-white text-[#003B5C] px-4 py-2 rounded-lg font-medium hover:bg-blue-50 transition-colors"
            >
              View OR Value Props
              <ArrowRight size={16} />
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
