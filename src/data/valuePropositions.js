export const valuePropositions = [
  // ═══════════════════════════════════════════════════════════
  // CSC / WAREHOUSE - THE COMMAND CENTER
  // ═══════════════════════════════════════════════════════════

  {
    id: 'monetize-ops',
    areaId: 'csc',
    subAreaIds: ['pharmacy-ops', 'surgical-case-picking', 'automation-medsurg'],
    statement: 'Turn your operational data into revenue — manufacturers pay for insights',
    howWeDeliver: 'Your consumption data, contract compliance, and ordering patterns become a strategic asset. Manufacturers want this data — and they\'ll negotiate better pricing to get it.',
    roiMetric: 'New revenue stream',
    personaPriority: { 'supply-chain': 1, 'clinical': 9, 'pharmacy': 5, 'cfo': 1, 'it': 8 },
  },
  {
    id: 'full-visibility',
    areaId: 'csc',
    subAreaIds: ['pharmacy-ops', 'surgical-case-picking', 'automation-medsurg', 'staging-shipping', 'homecare', 'ancillary-services'],
    statement: 'Know where every item is. Right now. Across every location.',
    howWeDeliver: 'One screen shows inventory across all warehouses, hospitals, clinics, and in-transit. No more phone calls asking "do we have any at the other site?"',
    personaPriority: { 'supply-chain': 2, 'clinical': 7, 'pharmacy': 4, 'cfo': 3, 'it': 3 },
  },
  {
    id: 'optimize-picking',
    areaId: 'csc',
    subAreaIds: ['automation-medsurg', 'surgical-case-picking'],
    statement: 'Cut picking time in half with zone-optimized, guided workflows',
    howWeDeliver: 'Workers follow the shortest path through the warehouse. LUM picking, voice direction, and zone optimization mean no wasted steps, no searching.',
    roiMetric: '40-60% productivity gain',
    personaPriority: { 'supply-chain': 3, 'clinical': 10, 'pharmacy': 8, 'cfo': 6, 'it': 9 },
  },
  {
    id: 'demand-planning',
    areaId: 'csc',
    subAreaIds: ['pharmacy-ops', 'automation-medsurg'],
    statement: 'Stop guessing what you need — ML predicts demand before you run out',
    howWeDeliver: 'Machine learning analyzes demographics, seasonality, procedure schedules, and historical patterns. You order what you\'ll actually use, not what you think you\'ll need.',
    roiMetric: '25-40% inventory reduction',
    personaPriority: { 'supply-chain': 4, 'clinical': 8, 'pharmacy': 3, 'cfo': 4, 'it': 7 },
  },
  {
    id: 'transportation',
    areaId: 'csc',
    subAreaIds: ['staging-shipping', 'homecare'],
    statement: 'Your fleet, optimized — 3-7% savings on every mile',
    howWeDeliver: 'Route optimization eliminates empty miles. Driver dispatch from one screen. Real-time tracking so you know where everything is. No more "when will that truck arrive?"',
    roiMetric: '3-7% fleet savings',
    personaPriority: { 'supply-chain': 5, 'clinical': 11, 'pharmacy': 9, 'cfo': 4, 'it': 6 },
  },
  {
    id: 'track-anything',
    areaId: 'csc',
    subAreaIds: ['staging-shipping', 'homecare', 'ancillary-services'],
    statement: 'Track everything that moves — not just supplies',
    howWeDeliver: 'Medical supplies, mail, DME, IT equipment, lab samples, laundry, food. If your fleet carries it, the system tracks it. One platform for everything in motion.',
    personaPriority: { 'supply-chain': 6, 'clinical': 6, 'pharmacy': 7, 'cfo': 7, 'it': 4 },
  },
  {
    id: 'resilience',
    areaId: 'csc',
    subAreaIds: ['pharmacy-ops', 'automation-medsurg'],
    statement: 'When the next disruption hits, you\'ll know exactly what you have and how long it lasts',
    howWeDeliver: 'Safety stock optimization based on demand forecasting. Real-time visibility means you can redistribute inventory across facilities when supply chains break.',
    personaPriority: { 'supply-chain': 7, 'clinical': 5, 'pharmacy': 6, 'cfo': 8, 'it': 10 },
  },
  {
    id: 'case-picking',
    areaId: 'csc',
    subAreaIds: ['surgical-case-picking'],
    statement: 'Case carts built right the first time — 20+ years of surgical supply chain DNA',
    howWeDeliver: 'Not a generic WMS. Purpose-built for surgical case picking with preference card integration, verification workflows, and the exact processes health systems need.',
    roiMetric: '8-10% perioperative value',
    personaPriority: { 'supply-chain': 8, 'clinical': 2, 'pharmacy': 10, 'cfo': 5, 'it': 11 },
  },
  {
    id: 'maturity-path',
    areaId: 'csc',
    subAreaIds: ['pharmacy-ops', 'surgical-case-picking', 'automation-medsurg', 'homecare'],
    statement: 'Start where you are. Grow into the full platform. No big bang required.',
    howWeDeliver: 'Modular implementation: PPE → med/surg → case carts → specialty → custom packs → pharma. Add capabilities as you\'re ready. One platform grows with you.',
    personaPriority: { 'supply-chain': 9, 'clinical': 12, 'pharmacy': 2, 'cfo': 9, 'it': 2 },
  },

  // ═══════════════════════════════════════════════════════════
  // PHARMACY - CSC (CENTRALIZED)
  // ═══════════════════════════════════════════════════════════

  {
    id: 'centralize-pharma',
    areaId: 'csc',
    subAreaIds: ['pharmacy-ops'],
    statement: 'Move 80-90% of pharmacy logistics to the warehouse — hospitals focus on patients',
    howWeDeliver: 'Centralize purchasing, replenishment, repackaging, and compounding at the CSC. Hospital pharmacies drop to 10-20% logistics activities. Pharmacists do clinical work.',
    roiMetric: '25-40% pharma inventory reduction',
    personaPriority: { 'supply-chain': 3, 'clinical': 3, 'pharmacy': 1, 'cfo': 2, 'it': 5 },
  },
  {
    id: 'quicksort',
    areaId: 'csc',
    subAreaIds: ['pharmacy-ops'],
    statement: 'Always the best NDC price — contracts, accumulations, 340B, automatically',
    howWeDeliver: 'QuickSort integration analyzes every NDC against GPO tiers, 340B eligibility, and contract accumulations. The system picks the optimal price every time.',
    roiMetric: '5-7% price accuracy',
    personaPriority: { 'supply-chain': 7, 'clinical': 10, 'pharmacy': 2, 'cfo': 3, 'it': 8 },
  },
  {
    id: 'drug-shortage',
    areaId: 'csc',
    subAreaIds: ['pharmacy-ops'],
    statement: 'See drug shortages before you order, not after',
    howWeDeliver: 'HHS drug shortage data built into the ordering workflow. Alerts surface in real-time so you can find alternatives or secure supply before it\'s gone.',
    personaPriority: { 'supply-chain': 6, 'clinical': 4, 'pharmacy': 3, 'cfo': 8, 'it': 9 },
  },
  {
    id: '340b',
    areaId: 'csc',
    subAreaIds: ['pharmacy-ops'],
    statement: 'Centralized 340B with GPO prohibition tracking — no more spreadsheets',
    howWeDeliver: 'Automated GPO prohibition accumulator. 340B compliance managed centrally with full audit trail. No manual tracking, no compliance risk.',
    personaPriority: { 'supply-chain': 8, 'clinical': 11, 'pharmacy': 4, 'cfo': 4, 'it': 10 },
  },
  {
    id: 'dscsa',
    areaId: 'csc',
    subAreaIds: ['pharmacy-ops'],
    statement: 'DSCSA compliance built in — track and trace from manufacturer to patient',
    howWeDeliver: 'Integrated with LSPedia, Tracelink, and EPCIS. Serialization verification at every step. Recall-ready at all times.',
    personaPriority: { 'supply-chain': 9, 'clinical': 12, 'pharmacy': 5, 'cfo': 9, 'it': 3 },
  },
  {
    id: 'hospital-at-home',
    areaId: 'csc',
    subAreaIds: ['homecare', 'pharmacy-ops'],
    statement: 'Hospital-at-home supply chain — kits, delivery, and tracking to patient homes',
    howWeDeliver: 'Kit assembly, tailored patient kits, delivery tracking, and proof of delivery. Support hospital-at-home programs without building new systems.',
    personaPriority: { 'supply-chain': 11, 'clinical': 4, 'pharmacy': 8, 'cfo': 10, 'it': 12 },
  },

  // ═══════════════════════════════════════════════════════════
  // IN-HOSPITAL - RECEIVING & CENTRAL STORE
  // ═══════════════════════════════════════════════════════════

  {
    id: 'receiving-conditioning',
    areaId: 'in-hospital',
    subAreaIds: ['receiving', 'central-store'],
    statement: 'Capture lot, serial, expiry at the dock — full traceability before anything hits inventory',
    howWeDeliver: 'Items are "conditioned" at receiving with barcode scanning or RFID tagging. Lot numbers, serial numbers, and expiry dates captured before put-away. Nothing enters inventory without traceability.',
    personaPriority: { 'supply-chain': 1, 'clinical': 4, 'pharmacy': 2, 'cfo': 3, 'it': 2 },
  },
  {
    id: 'asn-matching',
    areaId: 'in-hospital',
    subAreaIds: ['receiving'],
    statement: 'ASN matching eliminates receiving errors — know what\'s coming before it arrives',
    howWeDeliver: 'Advance Ship Notices from suppliers automatically match to POs. When the truck arrives, staff verify against expected items. Discrepancies flagged instantly, not discovered later.',
    personaPriority: { 'supply-chain': 2, 'clinical': 6, 'pharmacy': 4, 'cfo': 4, 'it': 1 },
  },
  {
    id: 'dock-scheduling',
    areaId: 'in-hospital',
    subAreaIds: ['receiving'],
    statement: 'Dock scheduling and appointment management — no more truck congestion',
    howWeDeliver: 'Carriers book dock appointments in advance. Staff know exactly when to expect deliveries. No more trucks backed up waiting for open docks. Receiving labor scheduled efficiently.',
    personaPriority: { 'supply-chain': 3, 'clinical': 8, 'pharmacy': 7, 'cfo': 5, 'it': 5 },
  },
  {
    id: 'receiving-exceptions',
    areaId: 'in-hospital',
    subAreaIds: ['receiving'],
    statement: 'Exception handling workflow — damaged, short, wrong items resolved fast',
    howWeDeliver: 'When something\'s wrong — damaged, short-shipped, wrong item — the system captures it with photos and notes. Automatic vendor notifications. Claims processed immediately, not weeks later.',
    roiMetric: 'Faster claim resolution',
    personaPriority: { 'supply-chain': 4, 'clinical': 7, 'pharmacy': 5, 'cfo': 2, 'it': 4 },
  },
  {
    id: 'dscsa-receiving',
    areaId: 'in-hospital',
    subAreaIds: ['receiving'],
    statement: 'DSCSA compliance at the dock — every pharma item verified before inventory',
    howWeDeliver: 'Serialization verification happens at receiving, not later. Integrates with LSPedia, Tracelink, and EPCIS. Suspect or illegitimate product stopped before it enters your supply chain.',
    personaPriority: { 'supply-chain': 5, 'clinical': 9, 'pharmacy': 1, 'cfo': 6, 'it': 2 },
  },
  {
    id: 'blind-receiving',
    areaId: 'in-hospital',
    subAreaIds: ['receiving'],
    statement: 'Blind receiving option for high-trust vendors — speed without sacrifice',
    howWeDeliver: 'For trusted vendors with reliable ASNs, enable blind receiving. Staff confirm receipt without item-by-item counting. Full audit trail maintained. Speed when accuracy is already proven.',
    personaPriority: { 'supply-chain': 6, 'clinical': 10, 'pharmacy': 6, 'cfo': 7, 'it': 6 },
  },
  {
    id: 'standardization',
    areaId: 'in-hospital',
    subAreaIds: ['central-store', 'nursing-units', 'cath-lab-ir', 'operating-rooms', 'hospital-pharmacy', 'receiving'],
    statement: 'Same process everywhere — staff learn it once, use it anywhere in your system',
    howWeDeliver: 'One platform drives the same work across ER, cath lab, IR, nursing units, clinics. Staff trained in one department work the same way in another. Hardware agnostic: mix of cabinets, mobile, RFID per need.',
    personaPriority: { 'supply-chain': 2, 'clinical': 2, 'pharmacy': 3, 'cfo': 4, 'it': 1 },
  },
  {
    id: 'enterprise-visibility',
    areaId: 'in-hospital',
    subAreaIds: ['central-store', 'nursing-units', 'cath-lab-ir', 'operating-rooms', 'hospital-pharmacy'],
    statement: 'See all inventory across the IDN — including what\'s not in your item master',
    howWeDeliver: 'Global inventory view across every facility. Consignment tracking, tissue tracking, and items outside your ERP. Know what you have everywhere, not just what\'s "official."',
    personaPriority: { 'supply-chain': 3, 'clinical': 4, 'pharmacy': 1, 'cfo': 2, 'it': 2 },
  },

  // ═══════════════════════════════════════════════════════════
  // IN-HOSPITAL - NURSING UNITS
  // ═══════════════════════════════════════════════════════════

  {
    id: 'no-stockouts',
    areaId: 'in-hospital',
    subAreaIds: ['nursing-units'],
    statement: 'Stuff is on the shelf when nurses need it. Period.',
    howWeDeliver: 'Automated replenishment with PAR management, kanban, and RFID-driven reorder triggers. The system orders before you run out. No more hunting, no more borrowed supplies.',
    personaPriority: { 'supply-chain': 3, 'clinical': 1, 'pharmacy': 5, 'cfo': 5, 'it': 6 },
  },
  {
    id: 'no-hoarding',
    areaId: 'in-hospital',
    subAreaIds: ['nursing-units'],
    statement: 'When nurses trust the system, they stop hoarding in closets',
    howWeDeliver: 'Reliable automated replenishment means supplies are always there. Nurses stop stockpiling because they believe the shelf will be stocked. Inventory stays where it belongs.',
    personaPriority: { 'supply-chain': 4, 'clinical': 2, 'pharmacy': 6, 'cfo': 4, 'it': 7 },
  },
  {
    id: 'nurses-focus',
    areaId: 'in-hospital',
    subAreaIds: ['nursing-units'],
    statement: 'Nurses do nursing, not supply chain — up to 10% labor time recovered',
    howWeDeliver: 'Supply chain tasks handled by the system and supply chain staff. Nurses interact minimally — scan and go, or nothing at all with RFID. That time goes back to patient care.',
    roiMetric: 'Up to 10% clinical labor recovery',
    personaPriority: { 'supply-chain': 5, 'clinical': 3, 'pharmacy': 7, 'cfo': 1, 'it': 8 },
  },
  {
    id: 'shrinkage-reduction',
    areaId: 'in-hospital',
    subAreaIds: ['central-store', 'nursing-units', 'hospital-pharmacy'],
    statement: 'Know what\'s missing before it becomes a problem — 5-8% shrinkage reduction',
    howWeDeliver: 'RFID cabinets, perpetual inventory counts, and diversion detection. Discrepancies surface immediately. Patterns identified. Shrinkage drops.',
    roiMetric: '5-8% shrinkage reduction',
    personaPriority: { 'supply-chain': 4, 'clinical': 5, 'pharmacy': 2, 'cfo': 2, 'it': 7 },
  },

  // ═══════════════════════════════════════════════════════════
  // IN-HOSPITAL - OPERATING ROOMS
  // ═══════════════════════════════════════════════════════════

  {
    id: 'preference-cards',
    areaId: 'in-hospital',
    subAreaIds: ['operating-rooms'],
    statement: 'Surgeons get exactly what they want — every time, every case',
    howWeDeliver: 'Preference card management with physician-specific tracking. Standardize across surgeons where possible, customize where needed. No more "that\'s not what I ordered."',
    personaPriority: { 'supply-chain': 5, 'clinical': 1, 'pharmacy': 6, 'cfo': 6, 'it': 8 },
  },
  {
    id: 'case-cart-mgmt',
    areaId: 'in-hospital',
    subAreaIds: ['operating-rooms'],
    statement: 'Case carts verified before they leave — no running around before surgery',
    howWeDeliver: 'Case carts built from preference cards, picked in advance, verified before delivery. Nothing missing at case time. No frantic searches, no delays.',
    personaPriority: { 'supply-chain': 2, 'clinical': 2, 'pharmacy': 6, 'cfo': 4, 'it': 7 },
  },
  {
    id: 'case-planning-inventory',
    areaId: 'in-hospital',
    subAreaIds: ['operating-rooms'],
    statement: 'Never schedule a case you can\'t supply — inventory checked in real-time',
    howWeDeliver: 'Real-time inventory check against the surgical schedule. If an item isn\'t available, the system flags it before the case is confirmed. No cancelled cases for supply reasons.',
    personaPriority: { 'supply-chain': 3, 'clinical': 3, 'pharmacy': 7, 'cfo': 3, 'it': 8 },
  },
  {
    id: 'case-costing',
    areaId: 'in-hospital',
    subAreaIds: ['operating-rooms', 'cath-lab-ir'],
    statement: 'Know exactly what every case costs — no more guessing, no more surprises',
    howWeDeliver: 'Every item scanned at point of use is automatically documented. True cost-per-case from actual consumption, not estimates. Finance gets real data for budgeting and payer negotiations.',
    roiMetric: '8-10% perioperative value',
    personaPriority: { 'supply-chain': 2, 'clinical': 4, 'pharmacy': 5, 'cfo': 1, 'it': 6 },
  },
  {
    id: 'auto-data-capture',
    areaId: 'in-hospital',
    subAreaIds: ['operating-rooms', 'cath-lab-ir'],
    statement: 'Lot, serial, expiry captured automatically — nurses document by scanning, not typing',
    howWeDeliver: 'Barcode and RFID scanning at point of use. Lot numbers, serial numbers, and expiry dates captured as items are consumed. No manual entry, no transcription errors.',
    personaPriority: { 'supply-chain': 5, 'clinical': 5, 'pharmacy': 3, 'cfo': 5, 'it': 3 },
  },
  {
    id: 'no-post-case-fixing',
    areaId: 'in-hospital',
    subAreaIds: ['operating-rooms'],
    statement: 'No post-case reconciliation — data flows because it was captured upstream',
    howWeDeliver: 'Because data is captured during the case, charge capture, inventory updates, and documentation happen automatically. No one reconstructs what happened after the fact.',
    personaPriority: { 'supply-chain': 6, 'clinical': 6, 'pharmacy': 4, 'cfo': 2, 'it': 2 },
  },
  {
    id: 'epic-integration',
    areaId: 'in-hospital',
    subAreaIds: ['operating-rooms'],
    statement: 'Documentation in ONE system — Tecsys runs as a tab inside Epic',
    howWeDeliver: 'Tecsys embedded as a tab within Epic. Clinicians don\'t switch systems. Supply data flows directly into the clinical record. One workflow, not two.',
    personaPriority: { 'supply-chain': 7, 'clinical': 4, 'pharmacy': 5, 'cfo': 8, 'it': 1 },
  },

  // ═══════════════════════════════════════════════════════════
  // IN-HOSPITAL - CATH LAB / IR
  // ═══════════════════════════════════════════════════════════

  {
    id: 'expiry-tracking',
    areaId: 'in-hospital',
    subAreaIds: ['cath-lab-ir'],
    statement: 'Stop throwing away expired implants — FEFO ensures oldest items move first',
    howWeDeliver: 'Real-time expiry tracking with first-expiry, first-out logic. Alerts before products expire. Redistribution workflows move items to where they\'ll be used.',
    personaPriority: { 'supply-chain': 2, 'clinical': 1, 'pharmacy': 1, 'cfo': 2, 'it': 5 },
  },
  {
    id: 'specialty-tracking',
    areaId: 'in-hospital',
    subAreaIds: ['cath-lab-ir'],
    statement: 'Full traceability for high-value implants — lot, serial, patient, forever',
    howWeDeliver: 'Complete lot/serial/expiry tracking for stents, pacemakers, and high-value devices. Consignment management. Recall-ready at all times. Know exactly which patient received which device.',
    personaPriority: { 'supply-chain': 1, 'clinical': 2, 'pharmacy': 2, 'cfo': 3, 'it': 4 },
  },
  {
    id: 'consignment-tracking',
    areaId: 'in-hospital',
    subAreaIds: ['cath-lab-ir'],
    statement: 'Consignment inventory that actually works — vendor-owned, fully tracked',
    howWeDeliver: 'Manage consignment alongside owned inventory. Know what\'s vendor-owned, what\'s yours, and who\'s responsible. Vendor notifications on consumption. No more surprise invoices.',
    personaPriority: { 'supply-chain': 3, 'clinical': 3, 'pharmacy': 3, 'cfo': 2, 'it': 6 },
  },

  // ═══════════════════════════════════════════════════════════
  // IN-HOSPITAL - PHARMACY
  // ═══════════════════════════════════════════════════════════

  {
    id: 'agnostic-orchestration',
    areaId: 'in-hospital',
    subAreaIds: ['hospital-pharmacy'],
    statement: 'Works with whatever you have — Omnicell, BD, Parata, ScriptPro, Epic Willow',
    howWeDeliver: 'Not locked into one vendor\'s ecosystem. One orchestration layer above all your hardware and software. ADMs, carousels, robotics, EHR — all managed from one system.',
    personaPriority: { 'supply-chain': 4, 'clinical': 5, 'pharmacy': 1, 'cfo': 5, 'it': 1 },
  },
  {
    id: 'adm-replenishment',
    areaId: 'in-hospital',
    subAreaIds: ['hospital-pharmacy'],
    statement: 'Replenish every ADM from one system — regardless of vendor',
    howWeDeliver: 'Manage all ADM replenishment from Tecsys regardless of ADM vendor. One workflow, one system, consistent process. No more vendor-specific workarounds.',
    personaPriority: { 'supply-chain': 5, 'clinical': 6, 'pharmacy': 2, 'cfo': 6, 'it': 2 },
  },
  {
    id: 'pou-everywhere',
    areaId: 'in-hospital',
    subAreaIds: ['hospital-pharmacy'],
    statement: 'Point-of-use tracking everywhere — satellites, infusion, blood bank, lab, clinics',
    howWeDeliver: 'Track pharmacy inventory in every touchpoint across the hospital. Not just the main pharmacy — everywhere drugs are stored, dispensed, or consumed.',
    personaPriority: { 'supply-chain': 3, 'clinical': 4, 'pharmacy': 3, 'cfo': 7, 'it': 4 },
  },
  {
    id: 'controlled-substances',
    areaId: 'in-hospital',
    subAreaIds: ['hospital-pharmacy'],
    statement: 'Controlled substance tracking with full chain of custody',
    howWeDeliver: 'Track controlled substances from receiving to dispensing to waste. Full audit trail. Diversion detection. DEA-compliant documentation.',
    personaPriority: { 'supply-chain': 7, 'clinical': 7, 'pharmacy': 4, 'cfo': 9, 'it': 5 },
  },

  // ═══════════════════════════════════════════════════════════
  // DELIVERY & TRANSPORTATION
  // ═══════════════════════════════════════════════════════════

  {
    id: 'fleet-logistics',
    areaId: 'delivery',
    subAreaIds: ['delivery-tracking', 'courier-dispatch'],
    statement: 'One system for your entire fleet — routes, drivers, schedules, every facility',
    howWeDeliver: 'Full TMS with route optimization, driver scheduling, and multi-stop delivery planning. Manage your entire fleet from one screen.',
    roiMetric: '3-7% fleet savings',
    personaPriority: { 'supply-chain': 1, 'clinical': 5, 'pharmacy': 4, 'cfo': 2, 'it': 3 },
  },
  {
    id: 'track-all-goods',
    areaId: 'delivery',
    subAreaIds: ['delivery-tracking', 'home-delivery'],
    statement: 'Real-time visibility for everything in transit — supplies, mail, DME, lab samples',
    howWeDeliver: 'Track everything your fleet carries between facilities. Real-time location, ETAs, proof of delivery. No more "where\'s that truck?"',
    personaPriority: { 'supply-chain': 2, 'clinical': 3, 'pharmacy': 3, 'cfo': 3, 'it': 2 },
  },
  {
    id: 'transport-cost-optimization',
    areaId: 'delivery',
    subAreaIds: ['courier-dispatch'],
    statement: 'Route optimization that actually saves money — 3-7% off transportation costs',
    howWeDeliver: 'Algorithms optimize routes, consolidate shipments, and reduce empty miles. Labor management ensures the right drivers on the right routes.',
    roiMetric: '3-7% savings',
    personaPriority: { 'supply-chain': 3, 'clinical': 6, 'pharmacy': 5, 'cfo': 1, 'it': 4 },
  },
  {
    id: 'home-delivery-tracking',
    areaId: 'delivery',
    subAreaIds: ['home-delivery'],
    statement: 'Patient home delivery with proof of delivery and real-time tracking',
    howWeDeliver: 'Support hospital-at-home, DME delivery, and patient supply programs. Patients see delivery tracking. Staff confirm delivery. Full visibility.',
    personaPriority: { 'supply-chain': 4, 'clinical': 2, 'pharmacy': 2, 'cfo': 4, 'it': 5 },
  },

  // ═══════════════════════════════════════════════════════════
  // CFO / FINANCIAL IMPACT
  // ═══════════════════════════════════════════════════════════

  {
    id: 'thirteen-percent',
    areaId: 'financial',
    subAreaIds: [],
    statement: 'Average impact: 13% of total supply chain spend',
    howWeDeliver: 'Across all Tecsys customers, the average measurable impact on total supply chain spend is 13%. Inventory reduction, labor savings, waste reduction, and revenue recovery combined.',
    roiMetric: '13% of total SC spend',
    personaPriority: { 'supply-chain': 2, 'clinical': 8, 'pharmacy': 5, 'cfo': 1, 'it': 7 },
  },
  {
    id: 'charge-capture',
    areaId: 'financial',
    subAreaIds: [],
    statement: 'Stop leaving money on the table — every item used is automatically charged',
    howWeDeliver: 'Every item scanned at point of use is automatically posted to the patient record. No manual charge entry, no missed charges, no revenue leakage.',
    personaPriority: { 'supply-chain': 6, 'clinical': 3, 'pharmacy': 4, 'cfo': 2, 'it': 5 },
  },
  {
    id: 'fewer-cancelled-cases',
    areaId: 'financial',
    subAreaIds: [],
    statement: 'Fewer cancelled cases = more revenue realized',
    howWeDeliver: 'Supply availability checked against the surgical schedule in advance. Cases don\'t get cancelled for supply reasons. Every case that runs is revenue earned.',
    personaPriority: { 'supply-chain': 7, 'clinical': 2, 'pharmacy': 9, 'cfo': 3, 'it': 11 },
  },
  {
    id: 'expiry-waste',
    areaId: 'financial',
    subAreaIds: [],
    statement: 'Stop throwing away expired product — FEFO logic and redistribution',
    howWeDeliver: 'First-expiry, first-out logic ensures oldest items move first. Expiry alerts. Redistribution workflows move products to where they\'ll be used before they expire.',
    personaPriority: { 'supply-chain': 3, 'clinical': 4, 'pharmacy': 1, 'cfo': 4, 'it': 6 },
  },

  // ═══════════════════════════════════════════════════════════
  // IT / INTEGRATION
  // ═══════════════════════════════════════════════════════════

  {
    id: 'eliminate-systems',
    areaId: 'it',
    subAreaIds: [],
    statement: 'One platform replaces tissue tracking, consignment, PAR carts, case picking, and more',
    howWeDeliver: 'All these functions live in one platform. No more point solutions stitched together with interfaces. One vendor, one platform, one data model.',
    personaPriority: { 'supply-chain': 3, 'clinical': 6, 'pharmacy': 4, 'cfo': 3, 'it': 1 },
  },
  {
    id: 'one-platform',
    areaId: 'it',
    subAreaIds: [],
    statement: 'Fewer systems = fewer interfaces = fewer things that break',
    howWeDeliver: 'Fewer systems means fewer integration points, fewer vendors to manage, and fewer maintenance headaches. One platform, not ten.',
    personaPriority: { 'supply-chain': 4, 'clinical': 7, 'pharmacy': 5, 'cfo': 4, 'it': 2 },
  },
  {
    id: 'agnostic-engine',
    areaId: 'it',
    subAreaIds: [],
    statement: 'Connects to anything — Epic, Cerner, Workday, Oracle, any ADM vendor',
    howWeDeliver: 'Not locked to any vendor. Pre-built integrations with major healthcare IT platforms. Production-tested connectors, not custom builds.',
    personaPriority: { 'supply-chain': 2, 'clinical': 4, 'pharmacy': 2, 'cfo': 5, 'it': 1 },
  },
  {
    id: 'edi-support',
    areaId: 'it',
    subAreaIds: [],
    statement: 'Full EDI support — 850, 855, 832, 856, 810 — plus GHX and DSCSA partners',
    howWeDeliver: 'Complete EDI transaction support for purchasing, acknowledgments, catalog, shipping, and invoicing. GHX connectivity. DSCSA partner integrations built in.',
    personaPriority: { 'supply-chain': 7, 'clinical': 10, 'pharmacy': 6, 'cfo': 8, 'it': 3 },
  },
  {
    id: 'analytics-platform',
    areaId: 'it',
    subAreaIds: [],
    statement: 'TecsysIQ: All your supply chain data in one analytics platform',
    howWeDeliver: 'Every module, every integration feeds into unified analytics. Custom dashboards, ML forecasting, and predictive analytics. Like the best version of Tableau — built for healthcare supply chain.',
    personaPriority: { 'supply-chain': 1, 'clinical': 3, 'pharmacy': 1, 'cfo': 1, 'it': 1 },
  },
];
