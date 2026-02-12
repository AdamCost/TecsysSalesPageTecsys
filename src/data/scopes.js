/**
 * scopes.js — Scope definitions for the Role × Scope assessment architecture
 *
 * Scopes determine which question categories appear in the assessment.
 * Users can multi-select scopes based on their areas of responsibility.
 *
 * Each scope has:
 * - id: unique identifier used in URL params
 * - label: display name
 * - shortLabel: abbreviated name for chips/tags
 * - description: what this scope covers
 * - icon: Lucide icon name
 * - questionPrefixes: which question ID prefixes map to this scope
 */

export const SCOPES = [
  {
    id: 'csc',
    label: 'CSC / Warehouse',
    shortLabel: 'CSC',
    description: 'Automation, picking, demand planning, custom packs, cold chain, receiving',
    icon: 'Warehouse',
    color: 'blue',
    questionPrefixes: ['SC-Q1', 'SC-Q2', 'SC-Q3', 'SC-Q4', 'SC-Q5', 'SC-Q6', 'SC-Q7', 'SC-Q8', 'SC-Q9'],
  },
  {
    id: 'nursing',
    label: 'Nursing Floor / Med-Surg',
    shortLabel: 'Nursing',
    description: 'PAR levels, storeroom management, replenishment, hoarding, night/weekend',
    icon: 'Heart',
    color: 'pink',
    questionPrefixes: ['CN-Q1', 'CN-Q3', 'CN-Q4', 'CN-Q5', 'CN-Q6', 'CN-Q7', 'CN-Q8', 'CN-Q10', 'CN-Q14', 'CN-Q15', 'CN-Q16', 'CN-Q17', 'CN-Q18'],
  },
  {
    id: 'procedural',
    label: 'Procedural (OR/Cath Lab/IR)',
    shortLabel: 'Procedural',
    description: 'Case carts, preference cards, high-value items, implant tracking, consignment, charge capture',
    icon: 'Scissors',
    color: 'purple',
    questionPrefixes: ['CN-Q2', 'CN-Q9', 'CN-Q11', 'CN-Q12', 'CN-Q13', 'SC-Q10', 'SC-Q11', 'SC-Q12', 'SC-Q13', 'SC-Q14', 'SC-Q15', 'SC-Q16', 'SC-Q17'],
  },
  {
    id: 'pharmacy',
    label: 'Pharmacy Supply Chain',
    shortLabel: 'Pharmacy',
    description: 'Upstream pipeline, ADM replenishment, shortage management, 340B, DSCSA, controlled substances',
    icon: 'Pill',
    color: 'green',
    questionPrefixes: ['PH-Q'],
  },
  {
    id: 'transport',
    label: 'Transportation / Delivery',
    shortLabel: 'Transport',
    description: 'Fleet logistics, in-transit visibility, courier dispatch, home delivery',
    icon: 'Truck',
    color: 'orange',
    questionPrefixes: ['SC-Q19', 'SC-Q20', 'SC-Q21', 'SC-Q22'],
  },
  {
    id: 'enterprise',
    label: 'Enterprise / Strategy',
    shortLabel: 'Enterprise',
    description: 'System count, platform consolidation, standardization, total spend visibility, analytics',
    icon: 'Building2',
    color: 'slate',
    questionPrefixes: ['SC-Q18', 'SC-Q23', 'SC-Q24', 'SC-Q25', 'SC-Q26', 'SC-Q27', 'SC-Q28', 'SC-Q29', 'SC-Q30', 'CF-Q', 'IT-Q'],
  },
];

// ═══════════════════════════════════════════════════════════
// HELPER FUNCTIONS
// ═══════════════════════════════════════════════════════════

/**
 * Get a scope by ID
 */
export const getScopeById = (scopeId) => SCOPES.find(s => s.id === scopeId);

/**
 * Check if a question ID belongs to a scope
 */
export const questionBelongsToScope = (questionId, scopeId) => {
  const scope = getScopeById(scopeId);
  if (!scope) return false;

  return scope.questionPrefixes.some(prefix => questionId.startsWith(prefix));
};

/**
 * Get all scopes that a question belongs to
 */
export const getScopesForQuestion = (questionId) => {
  return SCOPES.filter(scope =>
    scope.questionPrefixes.some(prefix => questionId.startsWith(prefix))
  ).map(s => s.id);
};

/**
 * Filter questions by selected scopes
 */
export const filterQuestionsByScopes = (questions, selectedScopes) => {
  if (!selectedScopes || selectedScopes.length === 0) {
    return questions;
  }

  return questions.filter(q => {
    const questionScopes = getScopesForQuestion(q.id);
    return questionScopes.some(qs => selectedScopes.includes(qs));
  });
};

/**
 * Get scope color class for Tailwind
 */
export const getScopeColorClass = (scopeId, variant = 'bg') => {
  const colorMap = {
    csc: { bg: 'bg-blue-100', text: 'text-blue-700', border: 'border-blue-300' },
    nursing: { bg: 'bg-pink-100', text: 'text-pink-700', border: 'border-pink-300' },
    procedural: { bg: 'bg-purple-100', text: 'text-purple-700', border: 'border-purple-300' },
    pharmacy: { bg: 'bg-green-100', text: 'text-green-700', border: 'border-green-300' },
    transport: { bg: 'bg-orange-100', text: 'text-orange-700', border: 'border-orange-300' },
    enterprise: { bg: 'bg-slate-100', text: 'text-slate-700', border: 'border-slate-300' },
  };

  return colorMap[scopeId]?.[variant] || 'bg-gray-100';
};

/**
 * Convert scopes array to URL param string
 */
export const scopesToUrlParam = (scopes) => scopes.join(',');

/**
 * Parse URL param string to scopes array
 */
export const urlParamToScopes = (param) => {
  if (!param) return [];
  return param.split(',').filter(s => SCOPES.some(scope => scope.id === s));
};
