import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ChevronRight, ChevronLeft, Circle, Target } from 'lucide-react';
import { journeyPhases } from '../../data/championJourney';

// Icon map for dynamic icon rendering
const iconMap = {
  Search: 'Search',
  DollarSign: 'DollarSign',
  Users: 'Users',
  FileText: 'FileText',
  Map: 'Map',
  Rocket: 'Rocket',
  TrendingUp: 'TrendingUp',
};

export default function JourneyTimeline() {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentPhaseId = searchParams.get('phase') || 'discovery';
  const [expandedPhase, setExpandedPhase] = useState(currentPhaseId);

  const currentPhaseIndex = useMemo(
    () => journeyPhases.findIndex(p => p.id === currentPhaseId),
    [currentPhaseId]
  );

  const progressPercentage = useMemo(
    () => Math.round(((currentPhaseIndex + 1) / journeyPhases.length) * 100),
    [currentPhaseIndex]
  );

  const handlePhaseClick = (phaseId) => {
    setSearchParams({ phase: phaseId });
    setExpandedPhase(phaseId);
  };

  const handlePrevPhase = () => {
    if (currentPhaseIndex > 0) {
      const prevPhase = journeyPhases[currentPhaseIndex - 1];
      handlePhaseClick(prevPhase.id);
    }
  };

  const handleNextPhase = () => {
    if (currentPhaseIndex < journeyPhases.length - 1) {
      const nextPhase = journeyPhases[currentPhaseIndex + 1];
      handlePhaseClick(nextPhase.id);
    }
  };

  const currentPhase = journeyPhases[currentPhaseIndex];

  return (
    <div className="w-full bg-white rounded-lg shadow-sm border border-slate-200">
      {/* Progress Header */}
      <div className="p-6 border-b border-slate-100">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Champion Journey</h2>
            <p className="text-sm text-slate-600 mt-1">Navigate your implementation roadmap</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-blue-600">{progressPercentage}%</div>
            <p className="text-xs text-slate-600">Complete</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-200 rounded-full h-2">
          <motion.div
            className="bg-gradient-to-r from-blue-600 to-cyan-500 h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercentage}%` }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          />
        </div>
      </div>

      {/* Timeline - Horizontal on Desktop, Vertical on Mobile */}
      <div className="p-6">
        {/* Desktop Timeline (Horizontal) */}
        <div className="hidden md:block">
          <div className="relative">
            {/* Connection Line */}
            <div className="absolute top-6 left-0 right-0 h-1 bg-slate-200" />

            {/* Phases */}
            <div className="relative flex justify-between gap-2">
              {journeyPhases.map((phase, index) => {
                const isCompleted = index < currentPhaseIndex;
                const isCurrent = phase.id === currentPhaseId;
                const isCompletedOrCurrent = isCompleted || isCurrent;

                return (
                  <div key={phase.id} className="flex-1 flex flex-col items-center">
                    {/* Node */}
                    <motion.button
                      onClick={() => handlePhaseClick(phase.id)}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center font-semibold text-sm transition-all ${
                        isCurrent
                          ? 'bg-blue-600 text-white ring-4 ring-blue-200 shadow-lg'
                          : isCompleted
                          ? 'bg-green-500 text-white'
                          : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
                      }`}
                      title={phase.title}
                    >
                      {isCompleted ? (
                        <Check size={20} />
                      ) : isCurrent ? (
                        <Target size={20} />
                      ) : (
                        <span>{index + 1}</span>
                      )}
                    </motion.button>

                    {/* Phase Label */}
                    <div className="mt-3 text-center">
                      <p className={`text-xs font-semibold ${isCurrent ? 'text-blue-600' : 'text-slate-600'}`}>
                        {phase.title}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">{phase.duration}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile Timeline (Vertical) */}
        <div className="md:hidden space-y-3">
          {journeyPhases.map((phase, index) => {
            const isCompleted = index < currentPhaseIndex;
            const isCurrent = phase.id === currentPhaseId;

            return (
              <div key={phase.id} className="flex gap-4">
                {/* Node */}
                <motion.button
                  onClick={() => handlePhaseClick(phase.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm transition-all ${
                    isCurrent
                      ? 'bg-blue-600 text-white ring-3 ring-blue-200 shadow-md'
                      : isCompleted
                      ? 'bg-green-500 text-white'
                      : 'bg-slate-200 text-slate-600'
                  }`}
                  title={phase.title}
                >
                  {isCompleted ? (
                    <Check size={18} />
                  ) : isCurrent ? (
                    <Target size={18} />
                  ) : (
                    <span>{index + 1}</span>
                  )}
                </motion.button>

                {/* Phase Info */}
                <div className="flex-1 pt-1">
                  <p className={`text-sm font-semibold ${isCurrent ? 'text-blue-600' : 'text-slate-700'}`}>
                    {phase.title}
                  </p>
                  <p className="text-xs text-slate-500">{phase.duration}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Expanded Phase Details */}
      <AnimatePresence mode="wait">
        {currentPhase && (
          <motion.div
            key={currentPhase.id}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="border-t border-slate-100 overflow-hidden"
          >
            <div className="p-6 bg-gradient-to-br from-slate-50 to-white">
              {/* Phase Header */}
              <div className="mb-6">
                <div className="flex items-start gap-3 mb-3">
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center text-white flex-shrink-0"
                    style={{ backgroundColor: currentPhase.color }}
                  >
                    <Target size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">{currentPhase.title}</h3>
                    <p className="text-sm text-slate-600">{currentPhase.subtitle}</p>
                  </div>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">{currentPhase.description}</p>
              </div>

              {/* Three Column Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                {/* Key Activities */}
                <div>
                  <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: currentPhase.color }} />
                    Key Activities
                  </h4>
                  <ul className="space-y-2">
                    {currentPhase.keyActivities.map((activity, idx) => (
                      <li key={idx} className="text-sm text-slate-700 flex gap-2">
                        <ChevronRight size={16} className="flex-shrink-0 mt-0.5 text-slate-400" />
                        <span>{activity}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Stakeholders */}
                <div>
                  <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: currentPhase.color }} />
                    Key Stakeholders
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {currentPhase.stakeholders.map((stakeholder, idx) => (
                      <span
                        key={idx}
                        className="text-xs px-3 py-1.5 rounded-full bg-slate-200 text-slate-700 font-medium"
                      >
                        {stakeholder}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Resources & Deliverables */}
                <div>
                  <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: currentPhase.color }} />
                    Resources & Deliverables
                  </h4>
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs text-slate-600 font-medium mb-1">Available Resources:</p>
                      <ul className="space-y-1">
                        {currentPhase.resources.map((resource, idx) => (
                          <li key={idx} className="text-xs text-slate-700">
                            • {resource}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="pt-3 border-t border-slate-200">
                      <p className="text-xs text-slate-600 font-medium mb-1">Deliverable:</p>
                      <p className="text-xs font-semibold text-slate-800">{currentPhase.deliverables}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Milestone Indicator */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <p className="text-xs font-semibold text-blue-900 mb-1">Phase Duration</p>
                <p className="text-sm text-blue-800">{currentPhase.duration}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation Footer */}
      <div className="border-t border-slate-100 p-6 flex items-center justify-between bg-slate-50">
        <motion.button
          onClick={handlePrevPhase}
          disabled={currentPhaseIndex === 0}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
            currentPhaseIndex === 0
              ? 'text-slate-400 bg-slate-100 cursor-not-allowed'
              : 'text-slate-700 bg-white border border-slate-300 hover:bg-slate-50'
          }`}
        >
          <ChevronLeft size={18} />
          Previous Phase
        </motion.button>

        {/* Phase Counter */}
        <div className="text-sm font-semibold text-slate-600">
          Phase {currentPhaseIndex + 1} of {journeyPhases.length}
        </div>

        <motion.button
          onClick={handleNextPhase}
          disabled={currentPhaseIndex === journeyPhases.length - 1}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
            currentPhaseIndex === journeyPhases.length - 1
              ? 'text-slate-400 bg-slate-100 cursor-not-allowed'
              : 'text-white bg-blue-600 hover:bg-blue-700'
          }`}
        >
          Next Phase
          <ChevronRight size={18} />
        </motion.button>
      </div>
    </div>
  );
}
