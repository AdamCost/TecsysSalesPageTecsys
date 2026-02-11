import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Map, Zap, Layers, ArrowRight, Sparkles } from 'lucide-react';
import RecommendationCard from './RecommendationCard';
import { encodeScores, getPriorityAreas, getQuickWins, territoryROI } from '../../data/assessmentRouting';
import { getMaturityLevel } from '../../data/assessment';
import { personaCategoryMap } from '../../data/assessmentQuestions';

export default function GuidedResultsPanel({ scores, overallScore, persona }) {
  const navigate = useNavigate();

  // Filter scores based on persona's relevant areas
  const filteredScores = useMemo(() => {
    if (persona && personaCategoryMap[persona]) {
      const relevantAreas = personaCategoryMap[persona];
      const filtered = {};
      Object.entries(scores).forEach(([area, score]) => {
        if (relevantAreas.includes(area)) {
          filtered[area] = score;
        }
      });
      return filtered;
    }
    return scores;
  }, [scores, persona]);

  const priorityAreas = getPriorityAreas(filteredScores, 3);
  const quickWins = getQuickWins(filteredScores);
  const overallMaturity = getMaturityLevel(overallScore);

  // Navigate to territory with assessment context
  const navigateToArea = (area) => {
    const encoded = encodeScores(scores);
    navigate(`/${area}?assessment=${encoded}`);
  };

  // Navigate to main map with assessment context
  const navigateToRoadmap = () => {
    const encoded = encodeScores(scores);
    navigate(`/?assessment=${encoded}`);
  };

  // Cross-cutting recommendations - filter by persona if set
  const crossCuttingAreas = persona && personaCategoryMap[persona]
    ? ['integration', 'analytics', 'consolidation'].filter(area => personaCategoryMap[persona].includes(area))
    : ['integration', 'analytics', 'consolidation'];

  const crossCutting = crossCuttingAreas
    .filter(area => filteredScores[area] && filteredScores[area] < 3)
    .map(area => ({
      area,
      score: filteredScores[area],
      gap: 5 - filteredScores[area],
    }));

  return (
    <div className="space-y-8">
      {/* Hero CTA - View My Roadmap */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden bg-gradient-to-r from-[#003B5C] to-[#0077B6] rounded-2xl p-6 text-white"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

        <div className="relative flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles size={20} className="text-[#00B4D8]" />
              <span className="text-sm font-medium text-[#00B4D8]">Your Personalized Journey</span>
            </div>
            <h2 className="text-2xl font-bold mb-2">View My Roadmap</h2>
            <p className="text-white/80 max-w-md">
              See your recommended focus areas highlighted on the interactive supply chain map.
              Start with the highest-impact opportunities.
            </p>
          </div>
          <button
            onClick={navigateToRoadmap}
            className="flex items-center gap-2 px-6 py-3 bg-white text-[#003B5C] rounded-xl font-semibold hover:bg-[#E8F4F8] transition-colors shadow-lg"
          >
            <Map size={20} />
            Explore Map
            <ArrowRight size={16} />
          </button>
        </div>
      </motion.div>

      {/* Priority Focus Areas */}
      {priorityAreas.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center">
              <Zap size={18} className="text-amber-600" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-800">Priority Focus Areas</h3>
              <p className="text-sm text-slate-500">Biggest opportunities for improvement</p>
            </div>
          </div>

          <div className="space-y-4">
            {priorityAreas.map((item, index) => (
              <RecommendationCard
                key={item.area}
                area={item.area}
                score={item.score}
                gap={item.gap}
                onClick={() => navigateToArea(item.area)}
                variant="priority"
                delay={0.15 + index * 0.1}
              />
            ))}
          </div>
        </motion.div>
      )}

      {/* Quick Wins */}
      {quickWins.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center">
              <Zap size={18} className="text-green-600" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-800">Quick Wins</h3>
              <p className="text-sm text-slate-500">Close to leading - small push for big gains</p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {quickWins.map((item, index) => (
              <RecommendationCard
                key={item.area}
                area={item.area}
                score={item.score}
                gap={item.gap}
                onClick={() => navigateToArea(item.area)}
                variant="quickwin"
                delay={0.35 + index * 0.1}
              />
            ))}
          </div>
        </motion.div>
      )}

      {/* Cross-Cutting Enablers */}
      {crossCutting.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center">
              <Layers size={18} className="text-purple-600" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-800">Cross-Cutting Enablers</h3>
              <p className="text-sm text-slate-500">Foundation capabilities that amplify everything</p>
            </div>
          </div>

          <div className="bg-slate-50 rounded-xl p-4">
            <div className="space-y-3">
              {crossCutting.map((item, index) => (
                <RecommendationCard
                  key={item.area}
                  area={item.area}
                  score={item.score}
                  gap={item.gap}
                  onClick={() => {}} // Cross-cutting areas don't have dedicated pages
                  variant="compact"
                  delay={0.45 + index * 0.1}
                />
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* Full Roadmap Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white rounded-xl border border-slate-200 p-5"
      >
        <h3 className="font-semibold text-slate-800 mb-4">Full Maturity Summary</h3>

        <div className="space-y-3">
          {Object.entries(filteredScores).map(([area, score]) => {
            const maturity = getMaturityLevel(score);
            const roi = territoryROI[area]?.primary;
            const isCrosscut = ['integration', 'analytics', 'consolidation'].includes(area);

            return (
              <div
                key={area}
                className="flex items-center gap-3 py-2 border-b border-slate-100 last:border-0"
              >
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: maturity.color }}
                />
                <span className="flex-1 text-sm text-slate-700 capitalize">
                  {area.replace(/-/g, ' ')}
                  {isCrosscut && <span className="text-slate-400 ml-1">(Cross-cutting)</span>}
                </span>
                <span className="text-sm font-medium" style={{ color: maturity.color }}>
                  {score.toFixed(1)}
                </span>
                <span className="text-xs text-slate-500 w-20">{maturity.label}</span>
                {roi && !isCrosscut && (
                  <span className="text-xs text-[#0077B6] font-medium">{roi}</span>
                )}
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
