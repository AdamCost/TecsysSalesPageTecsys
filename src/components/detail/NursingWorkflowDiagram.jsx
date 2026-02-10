import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  HeartPulse,
  Package,
  Scan,
  RefreshCw,
  ArrowRight,
  Radio,
  Scale,
  Zap,
  Layers,
} from 'lucide-react';

const technologies = [
  { id: 'kanban', name: '2-Bin Kanban', icon: Layers, color: '#003B5C' },
  { id: 'rfid', name: 'RFID Cabinets', icon: Radio, color: '#2D9C4A' },
  { id: 'weighted', name: 'Weighted Bins', icon: Scale, color: '#7C3AED' },
  { id: 'esl', name: 'ESL + Buttons', icon: Zap, color: '#F59E0B' },
  { id: 'mobile', name: 'Mobile PAR', icon: Scan, color: '#6366F1' },
];

export default function NursingWorkflowDiagram() {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="px-4 py-3 bg-slate-50 border-b border-slate-200">
        <h3 className="font-semibold text-[#4a4a4a] text-sm flex items-center gap-2">
          <HeartPulse size={16} className="text-[#2D9C4A]" />
          Supply Management Technologies
        </h3>
      </div>

      <div className="p-6">
        {/* Tech Icons Row */}
        <div className="flex items-center justify-center gap-4 mb-6">
          {technologies.map((tech, index) => {
            const TechIcon = tech.icon;
            return (
              <motion.div
                key={tech.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col items-center"
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-2"
                  style={{ backgroundColor: `${tech.color}15` }}
                >
                  <TechIcon size={24} style={{ color: tech.color }} />
                </div>
                <span className="text-xs text-slate-600 text-center">{tech.name}</span>
              </motion.div>
            );
          })}
        </div>

        {/* Clickable CTA */}
        <motion.button
          onClick={() => navigate('/in-hospital/nursing-units/supply-tech')}
          className="w-full bg-gradient-to-r from-[#2D9C4A] to-[#1e7a35] text-white rounded-lg p-4 flex items-center justify-between group hover:shadow-lg transition-all"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
              <Package size={20} />
            </div>
            <div className="text-left">
              <p className="font-semibold">Right Tech for Every Supply</p>
              <p className="text-sm text-green-100">Hardware agnostic - we flex to your needs</p>
            </div>
          </div>
          <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
        </motion.button>

        {/* Key Benefits */}
        <div className="mt-4 grid grid-cols-3 gap-3">
          {[
            { icon: RefreshCw, text: 'No hoarding' },
            { icon: HeartPulse, text: '10% time back' },
            { icon: Scan, text: 'Same workflow' },
          ].map((item, index) => (
            <div key={index} className="flex items-center gap-2 text-xs text-slate-500">
              <item.icon size={14} className="text-[#2D9C4A]" />
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
