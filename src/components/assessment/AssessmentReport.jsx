import { useMemo, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText, Download, ArrowLeft, Target, TrendingUp, DollarSign,
  CheckCircle2, AlertTriangle, Zap, Building2, Warehouse, Truck,
  Plug, BarChart3, Layers, Printer, Share2, Award, Star, ChevronDown, ChevronUp
} from 'lucide-react';
import { calculateAreaScores, calculateOverallScore as calculateLegacyOverallScore, getMaturityLevel, maturityLevels } from '../../data/assessment';
import { territoryROI, maturityRecommendations, getPriorityAreas, getQuickWins } from '../../data/assessmentRouting';
import { valuePropositions } from '../../data/valuePropositions';
import { roiMetrics } from '../../data/roiMetrics';
import {
  questionCategories,
  calculateCategoryScore,
  getCategoriesForPersona,
  personaCategoryMap,
  calculateOverallScore,
  assessmentQuestions
} from '../../data/assessmentQuestions';
import { getBestPracticesForCategory, getRecommendedRoadmap } from '../../data/bestPractices';
import { RadarChartCompact } from './RadarChart';
import { RoadmapTimeline } from './MaturityRoadmap';

const areaConfig = {
  csc: { name: 'CSC / Self-Distribution', icon: Warehouse, color: '#0077B6' },
  'in-hospital': { name: 'In-Hospital Supply Chain', icon: Building2, color: '#2D9C4A' },
  delivery: { name: 'Delivery & Transportation', icon: Truck, color: '#7C3AED' },
  integration: { name: 'Integration Engine', icon: Plug, color: '#6366F1' },
  analytics: { name: 'Analytics / TecsysIQ', icon: BarChart3, color: '#F59E0B' },
  consolidation: { name: 'System Consolidation', icon: Layers, color: '#EC4899' },
  pharmacy: { name: 'Pharmacy Operations', icon: Layers, color: '#7C3AED' },
  financial: { name: 'Financial Impact', icon: DollarSign, color: '#F59E0B' },
};

// Calculate estimated ROI based on scores
function calculateEstimatedROI(scores) {
  let totalSavings = { low: 0, high: 0 };

  if (scores.csc && scores.csc < 4) {
    const gap = 4 - scores.csc;
    totalSavings.low += gap * 1.5;
    totalSavings.high += gap * 3;
  }

  if (scores['in-hospital'] && scores['in-hospital'] < 4) {
    const gap = 4 - scores['in-hospital'];
    totalSavings.low += gap * 2;
    totalSavings.high += gap * 4.5;
  }

  if (scores.delivery && scores.delivery < 4) {
    const gap = 4 - scores.delivery;
    totalSavings.low += gap * 0.75;
    totalSavings.high += gap * 1.75;
  }

  return totalSavings;
}

export default function AssessmentReport() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const assessmentType = searchParams.get('type') || 'standard';
  const assessmentPersona = searchParams.get('persona') || null;

  // Get relevant categories for this persona
  const relevantCategories = useMemo(() => {
    if (assessmentPersona) {
      return getCategoriesForPersona(assessmentPersona);
    }
    return questionCategories;
  }, [assessmentPersona]);

  // Get relevant area IDs for filtering areaScores
  const relevantAreaIds = useMemo(() => {
    if (assessmentPersona && personaCategoryMap[assessmentPersona]) {
      return personaCategoryMap[assessmentPersona];
    }
    return null; // null means show all
  }, [assessmentPersona]);

  const answers = useMemo(() => {
    const savedAnswers = searchParams.get('answers');
    if (savedAnswers) {
      try {
        return JSON.parse(atob(savedAnswers));
      } catch {
        return {};
      }
    }
    return {};
  }, [searchParams]);

  // Calculate category scores (new system) - only for relevant categories
  const categoryScores = useMemo(() => {
    const scores = {};
    const categoriesToScore = assessmentPersona ? relevantCategories : questionCategories;
    categoriesToScore.forEach(cat => {
      const score = calculateCategoryScore(answers, cat.id);
      if (score !== null) {
        scores[cat.id] = score;
      }
    });
    return scores;
  }, [answers, assessmentPersona, relevantCategories]);

  // Legacy scores for backward compatibility - filtered by persona
  const areaScores = useMemo(() => {
    // Try new system first, fall back to legacy
    if (Object.keys(categoryScores).length > 0) {
      const allScores = {
        csc: categoryScores.csc || 0,
        'in-hospital': categoryScores['in-hospital'] || 0,
        delivery: categoryScores.delivery || 0,
        integration: categoryScores.integration || 0,
        analytics: categoryScores.financial || 0,
        consolidation: categoryScores.integration || 0,
        pharmacy: categoryScores.pharmacy || 0,
        financial: categoryScores.financial || 0,
      };
      // Filter by relevant areas if persona is set
      if (relevantAreaIds) {
        const filtered = {};
        relevantAreaIds.forEach(id => {
          if (allScores[id] !== undefined) {
            filtered[id] = allScores[id];
          }
        });
        return filtered;
      }
      return allScores;
    }
    return calculateAreaScores(answers);
  }, [answers, categoryScores, relevantAreaIds]);

  const overallScore = useMemo(() => {
    const scores = Object.values(categoryScores);
    if (scores.length > 0) {
      return scores.reduce((a, b) => a + b, 0) / scores.length;
    }
    return calculateOverallScore(answers);
  }, [answers, categoryScores]);

  // Get low-scoring categories for Tecsys Value Hooks
  const lowScoringCategories = useMemo(() => {
    return relevantCategories.filter(cat => {
      const score = categoryScores[cat.id];
      return score !== null && score !== undefined && score < 3;
    });
  }, [relevantCategories, categoryScores]);

  // Get value hooks for low-scoring categories
  const [expandedHooks, setExpandedHooks] = useState({});

  const toggleHook = (categoryId) => {
    setExpandedHooks(prev => ({ ...prev, [categoryId]: !prev[categoryId] }));
  };

  const overallMaturity = getMaturityLevel(overallScore);
  const priorityAreas = getPriorityAreas(areaScores);
  const quickWins = getQuickWins(areaScores);
  const estimatedROI = calculateEstimatedROI(areaScores);
  const roadmapPhases = getRecommendedRoadmap(categoryScores);

  // Persona-specific roadmap recommendations
  const getPersonaRoadmapFocus = (personaId) => {
    const focusAreas = {
      'supply-chain': {
        title: 'Supply Chain Excellence',
        priorities: [
          'Warehouse Management System (WMS) with automation',
          'Transportation Management System (TMS) for fleet optimization',
          'Point-of-Use (POU) replenishment technologies',
          'Advanced demand planning and forecasting'
        ],
        keyMetrics: ['Inventory turns', 'Labor productivity', 'On-time delivery', 'Stockout reduction']
      },
      'clinical': {
        title: 'Clinical Efficiency & Patient Safety',
        priorities: [
          'Automated charge capture for revenue integrity',
          'Nursing supply efficiency (reduce hunt time)',
          'RFID tracking for high-value items',
          'Real-time inventory visibility at point of care'
        ],
        keyMetrics: ['Clinician time to patient', 'Charge capture accuracy', 'Supply availability', 'Patient safety events']
      },
      'pharmacy': {
        title: 'Pharmacy Operations & Compliance',
        priorities: [
          '340B program optimization for maximum savings',
          'DSCSA compliance and serialization',
          'Controlled substance tracking and diversion prevention',
          'NDC management and substitution logic'
        ],
        keyMetrics: ['340B savings', 'DSCSA compliance', 'Diversion incidents', 'Pharmacy labor hours']
      },
      'cfo': {
        title: 'Financial Performance & ROI',
        priorities: [
          'Enterprise-wide spend visibility and analytics',
          'Charge capture accuracy (99%+ goal)',
          'Inventory investment optimization',
          'Contract compliance and savings realization'
        ],
        keyMetrics: ['Supply chain cost %', 'Working capital', 'Revenue leakage', 'Contract compliance %']
      },
      'it': {
        title: 'Integration & Technical Excellence',
        priorities: [
          'API-first integration architecture',
          'EMR/ERP bi-directional integration',
          'Single sign-on (SSO) and unified UX',
          'Real-time data synchronization'
        ],
        keyMetrics: ['System uptime', 'Integration failures', 'User adoption', 'Data accuracy']
      }
    };

    return focusAreas[personaId] || focusAreas['supply-chain'];
  };

  const personaFocus = useMemo(() => {
    return getPersonaRoadmapFocus(assessmentPersona || 'supply-chain');
  }, [assessmentPersona]);

  const handlePrint = () => window.print();
  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    alert('Report link copied to clipboard!');
  };

  const reportDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric'
  });

  return (
    <div className="min-h-screen bg-slate-50">
      <style>{`
        @media print {
          .no-print { display: none !important; }
          .print-break { page-break-before: always; }
          body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        }
      `}</style>

      {/* Header */}
      <div className="no-print sticky top-0 z-50 bg-white border-b border-slate-200 px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <button
            onClick={() => navigate(`/assessment?results=true&type=${assessmentType}&answers=${searchParams.get('answers')}`)}
            className="flex items-center gap-2 text-slate-600 hover:text-slate-800 transition-colors"
          >
            <ArrowLeft size={20} />
            Back to Results
          </button>
          <div className="flex items-center gap-3">
            <button onClick={handleShare} className="flex items-center gap-2 px-4 py-2 border border-slate-300 rounded-lg text-slate-600 hover:bg-slate-50">
              <Share2 size={16} /> Share
            </button>
            <button onClick={handlePrint} className="flex items-center gap-2 px-4 py-2 bg-[#003B5C] text-white rounded-lg hover:bg-[#002d47]">
              <Printer size={16} /> Print / Save PDF
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Cover */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-[#003B5C] to-[#0077B6] rounded-2xl p-8 text-white mb-8">
          <div className="flex items-start justify-between mb-6">
            <div>
              <div className="flex items-center gap-2 text-[#00B4D8] text-sm font-medium mb-2">
                <FileText size={16} /> SUPPLY CHAIN MATURITY ASSESSMENT
              </div>
              <h1 className="text-3xl font-bold mb-2">
                Executive Summary Report
                {assessmentPersona && <span className="text-lg font-normal ml-2 opacity-80">({assessmentPersona.charAt(0).toUpperCase() + assessmentPersona.slice(1).replace('-', ' ')} Focus)</span>}
              </h1>
              <p className="text-white/70">Generated on {reportDate}</p>
            </div>
          </div>

          <div className="flex items-center gap-6 mt-8 p-6 bg-white/10 rounded-xl">
            <div className="w-24 h-24 rounded-full flex items-center justify-center text-3xl font-bold"
              style={{ backgroundColor: overallMaturity.color }}>
              {overallScore.toFixed(1)}
            </div>
            <div>
              <div className="text-2xl font-semibold">{overallMaturity.label}</div>
              <p className="text-white/80 mt-1 max-w-md">{overallMaturity.description}</p>
            </div>
          </div>
        </motion.div>

        {/* Gap Analysis Radar Chart */}
        <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
          className="bg-white rounded-xl border border-slate-200 p-6 mb-8">
          <h2 className="text-xl font-bold text-[#003B5C] mb-4 flex items-center gap-2">
            <Target size={20} /> Gap Analysis
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-center justify-center">
              <div className="w-64 h-64">
                <RadarChartCompact scores={categoryScores} size={250} categories={relevantCategories} />
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-gray-700 mb-3">Category Scores</h3>
              <div className="space-y-2">
                {relevantCategories.map(cat => {
                  const score = categoryScores[cat.id] || 0;
                  const gap = 5 - score;
                  return (
                    <div key={cat.id} className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">{cat.name}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-2 bg-gray-100 rounded-full">
                          <div className="h-full rounded-full" style={{
                            width: `${(score / 5) * 100}%`,
                            backgroundColor: score >= 4 ? '#2D9C4A' : score >= 3 ? '#F59E0B' : '#EF4444'
                          }} />
                        </div>
                        <span className={`font-bold ${score >= 4 ? 'text-green-600' : score >= 3 ? 'text-amber-600' : 'text-red-600'}`}>
                          {score.toFixed(1)}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.section>

        {/* Maturity Roadmap */}
        <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="bg-white rounded-xl border border-slate-200 p-6 mb-8">
          <h2 className="text-xl font-bold text-[#003B5C] mb-4 flex items-center gap-2">
            <TrendingUp size={20} /> Recommended Roadmap: {personaFocus.title}
          </h2>
          <RoadmapTimeline categoryScores={categoryScores} />

          {/* Persona-specific focus areas */}
          <div className="mt-6 grid md:grid-cols-2 gap-4">
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
              <h3 className="font-semibold text-[#003B5C] mb-2 text-sm">Priority Initiatives</h3>
              <ul className="space-y-1.5">
                {personaFocus.priorities.map((priority, idx) => (
                  <li key={idx} className="text-sm text-gray-700 flex items-start gap-2">
                    <CheckCircle2 size={14} className="text-[#2D9C4A] mt-0.5 flex-shrink-0" />
                    <span>{priority}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-4 bg-green-50 rounded-lg border border-green-100">
              <h3 className="font-semibold text-[#003B5C] mb-2 text-sm">Key Success Metrics</h3>
              <ul className="space-y-1.5">
                {personaFocus.keyMetrics.map((metric, idx) => (
                  <li key={idx} className="text-sm text-gray-700 flex items-start gap-2">
                    <BarChart3 size={14} className="text-[#0077B6] mt-0.5 flex-shrink-0" />
                    <span>{metric}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-4 p-4 bg-slate-50 rounded-lg">
            <p className="text-sm text-gray-600">
              <span className="font-semibold text-[#003B5C]">Recommended starting point: </span>
              {roadmapPhases.find(p => p.recommended)?.name} phase ({roadmapPhases.find(p => p.recommended)?.duration}).
              Focus on {roadmapPhases.find(p => p.recommended)?.focusAreas.slice(0, 2).join(' and ')}.
            </p>
          </div>
        </motion.section>

        {/* Key Findings */}
        <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
          className="bg-white rounded-xl border border-slate-200 p-6 mb-8">
          <h2 className="text-xl font-bold text-[#003B5C] mb-4 flex items-center gap-2">
            <Target size={20} /> Key Findings
          </h2>
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
              <div className="flex items-center gap-2 text-amber-700 font-semibold mb-2">
                <AlertTriangle size={16} /> Priority Areas
              </div>
              <div className="text-2xl font-bold text-amber-800">{priorityAreas.length}</div>
              <p className="text-sm text-amber-600 mt-1">Areas needing immediate attention</p>
            </div>
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center gap-2 text-green-700 font-semibold mb-2">
                <Zap size={16} /> Quick Wins
              </div>
              <div className="text-2xl font-bold text-green-800">{quickWins.length}</div>
              <p className="text-sm text-green-600 mt-1">Areas close to leading status</p>
            </div>
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center gap-2 text-blue-700 font-semibold mb-2">
                <DollarSign size={16} /> Potential Impact
              </div>
              <div className="text-2xl font-bold text-blue-800">{estimatedROI.low.toFixed(0)}-{estimatedROI.high.toFixed(0)}%</div>
              <p className="text-sm text-blue-600 mt-1">Estimated supply chain savings</p>
            </div>
          </div>
        </motion.section>

        {/* Tecsys Value Hooks for Low-Scoring Categories */}
        {lowScoringCategories.length > 0 && (
          <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl border border-amber-200 p-6 mb-8 print-break">
            <h2 className="text-xl font-bold text-[#003B5C] mb-2 flex items-center gap-2">
              <AlertTriangle size={20} className="text-amber-600" /> Opportunity Areas
            </h2>
            <p className="text-sm text-gray-600 mb-4">
              Based on your assessment, these areas show the most potential for improvement:
            </p>
            <div className="space-y-3">
              {lowScoringCategories.map(cat => {
                const score = categoryScores[cat.id];
                const questionsInCategory = assessmentQuestions.filter(q =>
                  q.categoryId === cat.id &&
                  answers[q.id] !== undefined &&
                  answers[q.id] < 3
                );

                return (
                  <div key={cat.id} className="bg-white rounded-lg border border-amber-200">
                    <button
                      onClick={() => toggleHook(cat.id)}
                      className="w-full p-4 flex items-center justify-between text-left hover:bg-amber-50/50 transition-colors"
                    >
                      <div className="flex items-center gap-3 flex-1">
                        <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                          <span className="text-lg font-bold text-amber-700">{score.toFixed(1)}</span>
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-800">{cat.name}</h3>
                          <p className="text-xs text-gray-500">{questionsInCategory.length} improvement opportunities identified</p>
                        </div>
                      </div>
                      {expandedHooks[cat.id] ? (
                        <ChevronUp className="text-gray-400" size={20} />
                      ) : (
                        <ChevronDown className="text-gray-400" size={20} />
                      )}
                    </button>

                    <AnimatePresence>
                      {expandedHooks[cat.id] && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="px-4 pb-4 space-y-3">
                            {questionsInCategory.map(q => (
                              <div key={q.id} className="pl-4 border-l-2 border-amber-300">
                                <p className="text-sm font-medium text-gray-700 mb-1">{q.question}</p>
                                <p className="text-xs text-gray-500 mb-2">
                                  Your answer: {q.options.find(opt => opt.score === answers[q.id])?.label}
                                </p>
                                <div className="text-xs text-[#003B5C] font-medium">
                                  💡 Tecsys can help you reach level 4-5 in this area
                                </div>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.section>
        )}

        {/* Leading Examples */}
        <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
          className="bg-white rounded-xl border border-slate-200 p-6 mb-8">
          <h2 className="text-xl font-bold text-[#003B5C] mb-4 flex items-center gap-2">
            <Award size={20} /> What Leading Looks Like
          </h2>
          <div className="space-y-4">
            {relevantCategories.slice(0, 4).map(cat => {
              const practices = getBestPracticesForCategory(cat.id);
              const topPractice = practices[0];
              if (!topPractice) return null;
              return (
                <div key={cat.id} className="p-4 bg-slate-50 rounded-lg">
                  <h3 className="font-semibold text-gray-800 mb-2">{cat.name}</h3>
                  <div className="flex items-start gap-2 mb-2">
                    <Star className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-gray-600">{topPractice.leadingDescription}</p>
                  </div>
                  {topPractice.leadingExamples[0] && (
                    <p className="text-xs text-gray-500 ml-6">
                      <span className="font-medium">{topPractice.leadingExamples[0].name}:</span> {topPractice.leadingExamples[0].highlight}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </motion.section>

        {/* Maturity by Area */}
        <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
          className="bg-white rounded-xl border border-slate-200 p-6 mb-8">
          <h2 className="text-xl font-bold text-[#003B5C] mb-6 flex items-center gap-2">
            <BarChart3 size={20} /> Maturity by Area
          </h2>
          <div className="space-y-6">
            {Object.entries(areaScores).map(([areaId, score]) => {
              const config = areaConfig[areaId];
              const maturity = getMaturityLevel(score);
              const Icon = config?.icon || Building2;
              const roi = territoryROI[areaId];
              return (
                <div key={areaId} className="border border-slate-200 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                        style={{ backgroundColor: `${config?.color || '#6B7280'}15` }}>
                        <Icon size={24} style={{ color: config?.color || '#6B7280' }} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-800">{config?.name || areaId}</h3>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="px-2 py-0.5 rounded text-xs font-medium text-white"
                            style={{ backgroundColor: maturity.color }}>{maturity.label}</span>
                          <span className="text-sm text-slate-500">Score: {score.toFixed(1)}/5.0</span>
                        </div>
                      </div>
                    </div>
                    {roi?.primary && (
                      <div className="text-right">
                        <div className="text-xs text-slate-500">Potential Impact</div>
                        <div className="font-semibold text-[#2D9C4A]">{roi.primary}</div>
                      </div>
                    )}
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full mb-3">
                    <div className="h-full rounded-full" style={{ width: `${(score / 5) * 100}%`, backgroundColor: maturity.color }} />
                  </div>
                </div>
              );
            })}
          </div>
        </motion.section>

        {/* ROI Opportunity */}
        <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="bg-white rounded-xl border border-slate-200 p-6 mb-8">
          <h2 className="text-xl font-bold text-[#003B5C] mb-4 flex items-center gap-2">
            <DollarSign size={20} /> ROI Opportunity
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {roiMetrics.slice(0, 6).map((metric) => (
              <div key={metric.id} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                <CheckCircle2 size={20} className="text-[#2D9C4A] flex-shrink-0" />
                <div>
                  <div className="font-medium text-slate-700">{metric.label}</div>
                  <div className="text-lg font-bold text-[#003B5C]">{metric.value}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 p-4 bg-gradient-to-r from-[#003B5C]/5 to-[#0077B6]/5 rounded-lg border border-[#003B5C]/10">
            <div className="text-sm text-slate-600">
              <span className="font-semibold text-[#003B5C]">Average Customer Impact: </span>
              Tecsys healthcare customers report an average impact of <span className="font-bold text-[#2D9C4A]">13%</span> on total supply chain spend.
            </div>
          </div>
        </motion.section>

        {/* Next Steps */}
        <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
          className="bg-gradient-to-br from-[#003B5C] to-[#0077B6] rounded-2xl p-8 text-white">
          <h2 className="text-xl font-bold mb-4">Next Steps</h2>
          <p className="text-white/80 mb-6">
            This assessment provides a high-level view of your supply chain maturity. To develop a detailed roadmap:
          </p>
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="p-4 bg-white/10 rounded-lg">
              <div className="font-semibold mb-1">1. Discovery Session</div>
              <p className="text-sm text-white/70">Deep-dive into current operations</p>
            </div>
            <div className="p-4 bg-white/10 rounded-lg">
              <div className="font-semibold mb-1">2. ROI Analysis</div>
              <p className="text-sm text-white/70">Detailed financial modeling</p>
            </div>
            <div className="p-4 bg-white/10 rounded-lg">
              <div className="font-semibold mb-1">3. Solution Design</div>
              <p className="text-sm text-white/70">Phased implementation roadmap</p>
            </div>
          </div>
          <div className="no-print flex items-center justify-center gap-4">
            <button onClick={() => window.open('mailto:sales@tecsys.com?subject=Assessment%20Follow-up', '_blank')}
              className="px-6 py-3 bg-white text-[#003B5C] rounded-lg font-semibold hover:bg-[#E8F4F8]">
              Request Consultation
            </button>
            <button onClick={() => navigate('/')}
              className="px-6 py-3 bg-white/20 rounded-lg font-medium hover:bg-white/30">
              Explore Solutions
            </button>
          </div>
        </motion.section>

        <div className="mt-8 text-center text-sm text-slate-500">
          <p>© {new Date().getFullYear()} Tecsys Inc. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}
