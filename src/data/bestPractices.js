// Best Practices Data - Leading Examples per Capability
// Each entry maps to assessment questions and provides benchmarks

export const bestPractices = {
  // ═══════════════════════════════════════════════════════════
  // CSC / SELF-DISTRIBUTION
  // ═══════════════════════════════════════════════════════════
  'csc-automation': {
    categoryId: 'csc',
    personas: ['supply-chain', 'cfo', 'it'],
    leadingDescription: 'Fully automated warehouse with robotics, voice picking, and real-time orchestration',
    leadingExamples: [
      { name: 'Intermountain Health', highlight: 'AutoStore + voice picking, 500+ lines/hour throughput' },
      { name: 'Mercy', highlight: 'Integrated automation serving 40+ hospitals from central CSC' },
      { name: 'Corewell Health', highlight: 'Full WCS integration with real-time inventory visibility' },
    ],
    whatLeadingLooksLike: [
      '99.9% pick accuracy across all zones',
      '40% labor reduction vs manual operations',
      'Real-time inventory visibility across all facilities',
      'Sub-24hr order-to-delivery for routine orders',
    ],
    tecsysEnables: 'Full WMS with AutoStore, voice, LUM, carousels, and robotic integration',
    roiPotential: '6-12% savings on items managed',
  },
  'csc-case-picking': {
    categoryId: 'csc',
    personas: ['supply-chain', 'clinical', 'cfo'],
    leadingDescription: 'Centralized case cart assembly with preference card sync and real-time schedule integration',
    leadingExamples: [
      { name: 'Vanderbilt', highlight: 'Case carts built 24hrs ahead with 99% accuracy' },
      { name: 'Banner Health', highlight: 'Centralized surgical picking for 30+ facilities' },
      { name: 'AdventHealth', highlight: 'Voice-directed case picking with real-time OR schedule' },
    ],
    whatLeadingLooksLike: [
      'Zero supply-related OR cancellations',
      '99%+ case cart accuracy on first pick',
      'Preference cards updated from actual usage data',
      'Real-time visibility into cart status and location',
    ],
    tecsysEnables: 'Surgical case picking module with preference card management and schedule integration',
    roiPotential: '8-10% perioperative value',
  },
  'csc-demand-planning': {
    categoryId: 'csc',
    personas: ['supply-chain', 'cfo', 'it'],
    leadingDescription: 'ML-powered demand forecasting with procedure-based and demographic demand sensing',
    leadingExamples: [
      { name: 'Prisma Health', highlight: 'Predictive analytics reduced stockouts by 60%' },
      { name: 'Wellstar', highlight: 'Demand consolidation across 11 hospitals optimizes purchasing' },
      { name: 'Orlando Health', highlight: 'Seasonal forecasting for procedure-based demand' },
    ],
    whatLeadingLooksLike: [
      '95%+ forecast accuracy for routine items',
      '30% reduction in safety stock requirements',
      'Procedure schedule drives demand signals',
      'Automated reorder optimization across network',
    ],
    tecsysEnables: 'TecsysIQ demand planning with ML forecasting and buyer workbench',
    roiPotential: '15-25% inventory reduction',
  },
  'csc-pharma-centralization': {
    categoryId: 'csc',
    personas: ['supply-chain', 'pharmacy', 'cfo'],
    leadingDescription: '80-90% of pharmacy operations centralized to CSC including compounding and repackaging',
    leadingExamples: [
      { name: 'UW Medicine', highlight: '85% pharmacy centralization with full compounding' },
      { name: 'Texas Children\'s', highlight: 'Centralized IV compounding serving all facilities' },
      { name: 'St. Luke\'s', highlight: 'Central 340B management with GPO optimization' },
    ],
    whatLeadingLooksLike: [
      'Hospital pharmacies focus on clinical care, not logistics',
      'Centralized purchasing with maximum contract leverage',
      'Single inventory pool reduces total investment',
      'Standardized processes across all facilities',
    ],
    tecsysEnables: 'CPSC pharmacy module with centralized 340B, DSCSA, and compounding workflows',
    roiPotential: '25-40% pharmacy inventory reduction',
  },
  'csc-custom-packs': {
    categoryId: 'csc',
    personas: ['supply-chain', 'clinical', 'cfo'],
    leadingDescription: 'Full custom pack program with sterile/non-sterile capabilities and procedure optimization',
    leadingExamples: [
      { name: 'Sanford Health', highlight: 'Custom procedure packs reduce OR setup time by 30%' },
      { name: 'Gundersen', highlight: 'Sterile and non-sterile pack assembly with full traceability' },
    ],
    whatLeadingLooksLike: [
      'Procedure-specific packs reduce OR waste',
      'Full lot/serial traceability for all pack contents',
      'Pack optimization based on actual usage data',
      'Reduced product touches and handling costs',
    ],
    tecsysEnables: 'Kit and tray management with sterile processing workflows',
    roiPotential: '5-10% procedure supply cost reduction',
  },
  'csc-homecare': {
    categoryId: 'csc',
    personas: ['supply-chain', 'clinical', 'cfo'],
    leadingDescription: 'Full hospital-at-home supply chain with patient-specific kitting and real-time tracking',
    leadingExamples: [
      { name: 'Intermountain', highlight: 'Hospital-at-home program fully integrated with CSC' },
      { name: 'UNC Health', highlight: 'Patient-specific kits delivered with real-time tracking' },
    ],
    whatLeadingLooksLike: [
      'Patient-specific supply kits assembled at CSC',
      'Real-time delivery tracking to patient homes',
      'Integrated with clinical home care workflows',
      'Returns and waste management included',
    ],
    tecsysEnables: 'Homecare module with patient kitting and delivery tracking',
    roiPotential: 'Enables hospital-at-home revenue',
  },

  // ═══════════════════════════════════════════════════════════
  // IN-HOSPITAL SUPPLY CHAIN
  // ═══════════════════════════════════════════════════════════
  'hospital-par-management': {
    categoryId: 'in-hospital',
    personas: ['supply-chain', 'clinical', 'cfo'],
    leadingDescription: 'AI-optimized PAR levels with demand-driven replenishment and perpetual inventory',
    leadingExamples: [
      { name: 'CHUM', highlight: 'RFID-enabled PAR management across all nursing units' },
      { name: 'Parkview Health', highlight: 'Demand-driven replenishment reduced stockouts 80%' },
    ],
    whatLeadingLooksLike: [
      'PAR levels adjust automatically based on demand',
      'No counting required - perpetual inventory via RFID',
      'Clinicians never hunt for supplies',
      'Supply chain staff handle replenishment, not nurses',
    ],
    tecsysEnables: 'RFID panels, smart cabinets, and mobile PAR management',
    roiPotential: 'Up to 10% clinical labor recovery',
  },
  'hospital-or-integration': {
    categoryId: 'in-hospital',
    personas: ['supply-chain', 'clinical', 'cfo', 'it'],
    leadingDescription: 'Surgical schedule automatically drives supply chain with real-time inventory validation',
    leadingExamples: [
      { name: 'Vanderbilt', highlight: 'Case carts built 24hrs ahead, 99% accuracy' },
      { name: 'UNC Health', highlight: 'Epic-embedded supply tab, no system switching' },
      { name: 'Sanford Health', highlight: 'Real-time inventory check prevents scheduling conflicts' },
    ],
    whatLeadingLooksLike: [
      'Zero supply-related OR cancellations',
      'Automatic charge capture at point-of-use',
      'Preference cards updated from actual usage data',
      'Case carts verified before leaving central',
    ],
    tecsysEnables: 'Epic tab integration, preference card optimization, case cart automation',
    roiPotential: '8-10% perioperative value',
  },
  'hospital-charge-capture': {
    categoryId: 'in-hospital',
    personas: ['supply-chain', 'clinical', 'cfo'],
    leadingDescription: 'Real-time charge capture with EMR integration and 98%+ accuracy',
    leadingExamples: [
      { name: 'UNC Health', highlight: '98%+ charge capture accuracy with Epic integration' },
      { name: 'Sanford', highlight: 'Automated charge posting eliminates manual entry' },
    ],
    whatLeadingLooksLike: [
      'Every item scanned posts to patient record automatically',
      'No end-of-day charge reconciliation needed',
      'Missed charges virtually eliminated',
      'Real-time visibility into case costs',
    ],
    tecsysEnables: 'Point-of-use data capture with EMR charge integration',
    roiPotential: '2-5% revenue recovery',
  },
  'hospital-expiry': {
    categoryId: 'in-hospital',
    personas: ['supply-chain', 'clinical', 'pharmacy', 'cfo'],
    leadingDescription: 'Real-time expiry tracking with FEFO logic and proactive redistribution',
    leadingExamples: [
      { name: 'Corewell', highlight: 'Reduced expiry waste by 70% with FEFO automation' },
      { name: 'McLeod', highlight: 'Proactive redistribution of expiring products' },
    ],
    whatLeadingLooksLike: [
      'Products used before they expire (FEFO)',
      'Automatic alerts for approaching expiration',
      'Inter-facility transfers to prevent waste',
      'Near-zero expiry waste on high-value items',
    ],
    tecsysEnables: 'Expiry tracking with FEFO logic and redistribution workflows',
    roiPotential: '40-60% reduction in expiry waste',
  },
  'hospital-cath-lab': {
    categoryId: 'in-hospital',
    personas: ['supply-chain', 'clinical', 'cfo'],
    leadingDescription: 'RFID smart cabinets with automated tracking, consignment, and usage analytics',
    leadingExamples: [
      { name: 'UNC Health', highlight: 'RFID cabinets track all high-value devices' },
      { name: 'Sanford', highlight: 'Real-time consignment management with vendor portal' },
    ],
    whatLeadingLooksLike: [
      'Full lot/serial/expiry tracking for all devices',
      'Consignment inventory managed automatically',
      'Case costs calculated in real-time',
      'Recall response time measured in minutes',
    ],
    tecsysEnables: 'RFID smart cabinets with consignment and specialty item tracking',
    roiPotential: '5-8% shrinkage reduction',
  },
  'hospital-standardization': {
    categoryId: 'in-hospital',
    personas: ['supply-chain', 'clinical', 'it', 'cfo'],
    leadingDescription: 'Fully standardized processes - same workflow everywhere, any staff can work anywhere',
    leadingExamples: [
      { name: 'Mercy', highlight: 'Standard processes across 40+ hospitals' },
      { name: 'AdventHealth', highlight: 'Staff cross-trained on single platform' },
    ],
    whatLeadingLooksLike: [
      'Same process in ER, OR, nursing units, clinics',
      'Staff learn it once, use it everywhere',
      'Hardware agnostic - mix of cabinets, mobile, RFID',
      'Single training curriculum across enterprise',
    ],
    tecsysEnables: 'Platform standardization across all clinical settings',
    roiPotential: 'Training cost reduction, flexibility gains',
  },

  // ═══════════════════════════════════════════════════════════
  // PHARMACY OPERATIONS
  // ═══════════════════════════════════════════════════════════
  'pharmacy-340b': {
    categoryId: 'pharmacy',
    personas: ['pharmacy', 'cfo'],
    leadingDescription: 'Optimized 340B with real-time compliance, GPO accumulator, and maximum capture',
    leadingExamples: [
      { name: 'UW Medicine', highlight: 'Centralized 340B maximizes eligible purchases' },
      { name: 'Texas Children\'s', highlight: 'GPO prohibition tracking prevents compliance issues' },
    ],
    whatLeadingLooksLike: [
      'Maximum 340B capture rate on eligible purchases',
      'Real-time GPO prohibition accumulator',
      'No compliance audit findings',
      'Automated split-billing with full documentation',
    ],
    tecsysEnables: 'Centralized 340B with GPO prohibition tracking and QuickSort integration',
    roiPotential: '10-20% 340B savings increase',
  },
  'pharmacy-dscsa': {
    categoryId: 'pharmacy',
    personas: ['pharmacy', 'it'],
    leadingDescription: 'Complete track-and-trace with EPCIS integration and proactive recall management',
    leadingExamples: [
      { name: 'Intermountain', highlight: 'Full EPCIS integration with all trading partners' },
      { name: 'Parkview', highlight: 'Recall response in minutes, not days' },
    ],
    whatLeadingLooksLike: [
      'Complete serialization from manufacturer to patient',
      'EPCIS event sharing with trading partners',
      'Recalls executed within minutes',
      'Full documentation for FDA compliance',
    ],
    tecsysEnables: 'DSCSA compliance with LSPedia, Tracelink, Inmar integration',
    roiPotential: 'Compliance risk mitigation',
  },
  'pharmacy-adm': {
    categoryId: 'pharmacy',
    personas: ['pharmacy', 'it'],
    leadingDescription: 'Predictive replenishment across all ADM vendors with demand-based optimization',
    leadingExamples: [
      { name: 'St. Luke\'s', highlight: 'Unified ADM replenishment across Omnicell and BD' },
      { name: 'UNC', highlight: 'Predictive replenishment reduced stockouts 50%' },
    ],
    whatLeadingLooksLike: [
      'Single system manages all ADM vendors',
      'Predictive replenishment before stockout',
      'Optimized routes for replenishment staff',
      'Par levels adjust based on actual usage',
    ],
    tecsysEnables: 'Agnostic ADM replenishment with Omnicell, BD, Parata integration',
    roiPotential: '20-30% pharmacy productivity improvement',
  },
  'pharmacy-controlled': {
    categoryId: 'pharmacy',
    personas: ['pharmacy', 'clinical'],
    leadingDescription: 'AI-powered monitoring with proactive diversion detection and full chain of custody',
    leadingExamples: [
      { name: 'Parkview', highlight: 'Diversion detection reduced incidents 90%' },
      { name: 'UNC', highlight: 'Full chain of custody with witness verification' },
    ],
    whatLeadingLooksLike: [
      'Every controlled substance transaction tracked',
      'AI detects unusual patterns proactively',
      'Witness verification automated',
      'Audit-ready documentation always available',
    ],
    tecsysEnables: 'Controlled substance tracking with chain of custody and diversion alerts',
    roiPotential: 'Risk mitigation, DEA compliance',
  },
  'pharmacy-shortage': {
    categoryId: 'pharmacy',
    personas: ['pharmacy', 'supply-chain', 'clinical'],
    leadingDescription: 'Predictive shortage intelligence with automated substitution and alternative sourcing',
    leadingExamples: [
      { name: 'Texas Children\'s', highlight: 'HHS shortage data integrated into ordering' },
      { name: 'Prisma', highlight: 'Automated substitution when shortages hit' },
    ],
    whatLeadingLooksLike: [
      'Shortage alerts before you order',
      'Automatic therapeutic substitutions suggested',
      'Alternative sourcing recommendations',
      'Impact assessment across facilities',
    ],
    tecsysEnables: 'HHS drug shortage integration with substitution workflows',
    roiPotential: 'Patient care continuity',
  },

  // ═══════════════════════════════════════════════════════════
  // DELIVERY & TRANSPORTATION
  // ═══════════════════════════════════════════════════════════
  'delivery-fleet': {
    categoryId: 'delivery',
    personas: ['supply-chain', 'cfo'],
    leadingDescription: 'AI-optimized fleet with dynamic routing, load optimization, and demand prediction',
    leadingExamples: [
      { name: 'Intermountain', highlight: 'Fleet optimization reduced costs 15%' },
      { name: 'Mercy', highlight: 'Dynamic routing adjusts in real-time' },
    ],
    whatLeadingLooksLike: [
      'Routes optimized automatically each day',
      'Load consolidation maximizes truck capacity',
      'Real-time adjustments for emergencies',
      'Driver performance tracking and coaching',
    ],
    tecsysEnables: 'Built-in TMS with route optimization and driver management',
    roiPotential: '3-7% fleet savings',
  },
  'delivery-tracking': {
    categoryId: 'delivery',
    personas: ['supply-chain', 'it', 'cfo'],
    leadingDescription: 'Full visibility with ETA predictions, exception alerts, and proof of delivery',
    leadingExamples: [
      { name: 'Parkview', highlight: 'Real-time tracking for every shipment' },
      { name: 'Franciscan', highlight: 'ETA predictions accurate within 15 minutes' },
    ],
    whatLeadingLooksLike: [
      'Every package tracked in real-time',
      'Receiving knows exactly when to expect deliveries',
      'Exceptions flagged before they cause problems',
      'Complete proof of delivery documentation',
    ],
    tecsysEnables: 'Delivery tracking with GPS, ETA, and exception management',
    roiPotential: 'Receiving labor optimization',
  },
  'delivery-home': {
    categoryId: 'delivery',
    personas: ['supply-chain', 'clinical', 'cfo'],
    leadingDescription: 'Full home care supply chain with patient notifications and real-time visibility',
    leadingExamples: [
      { name: 'Intermountain', highlight: 'Home delivery integrated with hospital-at-home' },
      { name: 'St. Luke\'s', highlight: 'Patient notifications for all home deliveries' },
    ],
    whatLeadingLooksLike: [
      'Patients receive delivery notifications',
      'Real-time tracking shared with patients',
      'Signature capture or photo verification',
      'Returns process integrated',
    ],
    tecsysEnables: 'Home delivery with patient notifications and tracking',
    roiPotential: 'Enables hospital-at-home programs',
  },

  // ═══════════════════════════════════════════════════════════
  // FINANCIAL IMPACT & ANALYTICS
  // ═══════════════════════════════════════════════════════════
  'financial-visibility': {
    categoryId: 'financial',
    personas: ['supply-chain', 'cfo', 'it'],
    leadingDescription: 'Full visibility with predictive spend analytics and real-time dashboards',
    leadingExamples: [
      { name: 'Corewell', highlight: 'Real-time spend visibility across entire network' },
      { name: 'Banner', highlight: 'Predictive analytics identifies savings opportunities' },
    ],
    whatLeadingLooksLike: [
      'Total supply chain spend visible in real-time',
      'Category and vendor breakdowns on demand',
      'Predictive alerts for budget variances',
      'Drill-down to transaction level',
    ],
    tecsysEnables: 'TecsysIQ analytics with custom dashboards and spend visibility',
    roiPotential: '13% average impact on SC spend',
  },
  'financial-case-costing': {
    categoryId: 'financial',
    personas: ['supply-chain', 'clinical', 'cfo'],
    leadingDescription: 'Real-time case costing with variance analytics and payer negotiation data',
    leadingExamples: [
      { name: 'Vanderbilt', highlight: 'True case costs drive payer negotiations' },
      { name: 'Sanford', highlight: 'Variance analytics identify cost outliers' },
    ],
    whatLeadingLooksLike: [
      'True cost-per-case from actual consumption',
      'Variance alerts for cost outliers',
      'Data supports payer negotiations',
      'Surgeon-level cost comparisons',
    ],
    tecsysEnables: 'Point-of-use capture with case costing analytics',
    roiPotential: '8-10% perioperative value',
  },
  'financial-analytics': {
    categoryId: 'financial',
    personas: ['supply-chain', 'cfo', 'it'],
    leadingDescription: 'Predictive analytics with ML-powered insights and custom dashboards',
    leadingExamples: [
      { name: 'Wellstar', highlight: 'ML forecasting improved inventory turns 25%' },
      { name: 'Orlando Health', highlight: 'Custom dashboards for every stakeholder' },
    ],
    whatLeadingLooksLike: [
      'Predictive alerts before problems occur',
      'Custom dashboards for each role',
      'ML-powered demand forecasting',
      'Single source of truth for all data',
    ],
    tecsysEnables: 'TecsysIQ with ML forecasting and custom dashboard builder',
    roiPotential: 'Data-driven decision making',
  },

  // ═══════════════════════════════════════════════════════════
  // INTEGRATION & TECHNOLOGY
  // ═══════════════════════════════════════════════════════════
  'integration-erp': {
    categoryId: 'integration',
    personas: ['supply-chain', 'it', 'cfo'],
    leadingDescription: 'Real-time API integration with unified data model across ERP, supply chain, and analytics',
    leadingExamples: [
      { name: 'Corewell', highlight: 'Real-time Workday integration via API' },
      { name: 'Banner', highlight: 'Oracle Cloud bi-directional sync' },
    ],
    whatLeadingLooksLike: [
      'Single source of truth for all financial data',
      'Real-time sync eliminates reconciliation',
      'API-based integration, not file drops',
      'Changes reflect immediately across systems',
    ],
    tecsysEnables: 'Pre-built integrations with Workday, Oracle, API-first architecture',
    roiPotential: 'Reduced IT maintenance',
  },
  'integration-emr': {
    categoryId: 'integration',
    personas: ['supply-chain', 'clinical', 'pharmacy', 'it'],
    leadingDescription: 'Supply chain runs as a tab in EMR - clinicians never leave their workflow',
    leadingExamples: [
      { name: 'UNC Health', highlight: 'Tecsys runs as tab inside Epic' },
      { name: 'Sanford', highlight: 'Clinical staff never switch systems' },
    ],
    whatLeadingLooksLike: [
      'Supply chain embedded in clinical workflow',
      'No separate login or application switch',
      'Data flows automatically to patient record',
      'Training minimized - familiar interface',
    ],
    tecsysEnables: 'Epic tab integration with embedded supply chain workflows',
    roiPotential: 'Clinical adoption, accuracy',
  },
  'integration-systems': {
    categoryId: 'integration',
    personas: ['supply-chain', 'it', 'cfo'],
    leadingDescription: 'Single platform for all supply chain functions - one system, not ten',
    leadingExamples: [
      { name: 'Mercy', highlight: 'Consolidated from 12 systems to Tecsys platform' },
      { name: 'AdventHealth', highlight: 'Single platform across 50+ facilities' },
    ],
    whatLeadingLooksLike: [
      'One platform for CSC, hospital, pharmacy, delivery',
      'Single vendor relationship for supply chain',
      'Unified reporting across all functions',
      'Reduced interface maintenance',
    ],
    tecsysEnables: 'Complete supply chain platform consolidation',
    roiPotential: 'Fewer interfaces, lower TCO',
  },
};

// Get best practice for a specific question
export function getBestPracticeForQuestion(questionId) {
  return bestPractices[questionId] || null;
}

// Get all best practices for a category
export function getBestPracticesForCategory(categoryId) {
  return Object.entries(bestPractices)
    .filter(([_, bp]) => bp.categoryId === categoryId)
    .map(([id, bp]) => ({ id, ...bp }));
}

// Get best practices for a category filtered by persona
export function getBestPracticesForPersona(categoryId, personaId) {
  return Object.entries(bestPractices)
    .filter(([_, bp]) => {
      const matchesCategory = bp.categoryId === categoryId;
      const matchesPersona = !bp.personas || bp.personas.includes(personaId);
      return matchesCategory && matchesPersona;
    })
    .map(([id, bp]) => ({ id, ...bp }));
}

// Get leading examples for display
export function getLeadingExamples(questionId) {
  const bp = bestPractices[questionId];
  return bp ? bp.leadingExamples : [];
}

// Maturity roadmap phases based on current score
export const roadmapPhases = {
  phase1: {
    name: 'Foundation',
    duration: '0-6 months',
    description: 'Establish baseline visibility and standardize core processes',
    focusAreas: [
      'Central store automation',
      'Basic EMR integration',
      'Inventory visibility',
    ],
    prerequisites: [],
    expectedOutcomes: [
      'Unified inventory view',
      '80%+ pick accuracy',
      'Basic charge capture',
    ],
  },
  phase2: {
    name: 'Optimization',
    duration: '6-12 months',
    description: 'Expand automation and integrate clinical workflows',
    focusAreas: [
      'OR case cart integration',
      'PAR management automation',
      'Pharmacy ADM consolidation',
    ],
    prerequisites: ['phase1'],
    expectedOutcomes: [
      '95%+ charge capture',
      '50% stockout reduction',
      'Case cart automation',
    ],
  },
  phase3: {
    name: 'Advanced',
    duration: '12-18 months',
    description: 'Deploy advanced technologies and predictive capabilities',
    focusAreas: [
      'RFID deployment',
      'Demand forecasting',
      'Fleet optimization',
    ],
    prerequisites: ['phase2'],
    expectedOutcomes: [
      'Perpetual inventory',
      'Predictive replenishment',
      'Fleet cost reduction',
    ],
  },
  phase4: {
    name: 'Leading',
    duration: '18-24 months',
    description: 'Achieve industry-leading maturity with full integration',
    focusAreas: [
      'AI-powered analytics',
      'Full platform consolidation',
      'Enterprise standardization',
    ],
    prerequisites: ['phase3'],
    expectedOutcomes: [
      '13%+ SC spend impact',
      'Single platform operation',
      'Predictive operations',
    ],
  },
};

// Get recommended roadmap based on scores
export function getRecommendedRoadmap(categoryScores) {
  const phases = [];
  const avgScore = Object.values(categoryScores).reduce((a, b) => a + b, 0) / Object.values(categoryScores).length;

  if (avgScore < 2.5) {
    phases.push({ ...roadmapPhases.phase1, recommended: true });
    phases.push({ ...roadmapPhases.phase2, recommended: false });
    phases.push({ ...roadmapPhases.phase3, recommended: false });
    phases.push({ ...roadmapPhases.phase4, recommended: false });
  } else if (avgScore < 3.5) {
    phases.push({ ...roadmapPhases.phase1, recommended: false, completed: true });
    phases.push({ ...roadmapPhases.phase2, recommended: true });
    phases.push({ ...roadmapPhases.phase3, recommended: false });
    phases.push({ ...roadmapPhases.phase4, recommended: false });
  } else if (avgScore < 4.5) {
    phases.push({ ...roadmapPhases.phase1, recommended: false, completed: true });
    phases.push({ ...roadmapPhases.phase2, recommended: false, completed: true });
    phases.push({ ...roadmapPhases.phase3, recommended: true });
    phases.push({ ...roadmapPhases.phase4, recommended: false });
  } else {
    phases.push({ ...roadmapPhases.phase1, recommended: false, completed: true });
    phases.push({ ...roadmapPhases.phase2, recommended: false, completed: true });
    phases.push({ ...roadmapPhases.phase3, recommended: false, completed: true });
    phases.push({ ...roadmapPhases.phase4, recommended: true });
  }

  return phases;
}
