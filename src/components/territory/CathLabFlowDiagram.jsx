import { useState } from 'react';
import { Archive, ClipboardList, Activity, Receipt, RotateCcw } from 'lucide-react';

const nodes = [
  { id: 'storage', name: 'Smart Storage', icon: Archive, x: 12, y: 50, description: 'RFID • Barcode • Touch' },
  { id: 'case-prep', name: 'Case Prep', icon: ClipboardList, x: 35, y: 50, description: 'Pull for procedure' },
  { id: 'procedure', name: 'Procedure', icon: Activity, x: 60, y: 50, description: 'Point-of-use capture' },
  { id: 'documentation', name: 'Charge Capture', icon: Receipt, x: 85, y: 50, description: 'Auto billing' },
];

const flows = [
  {
    from: 'storage',
    to: 'case-prep',
    label: 'Pull for Case',
    items: ['Stents', 'Catheters', 'Guidewires', 'Balloons', 'Pacemaker leads']
  },
  {
    from: 'case-prep',
    to: 'procedure',
    label: 'To Procedure',
    items: ['Verified items', 'Lot/serial tracked', 'Expiry confirmed']
  },
  {
    from: 'procedure',
    to: 'documentation',
    isPrimary: true,
    label: 'Consumption Data',
    items: ['Implant serial #', 'Lot numbers', 'Quantity used', 'Patient record']
  },
];

const replenishmentFlow = {
  label: 'Auto Replenishment',
  items: ['Consignment reorder', 'Par level triggers', 'Vendor notification', 'Next-day delivery']
};

function Tooltip({ data, position, isReplenishment }) {
  if (!position) return null;

  return (
    <div
      className="fixed z-50 pointer-events-none"
      style={{ left: position.x, top: position.y - 10, transform: 'translate(-50%, -100%)' }}
    >
      <div className="bg-gray-900 text-white text-xs rounded-lg shadow-xl px-3 py-2">
        <div className="font-semibold text-cyan-300 mb-1 border-b border-gray-700 pb-1">
          {data.label}
        </div>
        <ul className="space-y-0.5">
          {data.items.map((item, idx) => (
            <li key={idx} className="flex items-center gap-1.5">
              <span className="w-1 h-1 bg-cyan-400 rounded-full flex-shrink-0" />
              <span className="text-gray-200">{item}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="w-2 h-2 bg-gray-900 rotate-45 mx-auto -mt-1" />
    </div>
  );
}

export default function CathLabFlowDiagram() {
  const [tooltip, setTooltip] = useState({ data: null, position: null });

  const getNode = (id) => nodes.find(n => n.id === id);

  const handleMouseMove = (e, data) => {
    setTooltip({ data, position: { x: e.clientX, y: e.clientY } });
  };

  const handleMouseLeave = () => {
    setTooltip({ data: null, position: null });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 mb-6">
      <div className="px-4 py-3 bg-slate-50 border-b border-slate-200">
        <h3 className="font-semibold text-[#4a4a4a] flex items-center gap-2">
          <Activity size={18} className="text-[#003B5C]" />
          Cath Lab / IR Workflow
        </h3>
        <p className="text-sm text-slate-500 mt-1">Hover arrows to see item details</p>
      </div>

      <div className="relative px-4" style={{ height: '200px' }}>
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <defs>
            <marker id="cath-arrow" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#003B5C" fillOpacity="0.6" />
            </marker>
            <marker id="cath-arrow-green" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#2D9C4A" fillOpacity="0.6" />
            </marker>
            <style>
              {`
                @keyframes cath-dash {
                  to { stroke-dashoffset: -20; }
                }
                .cath-flow {
                  animation: cath-dash 1.5s linear infinite;
                }
                @keyframes cath-dash-reverse {
                  to { stroke-dashoffset: 20; }
                }
                .cath-flow-reverse {
                  animation: cath-dash-reverse 2s linear infinite;
                }
              `}
            </style>
          </defs>

          {/* Forward flows */}
          {flows.map((flow, idx) => {
            const from = getNode(flow.from);
            const to = getNode(flow.to);
            if (!from || !to) return null;

            const strokeWidth = flow.isPrimary ? 2 : 1.5;
            const opacity = flow.isPrimary ? 0.7 : 0.5;
            const isHovered = tooltip.data === flow;

            return (
              <g key={idx}>
                <path
                  d={`M ${from.x + 6} ${from.y} L ${to.x - 6} ${to.y}`}
                  fill="none"
                  stroke="transparent"
                  strokeWidth={15}
                  className="cursor-pointer"
                  style={{ pointerEvents: 'stroke' }}
                  onMouseMove={(e) => handleMouseMove(e, flow)}
                  onMouseLeave={handleMouseLeave}
                />
                <path
                  d={`M ${from.x + 6} ${from.y} L ${to.x - 6} ${to.y}`}
                  fill="none"
                  stroke={isHovered ? '#003B5C' : '#003B5C'}
                  strokeWidth={isHovered ? strokeWidth + 0.5 : strokeWidth}
                  strokeDasharray="6,4"
                  strokeOpacity={isHovered ? 0.9 : opacity}
                  markerEnd="url(#cath-arrow)"
                  className="cath-flow"
                  vectorEffect="non-scaling-stroke"
                  style={{ pointerEvents: 'none' }}
                />
              </g>
            );
          })}

          {/* Replenishment loop (curved path from documentation back to cabinet) */}
          <g>
            <path
              d="M 85 55 Q 85 80, 50 80 Q 12 80, 12 55"
              fill="none"
              stroke="transparent"
              strokeWidth={12}
              className="cursor-pointer"
              style={{ pointerEvents: 'stroke' }}
              onMouseMove={(e) => handleMouseMove(e, replenishmentFlow)}
              onMouseLeave={handleMouseLeave}
            />
            <path
              d="M 85 55 Q 85 80, 50 80 Q 12 80, 12 55"
              fill="none"
              stroke={tooltip.data === replenishmentFlow ? '#1e7a3a' : '#2D9C4A'}
              strokeWidth={tooltip.data === replenishmentFlow ? 2 : 1.5}
              strokeDasharray="6,4"
              strokeOpacity={tooltip.data === replenishmentFlow ? 0.8 : 0.5}
              markerEnd="url(#cath-arrow-green)"
              className="cath-flow-reverse"
              vectorEffect="non-scaling-stroke"
              style={{ pointerEvents: 'none' }}
            />
          </g>
        </svg>

        {/* Node circles */}
        {nodes.map((node) => {
          const Icon = node.icon;
          return (
            <div
              key={node.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 group"
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
            >
              <div className="flex flex-col items-center">
                <div className="w-11 h-11 rounded-full bg-white shadow-md border-2 border-slate-200 flex items-center justify-center transition-all duration-200 group-hover:shadow-lg group-hover:border-[#003B5C]">
                  <Icon size={20} className="text-slate-600 group-hover:text-[#003B5C] transition-colors" />
                </div>
                <span className="mt-1 text-[10px] font-medium text-slate-700 text-center whitespace-nowrap">
                  {node.name}
                </span>
                <span className="text-[9px] text-slate-400">{node.description}</span>
              </div>
            </div>
          );
        })}

        {/* Replenishment label */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
          <RotateCcw size={12} className="text-[#2D9C4A]" />
          <span className="text-[10px] text-[#2D9C4A] font-medium">Auto Replenishment Loop</span>
        </div>
      </div>

      {/* Key metrics */}
      <div className="px-4 py-3 bg-slate-50 border-t border-slate-200 flex gap-4 text-xs">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 bg-[#003B5C] rounded-full"></span>
          <span className="text-slate-600">Procedure flow</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 bg-[#2D9C4A] rounded-full"></span>
          <span className="text-slate-600">Replenishment</span>
        </div>
        <div className="ml-auto text-slate-500">
          Hardware agnostic • Consignment + owned
        </div>
      </div>

      {tooltip.data && <Tooltip data={tooltip.data} position={tooltip.position} />}
    </div>
  );
}
