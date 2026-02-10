import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { territories } from '../../data/territories';

export default function FlowArrow({ flow }) {
  const [isHovered, setIsHovered] = useState(false);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const pathRef = useRef(null);

  const fromTerritory = territories.find(t => t.id === flow.from);
  const toTerritory = territories.find(t => t.id === flow.to);

  if (!fromTerritory || !toTerritory) return null;

  const from = fromTerritory.position;
  const to = toTerritory.position;

  // Calculate visual properties based on flow type
  const strokeWidth = flow.isPrimary ? 2.5 : flow.isBypass ? 1.5 : 1.5;
  const opacity = flow.isPrimary ? 0.8 : flow.isBypass ? 0.5 : 0.6;
  const dashArray = flow.isBypass ? '4,3' : '8,4';

  // Determine curve offset to avoid overlaps
  let curveOffset = 0;
  if (flow.from === 'manufacturers' && flow.to === 'in-hospital') {
    curveOffset = -15;
  } else if (flow.from === 'distributors' && flow.to === 'in-hospital') {
    curveOffset = 5;
  } else if (flow.from === 'delivery' && flow.to === 'home') {
    curveOffset = 3;
  } else if (flow.from === 'delivery' && flow.to === 'in-hospital') {
    curveOffset = -3;
  } else if (from.y < to.y) {
    curveOffset = -4;
  } else if (from.y > to.y) {
    curveOffset = 4;
  }

  const midX = (from.x + to.x) / 2;
  const midY = (from.y + to.y) / 2 + curveOffset;

  const handleMouseEnter = (e) => {
    setIsHovered(true);
    // Get mouse position for tooltip
    setTooltipPos({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e) => {
    setTooltipPos({ x: e.clientX, y: e.clientY });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  return (
    <>
      <g className="flow-arrow-group" style={{ pointerEvents: 'auto' }}>
        {/* Invisible wider stroke for easier hover targeting */}
        <path
          ref={pathRef}
          d={`M ${from.x} ${from.y} Q ${midX} ${midY}, ${to.x} ${to.y}`}
          fill="none"
          stroke="transparent"
          strokeWidth={20}
          className="cursor-pointer"
          style={{ pointerEvents: 'stroke' }}
          onMouseEnter={handleMouseEnter}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        />

        {/* Visible arrow */}
        <path
          d={`M ${from.x} ${from.y} Q ${midX} ${midY}, ${to.x} ${to.y}`}
          fill="none"
          stroke={isHovered ? '#003B5C' : '#003B5C'}
          strokeWidth={isHovered ? strokeWidth + 1 : strokeWidth}
          strokeDasharray={dashArray}
          strokeOpacity={isHovered ? 0.9 : opacity}
          markerEnd="url(#arrowhead)"
          className="flow-arrow transition-all duration-150"
          vectorEffect="non-scaling-stroke"
          style={{ pointerEvents: 'none' }}
        />
      </g>

      {/* Tooltip rendered via portal to document body */}
      {isHovered && (flow.sources || flow.items) && createPortal(
        <div
          className="fixed pointer-events-none z-50"
          style={{
            left: tooltipPos.x,
            top: tooltipPos.y - 10,
            transform: 'translate(-50%, -100%)'
          }}
        >
          <div className="bg-gray-900 text-white text-xs rounded-lg shadow-xl px-3 py-2">
            <div className="font-semibold text-cyan-300 mb-1.5 border-b border-gray-700 pb-1">
              {flow.label}
            </div>
            {/* Categorized sources (new format) */}
            {flow.sources ? (
              <div className="space-y-1.5">
                {flow.sources.map((source, idx) => (
                  <div key={idx}>
                    <div className="text-amber-400 font-medium text-[10px] uppercase tracking-wide mb-0.5">
                      {source.label}
                    </div>
                    <ul className="space-y-0.5 ml-1">
                      {source.items.map((item, itemIdx) => (
                        <li key={itemIdx} className="flex items-center gap-1.5">
                          <span className="w-1 h-1 bg-cyan-400 rounded-full flex-shrink-0" />
                          <span className="text-gray-200 whitespace-nowrap">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : (
              /* Legacy flat items format */
              <ul className="space-y-0.5">
                {flow.items.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-1.5">
                    <span className="w-1 h-1 bg-cyan-400 rounded-full flex-shrink-0" />
                    <span className="text-gray-200 whitespace-nowrap">{item}</span>
                  </li>
                ))}
              </ul>
            )}
            {/* Tooltip arrow */}
            <div className="absolute left-1/2 -bottom-1 transform -translate-x-1/2 w-2 h-2 bg-gray-900 rotate-45" />
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
