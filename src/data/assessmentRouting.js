// Assessment routing - maps questions to sub-areas and provides maturity recommendations

// Question ID to SubArea mapping for granular navigation
export const questionToSubArea = {
  'csc-automation': ['automation-medsurg'],
  'csc-case-picking': ['surgical-case-picking'],
  'csc-demand-planning': ['pharmacy-ops', 'automation-medsurg'],
  'csc-visibility': ['staging-shipping', 'pharmacy-ops'],
  'hospital-par': ['nursing-units'],
  'hospital-or-integration': ['operating-rooms'],
  'hospital-charge-capture': ['operating-rooms', 'cath-lab-ir'],
  'hospital-pharmacy': ['hospital-pharmacy'],
  'hospital-expiry': ['cath-lab-ir', 'hospital-pharmacy'],
  'delivery-fleet': ['courier-dispatch'],
  'delivery-tracking': ['delivery-tracking'],
  'delivery-home': ['home-delivery', 'homecare'],
  'integration-erp': [],
  'analytics-capability': [],
  'system-consolidation': [],
};

// Territory to recommended sub-areas (primary focus areas)
export const territoryPrimarySubAreas = {
  csc: ['surgical-case-picking', 'automation-medsurg', 'pharmacy-ops'],
  'in-hospital': ['operating-rooms', 'nursing-units', 'hospital-pharmacy'],
  delivery: ['delivery-tracking', 'courier-dispatch', 'home-delivery'],
};

// Maturity recommendations per sub-area at each level
export const maturityRecommendations = {
  'surgical-case-picking': {
    1: { headline: 'Start centralizing case cart picking', valueProps: ['case-picking'], roi: '8-10% perioperative value' },
    2: { headline: 'Integrate with surgical schedule', valueProps: ['preference-cards', 'case-cart-mgmt'], roi: null },
    3: { headline: 'Add verification and tracking', valueProps: ['pre-picking', 'auto-data-capture'], roi: null },
    4: { headline: 'Move to predictive picking', valueProps: ['demand-planning', 'ml-forecasting'], roi: null },
  },
  'automation-medsurg': {
    1: { headline: 'Implement basic warehouse automation', valueProps: ['optimize-picking'], roi: '6-12% CSC savings' },
    2: { headline: 'Add voice or light-directed picking', valueProps: ['optimize-picking', 'full-visibility'], roi: null },
    3: { headline: 'Integrate ASRS/VLM systems', valueProps: ['maturity-path', 'demand-planning'], roi: null },
    4: { headline: 'Deploy robotics and orchestration', valueProps: ['track-anything', 'transportation'], roi: null },
  },
  'pharmacy-ops': {
    1: { headline: 'Centralize pharmacy operations', valueProps: ['centralize-80-90', 'centralized-purchasing'], roi: '25-40% inventory reduction' },
    2: { headline: 'Add DSCSA compliance', valueProps: ['dscsa', '340b'], roi: null },
    3: { headline: 'Optimize 340B and pricing', valueProps: ['quicksort', 'drug-shortage'], roi: '5-7% price accuracy' },
    4: { headline: 'Expand to specialty pharmacy', valueProps: ['specialty-pharma', 'hospital-at-home'], roi: null },
  },
  'nursing-units': {
    1: { headline: 'Automate PAR management', valueProps: ['no-stockouts', 'no-hoarding'], roi: 'Up to 10% labor recovery' },
    2: { headline: 'Add barcode-triggered replenishment', valueProps: ['nurses-focus', 'clinical-labor-recovery'], roi: null },
    3: { headline: 'Deploy RFID tracking', valueProps: ['shrinkage-reduction', 'enterprise-visibility'], roi: null },
    4: { headline: 'Enable AI-optimized PAR levels', valueProps: ['demand-consolidation', 'standardization'], roi: null },
  },
  'operating-rooms': {
    1: { headline: 'Build preference cards', valueProps: ['preference-cards', 'case-cart-mgmt'], roi: '8-10% perioperative value' },
    2: { headline: 'Integrate with EMR', valueProps: ['epic-integration', 'case-planning-inventory'], roi: null },
    3: { headline: 'Automate charge capture', valueProps: ['auto-data-capture', 'no-post-case-fixing'], roi: null },
    4: { headline: 'Enable predictive case planning', valueProps: ['case-costing', 'clinician-happiness'], roi: null },
  },
  'cath-lab-ir': {
    1: { headline: 'Track high-value items', valueProps: ['specialty-tracking', 'expiry-tracking'], roi: null },
    2: { headline: 'Add point-of-use capture', valueProps: ['cath-case-costing', 'auto-data-capture'], roi: null },
    3: { headline: 'Deploy RFID smart cabinets', valueProps: ['enterprise-visibility'], roi: null },
    4: { headline: 'Enable automated redistribution', valueProps: ['shrinkage-reduction'], roi: null },
  },
  'hospital-pharmacy': {
    1: { headline: 'Unify ADM replenishment', valueProps: ['agnostic-orchestration', 'adm-replenishment'], roi: '20-30% productivity' },
    2: { headline: 'Add controlled substance tracking', valueProps: ['temp-controlled', 'pou-everywhere'], roi: null },
    3: { headline: 'Integrate all satellite locations', valueProps: ['express-order', 'ndc-management'], roi: null },
    4: { headline: 'Enable full automation', valueProps: ['usp-compliance'], roi: null },
  },
  'delivery-tracking': {
    1: { headline: 'Implement package-level tracking', valueProps: ['track-all-goods'], roi: '3-7% fleet savings' },
    2: { headline: 'Add GPS and proof of delivery', valueProps: ['fleet-logistics'], roi: null },
    3: { headline: 'Enable real-time visibility', valueProps: ['transport-cost-optimization'], roi: null },
    4: { headline: 'Add temperature monitoring', valueProps: ['track-all-goods'], roi: null },
  },
  'courier-dispatch': {
    1: { headline: 'Optimize delivery routes', valueProps: ['fleet-logistics'], roi: '3-7% fleet savings' },
    2: { headline: 'Add driver scheduling', valueProps: ['transport-cost-optimization'], roi: null },
    3: { headline: 'Enable dynamic routing', valueProps: ['fleet-logistics'], roi: null },
    4: { headline: 'Deploy AI route optimization', valueProps: ['transport-cost-optimization'], roi: null },
  },
  'home-delivery': {
    1: { headline: 'Launch basic home delivery', valueProps: ['hospital-at-home'], roi: null },
    2: { headline: 'Add patient-specific kits', valueProps: ['track-all-goods'], roi: null },
    3: { headline: 'Integrate with clinical programs', valueProps: ['hospital-at-home'], roi: null },
    4: { headline: 'Enable scheduled replenishment', valueProps: ['hospital-at-home', 'track-all-goods'], roi: null },
  },
};

// ROI metrics by territory
export const territoryROI = {
  csc: { primary: '6-12% savings', secondary: '8-10% perioperative value' },
  'in-hospital': { primary: '8-10% perioperative value', secondary: 'Up to 10% clinical labor recovery' },
  delivery: { primary: '3-7% fleet savings', secondary: null },
  integration: { primary: 'Fewer interfaces', secondary: 'Reduced maintenance' },
  analytics: { primary: 'Data-driven decisions', secondary: 'ML forecasting' },
  consolidation: { primary: 'Platform consolidation', secondary: 'Unified view' },
};

// Get priority areas based on scores (lowest scores = highest priority)
export function getPriorityAreas(scores, limit = 3) {
  return Object.entries(scores)
    .filter(([area]) => ['csc', 'in-hospital', 'delivery'].includes(area))
    .map(([area, score]) => ({
      area,
      score,
      gap: 5 - score, // Distance to "Leading" (max score 5)
      roi: territoryROI[area]?.primary,
    }))
    .sort((a, b) => a.score - b.score)
    .slice(0, limit);
}

// Get quick wins (areas scoring 3-4, close to "Leading")
export function getQuickWins(scores) {
  return Object.entries(scores)
    .filter(([area, score]) => score >= 3 && score < 4 && ['csc', 'in-hospital', 'delivery'].includes(area))
    .map(([area, score]) => ({
      area,
      score,
      gap: 5 - score,
      roi: territoryROI[area]?.primary,
    }))
    .sort((a, b) => b.score - a.score);
}

// Get recommended sub-areas for a territory based on score
export function getRecommendedSubAreas(territoryId, score) {
  const subAreas = territoryPrimarySubAreas[territoryId] || [];
  const maturityLevel = Math.floor(score);

  return subAreas.map(subAreaId => ({
    subAreaId,
    recommendation: maturityRecommendations[subAreaId]?.[maturityLevel] || null,
  })).filter(item => item.recommendation);
}

// Encode scores for URL
export function encodeScores(scores) {
  try {
    return btoa(JSON.stringify(scores));
  } catch {
    return '';
  }
}

// Decode scores from URL
export function decodeScores(encoded) {
  try {
    return JSON.parse(atob(encoded));
  } catch {
    return null;
  }
}

// Build assessment URL with scores
export function buildAssessmentUrl(path, scores) {
  const encoded = encodeScores(scores);
  return `${path}?assessment=${encoded}`;
}
