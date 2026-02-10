import { useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { Star } from 'lucide-react';
import { useValueProps } from '../../hooks/useValueProps';
import { useAssessmentContext } from '../../hooks/useAssessmentContext';

// Map sub-areas to their operations hubs (skip intermediate page)
const hubRoutes = {
  'operating-rooms': '/in-hospital/operating-rooms/operations-hub',
  'cath-lab-ir': '/in-hospital/cath-lab-ir/operations-hub',
  'hospital-pharmacy': '/in-hospital/hospital-pharmacy/operations-hub',
  'nursing-units': '/in-hospital/nursing-units/supply-tech',
  'pharmacy-ops': '/csc/operations-hub',
  'surgical-case-picking': '/csc/operations-hub',
  'automation-medsurg': '/csc/operations-hub',
  'delivery-tracking': '/delivery/operations-hub',
  'courier-dispatch': '/delivery/operations-hub',
};

export default function SubAreaCard({ subArea, territoryId, iconFirst = false }) {
  const navigate = useNavigate();
  const Icon = Icons[subArea.icon];
  const valueProps = useValueProps(subArea.id);
  const topValueProp = valueProps[0];
  const { isSubAreaRecommended, getSubAreaRecommendation, hasAssessmentContext, navigateWithContext } = useAssessmentContext();

  const isRecommended = isSubAreaRecommended(subArea.id, territoryId);
  const recommendation = getSubAreaRecommendation(subArea.id, territoryId);

  // Route directly to hub if available, otherwise to detail view
  // Preserve assessment context in URL when navigating
  const handleClick = () => {
    const hubRoute = hubRoutes[subArea.id];
    const targetRoute = hubRoute || `/${territoryId}/${subArea.id}`;

    if (hasAssessmentContext) {
      navigateWithContext(targetRoute);
    } else {
      navigate(targetRoute);
    }
  };

  // Icon-first compact design (for Hospital sub-areas)
  if (iconFirst) {
    return (
      <div
        onClick={handleClick}
        className="cursor-pointer group"
      >
        <div className={`relative flex flex-col items-center p-4 bg-white rounded-xl shadow-md border-2 transition-all duration-200 hover:shadow-lg hover:border-[#003B5C] hover:scale-105 ${isRecommended ? 'border-amber-400 ring-2 ring-amber-200' : 'border-slate-100'}`}>
          {/* Recommended badge */}
          {isRecommended && (
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-amber-400 rounded-full flex items-center justify-center shadow-sm">
              <Star size={12} className="text-white fill-white" />
            </div>
          )}

          {/* Large icon */}
          <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-3 group-hover:bg-[#003B5C]/10 transition-colors ${isRecommended ? 'bg-amber-50' : 'bg-slate-50'}`}>
            {Icon && <Icon size={32} className={`group-hover:text-[#003B5C] transition-colors ${isRecommended ? 'text-amber-600' : 'text-[#4a4a4a]'}`} />}
          </div>

          {/* Name */}
          <h3 className="font-semibold text-sm text-center text-[#4a4a4a] group-hover:text-[#003B5C] transition-colors">
            {subArea.name}
          </h3>
        </div>

        {/* Tooltip on hover */}
        <div className="relative">
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-48 bg-slate-800 text-white text-xs p-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 shadow-xl">
            <p className="text-slate-300 leading-relaxed">{subArea.description}</p>
            {topValueProp && (
              <p className="mt-2 text-[#003B5C] font-medium text-[11px]">{topValueProp.statement}</p>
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
      onClick={handleClick}
      className={`relative bg-white rounded-xl shadow-md border-2 p-5 cursor-pointer transition-all duration-200 hover:shadow-lg hover:border-[#003B5C] hover:scale-[1.02] group ${isRecommended ? 'border-amber-400 ring-2 ring-amber-200' : 'border-slate-100'}`}
    >
      {/* Recommended badge */}
      {isRecommended && (
        <div className="absolute -top-2 -right-2 px-2 py-0.5 bg-amber-400 text-white text-xs font-medium rounded-full flex items-center gap-1 shadow-sm">
          <Star size={10} className="fill-white" />
          Recommended
        </div>
      )}

      <div className="flex items-center gap-3 mb-3">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center group-hover:bg-[#003B5C]/10 transition-colors ${isRecommended ? 'bg-amber-50' : 'bg-slate-50'}`}>
          {Icon && <Icon size={24} className={`group-hover:text-[#003B5C] transition-colors ${isRecommended ? 'text-amber-600' : 'text-[#4a4a4a]'}`} />}
        </div>
        <h3 className="font-bold text-lg text-[#4a4a4a] group-hover:text-[#003B5C] transition-colors">
          {subArea.name}
        </h3>
      </div>
      <p className="text-sm text-slate-600 mb-3">{subArea.description}</p>

      {/* Show recommendation headline if available, otherwise top value prop */}
      {recommendation?.headline ? (
        <p className="text-sm text-amber-700 font-medium line-clamp-2">{recommendation.headline}</p>
      ) : topValueProp && (
        <p className="text-sm text-[#003B5C] font-medium line-clamp-2">{topValueProp.statement}</p>
      )}

      {/* ROI metric from recommendation */}
      {recommendation?.roi && (
        <div className="mt-2 inline-flex items-center gap-1 px-2 py-0.5 bg-green-100 text-green-700 text-xs font-medium rounded">
          {recommendation.roi}
        </div>
      )}
    </div>
  );
}
