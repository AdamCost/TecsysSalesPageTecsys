import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Warehouse,
  Bot,
  Pill,
  Shield,
  TrendingUp,
  Truck,
  ShoppingCart,
  ArrowRight,
} from 'lucide-react';

const hubSections = [
  { id: 'automation', icon: Bot, label: 'Automation', color: '#003B5C' },
  { id: 'pharmacy', icon: Pill, label: 'Pharmacy', color: '#7C3AED' },
  { id: '340b', icon: Shield, label: '340B', color: '#2D9C4A' },
  { id: 'demand', icon: TrendingUp, label: 'Demand', color: '#0077B6' },
  { id: 'outbound', icon: Truck, label: 'Delivery', color: '#F59E0B' },
  { id: 'purchasing', icon: ShoppingCart, label: 'LUOM', color: '#6366F1' },
];

export default function CSCWorkflowDiagram() {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="px-4 py-3 bg-slate-50 border-b border-slate-200">
        <h3 className="font-semibold text-[#4a4a4a] text-sm flex items-center gap-2">
          <Warehouse size={16} className="text-[#003B5C]" />
          CSC Operations Hub
        </h3>
      </div>

      <div className="p-6">
        {/* Section Icons */}
        <div className="flex items-center justify-center gap-3 mb-6">
          {hubSections.map((section, index) => {
            const SectionIcon = section.icon;
            return (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className="flex flex-col items-center"
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${section.color}15` }}
                >
                  <SectionIcon size={20} style={{ color: section.color }} />
                </div>
                <span className="text-xs text-slate-500 mt-1">{section.label}</span>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Button */}
        <motion.button
          onClick={() => navigate('/csc/operations-hub')}
          className="w-full bg-gradient-to-r from-[#003B5C] to-[#0077B6] text-white rounded-lg p-4 flex items-center justify-between group hover:shadow-lg transition-all"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
              <Warehouse size={20} />
            </div>
            <div className="text-left">
              <p className="font-semibold">Explore Full CSC Operations</p>
              <p className="text-sm text-blue-100">Automation, pharmacy, 340B, demand planning, LUOM & more</p>
            </div>
          </div>
          <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
        </motion.button>

        {/* Key Stats */}
        <div className="mt-4 grid grid-cols-3 gap-3">
          {[
            { value: '6-12%', label: 'Savings' },
            { value: '80%', label: 'Market share' },
            { value: '13%', label: 'SC impact' },
          ].map((stat) => (
            <div key={stat.label} className="text-center p-2 bg-slate-50 rounded-lg">
              <p className="font-bold text-[#003B5C]">{stat.value}</p>
              <p className="text-xs text-slate-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
