/**
 * AssessmentToolV2.jsx — Role × Scope assessment tool
 *
 * Replaces persona-based assessment with Role × Scope architecture:
 * 1. Role selection (determines framing and default scopes)
 * 2. Scope selection (determines which questions appear)
 * 3. Questions filtered by scope with role-specific wording
 * 4. Results with InsightClustersPanel
 */

import { useState, useCallback, useMemo, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ClipboardCheck, RotateCcw, Home, Share2, FileText, ChevronRight, ChevronLeft } from 'lucide-react';
import { RoleScopeProvider, useRoleScope } from '../../context/RoleScopeContext';
import RoleScopeSelector from './RoleScopeSelector';
import QuestionStep from './QuestionStep';
import InsightClustersPanel from './InsightClustersPanel';
import RadarChart from './RadarChart';
import {
  ALL_QUESTIONS,
  getQuestionsForScopes,
  getQuestionTextForRole,
  calculateScopeScore,
  calculateOverallScore,
} from '../../data/assessmentQuestionsV3';
import { SCOPES } from '../../data/scopes';

function AssessmentContent() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { role, selectedScopes, framingKey, isReady, reset } = useRoleScope();

  // State
  const [phase, setPhase] = useState(() => {
    // Start at questions if role+scopes already set, else selector
    if (searchParams.get('results') === 'true') return 'results';
    if (searchParams.get('role') && searchParams.get('scopes')) return 'questions';
    return 'selector';
  });

  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState(() => {
    const savedAnswers = searchParams.get('answers');
    if (savedAnswers) {
      try {
        return JSON.parse(atob(savedAnswers));
      } catch {
        return {};
      }
    }
    return {};
  });

  // Get questions for selected scopes
  const questions = useMemo(() => {
    if (!isReady) return [];
    return getQuestionsForScopes(selectedScopes);
  }, [selectedScopes, isReady]);

  // Current question with role-specific wording
  const currentQuestion = questions[currentStep];
  const currentQuestionText = currentQuestion
    ? getQuestionTextForRole(currentQuestion, framingKey)
    : '';

  // Calculate scope scores for radar chart
  const scopeScores = useMemo(() => {
    const scores = {};
    selectedScopes.forEach(scopeId => {
      const score = calculateScopeScore(answers, scopeId);
      if (score !== null) {
        scores[scopeId] = score;
      }
    });
    return scores;
  }, [answers, selectedScopes]);

  // Overall score
  const overallScore = calculateOverallScore(answers);
  const isComplete = questions.length > 0 && Object.keys(answers).length >= questions.length;

  // Check for results view
  useEffect(() => {
    if (searchParams.get('results') === 'true') {
      setPhase('results');
    }
  }, [searchParams]);

  // Handlers
  const handleSelectorComplete = useCallback(() => {
    setPhase('questions');
    setCurrentStep(0);
  }, []);

  const handleSelect = useCallback((score) => {
    if (!currentQuestion) return;
    setAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: score,
    }));
  }, [currentQuestion]);

  const handleNext = useCallback(() => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      // Complete - show results
      const encoded = btoa(JSON.stringify(answers));
      setSearchParams(prev => {
        const newParams = new URLSearchParams(prev);
        newParams.set('results', 'true');
        newParams.set('answers', encoded);
        return newParams;
      });
      setPhase('results');
    }
  }, [currentStep, questions.length, answers, setSearchParams]);

  const handlePrev = useCallback(() => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  }, [currentStep]);

  const handleRestart = useCallback(() => {
    setAnswers({});
    setCurrentStep(0);
    reset();
    setSearchParams({});
    setPhase('selector');
  }, [reset, setSearchParams]);

  const handleShare = useCallback(() => {
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    alert('Assessment link copied to clipboard!');
  }, []);

  const handleBackToSelector = useCallback(() => {
    setPhase('selector');
  }, []);

  // Phase: Role/Scope Selector
  if (phase === 'selector') {
    return <RoleScopeSelector onComplete={handleSelectorComplete} />;
  }

  // Phase: Results
  if (phase === 'results') {
    // Prepare radar data
    const radarData = selectedScopes.map(scopeId => {
      const scope = SCOPES.find(s => s.id === scopeId);
      return {
        area: scope?.shortLabel || scopeId,
        score: scopeScores[scopeId] || 0,
        fullMark: 5,
      };
    });

    return (
      <div className="max-w-5xl mx-auto px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
            <div>
              <h1 className="text-2xl font-bold text-[#003B5C]">
                Supply Chain Maturity Assessment
              </h1>
              <p className="text-slate-600 mt-1">
                Results for {role?.label || 'Your Role'}
              </p>
            </div>
            <div className="flex gap-3 flex-wrap">
              <button
                onClick={handleShare}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Share2 className="w-4 h-4" />
                Share
              </button>
              <button
                onClick={handleRestart}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Restart
              </button>
            </div>
          </div>

          {/* Overall Score */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
            <div className="flex items-center gap-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-[#0077B6]">
                  {overallScore.toFixed(1)}
                </div>
                <div className="text-sm text-gray-500">Overall Score</div>
              </div>
              <div className="flex-1">
                <div className="h-4 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(overallScore / 5) * 100}%` }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    className="h-full bg-gradient-to-r from-[#0077B6] to-[#00B4D8]"
                  />
                </div>
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>1 - Reactive</span>
                  <span>3 - Developing</span>
                  <span>5 - Leading</span>
                </div>
              </div>
            </div>
          </div>

          {/* Scope Scores Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            {selectedScopes.map(scopeId => {
              const scope = SCOPES.find(s => s.id === scopeId);
              const score = scopeScores[scopeId] || 0;
              const scoreColor = score >= 4 ? 'text-green-600' : score >= 3 ? 'text-amber-600' : 'text-red-600';

              return (
                <div
                  key={scopeId}
                  className="bg-white rounded-xl shadow-sm border border-gray-100 p-4"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-800">{scope?.label}</h3>
                    <span className={`text-xl font-bold ${scoreColor}`}>
                      {score.toFixed(1)}
                    </span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all ${
                        score >= 4 ? 'bg-green-500' : score >= 3 ? 'bg-amber-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${(score / 5) * 100}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Radar Chart */}
          {radarData.length >= 3 && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
              <h2 className="text-lg font-semibold text-[#003B5C] mb-4">
                Maturity Profile
              </h2>
              <div className="h-80">
                <RadarChart data={radarData} />
              </div>
            </div>
          )}

          {/* Insight Clusters Panel */}
          <InsightClustersPanel
            selectedScopes={selectedScopes}
            answers={answers}
            framingKey={framingKey}
            maxClusters={3}
          />
        </motion.div>
      </div>
    );
  }

  // Phase: Questions
  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={handleBackToSelector}
            className="flex items-center gap-1 text-sm text-gray-500 hover:text-[#0077B6] transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Change role/scopes
          </button>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-[#E8F4F8] rounded-lg">
            <ClipboardCheck className="w-4 h-4 text-[#0077B6]" />
            <span className="text-sm font-medium text-[#003B5C]">
              {role?.label}
            </span>
          </div>
        </div>

        {/* Progress */}
        <div className="mb-2 flex items-center justify-between">
          <span className="text-sm font-medium text-gray-600">
            Question {currentStep + 1} of {questions.length}
          </span>
          <span className="text-sm text-gray-500">
            {Math.round(((currentStep + 1) / questions.length) * 100)}% complete
          </span>
        </div>
        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-[#0077B6]"
            initial={{ width: 0 }}
            animate={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Question */}
      {currentQuestion && (
        <motion.div
          key={currentQuestion.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
        >
          {/* Scope badge */}
          <div className="mb-4">
            {(() => {
              const scope = SCOPES.find(s => s.id === currentQuestion.scope);
              return (
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                  {scope?.shortLabel || currentQuestion.scope}
                </span>
              );
            })()}
          </div>

          {/* Question text (role-specific) */}
          <h2 className="text-xl font-semibold text-[#003B5C] mb-6">
            {currentQuestionText}
          </h2>

          {/* Options */}
          <div className="space-y-3">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = answers[currentQuestion.id] === option.score;
              return (
                <button
                  key={idx}
                  onClick={() => handleSelect(option.score)}
                  className={`
                    w-full p-4 rounded-lg border-2 text-left transition-all
                    ${isSelected
                      ? 'border-[#0077B6] bg-[#E8F4F8]'
                      : 'border-gray-200 hover:border-gray-300'}
                  `}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`
                        w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5
                        ${isSelected
                          ? 'border-[#0077B6] bg-[#0077B6]'
                          : 'border-gray-300'}
                      `}
                    >
                      {isSelected && (
                        <div className="w-2 h-2 rounded-full bg-white" />
                      )}
                    </div>
                    <span className={isSelected ? 'text-[#003B5C] font-medium' : 'text-gray-700'}>
                      {option.label}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Tecsys value hook */}
          {currentQuestion.tecsysValueHook && (
            <div className="mt-6 p-3 bg-[#E8F4F8] rounded-lg border border-[#0077B6]/20">
              <p className="text-sm text-[#003B5C]">
                <span className="font-semibold">Tecsys enables: </span>
                {currentQuestion.tecsysValueHook}
              </p>
            </div>
          )}

          {/* Navigation */}
          <div className="mt-6 flex justify-between">
            <button
              onClick={handlePrev}
              disabled={currentStep === 0}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-lg transition-colors
                ${currentStep === 0
                  ? 'text-gray-300 cursor-not-allowed'
                  : 'text-gray-600 hover:bg-gray-100'}
              `}
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </button>
            <button
              onClick={handleNext}
              disabled={answers[currentQuestion.id] === undefined}
              className={`
                flex items-center gap-2 px-6 py-2 rounded-lg font-medium transition-colors
                ${answers[currentQuestion.id] !== undefined
                  ? 'bg-[#0077B6] text-white hover:bg-[#005f8a]'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'}
              `}
            >
              {currentStep === questions.length - 1 ? 'See Results' : 'Next'}
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}

// Wrap with provider
export default function AssessmentToolV2() {
  return (
    <RoleScopeProvider>
      <AssessmentContent />
    </RoleScopeProvider>
  );
}
