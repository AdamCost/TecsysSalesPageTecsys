import { useParams } from 'react-router-dom';
import { territories } from '../../data/territories';
import { subAreas } from '../../data/subAreas';
import SubAreaCard from './SubAreaCard';
import Breadcrumb from '../layout/Breadcrumb';
import HospitalFlowDiagram from './HospitalFlowDiagram';
import * as Icons from 'lucide-react';
import { useAssessmentContext } from '../../hooks/useAssessmentContext';
import { AlertCircle, X } from 'lucide-react';

export default function TerritoryView() {
  const { territoryId } = useParams();
  const territory = territories.find(t => t.id === territoryId);
  const areaList = subAreas.filter(sa => sa.territoryId === territoryId);
  const TerritoryIcon = territory ? Icons[territory.icon] : null;
  const { hasAssessmentContext, isAreaRecommended, getAreaScore, getAreaMaturity, clearAssessmentContext } = useAssessmentContext();

  if (!territory) return <div className="p-8">Territory not found</div>;

  // Check if this is the Hospital (expandable territory) for special layout
  const isHospital = territory.expandable;

  // Get assessment data for this territory
  const territoryScore = getAreaScore(territoryId);
  const territoryMaturity = getAreaMaturity(territoryId);
  const isRecommendedTerritory = isAreaRecommended(territoryId);

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <Breadcrumb items={[{ label: territory.name }]} />

      {/* Assessment context banner */}
      {hasAssessmentContext && isRecommendedTerritory && (
        <div className="mb-6 p-4 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
              <AlertCircle size={20} className="text-amber-600" />
            </div>
            <div>
              <div className="font-semibold text-slate-800">Focus Area Based on Your Assessment</div>
              <div className="text-sm text-slate-600">
                Your score: <span className="font-medium" style={{ color: territoryMaturity?.color }}>{territoryScore?.toFixed(1)}</span>
                <span className="mx-2 text-slate-400">|</span>
                <span style={{ color: territoryMaturity?.color }}>{territoryMaturity?.label}</span>
                <span className="mx-2 text-slate-400">|</span>
                Recommended sub-areas are highlighted below
              </div>
            </div>
          </div>
          <button
            onClick={clearAssessmentContext}
            className="flex items-center gap-1 px-3 py-1.5 text-sm text-slate-600 hover:text-slate-800 hover:bg-white rounded-lg transition-colors"
          >
            <X size={14} />
            Clear
          </button>
        </div>
      )}

      {/* Territory header with icon */}
      <div className="mb-8 flex items-center gap-4">
        {TerritoryIcon && (
          <div className="w-16 h-16 rounded-full bg-[#003B5C]/10 flex items-center justify-center">
            <TerritoryIcon size={32} className="text-[#003B5C]" />
          </div>
        )}
        <div>
          <h1 className="text-3xl font-bold text-[#4a4a4a]">{territory.name}</h1>
          <p className="text-slate-600">{territory.description}</p>
        </div>
      </div>

      {/* Hospital Flow Diagram - shows internal supply flow (only for in-hospital, not home) */}
      {territoryId === 'in-hospital' && <HospitalFlowDiagram />}

      {/* Icon-first grid for Hospital, standard cards for others */}
      {isHospital ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {areaList.map((subArea) => (
            <SubAreaCard key={subArea.id} subArea={subArea} territoryId={territoryId} iconFirst />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {areaList.map((subArea) => (
            <SubAreaCard key={subArea.id} subArea={subArea} territoryId={territoryId} />
          ))}
        </div>
      )}
    </div>
  );
}
