/**
 * InsightClusterCard.jsx — Individual insight cluster card with expand/collapse
 *
 * Displays the Challenger-style reframe for a triggered insight cluster,
 * using role-appropriate framing.
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, AlertTriangle, Lightbulb, TrendingDown, ArrowRight, Sparkles } from 'lucide-react';
import { getClusterFraming } from '../../data/insightClusters';

export default function InsightClusterCard({ cluster, framingKey, score }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const framing = getClusterFraming(cluster, framingKey);

  if (!framing) return null;

  // Calculate severity based on average score
  const avgScore = score?.avgScore || 3;
  const severity = avgScore <= 2 ? 'critical' : avgScore <= 3 ? 'moderate' : 'attention';

  const severityColors = {
    critical: {
      border: 'border-red-200',
      bg: 'bg-red-50',
      icon: 'text-red-500',
      badge: 'bg-red-100 text-red-700',
    },
    moderate: {
      border: 'border-amber-200',
      bg: 'bg-amber-50',
      icon: 'text-amber-500',
      badge: 'bg-amber-100 text-amber-700',
    },
    attention: {
      border: 'border-blue-200',
      bg: 'bg-blue-50',
      icon: 'text-blue-500',
      badge: 'bg-blue-100 text-blue-700',
    },
  };

  const colors = severityColors[severity];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-xl border-2 ${colors.border} overflow-hidden`}
    >
      {/* Header - always visible */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className={`w-full p-4 ${colors.bg} flex items-start gap-3 text-left hover:brightness-95 transition-all`}
      >
        <AlertTriangle className={`w-5 h-5 ${colors.icon} flex-shrink-0 mt-0.5`} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-bold text-gray-800">{cluster.name}</h3>
            <span className={`text-xs px-2 py-0.5 rounded-full ${colors.badge}`}>
              Score: {avgScore.toFixed(1)}/5
            </span>
          </div>
          <p className="text-gray-700 text-sm leading-relaxed">{framing.hook}</p>
        </div>
        <ChevronDown
          className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform ${
            isExpanded ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* Expanded content */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="p-4 bg-white space-y-4">
              {/* Warmer - validation */}
              {framing.warmer && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                    <Lightbulb className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-green-600 uppercase tracking-wide mb-1">
                      What You Know
                    </p>
                    <p className="text-gray-600 text-sm">{framing.warmer}</p>
                  </div>
                </div>
              )}

              {/* Reframe - the real problem */}
              {framing.reframe && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                    <TrendingDown className="w-4 h-4 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-amber-600 uppercase tracking-wide mb-1">
                      The Real Issue
                    </p>
                    <p className="text-gray-700 text-sm">{framing.reframe}</p>
                  </div>
                </div>
              )}

              {/* Evidence */}
              {framing.evidence && (
                <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                    Evidence
                  </p>
                  <p className="text-gray-600 text-sm">{framing.evidence}</p>
                </div>
              )}

              {/* Cost of Inaction */}
              {framing.costOfInaction && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                    <TrendingDown className="w-4 h-4 text-red-600" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-red-600 uppercase tracking-wide mb-1">
                      Cost of Inaction
                    </p>
                    <p className="text-gray-600 text-sm">{framing.costOfInaction}</p>
                  </div>
                </div>
              )}

              {/* New Way */}
              {framing.newWay && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <ArrowRight className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-blue-600 uppercase tracking-wide mb-1">
                      A Better Way
                    </p>
                    <p className="text-gray-700 text-sm">{framing.newWay}</p>
                  </div>
                </div>
              )}

              {/* How Tecsys Enables It */}
              {framing.howWeEnableIt && (
                <div className="mt-4 p-3 bg-[#E8F4F8] rounded-lg border border-[#0077B6]/20">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="w-4 h-4 text-[#0077B6]" />
                    <p className="text-xs font-semibold text-[#0077B6] uppercase tracking-wide">
                      How Tecsys Enables This
                    </p>
                  </div>
                  <p className="text-gray-700 text-sm">{framing.howWeEnableIt}</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
