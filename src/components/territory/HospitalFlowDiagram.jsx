import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PackageOpen, Package, HeartPulse, Activity, Syringe, Pill, Truck } from 'lucide-react';

const nodes = [
  { id: 'receiving', name: 'Receiving', icon: PackageOpen, x: 25, y: 50, route: '/in-hospital/receiving' },
  { id: 'central-store', name: 'Central Store', icon: Package, x: 50, y: 50, route: '/in-hospital/central-store' },
  { id: 'nursing-units', name: 'Nursing', icon: HeartPulse, x: 82, y: 18, route: '/in-hospital/nursing-units/supply-tech' },
  { id: 'cath-lab-ir', name: 'Cath Lab', icon: Activity, x: 82, y: 39, route: '/in-hospital/cath-lab-ir/operations-hub' },
  { id: 'operating-rooms', name: 'OR', icon: Syringe, x: 82, y: 60, route: '/in-hospital/operating-rooms/operations-hub' },
  { id: 'hospital-pharmacy', name: 'Pharmacy', icon: Pill, x: 82, y: 81, route: '/in-hospital/hospital-pharmacy/operations-hub' },
];

const flows = [
  {
    from: 'receiving',
    to: 'central-store',
    isPrimary: true,
    label: 'Dock → Central Store',
    items: ['Med/surg supplies', 'Case cart items', 'PAR replenishment', 'Pharmacy', 'Equipment']
  },
  {
    from: 'central-store',
    to: 'nursing-units',
    label: 'To Nursing Units',
    items: ['PAR supplies', 'Kanban items', 'Patient-specific']
  },
  {
    from: 'central-store',
    to: 'cath-lab-ir',
    label: 'To Cath Lab',
    items: ['High-value implants', 'Stents', 'Catheters', 'Specialty devices']
  },
  {
    from: 'central-store',
    to: 'operating-rooms',
    label: 'To OR',
    items: ['Case carts', 'Preference card items', 'Implants', 'Instruments']
  },
  {
    from: 'central-store',
    to: 'hospital-pharmacy',
    label: 'To Pharmacy',
    items: ['Bulk pharmaceuticals', 'Controlled substances', 'IV solutions']
  },
];

const inboundData = {
  label: 'Inbound to Receiving',
  sources: [
    { label: 'Truck Stock', items: ['Daily distributor delivery', 'GPO contract items'] },
    { label: 'CSC Shipments', items: ['Case carts', 'Consolidated orders', 'Custom kits'] },
    { label: 'Direct Ship', items: ['Consignment', 'Tissue', 'High-value implants'] },
    { label: 'Emergency', items: ['Urgent orders', 'Backfill items'] },
  ]
};

function Tooltip({ data, position, isInbound }) {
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
        {isInbound ? (
          <div className="space-y-1.5">
            {data.sources.map((source, idx) => (
              <div key={idx}>
                <div className="font-medium text-amber-300 text-[10px]">{source.label}</div>
                <ul className="ml-2">
                  {source.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-1.5">
                      <span className="w-1 h-1 bg-cyan-400 rounded-full flex-shrink-0" />
                      <span className="text-gray-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ) : (
          <ul className="space-y-0.5">
            {data.items.map((item, idx) => (
              <li key={idx} className="flex items-center gap-1.5">
                <span className="w-1 h-1 bg-cyan-400 rounded-full flex-shrink-0" />
                <span className="text-gray-200">{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="w-2 h-2 bg-gray-900 rotate-45 mx-auto -mt-1" />
    </div>
  );
}

export default function HospitalFlowDiagram() {
  const navigate = useNavigate();
  const [tooltip, setTooltip] = useState({ data: null, position: null, isInbound: false });

  const getNode = (id) => nodes.find(n => n.id === id);

  const handleMouseMove = (e, data, isInbound = false) => {
    setTooltip({ data, position: { x: e.clientX, y: e.clientY }, isInbound });
  };

  const handleMouseLeave = () => {
    setTooltip({ data: null, position: null, isInbound: false });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 mb-8">
      <div className="px-4 py-3 bg-slate-50 border-b border-slate-200">
        <h3 className="font-semibold text-[#4a4a4a] flex items-center gap-2">
          <Package size={18} className="text-[#003B5C]" />
          Hospital Supply Flow
        </h3>
        <p className="text-sm text-slate-500 mt-1">Hover arrows to see item types • Click any area to explore</p>
      </div>

      <div className="relative px-4" style={{ height: '360px' }}>
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <defs>
            <marker id="hospital-arrow" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#003B5C" fillOpacity="0.6" />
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

          {/* Inbound arrow */}
          <path
            d="M 10 50 L 20 50"
            fill="none"
            stroke="transparent"
            strokeWidth={15}
            className="cursor-pointer"
            style={{ pointerEvents: 'stroke' }}
            onMouseMove={(e) => handleMouseMove(e, inboundData, true)}
            onMouseLeave={handleMouseLeave}
          />
          <path
            d="M 10 50 L 20 50"
            fill="none"
            stroke={tooltip.isInbound ? '#003B5C' : '#003B5C'}
            strokeWidth={tooltip.isInbound ? 2.5 : 2}
            strokeDasharray="6,4"
            strokeOpacity={tooltip.isInbound ? 0.9 : 0.7}
            markerEnd="url(#hospital-arrow)"
            className="hospital-flow"
            vectorEffect="non-scaling-stroke"
            style={{ pointerEvents: 'none' }}
          />

          {/* Flow paths */}
          {flows.map((flow, idx) => {
            const from = getNode(flow.from);
            const to = getNode(flow.to);
            if (!from || !to) return null;

            const strokeWidth = flow.isPrimary ? 2 : 1.5;
            const opacity = flow.isPrimary ? 0.7 : 0.5;
            const midX = (from.x + to.x) / 2;
            const midY = (from.y + to.y) / 2;
            const isHovered = tooltip.data === flow;

            return (
              <g key={idx}>
                <path
                  d={`M ${from.x + 8} ${from.y} Q ${midX} ${midY}, ${to.x - 8} ${to.y}`}
                  fill="none"
                  stroke="transparent"
                  strokeWidth={15}
                  className="cursor-pointer"
                  style={{ pointerEvents: 'stroke' }}
                  onMouseMove={(e) => handleMouseMove(e, flow)}
                  onMouseLeave={handleMouseLeave}
                />
                <path
                  d={`M ${from.x + 8} ${from.y} Q ${midX} ${midY}, ${to.x - 8} ${to.y}`}
                  fill="none"
                  stroke={isHovered ? '#003B5C' : '#003B5C'}
                  strokeWidth={isHovered ? strokeWidth + 0.5 : strokeWidth}
                  strokeDasharray="6,4"
                  strokeOpacity={isHovered ? 0.9 : opacity}
                  markerEnd="url(#hospital-arrow)"
                  className="hospital-flow"
                  vectorEffect="non-scaling-stroke"
                  style={{ pointerEvents: 'none' }}
                />
              </g>
            );
          })}
        </svg>

        {/* Node circles */}
        {nodes.map((node) => {
          const Icon = node.icon;
          return (
            <div
              key={node.id}
              onClick={() => navigate(node.route)}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
            >
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-white shadow-md border-2 border-slate-200 flex items-center justify-center transition-all duration-200 group-hover:shadow-lg group-hover:border-[#003B5C] group-hover:scale-110">
                  <Icon size={22} className="text-slate-600 group-hover:text-[#003B5C] transition-colors" />
                </div>
                <span className="mt-1 text-[11px] font-medium text-slate-700 group-hover:text-[#003B5C] transition-colors text-center whitespace-nowrap">
                  {node.name}
                </span>
              </div>
            </div>
          );
        })}

        {/* Inbound label */}
        <div className="absolute left-[5%] top-1/2 -translate-y-1/2 flex items-center gap-1">
          <Truck size={14} className="text-slate-400" />
          <span className="text-[10px] text-slate-400">Inbound</span>
        </div>

        {/* Legend */}
        <div className="absolute top-2 right-4 flex items-center gap-2 text-xs text-slate-400">
          <span>Goods flow</span>
          <svg width="30" height="10">
            <line x1="0" y1="5" x2="25" y2="5" stroke="#003B5C" strokeWidth="1.5" strokeDasharray="4,2" />
          </svg>
        </div>
      </div>

      {/* Tooltip rendered outside SVG */}
      {tooltip.data && <Tooltip data={tooltip.data} position={tooltip.position} isInbound={tooltip.isInbound} />}
    </div>
  );
}
