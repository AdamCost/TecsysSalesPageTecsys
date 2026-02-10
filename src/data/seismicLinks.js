export const seismicLinks = {
  'supply-chain': [
    { title: 'Supply Chain Visibility Platform', url: 'https://seismic.com/demo/supply-chain-visibility' },
    { title: 'Inventory Optimization Guide', url: 'https://seismic.com/resources/inventory-optimization' },
    { title: 'Cost Reduction Playbook', url: 'https://seismic.com/resources/sc-cost-reduction' },
  ],
  'clinical': [
    { title: 'Clinical Labor Recovery ROI', url: 'https://seismic.com/demo/clinical-labor-recovery' },
    { title: 'Nurse Satisfaction Case Study', url: 'https://seismic.com/resources/nurse-satisfaction' },
    { title: 'Patient Care Impact Report', url: 'https://seismic.com/resources/patient-care-impact' },
  ],
  'pharmacy': [
    { title: 'Pharmacy Consolidation Strategy', url: 'https://seismic.com/demo/pharmacy-consolidation' },
    { title: '340B Compliance Guide', url: 'https://seismic.com/resources/340b-compliance' },
    { title: 'DSCSA Implementation Blueprint', url: 'https://seismic.com/resources/dscsa-blueprint' },
  ],
  'cfo': [
    { title: 'Supply Chain Financial Impact Model', url: 'https://seismic.com/tools/sc-roi-calculator' },
    { title: '13% Savings Benchmark', url: 'https://seismic.com/resources/13-percent-savings' },
    { title: 'Revenue Recovery Opportunities', url: 'https://seismic.com/resources/revenue-recovery' },
  ],
  'it': [
    { title: 'Platform Consolidation Roadmap', url: 'https://seismic.com/demo/platform-consolidation' },
    { title: 'Integration Architecture Guide', url: 'https://seismic.com/resources/integration-architecture' },
    { title: 'ERP/EMR Connectivity Matrix', url: 'https://seismic.com/resources/connectivity-matrix' },
  ],
};

export const commonObjections = {
  'supply-chain': [
    {
      objection: "We already have a WMS. Why do we need another system?",
      rebuttal: 'Your WMS handles warehouse operations, but Tecsys is the complete health system supply chain platform. We connect your WMS to hospitals, clinics, pharmacies, and delivery — plus give you visibility into consignment, 340B, DSCSA, and everything that moves. One platform for the entire supply network, not separate point solutions.',
    },
    {
      objection: 'Will this disrupt our current operations?',
      rebuttal: 'No. Tecsys has a phased implementation model. You start where you are — maybe PPE and med/surg — and grow into case carts, pharmacy, and specialty items over time. We work with your existing workflows, not against them.',
    },
    {
      objection: 'How long is the implementation?',
      rebuttal: 'Depends on scope. A single warehouse can go live in 90-120 days. Multi-facility rollouts take longer, but we can do phased rollouts by location or by item category to minimize disruption.',
    },
    {
      objection: 'What about the learning curve for our team?',
      rebuttal: 'We provide comprehensive training and ongoing support. Most users get productive in their first week. The system is designed for warehouse and supply chain professionals, so it feels natural to your team.',
    },
  ],
  'clinical': [
    {
      objection: "Nurses don't have time to scan things. Will this add burden?",
      rebuttal: 'The opposite. Automated replenishment and RFID cabinets reduce the need for nurses to count, order, and search for supplies. Nurses interact minimally — often not at all with RFID. The system removes supply work from nursing, giving them more time for patient care.',
    },
    {
      objection: 'How do you prevent stockouts if we reduce inventory?',
      rebuttal: 'Demand-driven replenishment with safety stock optimization. The system predicts what you need based on your patient population, census, and procedures. It orders before you run out. Clinical teams stop hoarding because they trust the system to restock reliably.',
    },
    {
      objection: "We're worried about clinicians not adopting this.",
      rebuttal: 'Clinical adoption comes when supplies just work. When nurses never run out of critical items, when OR cases never get cancelled for missing supplies, when their workday gets easier — they adopt. We focus on outcomes, not adoption campaigns.',
    },
  ],
  'pharmacy': [
    {
      objection: 'Our pharmacy is already running fine. Why centralize?',
      rebuttal: 'Centralization isn\'t forced. But when you centralize 80-90% of purchasing, repackaging, and compounding to the CSC, hospital pharmacies focus on patient care, not logistics. You get better 340B compliance, lower shrinkage, and reduced inventory investment.',
    },
    {
      objection: 'How do we handle 340B compliance across multiple facilities?',
      rebuttal: 'Tecsys has built-in 340B management with GPO prohibition accumulator logic. Every order is automatically checked against your 340B contract terms and GPO restrictions. No more spreadsheets.',
    },
    {
      objection: 'DSCSA is complex. Can Tecsys really handle it?',
      rebuttal: 'Yes. We have integrated partnerships with LSPedia, Tracelink, Inmar, and EPCIS providers. Full track-and-trace from manufacturer to patient, automatic recall readiness, and regulatory compliance built in.',
    },
  ],
  'cfo': [
    {
      objection: 'What if the ROI doesn\'t materialize?',
      rebuttal: 'We offer success metrics tied to your implementation. The 13% average impact on supply chain spend is conservative — it includes 6-12% CSC savings, 8-10% perioperative value, 3-7% fleet savings, and inventory optimization. We track these metrics actively during implementation.',
    },
    {
      objection: 'What are the hidden costs?',
      rebuttal: 'There are no hidden costs. Our pricing is transparent: platform licensing, hardware (if you choose RFID cabinets or smart lockers — optional), and professional services for implementation. We don\'t nickel-and-dime you on integrations or support.',
    },
    {
      objection: 'How quickly do we see payback?',
      rebuttal: 'Depends on your starting point. Some customers see payback in 18-24 months. Others see it faster through labor savings and inventory reduction. We model your specific scenario during the sales process.',
    },
  ],
  'it': [
    {
      objection: 'We have Epic, Oracle, and Workday. Can Tecsys integrate with all of them?',
      rebuttal: 'Yes. We have pre-built, production-tested integrations with all three. Epic is embedded as a tab inside Tecsys. Oracle and Workday use modern API-based connectivity. We connect to your systems, not replace them.',
    },
    {
      objection: 'Won\'t this add complexity to our IT environment?',
      rebuttal: 'The opposite. We consolidate multiple systems into one. Instead of managing tissue tracking software, consignment tracking software, case picking software, and general WMS separately, you have one platform that does all of it. Fewer vendors, fewer interfaces, fewer things to maintain.',
    },
    {
      objection: 'What about data security and compliance?',
      rebuttal: 'Tecsys is HIPAA-compliant, SOC 2 Type II certified, and deployed on AWS with full encryption. We handle PHI safely. Plus, we have audit trails and role-based access controls built in.',
    },
  ],
};
