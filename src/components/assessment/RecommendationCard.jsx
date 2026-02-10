import { motion } from 'framer-motion';
import { ChevronRight, TrendingUp, Target, Zap } from 'lucide-react';
import * as Icons from 'lucide-react';
import { getMaturityLevel } from '../../data/assessment';
import { territoryROI } from '../../data/assessmentRouting';

const territoryConfig = {
  csc: { name: 'CSC / Self-Distribution', icon: 'Warehouse', color: '#0077B6' },
  'in-hospital': { name: 'In-Hospital Supply Chain', icon: 'Building2', color: '#2D9C4A' },
  delivery: { name: 'Delivery & Transportation', icon: 'Truck', color: '#7C3AED' },
  integration: { name: 'Integration Engine', icon: 'Plug', color: '#6366F1' },
  analytics: { name: 'Analytics / TecsysIQ', icon: 'BarChart3', color: '#F59E0B' },
  consolidation: { name: 'System Consolidation', icon: 'Layers', color: '#EC4899' },
};

export default function RecommendationCard({
  area,
  score,
  gap,
  onClick,
  variant = 'priority', // 'priority' | 'quickwin' | 'compact'
  delay = 0
}) {
  const config = territoryConfig[area] || { name: area, icon: 'Box', color: '#6B7280' };
  const Icon = Icons[config.icon] || Icons.Box;
  const maturity = getMaturityLevel(score);
  const roi = territoryROI[area]?.primary;
  const targetLevel = Math.min(5, Math.ceil(score) + 1);

  if (variant === 'compact') {
    return (
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay }}
        onClick={onClick}
        className="flex items-center gap-3 p-3 bg-white rounded-lg border border-slate-200 cursor-pointer hover:border-[#0077B6] hover:shadow-md transition-all group"
      >
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: `${config.color}15` }}
        >
          <Icon size={20} style={{ color: config.color }} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-medium text-slate-700 truncate">{config.name}</div>
          <div className="text-xs text-slate-500">Score: {score.toFixed(1)}</div>
        </div>
        <ChevronRight size={16} className="text-slate-400 group-hover:text-[#0077B6] transition-colors" />
      </motion.div>
    );
  }

  if (variant === 'quickwin') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay }}
        onClick={onClick}
        className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-200 cursor-pointer hover:shadow-lg hover:border-green-300 transition-all group"
      >
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 rounded-xl bg-white/80 flex items-center justify-center shadow-sm">
            <Icon size={24} className="text-green-600" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-semibold text-slate-700">{config.name}</span>
              <Zap size={14} className="text-amber-500" />
            </div>
            <div className="text-sm text-slate-600 mb-2">
              Almost there! Push from <span className="font-medium">{maturity.label}</span> to Leading
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="text-green-600 font-medium">Score: {score.toFixed(1)}/5</span>
              {roi && <span className="text-slate-500">{roi}</span>}
            </div>
          </div>
          <ChevronRight size={20} className="text-slate-400 group-hover:text-green-600 transition-colors mt-1" />
        </div>
      </motion.div>
    );
  }

  // Priority variant (default)
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      onClick={onClick}
      className="relative p-5 bg-white rounded-xl border-2 border-slate-200 cursor-pointer hover:border-[#0077B6] hover:shadow-xl transition-all group overflow-hidden"
    >
      {/* Priority badge */}
      <div className="absolute top-0 right-0 px-3 py-1 bg-amber-100 text-amber-700 text-xs font-medium rounded-bl-lg">
        Priority Focus
      </div>

      <div className="flex items-start gap-4">
        {/* Icon */}
        <div
          className="w-14 h-14 rounded-xl flex items-center justify-center shadow-sm"
          style={{ backgroundColor: `${config.color}15` }}
        >
          <Icon size={28} style={{ color: config.color }} />
        </div>

        {/* Content */}
        <div className="flex-1 pt-1">
          <h3 className="font-bold text-lg text-slate-800 mb-1">{config.name}</h3>

          {/* Score visualization */}
          <div className="flex items-center gap-3 mb-3">
            <div className="flex items-center gap-2">
              <div
                className="px-2 py-0.5 rounded text-xs font-medium text-white"
                style={{ backgroundColor: maturity.color }}
              >
                {maturity.label}
              </div>
              <span className="text-slate-600 text-sm">{score.toFixed(1)}</span>
            </div>
            <TrendingUp size={14} className="text-slate-400" />
            <div className="flex items-center gap-2">
              <div className="px-2 py-0.5 rounded text-xs font-medium bg-green-500 text-white">
                Leading
              </div>
              <span className="text-slate-600 text-sm">5.0</span>
            </div>
          </div>

          {/* Gap indicator */}
          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mb-3">
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${(score / 5) * 100}%`,
                backgroundColor: maturity.color
              }}
            />
          </div>

          {/* ROI callout */}
          {roi && (
            <div className="flex items-center gap-2 text-sm">
              <Target size={14} className="text-[#0077B6]" />
              <span className="text-slate-600">Potential impact:</span>
              <span className="font-semibold text-[#003B5C]">{roi}</span>
            </div>
          )}
        </div>

        {/* Arrow */}
        <ChevronRight size={24} className="text-slate-400 group-hover:text-[#0077B6] group-hover:translate-x-1 transition-all mt-2" />
      </div>
    </motion.div>
  );
}
