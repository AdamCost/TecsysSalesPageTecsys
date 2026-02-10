import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2, Circle, ChevronDown, ChevronRight,
  Target, TrendingUp, ArrowRight, Lock
} from 'lucide-react';
import { getRecommendedRoadmap } from '../../data/bestPractices';

export default function MaturityRoadmap({ categoryScores }) {
  const [expandedPhase, setExpandedPhase] = useState(null);
  const phases = getRecommendedRoadmap(categoryScores);

  const togglePhase = (index) => {
    setExpandedPhase(expandedPhase === index ? null : index);
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-[#0077B6]/10 rounded-lg flex items-center justify-center">
          <TrendingUp className="w-5 h-5 text-[#0077B6]" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-[#003B5C]">Maturity Roadmap</h3>
          <p className="text-sm text-gray-500">Your path to supply chain excellence</p>
        </div>
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200"></div>

        {/* Phases */}
        <div className="space-y-4">
          {phases.map((phase, index) => {
            const isCompleted = phase.completed;
            const isRecommended = phase.recommended;
            const isLocked = !isCompleted && !isRecommended && index > 0 && !phases[index - 1].completed;
            const isExpanded = expandedPhase === index;

            return (
              <motion.div
                key={phase.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`
                  relative pl-14
                  ${isLocked ? 'opacity-50' : ''}
                `}
              >
                {/* Timeline node */}
                <div className={`
                  absolute left-4 w-5 h-5 rounded-full border-2 flex items-center justify-center
                  ${isCompleted ? 'bg-green-500 border-green-500' :
                    isRecommended ? 'bg-[#0077B6] border-[#0077B6]' :
                    'bg-white border-gray-300'}
                `}>
                  {isCompleted ? (
                    <CheckCircle2 className="w-3 h-3 text-white" />
                  ) : isRecommended ? (
                    <Target className="w-2.5 h-2.5 text-white" />
                  ) : isLocked ? (
                    <Lock className="w-2 h-2 text-gray-400" />
                  ) : (
                    <Circle className="w-2 h-2 text-gray-400" />
                  )}
                </div>

                {/* Phase card */}
                <div
                  className={`
                    rounded-lg border-2 transition-all cursor-pointer
                    ${isRecommended ? 'border-[#0077B6] bg-[#0077B6]/5' :
                      isCompleted ? 'border-green-200 bg-green-50' :
                      'border-gray-200 bg-white'}
                    ${!isLocked ? 'hover:shadow-md' : ''}
                  `}
                  onClick={() => !isLocked && togglePhase(index)}
                >
                  {/* Header */}
                  <div className="p-4 flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className={`
                          font-bold
                          ${isRecommended ? 'text-[#0077B6]' :
                            isCompleted ? 'text-green-700' : 'text-gray-700'}
                        `}>
                          {phase.name}
                        </h4>
                        {isRecommended && (
                          <span className="px-2 py-0.5 bg-[#0077B6] text-white text-xs font-semibold rounded-full">
                            Start Here
                          </span>
                        )}
                        {isCompleted && (
                          <span className="px-2 py-0.5 bg-green-500 text-white text-xs font-semibold rounded-full">
                            Complete
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-500 mt-1">{phase.duration}</p>
                    </div>
                    {!isLocked && (
                      <motion.div
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ChevronDown className="w-5 h-5 text-gray-400" />
                      </motion.div>
                    )}
                  </div>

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
                        <div className="px-4 pb-4 border-t border-gray-100 pt-4">
                          {/* Description */}
                          <p className="text-sm text-gray-600 mb-4">
                            {phase.description}
                          </p>

                          {/* Focus Areas */}
                          <div className="mb-4">
                            <h5 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                              Focus Areas
                            </h5>
                            <div className="space-y-2">
                              {phase.focusAreas.map((area, i) => (
                                <div key={i} className="flex items-center gap-2 text-sm">
                                  <ArrowRight className="w-3 h-3 text-[#0077B6]" />
                                  <span className="text-gray-700">{area}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Expected Outcomes */}
                          <div>
                            <h5 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                              Expected Outcomes
                            </h5>
                            <div className="flex flex-wrap gap-2">
                              {phase.expectedOutcomes.map((outcome, i) => (
                                <span
                                  key={i}
                                  className="px-2.5 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full"
                                >
                                  {outcome}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Summary */}
      <div className="mt-6 p-4 bg-slate-50 rounded-lg">
        <div className="flex items-start gap-3">
          <Target className="w-5 h-5 text-[#0077B6] mt-0.5" />
          <div>
            <p className="text-sm font-medium text-gray-700">
              Based on your assessment, we recommend starting with the{' '}
              <span className="text-[#0077B6] font-bold">
                {phases.find(p => p.recommended)?.name}
              </span>{' '}
              phase.
            </p>
            <p className="text-xs text-gray-500 mt-1">
              Click each phase to see detailed focus areas and expected outcomes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Compact horizontal timeline for report headers
export function RoadmapTimeline({ categoryScores }) {
  const phases = getRecommendedRoadmap(categoryScores);

  return (
    <div className="flex items-center justify-between">
      {phases.map((phase, index) => {
        const isCompleted = phase.completed;
        const isRecommended = phase.recommended;

        return (
          <div key={phase.name} className="flex items-center">
            {/* Phase indicator */}
            <div className="flex flex-col items-center">
              <div className={`
                w-8 h-8 rounded-full flex items-center justify-center
                ${isCompleted ? 'bg-green-500' :
                  isRecommended ? 'bg-[#0077B6]' : 'bg-gray-200'}
              `}>
                {isCompleted ? (
                  <CheckCircle2 className="w-4 h-4 text-white" />
                ) : isRecommended ? (
                  <Target className="w-4 h-4 text-white" />
                ) : (
                  <span className="text-xs text-gray-500">{index + 1}</span>
                )}
              </div>
              <span className={`
                text-xs mt-1 font-medium
                ${isRecommended ? 'text-[#0077B6]' :
                  isCompleted ? 'text-green-600' : 'text-gray-400'}
              `}>
                {phase.name}
              </span>
              <span className="text-[10px] text-gray-400">{phase.duration}</span>
            </div>

            {/* Connector line */}
            {index < phases.length - 1 && (
              <div className={`
                w-12 h-0.5 mx-2
                ${isCompleted ? 'bg-green-500' : 'bg-gray-200'}
              `}></div>
            )}
          </div>
        );
      })}
    </div>
  );
}
