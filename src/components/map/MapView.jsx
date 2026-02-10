import { territories, crossCuttingLayers, inventoryFlows } from '../../data/territories';
import TerritoryNode from './TerritoryNode';
import CrossCuttingBar from './CrossCuttingBar';
import FlowArrow from './FlowArrow';
import { useAssessmentContext } from '../../hooks/useAssessmentContext';
import { X, Target, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function MapView() {
  const { hasAssessmentContext, priorityAreas, clearAssessmentContext } = useAssessmentContext();
  const navigate = useNavigate();

  return (
    <div className="relative min-h-[calc(100vh-80px)] bg-gradient-to-br from-slate-50 to-slate-100 pb-24">
      {/* Assessment context banner */}
      {hasAssessmentContext && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-2xl px-4">
          <div className="bg-gradient-to-r from-[#003B5C] to-[#0077B6] rounded-xl p-4 shadow-xl text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <Target size={20} />
                </div>
                <div>
                  <div className="font-semibold">Viewing Your Personalized Roadmap</div>
                  <div className="text-sm text-white/80">
                    {priorityAreas.length > 0
                      ? `Focus on: ${priorityAreas.map(a => a.area.replace(/-/g, ' ')).join(', ')}`
                      : 'Click highlighted areas to explore recommendations'
                    }
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => navigate('/assessment?results=true')}
                  className="flex items-center gap-1 px-3 py-1.5 text-sm bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
                >
                  View Results
                  <ArrowRight size={14} />
                </button>
                <button
                  onClick={clearAssessmentContext}
                  className="p-1.5 hover:bg-white/20 rounded-lg transition-colors"
                  title="Clear assessment context"
                >
                  <X size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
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
