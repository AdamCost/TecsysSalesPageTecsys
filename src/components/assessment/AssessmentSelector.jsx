import { motion } from 'framer-motion';
import { Zap, ClipboardList, FileSearch, Clock, CheckCircle2 } from 'lucide-react';
import { assessmentTypes } from '../../data/assessmentQuestions';

const iconMap = {
  Zap,
  ClipboardList,
  FileSearch,
};

export default function AssessmentSelector({ onSelect }) {
  const types = Object.values(assessmentTypes);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-3xl font-bold text-[#003B5C] mb-4">
            Supply Chain Maturity Assessment
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Choose the assessment depth that fits your needs. All assessments provide
            personalized recommendations based on your responses.
          </p>
        </motion.div>

        {/* Assessment Options */}
        <div className="grid md:grid-cols-3 gap-6">
          {types.map((type, index) => {
            const Icon = iconMap[type.icon] || ClipboardList;
            const isRecommended = type.id === 'standard';

            return (
              <motion.button
                key={type.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => onSelect(type.id)}
                className={`
                  relative bg-white rounded-xl p-6 text-left shadow-md
                  border-2 transition-all duration-200
                  hover:shadow-xl hover:scale-[1.02] hover:border-[#0077B6]
                  ${isRecommended ? 'border-[#0077B6]' : 'border-transparent'}
                `}
              >
                {/* Recommended Badge */}
                {isRecommended && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-[#0077B6] text-white text-xs font-semibold px-3 py-1 rounded-full">
                      Recommended
                    </span>
                  </div>
                )}

                {/* Icon */}
                <div className={`
                  w-14 h-14 rounded-xl flex items-center justify-center mb-4
                  ${type.id === 'quick' ? 'bg-amber-100 text-amber-600' :
                    type.id === 'standard' ? 'bg-blue-100 text-[#0077B6]' :
                    'bg-purple-100 text-purple-600'}
                `}>
                  <Icon className="w-7 h-7" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-[#003B5C] mb-2">
                  {type.name}
                </h3>

                {/* Duration */}
                <div className="flex items-center gap-2 text-gray-500 mb-3">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm font-medium">{type.duration}</span>
                  <span className="text-gray-300">|</span>
                  <span className="text-sm">{type.questionCount} questions</span>
                </div>

                {/* Description */}
                <p className="text-gray-600 text-sm mb-4">
                  {type.description}
                </p>

                {/* What's Included */}
                <div className="space-y-2">
                  <div className="flex items-start gap-2 text-sm text-gray-600">
                    <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Maturity score by category</span>
                  </div>
                  <div className="flex items-start gap-2 text-sm text-gray-600">
                    <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Gap analysis vs. leading practices</span>
                  </div>
                  {type.id !== 'quick' && (
                    <div className="flex items-start gap-2 text-sm text-gray-600">
                      <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>Phased improvement roadmap</span>
                    </div>
                  )}
                  {type.id === 'comprehensive' && (
                    <div className="flex items-start gap-2 text-sm text-gray-600">
                      <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>Detailed recommendations by area</span>
                    </div>
                  )}
                </div>

                {/* CTA */}
                <div className={`
                  mt-6 py-2.5 rounded-lg text-center font-semibold transition-colors
                  ${type.id === 'quick' ? 'bg-amber-50 text-amber-700 group-hover:bg-amber-100' :
                    type.id === 'standard' ? 'bg-[#0077B6] text-white' :
                    'bg-purple-50 text-purple-700 group-hover:bg-purple-100'}
                `}>
                  Start Assessment
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Footer Note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-center text-gray-500 text-sm mt-8"
        >
          Your answers are saved automatically. You can share results via URL.
        </motion.p>
      </div>
    </div>
  );
}
