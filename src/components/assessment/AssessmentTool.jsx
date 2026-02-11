import { useState, useCallback, useMemo, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ClipboardCheck, RotateCcw, Home, Share2, FileText, ChevronRight } from 'lucide-react';
import { usePersona } from '../../context/PersonaContext';
import QuestionStep from './QuestionStep';
import MaturityHeatmap from './MaturityHeatmap';
import GuidedResultsPanel from './GuidedResultsPanel';
import AssessmentSelector from './AssessmentSelector';
import RadarChart from './RadarChart';
import MaturityRoadmap from './MaturityRoadmap';
import LeadingExamplesPanel from './LeadingExamplesPanel';
import {
  assessmentQuestions,
  getQuestionsForType,
  getQuestionsForPersona,
  getCategoriesForPersona,
  questionCategories,
  calculateCategoryScore,
  calculateOverallScore,
  assessmentTypes,
} from '../../data/assessmentQuestions';

// Legacy import for backward compatibility
import { calculateAreaScores as legacyCalculateAreaScores } from '../../data/assessment';

export default function AssessmentTool() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { activePersona, personaId } = usePersona();

  // State
  const showResults = searchParams.get('results') === 'true';
  const assessmentType = searchParams.get('type') || null;
  const assessmentPersona = searchParams.get('persona') || personaId;
  const [currentStep, setCurrentStep] = useState(0);
  const [activeResultTab, setActiveResultTab] = useState('overview');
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

  // Sync assessmentPersona with personaId when it changes
  useEffect(() => {
    if (assessmentType && !showResults && assessmentPersona !== personaId) {
      const params = { type: assessmentType, persona: personaId };
      setSearchParams(params);
    }
  }, [personaId, assessmentType, assessmentPersona, showResults, setSearchParams]);

  // Get questions for current assessment type and persona
  const questions = useMemo(() => {
    if (!assessmentType) return [];
    if (assessmentPersona) {
      return getQuestionsForPersona(assessmentPersona, assessmentType);
    }
    return getQuestionsForType(assessmentType);
  }, [assessmentType, assessmentPersona]);

  // Get relevant categories for current persona
  const relevantCategories = useMemo(() => {
    if (assessmentPersona) {
      return getCategoriesForPersona(assessmentPersona);
    }
    return questionCategories;
  }, [assessmentPersona]);

  // Group questions by category for section-based progress
  const questionsByCategory = useMemo(() => {
    const grouped = {};
    relevantCategories.forEach(cat => {
      grouped[cat.id] = questions.filter(q => q.categoryId === cat.id);
    });
    return grouped;
  }, [questions, relevantCategories]);

  // Calculate current category and progress
  const currentQuestion = questions[currentStep];
  const currentCategoryIndex = relevantCategories.findIndex(
    cat => cat.id === currentQuestion?.categoryId
  );
  const currentCategory = relevantCategories[currentCategoryIndex];

  // Calculate category scores (use relevant categories for persona)
  const categoryScores = useMemo(() => {
    const scores = {};
    const categories = assessmentPersona ? relevantCategories : questionCategories;
    categories.forEach(cat => {
      const score = calculateCategoryScore(answers, cat.id);
      if (score !== null) {
        scores[cat.id] = score;
      }
    });
    return scores;
  }, [answers, assessmentPersona, relevantCategories]);

  // Legacy area scores for backward compatibility with existing components
  const areaScores = useMemo(() => {
    // Map new categories to old area IDs
    return {
      csc: categoryScores.csc || 0,
      'in-hospital': categoryScores['in-hospital'] || 0,
      delivery: categoryScores.delivery || 0,
      integration: categoryScores.integration || 0,
      analytics: categoryScores.financial || 0,
      consolidation: categoryScores.integration || 0,
    };
  }, [categoryScores]);

  const overallScore = calculateOverallScore(answers);
  const isComplete = questions.length > 0 && Object.keys(answers).length >= questions.length;

  // Handlers
  const handleSelectType = useCallback((type, persona) => {
    const params = { type };
    if (persona) params.persona = persona;
    setSearchParams(params);
    setCurrentStep(0);
    setAnswers({});
  }, [setSearchParams]);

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
      const encoded = btoa(JSON.stringify(answers));
      const params = { results: 'true', type: assessmentType, answers: encoded };
      if (assessmentPersona) params.persona = assessmentPersona;
      setSearchParams(params);
    }
  }, [currentStep, questions.length, answers, assessmentType, assessmentPersona, setSearchParams]);

  const handlePrev = useCallback(() => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  }, [currentStep]);

  const handleRestart = useCallback(() => {
    setAnswers({});
    setCurrentStep(0);
    setSearchParams({});
  }, [setSearchParams]);

  const handleShare = useCallback(() => {
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    alert('Assessment results link copied to clipboard!');
  }, []);

  const handleCategoryClick = useCallback((categoryId) => {
    setActiveResultTab('examples');
  }, []);

  // Show assessment type selector if no type selected
  if (!assessmentType && !showResults) {
    return <AssessmentSelector onSelect={handleSelectType} />;
  }

  // Results view
  if (showResults) {
    const typeInfo = assessmentTypes[assessmentType] || assessmentTypes.standard;

    return (
      <div className="max-w-6xl mx-auto px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
            <div>
              <h1 className="text-2xl font-bold text-[#003B5C]">
                Supply Chain Maturity Assessment
              </h1>
              <p className="text-slate-600 mt-1">
                {typeInfo.name} Results — Your personalized recommendations
              </p>
            </div>
            <div className="flex gap-3 flex-wrap">
              <button
                onClick={() => navigate(`/assessment/report?type=${assessmentType}&answers=${searchParams.get('answers')}${assessmentPersona ? `&persona=${assessmentPersona}` : ''}`)}
                className="flex items-center gap-2 px-4 py-2 bg-[#003B5C] text-white rounded-lg hover:bg-[#002d47] transition-colors"
              >
                <FileText className="w-4 h-4" />
                Full Report
              </button>
              <button
                onClick={handleShare}
                className="flex items-center gap-2 px-4 py-2 border border-slate-300 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors"
              >
                <Share2 className="w-4 h-4" />
                Share
              </button>
              <button
                onClick={handleRestart}
                className="flex items-center gap-2 px-4 py-2 border border-slate-300 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Retake
              </button>
              <button
                onClick={() => navigate('/')}
                className="flex items-center gap-2 px-4 py-2 bg-[#0077B6] text-white rounded-lg hover:bg-[#005f8a] transition-colors"
              >
                <Home className="w-4 h-4" />
                Explore Map
              </button>
            </div>
          </div>

          {/* Tab navigation */}
          <div className="flex gap-1 border-b border-gray-200 mb-6">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'radar', label: 'Gap Analysis' },
              { id: 'roadmap', label: 'Roadmap' },
              { id: 'examples', label: 'Leading Examples' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveResultTab(tab.id)}
                className={`
                  px-4 py-2.5 text-sm font-medium border-b-2 -mb-[2px] transition-colors
                  ${activeResultTab === tab.id
                    ? 'border-[#0077B6] text-[#0077B6]'
                    : 'border-transparent text-gray-500 hover:text-gray-700'}
                `}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Tab content */}
        <AnimatePresence mode="wait">
          {activeResultTab === 'overview' && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <MaturityHeatmap scores={areaScores} overallScore={overallScore} persona={assessmentPersona} relevantCategories={relevantCategories} />
              <div className="mt-8">
                <GuidedResultsPanel scores={areaScores} overallScore={overallScore} persona={assessmentPersona} />
              </div>
            </motion.div>
          )}

          {activeResultTab === 'radar' && (
            <motion.div
              key="radar"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid lg:grid-cols-2 gap-8"
            >
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="text-lg font-bold text-[#003B5C] mb-4">
                  Gap to Leading Practices
                </h3>
                <RadarChart
                  scores={categoryScores}
                  onCategoryClick={handleCategoryClick}
                  categories={relevantCategories}
                />
              </div>
              <div className="space-y-4">
                <div className="bg-white rounded-xl shadow-md p-6">
                  <h3 className="text-lg font-bold text-[#003B5C] mb-4">
                    Priority Focus Areas
                  </h3>
                  <div className="space-y-3">
                    {relevantCategories
                      .map(cat => ({ ...cat, score: categoryScores[cat.id] || 0 }))
                      .sort((a, b) => a.score - b.score)
                      .slice(0, 3)
                      .map((cat, i) => (
                        <div
                          key={cat.id}
                          className="flex items-center justify-between p-3 bg-slate-50 rounded-lg"
                        >
                          <div className="flex items-center gap-3">
                            <span className={`
                              w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white
                              ${i === 0 ? 'bg-red-500' : i === 1 ? 'bg-amber-500' : 'bg-yellow-500'}
                            `}>
                              {i + 1}
                            </span>
                            <span className="font-medium text-gray-700">{cat.name}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-500">Score:</span>
                            <span className={`
                              font-bold
                              ${cat.score >= 4 ? 'text-green-600' : cat.score >= 3 ? 'text-amber-600' : 'text-red-600'}
                            `}>
                              {cat.score.toFixed(1)}
                            </span>
                            <span className="text-gray-400">/5</span>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
                <button
                  onClick={() => setActiveResultTab('examples')}
                  className="w-full p-4 bg-[#0077B6]/5 border border-[#0077B6]/20 rounded-lg text-left hover:bg-[#0077B6]/10 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-[#0077B6]">See What Leading Looks Like</p>
                      <p className="text-sm text-gray-500">Learn from top-performing health systems</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-[#0077B6]" />
                  </div>
                </button>
              </div>
            </motion.div>
          )}

          {activeResultTab === 'roadmap' && (
            <motion.div
              key="roadmap"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="max-w-2xl mx-auto"
            >
              <MaturityRoadmap categoryScores={categoryScores} />
            </motion.div>
          )}

          {activeResultTab === 'examples' && (
            <motion.div
              key="examples"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="max-w-2xl mx-auto"
            >
              <LeadingExamplesPanel categoryScores={categoryScores} categories={relevantCategories} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  // Question flow
  if (!currentQuestion) {
    return <AssessmentSelector onSelect={handleSelectType} />;
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#E8F4F8] mb-4">
          <ClipboardCheck className="w-8 h-8 text-[#0077B6]" />
        </div>
        <h1 className="text-2xl font-bold text-[#003B5C]">
          {assessmentTypes[assessmentType]?.name || 'Supply Chain Assessment'}
        </h1>
        <p className="text-slate-600 mt-2">
          {assessmentTypes[assessmentType]?.description}
        </p>
        {activePersona && (
          <div className="mt-3 inline-flex items-center gap-2 px-4 py-2 bg-[#E8F4F8] rounded-lg">
            <span className="text-sm text-[#003B5C]">
              Tailored for: <span className="font-semibold">{activePersona.name}</span>
            </span>
          </div>
        )}
      </motion.div>

      {/* Section progress */}
      <div className="mb-6">
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="font-medium text-[#0077B6]">
            {currentCategory?.name}
          </span>
          <span className="text-gray-500">
            Question {currentStep + 1} of {questions.length}
          </span>
        </div>
        {/* Category progress indicators */}
        <div className="flex gap-1">
          {relevantCategories.map((cat, i) => {
            const catQuestions = questionsByCategory[cat.id] || [];
            if (catQuestions.length === 0) return null;

            const isActive = cat.id === currentCategory?.id;
            const isPast = i < currentCategoryIndex;

            return (
              <div
                key={cat.id}
                className={`
                  h-1.5 rounded-full transition-all
                  ${isActive ? 'bg-[#0077B6] flex-[2]' :
                    isPast ? 'bg-green-500 flex-1' : 'bg-gray-200 flex-1'}
                `}
              />
            );
          })}
        </div>
      </div>

      {/* Question */}
      <AnimatePresence mode="wait">
        <QuestionStep
          key={currentStep}
          question={currentQuestion}
          questionNumber={currentStep + 1}
          totalQuestions={questions.length}
          selectedAnswer={answers[currentQuestion.id]}
          onSelect={handleSelect}
          onNext={handleNext}
          onPrev={handlePrev}
          isFirst={currentStep === 0}
          isLast={currentStep === questions.length - 1}
        />
      </AnimatePresence>

      {/* Cancel button */}
      <div className="text-center mt-8">
        <button
          onClick={() => navigate('/')}
          className="text-sm text-slate-500 hover:text-slate-700 transition-colors"
        >
          Cancel and return to map
        </button>
      </div>
    </div>
  );
}
