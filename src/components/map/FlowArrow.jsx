import { territories } from '../../data/territories';

export default function FlowArrow({ flow }) {
  const fromTerritory = territories.find(t => t.id === flow.from);
  const toTerritory = territories.find(t => t.id === flow.to);

  if (!fromTerritory || !toTerritory) return null;

  const from = fromTerritory.position;
  const to = toTerritory.position;

  // Calculate visual properties based on flow type
  const strokeWidth = flow.isPrimary ? 2.5 : flow.isBypass ? 1 : 1.5;
  const opacity = flow.isPrimary ? 0.7 : flow.isBypass ? 0.4 : 0.55;
  const dashArray = flow.isBypass ? '6,4' : '8,4';

  // Determine curve offset to avoid overlaps
  let curveOffset = 0;
  if (flow.from === 'manufacturers' && flow.to === 'in-hospital') {
    curveOffset = -15;
  } else if (flow.from === 'distributors' && flow.to === 'in-hospital') {
    curveOffset = 15;
  } else if (from.y < to.y) {
    curveOffset = -8;
  } else if (from.y > to.y) {
    curveOffset = 8;
  }

  const midX = (from.x + to.x) / 2;
  const midY = (from.y + to.y) / 2 + curveOffset;

  return (
    <path
      d={`M ${from.x} ${from.y} Q ${midX} ${midY}, ${to.x} ${to.y}`}
      fill="none"
      stroke="#d32f2f"
      strokeWidth={strokeWidth}
      strokeDasharray={dashArray}
      strokeOpacity={opacity}
      markerEnd="url(#arrowhead)"
      className="flow-arrow"
      vectorEffect="non-scaling-stroke"
    />
  );
}
