import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Pill, RefreshCw, Shield, Lock, ArrowRight, TrendingDown, DollarSign, Users } from 'lucide-react';

export default function PharmacyEntryCard() {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="px-4 py-3 bg-slate-50 border-b border-slate-200">
        <h3 className="font-semibold text-[#4a4a4a] text-sm flex items-center gap-2">
          <Pill size={16} className="text-[#7C3AED]" />
          Pharmacy Operations
        </h3>
      </div>

      <div className="p-6">
        {/* ROI Metrics */}
        <div className="grid grid-cols-3 gap-2 mb-4 text-center">
          <div className="bg-green-50 rounded-lg p-2">
            <p className="text-sm font-bold text-[#2D9C4A]">25-40%</p>
            <p className="text-[10px] text-slate-500">Inventory Cut</p>
          </div>
          <div className="bg-purple-50 rounded-lg p-2">
            <p className="text-sm font-bold text-[#7C3AED]">5-8%</p>
            <p className="text-[10px] text-slate-500">Shrinkage</p>
          </div>
          <div className="bg-amber-50 rounded-lg p-2">
            <p className="text-sm font-bold text-[#F59E0B]">20-30%</p>
            <p className="text-[10px] text-slate-500">Productivity</p>
          </div>
        </div>

        <div className="flex items-center justify-center gap-4 mb-4">
          {[
            { icon: RefreshCw, label: 'ADM Replen', color: '#003B5C' },
            { icon: Shield, label: '340B', color: '#2D9C4A' },
            { icon: Lock, label: 'Controlled', color: '#003B5C' },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center mx-auto mb-1"
                style={{ backgroundColor: `${item.color}15` }}
              >
                <item.icon size={20} style={{ color: item.color }} />
              </div>
              <span className="text-[10px] text-slate-600">{item.label}</span>
            </div>
          ))}
        </div>

        <motion.button
          onClick={() => navigate('/in-hospital/hospital-pharmacy/operations-hub')}
          className="w-full bg-gradient-to-r from-[#7C3AED] to-[#5b21b6] text-white rounded-lg p-4 flex items-center justify-between group hover:shadow-lg transition-all"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
              <Pill size={20} />
            </div>
            <div className="text-left">
              <p className="font-semibold">Pharmacy Operations Hub</p>
              <p className="text-sm text-purple-100">Works with ANY ADM vendor</p>
            </div>
          </div>
          <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
        </motion.button>

        <p className="mt-3 text-center text-xs text-slate-500">
          Hardware agnostic: Omnicell • BD Pyxis • Parata • ScriptPro
        </p>
      </div>
    </div>
  );
}
