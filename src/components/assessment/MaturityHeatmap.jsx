import { motion } from 'framer-motion';
import { Warehouse, Building2, Truck, TrendingUp, BarChart3, Plug } from 'lucide-react';
import { maturityLevels, getMaturityLevel } from '../../data/assessment';

const territoryConfig = [
  { id: 'csc', name: 'CSC / Self-Distribution', icon: Warehouse, x: 25, y: 30 },
  { id: 'in-hospital', name: 'In-Hospital Supply Chain', icon: Building2, x: 75, y: 30 },
  { id: 'delivery', name: 'Delivery & Transportation', icon: Truck, x: 50, y: 65 },
];

const crossCuttingConfig = [
  { id: 'integration', name: 'Integration', icon: Plug },
  { id: 'analytics', name: 'Analytics', icon: BarChart3 },
  { id: 'consolidation', name: 'Consolidation', icon: TrendingUp },
];

export default function MaturityHeatmap({ scores, overallScore }) {
  const overallMaturity = getMaturityLevel(overallScore);

  return (
    <div className="space-y-8">
      {/* Overall Score */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl p-6 shadow-sm border border-slate-200"
      >
        <h3 className="text-lg font-semibold text-[#003B5C] mb-4">Overall Maturity</h3>
        <div className="flex items-center gap-6">
          <div
            className="w-24 h-24 rounded-full flex items-center justify-center text-white text-2xl font-bold"
            style={{ backgroundColor: overallMaturity.color }}
          >
            {overallScore.toFixed(1)}
          </div>
          <div>
            <div className="text-2xl font-semibold text-[#003B5C]">{overallMaturity.label}</div>
            <p className="text-slate-600 mt-1">{overallMaturity.description}</p>
          </div>
        </div>
      </motion.div>

      {/* Territory Heatmap */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-xl p-6 shadow-sm border border-slate-200"
      >
        <h3 className="text-lg font-semibold text-[#003B5C] mb-6">Territory Maturity</h3>

        <div className="relative h-80 bg-slate-50 rounded-lg overflow-hidden">
          {/* Background grid */}
          <div className="absolute inset-0 opacity-10">
            <svg width="100%" height="100%">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#003B5C" strokeWidth="1"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>

          {/* Territory nodes */}
          {territoryConfig.map((territory) => {
            const score = scores[territory.id] || 0;
            const maturity = getMaturityLevel(score);
            const Icon = territory.icon;

            return (
              <motion.div
                key={territory.id}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
                className="absolute transform -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${territory.x}%`, top: `${territory.y}%` }}
              >
                <div
                  className="w-32 h-32 rounded-xl flex flex-col items-center justify-center text-white shadow-lg"
                  style={{ backgroundColor: maturity.color }}
                >
                  <Icon className="w-8 h-8 mb-2" />
                  <div className="text-2xl font-bold">{score.toFixed(1)}</div>
                  <div className="text-xs opacity-90">{maturity.label}</div>
                </div>
                <div className="text-center mt-2 text-sm font-medium text-slate-700">
                  {territory.name}
                </div>
              </motion.div>
            );
          })}

          {/* Flow lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <defs>
              <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="#94a3b8" />
              </marker>
            </defs>
            {/* CSC to Hospital */}
            <line x1="35%" y1="30%" x2="65%" y2="30%" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4" markerEnd="url(#arrowhead)" />
            {/* CSC to Delivery */}
            <line x1="30%" y1="40%" x2="45%" y2="58%" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4" markerEnd="url(#arrowhead)" />
            {/* Delivery to Hospital */}
            <line x1="55%" y1="58%" x2="70%" y2="40%" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4" markerEnd="url(#arrowhead)" />
          </svg>
        </div>
      </motion.div>

      {/* Cross-cutting capabilities */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-xl p-6 shadow-sm border border-slate-200"
      >
        <h3 className="text-lg font-semibold text-[#003B5C] mb-4">Cross-Cutting Capabilities</h3>
        <div className="grid grid-cols-3 gap-4">
          {crossCuttingConfig.map((capability) => {
            const score = scores[capability.id] || 0;
            const maturity = getMaturityLevel(score);
            const Icon = capability.icon;

            return (
              <motion.div
                key={capability.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="p-4 rounded-lg border-2"
                style={{ borderColor: maturity.color, backgroundColor: `${maturity.color}10` }}
              >
                <div className="flex items-center gap-3 mb-2">
                  <Icon className="w-5 h-5" style={{ color: maturity.color }} />
                  <span className="font-medium text-slate-700">{capability.name}</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold" style={{ color: maturity.color }}>
                    {score.toFixed(1)}
                  </span>
                  <span className="text-sm text-slate-500">{maturity.label}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Legend */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-xl p-6 shadow-sm border border-slate-200"
      >
        <h3 className="text-lg font-semibold text-[#003B5C] mb-4">Maturity Level Legend</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {maturityLevels.map((level) => (
            <div key={level.id} className="flex items-start gap-3">
              <div
                className="w-4 h-4 rounded-full flex-shrink-0 mt-1"
                style={{ backgroundColor: level.color }}
              />
              <div>
                <div className="font-medium text-slate-700">{level.label}</div>
                <div className="text-xs text-slate-500">{level.range[0]}-{level.range[1]}</div>
                <div className="text-xs text-slate-400 mt-1">{level.description}</div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
