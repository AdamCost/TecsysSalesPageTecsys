/**
 * InsightClustersPanel.jsx — "What Your Scores Are Really Telling You" panel
 *
 * Container that displays triggered insight clusters with role-appropriate framing.
 * Shows up to 3 prioritized clusters based on scores.
 */

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, ChevronRight } from 'lucide-react';
import InsightClusterCard from './InsightClusterCard';
import { getPrioritizedClusters } from '../../data/insightClusters';

export default function InsightClustersPanel({
  selectedScopes,
  answers,
  framingKey,
  maxClusters = 3,
}) {
  // Get triggered clusters based on scores
  const triggeredClusters = useMemo(() => {
    return getPrioritizedClusters(selectedScopes, answers, maxClusters);
  }, [selectedScopes, answers, maxClusters]);

  // Don't render if no clusters triggered
  if (triggeredClusters.length === 0) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-8"
    >
      {/* Section header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-lg bg-amber-100">
          <Lightbulb className="w-5 h-5 text-amber-600" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-[#003B5C]">
            What Your Scores Are Really Telling You
          </h2>
          <p className="text-sm text-gray-500">
            Key patterns we've identified based on your responses
          </p>
        </div>
      </div>

      {/* Clusters list */}
      <div className="space-y-4">
        {triggeredClusters.map((cluster, index) => (
          <InsightClusterCard
            key={cluster.id}
            cluster={cluster}
            framingKey={framingKey}
            score={cluster.score}
          />
        ))}
      </div>

      {/* Call to action */}
      <div className="mt-6 p-4 bg-[#003B5C] rounded-xl text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-semibold">Ready to address these challenges?</p>
            <p className="text-sm text-white/80 mt-1">
              Let's discuss how leading health systems have solved similar issues.
            </p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-white text-[#003B5C] rounded-lg font-medium hover:bg-gray-100 transition-colors">
            Schedule Discussion
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
