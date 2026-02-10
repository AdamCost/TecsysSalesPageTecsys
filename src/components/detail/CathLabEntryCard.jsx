import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Activity, Radio, Clock, Shield, ArrowRight } from 'lucide-react';

export default function CathLabEntryCard() {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="px-4 py-3 bg-slate-50 border-b border-slate-200">
        <h3 className="font-semibold text-[#4a4a4a] text-sm flex items-center gap-2">
          <Activity size={16} className="text-[#003B5C]" />
          High-Value Device Management
        </h3>
      </div>

      <div className="p-6">
        <div className="flex items-center justify-center gap-4 mb-6">
          {[
            { icon: Radio, label: 'RFID Track', color: '#2D9C4A' },
            { icon: Clock, label: 'Expiry Mgmt', color: '#F59E0B' },
            { icon: Shield, label: 'Consignment', color: '#7C3AED' },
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
          onClick={() => navigate('/in-hospital/cath-lab-ir/operations-hub')}
          className="w-full bg-gradient-to-r from-[#003B5C] to-[#003B5C] text-white rounded-lg p-4 flex items-center justify-between group hover:shadow-lg transition-all"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
              <Activity size={20} />
            </div>
            <div className="text-left">
              <p className="font-semibold">Cath Lab Operations</p>
              <p className="text-sm text-red-100">Implants, expiry, consignment tracking</p>
            </div>
          </div>
          <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
        </motion.button>
      </div>
    </div>
  );
}
