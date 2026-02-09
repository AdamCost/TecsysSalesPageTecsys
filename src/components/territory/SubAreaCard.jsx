import { useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { useValueProps } from '../../hooks/useValueProps';

export default function SubAreaCard({ subArea, territoryId, iconFirst = false }) {
  const navigate = useNavigate();
  const Icon = Icons[subArea.icon];
  const valueProps = useValueProps(subArea.id);
  const topValueProp = valueProps[0];

  // Icon-first compact design (for Hospital sub-areas)
  if (iconFirst) {
    return (
      <div
        onClick={() => navigate(`/${territoryId}/${subArea.id}`)}
        className="cursor-pointer group"
      >
        <div className="flex flex-col items-center p-4 bg-white rounded-xl shadow-md border-2 border-slate-100 transition-all duration-200 hover:shadow-lg hover:border-[#d32f2f] hover:scale-105">
          {/* Large icon */}
          <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center mb-3 group-hover:bg-[#d32f2f]/10 transition-colors">
            {Icon && <Icon size={32} className="text-[#4a4a4a] group-hover:text-[#d32f2f] transition-colors" />}
          </div>

          {/* Name */}
          <h3 className="font-semibold text-sm text-center text-[#4a4a4a] group-hover:text-[#d32f2f] transition-colors">
            {subArea.name}
          </h3>
        </div>

        {/* Tooltip on hover */}
        <div className="relative">
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-48 bg-slate-800 text-white text-xs p-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 shadow-xl">
            <p className="text-slate-300 leading-relaxed">{subArea.description}</p>
            {topValueProp && (
              <p className="mt-2 text-[#d32f2f] font-medium text-[11px]">{topValueProp.statement}</p>
            )}
            <div className="absolute -top-2 left-1/2 -translate-x-1/2 border-8 border-transparent border-b-slate-800"></div>
          </div>
        </div>
      </div>
    );
  }

  // Standard card design (for CSC and other territories)
  return (
    <div
      onClick={() => navigate(`/${territoryId}/${subArea.id}`)}
      className="bg-white rounded-xl shadow-md border-2 border-slate-100 p-5 cursor-pointer transition-all duration-200 hover:shadow-lg hover:border-[#d32f2f] hover:scale-[1.02] group"
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center group-hover:bg-[#d32f2f]/10 transition-colors">
          {Icon && <Icon size={24} className="text-[#4a4a4a] group-hover:text-[#d32f2f] transition-colors" />}
        </div>
        <h3 className="font-bold text-lg text-[#4a4a4a] group-hover:text-[#d32f2f] transition-colors">
          {subArea.name}
        </h3>
      </div>
      <p className="text-sm text-slate-600 mb-3">{subArea.description}</p>
      {topValueProp && (
        <p className="text-sm text-[#d32f2f] font-medium line-clamp-2">{topValueProp.statement}</p>
      )}
    </div>
  );
}
