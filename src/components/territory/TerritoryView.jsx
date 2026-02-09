import { useParams } from 'react-router-dom';
import { territories } from '../../data/territories';
import { subAreas } from '../../data/subAreas';
import SubAreaCard from './SubAreaCard';
import Breadcrumb from '../layout/Breadcrumb';
import HospitalFlowDiagram from './HospitalFlowDiagram';
import * as Icons from 'lucide-react';

export default function TerritoryView() {
  const { territoryId } = useParams();
  const territory = territories.find(t => t.id === territoryId);
  const areaList = subAreas.filter(sa => sa.territoryId === territoryId);
  const TerritoryIcon = territory ? Icons[territory.icon] : null;

  if (!territory) return <div className="p-8">Territory not found</div>;

  // Check if this is the Hospital (expandable territory) for special layout
  const isHospital = territory.expandable;

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <Breadcrumb items={[{ label: territory.name }]} />

      {/* Territory header with icon */}
      <div className="mb-8 flex items-center gap-4">
        {TerritoryIcon && (
          <div className="w-16 h-16 rounded-full bg-[#d32f2f]/10 flex items-center justify-center">
            <TerritoryIcon size={32} className="text-[#d32f2f]" />
          </div>
        )}
        <div>
          <h1 className="text-3xl font-bold text-[#4a4a4a]">{territory.name}</h1>
          <p className="text-slate-600">{territory.description}</p>
        </div>
      </div>

      {/* Hospital Flow Diagram - shows internal supply flow */}
      {isHospital && <HospitalFlowDiagram />}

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
