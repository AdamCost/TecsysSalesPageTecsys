/**
 * assessmentQuestionsV3.js — Questions with Scope Tags and Role Variants
 *
 * This is the Role × Scope version of assessment questions.
 * Questions are tagged with scope IDs and optionally have role-specific wording.
 *
 * STRUCTURE:
 * - id: unique question identifier (e.g., 'CN-Q1', 'SC-Q2')
 * - scope: primary scope this question belongs to
 * - question: default question text
 * - roleVariants: optional role-specific question wording
 * - options: answer options with score (1-5)
 * - tecsysValueHook: brief Tecsys value connection
 * - tier: 'quick' | 'standard' | 'comprehensive' (from questionTiers.js)
 */

import { QUESTION_TIERS, getQuestionTier } from './questionTiers';

// ═══════════════════════════════════════════════════════════
// NURSING FLOOR / MED-SURG QUESTIONS (CN-Q prefix)
// ═══════════════════════════════════════════════════════════

export const NURSING_QUESTIONS = [
  {
    id: 'CN-Q1',
    scope: 'nursing',
    question: 'How reliable is supply availability on your nursing units?',
    roleVariants: {
      'clinical-executive': 'How confident are you that your nursing units have the supplies they need when they need them?',
      'clinical-director-medsurg': 'How often do your nurses report not finding supplies they need?',
      'supply-chain': 'How would you rate the reliability of supply replenishment to nursing units?',
    },
    options: [
      { label: 'Frequent stockouts — nurses often can\'t find what they need', score: 1 },
      { label: 'Regular gaps — some items are unreliable', score: 2 },
      { label: 'Occasional issues — most items available most of the time', score: 3 },
      { label: 'Reliable — rare stockouts, quick resolution', score: 4 },
      { label: 'Excellent — supplies are always available where needed', score: 5 },
    ],
    tecsysValueHook: 'Demand-driven replenishment that earns clinical trust',
  },
  {
    id: 'CN-Q3',
    scope: 'nursing',
    question: 'How do you manage expired products on nursing units?',
    roleVariants: {
      'clinical-executive': 'How confident are you that expired products never reach patients?',
      'clinical-director-medsurg': 'How often do your staff encounter expired products?',
    },
    options: [
      { label: 'Manual checks only — expired products found regularly', score: 1 },
      { label: 'Periodic audits — some expired products slip through', score: 2 },
      { label: 'System alerts — but still some gaps', score: 3 },
      { label: 'FEFO with good tracking — rare issues', score: 4 },
      { label: 'Automated FEFO with real-time alerts — virtually zero expired products used', score: 5 },
    ],
    tecsysValueHook: 'Automated expiration tracking with FEFO logic',
  },
  {
    id: 'CN-Q4',
    scope: 'nursing',
    question: 'How do you handle urgent/stat supply requests?',
    options: [
      { label: 'Phone calls and runners — no formal process', score: 1 },
      { label: 'Paper-based requests with manual fulfillment', score: 2 },
      { label: 'Electronic requests but manual fulfillment', score: 3 },
      { label: 'Streamlined process with tracking', score: 4 },
      { label: 'Automated dispatch with real-time status updates', score: 5 },
    ],
    tecsysValueHook: 'Integrated urgent request workflow',
  },
  {
    id: 'CN-Q5',
    scope: 'nursing',
    question: 'How consistent are supply processes across your nursing units?',
    roleVariants: {
      'clinical-executive': 'Can a nurse float to any unit and find the same supply processes?',
      'clinical-director-medsurg': 'How different are supply processes between your units?',
    },
    options: [
      { label: 'Every unit is different — float staff struggle', score: 1 },
      { label: 'Some variation — most units have their own approach', score: 2 },
      { label: 'Generally consistent with some local variations', score: 3 },
      { label: 'Highly standardized — minor differences only', score: 4 },
      { label: 'Fully standardized — same process everywhere', score: 5 },
    ],
    tecsysValueHook: 'Standardized storeroom management across all units',
  },
  {
    id: 'CN-Q6',
    scope: 'nursing',
    question: 'How well-organized are your unit storerooms?',
    options: [
      { label: 'Disorganized — staff spend significant time searching', score: 1 },
      { label: 'Basic organization — but hard to find some items', score: 2 },
      { label: 'Reasonably organized — some searching required', score: 3 },
      { label: 'Well-organized — items easy to locate', score: 4 },
      { label: 'Optimized layout — minimal search time, visual management', score: 5 },
    ],
    tecsysValueHook: 'Optimized storeroom layout and visual management',
  },
  {
    id: 'CN-Q7',
    scope: 'nursing',
    question: 'How much time do nurses spend on supply-related tasks?',
    roleVariants: {
      'clinical-executive': 'What percentage of nursing time is consumed by supply management?',
      'clinical-director-medsurg': 'How often do supply tasks take your nurses away from patient care?',
    },
    options: [
      { label: 'Significant time (>20% of shift)', score: 1 },
      { label: 'Substantial time (15-20% of shift)', score: 2 },
      { label: 'Moderate time (10-15% of shift)', score: 3 },
      { label: 'Minimal time (5-10% of shift)', score: 4 },
      { label: 'Almost none (<5% — supply chain handles it)', score: 5 },
    ],
    tecsysValueHook: 'Automated replenishment that frees clinical staff',
  },
  {
    id: 'CN-Q8',
    scope: 'nursing',
    question: 'How accurate is charge capture for supplies on nursing units?',
    roleVariants: {
      'finance-executive': 'What is your estimated charge capture rate for nursing unit supplies?',
    },
    options: [
      { label: 'Poor — significant missed charges', score: 1 },
      { label: 'Below average — regular gaps', score: 2 },
      { label: 'Adequate — some misses but reasonable', score: 3 },
      { label: 'Good — occasional gaps only', score: 4 },
      { label: 'Excellent — 98%+ capture rate', score: 5 },
    ],
    tecsysValueHook: 'Point-of-use capture integrated with billing',
  },
  {
    id: 'CN-Q10',
    scope: 'nursing',
    question: 'How quickly can you respond to a product recall on nursing units?',
    roleVariants: {
      'clinical-executive': 'If a recall was issued right now, how long to identify every affected unit across your system?',
    },
    options: [
      { label: 'Days to weeks — manual tracking across locations', score: 1 },
      { label: 'Multiple days — requires significant coordination', score: 2 },
      { label: '1-2 days — systems help but gaps exist', score: 3 },
      { label: 'Same day — good tracking in most areas', score: 4 },
      { label: 'Hours — instant identification across all locations', score: 5 },
    ],
    tecsysValueHook: 'End-to-end lot/serial tracking for instant recall response',
  },
  {
    id: 'CN-Q14',
    scope: 'nursing',
    question: 'How satisfied are clinical staff with supply chain support?',
    roleVariants: {
      'clinical-executive': 'Does supply frustration show up in your engagement surveys or exit interviews?',
    },
    options: [
      { label: 'Major dissatisfaction — frequent complaints', score: 1 },
      { label: 'Below average — regular frustration', score: 2 },
      { label: 'Neutral — it works but could be better', score: 3 },
      { label: 'Good — occasional issues only', score: 4 },
      { label: 'Excellent — supply chain is seen as a strength', score: 5 },
    ],
    tecsysValueHook: 'Reliable supply availability that earns clinical trust',
  },
  {
    id: 'CN-Q15',
    scope: 'nursing',
    question: 'How common are supply workarounds on your nursing units?',
    roleVariants: {
      'clinical-director-medsurg': 'Do your experienced staff have "secret stashes" or workarounds for getting supplies?',
    },
    options: [
      { label: 'Very common — staff have extensive workarounds', score: 1 },
      { label: 'Common — most units have their systems', score: 2 },
      { label: 'Some — workarounds exist but aren\'t excessive', score: 3 },
      { label: 'Few — occasional workarounds only', score: 4 },
      { label: 'Rare — the official process works well', score: 5 },
    ],
    tecsysValueHook: 'Reliable replenishment that eliminates the need for workarounds',
  },
  {
    id: 'CN-Q16',
    scope: 'nursing',
    question: 'How do supply issues impact patient care quality?',
    options: [
      { label: 'Significant impact — care compromised regularly', score: 1 },
      { label: 'Moderate impact — workarounds affect care', score: 2 },
      { label: 'Some impact — occasional delays or substitutions', score: 3 },
      { label: 'Minimal impact — rare issues', score: 4 },
      { label: 'No impact — supplies never limit care quality', score: 5 },
    ],
    tecsysValueHook: 'Supply availability that never compromises patient care',
  },
  {
    id: 'CN-Q17',
    scope: 'nursing',
    question: 'How reliable is supply availability during nights and weekends?',
    options: [
      { label: 'Poor — significant gaps off-hours', score: 1 },
      { label: 'Below average — more stockouts than day shift', score: 2 },
      { label: 'Adequate — some gaps but manageable', score: 3 },
      { label: 'Good — similar to day shift', score: 4 },
      { label: 'Excellent — 24/7 availability with no gaps', score: 5 },
    ],
    tecsysValueHook: '24/7 automated replenishment',
  },
  {
    id: 'CN-Q18',
    scope: 'nursing',
    question: 'How well are supply changes communicated to clinical staff?',
    options: [
      { label: 'Poor — staff often encounter unfamiliar products', score: 1 },
      { label: 'Inconsistent — some changes communicated, others not', score: 2 },
      { label: 'Adequate — major changes communicated', score: 3 },
      { label: 'Good — proactive communication for most changes', score: 4 },
      { label: 'Excellent — comprehensive communication with clinical guidance', score: 5 },
    ],
    tecsysValueHook: 'Integrated substitution management with clinical communication',
  },
];

// ═══════════════════════════════════════════════════════════
// PROCEDURAL QUESTIONS (OR/Cath Lab/IR)
// ═══════════════════════════════════════════════════════════

export const PROCEDURAL_QUESTIONS = [
  {
    id: 'CN-Q2',
    scope: 'procedural',
    question: 'How confident are you that surgical case carts will be complete?',
    roleVariants: {
      'clinical-executive': 'How often do OR supply issues impact surgeon satisfaction?',
      'clinical-director-procedural': 'How often does your team scramble because a case cart is incomplete?',
      'supply-chain': 'How connected is your case cart build process to the surgical schedule?',
    },
    options: [
      { label: 'Low — frequent issues with incomplete carts', score: 1 },
      { label: 'Below average — regular gaps', score: 2 },
      { label: 'Moderate — occasional issues', score: 3 },
      { label: 'High — rare issues', score: 4 },
      { label: 'Very high — carts are verified complete before reaching OR', score: 5 },
    ],
    tecsysValueHook: 'Surgical schedule integration with advance completeness verification',
  },
  {
    id: 'CN-Q9',
    scope: 'procedural',
    question: 'What is your OR delay/cancellation rate due to supply issues?',
    roleVariants: {
      'clinical-executive': 'How often do supply problems cause OR delays or cancellations?',
      'finance-executive': 'What is the financial impact of supply-related OR delays?',
    },
    options: [
      { label: 'Frequent (>5% of cases)', score: 1 },
      { label: 'Regular (3-5% of cases)', score: 2 },
      { label: 'Occasional (1-3% of cases)', score: 3 },
      { label: 'Rare (<1% of cases)', score: 4 },
      { label: 'Virtually zero — supply never causes delays', score: 5 },
    ],
    tecsysValueHook: 'Advance case cart verification to prevent day-of surprises',
  },
  {
    id: 'CN-Q11',
    scope: 'procedural',
    question: 'How do you track high-value implants and specialty items?',
    roleVariants: {
      'clinical-director-procedural': 'Can you see in real-time what implants are available, expiring, and consigned?',
      'finance-executive': 'How confident are you in your implant inventory valuation?',
    },
    options: [
      { label: 'Manual tracking — periodic counts only', score: 1 },
      { label: 'Spreadsheets — lot/serial tracked but not real-time', score: 2 },
      { label: 'System-based — barcode scanning at use', score: 3 },
      { label: 'RFID cabinets — automated tracking in procedural areas', score: 4 },
      { label: 'Real-time visibility — lot/serial/expiry/consignment status instantly available', score: 5 },
    ],
    tecsysValueHook: 'Real-time high-value item tracking with RFID',
  },
  {
    id: 'CN-Q12',
    scope: 'procedural',
    question: 'What is your RFID deployment level in procedural areas?',
    options: [
      { label: 'No RFID', score: 1 },
      { label: 'Pilot in one area', score: 2 },
      { label: 'Deployed in OR or Cath Lab', score: 3 },
      { label: 'Deployed across multiple procedural areas', score: 4 },
      { label: 'Enterprise-wide RFID with full procedural coverage', score: 5 },
    ],
    tecsysValueHook: 'RFID-enabled procedural supply management',
  },
  {
    id: 'CN-Q13',
    scope: 'procedural',
    question: 'How do you track controlled substances in procedural areas?',
    options: [
      { label: 'Paper logs only', score: 1 },
      { label: 'ADM tracking with manual reconciliation', score: 2 },
      { label: 'System tracking with periodic audits', score: 3 },
      { label: 'Full chain of custody with witness verification', score: 4 },
      { label: 'AI-powered monitoring with proactive diversion detection', score: 5 },
    ],
    tecsysValueHook: 'End-to-end controlled substance chain of custody',
  },
];

// ═══════════════════════════════════════════════════════════
// CSC / WAREHOUSE QUESTIONS (SC-Q prefix)
// ═══════════════════════════════════════════════════════════

export const CSC_QUESTIONS = [
  {
    id: 'SC-Q1',
    scope: 'csc',
    question: 'What level of warehouse automation do you have at your CSC?',
    roleVariants: {
      'supply-chain-executive': 'How would you characterize your warehouse automation maturity?',
    },
    options: [
      { label: 'Mostly manual with paper-based processes', score: 1 },
      { label: 'Basic barcode scanning with RF devices', score: 2 },
      { label: 'Voice picking or light-directed picking in some areas', score: 3 },
      { label: 'Multiple automation technologies (VLM, carousels, conveyors)', score: 4 },
      { label: 'Fully integrated automation (AutoStore, robotics, real-time orchestration)', score: 5 },
    ],
    tecsysValueHook: 'WMS with multi-technology automation orchestration',
  },
  {
    id: 'SC-Q2',
    scope: 'csc',
    question: 'How do you handle surgical case cart picking?',
    roleVariants: {
      'supply-chain-executive': 'How connected is your case cart process to your surgical schedule?',
      'clinical-director-procedural': 'How confident are you that centralized picking delivers accurate carts?',
    },
    options: [
      { label: 'No centralized picking — done at each hospital', score: 1 },
      { label: 'Some centralized picking with printed lists', score: 2 },
      { label: 'Centralized with barcode verification', score: 3 },
      { label: 'Voice/RF picking with preference card integration', score: 4 },
      { label: 'Automated picking with real-time surgical schedule sync', score: 5 },
    ],
    tecsysValueHook: 'Schedule-synced case cart automation',
  },
  {
    id: 'SC-Q3',
    scope: 'csc',
    question: 'How sophisticated is your demand planning and forecasting?',
    options: [
      { label: 'Reactive ordering based on stockouts or min/max', score: 1 },
      { label: 'Historical usage averaging', score: 2 },
      { label: 'Statistical forecasting with seasonal adjustments', score: 3 },
      { label: 'ML-powered forecasting with multiple demand signals', score: 4 },
      { label: 'Predictive analytics with procedure/patient-based demand sensing', score: 5 },
    ],
    tecsysValueHook: 'AI-powered demand planning with clinical integration',
  },
  {
    id: 'SC-Q4',
    scope: 'csc',
    question: 'What percentage of pharmacy operations are centralized to your CSC?',
    options: [
      { label: 'None — all at hospital level', score: 1 },
      { label: '<25% — bulk purchasing only', score: 2 },
      { label: '25-50% — purchasing and some storage', score: 3 },
      { label: '50-80% — purchasing, storage, repackaging', score: 4 },
      { label: '80%+ — full centralization including compounding', score: 5 },
    ],
    tecsysValueHook: 'Centralized pharmacy distribution management',
  },
  {
    id: 'SC-Q5',
    scope: 'csc',
    question: 'Do you produce custom packs or kits at your CSC?',
    options: [
      { label: 'No custom pack capabilities', score: 1 },
      { label: 'Pre-made kits only (purchased, not assembled)', score: 2 },
      { label: 'Some custom assembly for high-volume procedures', score: 3 },
      { label: 'Custom packs with sterile/non-sterile capabilities', score: 4 },
      { label: 'Full custom pack program with procedure-specific optimization', score: 5 },
    ],
    tecsysValueHook: 'Integrated custom pack management',
  },
  {
    id: 'SC-Q6',
    scope: 'csc',
    question: 'How standardized are supply practices across your facilities?',
    options: [
      { label: 'Each facility operates independently', score: 1 },
      { label: 'Some common policies, varied implementation', score: 2 },
      { label: 'Standardized processes in most areas', score: 3 },
      { label: 'Highly standardized with common systems', score: 4 },
      { label: 'Fully standardized — same process everywhere', score: 5 },
    ],
    tecsysValueHook: 'Enterprise-wide process standardization',
  },
  {
    id: 'SC-Q7',
    scope: 'csc',
    question: 'How do you handle homecare/DME distribution?',
    options: [
      { label: 'No homecare distribution capabilities', score: 1 },
      { label: 'Outsourced to third-party DME providers', score: 2 },
      { label: 'Basic in-house with limited tracking', score: 3 },
      { label: 'Integrated homecare with patient-specific kitting', score: 4 },
      { label: 'Full hospital-at-home supply chain with real-time tracking', score: 5 },
    ],
    tecsysValueHook: 'Hospital-at-home supply chain enablement',
  },
  {
    id: 'SC-Q8',
    scope: 'csc',
    question: 'How do you manage temperature-controlled logistics?',
    options: [
      { label: 'No formal cold chain management', score: 1 },
      { label: 'Basic refrigeration with manual logs', score: 2 },
      { label: 'Monitored storage with alerts', score: 3 },
      { label: 'Full cold chain with validated packaging', score: 4 },
      { label: 'Integrated IoT monitoring with compliance documentation', score: 5 },
    ],
    tecsysValueHook: 'End-to-end cold chain management',
  },
  {
    id: 'SC-Q9',
    scope: 'csc',
    question: 'What automation technologies are deployed at your CSC?',
    options: [
      { label: 'No automation — fully manual', score: 1 },
      { label: 'Single technology (barcode only)', score: 2 },
      { label: '2-3 technologies (RF + voice)', score: 3 },
      { label: 'Multiple integrated (VLM, ASRS, conveyors)', score: 4 },
      { label: 'Full automation suite with robotics', score: 5 },
    ],
    tecsysValueHook: 'Multi-technology automation orchestration',
  },
];

// ═══════════════════════════════════════════════════════════
// IN-HOSPITAL DISTRIBUTION (part of procedural/nursing scopes)
// ═══════════════════════════════════════════════════════════

export const IN_HOSPITAL_QUESTIONS = [
  {
    id: 'SC-Q10',
    scope: 'nursing',
    question: 'How do you manage PAR levels on nursing units?',
    roleVariants: {
      'clinical-director-medsurg': 'How dynamic are your PAR levels? When were they last optimized?',
      'supply-chain': 'How automated is your PAR level optimization?',
    },
    options: [
      { label: 'Manual counts with paper ordering', score: 1 },
      { label: 'Periodic counts with spreadsheet tracking', score: 2 },
      { label: 'Barcode scanning with automated reorder points', score: 3 },
      { label: 'RFID with perpetual inventory', score: 4 },
      { label: 'AI-optimized PAR with demand-driven replenishment', score: 5 },
    ],
    tecsysValueHook: 'Demand-driven PAR optimization',
  },
  {
    id: 'SC-Q11',
    scope: 'procedural',
    question: 'How integrated is your surgical schedule with supply chain?',
    options: [
      { label: 'No integration — supplies pulled day-of', score: 1 },
      { label: 'Manual case cart building from printed cards', score: 2 },
      { label: 'Electronic preference cards with manual picking', score: 3 },
      { label: 'Automated case cart building from schedule', score: 4 },
      { label: 'Real-time sync with inventory availability checks', score: 5 },
    ],
    tecsysValueHook: 'Surgical schedule integration with inventory visibility',
  },
  {
    id: 'SC-Q12',
    scope: 'procedural',
    question: 'How accurate is your supply charge capture?',
    roleVariants: {
      'finance-executive': 'What is your estimated charge capture accuracy for procedural supplies?',
    },
    options: [
      { label: 'Significant missed charges — manual reconciliation', score: 1 },
      { label: 'Some automation but frequent discrepancies', score: 2 },
      { label: 'Mostly automated with periodic audits', score: 3 },
      { label: 'Automated with exception-based review', score: 4 },
      { label: 'Real-time capture with 98%+ accuracy', score: 5 },
    ],
    tecsysValueHook: 'Point-of-use charge capture integration',
  },
  {
    id: 'SC-Q13',
    scope: 'procedural',
    question: 'How do you track and manage product expiration?',
    options: [
      { label: 'Manual checks — significant waste', score: 1 },
      { label: 'Periodic audits with spreadsheets', score: 2 },
      { label: 'System alerts for expiring products', score: 3 },
      { label: 'FEFO with automated redistribution', score: 4 },
      { label: 'Real-time tracking with proactive transfers', score: 5 },
    ],
    tecsysValueHook: 'Automated FEFO with redistribution logic',
  },
  {
    id: 'SC-Q14',
    scope: 'procedural',
    question: 'How do you track high-value items in Cath Lab/IR?',
    options: [
      { label: 'Manual tracking with periodic counts', score: 1 },
      { label: 'Spreadsheet with lot/serial capture', score: 2 },
      { label: 'System-based with barcode scanning', score: 3 },
      { label: 'RFID smart cabinets with automated tracking', score: 4 },
      { label: 'Real-time tracking with consignment and analytics', score: 5 },
    ],
    tecsysValueHook: 'RFID-enabled high-value item management',
  },
  {
    id: 'SC-Q15',
    scope: 'procedural',
    question: 'What is your RFID adoption across clinical areas?',
    options: [
      { label: 'No RFID', score: 1 },
      { label: 'Pilot in 1-2 areas', score: 2 },
      { label: 'OR or Cath Lab only', score: 3 },
      { label: 'Multiple clinical areas', score: 4 },
      { label: 'Enterprise-wide with full visibility', score: 5 },
    ],
    tecsysValueHook: 'Enterprise RFID deployment',
  },
  {
    id: 'SC-Q16',
    scope: 'procedural',
    question: 'How do you manage consignment inventory?',
    options: [
      { label: 'No formal tracking', score: 1 },
      { label: 'Manual tracking with vendor reconciliation', score: 2 },
      { label: 'System tracking with periodic counts', score: 3 },
      { label: 'Automated tracking with vendor portal', score: 4 },
      { label: 'Real-time with automated replenishment', score: 5 },
    ],
    tecsysValueHook: 'Automated consignment management',
  },
  {
    id: 'SC-Q17',
    scope: 'procedural',
    question: 'How do you track tissue and implants?',
    options: [
      { label: 'Paper logs with manual documentation', score: 1 },
      { label: 'Spreadsheet with periodic audits', score: 2 },
      { label: 'System-based with lot/serial', score: 3 },
      { label: 'Full chain of custody with expiry', score: 4 },
      { label: 'Integrated tracking with recalls and patient linkage', score: 5 },
    ],
    tecsysValueHook: 'Complete implant traceability',
  },
];

// ═══════════════════════════════════════════════════════════
// ENTERPRISE / STRATEGY QUESTIONS
// ═══════════════════════════════════════════════════════════

export const ENTERPRISE_QUESTIONS = [
  {
    id: 'SC-Q18',
    scope: 'enterprise',
    question: 'How many separate systems do you use for supply chain?',
    roleVariants: {
      'it-executive': 'How many distinct supply chain applications does your team support?',
      'supply-chain-executive': 'How fragmented is your supply chain technology landscape?',
    },
    options: [
      { label: '10+ systems with limited integration', score: 1 },
      { label: '7-10 systems with some integration', score: 2 },
      { label: '4-6 systems with good integration', score: 3 },
      { label: '2-3 tightly integrated systems', score: 4 },
      { label: 'Single platform for all supply chain', score: 5 },
    ],
    tecsysValueHook: 'Unified supply chain platform',
  },
  {
    id: 'SC-Q23',
    scope: 'enterprise',
    question: 'How visible is your total supply chain spend?',
    roleVariants: {
      'finance-executive': 'Can you see total supply spend in real-time with drill-down to item and department?',
    },
    options: [
      { label: 'Limited — fragmented across systems', score: 1 },
      { label: 'Monthly reports with manual consolidation', score: 2 },
      { label: 'Consolidated reporting with categories', score: 3 },
      { label: 'Real-time dashboards with drill-down', score: 4 },
      { label: 'Full visibility with predictive analytics', score: 5 },
    ],
    tecsysValueHook: 'Unified spend visibility and analytics',
  },
  {
    id: 'SC-Q24',
    scope: 'enterprise',
    question: 'How well do you track inventory investment enterprise-wide?',
    roleVariants: {
      'finance-executive': 'Do you know your total inventory value across all locations right now?',
    },
    options: [
      { label: 'No enterprise-wide tracking', score: 1 },
      { label: 'Periodic physical counts', score: 2 },
      { label: 'System-based with monthly snapshots', score: 3 },
      { label: 'Real-time visibility across all locations', score: 4 },
      { label: 'Optimized with turns analysis and targets', score: 5 },
    ],
    tecsysValueHook: 'Enterprise inventory visibility and optimization',
  },
  {
    id: 'SC-Q25',
    scope: 'enterprise',
    question: 'What analytics capabilities do you have for supply chain?',
    options: [
      { label: 'Basic reports only', score: 1 },
      { label: 'Standard reports with some ad-hoc', score: 2 },
      { label: 'Dashboards with drill-down', score: 3 },
      { label: 'Advanced analytics with custom reporting', score: 4 },
      { label: 'Predictive analytics with ML insights', score: 5 },
    ],
    tecsysValueHook: 'AI-powered supply chain analytics',
  },
  {
    id: 'SC-Q26',
    scope: 'enterprise',
    question: 'How do you measure and manage shrinkage/waste?',
    options: [
      { label: 'No formal measurement', score: 1 },
      { label: 'Annual write-offs without root cause', score: 2 },
      { label: 'Periodic audits with category tracking', score: 3 },
      { label: 'Real-time tracking with alerts', score: 4 },
      { label: 'Proactive prevention with AI detection', score: 5 },
    ],
    tecsysValueHook: 'Proactive waste and shrinkage management',
  },
  {
    id: 'SC-Q27',
    scope: 'enterprise',
    question: 'How integrated is supply chain with your ERP?',
    options: [
      { label: 'Separate systems with manual entry', score: 1 },
      { label: 'Batch file transfers', score: 2 },
      { label: 'Regular interfaces with some real-time', score: 3 },
      { label: 'Full bi-directional integration', score: 4 },
      { label: 'Real-time API with unified data model', score: 5 },
    ],
    tecsysValueHook: 'Certified ERP integration (Workday, Oracle, SAP)',
  },
  {
    id: 'SC-Q28',
    scope: 'enterprise',
    question: 'How integrated is supply chain with your EMR?',
    options: [
      { label: 'No integration — separate systems', score: 1 },
      { label: 'Basic interfaces for charge capture', score: 2 },
      { label: 'Bi-directional for key workflows', score: 3 },
      { label: 'Embedded in clinical workflows', score: 4 },
      { label: 'Full integration — supply chain runs in EMR', score: 5 },
    ],
    tecsysValueHook: 'Deep EMR integration (Epic, Oracle Health)',
  },
  {
    id: 'SC-Q29',
    scope: 'enterprise',
    question: 'What is your integration architecture?',
    options: [
      { label: 'Mostly file-based (flat files, FTP)', score: 1 },
      { label: 'Mix of file and EDI', score: 2 },
      { label: 'EDI-based with some APIs', score: 3 },
      { label: 'API-first with EDI for trading partners', score: 4 },
      { label: 'Modern API with event-driven integration', score: 5 },
    ],
    tecsysValueHook: 'Modern API-first architecture',
  },
  {
    id: 'SC-Q30',
    scope: 'enterprise',
    question: 'How do you monitor contract compliance?',
    options: [
      { label: 'Manual review with limited visibility', score: 1 },
      { label: 'Periodic audits of top contracts', score: 2 },
      { label: 'System alerts for off-contract', score: 3 },
      { label: 'Real-time monitoring with reporting', score: 4 },
      { label: 'Automated compliance with savings capture', score: 5 },
    ],
    tecsysValueHook: 'Real-time contract compliance monitoring',
  },
];

// ═══════════════════════════════════════════════════════════
// TRANSPORTATION QUESTIONS
// ═══════════════════════════════════════════════════════════

export const TRANSPORT_QUESTIONS = [
  {
    id: 'SC-Q19',
    scope: 'transport',
    question: 'How do you manage your fleet logistics?',
    options: [
      { label: 'No formal management — ad-hoc deliveries', score: 1 },
      { label: 'Basic scheduling with paper manifests', score: 2 },
      { label: 'TMS with route planning', score: 3 },
      { label: 'Optimized routes with real-time tracking', score: 4 },
      { label: 'AI-optimized fleet with dynamic routing', score: 5 },
    ],
    tecsysValueHook: 'Healthcare-specific TMS with optimization',
  },
  {
    id: 'SC-Q20',
    scope: 'transport',
    question: 'What visibility do you have into goods in transit?',
    options: [
      { label: 'No tracking — unknown until arrival', score: 1 },
      { label: 'Basic carrier website tracking', score: 2 },
      { label: 'Consolidated tracking in one system', score: 3 },
      { label: 'Real-time GPS for all shipments', score: 4 },
      { label: 'Full visibility with ETA predictions and alerts', score: 5 },
    ],
    tecsysValueHook: 'Real-time shipment visibility',
  },
  {
    id: 'SC-Q21',
    scope: 'transport',
    question: 'Do you support home delivery for patients?',
    options: [
      { label: 'No home delivery', score: 1 },
      { label: 'Limited through third parties', score: 2 },
      { label: 'Some with basic tracking', score: 3 },
      { label: 'Integrated with patient notifications', score: 4 },
      { label: 'Full home care supply chain', score: 5 },
    ],
    tecsysValueHook: 'Patient-centered home delivery',
  },
  {
    id: 'SC-Q22',
    scope: 'transport',
    question: 'How optimized is your courier dispatch?',
    options: [
      { label: 'Manual with phone/radio', score: 1 },
      { label: 'Basic scheduling with fixed routes', score: 2 },
      { label: 'System-based with route optimization', score: 3 },
      { label: 'Dynamic dispatch with real-time', score: 4 },
      { label: 'AI-optimized with demand prediction', score: 5 },
    ],
    tecsysValueHook: 'Intelligent courier dispatch',
  },
];

// ═══════════════════════════════════════════════════════════
// PHARMACY QUESTIONS (PH-Q prefix)
// ═══════════════════════════════════════════════════════════

export const PHARMACY_QUESTIONS = [
  {
    id: 'PH-Q1',
    scope: 'pharmacy',
    question: 'How do you manage your pharmacy supply pipeline?',
    roleVariants: {
      'pharmacy-executive': 'How much visibility do you have into inventory upstream of your ADMs?',
    },
    options: [
      { label: 'Reactive — order when shelves are empty', score: 1 },
      { label: 'Basic ordering from primary wholesaler', score: 2 },
      { label: 'Managed ordering with some visibility', score: 3 },
      { label: 'Full pipeline visibility with optimization', score: 4 },
      { label: 'Predictive management with demand sensing', score: 5 },
    ],
    tecsysValueHook: 'Upstream pharmacy supply chain visibility',
  },
  {
    id: 'PH-Q2',
    scope: 'pharmacy',
    question: 'How do you manage ADM replenishment?',
    options: [
      { label: 'Manual based on cabinet alerts', score: 1 },
      { label: 'Scheduled runs with paper lists', score: 2 },
      { label: 'System-generated with barcode verification', score: 3 },
      { label: 'Optimized across all ADM vendors', score: 4 },
      { label: 'Predictive with demand-based optimization', score: 5 },
    ],
    tecsysValueHook: 'Vendor-agnostic ADM replenishment optimization',
  },
  {
    id: 'PH-Q3',
    scope: 'pharmacy',
    question: 'How do you manage drug shortages?',
    roleVariants: {
      'pharmacy-executive': 'Can you see shortage impact across all your facilities?',
    },
    options: [
      { label: 'Reactive — find out when we run out', score: 1 },
      { label: 'Monitor ASHP/FDA alerts manually', score: 2 },
      { label: 'System alerts for shortage items', score: 3 },
      { label: 'Proactive with alternative sourcing', score: 4 },
      { label: 'Predictive intelligence with auto-substitution', score: 5 },
    ],
    tecsysValueHook: 'Enterprise shortage management with redistribution',
  },
  {
    id: 'PH-Q4',
    scope: 'pharmacy',
    question: 'How much visibility do you have into pharmacy inventory enterprise-wide?',
    options: [
      { label: 'Site-level only — no enterprise view', score: 1 },
      { label: 'Periodic manual consolidation', score: 2 },
      { label: 'System view with some lag', score: 3 },
      { label: 'Real-time across most locations', score: 4 },
      { label: 'Full real-time visibility with optimization', score: 5 },
    ],
    tecsysValueHook: 'Enterprise pharmacy inventory visibility',
  },
  {
    id: 'PH-Q5',
    scope: 'pharmacy',
    question: 'What are your compounding/repackaging capabilities?',
    options: [
      { label: 'No in-house compounding', score: 1 },
      { label: 'Basic non-sterile only', score: 2 },
      { label: 'Sterile and non-sterile with manual docs', score: 3 },
      { label: 'Full capabilities with USP compliance', score: 4 },
      { label: 'Centralized automation with full traceability', score: 5 },
    ],
    tecsysValueHook: 'Integrated compounding management',
  },
  {
    id: 'PH-Q6',
    scope: 'pharmacy',
    question: 'How integrated is your specialty pharmacy?',
    options: [
      { label: 'No specialty or fully outsourced', score: 1 },
      { label: 'Separate with limited integration', score: 2 },
      { label: 'Some integration with main systems', score: 3 },
      { label: 'Integrated with shared inventory', score: 4 },
      { label: 'Fully integrated specialty, retail, mail-order', score: 5 },
    ],
    tecsysValueHook: 'Unified pharmacy operations platform',
  },
  {
    id: 'PH-Q7',
    scope: 'pharmacy',
    question: 'How do you handle NDC complexity?',
    options: [
      { label: 'Manual mapping with frequent errors', score: 1 },
      { label: 'Spreadsheet-based crosswalks', score: 2 },
      { label: 'System-based with periodic updates', score: 3 },
      { label: 'Automated with substitution rules', score: 4 },
      { label: 'Real-time intelligence with pricing optimization', score: 5 },
    ],
    tecsysValueHook: 'Automated NDC management',
  },
  {
    id: 'PH-Q8',
    scope: 'pharmacy',
    question: 'How do you manage your 340B program?',
    roleVariants: {
      'finance-executive': 'What is your 340B capture rate? What percentage of eligible savings are you realizing?',
    },
    options: [
      { label: 'No 340B or manual tracking only', score: 1 },
      { label: 'Basic split-billing with spreadsheets', score: 2 },
      { label: 'Third-party software with periodic audits', score: 3 },
      { label: 'Integrated with GPO accumulator tracking', score: 4 },
      { label: 'Optimized with real-time compliance and max capture', score: 5 },
    ],
    tecsysValueHook: 'Integrated 340B optimization',
  },
  {
    id: 'PH-Q9',
    scope: 'pharmacy',
    question: 'What is your DSCSA compliance level?',
    options: [
      { label: 'Manual lot tracking with paper', score: 1 },
      { label: 'Basic serialization at receiving', score: 2 },
      { label: 'System-based T2/T3 compliance', score: 3 },
      { label: 'Full EPCIS with trading partners', score: 4 },
      { label: 'Complete track-and-trace with proactive recalls', score: 5 },
    ],
    tecsysValueHook: 'End-to-end DSCSA compliance',
  },
  {
    id: 'PH-Q10',
    scope: 'pharmacy',
    question: 'How do you track controlled substances?',
    options: [
      { label: 'Paper logs and manual counts', score: 1 },
      { label: 'ADM tracking with periodic reconciliation', score: 2 },
      { label: 'System tracking with diversion alerts', score: 3 },
      { label: 'Full chain of custody with witness', score: 4 },
      { label: 'AI-powered with proactive detection', score: 5 },
    ],
    tecsysValueHook: 'Complete controlled substance chain of custody',
  },
  {
    id: 'PH-Q11',
    scope: 'pharmacy',
    question: 'How much time does pharmacy staff spend on supply chain tasks?',
    roleVariants: {
      'pharmacy-executive': 'What percentage of your pharmacists\' time goes to supply chain vs clinical work?',
    },
    options: [
      { label: 'Significant — 30%+ of tech time, 20%+ pharmacist time', score: 1 },
      { label: 'Substantial — 20-30% tech, 15-20% pharmacist', score: 2 },
      { label: 'Moderate — 15-20% tech, 10-15% pharmacist', score: 3 },
      { label: 'Reasonable — 10-15% tech, 5-10% pharmacist', score: 4 },
      { label: 'Minimal — <10% tech, <5% pharmacist', score: 5 },
    ],
    tecsysValueHook: 'Automated pharmacy operations',
  },
  {
    id: 'PH-Q12',
    scope: 'pharmacy',
    question: 'How do you manage wholesaler relationships and discrepancies?',
    options: [
      { label: 'Single wholesaler, manual reconciliation', score: 1 },
      { label: 'Primary + secondary, spreadsheet tracking', score: 2 },
      { label: 'Multi-source with some automation', score: 3 },
      { label: 'Optimized multi-source with auto-reconciliation', score: 4 },
      { label: 'AI-optimized sourcing with complete automation', score: 5 },
    ],
    tecsysValueHook: 'Multi-wholesaler optimization',
  },
  {
    id: 'PH-Q13',
    scope: 'pharmacy',
    question: 'How do you manage pharmacy waste?',
    options: [
      { label: 'No formal tracking', score: 1 },
      { label: 'Annual write-offs', score: 2 },
      { label: 'Periodic tracking by category', score: 3 },
      { label: 'Real-time monitoring with alerts', score: 4 },
      { label: 'Proactive prevention with root cause', score: 5 },
    ],
    tecsysValueHook: 'Proactive pharmacy waste reduction',
  },
  {
    id: 'PH-Q14',
    scope: 'pharmacy',
    question: 'How visible is your pharmacy spend?',
    options: [
      { label: 'Limited — fragmented data', score: 1 },
      { label: 'Monthly consolidation', score: 2 },
      { label: 'Good visibility with standard reports', score: 3 },
      { label: 'Real-time dashboards', score: 4 },
      { label: 'Full visibility with predictive analytics', score: 5 },
    ],
    tecsysValueHook: 'Real-time pharmacy spend analytics',
  },
  {
    id: 'PH-Q15',
    scope: 'pharmacy',
    question: 'What 340B analytics capabilities do you have?',
    options: [
      { label: 'Basic reports from TPA only', score: 1 },
      { label: 'TPA reports plus manual analysis', score: 2 },
      { label: 'Some custom analytics', score: 3 },
      { label: 'Comprehensive with optimization insights', score: 4 },
      { label: 'Advanced analytics with capture improvement recommendations', score: 5 },
    ],
    tecsysValueHook: '340B capture optimization analytics',
  },
  {
    id: 'PH-Q16',
    scope: 'pharmacy',
    question: 'How well do you monitor formulary compliance?',
    options: [
      { label: 'No formal monitoring', score: 1 },
      { label: 'Periodic audits', score: 2 },
      { label: 'System alerts for off-formulary', score: 3 },
      { label: 'Real-time monitoring with reporting', score: 4 },
      { label: 'Proactive management with physician outreach', score: 5 },
    ],
    tecsysValueHook: 'Formulary compliance management',
  },
  {
    id: 'PH-Q17',
    scope: 'pharmacy',
    question: 'How integrated is pharmacy with your ERP?',
    options: [
      { label: 'Separate with manual entry', score: 1 },
      { label: 'Batch transfers', score: 2 },
      { label: 'Regular interfaces', score: 3 },
      { label: 'Full bi-directional', score: 4 },
      { label: 'Real-time API integration', score: 5 },
    ],
    tecsysValueHook: 'Certified ERP integration',
  },
  {
    id: 'PH-Q18',
    scope: 'pharmacy',
    question: 'How integrated is pharmacy with your EMR?',
    options: [
      { label: 'No integration', score: 1 },
      { label: 'Basic charge capture', score: 2 },
      { label: 'Bi-directional for key workflows', score: 3 },
      { label: 'Embedded in clinical workflows', score: 4 },
      { label: 'Full integration', score: 5 },
    ],
    tecsysValueHook: 'Deep EMR integration',
  },
];

// ═══════════════════════════════════════════════════════════
// FINANCIAL QUESTIONS (CF-Q prefix)
// ═══════════════════════════════════════════════════════════

export const FINANCIAL_QUESTIONS = [
  {
    id: 'CF-Q1',
    scope: 'enterprise',
    question: 'How visible is your total supply chain spend?',
    roleVariants: {
      'finance-executive': 'Can you see total supply spend across all categories and facilities in real-time?',
    },
    options: [
      { label: 'Limited — fragmented across systems', score: 1 },
      { label: 'Monthly reports with manual consolidation', score: 2 },
      { label: 'Consolidated with category breakdowns', score: 3 },
      { label: 'Real-time dashboards with drill-down', score: 4 },
      { label: 'Full visibility with predictive analytics', score: 5 },
    ],
    tecsysValueHook: 'Unified spend visibility',
  },
  {
    id: 'CF-Q2',
    scope: 'enterprise',
    question: 'How do you monitor contract compliance?',
    options: [
      { label: 'Manual review only', score: 1 },
      { label: 'Periodic audits of top contracts', score: 2 },
      { label: 'System alerts for off-contract', score: 3 },
      { label: 'Real-time monitoring with reporting', score: 4 },
      { label: 'Automated with savings capture', score: 5 },
    ],
    tecsysValueHook: 'Real-time contract compliance',
  },
  {
    id: 'CF-Q3',
    scope: 'enterprise',
    question: 'How do you track cost per adjusted discharge?',
    options: [
      { label: 'No tracking', score: 1 },
      { label: 'Annual calculations', score: 2 },
      { label: 'Quarterly with manual consolidation', score: 3 },
      { label: 'Monthly automated', score: 4 },
      { label: 'Real-time with benchmarking', score: 5 },
    ],
    tecsysValueHook: 'Cost per case analytics',
  },
  {
    id: 'CF-Q4',
    scope: 'enterprise',
    question: 'How visible is purchased services spend?',
    options: [
      { label: 'Limited visibility', score: 1 },
      { label: 'Periodic manual review', score: 2 },
      { label: 'Consolidated reporting', score: 3 },
      { label: 'Real-time dashboards', score: 4 },
      { label: 'Full visibility with optimization', score: 5 },
    ],
    tecsysValueHook: 'Total spend visibility including services',
  },
  {
    id: 'CF-Q5',
    scope: 'enterprise',
    question: 'How accurate is procedural supply charge capture?',
    roleVariants: {
      'finance-executive': 'What percentage of procedural supply charges are captured?',
    },
    options: [
      { label: 'Poor — significant missed charges', score: 1 },
      { label: 'Below average — regular gaps', score: 2 },
      { label: 'Adequate — some misses', score: 3 },
      { label: 'Good — occasional gaps only', score: 4 },
      { label: 'Excellent — 98%+ capture', score: 5 },
    ],
    tecsysValueHook: 'Point-of-use charge capture',
  },
  {
    id: 'CF-Q6',
    scope: 'enterprise',
    question: 'How accurate is your case costing?',
    options: [
      { label: 'No case costing — estimates only', score: 1 },
      { label: 'Manual with significant gaps', score: 2 },
      { label: 'Partial automation', score: 3 },
      { label: 'Automated with procedure-level accuracy', score: 4 },
      { label: 'Real-time with variance analytics', score: 5 },
    ],
    tecsysValueHook: 'Accurate case-level costing',
  },
  {
    id: 'CF-Q7',
    scope: 'enterprise',
    question: 'How well do you track inventory investment enterprise-wide?',
    options: [
      { label: 'No enterprise tracking', score: 1 },
      { label: 'Periodic physical counts', score: 2 },
      { label: 'Monthly snapshots', score: 3 },
      { label: 'Real-time across all locations', score: 4 },
      { label: 'Optimized with turns and targets', score: 5 },
    ],
    tecsysValueHook: 'Enterprise inventory optimization',
  },
  {
    id: 'CF-Q8',
    scope: 'enterprise',
    question: 'How do you track and manage inventory waste?',
    options: [
      { label: 'No formal tracking', score: 1 },
      { label: 'Annual write-offs', score: 2 },
      { label: 'Periodic tracking', score: 3 },
      { label: 'Real-time with alerts', score: 4 },
      { label: 'Proactive prevention', score: 5 },
    ],
    tecsysValueHook: 'Proactive waste reduction',
  },
  {
    id: 'CF-Q9',
    scope: 'enterprise',
    question: 'How do you justify capital investments in supply chain?',
    options: [
      { label: 'Limited financial analysis', score: 1 },
      { label: 'Basic ROI estimates', score: 2 },
      { label: 'Standard business case process', score: 3 },
      { label: 'Comprehensive with detailed projections', score: 4 },
      { label: 'Rigorous with post-implementation tracking', score: 5 },
    ],
    tecsysValueHook: 'Business case support and ROI tracking',
  },
  {
    id: 'CF-Q10',
    scope: 'enterprise',
    question: 'How do you manage supply chain financial risk?',
    options: [
      { label: 'Reactive only', score: 1 },
      { label: 'Basic monitoring', score: 2 },
      { label: 'Regular risk assessments', score: 3 },
      { label: 'Proactive monitoring', score: 4 },
      { label: 'Predictive with mitigation planning', score: 5 },
    ],
    tecsysValueHook: 'Risk visibility and mitigation',
  },
  {
    id: 'CF-Q11',
    scope: 'enterprise',
    question: 'How confident are you in your 340B financial impact?',
    roleVariants: {
      'finance-executive': 'Do you know exactly how much 340B savings you\'re capturing vs. leaving on the table?',
    },
    options: [
      { label: 'Limited visibility', score: 1 },
      { label: 'TPA reports only', score: 2 },
      { label: 'Some internal analysis', score: 3 },
      { label: 'Good visibility with benchmarking', score: 4 },
      { label: 'Complete visibility with optimization', score: 5 },
    ],
    tecsysValueHook: '340B financial optimization',
  },
  {
    id: 'CF-Q12',
    scope: 'enterprise',
    question: 'How audit-ready are your supply chain records?',
    options: [
      { label: 'Significant preparation needed', score: 1 },
      { label: 'Moderate preparation time', score: 2 },
      { label: 'Reasonably prepared', score: 3 },
      { label: 'Well-prepared with good documentation', score: 4 },
      { label: 'Audit-ready at any time', score: 5 },
    ],
    tecsysValueHook: 'Compliance-ready documentation',
  },
  {
    id: 'CF-Q13',
    scope: 'enterprise',
    question: 'How do you manage PPI cost?',
    options: [
      { label: 'No formal management', score: 1 },
      { label: 'Basic tracking', score: 2 },
      { label: 'Value analysis reviews', score: 3 },
      { label: 'Active management with benchmarking', score: 4 },
      { label: 'Optimized with surgeon-level data', score: 5 },
    ],
    tecsysValueHook: 'PPI cost management with surgeon data',
  },
  {
    id: 'CF-Q14',
    scope: 'enterprise',
    question: 'How visible is labor cost in supply chain operations?',
    options: [
      { label: 'Limited visibility', score: 1 },
      { label: 'Budget-level only', score: 2 },
      { label: 'Department-level tracking', score: 3 },
      { label: 'Activity-based costing', score: 4 },
      { label: 'Complete visibility with optimization', score: 5 },
    ],
    tecsysValueHook: 'Labor visibility and optimization',
  },
  {
    id: 'CF-Q15',
    scope: 'enterprise',
    question: 'How do you manage distribution costs?',
    options: [
      { label: 'No formal tracking', score: 1 },
      { label: 'High-level budget only', score: 2 },
      { label: 'Regular reporting', score: 3 },
      { label: 'Detailed analysis with benchmarking', score: 4 },
      { label: 'Optimized with continuous improvement', score: 5 },
    ],
    tecsysValueHook: 'Distribution cost optimization',
  },
  {
    id: 'CF-Q16',
    scope: 'enterprise',
    question: 'How do you calculate total cost of ownership for supply chain systems?',
    options: [
      { label: 'No TCO analysis', score: 1 },
      { label: 'License costs only', score: 2 },
      { label: 'License plus support', score: 3 },
      { label: 'Comprehensive including integration', score: 4 },
      { label: 'Full TCO with hidden costs quantified', score: 5 },
    ],
    tecsysValueHook: 'TCO transparency and reduction',
  },
];

// ═══════════════════════════════════════════════════════════
// IT QUESTIONS (IT-Q prefix)
// ═══════════════════════════════════════════════════════════

export const IT_QUESTIONS = [
  {
    id: 'IT-Q1',
    scope: 'enterprise',
    question: 'How many supply chain systems does your organization support?',
    options: [
      { label: '10+ with limited integration', score: 1 },
      { label: '7-10 with some integration', score: 2 },
      { label: '4-6 with good integration', score: 3 },
      { label: '2-3 tightly integrated', score: 4 },
      { label: 'Single unified platform', score: 5 },
    ],
    tecsysValueHook: 'Platform consolidation',
  },
  {
    id: 'IT-Q2',
    scope: 'enterprise',
    question: 'What is your integration architecture?',
    options: [
      { label: 'Point-to-point, mostly files', score: 1 },
      { label: 'Mixed files and EDI', score: 2 },
      { label: 'Some APIs, mostly batch', score: 3 },
      { label: 'API-first with integration layer', score: 4 },
      { label: 'Modern event-driven architecture', score: 5 },
    ],
    tecsysValueHook: 'Modern API architecture',
  },
  {
    id: 'IT-Q3',
    scope: 'enterprise',
    question: 'How real-time is your supply chain data?',
    options: [
      { label: 'Batch only (daily or less)', score: 1 },
      { label: 'Mostly batch, some near-real-time', score: 2 },
      { label: 'Mix of batch and real-time', score: 3 },
      { label: 'Mostly real-time', score: 4 },
      { label: 'Fully real-time, event-driven', score: 5 },
    ],
    tecsysValueHook: 'Real-time data flow',
  },
  {
    id: 'IT-Q4',
    scope: 'enterprise',
    question: 'What is your cloud vs. on-premise mix for supply chain?',
    options: [
      { label: 'Fully on-premise', score: 1 },
      { label: 'Mostly on-premise', score: 2 },
      { label: 'Hybrid', score: 3 },
      { label: 'Mostly cloud', score: 4 },
      { label: 'Cloud-native SaaS', score: 5 },
    ],
    tecsysValueHook: 'Cloud-native SaaS',
  },
  {
    id: 'IT-Q5',
    scope: 'enterprise',
    question: 'How supportable are your supply chain systems?',
    roleVariants: {
      'it-executive': 'How much IT effort goes to maintaining supply chain systems vs. strategic projects?',
    },
    options: [
      { label: 'High maintenance burden — legacy systems', score: 1 },
      { label: 'Significant maintenance required', score: 2 },
      { label: 'Moderate maintenance', score: 3 },
      { label: 'Low maintenance — well-supported', score: 4 },
      { label: 'Minimal — vendor-managed SaaS', score: 5 },
    ],
    tecsysValueHook: 'Vendor-managed SaaS reduces IT burden',
  },
  {
    id: 'IT-Q6',
    scope: 'enterprise',
    question: 'How integrated is supply chain with your ERP?',
    options: [
      { label: 'Manual data entry between systems', score: 1 },
      { label: 'Batch file transfers', score: 2 },
      { label: 'Some real-time interfaces', score: 3 },
      { label: 'Full bi-directional integration', score: 4 },
      { label: 'Real-time API with unified data', score: 5 },
    ],
    tecsysValueHook: 'Certified ERP connectors',
  },
  {
    id: 'IT-Q7',
    scope: 'enterprise',
    question: 'How integrated is supply chain with your EMR?',
    options: [
      { label: 'No integration', score: 1 },
      { label: 'Basic charge capture only', score: 2 },
      { label: 'Bi-directional for key workflows', score: 3 },
      { label: 'Embedded in clinical workflows', score: 4 },
      { label: 'Full integration with embedded access', score: 5 },
    ],
    tecsysValueHook: 'Deep EMR integration',
  },
  {
    id: 'IT-Q8',
    scope: 'enterprise',
    question: 'How do you manage trading partner integration?',
    options: [
      { label: 'Manual fax/phone/email', score: 1 },
      { label: 'Basic EDI for some partners', score: 2 },
      { label: 'EDI for most major partners', score: 3 },
      { label: 'Comprehensive EDI and APIs', score: 4 },
      { label: 'Full network connectivity with automation', score: 5 },
    ],
    tecsysValueHook: 'Trading partner network connectivity',
  },
  {
    id: 'IT-Q9',
    scope: 'enterprise',
    question: 'How do you manage master data across supply chain systems?',
    options: [
      { label: 'No formal MDM — each system maintains own', score: 1 },
      { label: 'Manual synchronization', score: 2 },
      { label: 'Some automated sync with conflicts', score: 3 },
      { label: 'Good MDM with clear system of record', score: 4 },
      { label: 'Unified master data on single platform', score: 5 },
    ],
    tecsysValueHook: 'Unified master data management',
  },
  {
    id: 'IT-Q10',
    scope: 'enterprise',
    question: 'What analytics infrastructure supports supply chain?',
    options: [
      { label: 'Basic reports only', score: 1 },
      { label: 'Standard reports with some ad-hoc', score: 2 },
      { label: 'BI dashboards with drill-down', score: 3 },
      { label: 'Advanced analytics with custom reporting', score: 4 },
      { label: 'ML-powered with predictive insights', score: 5 },
    ],
    tecsysValueHook: 'Embedded analytics with AI',
  },
  {
    id: 'IT-Q11',
    scope: 'enterprise',
    question: 'How is supply chain data integrated with enterprise data warehouse?',
    options: [
      { label: 'No integration', score: 1 },
      { label: 'Manual extracts', score: 2 },
      { label: 'Scheduled loads', score: 3 },
      { label: 'Real-time feeds', score: 4 },
      { label: 'Full integration with unified data model', score: 5 },
    ],
    tecsysValueHook: 'Data warehouse integration',
  },
  {
    id: 'IT-Q12',
    scope: 'enterprise',
    question: 'How do you manage security and access for supply chain systems?',
    options: [
      { label: 'Multiple logins, no SSO', score: 1 },
      { label: 'SSO for some systems', score: 2 },
      { label: 'SSO with basic role management', score: 3 },
      { label: 'Enterprise SSO with integrated RBAC', score: 4 },
      { label: 'Comprehensive IAM with audit trails', score: 5 },
    ],
    tecsysValueHook: 'Enterprise SSO and RBAC',
  },
  {
    id: 'IT-Q13',
    scope: 'enterprise',
    question: 'How consistent is user experience across supply chain systems?',
    options: [
      { label: 'Every system different — high training burden', score: 1 },
      { label: 'Multiple interfaces, varied UX', score: 2 },
      { label: 'Some consistency, multiple apps', score: 3 },
      { label: 'Portal with consistent look/feel', score: 4 },
      { label: 'Single application, unified UX', score: 5 },
    ],
    tecsysValueHook: 'Unified user experience',
  },
  {
    id: 'IT-Q14',
    scope: 'enterprise',
    question: 'How does your supply chain infrastructure support regulatory requirements?',
    options: [
      { label: 'Manual compliance tracking', score: 1 },
      { label: 'Basic controls, limited documentation', score: 2 },
      { label: 'Adequate controls and audit trails', score: 3 },
      { label: 'Comprehensive compliance features', score: 4 },
      { label: 'Built-in compliance with auto-documentation', score: 5 },
    ],
    tecsysValueHook: 'Built-in regulatory compliance',
  },
  {
    id: 'IT-Q15',
    scope: 'enterprise',
    question: 'What is your disaster recovery capability for supply chain?',
    options: [
      { label: 'No formal DR', score: 1 },
      { label: 'Basic backup, untested recovery', score: 2 },
      { label: 'DR plan, periodic testing', score: 3 },
      { label: 'Robust DR with regular testing', score: 4 },
      { label: 'Multi-region HA with automated failover', score: 5 },
    ],
    tecsysValueHook: 'Enterprise-grade HA and DR',
  },
];

// ═══════════════════════════════════════════════════════════
// COMBINED EXPORT & HELPERS
// ═══════════════════════════════════════════════════════════

export const ALL_QUESTIONS = [
  ...NURSING_QUESTIONS,
  ...PROCEDURAL_QUESTIONS,
  ...CSC_QUESTIONS,
  ...IN_HOSPITAL_QUESTIONS,
  ...ENTERPRISE_QUESTIONS,
  ...TRANSPORT_QUESTIONS,
  ...PHARMACY_QUESTIONS,
  ...FINANCIAL_QUESTIONS,
  ...IT_QUESTIONS,
];

/**
 * Get questions for selected scopes
 */
export const getQuestionsForScopes = (selectedScopes) => {
  if (!selectedScopes || selectedScopes.length === 0) {
    return ALL_QUESTIONS;
  }

  return ALL_QUESTIONS.filter(q => selectedScopes.includes(q.scope));
};

/**
 * Get questions for scopes filtered by tier
 */
export const getQuestionsForScopesAndTier = (selectedScopes, tier) => {
  const scopedQuestions = getQuestionsForScopes(selectedScopes);
  const tierOrder = { quick: 0, standard: 1, comprehensive: 2 };
  const maxTier = tierOrder[tier] || 1;

  return scopedQuestions.filter(q => {
    const qTier = tierOrder[getQuestionTier(q.id)] || 1;
    return qTier <= maxTier;
  });
};

/**
 * Get the question text appropriate for a role
 */
export const getQuestionTextForRole = (question, framingKey) => {
  if (question.roleVariants && question.roleVariants[framingKey]) {
    return question.roleVariants[framingKey];
  }
  return question.question;
};

/**
 * Calculate score for a scope
 */
export const calculateScopeScore = (answers, scope) => {
  const scopeQuestions = ALL_QUESTIONS.filter(q => q.scope === scope);
  const answeredQuestions = scopeQuestions.filter(q => answers[q.id] !== undefined);

  if (answeredQuestions.length === 0) return null;

  const total = answeredQuestions.reduce((sum, q) => sum + (answers[q.id] || 0), 0);
  return total / answeredQuestions.length;
};

/**
 * Calculate overall score across all answered questions
 */
export const calculateOverallScore = (answers) => {
  const answeredIds = Object.keys(answers);
  if (answeredIds.length === 0) return 0;

  const total = answeredIds.reduce((sum, id) => sum + (answers[id] || 0), 0);
  return total / answeredIds.length;
};

export default ALL_QUESTIONS;
