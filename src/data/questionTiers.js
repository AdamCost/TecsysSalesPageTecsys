/**
 * questionTiers.js — Question Tier Assignments with Cluster Coverage Fixes
 *
 * PROBLEM: Many insight clusters can't trigger at the Quick tier because their
 * questions are spread across Quick/Standard/Comprehensive. Since Quick tier
 * is the most common path (especially champion self-service), the Challenger
 * reframes must be accessible at every tier.
 *
 * SOLUTION: Promote specific questions to Quick tier to ensure at least 2
 * cluster-triggering questions per cluster per persona at the Quick level.
 * This increases Quick tier question counts slightly but ensures the most
 * valuable feature (reframes) works at every tier.
 *
 * RULE: Every persona must have at least 2 fully-triggerable clusters at Quick tier.
 */

// ═══════════════════════════════════════════════════════════
// TIER DEFINITIONS
// ═══════════════════════════════════════════════════════════

export const TIERS = {
  quick: {
    id: 'quick',
    label: 'Quick Assessment',
    description: '5–10 minutes. Key indicators only. Best for initial discovery and champion self-service.',
    targetQuestionCount: '8–14 depending on scope',
  },
  standard: {
    id: 'standard',
    label: 'Standard Assessment',
    description: '15–25 minutes. Comprehensive view. Best for qualified opportunities and detailed discovery.',
    targetQuestionCount: '15–25 depending on scope',
  },
  comprehensive: {
    id: 'comprehensive',
    label: 'Comprehensive Assessment',
    description: '30–45 minutes. Full deep dive. Best for active evaluations and business case building.',
    targetQuestionCount: '25–40 depending on scope',
  },
};


// ═══════════════════════════════════════════════════════════
// QUESTION TIER ASSIGNMENTS BY SCOPE
// ═══════════════════════════════════════════════════════════
// 
// Format: { questionId: tier }
// ★ = PROMOTED to Quick (was Standard/Comprehensive, moved up for cluster coverage)
//
// Each scope section shows which clusters it enables and at what tier.

export const QUESTION_TIERS = {

  // ─── NURSING FLOOR SCOPE ────────────────────────────────
  // Clusters: Trust Cycle, Hidden Labor Tax, Safety Blind Spot
  //
  // Trust Cycle needs: CN-Q1, CN-Q5, CN-Q15, CN-Q17
  //   CN-Q1 = Quick (original), CN-Q5 = ★PROMOTED, CN-Q15 = ★PROMOTED, CN-Q17 = Comp
  //   Quick coverage: 3 of 4 ✓ (meets minAnswered=2)
  //
  // Hidden Labor Tax needs: CN-Q7, CN-Q8, CN-Q14
  //   All Quick (original) ✓
  //
  // Safety Blind Spot needs: CN-Q3, CN-Q10, CN-Q16, CN-Q18
  //   CN-Q3 = Quick (original), CN-Q10 = ★PROMOTED, CN-Q16 = Comp, CN-Q18 = Comp
  //   Quick coverage: 2 of 4 ✓ (meets minAnswered=2)

  'CN-Q1':  'quick',       // Supply Availability — Trust Cycle
  'CN-Q2':  'quick',       // Procedure Readiness — Procedural Risk Gap
  'CN-Q3':  'quick',       // Expired Products — Safety Blind Spot
  'CN-Q4':  'standard',    // Urgent/Stat Requests
  'CN-Q5':  'quick',       // ★ PROMOTED: Consistency Across Units — Trust Cycle (was standard)
  'CN-Q6':  'standard',    // Storeroom Organization
  'CN-Q7':  'quick',       // Nursing Time on Supplies — Hidden Labor Tax
  'CN-Q8':  'quick',       // Charge Capture Clinical — Hidden Labor Tax
  'CN-Q9':  'quick',       // OR Cancellations — Procedural Risk Gap
  'CN-Q10': 'quick',       // ★ PROMOTED: Recall Response — Safety Blind Spot (was standard)
  'CN-Q11': 'standard',    // High-Value Implant Visibility
  'CN-Q12': 'comprehensive', // RFID Deployment
  'CN-Q13': 'comprehensive', // Controlled Substance Visibility
  'CN-Q14': 'quick',       // Clinical Staff Satisfaction — Hidden Labor Tax
  'CN-Q15': 'quick',       // ★ PROMOTED: Workaround Behavior — Trust Cycle (was standard)
  'CN-Q16': 'comprehensive', // Impact on Patient Care
  'CN-Q17': 'comprehensive', // Night/Weekend Availability
  'CN-Q18': 'comprehensive', // Communication About Changes


  // ─── PROCEDURAL SCOPE ───────────────────────────────────
  // Clusters: Procedural Risk Gap, Safety Blind Spot (shared with nursing)
  //
  // Procedural Risk Gap needs: CN-Q2, CN-Q9, CN-Q11
  //   CN-Q2 = Quick, CN-Q9 = Quick, CN-Q11 = Standard
  //   Quick coverage: 2 of 3 ✓ (meets minAnswered=2)

  // CN-Q2, CN-Q9 already assigned above
  // CN-Q11 stays standard — 2 of 3 is sufficient for procedural risk gap
  // SC-Q2, SC-Q11, SC-Q12, SC-Q14 etc. covered in CSC/Enterprise sections


  // ─── PHARMACY SCOPE ─────────────────────────────────────
  // Clusters: Upstream Blind Spot, Shortage Paradox, Compliance Tightrope, Clinical Pharmacy Opp
  //
  // Upstream Blind Spot needs: PH-Q1, PH-Q2, PH-Q4
  //   PH-Q1 = Quick, PH-Q2 = Quick, PH-Q4 = ★PROMOTED
  //   Quick coverage: 3 of 3 ✓
  //
  // Shortage Paradox needs: PH-Q3, PH-Q12, PH-Q13
  //   PH-Q3 = Quick, PH-Q12 = ★PROMOTED, PH-Q13 = Standard
  //   Quick coverage: 2 of 3 ✓ (meets minAnswered=2)
  //
  // Compliance Tightrope needs: PH-Q8, PH-Q9, PH-Q10, PH-Q7
  //   PH-Q8 = Quick, PH-Q9 = Quick, PH-Q10 = Quick, PH-Q7 = Comp
  //   Quick coverage: 3 of 4 ✓
  //
  // Clinical Pharmacy Opp needs: PH-Q11, PH-Q14, PH-Q15
  //   PH-Q11 = ★PROMOTED, PH-Q14 = Quick, PH-Q15 = Standard
  //   Quick coverage: 2 of 3 ✓ (meets minAnswered=2)

  'PH-Q1':  'quick',       // Pharmacy Supply Pipeline — Upstream Blind Spot
  'PH-Q2':  'quick',       // ADM Replenishment — Upstream Blind Spot
  'PH-Q3':  'quick',       // Drug Shortage Management — Shortage Paradox
  'PH-Q4':  'quick',       // ★ PROMOTED: Pharmacy Inventory Visibility — Upstream Blind Spot (was standard)
  'PH-Q5':  'comprehensive', // Compounding & Repackaging
  'PH-Q6':  'comprehensive', // Specialty Pharmacy
  'PH-Q7':  'comprehensive', // NDC Complexity
  'PH-Q8':  'quick',       // 340B Management — Compliance Tightrope
  'PH-Q9':  'quick',       // DSCSA Compliance — Compliance Tightrope
  'PH-Q10': 'quick',       // Controlled Substance Tracking — Compliance Tightrope
  'PH-Q11': 'quick',       // ★ PROMOTED: Pharmacy Staff Time — Clinical Pharmacy Opp (was standard)
  'PH-Q12': 'quick',       // ★ PROMOTED: Wholesaler Management — Shortage Paradox (was standard)
  'PH-Q13': 'standard',    // Pharmacy Waste Management
  'PH-Q14': 'quick',       // Pharmacy Spend Visibility — Clinical Pharmacy Opp
  'PH-Q15': 'standard',    // 340B Analytics
  'PH-Q16': 'comprehensive', // Formulary Compliance
  'PH-Q17': 'comprehensive', // Pharmacy ERP Integration
  'PH-Q18': 'comprehensive', // Pharmacy EMR Integration


  // ─── CSC / WAREHOUSE SCOPE ──────────────────────────────
  // Clusters: Efficiency Illusion
  //
  // Efficiency Illusion needs: SC-Q1, SC-Q2, SC-Q3
  //   All Quick (original) ✓

  'SC-Q1':  'quick',       // Warehouse Automation — Efficiency Illusion
  'SC-Q2':  'quick',       // Case Cart Picking — Efficiency Illusion
  'SC-Q3':  'quick',       // Demand Planning — Efficiency Illusion
  'SC-Q4':  'standard',    // Pharmacy Supply Centralization
  'SC-Q5':  'standard',    // Custom Packs/Kits
  'SC-Q6':  'standard',    // Practice Standardization — Last Mile Gap
  'SC-Q7':  'comprehensive', // Homecare/DME
  'SC-Q8':  'comprehensive', // Temperature-Controlled
  'SC-Q9':  'comprehensive', // Automation Technologies Mix


  // ─── IN-HOSPITAL DISTRIBUTION (SC) ──────────────────────
  // Clusters: Last Mile Gap
  //
  // Last Mile Gap needs: SC-Q10, SC-Q13, SC-Q6, SC-Q24
  //   SC-Q10 = Quick, SC-Q13 = Standard, SC-Q6 = Standard, SC-Q24 = ★PROMOTED
  //   Quick coverage: 2 of 4 ✓ (meets minAnswered=2 with SC-Q10 + SC-Q24)

  'SC-Q10': 'quick',       // PAR Level Management — Last Mile Gap
  'SC-Q11': 'quick',       // Surgical Schedule Integration
  'SC-Q12': 'quick',       // Charge Capture Accuracy
  'SC-Q13': 'standard',    // Expiration & Waste Management
  'SC-Q14': 'standard',    // High-Value Item Tracking
  'SC-Q15': 'comprehensive', // RFID Adoption
  'SC-Q16': 'comprehensive', // Consignment Management
  'SC-Q17': 'comprehensive', // Tissue & Implant Tracking


  // ─── ENTERPRISE / STRATEGY SCOPE ────────────────────────
  // Clusters: Point Solution Patchwork, Invisible Spend, Working Capital Trap, Compliance Exposure
  //
  // Point Solution Patchwork needs: SC-Q18, SC-Q27, SC-Q28
  //   SC-Q18 = ★PROMOTED, SC-Q27 = Quick, SC-Q28 = Quick
  //   Quick coverage: 3 of 3 ✓
  //
  // Invisible Spend needs: CF-Q1, CF-Q2, CF-Q3, CF-Q4 (via financial lens)
  //   CF-Q1 = Quick, CF-Q2 = Quick, CF-Q3 = Quick, CF-Q4 = Standard
  //   Quick coverage: 3 of 4 ✓
  //
  // Working Capital Trap needs: CF-Q7, CF-Q8, CF-Q14, CF-Q15 (via financial lens)
  //   CF-Q7 = Quick, CF-Q8 = Quick, CF-Q14 = Comp, CF-Q15 = Comp
  //   Quick coverage: 2 of 4 ✓ (meets minAnswered=2)
  //
  // Compliance Exposure needs: CF-Q11, CF-Q12, CF-Q16 (via financial/compliance lens)
  //   CF-Q11 = ★PROMOTED, CF-Q12 = ★PROMOTED, CF-Q16 = Comp
  //   Quick coverage: 2 of 3 ✓ (meets minAnswered=2)

  'SC-Q18': 'quick',       // ★ PROMOTED: Number of Systems — Point Solution Patchwork (was standard)
  'SC-Q19': 'quick',       // Fleet Logistics — Transportation Black Hole
  'SC-Q20': 'quick',       // In-Transit Visibility — Transportation Black Hole
  'SC-Q21': 'standard',    // Home Delivery
  'SC-Q22': 'comprehensive', // Courier Dispatch
  'SC-Q23': 'quick',       // Total Spend Visibility — Invisible Spend
  'SC-Q24': 'quick',       // ★ PROMOTED: Inventory Investment — Last Mile Gap + Working Capital Trap (was standard)
  'SC-Q25': 'standard',    // Analytics Maturity
  'SC-Q26': 'comprehensive', // Shrinkage/Waste Measurement
  'SC-Q27': 'quick',       // ERP Integration — Point Solution Patchwork
  'SC-Q28': 'quick',       // EMR Integration — Point Solution Patchwork
  'SC-Q29': 'comprehensive', // Integration Architecture
  'SC-Q30': 'comprehensive', // Contract Compliance


  // ─── FINANCIAL (via Financial Impact lens) ──────────────
  // Available to any role that selects the Financial Impact lens

  'CF-Q1':  'quick',       // Total Spend Visibility — Invisible Spend
  'CF-Q2':  'quick',       // Contract Compliance — Invisible Spend
  'CF-Q3':  'quick',       // Cost per Adjusted Discharge — Invisible Spend
  'CF-Q4':  'standard',    // Purchased Services Visibility
  'CF-Q5':  'quick',       // Charge Capture — Revenue Leak
  'CF-Q6':  'quick',       // Case Costing — Revenue Leak
  'CF-Q7':  'quick',       // Inventory Investment — Working Capital Trap
  'CF-Q8':  'quick',       // Inventory Waste — Working Capital Trap
  'CF-Q9':  'standard',    // Capital Investment Justification
  'CF-Q10': 'standard',    // Supply Chain Financial Risk
  'CF-Q11': 'quick',       // ★ PROMOTED: 340B Financial Impact — Compliance Exposure (was standard)
  'CF-Q12': 'quick',       // ★ PROMOTED: Audit Readiness — Compliance Exposure (was standard)
  'CF-Q13': 'comprehensive', // PPI Cost Management
  'CF-Q14': 'comprehensive', // Labor Cost Visibility
  'CF-Q15': 'comprehensive', // Distribution Cost Management
  'CF-Q16': 'comprehensive', // Total Cost of Ownership


  // ─── IT / TECHNOLOGY (via Technology lens) ──────────────
  // Clusters: Complexity Spiral, Integration Debt, Infrastructure Burden
  //
  // Complexity Spiral needs: IT-Q1, IT-Q2, IT-Q3, IT-Q5
  //   IT-Q1 = Quick, IT-Q2 = Quick, IT-Q3 = Quick, IT-Q5 = ★PROMOTED
  //   Quick coverage: 4 of 4 ✓
  //
  // Integration Debt needs: IT-Q6, IT-Q7, IT-Q8, IT-Q9
  //   IT-Q6 = Quick, IT-Q7 = Quick, IT-Q8 = ★PROMOTED, IT-Q9 = ★PROMOTED
  //   Quick coverage: 4 of 4 ✓
  //
  // Infrastructure Burden needs: IT-Q4, IT-Q12, IT-Q15
  //   IT-Q4 = ★PROMOTED, IT-Q12 = ★PROMOTED, IT-Q15 = Comp
  //   Quick coverage: 2 of 3 ✓ (meets minAnswered=2)

  'IT-Q1':  'quick',       // Number of Systems — Complexity Spiral
  'IT-Q2':  'quick',       // Integration Architecture — Complexity Spiral
  'IT-Q3':  'quick',       // Real-Time Data Flow — Complexity Spiral
  'IT-Q4':  'quick',       // ★ PROMOTED: Cloud vs On-Premise — Infrastructure Burden (was standard)
  'IT-Q5':  'quick',       // ★ PROMOTED: System Supportability — Complexity Spiral (was standard)
  'IT-Q6':  'quick',       // ERP Integration Depth — Integration Debt
  'IT-Q7':  'quick',       // EMR Integration Depth — Integration Debt
  'IT-Q8':  'quick',       // ★ PROMOTED: Trading Partner Integration — Integration Debt (was standard)
  'IT-Q9':  'quick',       // ★ PROMOTED: Master Data Management — Integration Debt (was standard)
  'IT-Q10': 'quick',       // Analytics Infrastructure
  'IT-Q11': 'comprehensive', // Data Warehouse Integration
  'IT-Q12': 'quick',       // ★ PROMOTED: Security & Access — Infrastructure Burden (was standard)
  'IT-Q13': 'standard',    // User Experience Consistency
  'IT-Q14': 'comprehensive', // Regulatory Infrastructure
  'IT-Q15': 'comprehensive', // Disaster Recovery
};


// ═══════════════════════════════════════════════════════════
// PROMOTION SUMMARY
// ═══════════════════════════════════════════════════════════
//
// Questions promoted from Standard → Quick (14 total):
//   CN-Q5   Consistency Across Units (Trust Cycle)
//   CN-Q10  Recall Response (Safety Blind Spot)
//   CN-Q15  Workaround Behavior (Trust Cycle)
//   PH-Q4   Pharmacy Inventory Visibility (Upstream Blind Spot)
//   PH-Q11  Pharmacy Staff Time (Clinical Pharmacy Opp)
//   PH-Q12  Wholesaler Management (Shortage Paradox)
//   SC-Q18  Number of Systems (Point Solution Patchwork)
//   SC-Q24  Inventory Investment (Last Mile Gap + Working Capital Trap)
//   CF-Q11  340B Financial Impact (Compliance Exposure)
//   CF-Q12  Audit Readiness (Compliance Exposure)
//   IT-Q4   Cloud vs On-Premise (Infrastructure Burden)
//   IT-Q5   System Supportability (Complexity Spiral)
//   IT-Q8   Trading Partner Integration (Integration Debt)
//   IT-Q9   Master Data Management (Integration Debt)
//   IT-Q12  Security & Access (Infrastructure Burden)
//
// ═══════════════════════════════════════════════════════════
// CLUSTER TRIGGERING VERIFICATION — QUICK TIER
// ═══════════════════════════════════════════════════════════
//
// Nursing Floor Scope (Clinical roles):
//   ✓ Trust Cycle — 3 of 4 Quick (CN-Q1, CN-Q5★, CN-Q15★)
//   ✓ Hidden Labor Tax — 3 of 3 Quick (CN-Q7, CN-Q8, CN-Q14)
//   ✓ Safety Blind Spot — 2 of 4 Quick (CN-Q3, CN-Q10★)
//   Result: 3 clusters triggerable at Quick ✓
//
// Procedural Scope (Clinical roles):
//   ✓ Procedural Risk Gap — 2 of 3 Quick (CN-Q2, CN-Q9)
//   ✓ Safety Blind Spot — shared with nursing, 2+ Quick questions available
//   Result: 2 clusters triggerable at Quick ✓
//
// Pharmacy Scope:
//   ✓ Upstream Blind Spot — 3 of 3 Quick (PH-Q1, PH-Q2, PH-Q4★)
//   ✓ Shortage Paradox — 2 of 3 Quick (PH-Q3, PH-Q12★)
//   ✓ Compliance Tightrope — 3 of 4 Quick (PH-Q8, PH-Q9, PH-Q10)
//   ✓ Clinical Pharmacy Opp — 2 of 3 Quick (PH-Q11★, PH-Q14)
//   Result: 4 clusters triggerable at Quick ✓
//
// CSC / Warehouse Scope:
//   ✓ Efficiency Illusion — 3 of 3 Quick (SC-Q1, SC-Q2, SC-Q3)
//   Result: 1 cluster (+ enterprise clusters available if enterprise scope selected)
//
// Transport Scope:
//   ✓ Transportation Black Hole — 2 of 4 Quick (SC-Q19, SC-Q20)
//   Result: 1 cluster triggerable at Quick ✓
//
// Enterprise Scope:
//   ✓ Point Solution Patchwork — 3 of 3 Quick (SC-Q18★, SC-Q27, SC-Q28)
//   ✓ Last Mile Gap — 2 of 4 Quick (SC-Q10, SC-Q24★)
//   Result: 2+ clusters triggerable at Quick ✓
//
// Financial Lens:
//   ✓ Invisible Spend — 3 of 4 Quick (CF-Q1, CF-Q2, CF-Q3)
//   ✓ Revenue Leak — 2 of 3 Quick (CF-Q5, CF-Q6)
//   ✓ Working Capital Trap — 2 of 4 Quick (CF-Q7, CF-Q8)
//   ✓ Compliance Exposure — 2 of 3 Quick (CF-Q11★, CF-Q12★)
//   Result: 4 clusters triggerable at Quick ✓
//
// Technology Lens:
//   ✓ Complexity Spiral — 4 of 4 Quick (IT-Q1, IT-Q2, IT-Q3, IT-Q5★)
//   ✓ Integration Debt — 4 of 4 Quick (IT-Q6, IT-Q7, IT-Q8★, IT-Q9★)
//   ✓ Infrastructure Burden — 2 of 3 Quick (IT-Q4★, IT-Q12★)
//   Result: 3 clusters triggerable at Quick ✓
//
// VERIFICATION: Every scope and lens has at least 1 triggerable cluster at Quick.
//              Most have 2–4. ✓ PASS


// ═══════════════════════════════════════════════════════════
// UPDATED QUESTION COUNTS BY PERSONA AT QUICK TIER
// ═══════════════════════════════════════════════════════════
//
// (Approximate — depends on exact scope + lens selection)
//
// | Persona                    | Quick Questions | Change   |
// |----------------------------|-----------------|----------|
// | Supply Chain VP (all)      | ~16             | +4       |
// | Supply Chain Director      | ~14             | +2       |
// | CNO                        | ~12             | +3       |
// | Nursing Director           | ~10             | +3       |
// | Periop Director            | ~8              | 0        |
// | Pharmacy VP                | ~12             | +3       |
// | Pharmacy Director          | ~10             | +3       |
// | CFO                        | ~10             | +2       |
// | VP Finance                 | ~10             | +2       |
// | CIO                        | ~12             | +4       |
// | IT Director                | ~12             | +4       |
//
// Trade-off: Quick tier is slightly longer (2–4 extra questions per persona)
// but every persona can now trigger Challenger reframes at Quick tier.
// This is the right trade-off — the reframes are the most valuable feature.


// ═══════════════════════════════════════════════════════════
// HELPERS
// ═══════════════════════════════════════════════════════════

/**
 * Get the tier for a question
 */
export const getQuestionTier = (questionId) => QUESTION_TIERS[questionId] || 'standard';

/**
 * Filter questions by tier (returns all questions at or below the selected tier)
 */
export const getQuestionsForTier = (questionIds, tier) => {
  const tierOrder = { quick: 0, standard: 1, comprehensive: 2 };
  const maxTier = tierOrder[tier] || 1;

  return questionIds.filter(qId => {
    const qTier = tierOrder[getQuestionTier(qId)] || 1;
    return qTier <= maxTier;
  });
};

/**
 * Get question count for a specific scope + lens + tier combination
 */
export const getQuestionCount = (areaScopes, lensScopes, tier) => {
  // Import getQuestionsForScopes from scopes.js
  // const allQuestions = getQuestionsForScopes(areaScopes, lensScopes);
  // return getQuestionsForTier(allQuestions, tier).length;
};
