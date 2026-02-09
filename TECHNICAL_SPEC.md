# Tecsys Healthcare Sales Enablement Hub — Technical Specification

## Purpose

An interactive web application that enables Tecsys sales reps (and their champions inside health systems) to quickly articulate persona-specific value propositions. The tool replaces lengthy slide decks with a clickable journey map that adapts messaging to who's in the room — letting reps spend less time presenting and more time having conversations.

### Design Philosophy (from Ryan validation)

> "If we can articulate the value quickly and easily, then we can spend more time having conversations with them."

- Speed over completeness — a rep should be able to convey value in under 60 seconds per persona
- Champions use this to sell internally — send a CNO a clinical-specific landing view, not a generic deck
- Every value prop should be clickable to reveal *how* Tecsys delivers it
- The ROI story is the same across personas — it's just **reordered by priority** for each audience

---

## Architecture: 3-Layer Interactive Map

### Layer 1: Platform Overview (Top Level)

A visual map showing the full Tecsys healthcare supply chain platform. Think of it as a "game board" — users see a health system ecosystem with clickable territories.

#### Territories (Clickable Nodes)

| Territory | Description | Key Visual |
|-----------|-------------|------------|
| **CSC / Self-Distribution** | Consolidated service center: med/surg, pharmacy ops, surgical case picking, automation, homecare, ancillary services, staging/shipping. 80% market share. | Warehouse building |
| **In-Hospital Supply Chain** | Hospital POU: central store, nursing units, cath lab/IR, operating rooms, pharmacy, receiving. Clinically-integrated supply chain with EMR integration. | Hospital building |
| **Delivery & Transportation** | Delivery tracking, courier dispatch, home delivery. Connects CSC to hospitals, clinics, patient homes. Tracks all goods movement. | Routes/trucks between buildings |

#### Cross-Cutting Layers (Always Visible)

| Layer | Description |
|-------|-------------|
| **Demand Planning** | Demand planning & order management, forecasting, procurement, buyer workbench. Sits above all territories. |
| **BI / Analytics (TecsysIQ)** | Separate product. Custom dashboards, apps, ML forecasting. Connects all data sources. |
| **Integration Engine** | Agnostic interface engine. Integrates Workday, Oracle, Epic, Cerner. API-based connectivity (including half-pipe API capability). EDI support: 850, 855, 832, 856, 810. GHX + DSCSA partners. |

#### Flow Arrows

Visual arrows showing inventory flow between nodes:
- Manufacturer → CSC
- Manufacturer → Hospital (direct)
- CSC → Hospital
- CSC → Clinics / Patient Homes
- Hospital ↔ Hospital (transfers)

Users can click on flow arrows to see what moves along that path and what Tecsys manages.

---

### Layer 2: Territory Drill-Down

Clicking a territory on Layer 1 expands to show sub-areas.

#### CSC / Self-Distribution Sub-Areas

| Sub-Area | Description |
|----------|-------------|
| Pharmacy Operations | Centralized pharma within warehouse, compounding, repackaging |
| Surgical Case Picking | Centralized case cart assembly, custom packs |
| Automation / Med-Surg Picking | LUM picking, pick modules, carousels, ASRS, VLM |
| Staging & Outbound Shipping | Final-mile prep, consolidated shipments |
| Homecare | Home delivery supply chain, DME, tailored kits |
| Ancillary Services | Food, document management, equipment storage |

#### In-Hospital Sub-Areas

| Sub-Area | Description |
|----------|-------------|
| Central Store | Receiving, put-away, main storage, picking |
| Nursing Units | PAR management, kanban, automated replenishment |
| Cath Lab & IR | Specialty items, expiry tracking, case costing |
| Operating Rooms | Case cart management, preference cards, EMR integration, charge capture |
| Pharmacy | PIMS, ADM replenishment, controlled substances, 340B, DSCSA, satellites |
| Receiving | Dock operations, DSCSA verification, put-away |

#### Delivery & Transportation Sub-Areas

| Sub-Area | Description |
|----------|-------------|
| Delivery Tracking | Real-time package visibility, proof of delivery |
| Courier Dispatch | Driver management, route optimization |
| Home Delivery | Patient home, DME, medical supplies |

---

### Layer 3: Area Detail View

Clicking a sub-area in Layer 2 opens a detail panel with:

1. **Persona Selector** — Tabs or toggle: Supply Chain, Clinical, Pharmacy, CFO, IT
2. **Value Propositions** — Ordered by priority for the selected persona (same props, different order)
3. **Clickable Value Props** — Each value prop expands to show *how* Tecsys delivers it
4. **Data Capture Technologies** — Hardware/tech used in that area
5. **Competitive Differentiation** — How Tecsys compares (where relevant)
6. **Reference Customers** — Logos of customers using Tecsys in that area
7. **Seismic Asset Links** — Direct links to relevant collateral (placeholder for now)
8. **ROI Calculator Link** — Link to Excel ROI tool (per area)

---

## Persona System

### Five Core Personas

Each persona sees the same platform — but value props are reordered and messaging is tailored.

| Persona | Core Message | Entry Point |
|---------|-------------|-------------|
| **Supply Chain** | Visibility, control, and cost optimization across the entire supply network | CSC, Central Store, Demand Planning |
| **Clinical / CNO** | Save clinician time. Stop worrying about supplies. Focus on patient care. | Nursing Units, OR, Cath Lab/IR |
| **Pharmacy Leadership** | One orchestration layer above everything — ADMs, EHR, wholesalers, 340B, DSCSA | Pharmacy (hospital + CPSC), DSCSA, 340B |
| **CFO / Economic Buyer** | Exactly how much you're saving and earning. Supply chain as revenue enabler. | All areas — focused on ROI metrics |
| **IT** | One platform, not ten. Consolidate systems, reduce interfaces, unified view. | Integration layer, TecsysIQ, all hospital systems |

### Sub-Persona Layering (Ryan Feedback)

Within each persona, messaging priority shifts based on seniority/role:

#### Supply Chain Sub-Personas

| Sub-Persona | Priority Reordering |
|-------------|-------------------|
| **Chief Supply Chain Officer** | Lead with: Monetizing operations, strategic partnerships with manufacturers, enterprise transformation |
| **VP Supply Chain** | Lead with: Network-wide visibility, operational efficiency, cost optimization — stays high-level, not granular |
| **Director / Manager** | Lead with: Full inventory visibility and control across the network, day-to-day operational improvements, workflow optimization — they deal with this daily |
| **Warehouse Manager** | Lead with: Picking efficiency, automation, labor optimization, throughput |

#### Clinical Sub-Personas

| Sub-Persona | Priority Reordering |
|-------------|-------------------|
| **CNO** | Lead with: Clinician time savings (10% labor recovery), nurse satisfaction, patient safety |
| **Nurse Manager** | Lead with: Supplies on the shelf, no hoarding, less time on supply tasks |
| **OR Director** | Lead with: Case cart accuracy, no cancelled cases, preference card optimization |

#### Pharmacy Sub-Personas

| Sub-Persona | Priority Reordering |
|-------------|-------------------|
| **Chief Pharmacy Officer** | Lead with: Centralization strategy, 340B optimization, DSCSA compliance, enterprise control |
| **Pharmacy Director** | Lead with: ADM replenishment, workflow efficiency, inventory reduction, shrinkage control |

#### CFO — No sub-personas needed. Single view focused on ROI metrics.

#### IT Sub-Personas

| Sub-Persona | Priority Reordering |
|-------------|-------------------|
| **CIO / VP IT** | Lead with: Platform consolidation, fewer vendors, strategic alignment |
| **IT Director / Integration** | Lead with: Fewer interfaces, API connectivity, EDI support, maintenance reduction |

---

## Value Propositions by Area (Full Reference)

### Key Principle (Ryan)

> "The ROI is the same. They're just ordered differently to make that audience feel special."

All value props below exist for every persona — the app reorders them based on the active persona selector.

### Supply Chain — CSC / Warehouse

| Priority | Value Proposition | How We Deliver (Expandable) |
|----------|------------------|---------------------------|
| 1 | Monetize operations — share data with manufacturers to negotiate better contracts | Manufacturer data sharing partnerships, contract analytics |
| 2 | Full inventory visibility and control across the entire network | Single platform, real-time tracking across all locations |
| 3 | Optimize picking across different warehouse zones with guided workflows | LUM picking, pick modules, voice-directed workflows |
| 4 | Demand planning and forecasting engine for optimal inventory investment | ML-powered forecasting, demand consolidation |
| 5 | Transportation management — manage fleet, drivers, visibility of all goods movement | TMS module, route optimization, driver dispatch |
| 6 | Track anything that moves — not just supplies but everything in the system | RFID, barcode, real-time location tracking |
| 7 | Better resilience and safety stock management for disruption preparedness | Demand planning algorithms, safety stock optimization |
| 8 | Centralized case picking built from 20+ years of unique health system workflows | Purpose-built case cart workflows, preference card integration |
| 9 | Scalable maturity path: PPE → med/surg → case carts → specialty → custom packs → pharma | Modular platform, phased implementation |

### Supply Chain — In-Hospital

| Priority | Value Proposition | How We Deliver (Expandable) |
|----------|------------------|---------------------------|
| 1 | Standardization of supply practices across all facilities — one platform driving the same work across all clinical settings. Staff learn it in one care setting and it's the same in another. Different from competitors and ERPs. | Single platform architecture, consistent UX across all care settings (ER, cath lab, IR, nursing, urgent care, clinics). Hardware agnostic — flexible mix of cabinets, mobile, RFID, barcode per department need. |
| 2 | Case costing visibility — know true cost per procedure | Data capture at point of use, automatic charge capture |
| 3 | Consolidated demand data feeding back to CSC and procurement | Demand signal aggregation, automated reorder points |
| 4 | Reduce shrinkage through tracking and RFID technologies | RFID cabinets, perpetual inventory, diversion detection |
| 5 | Preference card / PPI optimization and standardization | Preference card management, physician preference tracking |
| 6 | Enterprise-wide inventory visibility including high-cost items outside item master | Global inventory view, consignment tracking, tissue tracking |

### Supply Chain — Delivery

| # | Value Proposition |
|---|------------------|
| 1 | Manage fleet logistics — drivers, routes, schedules across all facilities |
| 2 | Track all goods in transit — medical supplies, mail, DME, IT equipment, lab samples, laundry |
| 3 | Optimize transportation costs (services, labor, routes) — 3-7% savings |

### Supply Chain — Analytics

| # | Value Proposition |
|---|------------------|
| 1 | TecsysIQ for custom dashboards and predictive analytics |
| 2 | ML-powered forecasting — predict case consumption based on demographics and procedure types |
| 3 | Connect all data sources into unified reporting |

### Clinical / CNO — Nursing Units

| # | Value Proposition |
|---|------------------|
| 1 | Stuff is on the shelf when you need it — no more stockouts |
| 2 | Eliminates hoarding behavior through reliable automated replenishment |
| 3 | Removes supply chain activities from clinical staff — nurses focus on patient care |
| 4 | Recover up to 10% of clinical labor time currently spent on supply activities |

### Clinical / CNO — Operating Rooms

| # | Value Proposition |
|---|------------------|
| 1 | Better case cart management = no running around before procedures |
| 2 | Case planning tied to actual inventory on hand — never schedule what you can't supply |
| 3 | Picking done beforehand so nothing is missing at case time |
| 4 | Documentation in ONE system — Tecsys embedded as tab inside Epic |
| 5 | Data capture means lot/serial/expiry already captured — no manual input |
| 6 | No post-case fixing — data flows because it was captured upstream |
| 7 | Standardized, optimized supply practices that make clinicians happier |

### Clinical / CNO — Cath Lab / IR

| # | Value Proposition |
|---|------------------|
| 1 | Reduce product expiration with real-time tracking |
| 2 | Accurate case costing without clinical burden |
| 3 | Specialty item tracking (high-value, lot/serial/expiry sensitive) |

### Pharmacy — CPSC (Centralized)

| # | Value Proposition |
|---|------------------|
| 1 | Centralize 80-90% of purchasing, replenishment, repackaging, compounding to warehouse |
| 2 | Hospitals drop to 10-20% of those activities |
| 3 | Centralized purchasing with demand consolidation across all facilities |
| 4 | Demand planning & forecasting at warehouse level |
| 5 | QuickSort integration for best NDC pricing across contracts/accumulations |
| 6 | HHS drug shortage data built into ordering workflow |
| 7 | Centralized 340B with GPO prohibition accumulator |
| 8 | DSCSA compliance (LSPedia, Tracelink, Inmar, EPCIS) |
| 9 | Kits, trays, sterile/non-sterile compounding, repackaging |
| 10 | Specialty pharmacy, mail order, retail, nuclear pharmacy |
| 11 | Hospital-at-home capabilities |

### Pharmacy — Hospital Pharmacy

| # | Value Proposition |
|---|------------------|
| 1 | Agnostic orchestration — plugs into Epic Willow, ADMs, carousels, robotics |
| 2 | ADM replenishment from one system |
| 3 | POU for satellites, infusion, blood bank, storage, rad, lab, clinics, rehab |
| 4 | Express order entry for clinics, auto replenishment and returns |
| 5 | Temperature management, controlled substances, consignment |
| 6 | USP 795/797/800 compliance |
| 7 | NDC many-to-1 relationships, license verification |

### Pharmacy — ROI Metrics

| Metric | Value |
|--------|-------|
| Inventory reduction | 25-40% |
| Shrinkage reduction | 5-8% |
| Price accuracy improvement | 5-7% |
| Productivity increase | 20-30% |
| Distributor cost fee savings | 0.05% |
| GPO admin fee decrease | 2-3% |

### CFO / Economic Buyer — Financial Impact

| # | Value Proposition |
|---|------------------|
| 1 | Average impact of 13% of total supply chain spend |
| 2 | 6-12% savings on CSC items managed |
| 3 | 8-10% value on perioperative spend |
| 4 | 3-7% savings on fleet logistics costs |
| 5 | Reduced inventory spend through standardization and visibility |

### CFO — Revenue Recovery

| # | Value Proposition |
|---|------------------|
| 1 | Improved charge capture — data capture tech ensures no missed charges |
| 2 | Fewer cancelled cases = more revenue realized |
| 3 | Accurate case costing = better revenue projection and planning |

### CFO — Cost Avoidance

| # | Value Proposition |
|---|------------------|
| 1 | Expiration/waste reduction — less product expiring on shelves |
| 2 | Shrinkage reduction — RFID cabinets and tracking tech reduce theft/diversion |
| 3 | Inventory optimization — right stock levels, reduce overstock |
| 4 | Lost inventory avoidance through perpetual tracking |

### IT — Consolidation

| # | Value Proposition |
|---|------------------|
| 1 | Eliminate separate systems for tissue tracking, consignment, par/exchange carts, case picking, general supplies |
| 2 | One platform = fewer interfaces to manage and maintain |
| 3 | Unified view of the entire supply chain from one system |

### IT — Integration

| # | Value Proposition |
|---|------------------|
| 1 | Agnostic interface engine — connects to any ERP, EMR, automation |
| 2 | Pre-built integrations: Epic, Cerner, Workday, Oracle, Omnicell, BD, etc. |
| 3 | API connectivity — Workday and Oracle connections are API-based |
| 4 | Half-pipe API capability (being built with Info) |
| 5 | EDI support: 850, 855, 832, 856, 810 |
| 6 | GHX + DSCSA partners |

### IT — TecsysIQ

| # | Value Proposition |
|---|------------------|
| 1 | Data product that connects all systems into one analytics platform |
| 2 | Build custom dashboards and apps on transaction data |
| 3 | ML-powered forecasting and predictive analytics |
| 4 | Like the best version of Tableau — highly customizable for each operation |

---

## Data Capture Technologies by Area

| Hospital Area | Technologies |
|---------------|-------------|
| Nursing Units | Mobile & barcode (PAR count), mobile & barcode + RFID panel (kanban), RFID cabinet (perpetual) |
| Operating Rooms | Touch screen & barcode (unitary capture), RFID smart cabinet, EMR integration (Epic tab) |
| Cath Lab / IR | Touch screen & barcode, RFID smart cabinet, ESL+ (electronic shelf labels) |
| Central Store | Mobile devices, barcode scanners, RFID wand |
| Pharmacy | Barcode scanning, ADM integration, carousel integration, RFID, automation robotics |
| CSC / Warehouse | Voice, RF, RFID, automation interfaces, LUM pick, conveyor, VLM, ASRS, AutoStore, bots |

---

## Competitive Differentiation (Pharmacy Zone)

| Differentiator | What Competitors Lack (BD, Omnicell, Trulla) |
|---------------|----------------------------------------------|
| Complete SC integration (ERP, EMR, PIMS) | Competitors only connect to their own hardware |
| Full function WMS + WCS automation | No warehouse management capability |
| DSCSA compliance + delivery/TMS | No transportation management |
| Order/demand consolidation + forecasting | No demand planning engine |
| Centralized 340B + GPO prohibition accumulator | Limited 340B management |
| Global inventory visibility + drug shortage BI | Visibility limited to their own cabinets/hardware |

---

## Reference Customers by Area

| Area | Customers |
|------|-----------|
| Self-Distribution / CSC | Mercy, Corewell, Intermountain, Parkview, AdventHealth, Sanford, Orlando Health, UHealth, Wellstar, Essentia, UNC, St. Luke's, McLeod, Banner, Children's Atlanta, OSF, Gundersen |
| Surgical Case Picking | Mercy, Vanderbilt, Distribution Cooperative Inc. |
| Automation / Med-Surg | Prisma Health, Wellstar, Banner Health |
| Homecare | UNC Health, St. Luke's, Intermountain |
| Staging / Shipping | Corewell, Gundersen, McLeod |
| Ancillary Services | Orlando Health, Parkview, UHealth |
| CPSC Pharmacy | UW Medicine, Prisma, Texas Children's |
| General Supplies (POU) | CHUM, Parkview Health |
| Specialty (OR/CL/IR) | UNC Health, Sanford Health |
| Pharmacy (PIMS) | UW Medicine, St. Luke's, Texas Children's, Parkview, UNC |
| Delivery Management | Intermountain, Parkview, Franciscan, Mercy |

---

## ROI Summary Table

| Metric | Value | Source Area |
|--------|-------|-------------|
| Average impact on SC spend | 13% | Overall |
| Clinical labor recovery | Up to 10% | Hospital POU |
| CSC supply chain savings | 6-12% | CSC |
| Fleet logistics savings | 3-7% | Delivery |
| Perioperative spend value | 8-10% | OR / Cath Lab |
| Pharmacy shrinkage savings | 6-10% | Pharmacy |
| Generic over brand savings | 10%+ | Pharmacy |
| Pharma inventory reduction | 25-40% | Pharmacy |
| Pharma shrinkage | 5-8% | Pharmacy |
| Pharma price accuracy | 5-7% | Pharmacy |
| Pharma productivity | 20-30% | Pharmacy |
| Distributor fee savings | 0.05% | Pharmacy |
| GPO admin fee decrease | 2-3% | Pharmacy |

---

## Self-Assessment Questionnaire

Built into the frontend. Each answer contributes to a progression percentage across map areas, creating a visual heatmap showing maturity levels and recommended starting points.

| Category | Sample Questions |
|----------|-----------------|
| Current Systems | What ERP do you use? What EMR? Do you have a WMS? How many separate systems manage your supply chain? |
| Distribution Model | Do you self-distribute? How many facilities? Do you have a CSC? What product classes does it handle? |
| Hospital Operations | How do you manage nursing unit replenishment? Do you do case cart picking? How do you document in-case consumption? |
| Pharmacy | Do you have centralized pharmacy operations? How do you manage 340B? DSCSA compliance status? ADM vendors? |
| Data & Visibility | Do you have enterprise-wide inventory visibility? Can you track lot/serial/expiry at POU? What analytics do you use? |
| Delivery & Transport | Do you manage your own fleet? How do you track deliveries? Do you support homecare/hospital-at-home? |

---

## Open Questions

- Preference cards — who owns them? Clinical or Supply Chain?
- Delivery zone — does Clinical care about this (e.g., homecare) or only Supply Chain?
- Should the map show implementation models (CPSC only / CPSC+hospital / hospital-only)?
- Should budget estimates appear anywhere in the tool, or keep it value-focused?
- Any Seismic asset URLs ready to link now, or all placeholder for later?
