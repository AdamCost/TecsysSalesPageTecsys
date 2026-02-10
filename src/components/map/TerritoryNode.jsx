import { useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { Star } from 'lucide-react';
import CSCCapabilityIcons from './CSCCapabilityIcons';
import HospitalCapabilityIcons from './HospitalCapabilityIcons';
import DeliveryCapabilityIcons from './DeliveryCapabilityIcons';
import HomeCapabilityIcons from './HomeCapabilityIcons';
import { useAssessmentContext } from '../../hooks/useAssessmentContext';

export default function TerritoryNode({ territory }) {
  const navigate = useNavigate();
  const Icon = Icons[territory.icon];
  const { hasAssessmentContext, isAreaRecommended, getAreaMaturity, getAreaScore, navigateWithContext } = useAssessmentContext();

  // Manufacturers and distributors are display-only (no detail pages)
  const isClickable = territory.id !== 'manufacturers' && territory.id !== 'distributors';

  // Assessment context data
  const isRecommended = isAreaRecommended(territory.id);
  const maturity = getAreaMaturity(territory.id);
  const score = getAreaScore(territory.id);

  const handleClick = () => {
    if (isClickable) {
      // Use navigateWithContext to preserve assessment data in URL
      if (hasAssessmentContext) {
        navigateWithContext(`/${territory.id}`);
      } else {
        navigate(`/${territory.id}`);
      }
    }
  };

  return (
    <div
      onClick={handleClick}
      className={`absolute transform -translate-x-1/2 -translate-y-1/2 group ${isClickable ? 'cursor-pointer' : 'cursor-default'}`}
      style={{ left: `${territory.position.x}%`, top: `${territory.position.y}%`, pointerEvents: 'auto' }}
    >
      {/* Icon-first design with larger icons */}
      <div className="flex flex-col items-center">
        {/* Main icon circle */}
        <div className="relative">
          {/* Maturity ring when assessment context exists */}
          {hasAssessmentContext && maturity && (
            <div
              className={`absolute -inset-1.5 rounded-full ${isRecommended ? 'animate-pulse' : ''}`}
              style={{
                background: `conic-gradient(${maturity.color} ${(score / 5) * 360}deg, #e2e8f0 0deg)`,
                opacity: 0.8
              }}
            />
          )}

          <div
            className={`relative w-24 h-24 rounded-full bg-white shadow-lg flex items-center justify-center transition-all duration-200 ${isClickable ? 'group-hover:shadow-xl group-hover:scale-110' : ''}`}
            style={{
              borderWidth: '3px',
              borderColor: hasAssessmentContext && maturity ? maturity.color : '#e2e8f0'
            }}
          >
            {Icon && <Icon size={48} className={`transition-colors ${hasAssessmentContext && maturity ? '' : 'text-[#4a4a4a]'} ${isClickable ? 'group-hover:text-[#003B5C]' : ''}`} style={hasAssessmentContext && maturity ? { color: maturity.color } : {}} />}
          </div>

          {/* Focus Area badge when recommended */}
          {hasAssessmentContext && isRecommended && (
            <div className="absolute -top-2 -right-2 px-2 py-0.5 bg-amber-400 text-white text-[10px] font-bold rounded-full flex items-center gap-1 shadow-md whitespace-nowrap">
              <Star size={10} className="fill-white" />
              Focus
            </div>
          )}

          {/* Score badge when assessment context exists */}
          {hasAssessmentContext && score !== null && (
            <div
              className="absolute -bottom-1 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full text-[10px] font-bold text-white shadow-sm"
              style={{ backgroundColor: maturity?.color || '#6B7280' }}
            >
              {score.toFixed(1)}
            </div>
          )}
        </div>

        {/* Label below icon */}
        <div className="mt-3 text-center">
          <h3 className={`font-bold text-base text-[#4a4a4a] transition-colors ${isClickable ? 'group-hover:text-[#003B5C]' : ''}`}>
            {territory.shortName}
          </h3>

          {/* ROI badge - elevated above flow arrows */}
          {territory.roiBadge && (
            <div className="mt-1 inline-block px-3 py-1 bg-white text-[#2D9C4A] rounded-full text-xs font-semibold shadow-md border border-[#2D9C4A]/30 relative z-30">
              {territory.roiBadge}
            </div>
          )}
        </div>

        {/* Capability Icons */}
        {territory.id === 'csc' && <CSCCapabilityIcons />}
        {territory.id === 'in-hospital' && <HospitalCapabilityIcons />}
        {territory.id === 'delivery' && <DeliveryCapabilityIcons />}
        {territory.id === 'home' && <HomeCapabilityIcons />}

        {/* Tooltip on hover - smart positioning based on node location */}
        <div
          className={`absolute w-52 bg-slate-800 text-white text-xs p-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 shadow-xl ${
            territory.position.x < 30
              ? 'left-full ml-4 top-1/2 -translate-y-1/2'
              : territory.position.x > 70
              ? 'right-full mr-4 top-1/2 -translate-y-1/2'
              : 'top-full mt-16 left-1/2 -translate-x-1/2'
          }`}
        >
          <p className="font-medium mb-1">{territory.name}</p>
          <p className="text-slate-300 text-[11px] leading-relaxed">{territory.description}</p>
          {/* Arrow - points toward the node */}
          <div className={`absolute border-8 border-transparent ${
            territory.position.x < 30
              ? '-left-4 top-1/2 -translate-y-1/2 border-r-slate-800'
              : territory.position.x > 70
              ? '-right-4 top-1/2 -translate-y-1/2 border-l-slate-800'
              : '-top-2 left-1/2 -translate-x-1/2 border-b-slate-800'
          }`}></div>
        </div>
      </div>
    </div>
  );
}
