import { territories, crossCuttingLayers, inventoryFlows } from '../../data/territories';
import TerritoryNode from './TerritoryNode';
import CrossCuttingBar from './CrossCuttingBar';
import FlowArrow from './FlowArrow';

export default function MapView() {
  return (
    <div className="relative min-h-[calc(100vh-80px)] bg-gradient-to-br from-slate-50 to-slate-100 pb-24">
      {/* Flow arrows SVG with viewBox for coordinate system */}
      <svg
        className="absolute inset-0 w-full h-full"
        style={{ zIndex: 5 }}
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <defs>
          <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="#003B5C" fillOpacity="0.7" />
          </marker>
          <style>
            {`
              @keyframes dash {
                to { stroke-dashoffset: -24; }
              }
              .flow-arrow {
                animation: dash 1s linear infinite;
              }
            `}
          </style>
        </defs>

        {/* Render arrows dynamically from inventoryFlows data */}
        {inventoryFlows.map((flow) => (
          <FlowArrow key={flow.id} flow={flow} />
        ))}
      </svg>

      {/* Flow label */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 flex items-center gap-2 text-slate-500 text-sm z-10">
        <span className="font-medium">Supply Chain Flow</span>
        <svg width="40" height="12">
          <defs>
            <marker id="arrowhead-small" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#003B5C" />
            </marker>
          </defs>
          <line x1="0" y1="6" x2="35" y2="6" stroke="#003B5C" strokeWidth="2" strokeDasharray="4,2" markerEnd="url(#arrowhead-small)" />
        </svg>
      </div>

      {/* Territory Nodes */}
      <div className="relative" style={{ height: 'calc(100vh - 180px)', minHeight: '500px', zIndex: 10, pointerEvents: 'none' }}>
        {territories.map((territory) => (
          <TerritoryNode key={territory.id} territory={territory} />
        ))}
      </div>

      {/* Cross-cutting bar */}
      <CrossCuttingBar layers={crossCuttingLayers} />
    </div>
  );
}
