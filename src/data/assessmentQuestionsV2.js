// Assessment Questions V2 - Persona-Specific Tracks
// Each persona has their own assessment with questions framed from their perspective
// Supports quick (5-8 min), standard (10-12 min), and comprehensive (20 min) assessment modes

import { Warehouse, Building2, Truck, DollarSign, Plug, Package, Clock, Shield, Heart, Pill, FileCheck, Settings, BarChart3, Eye, TrendingUp, Wallet, AlertTriangle, Server, Database, Lock } from 'lucide-react';

export const personaAssessments = {
  // ═══════════════════════════════════════════════════════════════════════════
  // SUPPLY CHAIN VP (30 questions)
  // ═══════════════════════════════════════════════════════════════════════════
  'supply-chain': {
    id: 'supply-chain',
    name: 'Supply Chain VP Assessment',
    description: 'Comprehensive evaluation of supply chain operations, from warehouse to bedside delivery',
    categories: [
      { id: 'csc-warehouse', name: 'CSC/Warehouse Operations', icon: 'Warehouse' },
      { id: 'in-hospital', name: 'In-Hospital Distribution', icon: 'Building2' },
      { id: 'delivery', name: 'Delivery & Transportation', icon: 'Truck' },
      { id: 'financial', name: 'Financial Performance', icon: 'DollarSign' },
      { id: 'technology', name: 'Technology & Integration', icon: 'Plug' },
    ],
    questionCounts: { quick: 12, standard: 20, comprehensive: 30 },
    questions: [
      // ─────────────────────────────────────────────────────────────
      // QUICK TIER (12 questions)
      // ─────────────────────────────────────────────────────────────
      {
        id: 'SC-Q1',
        personaId: 'supply-chain',
        categoryId: 'csc-warehouse',
        proxyFor: ['Q1'],
        tier: 'quick',
        weight: 1.0,
        question: 'What level of warehouse automation do you have at your CSC/distribution center?',
        options: [
          { score: 1, label: 'Mostly manual picking and put-away with paper-based processes' },
          { score: 2, label: 'Basic barcode scanning with some RF devices' },
          { score: 3, label: 'Voice picking or light-directed picking in some areas' },
          { score: 4, label: 'Multiple automation technologies (VLM, carousels, conveyors)' },
          { score: 5, label: 'Fully integrated automation (AutoStore, robotics, real-time orchestration)' },
        ],
        tecsysValueHook: 'Tecsys orchestrates any mix of automation technologies through a single platform, maximizing ROI on existing investments while enabling future expansion.',
      },
      {
        id: 'SC-Q2',
        personaId: 'supply-chain',
        categoryId: 'csc-warehouse',
        proxyFor: ['Q2'],
        tier: 'quick',
        weight: 1.2,
        question: 'How do you handle surgical case cart picking?',
        options: [
          { score: 1, label: 'No centralized case picking - done at each hospital' },
          { score: 2, label: 'Some centralized picking but mostly manual with printed lists' },
          { score: 3, label: 'Centralized picking with barcode verification' },
          { score: 4, label: 'Centralized with voice/RF and preference card integration' },
          { score: 5, label: 'Fully automated case picking with real-time surgical schedule sync' },
        ],
        tecsysValueHook: 'Tecsys integrates directly with surgical scheduling systems to build case carts automatically, ensuring 99%+ pick accuracy and eliminating surgery delays.',
      },
      {
        id: 'SC-Q3',
        personaId: 'supply-chain',
        categoryId: 'csc-warehouse',
        proxyFor: ['Q3'],
        tier: 'quick',
        weight: 1.1,
        question: 'How sophisticated is your demand planning and forecasting?',
        options: [
          { score: 1, label: 'Reactive ordering based on stockouts or min/max levels' },
          { score: 2, label: 'Basic historical usage averaging' },
          { score: 3, label: 'Statistical forecasting with seasonal adjustments' },
          { score: 4, label: 'ML-powered forecasting with multiple demand signals' },
          { score: 5, label: 'Predictive analytics with procedure/patient-based demand sensing' },
        ],
        tecsysValueHook: 'Tecsys demand planning incorporates surgical schedules, census data, and historical patterns to reduce stockouts by 40% while cutting inventory investment.',
      },
      {
        id: 'SC-Q10',
        personaId: 'supply-chain',
        categoryId: 'in-hospital',
        proxyFor: ['Q9'],
        tier: 'quick',
        weight: 1.2,
        question: 'How do you manage PAR levels on nursing units?',
        options: [
          { score: 1, label: 'Manual counts with paper-based ordering' },
          { score: 2, label: 'Periodic counts with spreadsheet tracking' },
          { score: 3, label: 'Barcode scanning with automated reorder points' },
          { score: 4, label: 'RFID cabinets or panels with perpetual inventory' },
          { score: 5, label: 'AI-optimized PAR with demand-driven replenishment' },
        ],
        tecsysValueHook: 'Tecsys dynamically adjusts PAR levels based on actual consumption, reducing nursing supply costs by 15-20% while improving availability.',
      },
      {
        id: 'SC-Q11',
        personaId: 'supply-chain',
        categoryId: 'in-hospital',
        proxyFor: ['Q10'],
        tier: 'quick',
        weight: 1.1,
        question: 'How integrated is your surgical schedule with supply chain?',
        options: [
          { score: 1, label: 'No integration - supplies pulled day-of from general stock' },
          { score: 2, label: 'Manual case cart building from printed preference cards' },
          { score: 3, label: 'Electronic preference cards with manual picking' },
          { score: 4, label: 'Automated case cart building from surgical schedule' },
          { score: 5, label: 'Real-time schedule sync with inventory availability checks' },
        ],
        tecsysValueHook: 'Tecsys bi-directional EMR integration ensures case carts are built automatically when surgeries are scheduled, with real-time alerts for substitutions.',
      },
      {
        id: 'SC-Q12',
        personaId: 'supply-chain',
        categoryId: 'in-hospital',
        proxyFor: ['Q11'],
        tier: 'quick',
        weight: 1.0,
        question: 'How accurate is your charge capture for supplies?',
        options: [
          { score: 1, label: 'Significant missed charges - mostly manual reconciliation' },
          { score: 2, label: 'Some automation but frequent discrepancies' },
          { score: 3, label: 'Mostly automated with periodic audits' },
          { score: 4, label: 'Automated capture with exception-based review' },
          { score: 5, label: 'Real-time capture with EMR integration and 98%+ accuracy' },
        ],
        tecsysValueHook: 'Tecsys automated charge capture typically recovers $2-4M annually in previously missed charges through real-time EMR integration.',
      },
      {
        id: 'SC-Q19',
        personaId: 'supply-chain',
        categoryId: 'delivery',
        proxyFor: ['Q29'],
        tier: 'quick',
        weight: 1.0,
        question: 'How do you manage your fleet logistics?',
        options: [
          { score: 1, label: 'No formal fleet management - ad-hoc deliveries' },
          { score: 2, label: 'Basic scheduling with paper manifests' },
          { score: 3, label: 'TMS with route planning and driver scheduling' },
          { score: 4, label: 'Optimized routes with real-time tracking' },
          { score: 5, label: 'AI-optimized fleet with dynamic routing and load optimization' },
        ],
        tecsysValueHook: 'Tecsys fleet management reduces delivery costs by 20-30% through optimized routing and load consolidation across all facilities.',
      },
      {
        id: 'SC-Q20',
        personaId: 'supply-chain',
        categoryId: 'delivery',
        proxyFor: ['Q30'],
        tier: 'quick',
        weight: 1.0,
        question: 'What visibility do you have into goods in transit?',
        options: [
          { score: 1, label: 'No tracking - shipments are unknown until arrival' },
          { score: 2, label: 'Basic tracking via carrier websites' },
          { score: 3, label: 'Consolidated tracking in one system' },
          { score: 4, label: 'Real-time GPS tracking for all shipments' },
          { score: 5, label: 'Full visibility with ETA predictions and exception alerts' },
        ],
        tecsysValueHook: 'Tecsys provides end-to-end visibility from manufacturer to patient, with proactive alerts when shipments are at risk of delay.',
      },
      {
        id: 'SC-Q23',
        personaId: 'supply-chain',
        categoryId: 'financial',
        proxyFor: ['Q34'],
        tier: 'quick',
        weight: 1.1,
        question: 'How visible is your total supply chain spend?',
        options: [
          { score: 1, label: 'Limited visibility - fragmented across systems' },
          { score: 2, label: 'Monthly reports with manual consolidation' },
          { score: 3, label: 'Consolidated reporting with category breakdowns' },
          { score: 4, label: 'Real-time dashboards with drill-down capabilities' },
          { score: 5, label: 'Full visibility with predictive spend analytics' },
        ],
        tecsysValueHook: 'Tecsys provides real-time spend visibility across all categories and locations, identifying savings opportunities automatically.',
      },
      {
        id: 'SC-Q27',
        personaId: 'supply-chain',
        categoryId: 'technology',
        proxyFor: ['Q40'],
        tier: 'quick',
        weight: 1.1,
        question: 'How integrated is your supply chain with your ERP/financials?',
        options: [
          { score: 1, label: 'Separate systems with manual data entry' },
          { score: 2, label: 'Batch file transfers (daily/weekly)' },
          { score: 3, label: 'Regular interfaces with some real-time' },
          { score: 4, label: 'Full bi-directional integration' },
          { score: 5, label: 'Real-time API integration with unified data model' },
        ],
        tecsysValueHook: 'Tecsys pre-built connectors for Workday, Oracle, SAP, and Infor deliver integration in weeks, not months.',
      },
      {
        id: 'SC-Q28',
        personaId: 'supply-chain',
        categoryId: 'technology',
        proxyFor: ['Q41'],
        tier: 'quick',
        weight: 1.0,
        question: 'How integrated is supply chain with your EMR (Epic/Cerner)?',
        options: [
          { score: 1, label: 'No integration - completely separate systems' },
          { score: 2, label: 'Basic interfaces for charge capture only' },
          { score: 3, label: 'Bi-directional integration for key workflows' },
          { score: 4, label: 'Embedded supply chain within clinical workflows' },
          { score: 5, label: 'Full integration - supply chain runs as a tab in EMR' },
        ],
        tecsysValueHook: 'Tecsys is a certified Epic and Oracle Health partner with proven integrations at 100+ health systems.',
      },

      // ─────────────────────────────────────────────────────────────
      // STANDARD TIER (adds 8 more = 20 total)
      // ─────────────────────────────────────────────────────────────
      {
        id: 'SC-Q4',
        personaId: 'supply-chain',
        categoryId: 'csc-warehouse',
        proxyFor: ['Q4'],
        tier: 'standard',
        weight: 0.9,
        question: 'What percentage of pharmacy operations are centralized to your CSC?',
        options: [
          { score: 1, label: 'No centralized pharmacy operations - all at hospital level' },
          { score: 2, label: 'Less than 25% - only bulk purchasing centralized' },
          { score: 3, label: '25-50% - purchasing and some storage centralized' },
          { score: 4, label: '50-80% - purchasing, storage, repackaging centralized' },
          { score: 5, label: '80%+ - full centralization including compounding' },
        ],
        tecsysValueHook: 'Tecsys enables centralized pharmacy distribution that reduces drug costs by 10-15% through better purchasing leverage and reduced waste.',
      },
      {
        id: 'SC-Q5',
        personaId: 'supply-chain',
        categoryId: 'csc-warehouse',
        proxyFor: ['Q5'],
        tier: 'standard',
        weight: 0.9,
        question: 'Do you produce custom packs or kits at your CSC?',
        options: [
          { score: 1, label: 'No custom pack or kit capabilities' },
          { score: 2, label: 'Basic pre-made kits only (purchased, not assembled)' },
          { score: 3, label: 'Some custom pack assembly for high-volume procedures' },
          { score: 4, label: 'Custom packs with sterile/non-sterile capabilities' },
          { score: 5, label: 'Full custom pack program with procedure-specific optimization' },
        ],
        tecsysValueHook: 'Tecsys custom pack management reduces OR setup time by 30% and eliminates preference card discrepancies.',
      },
      {
        id: 'SC-Q6',
        personaId: 'supply-chain',
        categoryId: 'in-hospital',
        proxyFor: ['Q20'],
        tier: 'standard',
        weight: 1.1,
        question: 'How standardized are supply practices across your facilities?',
        options: [
          { score: 1, label: 'Each facility operates independently with different processes' },
          { score: 2, label: 'Some common policies but varied implementation' },
          { score: 3, label: 'Standardized processes in most areas' },
          { score: 4, label: 'Highly standardized with common systems' },
          { score: 5, label: 'Fully standardized - same process everywhere, any staff can work anywhere' },
        ],
        tecsysValueHook: 'Tecsys enables enterprise standardization while allowing local flexibility, reducing training costs and improving staff mobility.',
      },
      {
        id: 'SC-Q13',
        personaId: 'supply-chain',
        categoryId: 'in-hospital',
        proxyFor: ['Q12'],
        tier: 'standard',
        weight: 1.0,
        question: 'How do you track and manage product expiration?',
        options: [
          { score: 1, label: 'Manual checks - significant waste from expired products' },
          { score: 2, label: 'Periodic expiry audits with spreadsheet tracking' },
          { score: 3, label: 'System alerts for expiring products' },
          { score: 4, label: 'FEFO logic with automated redistribution suggestions' },
          { score: 5, label: 'Real-time expiry tracking with proactive transfers and minimal waste' },
        ],
        tecsysValueHook: 'Tecsys FEFO management and automated redistribution reduces expiration waste by 50-70%.',
      },
      {
        id: 'SC-Q14',
        personaId: 'supply-chain',
        categoryId: 'in-hospital',
        proxyFor: ['Q13'],
        tier: 'standard',
        weight: 1.0,
        question: 'How do you manage high-value specialty items in Cath Lab/IR?',
        options: [
          { score: 1, label: 'Manual tracking with periodic physical counts' },
          { score: 2, label: 'Spreadsheet tracking with lot/serial capture' },
          { score: 3, label: 'System-based tracking with barcode scanning' },
          { score: 4, label: 'RFID smart cabinets with automated tracking' },
          { score: 5, label: 'Real-time tracking with consignment management and usage analytics' },
        ],
        tecsysValueHook: 'Tecsys high-value tracking recovers $500K-2M annually in missed charges and reduces consignment carrying costs.',
      },
      {
        id: 'SC-Q18',
        personaId: 'supply-chain',
        categoryId: 'technology',
        proxyFor: ['Q42'],
        tier: 'standard',
        weight: 1.1,
        question: 'How many separate systems do you use for supply chain?',
        options: [
          { score: 1, label: '10+ separate systems with limited integration' },
          { score: 2, label: '7-10 systems with some integration' },
          { score: 3, label: '4-6 systems with good integration' },
          { score: 4, label: '2-3 main systems tightly integrated' },
          { score: 5, label: 'Single platform for all supply chain functions' },
        ],
        tecsysValueHook: 'Tecsys consolidates 8-12 point solutions into one unified platform, reducing IT overhead by 40% and eliminating data silos.',
      },
      {
        id: 'SC-Q21',
        personaId: 'supply-chain',
        categoryId: 'delivery',
        proxyFor: ['Q31'],
        tier: 'standard',
        weight: 0.8,
        question: 'Do you support home delivery for patients?',
        options: [
          { score: 1, label: 'No home delivery capabilities' },
          { score: 2, label: 'Limited - through third-party carriers only' },
          { score: 3, label: 'Some home delivery with basic tracking' },
          { score: 4, label: 'Integrated home delivery with patient notifications' },
          { score: 5, label: 'Full home care supply chain with real-time visibility' },
        ],
        tecsysValueHook: 'Tecsys home delivery enables hospital-at-home programs that reduce readmissions and improve patient satisfaction.',
      },
      {
        id: 'SC-Q24',
        personaId: 'supply-chain',
        categoryId: 'financial',
        proxyFor: ['Q36'],
        tier: 'standard',
        weight: 1.0,
        question: 'How well do you track inventory investment across the enterprise?',
        options: [
          { score: 1, label: 'No enterprise-wide inventory tracking' },
          { score: 2, label: 'Periodic physical counts with spreadsheet rollup' },
          { score: 3, label: 'System-based with monthly snapshots' },
          { score: 4, label: 'Real-time inventory visibility across all locations' },
          { score: 5, label: 'Optimized inventory with turns analysis and reduction targets' },
        ],
        tecsysValueHook: 'Tecsys enterprise inventory visibility typically identifies $5-15M in inventory reduction opportunities.',
      },
      {
        id: 'SC-Q25',
        personaId: 'supply-chain',
        categoryId: 'financial',
        proxyFor: ['Q39'],
        tier: 'standard',
        weight: 1.0,
        question: 'What analytics capabilities do you have for supply chain?',
        options: [
          { score: 1, label: 'Basic reports only - limited analysis capability' },
          { score: 2, label: 'Standard reports with some ad-hoc analysis' },
          { score: 3, label: 'Dashboards with drill-down capabilities' },
          { score: 4, label: 'Advanced analytics with custom reporting' },
          { score: 5, label: 'Predictive analytics with ML-powered insights' },
        ],
        tecsysValueHook: 'Tecsys analytics identifies cost reduction opportunities automatically, with AI-powered recommendations for optimization.',
      },

      // ─────────────────────────────────────────────────────────────
      // COMPREHENSIVE TIER (adds 10 more = 30 total)
      // ─────────────────────────────────────────────────────────────
      {
        id: 'SC-Q7',
        personaId: 'supply-chain',
        categoryId: 'csc-warehouse',
        proxyFor: ['Q6'],
        tier: 'comprehensive',
        weight: 0.8,
        question: 'How do you handle homecare/DME distribution?',
        options: [
          { score: 1, label: 'No homecare distribution capabilities' },
          { score: 2, label: 'Outsourced to third-party DME providers' },
          { score: 3, label: 'Basic in-house distribution with limited tracking' },
          { score: 4, label: 'Integrated homecare with patient-specific kitting' },
          { score: 5, label: 'Full hospital-at-home supply chain with real-time tracking' },
        ],
        tecsysValueHook: 'Tecsys homecare distribution enables hospital-at-home programs that reduce costs by 30% vs. inpatient care.',
      },
      {
        id: 'SC-Q8',
        personaId: 'supply-chain',
        categoryId: 'csc-warehouse',
        proxyFor: ['Q7'],
        tier: 'comprehensive',
        weight: 0.8,
        question: 'How do you manage temperature-controlled logistics?',
        options: [
          { score: 1, label: 'No formal cold chain management' },
          { score: 2, label: 'Basic refrigeration with manual temperature logs' },
          { score: 3, label: 'Monitored cold storage with alerts' },
          { score: 4, label: 'Full cold chain with validated packaging and monitoring' },
          { score: 5, label: 'Integrated cold chain with real-time IoT monitoring and compliance' },
        ],
        tecsysValueHook: 'Tecsys cold chain management prevents $100K+ annually in product losses and ensures regulatory compliance.',
      },
      {
        id: 'SC-Q9',
        personaId: 'supply-chain',
        categoryId: 'csc-warehouse',
        proxyFor: ['Q8'],
        tier: 'comprehensive',
        weight: 0.8,
        question: 'What automation technologies are deployed at your CSC?',
        options: [
          { score: 1, label: 'No automation - fully manual operations' },
          { score: 2, label: 'Single technology (e.g., barcode scanning only)' },
          { score: 3, label: '2-3 technologies (e.g., RF + voice picking)' },
          { score: 4, label: 'Multiple integrated technologies (VLM, ASRS, conveyors)' },
          { score: 5, label: 'Full automation suite with robotics and real-time optimization' },
        ],
        tecsysValueHook: 'Tecsys orchestrates any automation technology through unified control, maximizing throughput and labor efficiency.',
      },
      {
        id: 'SC-Q15',
        personaId: 'supply-chain',
        categoryId: 'in-hospital',
        proxyFor: ['Q15'],
        tier: 'comprehensive',
        weight: 0.9,
        question: 'What is your RFID adoption level across clinical areas?',
        options: [
          { score: 1, label: 'No RFID deployment' },
          { score: 2, label: 'Pilot in 1-2 areas' },
          { score: 3, label: 'Deployed in OR or Cath Lab only' },
          { score: 4, label: 'Deployed across multiple clinical areas' },
          { score: 5, label: 'Enterprise-wide RFID with full visibility' },
        ],
        tecsysValueHook: 'Tecsys RFID integration provides hands-free inventory tracking that saves 2-4 hours of nursing time per unit per day.',
      },
      {
        id: 'SC-Q16',
        personaId: 'supply-chain',
        categoryId: 'in-hospital',
        proxyFor: ['Q16'],
        tier: 'comprehensive',
        weight: 0.9,
        question: 'How do you manage consignment inventory?',
        options: [
          { score: 1, label: 'No formal consignment tracking' },
          { score: 2, label: 'Manual tracking with vendor reconciliation' },
          { score: 3, label: 'System tracking with periodic counts' },
          { score: 4, label: 'Automated tracking with vendor portal access' },
          { score: 5, label: 'Real-time consignment with automated replenishment' },
        ],
        tecsysValueHook: 'Tecsys consignment management improves vendor relationships while reducing carrying costs and ensuring accurate billing.',
      },
      {
        id: 'SC-Q17',
        personaId: 'supply-chain',
        categoryId: 'in-hospital',
        proxyFor: ['Q17'],
        tier: 'comprehensive',
        weight: 0.9,
        question: 'How do you track tissue and implants?',
        options: [
          { score: 1, label: 'Paper logs with manual documentation' },
          { score: 2, label: 'Spreadsheet tracking with periodic audits' },
          { score: 3, label: 'System-based with lot/serial capture' },
          { score: 4, label: 'Full chain of custody with expiry management' },
          { score: 5, label: 'Integrated tracking with recalls and patient linkage' },
        ],
        tecsysValueHook: 'Tecsys tissue tracking provides instant recall response and complete chain of custody documentation.',
      },
      {
        id: 'SC-Q22',
        personaId: 'supply-chain',
        categoryId: 'delivery',
        proxyFor: ['Q32'],
        tier: 'comprehensive',
        weight: 0.8,
        question: 'How optimized is your courier dispatch?',
        options: [
          { score: 1, label: 'Manual dispatch with phone/radio coordination' },
          { score: 2, label: 'Basic scheduling with fixed routes' },
          { score: 3, label: 'System-based dispatch with route optimization' },
          { score: 4, label: 'Dynamic dispatch with real-time adjustments' },
          { score: 5, label: 'AI-optimized dispatch with demand prediction' },
        ],
        tecsysValueHook: 'Tecsys courier optimization reduces same-day delivery costs by 25% while improving service levels.',
      },
      {
        id: 'SC-Q26',
        personaId: 'supply-chain',
        categoryId: 'financial',
        proxyFor: ['Q38'],
        tier: 'comprehensive',
        weight: 0.9,
        question: 'How do you measure and manage shrinkage/waste?',
        options: [
          { score: 1, label: 'No formal measurement' },
          { score: 2, label: 'Annual write-offs without root cause analysis' },
          { score: 3, label: 'Periodic audits with category-level tracking' },
          { score: 4, label: 'Real-time shrinkage tracking with alerts' },
          { score: 5, label: 'Proactive shrinkage prevention with AI-powered detection' },
        ],
        tecsysValueHook: 'Tecsys shrinkage analytics identifies root causes and reduces waste by 30-50%.',
      },
      {
        id: 'SC-Q29',
        personaId: 'supply-chain',
        categoryId: 'technology',
        proxyFor: ['Q43'],
        tier: 'comprehensive',
        weight: 0.8,
        question: 'What is your integration architecture?',
        options: [
          { score: 1, label: 'Mostly file-based (flat files, FTP)' },
          { score: 2, label: 'Mix of file and EDI' },
          { score: 3, label: 'EDI-based with some APIs' },
          { score: 4, label: 'API-first with EDI for trading partners' },
          { score: 5, label: 'Modern API architecture with event-driven integration' },
        ],
        tecsysValueHook: 'Tecsys modern API architecture enables real-time integration with any system, reducing integration costs by 50%.',
      },
      {
        id: 'SC-Q30',
        personaId: 'supply-chain',
        categoryId: 'financial',
        proxyFor: ['Q37'],
        tier: 'comprehensive',
        weight: 0.9,
        question: 'How do you monitor contract compliance?',
        options: [
          { score: 1, label: 'Manual review with limited visibility' },
          { score: 2, label: 'Periodic audits of top contracts' },
          { score: 3, label: 'System alerts for off-contract purchases' },
          { score: 4, label: 'Real-time compliance monitoring with reporting' },
          { score: 5, label: 'Automated compliance with savings capture analytics' },
        ],
        tecsysValueHook: 'Tecsys contract compliance monitoring captures $1-3M annually in missed savings opportunities.',
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // CLINICAL/CNO (18 questions)
  // ═══════════════════════════════════════════════════════════════════════════
  'clinical': {
    id: 'clinical',
    name: 'Clinical/CNO Assessment',
    description: 'Focus on supply availability, clinical workflow impact, and nursing efficiency',
    categories: [
      { id: 'supply-availability', name: 'Supply Availability & Reliability', icon: 'Package' },
      { id: 'clinical-workflow', name: 'Clinical Workflow Impact', icon: 'Clock' },
      { id: 'patient-safety', name: 'Patient Safety & Compliance', icon: 'Shield' },
      { id: 'nursing-satisfaction', name: 'Nursing Satisfaction & Efficiency', icon: 'Heart' },
    ],
    questionCounts: { quick: 8, standard: 12, comprehensive: 18 },
    questions: [
      // ─────────────────────────────────────────────────────────────
      // QUICK TIER (8 questions)
      // ─────────────────────────────────────────────────────────────
      {
        id: 'CN-Q1',
        personaId: 'clinical',
        categoryId: 'supply-availability',
        proxyFor: ['Q1', 'Q9'],
        tier: 'quick',
        weight: 1.2,
        question: 'How reliably are supplies available on nursing units when needed?',
        options: [
          { score: 1, label: 'Frequent stockouts requiring nurses to hunt for supplies daily' },
          { score: 2, label: 'Regular stockouts requiring workarounds several times per week' },
          { score: 3, label: 'Occasional stockouts but usually resolved within the shift' },
          { score: 4, label: 'Rare stockouts with proactive alerts before they occur' },
          { score: 5, label: 'Near-perfect availability - supplies always where expected' },
        ],
        tecsysValueHook: 'Tecsys demand-driven replenishment ensures 99%+ availability while reducing inventory levels by 20%.',
      },
      {
        id: 'CN-Q2',
        personaId: 'clinical',
        categoryId: 'supply-availability',
        proxyFor: ['Q2', 'Q10'],
        tier: 'quick',
        weight: 1.2,
        question: 'How often are procedure/surgery carts missing needed supplies?',
        options: [
          { score: 1, label: 'Frequently - missing items on most carts requiring staff to retrieve' },
          { score: 2, label: 'Regularly - missing items several times per week' },
          { score: 3, label: 'Occasionally - maybe once per week' },
          { score: 4, label: 'Rarely - exceptions are investigated and corrected' },
          { score: 5, label: 'Almost never - cart accuracy is 99%+' },
        ],
        tecsysValueHook: 'Tecsys surgical integration ensures 99%+ case cart accuracy, eliminating surgery delays and staff frustration.',
      },
      {
        id: 'CN-Q3',
        personaId: 'clinical',
        categoryId: 'supply-availability',
        proxyFor: ['Q12'],
        tier: 'quick',
        weight: 1.1,
        question: 'How often do you encounter expired products in clinical areas?',
        options: [
          { score: 1, label: 'Frequently - discovered during patient care' },
          { score: 2, label: 'Regularly - found during routine checks' },
          { score: 3, label: 'Occasionally - quarterly audits find some' },
          { score: 4, label: 'Rarely - proactive rotation prevents most' },
          { score: 5, label: 'Almost never - automated tracking prevents expiration' },
        ],
        tecsysValueHook: 'Tecsys FEFO management and expiration alerts reduce clinical area waste by 70%.',
      },
      {
        id: 'CN-Q7',
        personaId: 'clinical',
        categoryId: 'clinical-workflow',
        proxyFor: ['Q19'],
        tier: 'quick',
        weight: 1.2,
        question: 'How much time do nurses spend on supply-related activities per shift?',
        options: [
          { score: 1, label: 'Significant time (>20% of shift) - major burden' },
          { score: 2, label: 'Substantial time (15-20% of shift)' },
          { score: 3, label: 'Moderate time (10-15% of shift)' },
          { score: 4, label: 'Minimal time (5-10% of shift)' },
          { score: 5, label: 'Almost none (<5% - supply chain handles it)' },
        ],
        tecsysValueHook: 'Tecsys automation returns 45-90 minutes per nurse per shift to direct patient care.',
      },
      {
        id: 'CN-Q8',
        personaId: 'clinical',
        categoryId: 'clinical-workflow',
        proxyFor: ['Q11'],
        tier: 'quick',
        weight: 1.0,
        question: 'How accurate is supply charge capture in clinical areas?',
        options: [
          { score: 1, label: 'Major gaps - significant revenue leakage' },
          { score: 2, label: 'Frequent discrepancies requiring reconciliation' },
          { score: 3, label: 'Mostly captured but some missed charges' },
          { score: 4, label: 'Well captured with exception-based review' },
          { score: 5, label: 'Automated capture with 98%+ accuracy' },
        ],
        tecsysValueHook: 'Tecsys automated charge capture recovers $2-4M annually in missed charges without adding clinical burden.',
      },
      {
        id: 'CN-Q9',
        personaId: 'clinical',
        categoryId: 'clinical-workflow',
        proxyFor: ['Q18'],
        tier: 'quick',
        weight: 1.2,
        question: 'How often are procedures/surgeries delayed or cancelled due to supply issues?',
        options: [
          { score: 1, label: 'Frequently (>5% of cases)' },
          { score: 2, label: 'Regularly (3-5% of cases)' },
          { score: 3, label: 'Occasionally (1-3% of cases)' },
          { score: 4, label: 'Rarely (<1% of cases)' },
          { score: 5, label: 'Virtually never - supply is never the cause' },
        ],
        tecsysValueHook: 'Tecsys surgical integration eliminates supply-related surgery delays, improving OR utilization and patient experience.',
      },
      {
        id: 'CN-Q14',
        personaId: 'clinical',
        categoryId: 'nursing-satisfaction',
        proxyFor: ['NEW'],
        tier: 'quick',
        weight: 1.1,
        question: 'How do supply issues impact staff satisfaction and retention?',
        options: [
          { score: 1, label: 'Major factor in staff complaints and turnover' },
          { score: 2, label: 'Frequent source of frustration affecting morale' },
          { score: 3, label: 'Occasional frustration but manageable' },
          { score: 4, label: 'Rarely a source of complaints' },
          { score: 5, label: 'Not a factor - staff confidence in supply availability' },
        ],
        tecsysValueHook: 'Tecsys reliability builds staff confidence and contributes to retention by eliminating supply-related frustration.',
      },
      {
        id: 'CN-Q10',
        personaId: 'clinical',
        categoryId: 'patient-safety',
        proxyFor: ['Q17'],
        tier: 'quick',
        weight: 1.0,
        question: 'How quickly can you respond to a product recall?',
        options: [
          { score: 1, label: 'Days to weeks - manual search required' },
          { score: 2, label: 'Within 24-48 hours with significant effort' },
          { score: 3, label: 'Within 24 hours using system reports' },
          { score: 4, label: 'Within hours with automated location tracking' },
          { score: 5, label: 'Immediate - real-time alerts with patient linkage' },
        ],
        tecsysValueHook: 'Tecsys instant recall response identifies affected products and patients within minutes, not days.',
      },

      // ─────────────────────────────────────────────────────────────
      // STANDARD TIER (adds 4 more = 12 total)
      // ─────────────────────────────────────────────────────────────
      {
        id: 'CN-Q4',
        personaId: 'clinical',
        categoryId: 'supply-availability',
        proxyFor: ['Q29', 'Q30'],
        tier: 'standard',
        weight: 1.0,
        question: 'How reliable are urgent/stat supply requests?',
        options: [
          { score: 1, label: 'Unreliable - frequent failures requiring backup plans' },
          { score: 2, label: 'Inconsistent - sometimes arrive late or incomplete' },
          { score: 3, label: 'Usually reliable with occasional delays' },
          { score: 4, label: 'Reliable with tracking and communication' },
          { score: 5, label: 'Highly reliable with guaranteed delivery times' },
        ],
        tecsysValueHook: 'Tecsys priority routing ensures urgent requests are fulfilled within guaranteed timeframes.',
      },
      {
        id: 'CN-Q5',
        personaId: 'clinical',
        categoryId: 'supply-availability',
        proxyFor: ['Q20'],
        tier: 'standard',
        weight: 1.0,
        question: 'How consistent are supply processes across different units/facilities?',
        options: [
          { score: 1, label: 'Completely different - staff struggle when floating' },
          { score: 2, label: 'Mostly different with some common elements' },
          { score: 3, label: 'Similar but variations exist' },
          { score: 4, label: 'Highly standardized with minor variations' },
          { score: 5, label: 'Fully standardized - staff can work anywhere easily' },
        ],
        tecsysValueHook: 'Tecsys enables standardized processes across all facilities, improving float staff efficiency and reducing training.',
      },
      {
        id: 'CN-Q6',
        personaId: 'clinical',
        categoryId: 'supply-availability',
        proxyFor: ['Q14'],
        tier: 'standard',
        weight: 0.9,
        question: 'How well organized are supply storage areas on nursing units?',
        options: [
          { score: 1, label: 'Disorganized - difficult to find supplies' },
          { score: 2, label: 'Basic organization but inconsistent' },
          { score: 3, label: 'Well organized with labeled locations' },
          { score: 4, label: 'Optimized layout based on usage patterns' },
          { score: 5, label: 'Smart storage with visual management and easy location' },
        ],
        tecsysValueHook: 'Tecsys slotting optimization reduces nursing search time by 50%.',
      },
      {
        id: 'CN-Q11',
        personaId: 'clinical',
        categoryId: 'patient-safety',
        proxyFor: ['Q13'],
        tier: 'standard',
        weight: 1.1,
        question: 'How well do you track high-value implants and devices?',
        options: [
          { score: 1, label: 'Paper logs - patient linkage difficult to trace' },
          { score: 2, label: 'Basic tracking with manual documentation' },
          { score: 3, label: 'System tracking with lot/serial capture' },
          { score: 4, label: 'Full tracking with automated patient linkage' },
          { score: 5, label: 'Complete visibility with UDI compliance and instant recall' },
        ],
        tecsysValueHook: 'Tecsys UDI tracking ensures complete device-to-patient linkage for safety and compliance.',
      },
      {
        id: 'CN-Q15',
        personaId: 'clinical',
        categoryId: 'nursing-satisfaction',
        proxyFor: ['NEW'],
        tier: 'standard',
        weight: 1.0,
        question: 'How often do staff develop workarounds for supply system limitations?',
        options: [
          { score: 1, label: 'Constantly - shadow inventory, personal stashes common' },
          { score: 2, label: 'Frequently - many unofficial workarounds exist' },
          { score: 3, label: 'Sometimes - a few workarounds for specific situations' },
          { score: 4, label: 'Rarely - systems support most workflows' },
          { score: 5, label: 'Almost never - systems fully support clinical needs' },
        ],
        tecsysValueHook: 'Tecsys clinician-friendly design eliminates the need for workarounds and shadow inventory.',
      },

      // ─────────────────────────────────────────────────────────────
      // COMPREHENSIVE TIER (adds 6 more = 18 total)
      // ─────────────────────────────────────────────────────────────
      {
        id: 'CN-Q12',
        personaId: 'clinical',
        categoryId: 'patient-safety',
        proxyFor: ['Q15'],
        tier: 'comprehensive',
        weight: 0.9,
        question: 'What technology do you use for supply tracking in clinical areas?',
        options: [
          { score: 1, label: 'Manual/paper-based only' },
          { score: 2, label: 'Basic barcode scanning' },
          { score: 3, label: 'Barcode with some automated cabinets' },
          { score: 4, label: 'RFID in some areas with smart cabinets' },
          { score: 5, label: 'Enterprise RFID/smart technology with hands-free tracking' },
        ],
        tecsysValueHook: 'Tecsys integrates with any tracking technology - RFID, cabinets, scales - for optimal visibility.',
      },
      {
        id: 'CN-Q13',
        personaId: 'clinical',
        categoryId: 'patient-safety',
        proxyFor: ['Q24'],
        tier: 'comprehensive',
        weight: 1.0,
        question: 'How well do you track controlled substances in clinical areas?',
        options: [
          { score: 1, label: 'Paper logs and manual counts' },
          { score: 2, label: 'ADM tracking with periodic reconciliation' },
          { score: 3, label: 'System tracking with diversion alerts' },
          { score: 4, label: 'Full chain of custody with witness verification' },
          { score: 5, label: 'AI-powered monitoring with proactive diversion detection' },
        ],
        tecsysValueHook: 'Tecsys controlled substance tracking ensures compliance while protecting staff and patients.',
      },
      {
        id: 'CN-Q16',
        personaId: 'clinical',
        categoryId: 'patient-safety',
        proxyFor: ['NEW'],
        tier: 'comprehensive',
        weight: 1.2,
        question: 'Has a supply-related issue ever directly impacted patient care or outcomes?',
        options: [
          { score: 1, label: 'Yes, significant incidents have occurred' },
          { score: 2, label: 'Yes, minor incidents with near-misses' },
          { score: 3, label: 'Rare near-misses, no actual incidents' },
          { score: 4, label: 'No incidents, good safety margin exists' },
          { score: 5, label: 'Never - robust systems prevent any possibility' },
        ],
        tecsysValueHook: 'Tecsys built-in safety checks and availability guarantee eliminate supply-related patient safety risks.',
      },
      {
        id: 'CN-Q17',
        personaId: 'clinical',
        categoryId: 'nursing-satisfaction',
        proxyFor: ['NEW'],
        tier: 'comprehensive',
        weight: 1.0,
        question: 'How reliable is supply availability during nights and weekends?',
        options: [
          { score: 1, label: 'Major problems - limited access, stockouts common' },
          { score: 2, label: 'Reduced availability requiring advance planning' },
          { score: 3, label: 'Adequate but less reliable than day shift' },
          { score: 4, label: 'Good availability with on-call support' },
          { score: 5, label: 'Same availability 24/7 - no difference' },
        ],
        tecsysValueHook: 'Tecsys ensures consistent supply availability 24/7 without requiring additional staff coverage.',
      },
      {
        id: 'CN-Q18',
        personaId: 'clinical',
        categoryId: 'nursing-satisfaction',
        proxyFor: ['NEW'],
        tier: 'comprehensive',
        weight: 0.9,
        question: 'How well are supply changes/substitutions communicated to clinical staff?',
        options: [
          { score: 1, label: 'Poorly - often discover changes during patient care' },
          { score: 2, label: 'Inconsistent - sometimes notified, sometimes not' },
          { score: 3, label: 'Usually notified but timing varies' },
          { score: 4, label: 'Well communicated with adequate lead time' },
          { score: 5, label: 'Proactive communication with training when needed' },
        ],
        tecsysValueHook: 'Tecsys change management ensures clinical staff are informed before substitutions affect patient care.',
      },
      {
        id: 'CN-Q19',
        personaId: 'clinical',
        categoryId: 'clinical-workflow',
        proxyFor: ['NEW'],
        tier: 'comprehensive',
        weight: 1.1,
        question: 'How well does your supply system integrate with clinical workflows in the EMR?',
        options: [
          { score: 1, label: 'Not integrated - separate systems entirely' },
          { score: 2, label: 'Basic integration - some manual steps required' },
          { score: 3, label: 'Moderate integration - most workflows connected' },
          { score: 4, label: 'Good integration - embedded in clinical context' },
          { score: 5, label: 'Seamless - supply actions occur within clinical workflow' },
        ],
        tecsysValueHook: 'Tecsys EMR integration embeds supply workflows directly in Epic/Cerner, eliminating context switching.',
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // PHARMACY (18 questions)
  // ═══════════════════════════════════════════════════════════════════════════
  'pharmacy': {
    id: 'pharmacy',
    name: 'Pharmacy Assessment',
    description: 'Evaluation of pharmacy supply chain, regulatory compliance, and operational efficiency',
    categories: [
      { id: 'pharmacy-supply', name: 'Pharmacy Supply Chain', icon: 'Pill' },
      { id: 'regulatory', name: 'Regulatory Compliance', icon: 'FileCheck' },
      { id: 'operations', name: 'Operational Efficiency', icon: 'Settings' },
      { id: 'analytics', name: 'Analytics & Visibility', icon: 'BarChart3' },
    ],
    questionCounts: { quick: 8, standard: 13, comprehensive: 18 },
    questions: [
      // ─────────────────────────────────────────────────────────────
      // QUICK TIER (8 questions)
      // ─────────────────────────────────────────────────────────────
      {
        id: 'PH-Q1',
        personaId: 'pharmacy',
        categoryId: 'pharmacy-supply',
        proxyFor: ['Q4', 'Q1'],
        tier: 'quick',
        weight: 1.1,
        question: 'How well integrated is your pharmacy supply chain with overall distribution?',
        options: [
          { score: 1, label: 'Completely separate - pharmacy manages own purchasing and inventory' },
          { score: 2, label: 'Minimal integration - bulk purchasing only' },
          { score: 3, label: 'Some integration - shared warehouse with separate management' },
          { score: 4, label: 'Well integrated - centralized purchasing and distribution' },
          { score: 5, label: 'Fully unified - single platform for all supply chain functions' },
        ],
        tecsysValueHook: 'Tecsys unified platform manages med/surg and pharmacy in one system, eliminating silos and reducing costs.',
      },
      {
        id: 'PH-Q2',
        personaId: 'pharmacy',
        categoryId: 'pharmacy-supply',
        proxyFor: ['Q23'],
        tier: 'quick',
        weight: 1.1,
        question: 'How do you manage ADM (automated dispensing machine) replenishment?',
        options: [
          { score: 1, label: 'Manual replenishment based on cabinet alerts' },
          { score: 2, label: 'Scheduled replenishment runs with paper lists' },
          { score: 3, label: 'System-generated replenishment with barcode verification' },
          { score: 4, label: 'Optimized replenishment across all ADM vendors' },
          { score: 5, label: 'Predictive replenishment with demand-based optimization' },
        ],
        tecsysValueHook: 'Tecsys ADM optimization reduces pharmacy labor by 20% while improving medication availability.',
      },
      {
        id: 'PH-Q3',
        personaId: 'pharmacy',
        categoryId: 'pharmacy-supply',
        proxyFor: ['Q28'],
        tier: 'quick',
        weight: 1.1,
        question: 'How do you manage drug shortages?',
        options: [
          { score: 1, label: 'Reactive - find out when we run out' },
          { score: 2, label: 'Monitor ASHP/FDA alerts manually' },
          { score: 3, label: 'System alerts for items on shortage lists' },
          { score: 4, label: 'Proactive management with alternative sourcing' },
          { score: 5, label: 'Predictive shortage intelligence with automated substitution' },
        ],
        tecsysValueHook: 'Tecsys shortage intelligence provides weeks of advance notice with automated substitution protocols.',
      },
      {
        id: 'PH-Q8',
        personaId: 'pharmacy',
        categoryId: 'regulatory',
        proxyFor: ['Q21'],
        tier: 'quick',
        weight: 1.2,
        question: 'How do you manage your 340B program?',
        options: [
          { score: 1, label: 'No 340B program or manual tracking only' },
          { score: 2, label: 'Basic split-billing with spreadsheet reconciliation' },
          { score: 3, label: 'Third-party 340B software with periodic audits' },
          { score: 4, label: 'Integrated 340B with GPO accumulator tracking' },
          { score: 5, label: 'Optimized 340B with real-time compliance and maximum capture' },
        ],
        tecsysValueHook: 'Tecsys 340B integration maximizes program savings while ensuring audit-ready compliance.',
      },
      {
        id: 'PH-Q9',
        personaId: 'pharmacy',
        categoryId: 'regulatory',
        proxyFor: ['Q22'],
        tier: 'quick',
        weight: 1.2,
        question: 'What is your DSCSA compliance level?',
        options: [
          { score: 1, label: 'Manual lot tracking with paper documentation' },
          { score: 2, label: 'Basic serialization capture at receiving' },
          { score: 3, label: 'System-based with T2/T3 compliance' },
          { score: 4, label: 'Full EPCIS integration with trading partners' },
          { score: 5, label: 'Complete track-and-trace with proactive recall management' },
        ],
        tecsysValueHook: 'Tecsys DSCSA compliance is built-in, not bolted-on, ensuring audit-ready serialization tracking.',
      },
      {
        id: 'PH-Q10',
        personaId: 'pharmacy',
        categoryId: 'regulatory',
        proxyFor: ['Q24'],
        tier: 'quick',
        weight: 1.1,
        question: 'How do you track controlled substances?',
        options: [
          { score: 1, label: 'Paper logs and manual counts' },
          { score: 2, label: 'ADM tracking only with periodic reconciliation' },
          { score: 3, label: 'System tracking with diversion alerts' },
          { score: 4, label: 'Full chain of custody with witness verification' },
          { score: 5, label: 'AI-powered monitoring with proactive diversion detection' },
        ],
        tecsysValueHook: 'Tecsys controlled substance tracking ensures DEA compliance while protecting against diversion.',
      },
      {
        id: 'PH-Q14',
        personaId: 'pharmacy',
        categoryId: 'analytics',
        proxyFor: ['Q34'],
        tier: 'quick',
        weight: 1.0,
        question: 'How visible is your pharmacy spend across the enterprise?',
        options: [
          { score: 1, label: 'Limited visibility - fragmented across systems' },
          { score: 2, label: 'Monthly reports with manual consolidation' },
          { score: 3, label: 'Consolidated reporting with category breakdowns' },
          { score: 4, label: 'Real-time dashboards with drill-down capabilities' },
          { score: 5, label: 'Full visibility with predictive spend analytics' },
        ],
        tecsysValueHook: 'Tecsys pharmacy analytics identifies savings opportunities and tracks 340B performance in real-time.',
      },
      {
        id: 'PH-Q4',
        personaId: 'pharmacy',
        categoryId: 'pharmacy-supply',
        proxyFor: ['NEW'],
        tier: 'quick',
        weight: 1.0,
        question: 'How well can you see pharmacy inventory across all locations?',
        options: [
          { score: 1, label: 'Limited - each location tracked separately' },
          { score: 2, label: 'Periodic snapshots consolidated manually' },
          { score: 3, label: 'System-based visibility with daily updates' },
          { score: 4, label: 'Real-time visibility across most locations' },
          { score: 5, label: 'Complete real-time visibility including ADMs and satellites' },
        ],
        tecsysValueHook: 'Tecsys provides real-time pharmacy inventory visibility across all locations including ADMs.',
      },

      // ─────────────────────────────────────────────────────────────
      // STANDARD TIER (adds 5 more = 13 total)
      // ─────────────────────────────────────────────────────────────
      {
        id: 'PH-Q11',
        personaId: 'pharmacy',
        categoryId: 'operations',
        proxyFor: ['Q19'],
        tier: 'standard',
        weight: 1.1,
        question: 'How much pharmacy technician time is spent on supply-related activities?',
        options: [
          { score: 1, label: 'Significant time (>30%) on counting, ordering, stocking' },
          { score: 2, label: 'Substantial time (20-30%) on supply tasks' },
          { score: 3, label: 'Moderate time (10-20%) on supply activities' },
          { score: 4, label: 'Minimal time (5-10%) - mostly automated' },
          { score: 5, label: 'Almost none (<5%) - fully optimized workflows' },
        ],
        tecsysValueHook: 'Tecsys automation reduces pharmacy technician supply activities by 50%, freeing capacity for clinical programs.',
      },
      {
        id: 'PH-Q12',
        personaId: 'pharmacy',
        categoryId: 'operations',
        proxyFor: ['NEW'],
        tier: 'standard',
        weight: 0.9,
        question: 'How do you manage wholesaler relationships and purchasing?',
        options: [
          { score: 1, label: 'Manual ordering with limited compliance tracking' },
          { score: 2, label: 'System ordering with basic compliance reports' },
          { score: 3, label: 'Optimized ordering with contract compliance' },
          { score: 4, label: 'Multi-source optimization with automated switching' },
          { score: 5, label: 'AI-powered purchasing optimization across all sources' },
        ],
        tecsysValueHook: 'Tecsys purchasing optimization maximizes contract compliance and identifies secondary source savings.',
      },
      {
        id: 'PH-Q13',
        personaId: 'pharmacy',
        categoryId: 'operations',
        proxyFor: ['Q38'],
        tier: 'standard',
        weight: 1.0,
        question: 'How do you manage pharmacy waste and expiration?',
        options: [
          { score: 1, label: 'Significant waste - manual checks only' },
          { score: 2, label: 'Periodic audits with some tracking' },
          { score: 3, label: 'System alerts for expiring medications' },
          { score: 4, label: 'FEFO logic with automated redistribution' },
          { score: 5, label: 'Proactive management with minimal waste' },
        ],
        tecsysValueHook: 'Tecsys FEFO management and redistribution reduces pharmacy waste by 40-60%.',
      },
      {
        id: 'PH-Q15',
        personaId: 'pharmacy',
        categoryId: 'analytics',
        proxyFor: ['NEW'],
        tier: 'standard',
        weight: 1.0,
        question: 'How well can you analyze 340B program performance?',
        options: [
          { score: 1, label: 'Limited - basic purchase reports only' },
          { score: 2, label: 'Periodic reports on savings' },
          { score: 3, label: 'Regular analytics on capture rates' },
          { score: 4, label: 'Detailed analytics with opportunity identification' },
          { score: 5, label: 'Comprehensive analytics with optimization recommendations' },
        ],
        tecsysValueHook: 'Tecsys 340B analytics identifies missed capture opportunities worth $500K-2M annually.',
      },
      {
        id: 'PH-Q5',
        personaId: 'pharmacy',
        categoryId: 'pharmacy-supply',
        proxyFor: ['Q26'],
        tier: 'standard',
        weight: 0.9,
        question: 'What are your compounding/repackaging capabilities?',
        options: [
          { score: 1, label: 'No in-house compounding' },
          { score: 2, label: 'Basic non-sterile compounding only' },
          { score: 3, label: 'Sterile and non-sterile with manual documentation' },
          { score: 4, label: 'Full capabilities with USP compliance tracking' },
          { score: 5, label: 'Centralized compounding with automation and full traceability' },
        ],
        tecsysValueHook: 'Tecsys compounding management ensures USP compliance while optimizing production efficiency.',
      },

      // ─────────────────────────────────────────────────────────────
      // COMPREHENSIVE TIER (adds 5 more = 18 total)
      // ─────────────────────────────────────────────────────────────
      {
        id: 'PH-Q6',
        personaId: 'pharmacy',
        categoryId: 'pharmacy-supply',
        proxyFor: ['Q27'],
        tier: 'comprehensive',
        weight: 0.8,
        question: 'How integrated is your specialty pharmacy?',
        options: [
          { score: 1, label: 'No specialty pharmacy or fully outsourced' },
          { score: 2, label: 'Separate specialty pharmacy with limited integration' },
          { score: 3, label: 'Some integration with main pharmacy systems' },
          { score: 4, label: 'Integrated specialty pharmacy with shared inventory' },
          { score: 5, label: 'Fully integrated specialty, retail, mail-order on one platform' },
        ],
        tecsysValueHook: 'Tecsys unified pharmacy platform supports specialty, retail, and mail-order from one system.',
      },
      {
        id: 'PH-Q7',
        personaId: 'pharmacy',
        categoryId: 'pharmacy-supply',
        proxyFor: ['Q25'],
        tier: 'comprehensive',
        weight: 0.9,
        question: 'How do you handle NDC complexity (many-to-one relationships)?',
        options: [
          { score: 1, label: 'Manual mapping with frequent errors' },
          { score: 2, label: 'Spreadsheet-based NDC crosswalks' },
          { score: 3, label: 'System-based with periodic updates' },
          { score: 4, label: 'Automated NDC management with substitution rules' },
          { score: 5, label: 'Real-time NDC intelligence with pricing optimization' },
        ],
        tecsysValueHook: 'Tecsys NDC management handles complexity automatically, ensuring accurate billing and compliance.',
      },
      {
        id: 'PH-Q16',
        personaId: 'pharmacy',
        categoryId: 'analytics',
        proxyFor: ['NEW'],
        tier: 'comprehensive',
        weight: 0.9,
        question: 'How well do you track formulary compliance?',
        options: [
          { score: 1, label: 'Limited - manual review only' },
          { score: 2, label: 'Basic reports on formulary adherence' },
          { score: 3, label: 'System tracking with alerts for non-formulary' },
          { score: 4, label: 'Real-time compliance with exception management' },
          { score: 5, label: 'Proactive compliance with optimization analytics' },
        ],
        tecsysValueHook: 'Tecsys formulary management ensures compliance while identifying standardization opportunities.',
      },
      {
        id: 'PH-Q17',
        personaId: 'pharmacy',
        categoryId: 'analytics',
        proxyFor: ['Q40'],
        tier: 'comprehensive',
        weight: 0.9,
        question: 'How integrated is pharmacy with your ERP/financials?',
        options: [
          { score: 1, label: 'Separate systems with manual data entry' },
          { score: 2, label: 'Batch file transfers (daily/weekly)' },
          { score: 3, label: 'Regular interfaces with some real-time' },
          { score: 4, label: 'Full bi-directional integration' },
          { score: 5, label: 'Real-time API integration with unified data model' },
        ],
        tecsysValueHook: 'Tecsys pre-built ERP connectors ensure accurate financial reporting for pharmacy operations.',
      },
      {
        id: 'PH-Q18',
        personaId: 'pharmacy',
        categoryId: 'analytics',
        proxyFor: ['Q41'],
        tier: 'comprehensive',
        weight: 0.9,
        question: 'How integrated is pharmacy supply chain with your EMR?',
        options: [
          { score: 1, label: 'No integration - completely separate systems' },
          { score: 2, label: 'Basic interfaces for ordering only' },
          { score: 3, label: 'Bi-directional integration for key workflows' },
          { score: 4, label: 'Embedded pharmacy supply within clinical workflows' },
          { score: 5, label: 'Full integration - pharmacy supply runs within EMR' },
        ],
        tecsysValueHook: 'Tecsys EMR integration streamlines pharmacy workflows and improves medication management.',
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // CFO (16 questions)
  // ═══════════════════════════════════════════════════════════════════════════
  'cfo': {
    id: 'cfo',
    name: 'CFO Assessment',
    description: 'Focus on financial visibility, revenue integrity, and supply chain investment',
    categories: [
      { id: 'spend-visibility', name: 'Spend Visibility & Control', icon: 'Eye' },
      { id: 'revenue', name: 'Revenue Integrity', icon: 'TrendingUp' },
      { id: 'investment', name: 'Investment & Working Capital', icon: 'Wallet' },
      { id: 'risk', name: 'Financial Risk & Compliance', icon: 'AlertTriangle' },
    ],
    questionCounts: { quick: 8, standard: 12, comprehensive: 16 },
    questions: [
      // ─────────────────────────────────────────────────────────────
      // QUICK TIER (8 questions)
      // ─────────────────────────────────────────────────────────────
      {
        id: 'CF-Q1',
        personaId: 'cfo',
        categoryId: 'spend-visibility',
        proxyFor: ['Q34'],
        tier: 'quick',
        weight: 1.2,
        question: 'How visible is your total supply chain spend?',
        options: [
          { score: 1, label: 'Limited visibility - fragmented across multiple systems and departments' },
          { score: 2, label: 'Monthly reports with manual consolidation from various sources' },
          { score: 3, label: 'Consolidated reporting with category and facility breakdowns' },
          { score: 4, label: 'Real-time dashboards with drill-down to transaction level' },
          { score: 5, label: 'Full visibility with predictive spend analytics and variance alerts' },
        ],
        tecsysValueHook: 'Tecsys provides single-source-of-truth spend visibility, identifying $3-8M in annual savings opportunities.',
      },
      {
        id: 'CF-Q2',
        personaId: 'cfo',
        categoryId: 'spend-visibility',
        proxyFor: ['Q37'],
        tier: 'quick',
        weight: 1.1,
        question: 'How well do you track contract/GPO compliance?',
        options: [
          { score: 1, label: 'Manual review with limited visibility into compliance' },
          { score: 2, label: 'Periodic audits of top contracts only' },
          { score: 3, label: 'System alerts for significant off-contract purchases' },
          { score: 4, label: 'Real-time compliance monitoring with detailed reporting' },
          { score: 5, label: 'Automated compliance with savings capture analytics' },
        ],
        tecsysValueHook: 'Tecsys contract compliance tracking captures $1-3M annually in missed tier savings.',
      },
      {
        id: 'CF-Q3',
        personaId: 'cfo',
        categoryId: 'spend-visibility',
        proxyFor: ['NEW'],
        tier: 'quick',
        weight: 1.1,
        question: 'Can you track supply cost per adjusted patient day/discharge?',
        options: [
          { score: 1, label: 'No - cannot calculate this metric' },
          { score: 2, label: 'Rough estimates using aggregate data' },
          { score: 3, label: 'Monthly calculations with some manual steps' },
          { score: 4, label: 'Automated calculation with facility-level detail' },
          { score: 5, label: 'Real-time tracking with trending and benchmarking' },
        ],
        tecsysValueHook: 'Tecsys cost-per-case analytics enables physician engagement in supply cost reduction.',
      },
      {
        id: 'CF-Q5',
        personaId: 'cfo',
        categoryId: 'revenue',
        proxyFor: ['Q11'],
        tier: 'quick',
        weight: 1.2,
        question: 'How confident are you in charge capture for supplies and implants?',
        options: [
          { score: 1, label: 'Significant leakage - estimate 10%+ of charges missed' },
          { score: 2, label: 'Known gaps - estimate 5-10% missed charges' },
          { score: 3, label: 'Reasonable capture - estimate 2-5% missed' },
          { score: 4, label: 'Strong capture with regular audits - <2% missed' },
          { score: 5, label: 'Near-complete capture - automated with 98%+ accuracy' },
        ],
        tecsysValueHook: 'Tecsys automated charge capture typically recovers $2-5M annually in previously missed charges.',
      },
      {
        id: 'CF-Q6',
        personaId: 'cfo',
        categoryId: 'revenue',
        proxyFor: ['Q35'],
        tier: 'quick',
        weight: 1.1,
        question: 'How accurate is your case costing for procedures?',
        options: [
          { score: 1, label: 'No case costing - use historical averages' },
          { score: 2, label: 'Manual case costing with significant gaps' },
          { score: 3, label: 'Partial automation with periodic reconciliation' },
          { score: 4, label: 'Automated capture with procedure-level accuracy' },
          { score: 5, label: 'Real-time case costing with variance analytics' },
        ],
        tecsysValueHook: 'Tecsys case costing enables accurate procedure profitability analysis and value-based contracting.',
      },
      {
        id: 'CF-Q7',
        personaId: 'cfo',
        categoryId: 'investment',
        proxyFor: ['Q36'],
        tier: 'quick',
        weight: 1.2,
        question: 'How well do you track inventory investment across the enterprise?',
        options: [
          { score: 1, label: 'No enterprise-wide view - fragmented tracking' },
          { score: 2, label: 'Periodic physical counts with spreadsheet consolidation' },
          { score: 3, label: 'System-based with monthly snapshots' },
          { score: 4, label: 'Real-time inventory visibility across all locations' },
          { score: 5, label: 'Optimized inventory with turns analysis and reduction targets' },
        ],
        tecsysValueHook: 'Tecsys enterprise inventory visibility typically identifies $5-15M in working capital reduction.',
      },
      {
        id: 'CF-Q8',
        personaId: 'cfo',
        categoryId: 'investment',
        proxyFor: ['Q12', 'Q38'],
        tier: 'quick',
        weight: 1.1,
        question: 'What is your annual waste/expiration loss in supplies and pharmaceuticals?',
        options: [
          { score: 1, label: 'Unknown or >3% of inventory value' },
          { score: 2, label: '2-3% of inventory value' },
          { score: 3, label: '1-2% of inventory value' },
          { score: 4, label: '0.5-1% of inventory value' },
          { score: 5, label: '<0.5% with proactive management' },
        ],
        tecsysValueHook: 'Tecsys expiration management reduces waste by 50-70%, saving $1-3M annually.',
      },

      // ─────────────────────────────────────────────────────────────
      // STANDARD TIER (adds 4 more = 12 total)
      // ─────────────────────────────────────────────────────────────
      {
        id: 'CF-Q4',
        personaId: 'cfo',
        categoryId: 'spend-visibility',
        proxyFor: ['NEW'],
        tier: 'standard',
        weight: 0.9,
        question: 'Do you have visibility into purchased services spend?',
        options: [
          { score: 1, label: 'No visibility - handled outside supply chain' },
          { score: 2, label: 'Limited visibility - some categories only' },
          { score: 3, label: 'Moderate visibility with separate reporting' },
          { score: 4, label: 'Good visibility integrated with supply spend' },
          { score: 5, label: 'Full visibility with unified spend management' },
        ],
        tecsysValueHook: 'Tecsys unified spend management provides complete visibility across supplies and services.',
      },
      {
        id: 'CF-Q9',
        personaId: 'cfo',
        categoryId: 'investment',
        proxyFor: ['NEW'],
        tier: 'standard',
        weight: 0.9,
        question: 'How easily can you justify capital investment in supply chain?',
        options: [
          { score: 1, label: 'Difficult - limited data on current costs' },
          { score: 2, label: 'Challenging - manual analysis required' },
          { score: 3, label: 'Moderate - some metrics available' },
          { score: 4, label: 'Good - clear baseline for comparison' },
          { score: 5, label: 'Easy - comprehensive TCO analysis available' },
        ],
        tecsysValueHook: 'Tecsys provides clear ROI documentation with quantified benefits for investment decisions.',
      },
      {
        id: 'CF-Q10',
        personaId: 'cfo',
        categoryId: 'risk',
        proxyFor: ['NEW'],
        tier: 'standard',
        weight: 1.0,
        question: 'How exposed is your organization to supply chain financial risk?',
        options: [
          { score: 1, label: 'High exposure - limited visibility into risks' },
          { score: 2, label: 'Significant exposure - reactive management' },
          { score: 3, label: 'Moderate exposure - some proactive monitoring' },
          { score: 4, label: 'Limited exposure - good risk management' },
          { score: 5, label: 'Minimal exposure - comprehensive risk mitigation' },
        ],
        tecsysValueHook: 'Tecsys supply chain resilience reduces financial exposure to disruptions and shortages.',
      },
      {
        id: 'CF-Q11',
        personaId: 'cfo',
        categoryId: 'risk',
        proxyFor: ['Q21'],
        tier: 'standard',
        weight: 1.0,
        question: 'How well optimized is your 340B program financially?',
        options: [
          { score: 1, label: 'No 340B or no visibility into financial impact' },
          { score: 2, label: 'Basic program with unknown optimization level' },
          { score: 3, label: 'Some optimization with periodic review' },
          { score: 4, label: 'Well optimized with regular analysis' },
          { score: 5, label: 'Fully optimized with maximum capture and compliance' },
        ],
        tecsysValueHook: 'Tecsys 340B optimization typically increases program savings by 15-25%.',
      },
      {
        id: 'CF-Q12',
        personaId: 'cfo',
        categoryId: 'risk',
        proxyFor: ['NEW'],
        tier: 'standard',
        weight: 0.9,
        question: 'How audit-ready are your supply chain records?',
        options: [
          { score: 1, label: 'Significant preparation required for audits' },
          { score: 2, label: 'Moderate preparation needed' },
          { score: 3, label: 'Some preparation but mostly ready' },
          { score: 4, label: 'Minimal preparation - good records' },
          { score: 5, label: 'Always audit-ready with complete documentation' },
        ],
        tecsysValueHook: 'Tecsys maintains audit-ready records with complete chain of custody and compliance documentation.',
      },

      // ─────────────────────────────────────────────────────────────
      // COMPREHENSIVE TIER (adds 4 more = 16 total)
      // ─────────────────────────────────────────────────────────────
      {
        id: 'CF-Q13',
        personaId: 'cfo',
        categoryId: 'revenue',
        proxyFor: ['NEW'],
        tier: 'comprehensive',
        weight: 1.0,
        question: 'How well do you manage PPI (physician preference item) costs?',
        options: [
          { score: 1, label: 'No visibility - physicians choose without cost data' },
          { score: 2, label: 'Limited visibility - aggregate reports only' },
          { score: 3, label: 'Moderate visibility - some physician engagement' },
          { score: 4, label: 'Good visibility with physician scorecards' },
          { score: 5, label: 'Full transparency with value-based selection' },
        ],
        tecsysValueHook: 'Tecsys physician cost transparency drives $2-5M annually in PPI standardization savings.',
      },
      {
        id: 'CF-Q14',
        personaId: 'cfo',
        categoryId: 'risk',
        proxyFor: ['NEW'],
        tier: 'comprehensive',
        weight: 0.9,
        question: 'How well do you understand supply chain labor costs?',
        options: [
          { score: 1, label: 'No visibility into supply chain labor' },
          { score: 2, label: 'Basic FTE counts only' },
          { score: 3, label: 'Cost tracking with limited analysis' },
          { score: 4, label: 'Good visibility with productivity metrics' },
          { score: 5, label: 'Full understanding with optimization targets' },
        ],
        tecsysValueHook: 'Tecsys automation typically reduces supply chain labor costs by 15-25%.',
      },
      {
        id: 'CF-Q15',
        personaId: 'cfo',
        categoryId: 'risk',
        proxyFor: ['Q29'],
        tier: 'comprehensive',
        weight: 0.9,
        question: 'How well do you manage distribution and logistics costs?',
        options: [
          { score: 1, label: 'No visibility - embedded in other costs' },
          { score: 2, label: 'Basic tracking with limited optimization' },
          { score: 3, label: 'Some optimization with periodic review' },
          { score: 4, label: 'Good optimization with cost reduction targets' },
          { score: 5, label: 'Fully optimized with continuous improvement' },
        ],
        tecsysValueHook: 'Tecsys distribution optimization reduces logistics costs by 20-30%.',
      },
      {
        id: 'CF-Q16',
        personaId: 'cfo',
        categoryId: 'risk',
        proxyFor: ['Q42'],
        tier: 'comprehensive',
        weight: 0.8,
        question: 'What is the total cost of ownership for your supply chain systems?',
        options: [
          { score: 1, label: 'Unknown - cannot calculate TCO' },
          { score: 2, label: 'Estimated but not tracked systematically' },
          { score: 3, label: 'Known with periodic review' },
          { score: 4, label: 'Well understood with optimization focus' },
          { score: 5, label: 'Optimized TCO with clear value realization' },
        ],
        tecsysValueHook: 'Tecsys consolidation typically reduces total IT cost of ownership by 30-40%.',
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // IT (15 questions)
  // ═══════════════════════════════════════════════════════════════════════════
  'it': {
    id: 'it',
    name: 'IT Assessment',
    description: 'Focus on system architecture, integration, and technology infrastructure',
    categories: [
      { id: 'system-landscape', name: 'System Landscape & Architecture', icon: 'Server' },
      { id: 'integration', name: 'Integration & Interoperability', icon: 'Plug' },
      { id: 'data-analytics', name: 'Data & Analytics Infrastructure', icon: 'Database' },
      { id: 'security', name: 'Security & Compliance', icon: 'Lock' },
    ],
    questionCounts: { quick: 7, standard: 11, comprehensive: 15 },
    questions: [
      // ─────────────────────────────────────────────────────────────
      // QUICK TIER (7 questions)
      // ─────────────────────────────────────────────────────────────
      {
        id: 'IT-Q1',
        personaId: 'it',
        categoryId: 'system-landscape',
        proxyFor: ['Q42'],
        tier: 'quick',
        weight: 1.2,
        question: 'How many separate systems do you use for supply chain functions?',
        options: [
          { score: 1, label: '10+ separate systems with limited integration' },
          { score: 2, label: '7-10 systems with some integration' },
          { score: 3, label: '4-6 systems with good integration' },
          { score: 4, label: '2-3 main systems tightly integrated' },
          { score: 5, label: 'Single platform for all supply chain functions' },
        ],
        tecsysValueHook: 'Tecsys consolidates 8-12 point solutions into one platform, reducing IT overhead by 40%.',
      },
      {
        id: 'IT-Q2',
        personaId: 'it',
        categoryId: 'system-landscape',
        proxyFor: ['Q43'],
        tier: 'quick',
        weight: 1.1,
        question: 'What is your current integration architecture for supply chain?',
        options: [
          { score: 1, label: 'Mostly file-based (flat files, FTP)' },
          { score: 2, label: 'Mix of file and EDI' },
          { score: 3, label: 'EDI-based with some APIs' },
          { score: 4, label: 'API-first with EDI for trading partners' },
          { score: 5, label: 'Modern API architecture with event-driven integration' },
        ],
        tecsysValueHook: 'Tecsys modern API architecture reduces integration costs by 50% and enables real-time data flow.',
      },
      {
        id: 'IT-Q3',
        personaId: 'it',
        categoryId: 'system-landscape',
        proxyFor: ['Q44'],
        tier: 'quick',
        weight: 1.0,
        question: 'How real-time is your data flow between supply chain systems?',
        options: [
          { score: 1, label: 'Batch only (daily or less frequent)' },
          { score: 2, label: 'Mostly batch with some near-real-time' },
          { score: 3, label: 'Mix of batch and real-time' },
          { score: 4, label: 'Mostly real-time with batch for high-volume' },
          { score: 5, label: 'Fully real-time with event-driven architecture' },
        ],
        tecsysValueHook: 'Tecsys event-driven architecture enables real-time visibility and decision-making.',
      },
      {
        id: 'IT-Q6',
        personaId: 'it',
        categoryId: 'integration',
        proxyFor: ['Q40'],
        tier: 'quick',
        weight: 1.2,
        question: 'How deep is your supply chain integration with ERP/financials?',
        options: [
          { score: 1, label: 'Separate systems with manual data entry' },
          { score: 2, label: 'Batch file transfers (daily/weekly)' },
          { score: 3, label: 'Regular interfaces with some real-time' },
          { score: 4, label: 'Full bi-directional integration' },
          { score: 5, label: 'Real-time API integration with unified data model' },
        ],
        tecsysValueHook: 'Tecsys pre-built connectors for Workday, Oracle, SAP, and Infor deliver integration in weeks.',
      },
      {
        id: 'IT-Q7',
        personaId: 'it',
        categoryId: 'integration',
        proxyFor: ['Q41'],
        tier: 'quick',
        weight: 1.1,
        question: 'How deep is your supply chain integration with EMR (Epic/Cerner)?',
        options: [
          { score: 1, label: 'No integration - completely separate systems' },
          { score: 2, label: 'Basic interfaces for charge capture only' },
          { score: 3, label: 'Bi-directional integration for key workflows' },
          { score: 4, label: 'Embedded supply chain within clinical workflows' },
          { score: 5, label: 'Full integration - supply chain runs as a tab in EMR' },
        ],
        tecsysValueHook: 'Tecsys is a certified Epic and Oracle Health partner with proven deep integrations.',
      },
      {
        id: 'IT-Q10',
        personaId: 'it',
        categoryId: 'data-analytics',
        proxyFor: ['Q39'],
        tier: 'quick',
        weight: 1.0,
        question: 'What analytics infrastructure supports your supply chain?',
        options: [
          { score: 1, label: 'Basic reports from operational systems only' },
          { score: 2, label: 'Standard reports with some ad-hoc capability' },
          { score: 3, label: 'Dashboards with drill-down capabilities' },
          { score: 4, label: 'Data warehouse with advanced analytics' },
          { score: 5, label: 'ML-powered analytics with predictive capabilities' },
        ],
        tecsysValueHook: 'Tecsys embedded analytics provides insights without requiring separate BI infrastructure.',
      },
      {
        id: 'IT-Q12',
        personaId: 'it',
        categoryId: 'security',
        proxyFor: ['NEW'],
        tier: 'quick',
        weight: 1.1,
        question: 'How do you manage security and access control for supply chain systems?',
        options: [
          { score: 1, label: 'Multiple systems with separate credentials' },
          { score: 2, label: 'SSO but coarse-grained permissions' },
          { score: 3, label: 'Role-based access across most systems' },
          { score: 4, label: 'Fine-grained access with audit trails' },
          { score: 5, label: 'Zero-trust security with comprehensive audit' },
        ],
        tecsysValueHook: 'Tecsys enterprise security meets healthcare compliance requirements with comprehensive audit trails.',
      },

      // ─────────────────────────────────────────────────────────────
      // STANDARD TIER (adds 4 more = 11 total)
      // ─────────────────────────────────────────────────────────────
      {
        id: 'IT-Q4',
        personaId: 'it',
        categoryId: 'system-landscape',
        proxyFor: ['NEW'],
        tier: 'standard',
        weight: 1.0,
        question: 'What is your cloud strategy for supply chain systems?',
        options: [
          { score: 1, label: 'All on-premise with no cloud plans' },
          { score: 2, label: 'Mostly on-premise with some cloud consideration' },
          { score: 3, label: 'Hybrid - some systems migrated to cloud' },
          { score: 4, label: 'Cloud-first with legacy on-premise' },
          { score: 5, label: 'Fully cloud-native SaaS' },
        ],
        tecsysValueHook: 'Tecsys cloud-native SaaS eliminates infrastructure burden while ensuring high availability.',
      },
      {
        id: 'IT-Q5',
        personaId: 'it',
        categoryId: 'system-landscape',
        proxyFor: ['NEW'],
        tier: 'standard',
        weight: 1.0,
        question: 'How supportable are your current supply chain systems?',
        options: [
          { score: 1, label: 'Legacy systems with limited vendor support' },
          { score: 2, label: 'Aging systems with declining support' },
          { score: 3, label: 'Current systems with standard support' },
          { score: 4, label: 'Modern systems with good support' },
          { score: 5, label: 'Latest versions with proactive vendor partnership' },
        ],
        tecsysValueHook: 'Tecsys provides healthcare-focused support with rapid response and continuous innovation.',
      },
      {
        id: 'IT-Q8',
        personaId: 'it',
        categoryId: 'integration',
        proxyFor: ['NEW'],
        tier: 'standard',
        weight: 0.9,
        question: 'How do you manage trading partner integration (vendors, distributors)?',
        options: [
          { score: 1, label: 'Manual processes - phone, fax, email' },
          { score: 2, label: 'Basic EDI with major partners' },
          { score: 3, label: 'EDI with most partners, portal for others' },
          { score: 4, label: 'Comprehensive B2B integration' },
          { score: 5, label: 'Automated with AI-powered exception handling' },
        ],
        tecsysValueHook: 'Tecsys B2B integration supports any trading partner through EDI, API, or portal.',
      },
      {
        id: 'IT-Q9',
        personaId: 'it',
        categoryId: 'integration',
        proxyFor: ['NEW'],
        tier: 'standard',
        weight: 1.1,
        question: 'How well managed is your supply chain master data?',
        options: [
          { score: 1, label: 'No formal MDM - duplicates and inconsistencies common' },
          { score: 2, label: 'Basic governance with periodic cleanup' },
          { score: 3, label: 'System of record with integration' },
          { score: 4, label: 'Governed MDM with automated enrichment' },
          { score: 5, label: 'Unified MDM with real-time synchronization' },
        ],
        tecsysValueHook: 'Tecsys item master management ensures data integrity across all supply chain functions.',
      },
      {
        id: 'IT-Q13',
        personaId: 'it',
        categoryId: 'security',
        proxyFor: ['Q45'],
        tier: 'standard',
        weight: 0.9,
        question: 'How consistent is the user experience across supply chain systems?',
        options: [
          { score: 1, label: 'Multiple different interfaces - training burden high' },
          { score: 2, label: 'SSO but very different user experiences' },
          { score: 3, label: 'Some consistency with portal approach' },
          { score: 4, label: 'Unified look and feel across most functions' },
          { score: 5, label: 'Single application - seamless user experience' },
        ],
        tecsysValueHook: 'Tecsys provides a unified user experience that reduces training and improves adoption.',
      },

      // ─────────────────────────────────────────────────────────────
      // COMPREHENSIVE TIER (adds 4 more = 15 total)
      // ─────────────────────────────────────────────────────────────
      {
        id: 'IT-Q11',
        personaId: 'it',
        categoryId: 'data-analytics',
        proxyFor: ['NEW'],
        tier: 'comprehensive',
        weight: 0.8,
        question: 'How integrated is supply chain data with your enterprise data warehouse?',
        options: [
          { score: 1, label: 'No integration - separate data silos' },
          { score: 2, label: 'Some data exported for reporting' },
          { score: 3, label: 'Regular ETL into data warehouse' },
          { score: 4, label: 'Real-time streaming to data lake' },
          { score: 5, label: 'Unified data model with bi-directional flow' },
        ],
        tecsysValueHook: 'Tecsys provides enterprise-grade data integration for unified analytics.',
      },
      {
        id: 'IT-Q14',
        personaId: 'it',
        categoryId: 'security',
        proxyFor: ['Q22'],
        tier: 'comprehensive',
        weight: 1.0,
        question: 'How do your supply chain systems support regulatory compliance (DSCSA, etc.)?',
        options: [
          { score: 1, label: 'Manual compliance processes' },
          { score: 2, label: 'Basic system support with manual gaps' },
          { score: 3, label: 'System-based with periodic audits' },
          { score: 4, label: 'Automated compliance with reporting' },
          { score: 5, label: 'Built-in compliance with proactive management' },
        ],
        tecsysValueHook: 'Tecsys built-in compliance (DSCSA, UDI, 340B) reduces regulatory risk and audit burden.',
      },
      {
        id: 'IT-Q15',
        personaId: 'it',
        categoryId: 'security',
        proxyFor: ['NEW'],
        tier: 'comprehensive',
        weight: 1.0,
        question: 'What is your disaster recovery/business continuity posture for supply chain?',
        options: [
          { score: 1, label: 'Limited DR - extended recovery time expected' },
          { score: 2, label: 'Basic backups with hours of recovery time' },
          { score: 3, label: 'Documented DR with periodic testing' },
          { score: 4, label: 'Tested DR with short recovery time' },
          { score: 5, label: 'High availability with near-zero downtime' },
        ],
        tecsysValueHook: 'Tecsys cloud architecture provides 99.9% uptime with automated failover.',
      },
      {
        id: 'IT-Q16',
        personaId: 'it',
        categoryId: 'data-analytics',
        proxyFor: ['NEW'],
        tier: 'comprehensive',
        weight: 0.9,
        question: 'How do you manage mobile access for supply chain functions?',
        options: [
          { score: 1, label: 'No mobile access - desktop only' },
          { score: 2, label: 'Limited mobile with browser access' },
          { score: 3, label: 'Mobile apps for some functions' },
          { score: 4, label: 'Comprehensive mobile with offline capability' },
          { score: 5, label: 'Mobile-first design with full functionality' },
        ],
        tecsysValueHook: 'Tecsys mobile-first design enables supply chain work anywhere with offline capability.',
      },
    ],
  },
};

// ═══════════════════════════════════════════════════════════════════════════════
// HELPER FUNCTIONS
// ═══════════════════════════════════════════════════════════════════════════════

/**
 * Get the assessment configuration for a specific persona
 * @param {string} personaId - The persona ID (e.g., 'supply-chain', 'clinical')
 * @returns {Object} The persona assessment configuration
 */
export function getAssessmentForPersona(personaId) {
  return personaAssessments[personaId] || personaAssessments['supply-chain'];
}

/**
 * Get questions for a specific persona and tier
 * @param {string} personaId - The persona ID
 * @param {string} tier - The tier ('quick', 'standard', or 'comprehensive')
 * @returns {Array} Array of questions for that tier
 */
export function getQuestionsForTier(personaId, tier) {
  const assessment = getAssessmentForPersona(personaId);
  const count = assessment.questionCounts[tier];
  return assessment.questions.slice(0, count);
}

/**
 * Get categories for a specific persona
 * @param {string} personaId - The persona ID
 * @returns {Array} Array of category objects
 */
export function getCategoriesForPersona(personaId) {
  const assessment = getAssessmentForPersona(personaId);
  return assessment.categories;
}

/**
 * Calculate weighted scores by category for a persona
 * @param {string} personaId - The persona ID
 * @param {Object} answers - Object mapping question IDs to scores
 * @returns {Object} Object mapping category IDs to score data
 */
export function calculateCategoryScores(personaId, answers) {
  const assessment = getAssessmentForPersona(personaId);
  const categoryScores = {};

  assessment.categories.forEach(cat => {
    const catQuestions = assessment.questions.filter(q => q.categoryId === cat.id);
    const answeredQuestions = catQuestions.filter(q => answers[q.id] !== undefined);

    if (answeredQuestions.length === 0) {
      categoryScores[cat.id] = { score: 0, count: 0, category: cat };
      return;
    }

    let totalWeightedScore = 0;
    let totalWeight = 0;

    answeredQuestions.forEach(q => {
      totalWeightedScore += answers[q.id] * q.weight;
      totalWeight += q.weight;
    });

    categoryScores[cat.id] = {
      score: totalWeight > 0 ? totalWeightedScore / totalWeight : 0,
      count: answeredQuestions.length,
      category: cat,
    };
  });

  return categoryScores;
}

/**
 * Calculate overall weighted score for a persona
 * @param {string} personaId - The persona ID
 * @param {Object} answers - Object mapping question IDs to scores
 * @returns {number} Overall score (0-5)
 */
export function calculateOverallScore(personaId, answers) {
  const categoryScores = calculateCategoryScores(personaId, answers);
  const scores = Object.values(categoryScores).filter(c => c.count > 0);
  if (scores.length === 0) return 0;
  return scores.reduce((sum, c) => sum + c.score, 0) / scores.length;
}

/**
 * Get maturity level label and color based on score
 * @param {number} score - Score from 0-5
 * @returns {Object} Object with level name and color
 */
export function getMaturityLevel(score) {
  if (score >= 4.5) return { level: 'Leading', color: 'emerald' };
  if (score >= 3.5) return { level: 'Advanced', color: 'blue' };
  if (score >= 2.5) return { level: 'Defined', color: 'yellow' };
  if (score >= 1.5) return { level: 'Developing', color: 'orange' };
  return { level: 'Reactive', color: 'red' };
}

/**
 * Get questions that should show value hooks based on low scores
 * @param {string} personaId - The persona ID
 * @param {Object} answers - Object mapping question IDs to scores
 * @param {number} threshold - Score threshold for showing value hook (default 3)
 * @returns {Array} Array of questions with value hook opportunities
 */
export function getValueHookOpportunities(personaId, answers, threshold = 3) {
  const assessment = getAssessmentForPersona(personaId);
  return assessment.questions.filter(q =>
    answers[q.id] !== undefined &&
    answers[q.id] < threshold &&
    q.tecsysValueHook
  );
}

/**
 * Map scores from V1 questions to V2 persona questions using proxy relationships
 * @param {Object} v1Answers - Object mapping V1 question IDs to scores
 * @param {string} personaId - The target persona ID
 * @returns {Object} Object mapping V2 question IDs to scores
 */
export function mapV1ToV2Answers(v1Answers, personaId) {
  const assessment = getAssessmentForPersona(personaId);
  const v2Answers = {};

  assessment.questions.forEach(q => {
    if (q.proxyFor && q.proxyFor.length > 0) {
      // Find matching V1 answers
      const matchedScores = q.proxyFor
        .map(v1Id => v1Answers[v1Id])
        .filter(score => score !== undefined);

      if (matchedScores.length > 0) {
        // Average if multiple proxies
        v2Answers[q.id] = matchedScores.reduce((a, b) => a + b, 0) / matchedScores.length;
      }
    }
  });

  return v2Answers;
}

export default personaAssessments;
