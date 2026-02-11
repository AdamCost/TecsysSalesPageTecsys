import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award, Building2, CheckCircle2, ChevronDown, ChevronRight,
  Lightbulb, Star, TrendingUp, Zap
} from 'lucide-react';
import { questionCategories } from '../../data/assessmentQuestions';
import { getBestPracticesForCategory, bestPractices } from '../../data/bestPractices';

export default function LeadingExamplesPanel({ categoryScores, selectedCategory = null, categories: propCategories }) {
  const [expandedCategory, setExpandedCategory] = useState(selectedCategory);

  // Use provided categories or default to all
  const baseCategories = propCategories || questionCategories;

  const categories = baseCategories.map(cat => ({
    ...cat,
    score: categoryScores[cat.id] || 0,
    gap: 5 - (categoryScores[cat.id] || 0),
    practices: getBestPracticesForCategory(cat.id),
  }));

  // Sort by gap (largest gap first)
  const sortedCategories = [...categories].sort((a, b) => b.gap - a.gap);

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
          <Award className="w-5 h-5 text-amber-600" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-[#003B5C]">What Leading Looks Like</h3>
          <p className="text-sm text-gray-500">Learn from top-performing health systems</p>
        </div>
      </div>

      {/* Category sections */}
      <div className="space-y-3">
        {sortedCategories.map((category) => {
          const isExpanded = expandedCategory === category.id;
          const hasHighGap = category.gap >= 2;

          return (
            <div
              key={category.id}
              className={`
                border rounded-lg transition-all
                ${isExpanded ? 'border-[#0077B6] shadow-md' : 'border-gray-200'}
                ${hasHighGap && !isExpanded ? 'border-l-4 border-l-amber-400' : ''}
              `}
            >
              {/* Header */}
              <button
                onClick={() => setExpandedCategory(isExpanded ? null : category.id)}
                className="w-full p-4 flex items-center justify-between text-left"
              >
                <div className="flex items-center gap-3">
                  <div className={`
                    w-8 h-8 rounded-lg flex items-center justify-center
                    ${category.score >= 4 ? 'bg-green-100' :
                      category.score >= 3 ? 'bg-amber-100' : 'bg-red-100'}
                  `}>
                    <span className={`
                      text-sm font-bold
                      ${category.score >= 4 ? 'text-green-600' :
                        category.score >= 3 ? 'text-amber-600' : 'text-red-600'}
                    `}>
                      {category.score.toFixed(1)}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">{category.name}</h4>
                    <p className="text-xs text-gray-500">
                      {category.gap.toFixed(1)} points to leading
                    </p>
                  </div>
                </div>
                <motion.div
                  animate={{ rotate: isExpanded ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                </motion.div>
              </button>

              {/* Expanded content */}
              <AnimatePresence>
                {isExpanded && category.practices.length > 0 && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-4 space-y-4">
                      {category.practices.slice(0, 3).map((practice) => (
                        <BestPracticeCard key={practice.id} practice={practice} />
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Individual best practice card
function BestPracticeCard({ practice }) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="bg-slate-50 rounded-lg p-4">
      {/* Leading description */}
      <div className="flex items-start gap-2 mb-3">
        <Star className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
        <p className="text-sm font-medium text-gray-700">
          {practice.leadingDescription}
        </p>
      </div>

      {/* Leading examples */}
      <div className="mb-3">
        <h5 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
          Leading Health Systems
        </h5>
        <div className="space-y-2">
          {practice.leadingExamples.slice(0, 2).map((example, i) => (
            <div key={i} className="flex items-start gap-2">
              <Building2 className="w-3.5 h-3.5 text-[#0077B6] mt-0.5 flex-shrink-0" />
              <div>
                <span className="text-sm font-medium text-gray-800">{example.name}</span>
                <span className="text-sm text-gray-500"> — {example.highlight}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Toggle for more details */}
      <button
        onClick={() => setShowDetails(!showDetails)}
        className="text-xs text-[#0077B6] font-medium flex items-center gap-1 hover:underline"
      >
        {showDetails ? 'Show less' : 'What does leading look like?'}
        <ChevronRight className={`w-3 h-3 transition-transform ${showDetails ? 'rotate-90' : ''}`} />
      </button>

      {/* Expanded details */}
      <AnimatePresence>
        {showDetails && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-3 pt-3 border-t border-gray-200 space-y-3">
              {/* What leading looks like */}
              <div>
                <h6 className="text-xs font-semibold text-gray-500 mb-2">Characteristics of Leading</h6>
                <div className="space-y-1.5">
                  {practice.whatLeadingLooksLike.map((item, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-3.5 h-3.5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-600">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tecsys enables */}
              <div className="flex items-start gap-2 p-2.5 bg-[#0077B6]/5 rounded-md">
                <Zap className="w-4 h-4 text-[#0077B6] mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-xs font-semibold text-[#0077B6]">Tecsys Enables:</span>
                  <p className="text-sm text-gray-600 mt-0.5">{practice.tecsysEnables}</p>
                </div>
              </div>

              {/* ROI if available */}
              {practice.roiPotential && (
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-green-500" />
                  <span className="text-sm font-medium text-green-600">
                    Potential: {practice.roiPotential}
                  </span>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Single category view for focused display
export function LeadingExamplesForCategory({ categoryId, score }) {
  const practices = getBestPracticesForCategory(categoryId);
  const category = questionCategories.find(c => c.id === categoryId);

  if (!practices.length) return null;

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-semibold text-gray-800">{category?.name}</h4>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">Your score:</span>
          <span className={`
            font-bold
            ${score >= 4 ? 'text-green-600' : score >= 3 ? 'text-amber-600' : 'text-red-600'}
          `}>
            {score?.toFixed(1) || '—'}
          </span>
        </div>
      </div>

      <div className="space-y-3">
        {practices.slice(0, 2).map((practice) => (
          <div key={practice.id} className="p-3 bg-slate-50 rounded-lg">
            <p className="text-sm font-medium text-gray-700 mb-2">
              {practice.leadingDescription}
            </p>
            <div className="flex items-start gap-2">
              <Lightbulb className="w-3.5 h-3.5 text-amber-500 mt-0.5" />
              <p className="text-xs text-gray-500">
                {practice.leadingExamples[0]?.name}: {practice.leadingExamples[0]?.highlight}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
