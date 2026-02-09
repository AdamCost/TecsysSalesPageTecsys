import { territories, crossCuttingLayers } from '../../data/territories';
import TerritoryNode from './TerritoryNode';
import CrossCuttingBar from './CrossCuttingBar';

export default function MapView() {
  return (
    <div className="relative min-h-[calc(100vh-80px)] bg-gradient-to-br from-slate-50 to-slate-100 pb-24">
      {/* Flow arrows SVG */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
        <defs>
          <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="#d32f2f" fillOpacity="0.5" />
          </marker>
        </defs>
        {/* CSC to Hospital */}
        <line x1="28%" y1="38%" x2="52%" y2="38%" stroke="#d32f2f" strokeWidth="2" strokeDasharray="8,4" strokeOpacity="0.4" markerEnd="url(#arrowhead)" />
        {/* CSC to Delivery */}
        <line x1="22%" y1="50%" x2="38%" y2="65%" stroke="#d32f2f" strokeWidth="2" strokeDasharray="8,4" strokeOpacity="0.4" markerEnd="url(#arrowhead)" />
        {/* Hospital to Delivery */}
        <line x1="58%" y1="50%" x2="48%" y2="65%" stroke="#d32f2f" strokeWidth="2" strokeDasharray="8,4" strokeOpacity="0.4" markerEnd="url(#arrowhead)" />
      </svg>

      {/* Territory Nodes */}
      <div className="relative" style={{ height: 'calc(100vh - 180px)', minHeight: '500px', zIndex: 2 }}>
        {territories.map((territory) => (
          <TerritoryNode key={territory.id} territory={territory} />
        ))}
      </div>

      {/* Cross-cutting bar */}
      <CrossCuttingBar layers={crossCuttingLayers} />
    </div>
  );
}
