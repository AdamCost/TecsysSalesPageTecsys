import * as Icons from 'lucide-react';
import { technologies } from '../../data/technologies';

const techIcons = {
  barcode: 'ScanBarcode',
  rfid: 'Wifi',
  touchscreen: 'Monitor',
  mobile: 'Smartphone',
  voice: 'Mic',
  automation: 'Cog',
  integration: 'Link',
  esl: 'Tag'
};

const strategyLabels = {
  periodic: { label: 'PAR', color: 'bg-amber-100 text-amber-700', tooltip: 'Periodic counting (PAR/Kanban)' },
  perpetual: { label: 'Real-time', color: 'bg-emerald-100 text-emerald-700', tooltip: 'Perpetual inventory (unitary capture)' }
};

export default function TechBar({ areaId }) {
  const areaTech = technologies[areaId] || [];
  if (areaTech.length === 0) return null;

  const hasMixedStrategies = new Set(areaTech.map(t => t.strategy)).size > 1;

  return (
    <div className="bg-slate-50 rounded-xl p-4">
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-sm font-medium text-slate-500">Data Capture Technologies</h4>
        {hasMixedStrategies && (
          <div className="flex gap-2 text-xs">
            <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-700">PAR = Periodic</span>
            <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-700">Real-time = Perpetual</span>
          </div>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        {areaTech.map((tech, index) => {
          const iconName = techIcons[tech.type] || 'Box';
          const Icon = Icons[iconName];
          const strategy = strategyLabels[tech.strategy];
          return (
            <div
              key={index}
              className="flex items-center gap-2 px-3 py-2 bg-white rounded-lg border border-slate-200 group relative"
              title={`${tech.description}${strategy ? ` (${strategy.tooltip})` : ''}`}
            >
              {Icon && <Icon size={16} className="text-[#003B5C]" />}
              <span className="text-sm text-slate-700">{tech.name}</span>
              {strategy && (
                <span className={`text-xs px-1.5 py-0.5 rounded ${strategy.color}`}>
                  {strategy.label}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
