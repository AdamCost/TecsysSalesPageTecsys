import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';

export default function QuestionStep({
  question,
  questionNumber,
  totalQuestions,
  selectedAnswer,
  onSelect,
  onNext,
  onPrev,
  isFirst,
  isLast,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.2 }}
      className="max-w-2xl mx-auto"
    >
      {/* Progress indicator */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-slate-500">
            Question {questionNumber} of {totalQuestions}
          </span>
          <span className="text-sm font-medium text-[#0077B6]">
            {Math.round((questionNumber / totalQuestions) * 100)}% Complete
          </span>
        </div>
        <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-[#0077B6]"
            initial={{ width: 0 }}
            animate={{ width: `${(questionNumber / totalQuestions) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Question */}
      <h2 className="text-xl font-semibold text-[#003B5C] mb-6">
        {question.question}
      </h2>

      {/* Options */}
      <div className="space-y-3 mb-6">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => onSelect(option.score)}
            className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
              selectedAnswer === option.score
                ? 'border-[#0077B6] bg-[#E8F4F8]'
                : 'border-slate-200 hover:border-slate-300 bg-white'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center mt-0.5 ${
                selectedAnswer === option.score
                  ? 'border-[#0077B6] bg-[#0077B6]'
                  : 'border-slate-300'
              }`}>
                {selectedAnswer === option.score && (
                  <CheckCircle2 className="w-4 h-4 text-white" />
                )}
              </div>
              <div>
                <span className={`block ${
                  selectedAnswer === option.score ? 'text-[#003B5C] font-medium' : 'text-slate-700'
                }`}>
                  {option.label}
                </span>
                <span className="text-xs text-slate-400 mt-1">
                  Maturity Level: {option.score}/5
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Tecsys Value Hook - shown after answering */}
      {selectedAnswer !== undefined && question.tecsysValueHook && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          transition={{ duration: 0.3 }}
          className="mb-8 p-4 bg-[#E8F4F8] rounded-lg border-l-4 border-[#0077B6]"
        >
          <p className="text-sm font-semibold text-[#003B5C] mb-2">
            💡 Tecsys Value Hook
          </p>
          <p className="text-sm text-[#1A1A2E] leading-relaxed">
            {question.tecsysValueHook}
          </p>
        </motion.div>
      )}

      {/* Navigation */}
      <div className="flex justify-between">
        <button
          onClick={onPrev}
          disabled={isFirst}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
            isFirst
              ? 'text-slate-300 cursor-not-allowed'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <ChevronLeft className="w-5 h-5" />
          Previous
        </button>

        <button
          onClick={onNext}
          disabled={selectedAnswer === undefined}
          className={`flex items-center gap-2 px-6 py-2 rounded-lg font-medium transition-colors ${
            selectedAnswer === undefined
              ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
              : 'bg-[#0077B6] text-white hover:bg-[#005f8a]'
          }`}
        >
          {isLast ? 'See Results' : 'Next'}
          {!isLast && <ChevronRight className="w-5 h-5" />}
        </button>
      </div>
    </motion.div>
  );
}
