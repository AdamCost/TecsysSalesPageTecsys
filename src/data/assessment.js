// Assessment questions organized by territory/area with scoring
// Maturity levels: Reactive (1-2), Developing (2-3), Optimizing (3-4), Leading (4-5)

export const assessmentQuestions = [
  // ─── CSC Questions ──────────────────────────────────────
  {
    id: 'csc-automation',
    areaId: 'csc',
    question: 'What level of warehouse automation do you currently have at your CSC/distribution center?',
    options: [
      { label: 'Mostly manual picking with paper-based processes', score: 1 },
      { label: 'Basic barcode scanning with some RF devices', score: 2 },
      { label: 'Voice picking or light-directed picking in some areas', score: 3 },
      { label: 'Automated storage (ASRS/VLM) with integrated WMS', score: 4 },
      { label: 'Full automation with robotics, conveyors, and real-time orchestration', score: 5 },
    ],
  },
  {
    id: 'csc-case-picking',
    areaId: 'csc',
    question: 'How do you handle surgical case cart picking?',
    options: [
      { label: 'Case carts picked at individual hospitals only', score: 1 },
      { label: 'Some centralized picking but limited integration with OR schedule', score: 2 },
      { label: 'Centralized picking with preference card integration', score: 3 },
      { label: 'Fully centralized with real-time schedule sync and verification', score: 4 },
      { label: 'Predictive picking with ML-based demand planning and custom packs', score: 5 },
    ],
  },
  {
    id: 'csc-demand-planning',
    areaId: 'csc',
    question: 'How mature is your demand planning and forecasting?',
    options: [
      { label: 'Reactive ordering based on stockouts', score: 1 },
      { label: 'Basic min/max reorder points manually maintained', score: 2 },
      { label: 'Automated reorder with historical trend analysis', score: 3 },
      { label: 'Demand consolidation across facilities with forecasting', score: 4 },
      { label: 'ML-powered forecasting with demographic and seasonal modeling', score: 5 },
    ],
  },
  {
    id: 'csc-visibility',
    areaId: 'csc',
    question: 'What visibility do you have into inventory across your network?',
    options: [
      { label: 'Limited visibility - each facility manages independently', score: 1 },
      { label: 'Periodic reports compiled manually from multiple systems', score: 2 },
      { label: 'Single system for warehouse but separate hospital systems', score: 3 },
      { label: 'Real-time visibility across CSC and most hospital locations', score: 4 },
      { label: 'Complete network visibility including in-transit, consignment, and point-of-use', score: 5 },
    ],
  },

  // ─── In-Hospital Questions ──────────────────────────────
  {
    id: 'hospital-par',
    areaId: 'in-hospital',
    question: 'How do you manage PAR levels on nursing units?',
    options: [
      { label: 'Manual counting and paper requisitions', score: 1 },
      { label: 'Basic mobile scanning with manual reorder entry', score: 2 },
      { label: 'Automated PAR with barcode-triggered replenishment', score: 3 },
      { label: 'RFID or weight-based bins with real-time tracking', score: 4 },
      { label: 'AI-optimized PAR levels with demand-driven auto-replenishment', score: 5 },
    ],
  },
  {
    id: 'hospital-or-integration',
    areaId: 'in-hospital',
    question: 'How integrated is your OR supply chain with the surgical schedule?',
    options: [
      { label: 'No integration - supplies pulled day-of based on experience', score: 1 },
      { label: 'Basic preference cards exist but often inaccurate', score: 2 },
      { label: 'Preference cards maintained and used for case cart building', score: 3 },
      { label: 'Real-time EMR integration with inventory availability checks', score: 4 },
      { label: 'Predictive case planning with automatic supply reservations', score: 5 },
    ],
  },
  {
    id: 'hospital-charge-capture',
    areaId: 'in-hospital',
    question: 'How accurate is your charge capture for supplies used in procedures?',
    options: [
      { label: 'Mostly manual documentation, significant missed charges', score: 1 },
      { label: 'Some scanning but heavy post-case reconciliation needed', score: 2 },
      { label: 'Barcode scanning at point-of-use with reasonable accuracy', score: 3 },
      { label: 'Automated capture with EMR integration, minimal corrections', score: 4 },
      { label: 'Real-time charge capture with 99%+ accuracy, no reconciliation', score: 5 },
    ],
  },
  {
    id: 'hospital-pharmacy',
    areaId: 'in-hospital',
    question: 'How do you manage pharmacy inventory and ADM replenishment?',
    options: [
      { label: 'Manual counts and separate systems per ADM vendor', score: 1 },
      { label: 'Basic integration but siloed by automation type', score: 2 },
      { label: 'Unified view of pharmacy inventory with manual replenishment', score: 3 },
      { label: 'Single orchestration layer across all ADMs with auto-replenishment', score: 4 },
      { label: 'Full pharmacy automation with DSCSA compliance and 340B optimization', score: 5 },
    ],
  },
  {
    id: 'hospital-expiry',
    areaId: 'in-hospital',
    question: 'How do you handle expiry management for high-value items?',
    options: [
      { label: 'No systematic tracking, products occasionally expire on shelf', score: 1 },
      { label: 'Manual expiry checks with periodic audits', score: 2 },
      { label: 'System alerts for upcoming expiry but manual action required', score: 3 },
      { label: 'FEFO logic enforced with automated redistribution suggestions', score: 4 },
      { label: 'Predictive expiry management with automatic transfers between facilities', score: 5 },
    ],
  },

  // ─── Delivery Questions ─────────────────────────────────
  {
    id: 'delivery-fleet',
    areaId: 'delivery',
    question: 'How do you manage your delivery fleet and routes?',
    options: [
      { label: 'Fixed routes with manual scheduling', score: 1 },
      { label: 'Basic dispatch software but limited optimization', score: 2 },
      { label: 'Route optimization with driver scheduling', score: 3 },
      { label: 'Real-time TMS with dynamic route adjustments', score: 4 },
      { label: 'AI-optimized routing with multi-modal delivery options', score: 5 },
    ],
  },
  {
    id: 'delivery-tracking',
    areaId: 'delivery',
    question: 'What visibility do you have into goods in transit?',
    options: [
      { label: 'No real-time tracking, rely on scheduled delivery times', score: 1 },
      { label: 'Basic tracking for priority shipments only', score: 2 },
      { label: 'GPS tracking on vehicles with estimated arrival times', score: 3 },
      { label: 'Package-level tracking with proof of delivery', score: 4 },
      { label: 'Real-time tracking of all items with temperature monitoring and alerts', score: 5 },
    ],
  },
  {
    id: 'delivery-home',
    areaId: 'delivery',
    question: 'Do you support hospital-at-home or patient home delivery?',
    options: [
      { label: 'No home delivery capability', score: 1 },
      { label: 'Limited home delivery through third-party services', score: 2 },
      { label: 'Basic home delivery for select programs', score: 3 },
      { label: 'Integrated home delivery with patient-specific supply kits', score: 4 },
      { label: 'Full hospital-at-home supply chain with scheduled replenishment', score: 5 },
    ],
  },

  // ─── Cross-Cutting Questions ────────────────────────────
  {
    id: 'integration-erp',
    areaId: 'integration',
    question: 'How integrated is your supply chain with your ERP and EMR systems?',
    options: [
      { label: 'Separate systems with manual data transfer', score: 1 },
      { label: 'Basic file-based integrations with delays', score: 2 },
      { label: 'Real-time interfaces for key transactions', score: 3 },
      { label: 'Deep integration with ERP, EMR, and financial systems', score: 4 },
      { label: 'Unified platform with embedded EMR tabs and API-based connectivity', score: 5 },
    ],
  },
  {
    id: 'analytics-capability',
    areaId: 'analytics',
    question: 'What analytics capabilities do you have for supply chain decisions?',
    options: [
      { label: 'Basic reports from multiple systems, mostly spreadsheets', score: 1 },
      { label: 'Standard reports from SCM system with limited customization', score: 2 },
      { label: 'BI tool integration with custom dashboards', score: 3 },
      { label: 'Advanced analytics with predictive capabilities', score: 4 },
      { label: 'ML-powered insights with prescriptive recommendations', score: 5 },
    ],
  },
  {
    id: 'system-consolidation',
    areaId: 'consolidation',
    question: 'How many separate systems do you use to manage your supply chain?',
    options: [
      { label: '10+ separate systems across functions', score: 1 },
      { label: '6-10 systems with some integration', score: 2 },
      { label: '3-5 main systems with good integration', score: 3 },
      { label: '2-3 core platforms with unified data layer', score: 4 },
      { label: 'Single unified platform for all supply chain functions', score: 5 },
    ],
  },
];

// Maturity level definitions
export const maturityLevels = [
  {
    id: 'reactive',
    label: 'Reactive',
    range: [1, 2],
    color: '#EF4444', // Red
    description: 'Manual processes, limited visibility, reactive to problems',
  },
  {
    id: 'developing',
    label: 'Developing',
    range: [2, 3],
    color: '#F59E0B', // Amber
    description: 'Basic automation, some standardization, improving visibility',
  },
  {
    id: 'optimizing',
    label: 'Optimizing',
    range: [3, 4],
    color: '#84CC16', // Light green
    description: 'Integrated systems, data-driven decisions, proactive management',
  },
  {
    id: 'leading',
    label: 'Leading',
    range: [4, 5],
    color: '#22C55E', // Green
    description: 'Full automation, predictive analytics, continuous optimization',
  },
];

// Map questions to territories for scoring
export const areaMapping = {
  csc: ['csc-automation', 'csc-case-picking', 'csc-demand-planning', 'csc-visibility'],
  'in-hospital': ['hospital-par', 'hospital-or-integration', 'hospital-charge-capture', 'hospital-pharmacy', 'hospital-expiry'],
  delivery: ['delivery-fleet', 'delivery-tracking', 'delivery-home'],
  integration: ['integration-erp'],
  analytics: ['analytics-capability'],
  consolidation: ['system-consolidation'],
};

// Calculate maturity level from score
export function getMaturityLevel(score) {
  return maturityLevels.find(level => score >= level.range[0] && score < level.range[1]) || maturityLevels[maturityLevels.length - 1];
}

// Calculate area scores from answers
export function calculateAreaScores(answers) {
  const scores = {};

  for (const [area, questionIds] of Object.entries(areaMapping)) {
    const areaAnswers = questionIds.map(id => answers[id]).filter(a => a !== undefined);
    if (areaAnswers.length > 0) {
      scores[area] = areaAnswers.reduce((sum, score) => sum + score, 0) / areaAnswers.length;
    }
  }

  return scores;
}

// Calculate overall score
export function calculateOverallScore(answers) {
  const allScores = Object.values(answers).filter(a => a !== undefined);
  if (allScores.length === 0) return 0;
  return allScores.reduce((sum, score) => sum + score, 0) / allScores.length;
}
