/**
 * insightClusters.js — All 19 Insight Clusters with Role-Specific Challenger Reframes
 *
 * Each cluster groups 2–4 related questions that together reveal a pattern.
 * When the average score of answered questions in the cluster falls at or below
 * the trigger threshold, the reframe surfaces in the "What Your Scores Are
 * Really Telling You" section.
 *
 * STRUCTURE PER CLUSTER:
 * - id, name, scopes (which area scopes this cluster is relevant to)
 * - questionIds (which questions form the cluster)
 * - triggerThreshold (default 3.0, customized per cluster)
 * - minAnsweredToTrigger (minimum questions answered to activate — critical for Quick tier)
 * - priority (used as tiebreaker when multiple clusters have same avg score; lower = higher priority)
 * - framings: object keyed by framingKey (from roles.js) with:
 *     - hook: one-sentence teaser (always visible)
 *     - warmer: validates what they believe
 *     - reframe: redefines the real problem
 *     - evidence: data and patterns
 *     - costOfInaction: what it's costing them
 *     - newWay: how leading organizations solved it
 *     - howWeEnableIt: Tecsys's role
 */

export const INSIGHT_CLUSTERS = [

  // ═══════════════════════════════════════════════════════════
  // CLUSTER GROUP: CLINICAL / NURSING FLOOR
  // ═══════════════════════════════════════════════════════════

  // ─── CLUSTER 1: THE TRUST CYCLE ─────────────────────────
  {
    id: 'trust-cycle',
    name: 'The Trust Cycle',
    scopes: ['nursing'],
    questionIds: ['CN-Q1', 'CN-Q5', 'CN-Q15', 'CN-Q17'],
    triggerThreshold: 3.0,
    minAnsweredToTrigger: 2,
    priority: 1,

    framings: {
      'clinical-executive': {
        hook: 'Your supply availability issues aren\'t a quantity problem — they\'re a trust problem that\'s driving hoarding behavior across your system.',
        warmer: 'You\'re right to be concerned about supply availability. It directly impacts nurse satisfaction, patient experience, and your ability to maintain staffing ratios.',
        reframe: 'But the issue at most health systems isn\'t that there\'s not enough inventory — it\'s that there\'s too much of the wrong inventory in the wrong places. When replenishment is unreliable, clinical staff start hoarding. They build personal stashes and take extra when items are available because they don\'t trust the system. This creates a self-reinforcing cycle: hoarding causes artificial shortages, which confirms the belief that supplies are unreliable, which drives more hoarding. Your total enterprise inventory may be 15–30% higher than you think — it\'s just not where it needs to be.',
        evidence: 'We consistently see this pattern across health systems. Increasing PAR levels doesn\'t solve it — staff still hoard because the fundamental issue is trust, not quantity. Some organizations have reported 40–60% reduction in hoarding behavior within the first year of implementing demand-driven replenishment. The key was making replenishment visible and automatic so clinical staff could see that the system was working.',
        costOfInaction: 'Every unit that hoards is pulling inventory out of the managed supply chain. That\'s working capital you can\'t see, products expiring in hidden caches, and inconsistency between units that makes float staffing harder. It also means your supply chain data is wrong — consumption patterns are masked by hoarding behavior, which means your demand planning is based on false signals.',
        newWay: 'The organizations that broke this cycle didn\'t start by ordering more. They made replenishment visible, reliable, and automatic. When nurses can see that items are being tracked and restocked based on actual consumption — not static PAR levels set months ago — hoarding behavior drops dramatically. Consistency across units and facilities reinforces the trust: a nurse floating to any unit finds the same system working the same way.',
        howWeEnableIt: 'Tecsys POU tracks consumption at the point of use and drives automated, demand-based replenishment. PAR levels adjust dynamically based on actual usage patterns, census, and scheduled procedures. Clinical staff can see inventory status in real time. The result: reliable supply availability that earns clinical trust and eliminates the need for workarounds.',
      },

      'clinical-director-medsurg': {
        hook: 'Your nurses are hoarding supplies because they\'ve learned they can\'t count on the storeroom — and that\'s masking the real availability problem.',
        warmer: 'You know your units better than anyone, and you\'re right that supply availability is inconsistent. Your staff have developed workarounds because they\'re resourceful. That\'s not the problem.',
        reframe: 'The problem is that those workarounds are making everything worse. When staff hoard, they pull inventory off the shelves before the replenishment system sees it\'s needed. The storeroom looks stocked to supply chain, but your nurses know certain items are already claimed. New staff or float nurses don\'t know where the secret stashes are, so they experience stockouts that the "regulars" don\'t. The inconsistency between units isn\'t a staffing issue — it\'s a trust issue. Units with reliable restocking don\'t hoard. Units with unreliable restocking do.',
        evidence: 'When health systems measure the actual inventory spread across a nursing unit — including closets, drawers, behind desks, and under counters — the total is typically 15–30% higher than what\'s tracked in any system. That hidden inventory expires, gets damaged, and creates artificial demand signals that keep the restocking problems going.',
        costOfInaction: 'Your staff are spending time managing workarounds instead of caring for patients. Float nurses struggle because every unit is different. And the supply chain team thinks the floor is fine because their numbers look normal — they can\'t see the hoarding that\'s compensating for their gaps.',
        newWay: 'The units that solve this make replenishment visible to nursing staff. When a nurse can see "this item was restocked 2 hours ago and will be checked again at 3pm," they stop hiding extras. Consistency matters too — same layout, same products, same process in every storeroom so float staff can work anywhere.',
        howWeEnableIt: 'Tecsys POU provides consumption-based replenishment that nursing staff can actually see working. Real-time inventory visibility, automated restocking triggers, and standardized storeroom management across all units. Your staff stop compensating for a broken system because the system stops being broken.',
      },

      'clinical-manager-medsurg': {
        hook: 'Your team has built workarounds to survive supply gaps — but those workarounds are actually making the problem worse.',
        warmer: 'You see this every shift. Your experienced staff know where to find things, who to call, which storeroom to check when your unit is out. They\'re good at it. That\'s not the issue.',
        reframe: 'The issue is that every item your team hides in a drawer is an item that doesn\'t get restocked through normal channels. Supply chain sees your PAR bin as stocked. Your team knows it\'s already spoken for. New hires and float nurses don\'t know the workarounds, so they run into stockouts your regulars never see. The inconsistency isn\'t about people — it\'s about a replenishment system that isn\'t trustworthy enough to stop the hoarding.',
        evidence: 'When we help units audit their total inventory — including the unofficial stashes — the average unit has 20–40% more product than what\'s in any tracking system. Most of it is common items that should always be available through normal restocking.',
        costOfInaction: 'Your time. You spend hours every week managing supply issues instead of managing your team and your patients. Your newer staff are frustrated because they can\'t find what they need. And night shift is always worse because there\'s no supply chain backup.',
        newWay: 'Units that fix this get automated replenishment that works 24/7 — not just when the supply tech is on shift. Staff can see what\'s on the shelf and what\'s coming. When the system is reliable, the workarounds disappear on their own.',
        howWeEnableIt: 'Tecsys POU automates replenishment based on what\'s actually being used on your unit. It works around the clock. Your team stops hoarding because they don\'t need to — the shelf has what they need when they need it.',
      },

      'supply-chain-executive': {
        hook: 'Your inventory levels look right in the system, but your clinical areas are telling a different story — and the gap is a trust problem.',
        warmer: 'Your warehouse metrics are likely solid. Fill rates look good. Order fulfillment is on track. From the CSC perspective, clinical areas are being served.',
        reframe: 'But the clinical experience doesn\'t match your dashboard. Nurses hoard because they\'ve learned that PAR replenishment is unreliable — especially off-hours, weekends, and for items with variable demand. Every hidden stash is inventory your system doesn\'t see. That means your demand planning is based on artificially inflated consumption (hoarding pulls) and your actual availability is worse than your data suggests.',
        evidence: 'Across health systems, we find 15–30% more inventory on nursing units than any supply chain system shows. That\'s working capital sitting in closets expiring. And the hoarding creates false demand signals that keep PAR levels higher than they need to be — you\'re overstocking based on data distorted by the hoarding behavior itself.',
        costOfInaction: 'Clinical leadership thinks supply chain is failing them. Your data says otherwise. The disconnect erodes your credibility and makes it harder to get funding for the technology that would actually fix it. Meanwhile, the hidden inventory represents real working capital that nobody is managing.',
        newWay: 'The solution isn\'t more inventory or higher PARs — it\'s smarter replenishment. Demand-driven, consumption-based, visible to clinical staff. When replenishment earns trust, hoarding stops, your data gets clean, and your PAR levels can actually optimize.',
        howWeEnableIt: 'Tecsys POU provides consumption-based replenishment at the point of use — visible, reliable, and automatic. PAR levels adjust dynamically. Clinical staff can see the system working. Your supply chain data becomes trustworthy because it reflects reality instead of compensatory behavior.',
      },

      'supply-chain-director': {
        hook: 'Your PAR levels might be set correctly — but they\'re being gamed by clinical staff who don\'t trust the replenishment cycle.',
        warmer: 'You\'ve invested time setting PAR levels. You run regular replenishment. Your fill rates from the warehouse look fine.',
        reframe: 'The problem is downstream of your metrics. Clinical staff are pulling extra during restocking windows and storing it informally. Your PAR bins empty faster than consumption justifies, which makes it look like you need higher PARs — but the excess is sitting in hidden caches, not being used. When you raise PARs to compensate, the hoarding adjusts upward too. It\'s a cycle that no amount of PAR adjustment fixes.',
        evidence: 'Informal audits of nursing units typically reveal 20–40% more product than tracked inventory. That\'s overstated consumption in your data, inflated PARs, and real expiration waste from items that expire before they\'re found.',
        costOfInaction: 'You\'re carrying more inventory than needed and getting blamed for stockouts that are actually caused by hoarding. Your PAR optimization is working against false data. And your clinical stakeholders are frustrated despite your team doing their job.',
        newWay: 'Switch from cycle-based replenishment (restock every X hours) to consumption-based replenishment (restock when items are used). When clinical staff see that using an item triggers its replacement, they stop stockpiling.',
        howWeEnableIt: 'Tecsys POU tracks real-time consumption and triggers replenishment automatically. Staff can see the system responding. Trust builds. Hoarding drops. Your data gets clean. Your PARs actually optimize.',
      },

      'default': {
        hook: 'Supply availability issues are often a trust problem, not a quantity problem — and the workarounds are making it worse.',
        warmer: 'Supply availability matters to every part of the organization. When clinical areas can\'t find what they need, everyone feels it.',
        reframe: 'Most health systems have more inventory than they think — it\'s just in the wrong places. When replenishment is unreliable, staff hoard. Hoarding creates artificial shortages. Shortages confirm that the system is unreliable. The cycle reinforces itself.',
        evidence: 'Health systems typically find 15–30% more inventory on clinical units than any system tracks. This hidden inventory expires, creates false demand signals, and drives PAR levels higher than needed.',
        costOfInaction: 'Working capital is trapped in hidden inventory. Clinical staff waste time on workarounds. Supply chain data is distorted. And the trust gap between supply chain and clinical teams grows.',
        newWay: 'Leading organizations break the cycle with consumption-based replenishment that\'s visible, reliable, and automatic. When staff trust the system, workarounds disappear.',
        howWeEnableIt: 'Tecsys POU provides demand-driven replenishment at the point of use, visible to clinical staff, with PAR levels that adjust dynamically based on actual consumption.',
      },
    },
  },


  // ─── CLUSTER 2: THE HIDDEN LABOR TAX ────────────────────
  {
    id: 'hidden-labor-tax',
    name: 'The Hidden Labor Tax',
    scopes: ['nursing'],
    questionIds: ['CN-Q7', 'CN-Q8', 'CN-Q14'],
    triggerThreshold: 3.0,
    minAnsweredToTrigger: 2,
    priority: 2,

    framings: {
      'clinical-executive': {
        hook: 'Your nurses are spending 15–25% of their shift on supply tasks — and the cost goes far beyond the labor hours.',
        warmer: 'You know supply management takes nursing time. It\'s been an accepted part of the job for years.',
        reframe: 'But the actual time is almost always higher than leadership estimates. When measured systematically — counting, restocking, searching, documenting usage, calling central supply — nursing time on supply tasks typically runs 15–25% of shift time, not the 5–10% most leaders assume. For a 400-bed hospital with 1,200 nursing FTEs, that\'s 180–300 full-time nurse equivalents doing supply chain work.',
        evidence: 'But the labor math isn\'t even the biggest issue. Supply frustration shows up consistently in engagement surveys and exit interviews. In a market where replacing a single nurse costs $46,000–$88,000, every point of frustration matters. And when clinicians are busy and supply documentation is manual, it gets skipped — that\'s both a charge capture gap (revenue) and a clinical documentation gap (quality).',
        costOfInaction: 'You\'re paying clinical labor rates for supply chain tasks. You\'re losing nurses partly because of supply frustration. And you\'re missing charges because manual documentation gets deprioritized during busy shifts. It\'s a cost you\'re paying three times.',
        newWay: 'The target isn\'t "less time on supplies" — it\'s making supplies invisible infrastructure that just works. Automated replenishment so nobody counts. Point-of-use capture so nobody documents manually. The supply chain should be like running water: always there, never something you think about.',
        howWeEnableIt: 'Tecsys POU captures consumption automatically — barcode, RFID, or weight-based — with minimal clinical effort. Replenishment is automated. Charge capture flows to billing without manual documentation. Nurses do nursing.',
      },

      'clinical-director-medsurg': {
        hook: 'Your staff spend far more time on supply tasks than you\'d estimate — and it\'s a hidden driver of dissatisfaction and turnover.',
        warmer: 'Supply tasks are part of the job. Your team handles it. But you hear the complaints.',
        reframe: 'When you actually track it — every search for a missing item, every count, every call to central supply, every charge sheet — it adds up to 15–25% of shift time. Your experienced nurses absorb it. Your new nurses get overwhelmed. And the ones who leave mention it in exit interviews.',
        evidence: 'At $46,000–$88,000 per nurse to replace, retention matters more than almost anything else. Supply frustration alone doesn\'t drive turnover — but it compounds every other frustration. And when the floor is busy, the first thing that gets skipped is supply documentation, which means charges get missed.',
        costOfInaction: 'Every hour spent on supplies is an hour not spent on patients. Satisfaction scores reflect it. Engagement surveys reflect it. And the charge capture gaps cost real revenue.',
        newWay: 'Automate what shouldn\'t require a clinical license. Replenishment should happen without anyone counting. Charge capture should happen without anyone filling out a form.',
        howWeEnableIt: 'Tecsys POU automates replenishment and captures usage at the point of consumption — giving your nurses back hours per shift for patient care.',
      },

      'supply-chain-executive': {
        hook: 'Your lean supply chain staffing is actually costing more — because clinical staff are filling the gap at 2–3x the hourly rate.',
        warmer: 'You\'ve managed supply chain headcount carefully. Your team is efficient.',
        reframe: 'But the work didn\'t disappear — it shifted to clinical staff. Every time a nurse counts a shelf, searches for an item, or manually documents usage, that\'s clinical labor doing supply chain work. At 2–3x the cost per hour. The "savings" from lean supply chain staffing are more than offset by hidden clinical labor cost that nobody measures because it\'s buried in nursing budgets.',
        evidence: 'Nursing leadership estimates 5–10% of shift time on supply tasks. Actual measurement consistently shows 15–25%. For a mid-size hospital, that\'s the equivalent of 50–100 full-time nurses doing supply chain work. That labor cost dwarfs most supply chain technology investments.',
        costOfInaction: 'You\'re invisible to the problem because it shows up in someone else\'s budget. But when the CNO pushes for supply chain improvements, this is what they\'re reacting to — even if they can\'t quantify it precisely.',
        newWay: 'Automate the point-of-use processes so clinical staff don\'t perform supply chain tasks. The ROI calculation should include clinical labor recovery, not just supply chain efficiency.',
        howWeEnableIt: 'Tecsys POU eliminates manual counting, searching, and documentation for clinical staff. The business case writes itself when you quantify the clinical labor being redirected back to patient care.',
      },

      'finance-executive': {
        hook: 'There\'s a labor cost hiding in your nursing budget that\'s actually a supply chain cost — and it\'s bigger than most supply chain technology investments.',
        warmer: 'Your labor costs are your biggest line item. You watch them carefully.',
        reframe: 'But 15–25% of nursing shift time is consumed by supply chain tasks — counting, restocking, searching, documenting. That\'s clinical labor at clinical rates doing non-clinical work. For a 400-bed hospital, that\'s 180–300 FTE-equivalents of nursing time. You\'re paying for it, but it\'s not on any supply chain P&L — it\'s buried in nursing labor budgets.',
        evidence: 'At an average loaded cost of $45–$65 per RN hour, even a 5-percentage-point reduction in supply task time returns millions annually. Meanwhile, the charge capture that gets skipped during busy shifts represents 3–8% of procedural supply spend in missed revenue.',
        costOfInaction: 'You\'re funding supply chain operations through your most expensive labor line and losing revenue through documentation gaps. Both are invisible in standard reporting.',
        newWay: 'Quantify the hidden clinical labor cost. Then invest in automation that gives it back. The ROI on supply chain technology should be measured against total labor impact — not just supply chain department savings.',
        howWeEnableIt: 'Tecsys POU automates the supply chain tasks that clinical staff currently perform. Replenishment, tracking, and charge capture happen automatically. The clinical labor is returned to clinical work. The missed charges are captured.',
      },

      'default': {
        hook: 'Clinical staff spend 15–25% of their shift on supply tasks — far more than most organizations realize.',
        warmer: 'Supply tasks are an accepted part of clinical work. They always have been.',
        reframe: 'But the time adds up to hundreds of FTE-equivalents of clinical labor doing non-clinical work. And the downstream effects — burnout, turnover, missed charges, documentation gaps — compound the cost far beyond the hours themselves.',
        evidence: 'Replacing a single nurse costs $46,000–$88,000. Missed charge capture runs 3–8% of procedural supply spend. Both are driven partly by supply burden on clinical staff.',
        costOfInaction: 'Clinical labor at clinical rates performing supply chain tasks. Revenue leaking through documentation gaps. Staff satisfaction eroding with every hunt for a missing item.',
        newWay: 'Automate replenishment, tracking, and charge capture so clinical staff never think about supplies.',
        howWeEnableIt: 'Tecsys POU captures consumption and drives replenishment automatically — giving clinical staff back hours per shift for patient care.',
      },
    },
  },


  // ─── CLUSTER 3: THE PROCEDURAL RISK GAP ─────────────────
  {
    id: 'procedural-risk-gap',
    name: 'The Procedural Risk Gap',
    scopes: ['procedural'],
    questionIds: ['CN-Q2', 'CN-Q9', 'CN-Q11'],
    triggerThreshold: 3.0,
    minAnsweredToTrigger: 2,
    priority: 1,

    framings: {
      'clinical-executive': {
        hook: 'Your visible OR delays are the tip of the iceberg — for every case that\'s delayed, dozens of near-misses are being quietly handled by your staff.',
        warmer: 'Your OR team is exceptional at working around problems. Cases rarely get cancelled outright. That speaks to your staff\'s skill.',
        reframe: 'But that skill is masking the scope of the problem. By the time a supply issue causes a visible delay, dozens of invisible interventions have already happened — techs running to other ORs, borrowing from neighboring cases, substituting without updating preference cards. When health systems actually measure every substitution, last-minute pull, and preference card mismatch, the numbers are startling: 10–20% of cases have at least one supply discrepancy requiring staff intervention.',
        evidence: 'The visible cancellations (1–5% of cases) are a fraction of the total disruption. Each scramble consumes staff time, creates cascade effects on subsequent cases, and means the preference card that was wrong doesn\'t get updated — so it happens again next week. For high-value implants, the visibility gap is a patient safety concern: if you can\'t tell in real time what\'s available, what\'s expired, and what\'s consigned vs. owned, clinical decisions are being made with incomplete information.',
        costOfInaction: 'Surgeon dissatisfaction. Staff burnout from constant firefighting. Unreported near-misses accumulating. And preference cards degrading over time because nobody closes the loop on corrections.',
        newWay: 'Leading organizations connect the surgical schedule directly to the supply chain. Case carts are auto-generated from current preference cards, verified complete before they reach the OR, and missing items are flagged with enough lead time to resolve — hours or days before the case, not minutes.',
        howWeEnableIt: 'Tecsys integrates with OR scheduling to auto-build case carts from surgeon preference cards, verify completeness with scanning, and flag missing or expiring items with lead time to resolve. High-value item tracking provides real-time visibility by lot, serial, expiry, and consignment status. The OR team stops discovering problems — the system prevents them.',
      },

      'clinical-director-procedural': {
        hook: 'Your team scrambles every morning because case carts aren\'t complete — and the problem is upstream of the OR.',
        warmer: 'You live this. Your team is excellent at adapting when a case cart is wrong or an implant is missing. They make it work.',
        reframe: 'But "making it work" means a tech is running down the hall, a nurse is calling central supply, a surgeon is waiting, and the next case starts late. It happens so often that your team considers it normal. It\'s not normal — it\'s a sign that the case cart build process is disconnected from reality. Preference cards are outdated. Inventory checks happen at pick time, not the day before. And when substitutions happen, nobody updates the preference card for next time.',
        evidence: 'Most periop directors we work with discover that 10–20% of their cases have at least one supply issue requiring intervention. Your two delayed cases last month were the ones you couldn\'t fix in time. The real number of disruptions is much higher.',
        costOfInaction: 'Your staff burns out from the daily scramble. Your surgeons lose confidence. Your block time efficiency drops. And every unreported substitution means the same problem repeats.',
        newWay: 'The case cart should be verified complete the day before the case — not when it arrives at the OR. Missing items should be flagged with enough time to source them. Preference cards should update based on what actually gets used.',
        howWeEnableIt: 'Tecsys integrates with your surgical schedule to auto-generate case carts, verify completeness in advance, flag gaps with lead time, and track actual usage to keep preference cards current. Your morning scramble disappears.',
      },

      'supply-chain-director': {
        hook: 'Your case cart build process is disconnected from your surgical schedule — and the OR blames supply chain for every missing item.',
        warmer: 'Your team picks what\'s on the preference card. If the card is right and the item is in stock, the cart is right.',
        reframe: 'But preference cards are often wrong. Surgeons change their techniques, new products get introduced, and the cards don\'t get updated. Your team picks against stale information. And inventory availability isn\'t checked until pick time — so a stockout is discovered at the worst possible moment. The OR team sees "supply chain sent a wrong cart." You see "the preference card was wrong and nobody told us."',
        evidence: 'The gap between preference card maintenance (a clinical/periop responsibility) and case cart execution (a supply chain responsibility) is where most procedural supply failures originate. Neither team owns the full process end-to-end.',
        costOfInaction: 'Supply chain takes the blame for clinical process failures. Your credibility with periop leadership erodes. And every emergency pull disrupts your warehouse workflow.',
        newWay: 'Connect the surgical schedule to the picking process with real-time inventory availability. Check availability days before the case, not at pick time. Auto-flag missing items with substitution suggestions. Create a feedback loop where actual usage updates preference cards.',
        howWeEnableIt: 'Tecsys integrates surgical schedule, preference cards, inventory availability, and picking into one workflow. Availability is checked when the case is scheduled. Gaps are flagged with lead time. Actual usage data flows back to update preference cards. Supply chain and periop work from the same system.',
      },

      'supply-chain-manager': {
        hook: 'Your team is firefighting daily on wrong case carts — but the root cause is bad preference card data, not bad picking.',
        warmer: 'Your pickers follow the list. If the list says pick item X, they pick item X.',
        reframe: 'The problem is the list itself. Preference cards are outdated, edited inconsistently, and never reconciled against what actually gets used in the case. Your team picks perfectly against imperfect data. Then gets blamed when the surgeon says "that\'s not what I use."',
        evidence: 'Preference card accuracy at most health systems is 70–85%. That means 15–30% of line items on any given card may be wrong, outdated, or include items the surgeon no longer uses.',
        costOfInaction: 'Emergency pulls, rushed substitutions, and blame that lands on your team instead of on the data maintenance process that failed upstream.',
        newWay: 'Preference cards should auto-update based on what actually gets used. If a surgeon consistently opens an item not on the card, or never uses an item that is on the card, the system should flag it.',
        howWeEnableIt: 'Tecsys tracks actual usage at the case level and compares it to the preference card — automatically identifying discrepancies and suggesting updates. Your picks get more accurate because the data gets more accurate.',
      },

      'finance-executive': {
        hook: 'OR supply disruptions aren\'t just an operational annoyance — each delayed case costs $1,500–$5,000 in lost block time revenue.',
        warmer: 'Case cancellations and delays are an OR operations issue. Finance doesn\'t usually get involved.',
        reframe: 'But the financial impact is significant. Each minute of OR delay costs $50–$150 in lost revenue and overhead absorption. A 15-minute delay per case across 22 ORs is substantial. And the supply issues that cause those delays also cause missed charges — when staff scramble to substitute items, charge documentation is the first thing that falls through.',
        evidence: 'Health systems with supply-related case delay rates above 3% are losing millions in OR throughput efficiency. Simultaneously, charge capture accuracy in procedural areas with manual processes typically runs 92–97%, meaning 3–8% of supply charges are missed.',
        costOfInaction: 'Lost OR revenue from delays. Missed supply charges from documentation gaps during scrambles. Premium costs for emergency orders and stat deliveries to fix last-minute stockouts.',
        newWay: 'Preventing supply-related case disruptions requires connecting the surgical schedule to inventory availability in advance — verifying completeness days before the case, not minutes.',
        howWeEnableIt: 'Tecsys connects surgical scheduling, preference card management, inventory availability, and case-level charge capture into one workflow. Cases are verified complete in advance. Charges are captured at the point of use. Both revenue protection and cost prevention in one system.',
      },

      'value-analysis': {
        hook: 'Product standardization and preference card accuracy are two sides of the same coin — and both are failing without real usage data.',
        warmer: 'You run the value analysis process. You evaluate substitutions and standardization opportunities. You\'re the one who takes the heat when a change goes wrong.',
        reframe: 'But you\'re making standardization decisions based on incomplete data. Without case-level usage data — what was actually opened and used, not just what was on the cart — you can\'t compare products objectively. Surgeon pushback on standardization is partly because they don\'t trust that the alternative will perform equivalently. Real usage and outcome data would change those conversations.',
        evidence: 'Value analysis committees that have access to case-level supply usage data, surgeon-specific cost benchmarking, and clinical equivalency evidence convert standardization decisions 40–60% faster than those working from anecdotal evidence and vendor claims.',
        costOfInaction: 'Every delayed standardization decision is another month of off-contract spend. Every failed substitution without root cause data means the same mistake happens again. And your credibility takes the hit.',
        newWay: 'Build value analysis on real data: what was used, by whom, at what cost, with what outcome. Make standardization evidence-based instead of opinion-based.',
        howWeEnableIt: 'Tecsys captures case-level supply usage with surgeon-specific data — cost per case, product usage patterns, and preference card compliance. This gives your Value Analysis Committee the evidence foundation to make and defend standardization decisions.',
      },

      'default': {
        hook: 'For every visible OR delay, dozens of invisible near-misses are being quietly handled by your staff.',
        warmer: 'Your teams are good at working around supply issues. Cases rarely get cancelled outright.',
        reframe: 'But that skill is masking the scope of the problem. 10–20% of cases typically have at least one supply discrepancy requiring intervention. The visible delays are a fraction of the total disruption.',
        evidence: 'Each scramble consumes staff time, creates cascade delays, and means the preference card that was wrong doesn\'t get updated — so the problem repeats.',
        costOfInaction: 'Staff burnout, surgeon dissatisfaction, missed charges during scrambles, and preference cards that degrade over time.',
        newWay: 'Connect the surgical schedule to inventory availability. Verify case carts complete in advance. Flag gaps with lead time to resolve.',
        howWeEnableIt: 'Tecsys integrates surgical scheduling, preference cards, inventory availability, and case-level usage tracking — preventing supply disruptions instead of reacting to them.',
      },
    },
  },


  // ─── CLUSTER 4: THE SAFETY BLIND SPOT ───────────────────
  {
    id: 'safety-blind-spot',
    name: 'The Safety Blind Spot',
    scopes: ['nursing', 'procedural'],
    questionIds: ['CN-Q3', 'CN-Q10', 'CN-Q16', 'CN-Q18'],
    triggerThreshold: 3.0,
    minAnsweredToTrigger: 2,
    priority: 3,

    framings: {
      'clinical-executive': {
        hook: 'The gap between "we handle recalls" and "we handle recalls fast enough" is where patient risk lives.',
        warmer: 'Patient safety is your top priority and your teams handle recalls and expirations when they\'re identified.',
        reframe: 'But "when they\'re identified" is the key phrase. Most health systems handle recalls and expirations reactively. The time between a recall notification and the moment every affected product is identified and quarantined across all locations is where risk lives. When products are tracked in one system at the warehouse, a different system at the hospital, and by paper log in the OR, connecting "this lot was recalled" to "this lot is in OR 3, was implanted in patient Smith last Tuesday" takes days. Sometimes weeks.',
        evidence: 'For expirations, products expire between manual checks. For substitutions during shortages, communication to clinical staff is inconsistent — a nurse encountering an unfamiliar product during a procedure is a safety risk not because the substitute is unsafe, but because the clinician doesn\'t know its specific handling requirements.',
        costOfInaction: 'These aren\'t dramatic failures. They\'re quiet risks that accumulate. An expired product used on a patient. A recalled implant not identified for a week. A substitution that reaches the floor without clinical guidance. Each one is a potential adverse event or regulatory finding.',
        newWay: 'Leading organizations track every product by lot and serial from receiving dock to patient in a single system. Recall response is hours, not days. Expiration management is automated. Substitution communication is proactive.',
        howWeEnableIt: 'Tecsys provides end-to-end lot/serial tracking from dock to bedside. Recall identification is immediate. FEFO logic prevents expired products from reaching clinical areas. Substitution management includes clinical communication workflows.',
      },

      'clinical-director-procedural': {
        hook: 'If a recall was issued right now on an implant in your storage room, how long would it take you to find every affected unit and every affected patient?',
        warmer: 'You manage product carefully in your procedural areas. You track implants. You check dates.',
        reframe: 'But can you do it in hours instead of days? Can you instantly link a lot number to every location and every patient record? Most procedural areas rely on a mix of system tracking and manual logs. The tracking is good enough for day-to-day operations but not fast enough for a true recall response. And for consigned inventory, the tracking gap is even wider — vendor-owned products sitting in your space that may or may not be in any system.',
        evidence: 'Regulatory expectations for recall response are tightening. The question isn\'t whether you\'ll face a recall in your area — it\'s whether your response time will satisfy regulators and protect patients.',
        costOfInaction: 'A slow recall response is a patient safety risk, a regulatory risk, and a liability risk. Every day between recall notification and complete quarantine is a day an affected product could be used.',
        newWay: 'Full chain of custody tracking — every product, every handoff, every patient linkage — in a single system. Recall response measured in hours, not days.',
        howWeEnableIt: 'Tecsys tracks every item in procedural areas by lot/serial, location, expiry, and patient linkage. Recall identification is instant. Affected products are flagged across all locations simultaneously.',
      },

      'supply-chain-director': {
        hook: 'Your expiration management works at the warehouse — but products still expire on hospital shelves between audits.',
        warmer: 'Your warehouse runs FEFO. You manage dates. Expired products don\'t ship from your dock.',
        reframe: 'But what happens downstream? Products that leave your warehouse with 6 months of shelf life sit in hospital storerooms, OR storage, and satellite pharmacies with no FEFO enforcement and no automated date checking. Between quarterly audits, products expire and either get caught by an alert clinician or get used. And when a recall hits, your warehouse can respond quickly — but tracing lot numbers through hospital-level storage to patient records is a multi-system, multi-day effort.',
        evidence: 'Most expiration waste and recall risk lives in the last mile — hospital-level storage and clinical areas — where supply chain visibility drops off.',
        costOfInaction: 'Expiration waste you\'re absorbing downstream of the warehouse. Recall response times that don\'t meet regulatory expectations. Patient safety risk from expired or recalled products in clinical areas.',
        newWay: 'Extend warehouse-level discipline to every storage location. FEFO everywhere. Automated expiry alerts everywhere. Lot/serial tracking from dock to patient.',
        howWeEnableIt: 'Tecsys extends tracking from your warehouse through every hospital location — same FEFO logic, same expiry alerts, same lot/serial tracking. Recall response spans the entire supply chain, not just the warehouse.',
      },

      'default': {
        hook: 'Reactive recall and expiration management means the gap between "we handle it" and "we handle it fast enough" is where patient risk lives.',
        warmer: 'Your teams handle recalls and expirations when identified. Patient safety matters.',
        reframe: 'But most health systems handle these reactively. The time between a recall notification and complete quarantine of affected products across all locations is days or weeks when it should be hours. Products expire between manual checks.',
        evidence: 'Tracking typically fragments at the hospital level — products tracked in one system at the warehouse, another at the hospital, and by paper in clinical areas.',
        costOfInaction: 'Quiet risks accumulating: expired products, slow recall response, substitutions without clinical communication.',
        newWay: 'Single system tracking from dock to patient. Automated expiry management. Instant recall identification.',
        howWeEnableIt: 'Tecsys provides end-to-end lot/serial tracking, FEFO logic at every location, and instant recall identification across the entire supply chain.',
      },
    },
  },


  // ═══════════════════════════════════════════════════════════
  // CLUSTER GROUP: CFO / FINANCE
  // ═══════════════════════════════════════════════════════════

  // ─── CLUSTER 5: THE INVISIBLE SPEND ─────────────────────
  {
    id: 'invisible-spend',
    name: 'The Invisible Spend',
    scopes: ['enterprise'],
    questionIds: ['CF-Q1', 'CF-Q2', 'CF-Q3', 'CF-Q4'],
    triggerThreshold: 3.5, // Higher threshold — relevant even for moderate maturity
    minAnsweredToTrigger: 2,
    priority: 1,

    framings: {
      'finance-executive': {
        hook: 'Your GPO pricing is competitive — the money is hiding in the 25–40% of spend that\'s happening off-contract, the inventory nobody\'s counting, and the charges nobody\'s capturing.',
        warmer: 'Your GPO contracts are strong. Your managed item pricing is competitive. Supply spend as a percentage of revenue is probably in line with benchmarks.',
        reframe: 'That\'s not where the money is hiding. The real financial exposure is in the spend you can\'t see clearly. Off-contract purchasing typically runs 25–40% of total supply spend — not because procurement is negligent, but because physician preferences, department workarounds, and emergency orders bypass normal channels. Enterprise inventory investment is usually 15–30% higher than finance believes because it\'s scattered across storerooms, OR closets, satellite pharmacies, and hidden caches. And expiration waste, shrinkage, and undocumented consumption typically runs 2–5% of total supply spend.',
        evidence: 'When the board asks where to find $5–10 million in savings, the instinct is GPO renegotiation — which might yield another 0.5–1%. Meanwhile, there\'s multiples of that in leakage through gaps invisible because the data lives in 8–10 disconnected systems.',
        costOfInaction: 'You\'re making financial decisions about supply chain with an incomplete picture. Not because your team isn\'t capable — because the infrastructure to see the full picture doesn\'t exist yet.',
        newWay: 'Build a single view of supply chain spend from procurement through consumption. Track contract compliance in real time. Manage inventory as an enterprise asset.',
        howWeEnableIt: 'Tecsys provides unified visibility across the entire supply chain — from PO through patient consumption — on one platform. Spend, compliance, inventory, and waste are all visible in real-time dashboards. The invisible becomes visible.',
      },

      'finance-director': {
        hook: 'You can see the supply spend — but you can\'t drill from the GL line to the specific department, item, and contract that drove the variance.',
        warmer: 'You know the numbers. You pull the reports. You reconcile the GL.',
        reframe: 'But tracing a supply cost variance from the GL to its root cause requires pulling data from multiple systems — ERP for the PO, inventory system for the receipt, possibly a different system for the consumption, and maybe a spreadsheet for the contract price. By the time you\'ve assembled the picture, you\'ve spent hours and the variance explanation is still incomplete. The data exists — it\'s just in six different places.',
        evidence: 'Most supply chain cost variances at the departmental level take 2–4 hours to investigate manually. At the enterprise level, month-end supply chain reconciliation is measured in days, not hours.',
        costOfInaction: 'Slow variance resolution means slow corrective action. By the time you understand why supply spend spiked in a department, the behavior has been reinforced for another month.',
        newWay: 'One system where spend, consumption, inventory, and contract data live together. Drill from enterprise total to facility to department to item to contract in one click.',
        howWeEnableIt: 'Tecsys analytics spans the entire supply chain on one platform — procurement, inventory, consumption, and contract compliance all connected. Variance investigation takes minutes instead of hours.',
      },

      'supply-chain-executive': {
        hook: 'You know where the savings opportunities are — you just can\'t prove it because the data lives in 10 different systems.',
        warmer: 'You\'ve been saying this for years. Off-contract spend is a problem. Inventory is too high. Waste is significant.',
        reframe: 'The frustration isn\'t that you don\'t know the problem — it\'s that you can\'t quantify it precisely enough to get funding to fix it. Every business case requires manually assembling data from multiple systems, making estimates where data gaps exist, and defending numbers that finance questions because they can\'t verify them in their own systems. The lack of a single source of truth makes you look like you\'re guessing, even when you\'re right.',
        evidence: 'Supply chain leaders who gain unified visibility typically identify 3–5x more savings opportunities than they estimated — because the data reveals patterns that aren\'t visible when assembled manually from fragments.',
        costOfInaction: 'You continue to make the case with incomplete data. Finance continues to question the estimates. And the savings opportunities sit untouched because nobody can agree on the size of the prize.',
        newWay: 'Get the data on one platform. Let the numbers speak for themselves. Build the business case from actual data instead of estimates.',
        howWeEnableIt: 'Tecsys provides the unified data platform that lets you prove what you\'ve always known — with numbers finance can verify in real time.',
      },

      'default': {
        hook: 'GPO pricing is competitive — the real financial exposure is in off-contract spend, hidden inventory, and missed charges.',
        warmer: 'Managed item pricing is probably solid. That\'s not where the money is.',
        reframe: 'Off-contract purchasing (25–40% of spend), excess inventory (15–30% above estimated), and missed charges (3–8% of procedural spend) represent the real savings opportunity — but they\'re invisible because data lives in 8–10 disconnected systems.',
        evidence: 'GPO renegotiation might yield 0.5–1%. Visibility-driven savings opportunities are typically 3–5x larger.',
        costOfInaction: 'Financial decisions based on incomplete data. Savings opportunities untouched because they can\'t be quantified.',
        newWay: 'Single platform visibility from procurement through consumption.',
        howWeEnableIt: 'Tecsys unifies the entire supply chain on one platform — making the invisible spend visible and actionable.',
      },
    },
  },


  // ─── CLUSTER 6: THE REVENUE LEAK ────────────────────────
  {
    id: 'revenue-leak',
    name: 'The Revenue Leak',
    scopes: ['procedural', 'enterprise'],
    questionIds: ['CF-Q5', 'CF-Q6', 'CF-Q13'],
    triggerThreshold: 3.5, // Higher — relevant even at moderate maturity
    minAnsweredToTrigger: 2,
    priority: 2,

    framings: {
      'finance-executive': {
        hook: 'You\'re losing 3–8% of procedural supply revenue through charge capture gaps — and you can\'t fix it without data you don\'t have.',
        warmer: 'You know charge capture isn\'t perfect. Your revenue cycle team works on it.',
        reframe: 'But the gap between supply purchases and supply charges in procedural areas is persistent because the root cause isn\'t revenue cycle — it\'s the supply chain. When a supply is used in a case and nobody scans it, the charge never enters the system. Revenue cycle can\'t recover what they don\'t know is missing. For a system spending $150 million on supplies with $50 million in procedural supply spend, a 5% miss rate is $2.5 million in annual revenue that was earned but never billed.',
        evidence: 'Simultaneously, without accurate supply data at the case level, you can\'t meaningfully compare surgeon A\'s supply cost to surgeon B\'s for the same procedure. Physician preference items — one of the largest supply cost categories — remain unmanaged because there\'s no evidence base for value analysis conversations.',
        costOfInaction: 'Revenue leaking through charge capture gaps. Cost optimization locked behind inadequate case costing. PPI management based on estimates instead of data. These are all symptoms of not capturing supply usage at the point of consumption.',
        newWay: 'Capture every supply item at the point of use — when it\'s consumed, in which case, for which patient. One capture event simultaneously feeds charge capture, case costing, and physician benchmarking.',
        howWeEnableIt: 'Tecsys POU captures supply consumption through barcode/RFID scanning, automatically feeding charge capture, case-level costing, and surgeon-level supply benchmarking. Health systems typically recover 3–5% of procedural supply spend in previously missed charges within the first year.',
      },

      'supply-chain-executive': {
        hook: 'Charge capture isn\'t a revenue cycle problem — it\'s a supply chain data problem, and it\'s your team\'s opportunity to prove financial value.',
        warmer: 'Revenue cycle manages billing. Supply chain manages supplies. They\'re different departments with different goals.',
        reframe: 'But the data gap that causes missed charges originates in supply chain. When a supply item is consumed in a procedure and nobody captures it, the charge is lost before revenue cycle ever sees it. The fix isn\'t better billing processes — it\'s better capture at the point of consumption. And that\'s a supply chain capability. This is one of the fastest ROI proof points for supply chain technology investment — hard dollar revenue recovery that the CFO can see immediately.',
        evidence: 'Procedural charge capture rates with manual processes typically run 92–97%. Automated point-of-use capture consistently achieves 98%+ accuracy. For most health systems, the delta is $1–5 million in recovered annual revenue.',
        costOfInaction: 'You\'re leaving one of the strongest ROI proof points on the table. Charge capture recovery is the fastest way to justify broader supply chain investment — it\'s real money, immediately measurable, and hits the income statement in year one.',
        newWay: 'Make charge capture a supply chain deliverable. Capture at the point of use. Show the CFO recovered revenue.',
        howWeEnableIt: 'Tecsys POU captures every supply item at the point of consumption with automated integration to billing systems. The revenue recovery typically pays for the POU investment within the first year.',
      },

      'clinical-director-procedural': {
        hook: 'Your team shouldn\'t have to choose between patient care and charge documentation — but right now they do on every busy case.',
        warmer: 'Documentation matters. Your team does their best to capture charges accurately.',
        reframe: 'But when a case runs long, when there\'s a complication, when the room needs to turn fast for the next case — supply charge documentation is the first thing that gets deprioritized. And it should be. Patient care comes first. But every item that gets used without being scanned or documented is revenue the organization earned but will never collect.',
        evidence: 'The busiest cases with the highest supply utilization are also the cases with the worst charge capture accuracy — because those are exactly the cases where clinical staff have the least time for documentation.',
        costOfInaction: 'Revenue loss that\'s inversely correlated with case complexity — you miss the most charges on the most expensive cases.',
        newWay: 'Make capture effortless. If it takes 2 seconds to scan an item during the workflow, it happens. If it takes 30 seconds to fill out a form after the case, it doesn\'t.',
        howWeEnableIt: 'Tecsys POU captures supply usage during the workflow — a quick scan at the point of consumption, integrated into the clinical process rather than added on top of it.',
      },

      'value-analysis': {
        hook: 'You can\'t drive product standardization without case-level cost data — and right now, your surgeon conversations are based on estimates.',
        warmer: 'You evaluate products, manage substitutions, and drive standardization. It\'s a critical function.',
        reframe: 'But your evidence base is limited. Without case-level supply usage data, you can\'t show surgeon A that their supply cost for a total knee is $3,200 while surgeon B achieves equivalent outcomes at $2,100. The standardization conversation becomes "trust us" instead of "look at the data." Surgeon pushback is partly rational — they want evidence, not assertions.',
        evidence: 'Value analysis committees with access to surgeon-level cost benchmarking data report 40–60% faster standardization decisions and significantly less physician resistance.',
        costOfInaction: 'Every delayed standardization decision is continued off-contract spend. Every PPI conversation without data is a credibility risk.',
        newWay: 'Build value analysis on real case-level data. Let the numbers make the case.',
        howWeEnableIt: 'Tecsys POU captures case-level supply usage by surgeon, procedure, and item — providing the evidence base your Value Analysis Committee needs to drive standardization with confidence.',
      },

      'default': {
        hook: 'Missed supply charges in procedural areas typically run 3–8% of spend — that\'s revenue earned but never billed.',
        warmer: 'Charge capture is a known challenge. Revenue cycle works on it.',
        reframe: 'But the root cause is at the point of consumption, not in the billing department. When a supply isn\'t captured at the point of use, the charge is lost before billing ever sees it.',
        evidence: 'Automated point-of-use capture consistently achieves 98%+ accuracy vs. 92–97% for manual processes.',
        costOfInaction: 'Revenue leakage from missed charges. Cost optimization locked behind inadequate case costing. PPI management without evidence.',
        newWay: 'Capture every supply item at the point of consumption. One capture event feeds billing, costing, and benchmarking.',
        howWeEnableIt: 'Tecsys POU captures supply consumption automatically through barcode/RFID — feeding charge capture, case costing, and surgeon benchmarking simultaneously.',
      },
    },
  },


  // ─── CLUSTER 7: THE WORKING CAPITAL TRAP ────────────────
  {
    id: 'working-capital-trap',
    name: 'The Working Capital Trap',
    scopes: ['enterprise'],
    questionIds: ['CF-Q7', 'CF-Q8', 'CF-Q14', 'CF-Q15'],
    triggerThreshold: 3.0,
    minAnsweredToTrigger: 2,
    priority: 3,

    framings: {
      'finance-executive': {
        hook: 'You\'re carrying 15–30% more inventory than you need — not because of bad decisions, but because without visibility, overstocking is the rational response.',
        warmer: 'Inventory is necessary. You need supplies available. Carrying costs are accepted.',
        reframe: 'But the overstocking isn\'t strategic — it\'s compensatory. Without visibility into what\'s actually on hand across all locations, the rational response is to buy more "just in case." PAR levels set two years ago based on guesses are almost always too high because whoever set them padded for safety. The result: excess inventory sits on shelves expiring, working capital earns zero return, and the overstocking masks demand signals that could optimize the system.',
        evidence: 'The average health system writes off 2–3% of inventory annually to expiration alone. And lean supply chain staffing pushes supply tasks to clinical staff at 2–3x the hourly cost — the "savings" from reduced supply chain headcount are more than offset by hidden clinical labor in nursing budgets.',
        costOfInaction: 'Working capital trapped in excess inventory. Expiration waste. Clinical labor performing supply chain tasks. Distribution costs that nobody optimizes because nobody measures them.',
        newWay: 'Right-size inventory through demand-driven replenishment. Track inventory as an enterprise asset. Automate supply chain tasks out of clinical workflows. Measure total cost including hidden labor and distribution.',
        howWeEnableIt: 'Tecsys provides real-time inventory visibility across every location, demand-driven PAR optimization, and automation that eliminates manual tasks. Typical result: 15–25% inventory reduction in 12–18 months while simultaneously improving availability.',
      },

      'supply-chain-executive': {
        hook: 'Your inventory investment is higher than it needs to be — and the excess is concentrated in the last mile where you have the least visibility.',
        warmer: 'You manage warehouse inventory well. Your turns ratios at the CSC are reasonable.',
        reframe: 'But once inventory leaves the warehouse, visibility drops off. Storeroom inventory, OR storage, satellite pharmacies — these locations hold significant value that\'s often not in any system. The total enterprise inventory investment, if you could actually see all of it, is typically 15–30% higher than what your systems report. And a meaningful portion of that excess is expiring, slow-moving, or duplicated across locations.',
        evidence: 'When health systems gain full visibility for the first time, they consistently find reduction opportunities they didn\'t know existed — not through cutting availability, but through right-sizing, redistribution, and eliminating duplication.',
        costOfInaction: 'Working capital tied up in invisible inventory. Expiration waste in locations you don\'t monitor. PAR optimization based on false data because the downstream consumption patterns are distorted by hoarding and over-ordering.',
        newWay: 'Extend inventory management discipline from the warehouse to every downstream location. Track, measure, and optimize at the point of use with the same rigor you apply at the CSC.',
        howWeEnableIt: 'Tecsys provides a single inventory view from warehouse to bedside. Same platform, same data model, same optimization capabilities at every location. Enterprise inventory becomes a managed asset instead of a distributed liability.',
      },

      'default': {
        hook: 'Health systems typically carry 15–30% more inventory than needed — the overstocking is compensatory, not strategic.',
        warmer: 'Inventory is necessary. You need supplies available when patients need them.',
        reframe: 'Without visibility, overstocking is rational. PAR levels based on outdated guesses are almost always too high. The result: excess inventory, expiration waste, and masked demand signals.',
        evidence: '2–3% annual inventory write-off to expiration. 15–30% excess inventory across enterprise. Clinical labor performing supply chain tasks at 2–3x the cost.',
        costOfInaction: 'Trapped working capital. Ongoing waste. Hidden labor costs.',
        newWay: 'Demand-driven replenishment. Enterprise inventory visibility. Automation of manual supply chain tasks.',
        howWeEnableIt: 'Tecsys delivers 15–25% inventory reduction in 12–18 months while improving availability — because the right items are in the right place in the right quantity.',
      },
    },
  },


  // ─── CLUSTER 8: THE COMPLIANCE EXPOSURE ─────────────────
  {
    id: 'compliance-exposure',
    name: 'The Compliance Exposure',
    scopes: ['enterprise', 'pharmacy'],
    questionIds: ['CF-Q11', 'CF-Q12', 'CF-Q16'],
    triggerThreshold: 3.0,
    minAnsweredToTrigger: 2,
    priority: 4,

    framings: {
      'finance-executive': {
        hook: '"Adequate" compliance is expensive compliance — and the gap between 88% and 95% 340B capture could be $2–5 million annually.',
        warmer: 'You pass your audits. Your 340B program is managed by pharmacy. Your technology costs are reasonable.',
        reframe: 'But "adequate" compliance has a real cost. Most health systems capture 85–92% of eligible 340B savings. The remaining 8–15% isn\'t a compliance failure — it\'s a data quality problem. When pharmacy inventory data is fragmented, when NDC crosswalks are maintained manually, when split-billing relies on data from systems that don\'t talk to each other, eligible purchases slip through. Every uncaptured eligible purchase is real money left on the table.',
        evidence: 'Audit readiness is another hidden cost. Tracing a product from purchase to patient for a 340B audit, DSCSA review, or implant recall takes days or weeks with fragmented systems. That\'s labor cost and risk — the longer it takes, the more likely gaps are found. And running 8–12 supply chain systems means paying for integration maintenance, IT support, data reconciliation, and training that most organizations haven\'t totaled up.',
        costOfInaction: 'Millions in uncaptured 340B savings. Days of labor for audit response. Technology TCO that nobody has calculated. All symptoms of fragmented data.',
        newWay: 'Build compliance into operations rather than bolting it on. Clean, unified data improves 340B capture. Instant traceability enables audit response. Platform consolidation reduces TCO.',
        howWeEnableIt: 'Tecsys provides the unified data foundation — clean inventory data for 340B accuracy, end-to-end traceability for audit response, and platform consolidation that reduces total technology cost while improving data quality.',
      },

      'pharmacy-executive': {
        hook: 'Your 340B capture rate looks good — until you calculate what the missing 8–15% represents in actual dollars.',
        warmer: 'Your TPA manages the program. You monitor compliance. Capture rates are reasonable.',
        reframe: 'But your TPA can only work with the data it receives. When upstream pharmacy inventory data is fragmented — inconsistent NDC mapping, mixed inventory that isn\'t perfectly segregated, wholesaler discrepancies — split-billing accuracy degrades. The issue isn\'t the 340B logic. It\'s the data feeding it.',
        evidence: 'For a mid-size 340B-eligible health system, the gap between 88% and 95% capture represents $2–5 million annually. That\'s not a compliance issue — it\'s a data quality issue that originates in the pharmacy supply chain.',
        costOfInaction: 'Millions left on the table annually. Audit risk from data gaps. DSCSA compliance burden growing as serialization requirements tighten.',
        newWay: 'Fix the upstream data. Clean inventory management feeds clean split-billing. End-to-end serialization becomes a byproduct of good supply chain management, not a separate compliance project.',
        howWeEnableIt: 'Tecsys PIMS provides the clean upstream data — accurate NDC management, proper inventory segregation, end-to-end lot/serial tracking — that makes 340B and DSCSA compliance a natural outcome of well-managed pharmacy supply chain operations.',
      },

      'default': {
        hook: '"Adequate" compliance has a real cost — in uncaptured 340B savings, slow audit response, and hidden technology TCO.',
        warmer: 'You pass audits. Programs are managed. Technology works.',
        reframe: 'But the gap between "adequate" and "optimized" is significant in dollars. 340B capture gaps, audit response labor, and fragmented system TCO all trace back to data quality.',
        evidence: 'The delta between 88% and 95% 340B capture is millions annually. Audit response with fragmented systems takes days instead of hours.',
        costOfInaction: 'Money left on the table. Compliance risk. Hidden technology costs.',
        newWay: 'Unified data makes compliance a byproduct of good operations.',
        howWeEnableIt: 'Tecsys provides the data foundation — clean inventory data, end-to-end traceability, platform consolidation — that makes compliance efficient instead of expensive.',
      },
    },
  },


  // ═══════════════════════════════════════════════════════════
  // CLUSTER GROUP: PHARMACY
  // ═══════════════════════════════════════════════════════════

  // ─── CLUSTER 9: THE UPSTREAM BLIND SPOT ─────────────────
  {
    id: 'upstream-blind-spot',
    name: 'The Upstream Blind Spot',
    scopes: ['pharmacy'],
    questionIds: ['PH-Q1', 'PH-Q2', 'PH-Q4'],
    triggerThreshold: 3.0,
    minAnsweredToTrigger: 2,
    priority: 1,

    framings: {
      'pharmacy-executive': {
        hook: 'Your ADM gives you excellent dispensing visibility — but the 90% of the supply chain upstream of the cabinet is a blind spot.',
        warmer: 'Your Pyxis or Omnicell system is excellent at managing the last step. Dispensing data is solid.',
        reframe: 'But everything upstream — wholesaler purchasing, central warehouse, satellite inventory, inter-facility transfers — is where the gaps live. When a cabinet stockout alert fires and the tech discovers you\'re out at the pharmacy level too, the problem wasn\'t the cabinet — it\'s that nobody saw the upstream gap coming. This pattern repeats across facilities: one location may have 90-day supply while another scrambles, but without enterprise-wide pharmacy visibility, nobody sees the imbalance.',
        evidence: 'Most pharmacy directors we work with have excellent last-mile visibility (at the cabinet) and progressively less visibility moving upstream. The supply chain that feeds the cabinets is managed through disconnected systems, spreadsheets, and institutional knowledge. That\'s where stockouts, waste, and shortage exposure originate.',
        costOfInaction: 'Cabinet-level stockouts that should have been prevented. Emergency orders at premium pricing. Inter-facility imbalances that nobody can see. And pharmacy staff spending time firefighting upstream problems instead of doing clinical work.',
        newWay: 'Manage the pharmacy supply chain as a pipeline — from wholesaler to shelf to cabinet. Visibility at every stage means catching problems before they reach the cabinet.',
        howWeEnableIt: 'Tecsys PIMS manages everything upstream of your ADM — wholesaler purchasing, central distribution, satellite inventory, inter-facility visibility — on one platform. It doesn\'t replace your Pyxis or Omnicell. It manages everything that feeds them so your cabinets never run dry.',
      },

      'pharmacy-director': {
        hook: 'You know what\'s in your cabinets — but can you see what\'s on your pharmacy shelves, in your satellites, and at your other facilities right now?',
        warmer: 'Your ADM reporting is solid. You know what\'s dispensing, what\'s running low at the cabinet level.',
        reframe: 'But when a Pyxis fires a stockout alert and your tech goes to pull from the pharmacy stock, they sometimes discover you\'re out there too. Now it\'s an emergency order or a call to another facility — if you even know another facility has it. The upstream pipeline — from your wholesaler to your pharmacy shelf — is where most pharmacy stockouts actually originate. The cabinet just makes them visible.',
        evidence: 'The typical pharmacy has excellent visibility into 10% of the supply chain (the cabinet) and fragmented or no visibility into the other 90% (purchasing, receiving, storage, satellites, inter-facility inventory).',
        costOfInaction: 'Stockouts that should have been prevented upstream. Emergency orders. Pharmacy techs spending shift time hunting for inventory instead of serving patients. And no ability to redistribute between locations because you can\'t see what other sites have.',
        newWay: 'Full pipeline visibility. See inventory at every stage — wholesaler, on order, in transit, central pharmacy, satellite, cabinet. Catch gaps before they become stockouts.',
        howWeEnableIt: 'Tecsys PIMS sits upstream of your ADM, managing the full pharmacy supply pipeline. You see inventory across every location in real time. Replenishment triggers before stockouts. Inter-facility redistribution becomes possible because you can finally see the imbalances.',
      },

      'pharmacy-manager': {
        hook: 'You\'re firefighting stockouts that shouldn\'t surprise you — because the upstream pipeline has no visibility.',
        warmer: 'You manage the daily operations. You know which items are problems. You know which wholesalers are unreliable.',
        reframe: 'But you find out about problems when the shelf is empty, not when the problem starts. A wholesaler backorder, a shipping delay, a demand spike from a census change — these are all foreseeable, but your current systems don\'t give you the lead time to react. By the time you see the problem, it\'s urgent.',
        evidence: 'Most pharmacy operations managers spend 20–30% of their day dealing with problems that were avoidable with better upstream visibility — emergency orders, shortage scrambles, wholesaler discrepancy resolution.',
        costOfInaction: 'Your time consumed by firefighting. Premium pricing on emergency orders. Stockouts that hit the cabinet because nobody saw the upstream gap.',
        newWay: 'Visibility into the pipeline. Automated alerts when upstream problems are developing. Enough lead time to react before the shelf runs empty.',
        howWeEnableIt: 'Tecsys PIMS provides real-time visibility from wholesaler through pharmacy through cabinet — with automated alerts and demand-driven replenishment that catches problems before they reach the floor.',
      },

      'default': {
        hook: 'ADM systems manage the last 10% of the pharmacy supply chain brilliantly — the upstream 90% is where stockouts originate.',
        warmer: 'Dispensing visibility is excellent at the cabinet level.',
        reframe: 'Everything upstream — purchasing, warehousing, satellite inventory, inter-facility transfers — is where the gaps live. Cabinet stockouts are symptoms of upstream blind spots.',
        evidence: 'One facility may have 90-day supply while another scrambles — but without enterprise visibility, nobody can see the imbalance to redistribute.',
        costOfInaction: 'Preventable stockouts, emergency orders, and pharmacy staff time consumed by firefighting.',
        newWay: 'Manage the pharmacy supply chain as a complete pipeline, not just the last step at the cabinet.',
        howWeEnableIt: 'Tecsys PIMS manages everything upstream of your ADM — from wholesaler to pharmacy shelf — ensuring your cabinets are always fed.',
      },
    },
  },


  // ─── CLUSTER 10: THE SHORTAGE PARADOX ───────────────────
  {
    id: 'shortage-paradox',
    name: 'The Shortage Paradox',
    scopes: ['pharmacy'],
    questionIds: ['PH-Q3', 'PH-Q12', 'PH-Q13'],
    triggerThreshold: 3.0,
    minAnsweredToTrigger: 2,
    priority: 2,

    framings: {
      'pharmacy-executive': {
        hook: 'Your shortage response is making shortages worse — because every site independently hoards against the same limited supply.',
        warmer: 'Drug shortages are real and largely external. Your team monitors ASHP alerts and manages as best they can.',
        reframe: 'But the internal response creates its own problem. When a shortage is announced, every pharmacy in your system independently tries to stockpile. Multiple sites order from the same wholesaler, competing against each other. Some sites build 90-day buffers while others get nothing. Nobody coordinates across the enterprise because there\'s no shared visibility. And when the shortage resolves, the sites that hoarded are sitting on excess that expires before it\'s used.',
        evidence: 'The labor cost is significant too — monitoring alerts, calling wholesalers, identifying alternatives, communicating changes, managing manual allocation. This consumes senior pharmacy leadership time that could be spent on clinical programs.',
        costOfInaction: 'Internal competition drives up procurement costs. Uncoordinated stockpiling leads to expiration waste. Senior pharmacy leadership time consumed by manual shortage management instead of clinical programs.',
        newWay: 'Manage shortages as an enterprise — shared visibility, coordinated procurement, automated redistribution, pre-identified therapeutic alternatives.',
        howWeEnableIt: 'Tecsys provides enterprise-wide pharmacy inventory visibility — enabling coordinated procurement, automated redistribution from sites with excess to sites with need, and proactive shortage management instead of reactive scrambling.',
      },

      'pharmacy-director': {
        hook: 'You can\'t manage a shortage you can\'t see coming — and by the time the ASHP alert hits, every other pharmacy is already competing for the same supply.',
        warmer: 'You\'re doing everything right — monitoring alerts, building relationships with secondary wholesalers, pre-identifying alternatives.',
        reframe: 'But it\'s reactive. By the time you see the alert, the scramble has started. And your sister facilities are calling the same wholesaler. Nobody wins. If you could see inventory across all pharmacy locations, you might discover that the system already has enough — it\'s just in the wrong place. Redistribution is faster, cheaper, and more reliable than emergency procurement.',
        evidence: 'When shortage resolves and hoarded stock expires, you\'ve paid for it twice — emergency procurement premium and expiration write-off.',
        costOfInaction: 'Emergency procurement costs. Expiration waste from over-stockpiling. Your time consumed by manual coordination.',
        newWay: 'Enterprise inventory visibility. Coordinated procurement. Automated redistribution. See the shortage developing before the alert.',
        howWeEnableIt: 'Tecsys provides a single view of inventory across all pharmacy locations. When a shortage develops, you see what you have enterprise-wide and redistribute before you need to emergency-procure.',
      },

      'default': {
        hook: 'Reactive shortage management means every site competes for the same limited supply — making the shortage worse internally.',
        warmer: 'Drug shortages are external. You monitor and manage.',
        reframe: 'But the internal response — independent stockpiling across sites — creates waste, competition, and imbalance. Enterprise visibility would reveal that you often have enough system-wide — it\'s just in the wrong locations.',
        evidence: 'Post-shortage expiration waste from hoarded inventory. Premium pricing on emergency procurement. Senior pharmacy time consumed by manual coordination.',
        costOfInaction: 'Paying for shortages twice — once in emergency procurement, again in expiration waste.',
        newWay: 'Enterprise visibility, coordinated procurement, automated redistribution.',
        howWeEnableIt: 'Tecsys provides enterprise-wide pharmacy visibility enabling proactive shortage management instead of reactive scrambling.',
      },
    },
  },


  // ─── CLUSTER 11: THE COMPLIANCE TIGHTROPE ───────────────
  {
    id: 'compliance-tightrope',
    name: 'The Compliance Tightrope',
    scopes: ['pharmacy'],
    questionIds: ['PH-Q8', 'PH-Q9', 'PH-Q10', 'PH-Q7'],
    triggerThreshold: 3.0,
    minAnsweredToTrigger: 2,
    priority: 3,

    framings: {
      'pharmacy-executive': {
        hook: 'Your compliance programs are adequate — but "adequate" means you\'re leaving 340B savings on the table and building DSCSA technical debt.',
        warmer: 'Your TPA manages 340B. Your DSCSA processes meet current requirements. Your controlled substance tracking works.',
        reframe: 'The difference between "passing an audit" and "maximizing value while maintaining compliance" is significant. Your TPA can only work with the data it receives — and when upstream inventory data is fragmented (inconsistent NDCs, mixed inventory, manual tracking), eligible 340B purchases get misclassified. DSCSA serialization requirements are tightening. And controlled substance chain of custody typically gaps between receipt at pharmacy and cabinet loading — exactly where your ADM can\'t see.',
        evidence: 'The delta between 88% and 95% 340B capture is millions annually at most health systems. DSCSA compliance built on manual lot capture creates growing technical debt. And diversion risk is highest in the upstream segments that ADMs don\'t monitor.',
        costOfInaction: 'Uncaptured 340B savings. Growing DSCSA compliance burden. Diversion risk in unmonitored supply chain segments.',
        newWay: 'Treat compliance as a byproduct of excellent supply chain operations. Clean inventory data improves 340B accuracy. End-to-end tracking satisfies DSCSA. Full chain of custody complements ADM dispensing data.',
        howWeEnableIt: 'Tecsys provides upstream data quality and traceability — clean NDC management for 340B, end-to-end serialization for DSCSA, and chain of custody from receipt through cabinet loading for controlled substances.',
      },

      'pharmacy-director': {
        hook: 'Your 340B capture rate, DSCSA readiness, and controlled substance tracking all depend on the same thing — upstream data quality that your current systems can\'t deliver.',
        warmer: 'You manage compliance daily. Your team follows the processes. Audits pass.',
        reframe: 'But every manual step is a potential data gap. Every NDC crosswalk maintained in a spreadsheet is a potential misclassification. Every lot number not captured at receiving is a DSCSA gap. Every controlled substance transfer documented on paper is a chain of custody gap. The compliance programs are only as good as the data infrastructure supporting them.',
        evidence: 'Audit response time is the clearest indicator of data quality. If tracing a product from purchase to patient takes days instead of hours, the underlying data infrastructure has gaps.',
        costOfInaction: 'Audit risk. Uncaptured 340B savings. Growing DSCSA compliance effort. Diversion risk in tracking gaps.',
        newWay: 'Fix the data infrastructure. Compliance becomes a natural outcome of clean, complete, connected data.',
        howWeEnableIt: 'Tecsys PIMS provides the data foundation — accurate NDC management, lot/serial tracking from receipt through dispensing, and automated documentation that makes compliance efficient.',
      },

      'default': {
        hook: 'Pharmacy compliance programs are only as good as the upstream data feeding them — and that\'s where the gaps live.',
        warmer: 'Your compliance programs work. Audits pass. Requirements are met.',
        reframe: 'But "adequate" compliance leaves 340B savings on the table, builds DSCSA technical debt, and creates chain of custody gaps for controlled substances.',
        evidence: 'The delta between adequate and optimized 340B capture is millions. DSCSA manual compliance effort is growing. Diversion risk is highest in upstream segments.',
        costOfInaction: 'Savings left on the table. Growing compliance burden. Unmonitored risk.',
        newWay: 'Clean upstream data makes compliance a natural byproduct of good operations.',
        howWeEnableIt: 'Tecsys provides upstream pharmacy supply chain management — NDC accuracy, lot/serial tracking, chain of custody — making compliance efficient instead of expensive.',
      },
    },
  },


  // ─── CLUSTER 12: THE CLINICAL PHARMACY OPPORTUNITY COST ─
  {
    id: 'clinical-pharmacy-opportunity',
    name: 'The Clinical Pharmacy Opportunity Cost',
    scopes: ['pharmacy'],
    questionIds: ['PH-Q11', 'PH-Q14', 'PH-Q15'],
    triggerThreshold: 3.0,
    minAnsweredToTrigger: 2,
    priority: 4,

    framings: {
      'pharmacy-executive': {
        hook: 'You don\'t need more FTEs — you need to stop using clinical pharmacists for supply chain work.',
        warmer: 'Your team is stretched. You\'ve requested additional FTEs. The complexity of pharmacy operations is growing.',
        reframe: 'But 30–50% of pharmacy technician time and 15–25% of pharmacist time is consumed by supply chain activities — ordering, receiving, stocking, counting, managing wholesaler discrepancies. This is work that doesn\'t require a pharmacy license. Meanwhile, clinical pharmacy programs — MTM, stewardship, medication safety — are understaffed because "we don\'t have the FTEs." The opportunity cost is real: every hour a pharmacist manages inventory is an hour not spent on interventions with documented outcomes impact.',
        evidence: 'Without strong analytics, strategic decisions (formulary changes, 340B optimization, wholesaler negotiations) are based on incomplete data assembled manually. You know what you spend in aggregate, but can you identify the specific formulary changes that would save the most? Can you quantify exactly how much 340B savings you\'re leaving uncaptured?',
        costOfInaction: 'Clinical pharmacy programs remain understaffed. Strategic decisions based on incomplete data. Pharmacy staff doing work that should be automated.',
        newWay: 'Automate supply chain work out of pharmacy workflows entirely. Free the team for clinical work. Drive strategic decisions with real-time analytics.',
        howWeEnableIt: 'Tecsys automates pharmacy supply chain operations — ordering, receiving, inventory management — and provides real-time analytics for spend, 340B, and formulary. Your team does clinical work. The system does supply chain work.',
      },

      'pharmacy-director': {
        hook: 'Your pharmacists are spending hours on inventory instead of patients — and the analytics to make better strategic decisions don\'t exist yet.',
        warmer: 'You balance clinical and operational demands daily. It\'s the nature of the role.',
        reframe: 'But the balance is wrong. Your pharmacists and techs are spending significant time on ordering, receiving, counting, and wholesaler management. And your ability to make strategic decisions — formulary optimization, 340B capture improvement, waste reduction — is limited by the data available.',
        evidence: 'Automating pharmacy supply chain operations typically frees 25–40% of pharmacy tech time and 10–20% of pharmacist time. And real-time analytics enable strategic decisions that generate ongoing savings.',
        costOfInaction: 'Clinical programs understaffed. Strategic opportunities missed. Staff frustrated by non-clinical workload.',
        newWay: 'Automate the operational. Inform the strategic. Focus the clinical.',
        howWeEnableIt: 'Tecsys PIMS automates supply chain operations and provides the analytics to drive formulary, 340B, and procurement optimization. Your team focuses on patients.',
      },

      'default': {
        hook: 'Pharmacy teams don\'t need more FTEs — they need to stop doing supply chain work that should be automated.',
        warmer: 'Pharmacy is stretched. Complexity is growing.',
        reframe: '30–50% of tech time and 15–25% of pharmacist time goes to supply chain tasks that don\'t require a license. Clinical programs are understaffed. Strategic decisions lack data.',
        evidence: 'Automation typically frees 25–40% of tech time. Real-time analytics enable strategic decisions worth ongoing savings.',
        costOfInaction: 'Understaffed clinical programs. Missed strategic opportunities. Staff doing non-clinical work.',
        newWay: 'Automate supply chain operations. Provide real-time analytics. Free the team for clinical work.',
        howWeEnableIt: 'Tecsys automates pharmacy operations and provides analytics for strategic decisions — freeing pharmacy staff for patient care.',
      },
    },
  },


  // ═══════════════════════════════════════════════════════════
  // CLUSTER GROUP: SUPPLY CHAIN VP / DIRECTOR
  // ═══════════════════════════════════════════════════════════

  // ─── CLUSTER 13: THE EFFICIENCY ILLUSION ────────────────
  {
    id: 'efficiency-illusion',
    name: 'The Efficiency Illusion',
    scopes: ['csc'],
    questionIds: ['SC-Q1', 'SC-Q2', 'SC-Q3'],
    triggerThreshold: 3.0,
    minAnsweredToTrigger: 2,
    priority: 1,

    framings: {
      'supply-chain-executive': {
        hook: 'Warehouse speed doesn\'t matter if you\'re picking the wrong things — and your demand signals are probably wrong.',
        warmer: 'Warehouse modernization is a natural priority. Faster picking, better automation, more throughput.',
        reframe: 'But the warehouse is efficiently executing against demand signals that may be wrong. PAR levels set months or years ago. Preference cards that are outdated. Historical averages that don\'t reflect tomorrow\'s surgical schedule. You\'re optimizing speed of execution on imperfect orders. 15–20% of what gets picked may never be used before it expires at the point of use.',
        evidence: 'Organizations that invest in demand accuracy before warehouse speed see 2–3x better outcomes. When you shift to consumption-driven replenishment and schedule-synced case cart building, you pick less, waste less, stock out less, and satisfy clinicians more.',
        costOfInaction: 'Capital invested in warehouse automation generating diminishing returns. Waste from picking against wrong demand signals. Clinical dissatisfaction despite warehouse metrics looking good.',
        newWay: 'Start upstream of the warehouse. Build demand planning from surgical schedule, census, and consumption data. Let demand accuracy drive warehouse workload down rather than automating a high-workload process.',
        howWeEnableIt: 'Tecsys connects demand signals — surgical schedule, POU consumption, census data — to warehouse operations. The warehouse picks what\'s actually needed, not what was historically ordered. Preference cards stay current. PAR levels adjust dynamically.',
      },

      'supply-chain-director': {
        hook: 'Your pick accuracy is great — but you\'re picking against PAR levels that nobody has optimized in months.',
        warmer: 'Your warehouse metrics are strong. Fill rates are high. Pick accuracy is solid.',
        reframe: 'But the demand driving those picks is stale. PAR levels were set based on estimates. Preference cards haven\'t been reconciled against actual usage. You\'re perfectly executing imperfect orders. The clinical areas still complain because they\'re getting the wrong things reliably instead of the right things.',
        evidence: 'When health systems compare what they pick to what actually gets consumed, 15–20% of picked inventory expires or returns unused from downstream locations.',
        costOfInaction: 'Wasted picks, expiration waste, clinical dissatisfaction despite strong warehouse metrics.',
        newWay: 'Consumption-driven demand. Surgical-schedule-synced case carts. Dynamic PAR optimization. Pick less, waste less, satisfy more.',
        howWeEnableIt: 'Tecsys connects consumption data and surgical schedule to your warehouse operations. Demand accuracy improves. Picks become more precise. Waste drops.',
      },

      'supply-chain-manager': {
        hook: 'Your team is working hard — but a lot of what you pick comes back unused or expires downstream.',
        warmer: 'Your picks are accurate. Your team hits their numbers.',
        reframe: 'But the numbers are based on demand signals that are out of date. You pick what the system tells you to pick. The question is whether the system is telling you the right thing. If preference cards are stale and PAR levels haven\'t been optimized, you\'re doing perfect work against imperfect data.',
        evidence: 'Most warehouse teams don\'t see what happens to products after they leave the dock. But downstream, 15–20% of picked items expire or return unused.',
        costOfInaction: 'Wasted labor on picks that don\'t get consumed. Returns that eat up receiving time.',
        newWay: 'Better demand data means fewer picks, less waste, and less rework.',
        howWeEnableIt: 'Tecsys optimizes demand signals so your team picks what\'s actually needed — less volume, higher accuracy, less waste.',
      },

      'default': {
        hook: 'Warehouse speed doesn\'t matter if demand signals are wrong — and 15–20% of picked inventory may never get used.',
        warmer: 'Warehouse automation and speed are natural priorities.',
        reframe: 'But efficiently executing imperfect orders doesn\'t improve outcomes. PAR levels, preference cards, and historical averages are often stale. Demand accuracy matters more than picking speed.',
        evidence: 'Organizations investing in demand accuracy first see 2–3x better outcomes than those automating first.',
        costOfInaction: 'Capital in automation with diminishing returns. Waste from wrong demand signals.',
        newWay: 'Fix demand accuracy before warehouse speed. Consumption-driven replenishment. Schedule-synced case carts.',
        howWeEnableIt: 'Tecsys connects real demand signals to warehouse operations — pick the right things, not just pick things faster.',
      },
    },
  },


  // ─── CLUSTER 14: THE POINT SOLUTION PATCHWORK ───────────
  {
    id: 'point-solution-patchwork',
    name: 'The Point Solution Patchwork',
    scopes: ['enterprise'],
    questionIds: ['SC-Q18', 'SC-Q27', 'SC-Q28'],
    triggerThreshold: 3.0,
    minAnsweredToTrigger: 2,
    priority: 2,

    framings: {
      'supply-chain-executive': {
        hook: 'Integration between 10 systems doesn\'t create a unified supply chain — it creates 10 versions of the truth.',
        warmer: 'You know the problem. You\'ve been trying to integrate these systems for years.',
        reframe: 'But integration is a band-aid. Even with perfect interfaces, you\'re still reconciling different data models. Your WMS thinks in cases and pallets. Your POU thinks in units on a shelf. Your pharmacy system has NDCs. Your ERP has financial codes. Making these systems "talk" doesn\'t make them "agree." The integration burden becomes the dominant technology cost — not licenses, but care and feeding of dozens of interfaces that break with every vendor upgrade.',
        evidence: 'Each new point solution adds integration complexity. Each integration is a project. Each project has bugs. Each bug needs IT support. An upgrade to one system triggers testing across all connected systems. It\'s a complexity spiral that incremental improvement feeds rather than breaks.',
        costOfInaction: 'Escalating integration burden. Data conflicts. IT consumed by maintenance instead of innovation. No single source of truth.',
        newWay: 'Don\'t integrate more — consolidate. Replace the patchwork with a unified platform. Integration drops from dozens of interfaces to a handful.',
        howWeEnableIt: 'Tecsys consolidates WMS, TMS, POU, pharmacy, and analytics into one platform with one data model. Instead of integrating 10 systems, you integrate one platform with your ERP and EMR.',
      },

      'it-executive': {
        hook: 'Every point solution you\'ve added was the right decision at the time — but collectively they\'ve created an integration burden that\'s consuming your team.',
        warmer: 'Each system was purchased to solve a real problem. The decisions were sound individually.',
        reframe: 'But collectively, they\'ve created a maintenance portfolio that consumes IT resources disproportionate to their strategic value. The integration layer between 8–10 supply chain systems is fragile, expensive, and demands constant attention. Each vendor upgrade triggers regression testing across connected systems. Master data conflicts between systems create data quality issues that IT is expected to resolve.',
        evidence: 'IT teams typically spend 60–80% of their supply chain technology effort on maintenance and integration rather than innovation. The support ticket volume from confused users navigating multiple systems adds to the burden.',
        costOfInaction: 'IT resources consumed by maintenance instead of strategic projects. Fragile integrations. User frustration from multiple interfaces.',
        newWay: 'Platform consolidation reduces the integration footprint by 70–80%. One vendor relationship for supply chain instead of 8–10.',
        howWeEnableIt: 'Tecsys consolidates supply chain functions into one platform. IT manages one vendor relationship, one integration to ERP, one integration to EMR. Cloud SaaS eliminates infrastructure burden.',
      },

      'it-director': {
        hook: 'You\'re spending most of your supply chain IT effort maintaining integrations — not building capabilities.',
        warmer: 'You keep the systems running. You maintain the interfaces. You troubleshoot the breaks.',
        reframe: 'But you know the architecture is unsustainable. Every new system adds integration threads. Every vendor upgrade is a testing project. Every master data conflict is your problem even though it originates in business process gaps. The 30–40 interfaces between supply chain systems are each a potential failure point that your team monitors and maintains.',
        evidence: 'Consolidating to a single supply chain platform typically reduces integration points from 30–40 down to 5–10 (primarily ERP and EMR). The maintenance burden drops proportionally.',
        costOfInaction: 'Your team stays in maintenance mode. Strategic projects get deprioritized. Every vendor sunset or upgrade is a crisis.',
        newWay: 'Fewer systems, fewer integrations, fewer vendor relationships.',
        howWeEnableIt: 'Tecsys replaces multiple supply chain point solutions with one platform. Your integration footprint shrinks dramatically. Pre-built connectors to major ERPs and EMRs replace custom interfaces.',
      },

      'default': {
        hook: 'Integrating 10 systems doesn\'t create a unified supply chain — it creates 10 competing versions of the truth.',
        warmer: 'Each system was the right decision at the time.',
        reframe: 'But collectively, the integration burden exceeds the value of any individual system. Different data models, master data conflicts, fragile interfaces, and constant maintenance consume resources disproportionate to strategic value.',
        evidence: 'IT teams spend 60–80% of supply chain technology effort on maintenance. Each point solution addition increases complexity non-linearly.',
        costOfInaction: 'Escalating integration costs. No single source of truth. IT in maintenance mode.',
        newWay: 'Platform consolidation. One system, one data model, minimal integrations.',
        howWeEnableIt: 'Tecsys consolidates WMS, TMS, POU, pharmacy, and analytics into one platform — reducing integration from 30+ interfaces to a handful.',
      },
    },
  },


  // ─── CLUSTER 15: THE LAST MILE GAP ─────────────────────
  {
    id: 'last-mile-gap',
    name: 'The Last Mile Gap',
    scopes: ['nursing', 'procedural'],
    questionIds: ['SC-Q10', 'SC-Q13', 'SC-Q6', 'SC-Q24'],
    triggerThreshold: 3.0,
    minAnsweredToTrigger: 2,
    priority: 3,

    framings: {
      'supply-chain-executive': {
        hook: 'You have strong visibility in the warehouse and progressively less as supplies move toward the patient — and that\'s where most waste occurs.',
        warmer: 'Your warehouse is well-managed. You have systems, data, and dedicated staff there.',
        reframe: 'But by the time inventory reaches a nursing storeroom or satellite location, it\'s often invisible. No real-time data, no consumption tracking, no expiration management. This "last mile gap" is where the majority of supply chain waste occurs — products expiring, slow-movers accumulating, different facilities using different products. Your total enterprise inventory is 15–30% higher than optimal, but you can\'t see it because downstream inventory isn\'t in any system.',
        evidence: 'Supply chain leaders typically focus energy on warehouse efficiency (where they have data) and underinvest in point-of-use management (where waste happens). It\'s the "looking where the light is" problem.',
        costOfInaction: 'Expiration waste. Excess inventory. Inconsistency. And no data to optimize what you can\'t see.',
        newWay: 'Extend supply chain management to the point of use with the same rigor as the warehouse.',
        howWeEnableIt: 'Tecsys extends from dock to bedside — the same platform that runs your warehouse manages every storeroom, OR, cath lab, and pharmacy location. Real-time visibility, demand-driven replenishment, and expiration tracking everywhere.',
      },

      'supply-chain-director': {
        hook: 'Your warehouse metrics look great — but downstream of the dock, inventory becomes invisible.',
        warmer: 'Your warehouse operations are solid. You know what you have, where it is, and how fast it moves.',
        reframe: 'But that visibility evaporates once products ship to hospitals. Storeroom inventory is managed by periodic counts — or not managed at all. PAR levels are static. Expirations are caught by quarterly audits if they\'re caught at all. Your data about downstream inventory is a rough estimate, not a managed asset.',
        evidence: 'When health systems extend real-time tracking to downstream locations, they consistently find 15–30% excess inventory and significant expiration waste that was invisible from the warehouse perspective.',
        costOfInaction: 'You\'re optimizing the warehouse while the majority of waste happens downstream. Your metrics look good but the clinical experience and total inventory investment tell a different story.',
        newWay: 'Same tools, same rigor, same visibility — extended from warehouse to every downstream location.',
        howWeEnableIt: 'Tecsys manages downstream locations on the same platform as your warehouse. Same data, same optimization, same visibility from dock to bedside.',
      },

      'default': {
        hook: 'Strong warehouse visibility and weak point-of-use visibility means you\'re optimizing where data exists, not where waste occurs.',
        warmer: 'Warehouse management is solid. Systems and processes are mature there.',
        reframe: 'Most supply chain waste occurs downstream — in storerooms, procedural areas, and satellite locations where real-time data doesn\'t exist.',
        evidence: '15–30% excess inventory in downstream locations. Expiration waste between manual audits.',
        costOfInaction: 'Invisible waste. Unmanaged downstream inventory. PAR levels that never optimize.',
        newWay: 'Extend warehouse-level discipline to every downstream location.',
        howWeEnableIt: 'Tecsys provides one platform from warehouse to bedside — same visibility, same replenishment logic, same optimization everywhere.',
      },
    },
  },


  // ─── CLUSTER 16: THE TRANSPORTATION BLACK HOLE ──────────
  {
    id: 'transportation-black-hole',
    name: 'The Transportation Black Hole',
    scopes: ['transport'],
    questionIds: ['SC-Q19', 'SC-Q20', 'SC-Q21', 'SC-Q22'],
    triggerThreshold: 3.0,
    minAnsweredToTrigger: 2,
    priority: 4,

    framings: {
      'supply-chain-executive': {
        hook: 'You\'ve invested in your warehouse and your hospitals — but what happens between them is a black box.',
        warmer: 'Your warehouse has systems. Your hospitals have systems (or are getting them). Transportation connects the two.',
        reframe: 'But transportation is typically the least-managed segment. Fixed routes, paper manifests, no real-time tracking. Nobody knows where a truck is until it arrives. Urgent deliveries are expensive because they\'re unplanned. And for hospital-at-home expansion, this gap becomes a strategic limitation — you can\'t build a reliable home care supply chain on ad-hoc transportation management.',
        evidence: 'Clinical areas can\'t plan staffing around unpredictable deliveries. Receiving staff are idle when trucks are late and overwhelmed when multiple arrive at once. Courier costs for urgent deliveries are rarely optimized.',
        costOfInaction: 'Unpredictable delivery times. Premium urgent delivery costs. Clinical planning disrupted. Home care expansion limited.',
        newWay: 'Manage transportation with the same rigor as warehouse and hospital operations — optimized routing, real-time tracking, dynamic scheduling.',
        howWeEnableIt: 'Tecsys TMS is purpose-built for healthcare delivery — route optimization, real-time tracking, proof of delivery, temperature monitoring, and dynamic dispatch. Same platform as WMS and POU.',
      },

      'supply-chain-director': {
        hook: 'Your routes are fixed, your manifests are paper, and your hospitals find out about late deliveries when the dock is empty.',
        warmer: 'Your routes work. Deliveries happen. The system functions.',
        reframe: 'But "functions" isn\'t "optimized." Fixed routes don\'t adapt to demand changes. Paper manifests mean no real-time visibility. Late deliveries are discovered at the receiving dock, not prevented in advance. And urgent/stat deliveries cost a premium because they\'re always reactive.',
        evidence: 'Route optimization typically reduces delivery costs 10–20%. Predictive visibility reduces urgent deliveries by catching potential delays before they happen.',
        costOfInaction: 'Higher than necessary delivery costs. Reactive urgent spending. No data to optimize routes.',
        newWay: 'Route optimization. Real-time tracking. Proactive exception management.',
        howWeEnableIt: 'Tecsys TMS optimizes routes, tracks deliveries in real time, and alerts when exceptions develop — connected to the same platform that manages your warehouse and hospital supply chain.',
      },

      'default': {
        hook: 'Transportation between warehouse and hospital is the least-managed, least-visible part of most health system supply chains.',
        warmer: 'Deliveries happen. Routes run. The system works.',
        reframe: 'But "works" isn\'t optimized. No real-time tracking, fixed routes, paper manifests, and unpredictable delivery times create downstream problems.',
        evidence: 'Route optimization reduces costs 10–20%. Real-time visibility prevents urgent delivery premium costs.',
        costOfInaction: 'Unpredictable deliveries. Premium urgent costs. No optimization data.',
        newWay: 'Purpose-built TMS with optimization, tracking, and dynamic scheduling.',
        howWeEnableIt: 'Tecsys TMS provides healthcare-specific delivery logistics — route optimization, real-time tracking, proof of delivery — on the same platform as WMS and POU.',
      },
    },
  },


  // ═══════════════════════════════════════════════════════════
  // CLUSTER GROUP: IT / CIO
  // ═══════════════════════════════════════════════════════════

  // ─── CLUSTER 17: THE COMPLEXITY SPIRAL ──────────────────
  {
    id: 'complexity-spiral',
    name: 'The Complexity Spiral',
    scopes: ['enterprise'],
    questionIds: ['IT-Q1', 'IT-Q2', 'IT-Q3', 'IT-Q5'],
    triggerThreshold: 3.0,
    minAnsweredToTrigger: 2,
    priority: 1,

    framings: {
      'it-executive': {
        hook: 'Every point solution you\'ve added was the right call — but collectively they\'ve created a complexity spiral that incremental improvement feeds, not breaks.',
        warmer: 'Your supply chain technology evolved organically. Each system was purchased to solve a real problem.',
        reframe: 'But the pattern is predictable: identify gap → buy point solution → build integration → add complexity. Repeat. Eventually, the integration burden becomes the dominant cost — not the software licenses, but the care and feeding of dozens of interfaces that break with every upgrade. The data quality problem compounds it: 8–10 systems each maintaining their own version of the item master, vendor master, and location hierarchy means constant conflicts and reconciliation.',
        evidence: 'IT teams spend 60–80% of supply chain technology effort on maintenance. An upgrade to one system triggers testing across all connected systems. A vendor sunset requires rebuilding integrations. The "single source of truth" is structurally impossible when truth lives in 10 places.',
        costOfInaction: 'The spiral accelerates. Each new system adds complexity faster than you can simplify. IT stays in maintenance mode. Strategic projects are perpetually deferred.',
        newWay: 'Break the spiral by consolidating. Replace the patchwork with a purpose-built platform and integrate that one platform with your ERP and EMR.',
        howWeEnableIt: 'Tecsys consolidates WMS, TMS, POU, pharmacy, and analytics into one platform. Integration drops from 30+ interfaces to a handful. Master data conflicts disappear. IT shifts from maintenance to strategy.',
      },

      'it-director': {
        hook: 'You\'re maintaining 30+ interfaces between supply chain systems — and every vendor upgrade is a regression testing project.',
        warmer: 'You keep it all running. Your integrations work. Your team is skilled.',
        reframe: 'But the effort is disproportionate to the value. Most of your supply chain IT time goes to maintaining interfaces, troubleshooting data conflicts, and testing upgrades — not building new capabilities. Each point solution vendor has their own upgrade cycle, their own support model, and their own data format. You\'re the one reconciling all of it.',
        evidence: 'Consolidating from 8–10 supply chain systems to a single platform typically reduces integration points from 30–40 to 5–10. The maintenance burden drops proportionally. Support tickets from confused users navigating multiple systems drop dramatically.',
        costOfInaction: 'Your team stays in maintenance mode. Innovation capacity is consumed by keeping existing systems alive. Every vendor sunset is a crisis.',
        newWay: 'Fewer systems. Fewer integrations. Fewer vendors. More time for strategic work.',
        howWeEnableIt: 'Tecsys replaces multiple point solutions with one platform. Pre-built ERP and EMR connectors replace custom interfaces. Cloud SaaS eliminates infrastructure maintenance.',
      },

      'it-manager': {
        hook: 'You know which interface breaks every Tuesday at 3am — and you know the architecture won\'t get simpler by adding another system.',
        warmer: 'You maintain the integrations. You fix the breaks. You know the technical debt intimately.',
        reframe: 'Every workaround you\'ve built is technical debt. Every flat file transfer that should be an API. Every manual reconciliation process that exists because two systems disagree on item numbering. You fix symptoms daily while the root cause — too many systems with incompatible data models — remains.',
        evidence: 'The time spent on daily integration monitoring, break-fix, and manual reconciliation across 8–10 supply chain systems typically consumes the majority of an integration team\'s capacity.',
        costOfInaction: 'Same breaks repeating. Same workarounds maintained. No time for improvements.',
        newWay: 'One platform with one data model eliminates the conflicts at the source.',
        howWeEnableIt: 'Tecsys replaces the point solution patchwork with a unified platform. The interfaces that break at 3am stop existing because the systems they connected stop being separate.',
      },

      'default': {
        hook: 'Each point solution solved a problem — collectively they\'ve created a complexity spiral.',
        warmer: 'Every system was the right decision individually.',
        reframe: 'But the integration burden has become the dominant cost. 8–10 systems with incompatible data models create constant conflicts, fragile interfaces, and maintenance that consumes IT resources.',
        evidence: '60–80% of supply chain IT effort goes to maintenance. Each new system increases complexity non-linearly.',
        costOfInaction: 'The spiral accelerates. IT stays in maintenance mode.',
        newWay: 'Platform consolidation breaks the spiral.',
        howWeEnableIt: 'Tecsys consolidates supply chain functions into one platform — reducing interfaces, eliminating data conflicts, and freeing IT for strategic work.',
      },
    },
  },


  // ─── CLUSTER 18: THE INTEGRATION DEBT ───────────────────
  {
    id: 'integration-debt',
    name: 'The Integration Debt',
    scopes: ['enterprise'],
    questionIds: ['IT-Q6', 'IT-Q7', 'IT-Q8', 'IT-Q9'],
    triggerThreshold: 3.0,
    minAnsweredToTrigger: 2,
    priority: 2,

    framings: {
      'it-executive': {
        hook: 'Your integrations "work" — but they\'re masking data quality, latency, and completeness problems that the business doesn\'t see.',
        warmer: 'The integrations function. Data flows. Systems connect.',
        reframe: 'But "working" integrations accumulate debt — one-directional flows that should be bi-directional, batch processing where real-time is needed, master data governance by exception, and fragile point-to-point connections instead of a proper integration layer. Each shortcut creates ongoing maintenance burden and risk.',
        evidence: 'Common integration debt patterns: purchase orders flow to supply chain but receiving confirmations don\'t flow back to finance. Inventory data refreshes overnight so views are 12+ hours stale. Each system maintains its own item master with discrepancies fixed reactively, not proactively.',
        costOfInaction: 'Finance working with stale data. Clinical decisions based on yesterday\'s inventory. Master data conflicts undermining trust in the data. And every vendor upgrade potentially breaking the fragile interfaces.',
        newWay: 'Design integration intentionally — API-first, event-driven, with clear system of record for each data domain. But more importantly, reduce the number of integrations by consolidating systems.',
        howWeEnableIt: 'Tecsys provides certified pre-built integrations with major ERPs (Workday Select Partner, Oracle, SAP) and EMRs. Modern APIs replace batch files. One data model eliminates master data conflicts. Integration debt starts shrinking instead of growing.',
      },

      'it-director': {
        hook: 'Your "working" integrations are built on technical debt — one-way flows, stale batch data, and master data that nobody governs.',
        warmer: 'Your integrations deliver data. The business uses it.',
        reframe: 'But you know the shortcuts. The receiving interface that\'s one-directional. The inventory feed that runs at midnight. The item master discrepancies you reconcile manually every week. Each one is integration debt that creates ongoing maintenance cost and data quality risk.',
        evidence: 'Integration debt compounds like financial debt. Each shortcut makes the next upgrade harder, the next system addition more complex, and master data reconciliation more time-consuming.',
        costOfInaction: 'Growing maintenance burden. Increasing fragility. Data quality erosion.',
        newWay: 'Reduce integration points by consolidating systems. Replace custom interfaces with certified pre-built connectors. Establish clear data governance.',
        howWeEnableIt: 'Tecsys pre-built ERP and EMR connectors replace custom integration development. Single data model eliminates internal master data conflicts. API-first architecture replaces batch processing.',
      },

      'default': {
        hook: '"Working" integrations often mask data quality, latency, and completeness problems.',
        warmer: 'Integrations function. Data flows.',
        reframe: 'But accumulated shortcuts — one-way flows, batch processing, ungoverned master data — create ongoing debt that compounds with every system addition or upgrade.',
        evidence: 'One-directional integrations, 12+ hour data latency, and master data conflicts managed by exception are symptoms of integration debt.',
        costOfInaction: 'Growing fragility, stale data, declining trust in the numbers.',
        newWay: 'Consolidate systems to reduce integration points. Replace custom interfaces with pre-built connectors.',
        howWeEnableIt: 'Tecsys provides certified ERP/EMR connectors, API-first architecture, and a unified data model that eliminates integration debt at the source.',
      },
    },
  },


  // ─── CLUSTER 19: THE INFRASTRUCTURE BURDEN ──────────────
  {
    id: 'infrastructure-burden',
    name: 'The Infrastructure Burden',
    scopes: ['enterprise'],
    questionIds: ['IT-Q4', 'IT-Q12', 'IT-Q15'],
    triggerThreshold: 2.5, // Lower threshold — only triggers for truly immature infrastructure
    minAnsweredToTrigger: 2,
    priority: 3,

    framings: {
      'it-executive': {
        hook: 'The infrastructure cost of supply chain systems is more than hosting — it\'s the total lifecycle of patching, upgrades, security, and DR across every system.',
        warmer: 'You\'re managing infrastructure fine. Cloud migration is underway for some systems.',
        reframe: 'But each supply chain system on-premise or in hybrid deployment has its own patching schedule, upgrade cycle, security requirements, and DR plan. Multiply that by 8–10 systems and the maintenance portfolio is substantial. Each system must independently meet HIPAA requirements. Each needs vulnerability monitoring. Each has its own DR procedure — and most organizations don\'t test supply chain DR because it\'s not classified as "mission critical" like the EMR.',
        evidence: 'But a warehouse system outage means no case carts, no PAR replenishment, no pharmacy supply distribution. Clinical areas feel the impact within hours. Supply chain IS mission critical — it just hasn\'t been treated that way from a DR perspective.',
        costOfInaction: 'IT resources consumed by per-system lifecycle management. Uneven security posture across systems. Untested DR for systems that are functionally mission-critical.',
        newWay: 'Cloud-native SaaS eliminates the infrastructure burden. Vendor manages patching, upgrades, security, and DR. IT\'s role shifts from operations to governance.',
        howWeEnableIt: 'Tecsys is cloud-native SaaS — vendor-managed security (SOC 2, HIPAA), automated upgrades, multi-region DR. IT manages governance and integration, not infrastructure.',
      },

      'it-director': {
        hook: 'Each on-premise supply chain system is a separate maintenance stream — patching, upgrades, security, DR — and you\'re managing all of them.',
        warmer: 'You keep them running. Your team is capable.',
        reframe: 'But the effort is significant. Each system\'s upgrade cycle is a project. Each patch needs testing against connected systems. Security monitoring is per-system. DR testing is often deprioritized for supply chain systems. And when something fails at 2am, it\'s your team responding.',
        evidence: 'Moving to vendor-managed SaaS for supply chain typically frees 30–50% of the IT team\'s supply chain support capacity — because infrastructure management, patching, and DR are transferred to the vendor.',
        costOfInaction: 'Ongoing infrastructure burden. Security risk from inconsistent patching. Untested DR.',
        newWay: 'SaaS. Let the vendor manage the infrastructure.',
        howWeEnableIt: 'Tecsys cloud SaaS — no on-premise infrastructure. Vendor-managed everything. Your team focuses on governance and integration.',
      },

      'default': {
        hook: 'On-premise supply chain systems create an infrastructure burden that\'s larger than most organizations measure.',
        warmer: 'Infrastructure is managed. Systems run.',
        reframe: 'But each system requires its own patching, upgrades, security monitoring, and DR — multiplied by 8–10 systems, the total lifecycle cost is substantial.',
        evidence: 'Supply chain systems are functionally mission-critical but often lack proper DR testing. A warehouse outage impacts clinical areas within hours.',
        costOfInaction: 'Per-system lifecycle costs. Security gaps. Untested DR for critical systems.',
        newWay: 'Cloud SaaS eliminates infrastructure burden.',
        howWeEnableIt: 'Tecsys cloud-native SaaS — vendor-managed infrastructure, security, and DR. IT shifts from operations to governance.',
      },
    },
  },
];


// ═══════════════════════════════════════════════════════════
// HELPER FUNCTIONS
// ═══════════════════════════════════════════════════════════

/**
 * Calculate the average score for a cluster based on answered questions.
 * @param {Object} cluster - Cluster object from INSIGHT_CLUSTERS
 * @param {Object} answers - Map of questionId → score (1-5)
 * @returns {{ avgScore: number, answeredCount: number, totalQuestions: number }}
 */
export const calculateClusterScore = (cluster, answers) => {
  const answeredInCluster = cluster.questionIds.filter(qId => answers[qId] !== undefined);
  const totalScore = answeredInCluster.reduce((sum, qId) => sum + answers[qId], 0);
  const avgScore = answeredInCluster.length > 0 ? totalScore / answeredInCluster.length : null;

  return {
    avgScore,
    answeredCount: answeredInCluster.length,
    totalQuestions: cluster.questionIds.length,
  };
};

/**
 * Get clusters that are triggered for a given set of answers and role.
 * @param {string[]} selectedScopes - Array of selected area scope IDs
 * @param {Object} answers - Map of questionId → score (1-5)
 * @returns {Array} Triggered clusters with scores
 */
export const getTriggeredClusters = (selectedScopes, answers) => {
  return INSIGHT_CLUSTERS
    .filter(cluster => {
      // Cluster must be relevant to at least one selected scope
      const scopeRelevant = cluster.scopes.some(s => selectedScopes.includes(s));
      if (!scopeRelevant) return false;

      const { avgScore, answeredCount } = calculateClusterScore(cluster, answers);

      // Must have minimum answered questions
      if (answeredCount < cluster.minAnsweredToTrigger) return false;

      // Must be at or below threshold
      if (avgScore === null || avgScore > cluster.triggerThreshold) return false;

      return true;
    })
    .map(cluster => ({
      ...cluster,
      score: calculateClusterScore(cluster, answers),
    }))
    .sort((a, b) => {
      // Primary sort: lowest average score (biggest gap) first
      if (a.score.avgScore !== b.score.avgScore) {
        return a.score.avgScore - b.score.avgScore;
      }
      // Secondary sort: more answered questions = stronger signal
      if (a.score.answeredCount !== b.score.answeredCount) {
        return b.score.answeredCount - a.score.answeredCount;
      }
      // Tertiary sort: priority value (lower = higher priority)
      return a.priority - b.priority;
    });
};

/**
 * Get the top N prioritized clusters for display.
 * @param {string[]} selectedScopes
 * @param {Object} answers
 * @param {number} max - Maximum clusters to return (default 3)
 * @returns {Array}
 */
export const getPrioritizedClusters = (selectedScopes, answers, max = 3) => {
  return getTriggeredClusters(selectedScopes, answers).slice(0, max);
};

/**
 * Get the appropriate framing for a cluster based on role.
 * Uses fallback hierarchy: exact match → department-altitude → department → default
 * @param {Object} cluster
 * @param {string} framingKey - From role definition
 * @returns {Object} Framing object with hook, warmer, reframe, etc.
 */
export const getClusterFraming = (cluster, framingKey) => {
  if (cluster.framings[framingKey]) return cluster.framings[framingKey];

  // Fallback: try removing the last segment (e.g., 'clinical-director-procedural' → 'clinical-director')
  const parts = framingKey.split('-');
  if (parts.length > 2) {
    const fallback1 = parts.slice(0, 2).join('-');
    if (cluster.framings[fallback1]) return cluster.framings[fallback1];
  }

  // Fallback: try first segment only (e.g., 'clinical')
  if (parts.length > 1) {
    const fallback2 = parts[0];
    if (cluster.framings[fallback2]) return cluster.framings[fallback2];
  }

  return cluster.framings['default'] || null;
};
