import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Warehouse, Bot, Pill, TrendingUp, PackageCheck, ArrowRight } from 'lucide-react';

export default function CSCEntryCard() {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="px-4 py-3 bg-slate-50 border-b border-slate-200">
        <h3 className="font-semibold text-[#4a4a4a] text-sm flex items-center gap-2">
          <Warehouse size={16} className="text-[#003B5C]" />
          Consolidated Service Center
        </h3>
      </div>

      <div className="p-6">
        <div className="flex items-center justify-center gap-4 mb-6">
          {[
            { icon: Bot, label: 'Automation', color: '#003B5C' },
            { icon: Pill, label: 'Pharmacy', color: '#7C3AED' },
            { icon: TrendingUp, label: 'Demand', color: '#2D9C4A' },
            { icon: PackageCheck, label: 'Outbound', color: '#F59E0B' },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-2"
                style={{ backgroundColor: `${item.color}15` }}
              >
                <item.icon size={24} style={{ color: item.color }} />
              </div>
              <span className="text-xs text-slate-600">{item.label}</span>
            </div>
          ))}
        </div>

        <motion.button
          onClick={() => navigate('/csc/operations-hub')}
          className="w-full bg-gradient-to-r from-[#003B5C] to-[#005a8c] text-white rounded-lg p-4 flex items-center justify-between group hover:shadow-lg transition-all"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
              <Warehouse size={20} />
            </div>
            <div className="text-left">
              <p className="font-semibold">CSC Operations Hub</p>
              <p className="text-sm text-blue-100">Automation, pharmacy, demand, 340B</p>
            </div>
          </div>
          <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
        </motion.button>

        <div className="mt-4 text-center">
          <span className="text-sm font-bold text-[#003B5C]">6-12%</span>
          <span className="text-xs text-slate-500 ml-1">CSC savings</span>
        </div>
      </div>
    </div>
  );
}
