import { territories, crossCuttingLayers } from '../../data/territories';
import TerritoryNode from './TerritoryNode';
import CrossCuttingBar from './CrossCuttingBar';

export default function MapView() {
  return (
    <div className="relative min-h-[calc(100vh-80px)] bg-gradient-to-br from-slate-50 to-slate-100 pb-24">
      {/* Flow arrows SVG - horizontal flow left to right */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
        <defs>
          <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="#d32f2f" fillOpacity="0.6" />
          </marker>
          {/* Animated dash pattern */}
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

        {/* MFG → Distributor */}
        <line
          x1="18%" y1="45%" x2="30%" y2="45%"
          stroke="#d32f2f" strokeWidth="2" strokeDasharray="8,4"
          strokeOpacity="0.5" markerEnd="url(#arrowhead)"
          className="flow-arrow"
        />

        {/* Distributor → CSC */}
        <line
          x1="43%" y1="45%" x2="55%" y2="45%"
          stroke="#d32f2f" strokeWidth="2" strokeDasharray="8,4"
          strokeOpacity="0.5" markerEnd="url(#arrowhead)"
          className="flow-arrow"
        />

        {/* CSC → Hospital */}
        <line
          x1="68%" y1="45%" x2="80%" y2="45%"
          stroke="#d32f2f" strokeWidth="3" strokeDasharray="8,4"
          strokeOpacity="0.7" markerEnd="url(#arrowhead)"
          className="flow-arrow"
        />

        {/* MFG → CSC (direct, curved above) */}
        <path
          d="M 18% 40% Q 40% 25%, 55% 40%"
          fill="none" stroke="#d32f2f" strokeWidth="1.5" strokeDasharray="6,4"
          strokeOpacity="0.35" markerEnd="url(#arrowhead)"
          className="flow-arrow"
        />

        {/* Distributor → Hospital (direct, curved below) */}
        <path
          d="M 43% 50% Q 60% 65%, 80% 50%"
          fill="none" stroke="#d32f2f" strokeWidth="1.5" strokeDasharray="6,4"
          strokeOpacity="0.35" markerEnd="url(#arrowhead)"
          className="flow-arrow"
        />
      </svg>

      {/* Flow label */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 flex items-center gap-2 text-slate-500 text-sm z-10">
        <span className="font-medium">Supply Chain Flow</span>
        <svg width="40" height="12">
          <line x1="0" y1="6" x2="35" y2="6" stroke="#d32f2f" strokeWidth="2" strokeDasharray="4,2" markerEnd="url(#arrowhead)" />
        </svg>
      </div>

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
