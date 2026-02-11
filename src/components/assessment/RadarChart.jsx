import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { questionCategories } from '../../data/assessmentQuestions';
import { getBestPracticesForCategory } from '../../data/bestPractices';

const CHART_SIZE = 300;
const CENTER = CHART_SIZE / 2;
const MAX_RADIUS = CHART_SIZE / 2 - 40;
const LEVELS = 5;

// Get color based on gap to leading (5.0)
function getGapColor(score) {
  if (score >= 4.0) return '#2D9C4A'; // Green - near leading
  if (score >= 3.0) return '#F59E0B'; // Amber - developing
  return '#EF4444'; // Red - needs attention
}

// Calculate point position on radar
function getPoint(index, total, radius) {
  const angle = (Math.PI * 2 * index) / total - Math.PI / 2;
  return {
    x: CENTER + radius * Math.cos(angle),
    y: CENTER + radius * Math.sin(angle),
  };
}

// Generate polygon path from scores
function generatePath(scores, categories) {
  const points = categories.map((cat, i) => {
    const score = scores[cat.id] || 0;
    const radius = (score / 5) * MAX_RADIUS;
    return getPoint(i, categories.length, radius);
  });

  return points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z';
}

export default function RadarChart({ scores, onCategoryClick, categories: propCategories }) {
  const [hoveredCategory, setHoveredCategory] = useState(null);
  // Use provided categories or default to all
  const categories = propCategories || questionCategories;

  // Generate grid lines
  const gridLines = useMemo(() => {
    const lines = [];
    for (let level = 1; level <= LEVELS; level++) {
      const radius = (level / LEVELS) * MAX_RADIUS;
      const points = categories.map((_, i) => getPoint(i, categories.length, radius));
      const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z';
      lines.push({ level, path, radius });
    }
    return lines;
  }, [categories.length]);

  // Generate axis lines
  const axisLines = useMemo(() => {
    return categories.map((cat, i) => {
      const end = getPoint(i, categories.length, MAX_RADIUS);
      return { category: cat, end };
    });
  }, [categories]);

  // Current scores path
  const currentPath = useMemo(() => generatePath(scores, categories), [scores, categories]);

  // Leading (5.0) reference path
  const leadingPath = useMemo(() => {
    const leadingScores = {};
    categories.forEach(cat => { leadingScores[cat.id] = 5; });
    return generatePath(leadingScores, categories);
  }, [categories]);

  // Label positions
  const labelPositions = useMemo(() => {
    return categories.map((cat, i) => {
      const point = getPoint(i, categories.length, MAX_RADIUS + 25);
      const score = scores[cat.id] || 0;
      return { ...cat, ...point, score };
    });
  }, [categories, scores]);

  return (
    <div className="relative">
      {/* Chart */}
      <svg
        viewBox={`0 0 ${CHART_SIZE} ${CHART_SIZE}`}
        className="w-full max-w-md mx-auto"
      >
        {/* Background grid */}
        {gridLines.map(({ level, path }) => (
          <path
            key={level}
            d={path}
            fill="none"
            stroke="#E5E7EB"
            strokeWidth="1"
            opacity={level === LEVELS ? 0.8 : 0.4}
          />
        ))}

        {/* Axis lines */}
        {axisLines.map(({ category, end }) => (
          <line
            key={category.id}
            x1={CENTER}
            y1={CENTER}
            x2={end.x}
            y2={end.y}
            stroke="#E5E7EB"
            strokeWidth="1"
          />
        ))}

        {/* Leading reference (5.0) - dashed outline */}
        <motion.path
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          d={leadingPath}
          fill="none"
          stroke="#0077B6"
          strokeWidth="2"
          strokeDasharray="4 4"
          opacity="0.4"
        />

        {/* Current scores polygon */}
        <motion.path
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          d={currentPath}
          fill="rgba(0, 119, 182, 0.2)"
          stroke="#0077B6"
          strokeWidth="2"
          style={{ transformOrigin: 'center' }}
        />

        {/* Score points */}
        {labelPositions.map((cat, i) => {
          const pointPos = getPoint(i, categories.length, (cat.score / 5) * MAX_RADIUS);
          const isHovered = hoveredCategory === cat.id;

          return (
            <motion.circle
              key={cat.id}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              cx={pointPos.x}
              cy={pointPos.y}
              r={isHovered ? 8 : 6}
              fill={getGapColor(cat.score)}
              stroke="white"
              strokeWidth="2"
              className="cursor-pointer transition-all"
              onMouseEnter={() => setHoveredCategory(cat.id)}
              onMouseLeave={() => setHoveredCategory(null)}
              onClick={() => onCategoryClick?.(cat.id)}
            />
          );
        })}

        {/* Level labels */}
        {[1, 2, 3, 4, 5].map(level => (
          <text
            key={level}
            x={CENTER + 5}
            y={CENTER - (level / 5) * MAX_RADIUS + 4}
            fontSize="10"
            fill="#9CA3AF"
          >
            {level}
          </text>
        ))}
      </svg>

      {/* Category labels around chart */}
      <div className="absolute inset-0 pointer-events-none">
        {labelPositions.map((cat, i) => {
          const angle = (360 * i) / categories.length - 90;
          const isLeft = angle > 90 && angle < 270;
          const isTop = angle < 180;
          const isHovered = hoveredCategory === cat.id;

          // Calculate position as percentage
          const pctX = (cat.x / CHART_SIZE) * 100;
          const pctY = (cat.y / CHART_SIZE) * 100;

          return (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className={`
                absolute pointer-events-auto cursor-pointer
                transition-all duration-200
                ${isHovered ? 'scale-105' : ''}
              `}
              style={{
                left: `${pctX}%`,
                top: `${pctY}%`,
                transform: `translate(${isLeft ? '-100%' : '0'}, ${isTop ? '-100%' : '0'})`,
              }}
              onMouseEnter={() => setHoveredCategory(cat.id)}
              onMouseLeave={() => setHoveredCategory(null)}
              onClick={() => onCategoryClick?.(cat.id)}
            >
              <div className={`
                px-2 py-1 rounded-md text-xs font-medium whitespace-nowrap
                ${isHovered ? 'bg-[#003B5C] text-white' : 'bg-white/80 text-gray-700'}
              `}>
                {cat.name.split('/')[0].trim()}
                <span className={`
                  ml-1.5 font-bold
                  ${cat.score >= 4 ? 'text-green-600' : cat.score >= 3 ? 'text-amber-600' : 'text-red-500'}
                  ${isHovered ? 'text-white' : ''}
                `}>
                  {cat.score?.toFixed(1) || '—'}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex justify-center gap-6 mt-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-0.5 border-t-2 border-dashed border-[#0077B6] opacity-50"></div>
          <span className="text-gray-500">Leading (5.0)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-3 bg-[#0077B6]/20 border border-[#0077B6] rounded-sm"></div>
          <span className="text-gray-500">Your Score</span>
        </div>
      </div>

      {/* Gap Legend */}
      <div className="flex justify-center gap-4 mt-3 text-xs">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span className="text-gray-500">Near Leading (4+)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-amber-500"></div>
          <span className="text-gray-500">Developing (3-4)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <span className="text-gray-500">Needs Focus (&lt;3)</span>
        </div>
      </div>
    </div>
  );
}

// Compact version for smaller displays
export function RadarChartCompact({ scores, size = 200, categories: propCategories }) {
  // Use provided categories or default to all
  const categories = propCategories || questionCategories;
  const scale = size / CHART_SIZE;
  const center = size / 2;
  const maxRadius = size / 2 - 20;

  const getPointScaled = (index, total, radius) => {
    const angle = (Math.PI * 2 * index) / total - Math.PI / 2;
    return {
      x: center + radius * Math.cos(angle),
      y: center + radius * Math.sin(angle),
    };
  };

  const currentPath = useMemo(() => {
    const points = categories.map((cat, i) => {
      const score = scores[cat.id] || 0;
      const radius = (score / 5) * maxRadius;
      return getPointScaled(i, categories.length, radius);
    });
    return points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z';
  }, [scores, categories, maxRadius, center]);

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-full">
      {/* Simple grid */}
      {[1, 2, 3, 4, 5].map(level => {
        const radius = (level / 5) * maxRadius;
        const points = categories.map((_, i) => getPointScaled(i, categories.length, radius));
        const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z';
        return (
          <path
            key={level}
            d={path}
            fill="none"
            stroke="#E5E7EB"
            strokeWidth="1"
            opacity={0.5}
          />
        );
      })}

      {/* Current scores */}
      <path
        d={currentPath}
        fill="rgba(0, 119, 182, 0.3)"
        stroke="#0077B6"
        strokeWidth="2"
      />
    </svg>
  );
}
