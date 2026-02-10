import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Syringe,
  Clock,
  User,
  Scan,
  CheckCircle,
  Timer,
  Heart,
  Package,
  Zap,
  TrendingDown,
} from 'lucide-react';

// Simulated case data
const activeCase = {
  procedure: 'Total Knee Replacement',
  surgeon: 'Dr. Martinez',
  patient: 'Patient #4821',
  startTime: '07:32',
  preferenceCard: 'TKR-Martinez-Standard',
};

// Items being "scanned" during the case
const scannedItems = [
  { id: 1, name: 'Tourniquet Cuff Large', lot: 'TQ-2024-1847', captured: true, cost: 45 },
  { id: 2, name: 'Surgical Drape Pack', lot: 'SD-2024-9923', captured: true, cost: 125 },
  { id: 3, name: 'Bone Cement 40g', lot: 'BC-2024-0182', captured: true, cost: 285 },
  { id: 4, name: 'Tibial Component Size 4', lot: 'TC-2024-7761', serial: 'SN-88421', captured: true, cost: 2400 },
  { id: 5, name: 'Femoral Component Size 5', lot: 'FC-2024-3349', serial: 'SN-77293', captured: true, cost: 3200 },
  { id: 6, name: 'Polyethylene Insert 10mm', lot: 'PI-2024-5521', captured: true, cost: 890 },
  { id: 7, name: 'Suture 2-0 Vicryl (x3)', lot: 'SV-2024-1123', captured: true, cost: 45 },
  { id: 8, name: 'Wound Closure Strip', lot: 'WC-2024-8847', captured: true, cost: 28 },
];

const comparisonData = {
  traditional: {
    docTime: '15-20 min',
    accuracy: '~85%',
    postCaseWork: 'Reconciliation required',
    chargeCapture: 'Manual entry',
  },
  tecsys: {
    docTime: '2 min',
    accuracy: '99.9%',
    postCaseWork: 'None',
    chargeCapture: 'Automatic',
  },
};

export default function ORRoomConsole() {
  const navigate = useNavigate();
  const [elapsedMinutes, setElapsedMinutes] = useState(47);
  const [showNewScan, setShowNewScan] = useState(false);

  // Simulate elapsed time
  useEffect(() => {
    const interval = setInterval(() => {
      setElapsedMinutes((prev) => prev + 1);
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  // Simulate periodic "new scan" animation
  useEffect(() => {
    const interval = setInterval(() => {
      setShowNewScan(true);
      setTimeout(() => setShowNewScan(false), 2000);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const totalCost = scannedItems.reduce((sum, item) => sum + item.cost, 0);
  const timeSaved = 13; // minutes saved vs traditional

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
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#2D9C4A] flex items-center justify-center">
                <Syringe size={22} className="text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-[#003B5C]">OR Room Console</h1>
                <p className="text-sm text-slate-500">Time Back to Patient Care</p>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-green-50 text-green-700 px-3 py-2 rounded-lg">
              <Heart size={18} />
              <span className="font-medium text-sm">Case In Progress</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Active Case Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 mb-6"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div>
                <p className="text-sm text-slate-500">Procedure</p>
                <p className="font-bold text-[#003B5C]">{activeCase.procedure}</p>
              </div>
              <div className="h-10 w-px bg-slate-200" />
              <div>
                <p className="text-sm text-slate-500">Surgeon</p>
                <p className="font-medium text-[#003B5C] flex items-center gap-1">
                  <User size={14} />
                  {activeCase.surgeon}
                </p>
              </div>
              <div className="h-10 w-px bg-slate-200" />
              <div>
                <p className="text-sm text-slate-500">Preference Card</p>
                <p className="font-medium text-[#003B5C]">{activeCase.preferenceCard}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-slate-500">Elapsed Time</p>
              <p className="font-mono text-2xl font-bold text-[#003B5C]">{elapsedMinutes} min</p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Time Savings */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-6"
          >
            {/* Time Savings Hero */}
            <div className="bg-gradient-to-br from-[#2D9C4A] to-[#1e7a35] rounded-xl p-6 text-white">
              <div className="flex items-center gap-2 mb-4">
                <Timer size={20} />
                <span className="font-medium">Time Saved This Case</span>
              </div>
              <div className="text-5xl font-bold mb-2">{timeSaved} min</div>
              <p className="text-green-100 text-sm">Back to patient care instead of documentation</p>
              <div className="mt-4 pt-4 border-t border-green-400/30">
                <div className="flex items-center gap-2">
                  <Heart size={16} />
                  <span className="text-sm">Nurses focus on patients, not paperwork</span>
                </div>
              </div>
            </div>

            {/* Scan & Go */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
              <div className="flex items-center gap-2 mb-4">
                <Scan size={18} className="text-[#003B5C]" />
                <h3 className="font-semibold text-[#003B5C]">Scan & Go</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <span className="text-sm text-slate-600">Time per item</span>
                  <span className="font-bold text-[#2D9C4A]">3 seconds</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <span className="text-sm text-slate-600">Manual entry</span>
                  <span className="font-bold text-[#2D9C4A]">None</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <span className="text-sm text-slate-600">Post-case fixing</span>
                  <span className="font-bold text-[#2D9C4A]">None</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Center Column - Live Capture */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl shadow-sm border border-slate-200"
          >
            <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between">
              <h3 className="font-semibold text-[#003B5C] flex items-center gap-2">
                <Package size={18} className="text-[#003B5C]" />
                Items Captured
              </h3>
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">
                {scannedItems.length} items
              </span>
            </div>
            <div className="divide-y divide-slate-100 max-h-[400px] overflow-y-auto">
              <AnimatePresence>
                {scannedItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={`px-4 py-3 ${showNewScan && index === 0 ? 'bg-green-50' : ''}`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-2">
                        <CheckCircle size={16} className="text-green-600 mt-0.5" />
                        <div>
                          <p className="font-medium text-sm text-[#003B5C]">{item.name}</p>
                          <p className="text-xs text-slate-500">
                            Lot: {item.lot}
                            {item.serial && ` | Serial: ${item.serial}`}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs text-slate-400">${item.cost}</span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            <div className="px-4 py-3 border-t border-slate-200 bg-slate-50">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">All charges auto-posted to EMR</span>
                <CheckCircle size={16} className="text-green-600" />
              </div>
            </div>
          </motion.div>

          {/* Right Column - Comparison & Status */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-6"
          >
            {/* Documentation Status */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
              <h3 className="font-semibold text-[#003B5C] mb-4 flex items-center gap-2">
                <CheckCircle size={18} className="text-green-600" />
                Documentation Complete
              </h3>
              <div className="space-y-2">
                {[
                  'All items captured',
                  'Lot/serial auto-recorded',
                  'Charges auto-posted',
                  'EMR synced (Epic)',
                  'Nothing to fix after surgery',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm">
                    <CheckCircle size={14} className="text-green-600" />
                    <span className="text-slate-600">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Before/After Comparison */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
              <h3 className="font-semibold text-[#003B5C] mb-4 flex items-center gap-2">
                <TrendingDown size={18} className="text-[#003B5C]" />
                Before vs After
              </h3>
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-2 text-xs font-medium text-slate-500 border-b pb-2">
                  <span></span>
                  <span className="text-center">Traditional</span>
                  <span className="text-center text-[#2D9C4A]">Tecsys</span>
                </div>
                {[
                  { label: 'Doc Time', trad: '15-20 min', new: '2 min' },
                  { label: 'Accuracy', trad: '~85%', new: '99.9%' },
                  { label: 'Post-Case', trad: 'Reconcile', new: 'None' },
                  { label: 'Charges', trad: 'Manual', new: 'Auto' },
                ].map((row) => (
                  <div key={row.label} className="grid grid-cols-3 gap-2 text-sm">
                    <span className="text-slate-600">{row.label}</span>
                    <span className="text-center text-slate-400">{row.trad}</span>
                    <span className="text-center font-medium text-[#2D9C4A]">{row.new}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Value Prop */}
            <div className="bg-[#E8F4F8] rounded-xl p-4 border border-[#0077B6]/20">
              <div className="flex items-start gap-3">
                <Zap size={20} className="text-[#003B5C] mt-0.5" />
                <div>
                  <p className="font-semibold text-[#003B5C] text-sm">Recover up to 10% of clinical labor time</p>
                  <p className="text-xs text-slate-600 mt-1">
                    Documentation happens during the case, not after. Nurses stay with patients.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
