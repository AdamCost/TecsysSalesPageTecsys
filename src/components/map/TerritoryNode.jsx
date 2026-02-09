import { useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';
import CSCCapabilityIcons from './CSCCapabilityIcons';
import HospitalCapabilityIcons from './HospitalCapabilityIcons';

export default function TerritoryNode({ territory }) {
  const navigate = useNavigate();
  const Icon = Icons[territory.icon];

  return (
    <div
      onClick={() => navigate(`/${territory.id}`)}
      className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
      style={{ left: `${territory.position.x}%`, top: `${territory.position.y}%` }}
    >
      {/* Icon-first design with larger icons */}
      <div className="flex flex-col items-center">
        {/* Main icon circle */}
        <div className="relative">
          <div className="w-24 h-24 rounded-full bg-white shadow-lg border-3 border-slate-200 flex items-center justify-center transition-all duration-200 group-hover:shadow-xl group-hover:border-[#d32f2f] group-hover:scale-110">
            {Icon && <Icon size={48} className="text-[#4a4a4a] group-hover:text-[#d32f2f] transition-colors" />}
          </div>

          {/* Expand indicator for Hospital */}
          {territory.expandable && (
            <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-[#d32f2f] rounded-full flex items-center justify-center shadow-md">
              <Icons.ChevronDown size={18} className="text-white" />
            </div>
          )}

          {/* Source indicator */}
          {territory.isSource && (
            <div className="absolute -top-1 -left-1 w-6 h-6 bg-slate-600 rounded-full flex items-center justify-center">
              <Icons.CircleDot size={14} className="text-white" />
            </div>
          )}
        </div>

        {/* Label below icon */}
        <div className="mt-3 text-center">
          <h3 className="font-bold text-base text-[#4a4a4a] group-hover:text-[#d32f2f] transition-colors">
            {territory.shortName}
          </h3>

          {/* ROI badge */}
          {territory.roiBadge && (
            <div className="mt-1 inline-block px-2 py-0.5 bg-[#2D9C4A]/10 text-[#2D9C4A] rounded-full text-xs font-medium">
              {territory.roiBadge}
            </div>
          )}
        </div>

        {/* Capability Icons */}
        {territory.id === 'csc' && <CSCCapabilityIcons />}
        {territory.id === 'in-hospital' && <HospitalCapabilityIcons />}

        {/* Tooltip on hover */}
        <div className="absolute top-full mt-20 left-1/2 -translate-x-1/2 w-48 bg-slate-800 text-white text-xs p-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 shadow-xl">
          <p className="font-medium mb-1">{territory.name}</p>
          <p className="text-slate-300 text-[11px] leading-relaxed">{territory.description}</p>
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 border-8 border-transparent border-b-slate-800"></div>
        </div>
      </div>
    </div>
  );
}
