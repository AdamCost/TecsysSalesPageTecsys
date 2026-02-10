import { useParams } from 'react-router-dom';
import { territories } from '../../data/territories';
import { subAreas } from '../../data/subAreas';
import { useValueProps } from '../../hooks/useValueProps';
import Breadcrumb from '../layout/Breadcrumb';
import ValuePropList from './ValuePropList';
import TechBar from './TechBar';
import CustomerLogos from './CustomerLogos';
import CompetitivePanel from './CompetitivePanel';
import HardwareValueBar from './HardwareValueBar';
import ORWorkflowDiagram from './ORWorkflowDiagram';
import CathLabFlowDiagram from '../territory/CathLabFlowDiagram';
import NursingWorkflowDiagram from './NursingWorkflowDiagram';
import CSCWorkflowDiagram from './CSCWorkflowDiagram';
import CathLabEntryCard from './CathLabEntryCard';
import PharmacyEntryCard from './PharmacyEntryCard';
import DeliveryEntryCard from './DeliveryEntryCard';
import OREntryCard from './OREntryCard';
import CSCEntryCard from './CSCEntryCard';

export default function AreaDetailView() {
  const { territoryId, subAreaId } = useParams();
  const territory = territories.find(t => t.id === territoryId);
  const subArea = subAreas.find(sa => sa.id === subAreaId);
  const valueProps = useValueProps(subAreaId);

  if (!territory || !subArea) return <div className="p-8">Area not found</div>;

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <Breadcrumb items={[
        { label: territory.name, href: `/${territoryId}` },
        { label: subArea.name }
      ]} />

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#4a4a4a] mb-2">{subArea.name}</h1>
        <p className="text-slate-600 text-lg">{subArea.description}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Workflow Diagrams for specific areas */}
          {subAreaId === 'operating-rooms' && <ORWorkflowDiagram />}
          {subAreaId === 'cath-lab-ir' && <CathLabFlowDiagram />}
          {subAreaId === 'nursing-units' && <NursingWorkflowDiagram />}
          {territoryId === 'csc' && <CSCWorkflowDiagram />}

          {/* Entry Point Cards to Operations Hubs */}
          {subAreaId === 'operating-rooms' && <OREntryCard />}
          {subAreaId === 'cath-lab-ir' && <CathLabEntryCard />}
          {subAreaId === 'hospital-pharmacy' && <PharmacyEntryCard />}
          {territoryId === 'delivery' && <DeliveryEntryCard />}
          {territoryId === 'csc' && <CSCEntryCard />}

          <h2 className="text-xl font-semibold text-[#4a4a4a]">Value Propositions</h2>
          <ValuePropList valueProps={valueProps} />

          {/* Hardware Value Bar - shows for all areas with technologies */}
          <HardwareValueBar areaId={subAreaId} />
        </div>

        <div className="space-y-6">
          <TechBar areaId={subAreaId} />
          <CustomerLogos areaId={subAreaId} territoryId={territoryId} />
          <CompetitivePanel areaId={subAreaId} />
        </div>
      </div>
    </div>
  );
}
