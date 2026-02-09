import { useNavigate } from 'react-router-dom';
import { PackageOpen, Package, HeartPulse, Activity, Syringe, Pill } from 'lucide-react';

const nodes = [
  { id: 'receiving', name: 'Receiving', icon: PackageOpen, x: 15, y: 50, subArea: 'receiving' },
  { id: 'central-store', name: 'Central Store', icon: Package, x: 40, y: 50, subArea: 'central-store' },
  { id: 'nursing-units', name: 'Nursing', icon: HeartPulse, x: 78, y: 18, subArea: 'nursing-units' },
  { id: 'cath-lab-ir', name: 'Cath Lab', icon: Activity, x: 78, y: 39, subArea: 'cath-lab-ir' },
  { id: 'operating-rooms', name: 'OR', icon: Syringe, x: 78, y: 60, subArea: 'operating-rooms' },
  { id: 'hospital-pharmacy', name: 'Pharmacy', icon: Pill, x: 78, y: 81, subArea: 'hospital-pharmacy' },
];

const flows = [
  { from: 'receiving', to: 'central-store', isPrimary: true },
  { from: 'central-store', to: 'nursing-units' },
  { from: 'central-store', to: 'cath-lab-ir' },
  { from: 'central-store', to: 'operating-rooms' },
  { from: 'central-store', to: 'hospital-pharmacy' },
];

export default function HospitalFlowDiagram() {
  const navigate = useNavigate();

  const getNode = (id) => nodes.find(n => n.id === id);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 mb-8">
      <div className="px-4 py-3 bg-slate-50 border-b border-slate-200">
        <h3 className="font-semibold text-[#4a4a4a] flex items-center gap-2">
          <Package size={18} className="text-[#d32f2f]" />
          Hospital Supply Flow
        </h3>
        <p className="text-sm text-slate-500 mt-1">Click any area to explore value propositions</p>
      </div>

      <div className="relative px-4" style={{ height: '360px' }}>
        {/* SVG for flow arrows */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <defs>
            <marker id="hospital-arrow" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#d32f2f" fillOpacity="0.6" />
            </marker>
            <style>
              {`
                @keyframes hospital-dash {
                  to { stroke-dashoffset: -20; }
                }
                .hospital-flow {
                  animation: hospital-dash 1.5s linear infinite;
                }
              `}
            </style>
          </defs>

          {flows.map((flow, idx) => {
            const from = getNode(flow.from);
            const to = getNode(flow.to);
            if (!from || !to) return null;

            const strokeWidth = flow.isPrimary ? 2 : 1.5;
            const opacity = flow.isPrimary ? 0.7 : 0.5;

            // Calculate control point for curved paths
            const midX = (from.x + to.x) / 2;
            const midY = (from.y + to.y) / 2;

            return (
              <path
                key={idx}
                d={`M ${from.x + 8} ${from.y} Q ${midX} ${midY}, ${to.x - 8} ${to.y}`}
                fill="none"
                stroke="#d32f2f"
                strokeWidth={strokeWidth}
                strokeDasharray="6,4"
                strokeOpacity={opacity}
                markerEnd="url(#hospital-arrow)"
                className="hospital-flow"
                vectorEffect="non-scaling-stroke"
              />
            );
          })}
        </svg>

        {/* Node circles */}
        {nodes.map((node) => {
          const Icon = node.icon;
          return (
            <div
              key={node.id}
              onClick={() => navigate(`/in-hospital/${node.subArea}`)}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
            >
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-white shadow-md border-2 border-slate-200 flex items-center justify-center transition-all duration-200 group-hover:shadow-lg group-hover:border-[#d32f2f] group-hover:scale-110">
                  <Icon size={22} className="text-slate-600 group-hover:text-[#d32f2f] transition-colors" />
                </div>
                <span className="mt-1 text-[11px] font-medium text-slate-700 group-hover:text-[#d32f2f] transition-colors text-center whitespace-nowrap">
                  {node.name}
                </span>
              </div>
            </div>
          );
        })}

        {/* Flow labels */}
        <div className="absolute top-2 right-4 flex items-center gap-2 text-xs text-slate-400">
          <span>Goods flow</span>
          <svg width="30" height="10">
            <line x1="0" y1="5" x2="25" y2="5" stroke="#d32f2f" strokeWidth="1.5" strokeDasharray="4,2" />
          </svg>
        </div>
      </div>
    </div>
  );
}
