import { useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';

export default function TerritoryNode({ territory }) {
  const navigate = useNavigate();
  const Icon = Icons[territory.icon];

  return (
    <div
      onClick={() => navigate(`/${territory.id}`)}
      className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
      style={{ left: `${territory.position.x}%`, top: `${territory.position.y}%` }}
    >
      <div className="bg-white rounded-2xl shadow-lg border-2 border-slate-200 p-6 w-56 transition-all duration-200 hover:shadow-xl hover:border-[#d32f2f] hover:scale-105">
        <div className="flex items-center gap-3 mb-3">
          {Icon && (
            <div className="w-12 h-12 rounded-xl bg-[#E8F4F8] flex items-center justify-center">
              <Icon size={24} className="text-[#4a4a4a]" />
            </div>
          )}
          <h3 className="font-bold text-lg text-[#4a4a4a]">{territory.shortName}</h3>
        </div>
        <p className="text-sm text-slate-600 line-clamp-2 mb-3">{territory.description}</p>
        {territory.roiBadge && (
          <div className="inline-block px-3 py-1 bg-[#2D9C4A]/10 text-[#2D9C4A] rounded-full text-sm font-medium">
            {territory.roiBadge}
          </div>
        )}
      </div>
    </div>
  );
}
