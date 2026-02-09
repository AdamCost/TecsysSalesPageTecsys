import * as Icons from 'lucide-react';
import { technologies } from '../../data/technologies';

const techIcons = { barcode: 'ScanBarcode', rfid: 'Wifi', touchscreen: 'Monitor', mobile: 'Smartphone', voice: 'Mic', automation: 'Cog', integration: 'Link' };

export default function TechBar({ areaId }) {
  const areaTech = technologies[areaId] || [];
  if (areaTech.length === 0) return null;

  return (
    <div className="bg-slate-50 rounded-xl p-4">
      <h4 className="text-sm font-medium text-slate-500 mb-3">Data Capture Technologies</h4>
      <div className="flex flex-wrap gap-2">
        {areaTech.map((tech, index) => {
          const iconName = techIcons[tech.type] || 'Box';
          const Icon = Icons[iconName];
          return (
            <div key={index} className="flex items-center gap-2 px-3 py-2 bg-white rounded-lg border border-slate-200" title={tech.description}>
              {Icon && <Icon size={16} className="text-[#d32f2f]" />}
              <span className="text-sm text-slate-700">{tech.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
