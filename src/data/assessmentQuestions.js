// Assessment Questions - Tiered (Quick: 15, Standard: 25, Comprehensive: 45)
// Each question includes tier markers to determine which assessment types include it

export const assessmentTypes = {
  quick: {
    id: 'quick',
    name: 'Quick Assessment',
    duration: '~5 min',
    questionCount: 15,
    description: 'Core capabilities only - best for initial conversations',
    icon: 'Zap',
  },
  standard: {
    id: 'standard',
    name: 'Standard Assessment',
    duration: '~10 min',
    questionCount: 25,
    description: 'Balanced depth - best for sales discovery',
    icon: 'ClipboardList',
  },
  comprehensive: {
    id: 'comprehensive',
    name: 'Comprehensive Assessment',
    duration: '~20 min',
    questionCount: 45,
    description: 'Full operational review - best for RFP preparation',
    icon: 'FileSearch',
  },
};

export const questionCategories = [
  { id: 'csc', name: 'CSC / Self-Distribution', icon: 'Warehouse' },
  { id: 'in-hospital', name: 'In-Hospital Supply Chain', icon: 'Building2' },
  { id: 'pharmacy', name: 'Pharmacy Operations', icon: 'Pill' },
  { id: 'delivery', name: 'Delivery & Transportation', icon: 'Truck' },
  { id: 'financial', name: 'Financial Impact & Analytics', icon: 'DollarSign' },
  { id: 'integration', name: 'Integration & Technology', icon: 'Plug' },
];

// Tier markers: 'quick' = all tiers, 'standard' = standard + comprehensive, 'comprehensive' = comprehensive only
// Persona → Category mapping for filtering
export const personaCategoryMap = {
  'supply-chain': ['csc', 'delivery', 'financial', 'integration'],
  'clinical': ['in-hospital', 'financial'],
  'pharmacy': ['pharmacy', 'integration'],
  'cfo': ['financial', 'csc', 'in-hospital'],
  'it': ['integration', 'financial'],
};

export const assessmentQuestions = [
  // ═══════════════════════════════════════════════════════════
  // CSC / SELF-DISTRIBUTION (8 questions)
  // ═══════════════════════════════════════════════════════════
  {
    id: 'csc-automation',
    categoryId: 'csc',
    tier: 'quick',
    weight: 1.2,
    personas: ['supply-chain', 'cfo', 'it'],
    question: 'What level of warehouse automation do you have at your CSC/distribution center?',
    options: [
      { label: 'Mostly manual picking and put-away with paper-based processes', score: 1 },
      { label: 'Basic barcode scanning with some RF devices', score: 2 },
      { label: 'Voice picking or light-directed picking in some areas', score: 3 },
      { label: 'Multiple automation technologies (VLM, carousels, conveyors)', score: 4 },
      { label: 'Fully integrated automation (AutoStore, robotics, real-time orchestration)', score: 5 },
    ],
  },
  {
    id: 'csc-case-picking',
    categoryId: 'csc',
    tier: 'quick',
    weight: 1.1,
    personas: ['supply-chain', 'clinical', 'cfo'],
    question: 'How do you handle surgical case cart picking?',
    options: [
      { label: 'No centralized case picking - done at each hospital', score: 1 },
      { label: 'Some centralized picking but mostly manual with printed lists', score: 2 },
      { label: 'Centralized picking with barcode verification', score: 3 },
      { label: 'Centralized with voice/RF and preference card integration', score: 4 },
      { label: 'Fully automated case picking with real-time surgical schedule sync', score: 5 },
    ],
  },
  {
    id: 'csc-demand-planning',
    categoryId: 'csc',
    tier: 'quick',
    weight: 1.0,
    personas: ['supply-chain', 'cfo', 'it'],
    question: 'How sophisticated is your demand planning and forecasting?',
    options: [
      { label: 'Reactive ordering based on stockouts or min/max levels', score: 1 },
      { label: 'Basic historical usage averaging', score: 2 },
      { label: 'Statistical forecasting with seasonal adjustments', score: 3 },
      { label: 'ML-powered forecasting with multiple demand signals', score: 4 },
      { label: 'Predictive analytics with procedure/patient-based demand sensing', score: 5 },
    ],
  },
  {
    id: 'csc-pharma-centralization',
    categoryId: 'csc',
    tier: 'standard',
    weight: 1.0,
    personas: ['supply-chain', 'pharmacy', 'cfo'],
    question: 'What percentage of pharmacy operations are centralized to your CSC?',
    options: [
      { label: 'No centralized pharmacy operations - all at hospital level', score: 1 },
      { label: 'Less than 25% - only bulk purchasing centralized', score: 2 },
      { label: '25-50% - purchasing and some storage centralized', score: 3 },
      { label: '50-80% - purchasing, storage, repackaging centralized', score: 4 },
      { label: '80%+ - full centralization including compounding', score: 5 },
    ],
  },
  {
    id: 'csc-custom-packs',
    categoryId: 'csc',
    tier: 'standard',
    weight: 0.9,
    personas: ['supply-chain', 'clinical', 'cfo'],
    question: 'Do you produce custom packs or kits at your CSC?',
    options: [
      { label: 'No custom pack or kit capabilities', score: 1 },
      { label: 'Basic pre-made kits only (purchased, not assembled)', score: 2 },
      { label: 'Some custom pack assembly for high-volume procedures', score: 3 },
      { label: 'Custom packs with sterile/non-sterile capabilities', score: 4 },
      { label: 'Full custom pack program with procedure-specific optimization', score: 5 },
    ],
  },
  {
    id: 'csc-homecare',
    categoryId: 'csc',
    tier: 'comprehensive',
    weight: 0.8,
    personas: ['supply-chain', 'clinical', 'cfo'],
    question: 'How do you handle homecare/DME distribution?',
    options: [
      { label: 'No homecare distribution capabilities', score: 1 },
      { label: 'Outsourced to third-party DME providers', score: 2 },
      { label: 'Basic in-house distribution with limited tracking', score: 3 },
      { label: 'Integrated homecare with patient-specific kitting', score: 4 },
      { label: 'Full hospital-at-home supply chain with real-time tracking', score: 5 },
    ],
  },
  {
    id: 'csc-temp-controlled',
    categoryId: 'csc',
    tier: 'comprehensive',
    weight: 0.9,
    personas: ['supply-chain', 'pharmacy', 'cfo'],
    question: 'How do you manage temperature-controlled logistics?',
    options: [
      { label: 'No formal cold chain management', score: 1 },
      { label: 'Basic refrigeration with manual temperature logs', score: 2 },
      { label: 'Monitored cold storage with alerts', score: 3 },
      { label: 'Full cold chain with validated packaging and monitoring', score: 4 },
      { label: 'Integrated cold chain with real-time IoT monitoring and compliance', score: 5 },
    ],
  },
  {
    id: 'csc-automation-mix',
    categoryId: 'csc',
    tier: 'comprehensive',
    weight: 0.8,
    personas: ['supply-chain', 'it', 'cfo'],
    question: 'What automation technologies are deployed at your CSC?',
    options: [
      { label: 'No automation - fully manual operations', score: 1 },
      { label: 'Single technology (e.g., barcode scanning only)', score: 2 },
      { label: '2-3 technologies (e.g., RF + voice picking)', score: 3 },
      { label: 'Multiple integrated technologies (VLM, ASRS, conveyors)', score: 4 },
      { label: 'Full automation suite with robotics and real-time optimization', score: 5 },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // IN-HOSPITAL SUPPLY CHAIN (12 questions)
  // ═══════════════════════════════════════════════════════════
  {
    id: 'hospital-par-management',
    categoryId: 'in-hospital',
    tier: 'quick',
    weight: 1.1,
    personas: ['supply-chain', 'clinical', 'cfo'],
    question: 'How do you manage PAR levels on nursing units?',
    options: [
      { label: 'Manual counts with paper-based ordering', score: 1 },
      { label: 'Periodic counts with spreadsheet tracking', score: 2 },
      { label: 'Barcode scanning with automated reorder points', score: 3 },
      { label: 'RFID cabinets or panels with perpetual inventory', score: 4 },
      { label: 'AI-optimized PAR with demand-driven replenishment', score: 5 },
    ],
  },
  {
    id: 'hospital-or-integration',
    categoryId: 'in-hospital',
    tier: 'quick',
    weight: 1.2,
    personas: ['supply-chain', 'clinical', 'cfo', 'it'],
    question: 'How integrated is your surgical schedule with supply chain?',
    options: [
      { label: 'No integration - supplies pulled day-of from general stock', score: 1 },
      { label: 'Manual case cart building from printed preference cards', score: 2 },
      { label: 'Electronic preference cards with manual picking', score: 3 },
      { label: 'Automated case cart building from surgical schedule', score: 4 },
      { label: 'Real-time schedule sync with inventory availability checks', score: 5 },
    ],
  },
  {
    id: 'hospital-charge-capture',
    categoryId: 'in-hospital',
    tier: 'quick',
    weight: 1.1,
    personas: ['supply-chain', 'clinical', 'cfo'],
    question: 'How accurate is your charge capture for supplies?',
    options: [
      { label: 'Significant missed charges - mostly manual reconciliation', score: 1 },
      { label: 'Some automation but frequent discrepancies', score: 2 },
      { label: 'Mostly automated with periodic audits', score: 3 },
      { label: 'Automated capture with exception-based review', score: 4 },
      { label: 'Real-time capture with EMR integration and 98%+ accuracy', score: 5 },
    ],
  },
  {
    id: 'hospital-expiry',
    categoryId: 'in-hospital',
    tier: 'standard',
    weight: 1.0,
    personas: ['supply-chain', 'clinical', 'pharmacy', 'cfo'],
    question: 'How do you track and manage product expiration?',
    options: [
      { label: 'Manual checks - significant waste from expired products', score: 1 },
      { label: 'Periodic expiry audits with spreadsheet tracking', score: 2 },
      { label: 'System alerts for expiring products', score: 3 },
      { label: 'FEFO logic with automated redistribution suggestions', score: 4 },
      { label: 'Real-time expiry tracking with proactive transfers and minimal waste', score: 5 },
    ],
  },
  {
    id: 'hospital-cath-lab',
    categoryId: 'in-hospital',
    tier: 'standard',
    weight: 1.0,
    personas: ['supply-chain', 'clinical', 'cfo'],
    question: 'How do you manage high-value specialty items in Cath Lab/IR?',
    options: [
      { label: 'Manual tracking with periodic physical counts', score: 1 },
      { label: 'Spreadsheet tracking with lot/serial capture', score: 2 },
      { label: 'System-based tracking with barcode scanning', score: 3 },
      { label: 'RFID smart cabinets with automated tracking', score: 4 },
      { label: 'Real-time tracking with consignment management and usage analytics', score: 5 },
    ],
  },
  {
    id: 'hospital-central-store',
    categoryId: 'in-hospital',
    tier: 'standard',
    weight: 0.9,
    personas: ['supply-chain', 'cfo'],
    question: 'How efficient are your central store operations?',
    options: [
      { label: 'Paper-based with significant picking errors', score: 1 },
      { label: 'Basic barcode scanning with manual put-away', score: 2 },
      { label: 'Directed put-away and picking with RF devices', score: 3 },
      { label: 'Optimized slotting with wave planning', score: 4 },
      { label: 'Fully optimized with automation and real-time visibility', score: 5 },
    ],
  },
  {
    id: 'hospital-rfid',
    categoryId: 'in-hospital',
    tier: 'comprehensive',
    weight: 0.9,
    personas: ['supply-chain', 'clinical', 'it', 'cfo'],
    question: 'What is your RFID adoption level across clinical areas?',
    options: [
      { label: 'No RFID deployment', score: 1 },
      { label: 'Pilot in 1-2 areas', score: 2 },
      { label: 'Deployed in OR or Cath Lab only', score: 3 },
      { label: 'Deployed across multiple clinical areas', score: 4 },
      { label: 'Enterprise-wide RFID with full visibility', score: 5 },
    ],
  },
  {
    id: 'hospital-consignment',
    categoryId: 'in-hospital',
    tier: 'comprehensive',
    weight: 0.8,
    personas: ['supply-chain', 'cfo'],
    question: 'How do you manage consignment inventory?',
    options: [
      { label: 'No formal consignment tracking', score: 1 },
      { label: 'Manual tracking with vendor reconciliation', score: 2 },
      { label: 'System tracking with periodic counts', score: 3 },
      { label: 'Automated tracking with vendor portal access', score: 4 },
      { label: 'Real-time consignment with automated replenishment', score: 5 },
    ],
  },
  {
    id: 'hospital-tissue',
    categoryId: 'in-hospital',
    tier: 'comprehensive',
    weight: 0.9,
    personas: ['supply-chain', 'clinical', 'cfo'],
    question: 'How do you track tissue and implants?',
    options: [
      { label: 'Paper logs with manual documentation', score: 1 },
      { label: 'Spreadsheet tracking with periodic audits', score: 2 },
      { label: 'System-based with lot/serial capture', score: 3 },
      { label: 'Full chain of custody with expiry management', score: 4 },
      { label: 'Integrated tracking with recalls and patient linkage', score: 5 },
    ],
  },
  {
    id: 'hospital-or-cancellations',
    categoryId: 'in-hospital',
    tier: 'comprehensive',
    weight: 1.0,
    personas: ['supply-chain', 'clinical', 'cfo'],
    question: 'What is your OR cancellation rate due to supply issues?',
    options: [
      { label: 'Frequent cancellations (>5% of cases)', score: 1 },
      { label: 'Regular occurrences (3-5% of cases)', score: 2 },
      { label: 'Occasional (1-3% of cases)', score: 3 },
      { label: 'Rare (<1% of cases)', score: 4 },
      { label: 'Virtually zero - supply never causes cancellations', score: 5 },
    ],
  },
  {
    id: 'hospital-clinician-time',
    categoryId: 'in-hospital',
    tier: 'comprehensive',
    weight: 1.0,
    personas: ['clinical', 'cfo'],
    question: 'How much time do clinicians spend on supply-related activities?',
    options: [
      { label: 'Significant time (>20% of shift)', score: 1 },
      { label: 'Substantial time (15-20% of shift)', score: 2 },
      { label: 'Moderate time (10-15% of shift)', score: 3 },
      { label: 'Minimal time (5-10% of shift)', score: 4 },
      { label: 'Almost none (<5% - supply chain handles it)', score: 5 },
    ],
  },
  {
    id: 'hospital-standardization',
    categoryId: 'in-hospital',
    tier: 'standard',
    weight: 1.0,
    personas: ['supply-chain', 'clinical', 'it', 'cfo'],
    question: 'How standardized are supply practices across your facilities?',
    options: [
      { label: 'Each facility operates independently with different processes', score: 1 },
      { label: 'Some common policies but varied implementation', score: 2 },
      { label: 'Standardized processes in most areas', score: 3 },
      { label: 'Highly standardized with common systems', score: 4 },
      { label: 'Fully standardized - same process everywhere, any staff can work anywhere', score: 5 },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // PHARMACY OPERATIONS (8 questions - NEW SECTION)
  // ═══════════════════════════════════════════════════════════
  {
    id: 'pharmacy-340b',
    categoryId: 'pharmacy',
    tier: 'quick',
    weight: 1.1,
    personas: ['pharmacy', 'cfo'],
    question: 'How do you manage your 340B program?',
    options: [
      { label: 'No 340B program or manual tracking only', score: 1 },
      { label: 'Basic split-billing with spreadsheet reconciliation', score: 2 },
      { label: 'Third-party 340B software with periodic audits', score: 3 },
      { label: 'Integrated 340B with GPO accumulator tracking', score: 4 },
      { label: 'Optimized 340B with real-time compliance and maximum capture', score: 5 },
    ],
  },
  {
    id: 'pharmacy-dscsa',
    categoryId: 'pharmacy',
    tier: 'quick',
    weight: 1.0,
    personas: ['pharmacy', 'it'],
    question: 'What is your DSCSA compliance level?',
    options: [
      { label: 'Manual lot tracking with paper documentation', score: 1 },
      { label: 'Basic serialization capture at receiving', score: 2 },
      { label: 'System-based with T2/T3 compliance', score: 3 },
      { label: 'Full EPCIS integration with trading partners', score: 4 },
      { label: 'Complete track-and-trace with proactive recall management', score: 5 },
    ],
  },
  {
    id: 'pharmacy-adm',
    categoryId: 'pharmacy',
    tier: 'standard',
    weight: 1.0,
    personas: ['pharmacy', 'it'],
    question: 'How do you manage ADM (automated dispensing machine) replenishment?',
    options: [
      { label: 'Manual replenishment based on cabinet alerts', score: 1 },
      { label: 'Scheduled replenishment runs with paper lists', score: 2 },
      { label: 'System-generated replenishment with barcode verification', score: 3 },
      { label: 'Optimized replenishment across all ADM vendors', score: 4 },
      { label: 'Predictive replenishment with demand-based optimization', score: 5 },
    ],
  },
  {
    id: 'pharmacy-controlled',
    categoryId: 'pharmacy',
    tier: 'standard',
    weight: 1.0,
    personas: ['pharmacy', 'clinical'],
    question: 'How do you track controlled substances?',
    options: [
      { label: 'Paper logs and manual counts', score: 1 },
      { label: 'ADM tracking only with periodic reconciliation', score: 2 },
      { label: 'System tracking with diversion alerts', score: 3 },
      { label: 'Full chain of custody with witness verification', score: 4 },
      { label: 'AI-powered monitoring with proactive diversion detection', score: 5 },
    ],
  },
  {
    id: 'pharmacy-ndc',
    categoryId: 'pharmacy',
    tier: 'comprehensive',
    weight: 0.8,
    personas: ['pharmacy', 'it'],
    question: 'How do you handle NDC complexity (many-to-one relationships)?',
    options: [
      { label: 'Manual mapping with frequent errors', score: 1 },
      { label: 'Spreadsheet-based NDC crosswalks', score: 2 },
      { label: 'System-based with periodic updates', score: 3 },
      { label: 'Automated NDC management with substitution rules', score: 4 },
      { label: 'Real-time NDC intelligence with pricing optimization', score: 5 },
    ],
  },
  {
    id: 'pharmacy-compounding',
    categoryId: 'pharmacy',
    tier: 'comprehensive',
    weight: 0.9,
    personas: ['pharmacy', 'supply-chain'],
    question: 'What are your compounding/repackaging capabilities?',
    options: [
      { label: 'No in-house compounding', score: 1 },
      { label: 'Basic non-sterile compounding only', score: 2 },
      { label: 'Sterile and non-sterile with manual documentation', score: 3 },
      { label: 'Full capabilities with USP compliance tracking', score: 4 },
      { label: 'Centralized compounding with automation and full traceability', score: 5 },
    ],
  },
  {
    id: 'pharmacy-specialty',
    categoryId: 'pharmacy',
    tier: 'comprehensive',
    weight: 0.8,
    personas: ['pharmacy', 'cfo'],
    question: 'How integrated is your specialty pharmacy?',
    options: [
      { label: 'No specialty pharmacy or fully outsourced', score: 1 },
      { label: 'Separate specialty pharmacy with limited integration', score: 2 },
      { label: 'Some integration with main pharmacy systems', score: 3 },
      { label: 'Integrated specialty pharmacy with shared inventory', score: 4 },
      { label: 'Fully integrated specialty, retail, mail-order on one platform', score: 5 },
    ],
  },
  {
    id: 'pharmacy-shortage',
    categoryId: 'pharmacy',
    tier: 'standard',
    weight: 0.9,
    personas: ['pharmacy', 'supply-chain', 'clinical'],
    question: 'How do you manage drug shortages?',
    options: [
      { label: 'Reactive - find out when we run out', score: 1 },
      { label: 'Monitor ASHP/FDA alerts manually', score: 2 },
      { label: 'System alerts for items on shortage lists', score: 3 },
      { label: 'Proactive management with alternative sourcing', score: 4 },
      { label: 'Predictive shortage intelligence with automated substitution', score: 5 },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // DELIVERY & TRANSPORTATION (5 questions)
  // ═══════════════════════════════════════════════════════════
  {
    id: 'delivery-fleet',
    categoryId: 'delivery',
    tier: 'quick',
    weight: 1.0,
    personas: ['supply-chain', 'cfo'],
    question: 'How do you manage your fleet logistics?',
    options: [
      { label: 'No formal fleet management - ad-hoc deliveries', score: 1 },
      { label: 'Basic scheduling with paper manifests', score: 2 },
      { label: 'TMS with route planning and driver scheduling', score: 3 },
      { label: 'Optimized routes with real-time tracking', score: 4 },
      { label: 'AI-optimized fleet with dynamic routing and load optimization', score: 5 },
    ],
  },
  {
    id: 'delivery-tracking',
    categoryId: 'delivery',
    tier: 'quick',
    weight: 1.0,
    personas: ['supply-chain', 'it', 'cfo'],
    question: 'What visibility do you have into goods in transit?',
    options: [
      { label: 'No tracking - shipments are unknown until arrival', score: 1 },
      { label: 'Basic tracking via carrier websites', score: 2 },
      { label: 'Consolidated tracking in one system', score: 3 },
      { label: 'Real-time GPS tracking for all shipments', score: 4 },
      { label: 'Full visibility with ETA predictions and exception alerts', score: 5 },
    ],
  },
  {
    id: 'delivery-home',
    categoryId: 'delivery',
    tier: 'standard',
    weight: 0.9,
    personas: ['supply-chain', 'clinical', 'cfo'],
    question: 'Do you support home delivery for patients?',
    options: [
      { label: 'No home delivery capabilities', score: 1 },
      { label: 'Limited - through third-party carriers only', score: 2 },
      { label: 'Some home delivery with basic tracking', score: 3 },
      { label: 'Integrated home delivery with patient notifications', score: 4 },
      { label: 'Full home care supply chain with real-time visibility', score: 5 },
    ],
  },
  {
    id: 'delivery-courier',
    categoryId: 'delivery',
    tier: 'comprehensive',
    weight: 0.8,
    personas: ['supply-chain', 'cfo'],
    question: 'How optimized is your courier dispatch?',
    options: [
      { label: 'Manual dispatch with phone/radio coordination', score: 1 },
      { label: 'Basic scheduling with fixed routes', score: 2 },
      { label: 'System-based dispatch with route optimization', score: 3 },
      { label: 'Dynamic dispatch with real-time adjustments', score: 4 },
      { label: 'AI-optimized dispatch with demand prediction', score: 5 },
    ],
  },
  {
    id: 'delivery-cold-chain',
    categoryId: 'delivery',
    tier: 'comprehensive',
    weight: 0.9,
    personas: ['supply-chain', 'pharmacy', 'cfo'],
    question: 'How do you manage cold chain during delivery?',
    options: [
      { label: 'Basic coolers with no monitoring', score: 1 },
      { label: 'Temperature logs at pickup/delivery', score: 2 },
      { label: 'Validated packaging with data loggers', score: 3 },
      { label: 'Real-time temperature monitoring during transit', score: 4 },
      { label: 'Full cold chain with automated alerts and compliance documentation', score: 5 },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // FINANCIAL IMPACT & ANALYTICS (6 questions)
  // ═══════════════════════════════════════════════════════════
  {
    id: 'financial-visibility',
    categoryId: 'financial',
    tier: 'quick',
    weight: 1.1,
    personas: ['supply-chain', 'cfo', 'it'],
    question: 'How visible is your total supply chain spend?',
    options: [
      { label: 'Limited visibility - fragmented across systems', score: 1 },
      { label: 'Monthly reports with manual consolidation', score: 2 },
      { label: 'Consolidated reporting with category breakdowns', score: 3 },
      { label: 'Real-time dashboards with drill-down capabilities', score: 4 },
      { label: 'Full visibility with predictive spend analytics', score: 5 },
    ],
  },
  {
    id: 'financial-case-costing',
    categoryId: 'financial',
    tier: 'quick',
    weight: 1.1,
    personas: ['supply-chain', 'clinical', 'cfo'],
    question: 'How accurate is your case costing?',
    options: [
      { label: 'No case costing - estimated from historical averages', score: 1 },
      { label: 'Manual case costing with significant gaps', score: 2 },
      { label: 'Partial automation with periodic reconciliation', score: 3 },
      { label: 'Automated capture with procedure-level accuracy', score: 4 },
      { label: 'Real-time case costing with variance analytics', score: 5 },
    ],
  },
  {
    id: 'financial-inventory-investment',
    categoryId: 'financial',
    tier: 'standard',
    weight: 1.0,
    personas: ['supply-chain', 'cfo'],
    question: 'How well do you track inventory investment across the enterprise?',
    options: [
      { label: 'No enterprise-wide inventory tracking', score: 1 },
      { label: 'Periodic physical counts with spreadsheet rollup', score: 2 },
      { label: 'System-based with monthly snapshots', score: 3 },
      { label: 'Real-time inventory visibility across all locations', score: 4 },
      { label: 'Optimized inventory with turns analysis and reduction targets', score: 5 },
    ],
  },
  {
    id: 'financial-contract',
    categoryId: 'financial',
    tier: 'comprehensive',
    weight: 0.9,
    personas: ['supply-chain', 'cfo'],
    question: 'How do you monitor contract compliance?',
    options: [
      { label: 'Manual review with limited visibility', score: 1 },
      { label: 'Periodic audits of top contracts', score: 2 },
      { label: 'System alerts for off-contract purchases', score: 3 },
      { label: 'Real-time compliance monitoring with reporting', score: 4 },
      { label: 'Automated compliance with savings capture analytics', score: 5 },
    ],
  },
  {
    id: 'financial-shrinkage',
    categoryId: 'financial',
    tier: 'comprehensive',
    weight: 0.9,
    personas: ['supply-chain', 'pharmacy', 'cfo'],
    question: 'How do you measure and manage shrinkage/waste?',
    options: [
      { label: 'No formal measurement', score: 1 },
      { label: 'Annual write-offs without root cause analysis', score: 2 },
      { label: 'Periodic audits with category-level tracking', score: 3 },
      { label: 'Real-time shrinkage tracking with alerts', score: 4 },
      { label: 'Proactive shrinkage prevention with AI-powered detection', score: 5 },
    ],
  },
  {
    id: 'financial-analytics',
    categoryId: 'financial',
    tier: 'standard',
    weight: 1.0,
    personas: ['supply-chain', 'cfo', 'it'],
    question: 'What analytics capabilities do you have for supply chain?',
    options: [
      { label: 'Basic reports only - limited analysis capability', score: 1 },
      { label: 'Standard reports with some ad-hoc analysis', score: 2 },
      { label: 'Dashboards with drill-down capabilities', score: 3 },
      { label: 'Advanced analytics with custom reporting', score: 4 },
      { label: 'Predictive analytics with ML-powered insights', score: 5 },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // INTEGRATION & TECHNOLOGY (6 questions)
  // ═══════════════════════════════════════════════════════════
  {
    id: 'integration-erp',
    categoryId: 'integration',
    tier: 'quick',
    weight: 1.1,
    personas: ['supply-chain', 'it', 'cfo'],
    question: 'How integrated is your supply chain with your ERP/financials?',
    options: [
      { label: 'Separate systems with manual data entry', score: 1 },
      { label: 'Batch file transfers (daily/weekly)', score: 2 },
      { label: 'Regular interfaces with some real-time', score: 3 },
      { label: 'Full bi-directional integration', score: 4 },
      { label: 'Real-time API integration with unified data model', score: 5 },
    ],
  },
  {
    id: 'integration-emr',
    categoryId: 'integration',
    tier: 'quick',
    weight: 1.2,
    personas: ['supply-chain', 'clinical', 'pharmacy', 'it'],
    question: 'How integrated is supply chain with your EMR (Epic/Cerner)?',
    options: [
      { label: 'No integration - completely separate systems', score: 1 },
      { label: 'Basic interfaces for charge capture only', score: 2 },
      { label: 'Bi-directional integration for key workflows', score: 3 },
      { label: 'Embedded supply chain within clinical workflows', score: 4 },
      { label: 'Full integration - supply chain runs as a tab in EMR', score: 5 },
    ],
  },
  {
    id: 'integration-systems',
    categoryId: 'integration',
    tier: 'standard',
    weight: 1.0,
    personas: ['supply-chain', 'it', 'cfo'],
    question: 'How many separate systems do you use for supply chain?',
    options: [
      { label: '10+ separate systems with limited integration', score: 1 },
      { label: '7-10 systems with some integration', score: 2 },
      { label: '4-6 systems with good integration', score: 3 },
      { label: '2-3 main systems tightly integrated', score: 4 },
      { label: 'Single platform for all supply chain functions', score: 5 },
    ],
  },
  {
    id: 'integration-api',
    categoryId: 'integration',
    tier: 'comprehensive',
    weight: 0.8,
    personas: ['it'],
    question: 'What is your integration architecture?',
    options: [
      { label: 'Mostly file-based (flat files, FTP)', score: 1 },
      { label: 'Mix of file and EDI', score: 2 },
      { label: 'EDI-based with some APIs', score: 3 },
      { label: 'API-first with EDI for trading partners', score: 4 },
      { label: 'Modern API architecture with event-driven integration', score: 5 },
    ],
  },
  {
    id: 'integration-realtime',
    categoryId: 'integration',
    tier: 'comprehensive',
    weight: 0.9,
    personas: ['supply-chain', 'it'],
    question: 'How real-time is your data flow between systems?',
    options: [
      { label: 'Batch only (daily or less frequent)', score: 1 },
      { label: 'Mostly batch with some near-real-time', score: 2 },
      { label: 'Mix of batch and real-time', score: 3 },
      { label: 'Mostly real-time with batch for high-volume', score: 4 },
      { label: 'Fully real-time with event-driven architecture', score: 5 },
    ],
  },
  {
    id: 'integration-sso',
    categoryId: 'integration',
    tier: 'standard',
    weight: 0.9,
    personas: ['supply-chain', 'clinical', 'it'],
    question: 'What is the user experience across supply chain systems?',
    options: [
      { label: 'Multiple logins, no SSO, different interfaces', score: 1 },
      { label: 'SSO but separate applications', score: 2 },
      { label: 'SSO with consistent look and feel', score: 3 },
      { label: 'Unified portal with embedded applications', score: 4 },
      { label: 'Single application - users never leave the platform', score: 5 },
    ],
  },
];

// Helper function to get questions for a specific assessment type
export function getQuestionsForType(type) {
  const tierOrder = { quick: 1, standard: 2, comprehensive: 3 };
  const targetTier = tierOrder[type] || 3;

  return assessmentQuestions.filter(q => {
    const questionTier = tierOrder[q.tier] || 3;
    return questionTier <= targetTier;
  });
}

// Helper function to get questions for a specific persona and assessment type
export function getQuestionsForPersona(personaId, type) {
  const tierOrder = { quick: 1, standard: 2, comprehensive: 3 };
  const targetTier = tierOrder[type] || 3;

  return assessmentQuestions.filter(q => {
    const questionTier = tierOrder[q.tier] || 3;
    const matchesTier = questionTier <= targetTier;
    const matchesPersona = !q.personas || q.personas.includes(personaId);
    return matchesTier && matchesPersona;
  });
}

// Get categories relevant for a persona
export function getCategoriesForPersona(personaId) {
  const relevantCategories = personaCategoryMap[personaId] || Object.keys(personaCategoryMap['supply-chain']);
  return questionCategories.filter(cat => relevantCategories.includes(cat.id));
}

// Helper function to get questions by category
export function getQuestionsByCategory(type) {
  const questions = getQuestionsForType(type);
  const grouped = {};

  questionCategories.forEach(cat => {
    grouped[cat.id] = questions.filter(q => q.categoryId === cat.id);
  });

  return grouped;
}

// Calculate weighted score for a category
export function calculateCategoryScore(answers, categoryId) {
  const categoryQuestions = assessmentQuestions.filter(q => q.categoryId === categoryId);
  const answeredQuestions = categoryQuestions.filter(q => answers[q.id] !== undefined);

  if (answeredQuestions.length === 0) return null;

  let weightedSum = 0;
  let totalWeight = 0;

  answeredQuestions.forEach(q => {
    const weight = q.weight || 1;
    weightedSum += (answers[q.id] || 0) * weight;
    totalWeight += weight;
  });

  return totalWeight > 0 ? weightedSum / totalWeight : 0;
}

// Calculate overall weighted score
export function calculateOverallScore(answers) {
  const categoryScores = questionCategories.map(cat => ({
    category: cat.id,
    score: calculateCategoryScore(answers, cat.id),
  })).filter(cs => cs.score !== null);

  if (categoryScores.length === 0) return 0;

  return categoryScores.reduce((sum, cs) => sum + cs.score, 0) / categoryScores.length;
}
