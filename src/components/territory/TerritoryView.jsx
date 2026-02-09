import { useParams } from 'react-router-dom';
import { territories } from '../../data/territories';
import { subAreas } from '../../data/subAreas';
import SubAreaCard from './SubAreaCard';
import Breadcrumb from '../layout/Breadcrumb';

export default function TerritoryView() {
  const { territoryId } = useParams();
  const territory = territories.find(t => t.id === territoryId);
  const areaList = subAreas.filter(sa => sa.territoryId === territoryId);

  if (!territory) return <div className="p-8">Territory not found</div>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <Breadcrumb items={[{ label: territory.name }]} />
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#4a4a4a] mb-2">{territory.name}</h1>
        <p className="text-slate-600">{territory.description}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {areaList.map((subArea) => (
          <SubAreaCard key={subArea.id} subArea={subArea} territoryId={territoryId} />
        ))}
      </div>
    </div>
  );
}
