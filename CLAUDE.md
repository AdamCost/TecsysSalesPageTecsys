# CLAUDE.md — Tecsys Healthcare Sales Enablement Hub

## Project Overview

Build an interactive sales enablement web application for Tecsys Healthcare. The app is a 3-layer clickable journey map of a health system's supply chain. Sales reps and their internal champions use it to articulate persona-specific value propositions in under 60 seconds — replacing slide decks with an interactive tool.

**Core principle**: "No feature bullshit. Hardcore value props only. This is why someone's going to buy our shit." The tool is value-first, not feature-first. No product screenshots. No feature matrices. Just: why buy.

**Second core principle**: Speed. No loading spinners. Persona switching is instant. Layer transitions < 300ms. All data is client-side static JSON.

---

## Tech Stack

- **React 18** with functional components and hooks
- **Vite** for build tooling
- **React Router v6** for URL-based routing (shareable links are critical)
- **Tailwind CSS** for styling
- **Framer Motion** for smooth layer transitions and expand/collapse animations
- **Lucide React** for icons
- **No backend** — all data is static JSON imported at build time

### Project Setup

```bash
npm create vite@latest tecsys-sales-hub -- --template react
cd tecsys-sales-hub
npm install react-router-dom framer-motion lucide-react
npm install -D tailwindcss @tailwindcss/vite
```

### Tailwind Config

```js
// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

```css
/* src/index.css */
@import "tailwindcss";
```

### Brand Colors (use throughout)

```js
// tailwind theme extension or CSS variables
const colors = {
  tecsysPrimary: '#003B5C',    // Deep navy — headers, primary buttons
  tecsysSecondary: '#0077B6',  // Blue — accents, active states
  tecsysAccent: '#00B4D8',     // Cyan — highlights, hover states
  tecsysLight: '#E8F4F8',      // Light blue — backgrounds, cards
  tecsysSuccess: '#2D9C4A',    // Green — positive metrics, confirmed
  tecsysWarning: '#F59E0B',    // Amber — attention items
  tecsysDark: '#1A1A2E',       // Near-black — body text
  tecsysGray: '#6B7280',       // Gray — secondary text
  tecsysSurface: '#F8FAFC',    // Off-white — page background
};
```

---

## File Structure

```
src/
├── main.jsx
├── App.jsx                          # Router setup
├── index.css                        # Tailwind import + global styles
│
├── data/
│   ├── personas.js                  # Persona definitions + sub-personas
│   ├── territories.js               # Layer 1 territories + cross-cutting
│   ├── subAreas.js                  # Layer 2 sub-area definitions
│   ├── valuePropositions.js         # ALL value props with persona priority ordering
│   ├── technologies.js              # Data capture tech by area
│   ├── customers.js                 # Reference customers by area
│   ├── competitors.js               # Competitive differentiation data
│   ├── roiMetrics.js                # ROI numbers
│   ├── flows.js                     # Inventory flow arrow definitions
│   └── assessment.js                # Self-assessment questions + scoring
│
├── context/
│   └── PersonaContext.jsx           # Global persona state (persists across navigation)
│
├── components/
│   ├── layout/
│   │   ├── AppHeader.jsx            # Logo, persona selector, share button
│   │   ├── Breadcrumb.jsx           # Layer 1 > Territory > Sub-Area
│   │   └── AppFooter.jsx            # Minimal footer
│   │
│   ├── persona/
│   │   ├── PersonaSelector.jsx      # 5 persona tabs (always visible in header)
│   │   └── SubPersonaDropdown.jsx   # Optional seniority drill-down
│   │
│   ├── map/
│   │   ├── MapView.jsx              # Layer 1 — the "game board"
│   │   ├── TerritoryNode.jsx        # Clickable territory (CSC, Hospital, Delivery)
│   │   ├── CrossCuttingBar.jsx      # Bottom bar: Demand Planning, Analytics, Integration
│   │   ├── FlowArrow.jsx            # Animated arrows between territories
│   │   └── ROIBadge.jsx             # Floating metric badges on territories
│   │
│   ├── territory/
│   │   ├── TerritoryView.jsx        # Layer 2 — sub-area grid
│   │   └── SubAreaCard.jsx          # Clickable card per sub-area
│   │
│   ├── detail/
│   │   ├── AreaDetailView.jsx       # Layer 3 — full detail panel
│   │   ├── ValuePropList.jsx        # Ordered list of value props
│   │   ├── ValuePropCard.jsx        # Expandable card: headline → how we deliver
│   │   ├── TechBar.jsx              # Technology icons for this area
│   │   ├── CompetitivePanel.jsx     # Competitive differentiators
│   │   ├── CustomerLogos.jsx        # Reference customer logos/names
│   │   └── AssetLinks.jsx           # Seismic links, ROI tools (placeholders)
│   │
│   ├── assessment/
│   │   ├── AssessmentTool.jsx       # Main assessment wrapper
│   │   ├── QuestionStep.jsx         # Individual question screen
│   │   └── MaturityHeatmap.jsx      # Results overlay on map
│   │
│   └── shared/
│       ├── ShareButton.jsx          # Copy persona-specific URL
│       └── AnimatedTransition.jsx   # Framer Motion page transition wrapper
│
└── hooks/
    ├── usePersona.js                # Hook to access persona context
    └── useValueProps.js             # Hook to get sorted value props for area + persona
```

---

## Data Files — Complete Content

### src/data/personas.js

```js
export const personas = [
  {
    id: 'supply-chain',
    label: 'Supply Chain',
    shortLabel: 'SC',
    icon: 'Warehouse',  // lucide icon name
    coreMessage: 'Visibility, control, and cost optimization across the entire supply network',
    color: '#0077B6',
    primaryAreas: ['csc-warehouse', 'central-store', 'demand-planning', 'delivery-tracking'],
    subPersonas: [
      {
        id: 'sc-cso',
        title: 'Chief Supply Chain Officer',
        priorityShift: 'Monetizing operations, strategic manufacturer partnerships, enterprise transformation',
        valuePropOrder: ['monetize-ops', 'full-visibility', 'demand-planning', 'transportation', 'track-anything', 'resilience', 'case-picking', 'maturity-path', 'optimize-picking'],
      },
      {
        id: 'sc-vp',
        title: 'VP Supply Chain',
        priorityShift: 'Network-wide visibility, operational efficiency, cost optimization — high-level, not granular',
        valuePropOrder: ['full-visibility', 'monetize-ops', 'demand-planning', 'optimize-picking', 'transportation', 'resilience', 'track-anything', 'case-picking', 'maturity-path'],
      },
      {
        id: 'sc-director',
        title: 'Director / Manager',
        priorityShift: 'Full inventory visibility and control across the network, day-to-day operational improvements — they deal with this daily',
        valuePropOrder: ['full-visibility', 'optimize-picking', 'track-anything', 'demand-planning', 'resilience', 'case-picking', 'transportation', 'monetize-ops', 'maturity-path'],
      },
      {
        id: 'sc-warehouse-mgr',
        title: 'Warehouse Manager',
        priorityShift: 'Picking efficiency, automation, labor optimization, throughput',
        valuePropOrder: ['optimize-picking', 'track-anything', 'case-picking', 'maturity-path', 'full-visibility', 'demand-planning', 'resilience', 'transportation', 'monetize-ops'],
      },
    ],
  },
  {
    id: 'clinical',
    label: 'Clinical / CNO',
    shortLabel: 'Clinical',
    icon: 'Heart',
    coreMessage: 'Save clinician time. Stop worrying about supplies. Focus on patient care.',
    color: '#2D9C4A',
    primaryAreas: ['nursing-units', 'operating-rooms', 'cath-lab-ir'],
    subPersonas: [
      {
        id: 'cl-cno',
        title: 'Chief Nursing Officer',
        priorityShift: 'Clinician time savings (10% labor recovery), nurse satisfaction, patient safety',
      },
      {
        id: 'cl-nurse-mgr',
        title: 'Nurse Manager',
        priorityShift: 'Supplies on the shelf, no hoarding, less time on supply tasks',
      },
      {
        id: 'cl-or-director',
        title: 'OR Director',
        priorityShift: 'Case cart accuracy, no cancelled cases, preference card optimization',
      },
    ],
  },
  {
    id: 'pharmacy',
    label: 'Pharmacy',
    shortLabel: 'Rx',
    icon: 'Pill',
    coreMessage: 'One orchestration layer above everything — ADMs, EHR, wholesalers, 340B, DSCSA',
    color: '#7C3AED',
    primaryAreas: ['cpsc-pharmacy', 'hospital-pharmacy'],
    subPersonas: [
      {
        id: 'ph-cpo',
        title: 'Chief Pharmacy Officer',
        priorityShift: 'Centralization strategy, 340B optimization, DSCSA compliance, enterprise control',
      },
      {
        id: 'ph-director',
        title: 'Pharmacy Director',
        priorityShift: 'ADM replenishment, workflow efficiency, inventory reduction, shrinkage control',
      },
    ],
  },
  {
    id: 'cfo',
    label: 'CFO',
    shortLabel: 'CFO',
    icon: 'DollarSign',
    coreMessage: 'Exactly how much you\'re saving and earning. Supply chain as revenue enabler.',
    color: '#F59E0B',
    primaryAreas: ['financial-impact', 'revenue-recovery', 'cost-avoidance'],
    subPersonas: [],
  },
  {
    id: 'it',
    label: 'IT',
    shortLabel: 'IT',
    icon: 'Server',
    coreMessage: 'One platform, not ten. Consolidate systems, reduce interfaces, unified view.',
    color: '#6366F1',
    primaryAreas: ['consolidation', 'integration', 'tecsys-iq'],
    subPersonas: [
      {
        id: 'it-cio',
        title: 'CIO / VP IT',
        priorityShift: 'Platform consolidation, fewer vendors, strategic alignment',
      },
      {
        id: 'it-director',
        title: 'IT Director / Integration Lead',
        priorityShift: 'Fewer interfaces, API connectivity, EDI support, maintenance reduction',
      },
    ],
  },
];
```

### src/data/territories.js

```js
export const territories = [
  {
    id: 'csc',
    name: 'CSC / Self-Distribution',
    shortName: 'CSC',
    description: 'Consolidated service center: med/surg, pharmacy ops, surgical case picking, automation, homecare, ancillary services, staging/shipping. 80% market share.',
    icon: 'Warehouse',
    position: { x: 15, y: 30 },  // percentage positioning on map
    roiBadge: '6-12% savings',
  },
  {
    id: 'in-hospital',
    name: 'In-Hospital Supply Chain',
    shortName: 'Hospital',
    description: 'Hospital POU: central store, nursing units, cath lab/IR, operating rooms, pharmacy, receiving. Clinically-integrated supply chain with EMR integration.',
    icon: 'Building2',
    position: { x: 65, y: 30 },
    roiBadge: '8-10% periop value',
  },
  {
    id: 'delivery',
    name: 'Delivery & Transportation',
    shortName: 'Delivery',
    description: 'Delivery tracking, courier dispatch, home delivery. Connects CSC to hospitals, clinics, patient homes. Tracks all goods movement.',
    icon: 'Truck',
    position: { x: 40, y: 65 },
    roiBadge: '3-7% fleet savings',
  },
];

export const crossCuttingLayers = [
  {
    id: 'demand-planning',
    name: 'Demand Planning',
    description: 'Demand planning & order management, forecasting, procurement, buyer workbench.',
    icon: 'TrendingUp',
  },
  {
    id: 'analytics',
    name: 'Analytics / TecsysIQ',
    description: 'Custom dashboards, apps, ML forecasting. Connects all data sources. Like the best version of Tableau.',
    icon: 'BarChart3',
  },
  {
    id: 'integration',
    name: 'Integration Engine',
    description: 'Agnostic interface engine. Workday, Oracle, Epic, Cerner. API-based connectivity. EDI: 850, 855, 832, 856, 810. GHX + DSCSA partners. Half-pipe API capability.',
    icon: 'Plug',
  },
];

export const inventoryFlows = [
  {
    id: 'mfg-to-csc',
    from: 'manufacturer',
    to: 'csc',
    label: 'Manufacturer → CSC',
    description: 'Bulk purchasing, receiving, put-away. EDI 850/855/832. GHX integration.',
  },
  {
    id: 'mfg-to-hospital',
    from: 'manufacturer',
    to: 'in-hospital',
    label: 'Manufacturer → Hospital (Direct)',
    description: 'Direct ship items, specialty, emergency orders. DSCSA verified.',
  },
  {
    id: 'csc-to-hospital',
    from: 'csc',
    to: 'in-hospital',
    label: 'CSC → Hospital',
    description: 'Consolidated shipments, case carts, pharmacy, med/surg. Fleet managed via TMS.',
  },
  {
    id: 'csc-to-home',
    from: 'csc',
    to: 'delivery',
    label: 'CSC → Clinics / Patient Homes',
    description: 'Homecare, DME, tailored kits, hospital-at-home supplies.',
  },
  {
    id: 'hospital-to-hospital',
    from: 'in-hospital',
    to: 'in-hospital',
    label: 'Hospital ↔ Hospital',
    description: 'Inter-facility transfers, emergency redistribution, load balancing.',
  },
];
```

### src/data/subAreas.js

```js
export const subAreas = [
  // ─── CSC Sub-Areas ──────────────────────────────────────
  {
    id: 'pharmacy-ops',
    territoryId: 'csc',
    name: 'Pharmacy Operations',
    description: 'Centralized pharma within warehouse, compounding, repackaging',
    icon: 'Pill',
  },
  {
    id: 'surgical-case-picking',
    territoryId: 'csc',
    name: 'Surgical Case Picking',
    description: 'Centralized case cart assembly, custom packs',
    icon: 'Scissors',
  },
  {
    id: 'automation-medsurg',
    territoryId: 'csc',
    name: 'Automation / Med-Surg Picking',
    description: 'LUM picking, pick modules, carousels, ASRS, VLM',
    icon: 'Bot',
  },
  {
    id: 'staging-shipping',
    territoryId: 'csc',
    name: 'Staging & Outbound Shipping',
    description: 'Final-mile prep, consolidated shipments',
    icon: 'PackageCheck',
  },
  {
    id: 'homecare',
    territoryId: 'csc',
    name: 'Homecare',
    description: 'Home delivery supply chain, DME, tailored kits',
    icon: 'Home',
  },
  {
    id: 'ancillary-services',
    territoryId: 'csc',
    name: 'Ancillary Services',
    description: 'Food, document management, equipment storage',
    icon: 'Boxes',
  },

  // ─── In-Hospital Sub-Areas ──────────────────────────────
  {
    id: 'central-store',
    territoryId: 'in-hospital',
    name: 'Central Store',
    description: 'Receiving, put-away, main storage, picking',
    icon: 'Package',
  },
  {
    id: 'nursing-units',
    territoryId: 'in-hospital',
    name: 'Nursing Units',
    description: 'PAR management, kanban, automated replenishment',
    icon: 'HeartPulse',
  },
  {
    id: 'cath-lab-ir',
    territoryId: 'in-hospital',
    name: 'Cath Lab & IR',
    description: 'Specialty items, expiry tracking, case costing',
    icon: 'Activity',
  },
  {
    id: 'operating-rooms',
    territoryId: 'in-hospital',
    name: 'Operating Rooms',
    description: 'Case cart management, preference cards, EMR integration, charge capture',
    icon: 'Syringe',
  },
  {
    id: 'hospital-pharmacy',
    territoryId: 'in-hospital',
    name: 'Pharmacy',
    description: 'PIMS, ADM replenishment, controlled substances, 340B, DSCSA, satellites',
    icon: 'Pill',
  },
  {
    id: 'receiving',
    territoryId: 'in-hospital',
    name: 'Receiving',
    description: 'Dock operations, DSCSA verification, put-away',
    icon: 'PackageOpen',
  },

  // ─── Delivery Sub-Areas ─────────────────────────────────
  {
    id: 'delivery-tracking',
    territoryId: 'delivery',
    name: 'Delivery Tracking',
    description: 'Real-time package visibility, proof of delivery',
    icon: 'MapPin',
  },
  {
    id: 'courier-dispatch',
    territoryId: 'delivery',
    name: 'Courier Dispatch',
    description: 'Driver management, route optimization',
    icon: 'Navigation',
  },
  {
    id: 'home-delivery',
    territoryId: 'delivery',
    name: 'Home Delivery',
    description: 'Patient home, DME, medical supplies',
    icon: 'Home',
  },
];
```

### src/data/valuePropositions.js

This is the largest data file. Every value prop has a `personaPriority` object that determines sort order per persona. Lower number = shown first.

```js
export const valuePropositions = [

  // ═══════════════════════════════════════════════════════════
  // CSC / WAREHOUSE
  // ═══════════════════════════════════════════════════════════

  {
    id: 'monetize-ops',
    areaId: 'csc',  // territory-level (shows in all CSC sub-areas where relevant)
    subAreaIds: ['pharmacy-ops', 'surgical-case-picking', 'automation-medsurg'],
    statement: 'Monetize operations — share data with manufacturers to negotiate better contracts',
    howWeDeliver: 'Manufacturer data sharing partnerships and contract analytics. Your operational data becomes a strategic asset that drives better pricing, rebates, and partnership terms.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 1, 'clinical': 9, 'pharmacy': 5, 'cfo': 2, 'it': 8 },
  },
  {
    id: 'full-visibility',
    areaId: 'csc',
    subAreaIds: ['pharmacy-ops', 'surgical-case-picking', 'automation-medsurg', 'staging-shipping', 'homecare', 'ancillary-services'],
    statement: 'Full inventory visibility and control across the entire network',
    howWeDeliver: 'Single platform with real-time tracking across all locations — warehouse, hospitals, clinics, and in-transit. Every item, every location, one view.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 2, 'clinical': 7, 'pharmacy': 4, 'cfo': 3, 'it': 3 },
  },
  {
    id: 'optimize-picking',
    areaId: 'csc',
    subAreaIds: ['automation-medsurg', 'surgical-case-picking'],
    statement: 'Optimize picking across different warehouse zones with guided workflows',
    howWeDeliver: 'LUM picking, pick modules, voice-directed workflows, and zone-based optimization. Workers are guided through the most efficient path for each order type.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 3, 'clinical': 10, 'pharmacy': 8, 'cfo': 6, 'it': 9 },
  },
  {
    id: 'demand-planning',
    areaId: 'csc',
    subAreaIds: ['pharmacy-ops', 'automation-medsurg'],
    statement: 'Demand planning and forecasting engine for optimal inventory investment',
    howWeDeliver: 'ML-powered forecasting and demand consolidation across all facilities. Predicts what you need, when, and where — reducing overstock and stockouts.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 4, 'clinical': 8, 'pharmacy': 3, 'cfo': 4, 'it': 7 },
  },
  {
    id: 'transportation',
    areaId: 'csc',
    subAreaIds: ['staging-shipping', 'homecare'],
    statement: 'Transportation management — manage fleet, drivers, visibility of all goods movement',
    howWeDeliver: 'Built-in TMS module with route optimization, driver dispatch, and real-time tracking. One system for everything that moves.',
    roiMetric: '3-7% fleet savings',
    personaPriority: { 'supply-chain': 5, 'clinical': 11, 'pharmacy': 9, 'cfo': 5, 'it': 6 },
  },
  {
    id: 'track-anything',
    areaId: 'csc',
    subAreaIds: ['staging-shipping', 'homecare', 'ancillary-services'],
    statement: 'Track anything that moves — not just supplies but everything in the system',
    howWeDeliver: 'RFID, barcode, and real-time location tracking for medical supplies, mail, DME, IT equipment, lab samples, laundry, food — anything.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 6, 'clinical': 6, 'pharmacy': 7, 'cfo': 7, 'it': 4 },
  },
  {
    id: 'resilience',
    areaId: 'csc',
    subAreaIds: ['pharmacy-ops', 'automation-medsurg'],
    statement: 'Better resilience and safety stock management for disruption preparedness',
    howWeDeliver: 'Demand planning algorithms with safety stock optimization. When disruptions hit, you know exactly what you have, where, and how long it lasts.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 7, 'clinical': 5, 'pharmacy': 6, 'cfo': 8, 'it': 10 },
  },
  {
    id: 'case-picking',
    areaId: 'csc',
    subAreaIds: ['surgical-case-picking'],
    statement: 'Centralized case picking built from 20+ years of unique health system workflows',
    howWeDeliver: 'Purpose-built case cart workflows with preference card integration. Not a generic WMS — built specifically for surgical supply chains.',
    roiMetric: '8-10% perioperative value',
    personaPriority: { 'supply-chain': 8, 'clinical': 2, 'pharmacy': 10, 'cfo': 9, 'it': 11 },
  },
  {
    id: 'maturity-path',
    areaId: 'csc',
    subAreaIds: ['pharmacy-ops', 'surgical-case-picking', 'automation-medsurg', 'homecare'],
    statement: 'Scalable maturity path: PPE → med/surg → case carts → specialty → custom packs → pharma',
    howWeDeliver: 'Modular platform with phased implementation. Start where you are, grow into the full platform over time. No big-bang required.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 9, 'clinical': 12, 'pharmacy': 2, 'cfo': 1, 'it': 2 },
  },

  // ═══════════════════════════════════════════════════════════
  // IN-HOSPITAL
  // ═══════════════════════════════════════════════════════════

  {
    id: 'standardization',
    areaId: 'in-hospital',
    subAreaIds: ['central-store', 'nursing-units', 'cath-lab-ir', 'operating-rooms', 'hospital-pharmacy', 'receiving'],
    statement: 'Standardization of supply practices across all facilities',
    howWeDeliver: 'One platform driving the same work across all clinical settings — ER, cath lab, IR, nursing units, urgent care, clinics. Staff learn it in one care setting and it\'s the exact same process in another. Hardware agnostic: flexible mix of cabinets, mobile, RFID, barcode per department need. This is fundamentally different from competitors and ERPs.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 1, 'clinical': 2, 'pharmacy': 3, 'cfo': 4, 'it': 1 },
  },
  {
    id: 'case-costing',
    areaId: 'in-hospital',
    subAreaIds: ['operating-rooms', 'cath-lab-ir'],
    statement: 'Case costing visibility — know true cost per procedure',
    howWeDeliver: 'Data capture at point of use with automatic charge capture. Every item used in a case is documented as it happens — not reconstructed after.',
    roiMetric: '8-10% perioperative value',
    personaPriority: { 'supply-chain': 2, 'clinical': 3, 'pharmacy': 5, 'cfo': 1, 'it': 6 },
  },
  {
    id: 'demand-consolidation',
    areaId: 'in-hospital',
    subAreaIds: ['central-store', 'nursing-units'],
    statement: 'Consolidated demand data feeding back to CSC and procurement',
    howWeDeliver: 'Demand signal aggregation from every point of use. Automated reorder points feed upstream to the warehouse and procurement team.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 3, 'clinical': 6, 'pharmacy': 4, 'cfo': 5, 'it': 5 },
  },
  {
    id: 'shrinkage-reduction',
    areaId: 'in-hospital',
    subAreaIds: ['central-store', 'nursing-units', 'hospital-pharmacy'],
    statement: 'Reduce shrinkage through tracking and RFID technologies',
    howWeDeliver: 'RFID cabinets, perpetual inventory counts, and diversion detection. Know what\'s missing before it becomes a problem.',
    roiMetric: '5-8% shrinkage reduction',
    personaPriority: { 'supply-chain': 4, 'clinical': 5, 'pharmacy': 2, 'cfo': 2, 'it': 7 },
  },
  {
    id: 'preference-cards',
    areaId: 'in-hospital',
    subAreaIds: ['operating-rooms'],
    statement: 'Preference card / PPI optimization and standardization',
    howWeDeliver: 'Preference card management with physician preference tracking. Standardize across surgeons, reduce waste, optimize picks.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 5, 'clinical': 1, 'pharmacy': 6, 'cfo': 6, 'it': 8 },
  },
  {
    id: 'enterprise-visibility',
    areaId: 'in-hospital',
    subAreaIds: ['central-store', 'nursing-units', 'cath-lab-ir', 'operating-rooms', 'hospital-pharmacy'],
    statement: 'Enterprise-wide inventory visibility including high-cost items outside item master',
    howWeDeliver: 'Global inventory view across the entire IDN. Includes consignment tracking, tissue tracking, and items that live outside your ERP item master.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 6, 'clinical': 4, 'pharmacy': 1, 'cfo': 3, 'it': 2 },
  },

  // ═══════════════════════════════════════════════════════════
  // CLINICAL — NURSING UNITS
  // ═══════════════════════════════════════════════════════════

  {
    id: 'no-stockouts',
    areaId: 'in-hospital',
    subAreaIds: ['nursing-units'],
    statement: 'Stuff is on the shelf when you need it — no more stockouts',
    howWeDeliver: 'Automated replenishment with PAR management, kanban, and RFID-driven reorder triggers. The system orders before you run out.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 3, 'clinical': 1, 'pharmacy': 5, 'cfo': 5, 'it': 6 },
  },
  {
    id: 'no-hoarding',
    areaId: 'in-hospital',
    subAreaIds: ['nursing-units'],
    statement: 'Eliminates hoarding behavior through reliable automated replenishment',
    howWeDeliver: 'When nurses trust the system to restock reliably, they stop stockpiling in closets. Inventory stays where it belongs and gets tracked.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 4, 'clinical': 2, 'pharmacy': 6, 'cfo': 4, 'it': 7 },
  },
  {
    id: 'nurses-focus',
    areaId: 'in-hospital',
    subAreaIds: ['nursing-units'],
    statement: 'Removes supply chain activities from clinical staff — nurses focus on patient care',
    howWeDeliver: 'Supply chain tasks handled by the system and supply chain staff. Nurses interact minimally — scan and go, or don\'t interact at all with RFID cabinets.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 5, 'clinical': 3, 'pharmacy': 7, 'cfo': 6, 'it': 8 },
  },
  {
    id: 'clinical-labor-recovery',
    areaId: 'in-hospital',
    subAreaIds: ['nursing-units'],
    statement: 'Recover up to 10% of clinical labor time currently spent on supply activities',
    howWeDeliver: 'By removing counting, ordering, and searching tasks from nurses. That time goes back to direct patient care.',
    roiMetric: 'Up to 10% clinical labor recovery',
    personaPriority: { 'supply-chain': 6, 'clinical': 4, 'pharmacy': 8, 'cfo': 1, 'it': 9 },
  },

  // ═══════════════════════════════════════════════════════════
  // CLINICAL — OPERATING ROOMS
  // ═══════════════════════════════════════════════════════════

  {
    id: 'case-cart-mgmt',
    areaId: 'in-hospital',
    subAreaIds: ['operating-rooms'],
    statement: 'Better case cart management = no running around before procedures',
    howWeDeliver: 'Case carts built from preference cards, picked in advance, verified before delivery. Nothing missing at case time.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 2, 'clinical': 1, 'pharmacy': 6, 'cfo': 4, 'it': 7 },
  },
  {
    id: 'case-planning-inventory',
    areaId: 'in-hospital',
    subAreaIds: ['operating-rooms'],
    statement: 'Case planning tied to actual inventory on hand — never schedule what you can\'t supply',
    howWeDeliver: 'Real-time inventory check against the surgical schedule. If an item isn\'t available, the system flags it before the case is confirmed.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 3, 'clinical': 2, 'pharmacy': 7, 'cfo': 3, 'it': 8 },
  },
  {
    id: 'pre-picking',
    areaId: 'in-hospital',
    subAreaIds: ['operating-rooms'],
    statement: 'Picking done beforehand so nothing is missing at case time',
    howWeDeliver: 'Centralized or local picking workflows completed before the case starts. Verified against the preference card.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 4, 'clinical': 3, 'pharmacy': 8, 'cfo': 5, 'it': 9 },
  },
  {
    id: 'epic-integration',
    areaId: 'in-hospital',
    subAreaIds: ['operating-rooms'],
    statement: 'Documentation in ONE system — Tecsys embedded as tab inside Epic',
    howWeDeliver: 'Tecsys runs as a tab within Epic. Clinicians don\'t switch systems. Supply data flows directly into the clinical record.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 7, 'clinical': 4, 'pharmacy': 5, 'cfo': 8, 'it': 1 },
  },
  {
    id: 'auto-data-capture',
    areaId: 'in-hospital',
    subAreaIds: ['operating-rooms', 'cath-lab-ir'],
    statement: 'Data capture means lot/serial/expiry already captured — no manual input',
    howWeDeliver: 'Barcode and RFID scanning at point of use. Lot numbers, serial numbers, and expiry dates are captured automatically as items are consumed.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 5, 'clinical': 5, 'pharmacy': 3, 'cfo': 2, 'it': 3 },
  },
  {
    id: 'no-post-case-fixing',
    areaId: 'in-hospital',
    subAreaIds: ['operating-rooms'],
    statement: 'No post-case fixing — data flows because it was captured upstream',
    howWeDeliver: 'Because data is captured during the case (not after), charge capture, inventory updates, and documentation happen automatically. No reconciliation needed.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 6, 'clinical': 6, 'pharmacy': 4, 'cfo': 1, 'it': 2 },
  },
  {
    id: 'clinician-happiness',
    areaId: 'in-hospital',
    subAreaIds: ['operating-rooms', 'nursing-units'],
    statement: 'Standardized, optimized supply practices that make clinicians happier',
    howWeDeliver: 'Consistent processes, reliable supply availability, and less time on non-clinical tasks. Clinician satisfaction improves when supplies just work.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 8, 'clinical': 7, 'pharmacy': 9, 'cfo': 7, 'it': 10 },
  },

  // ═══════════════════════════════════════════════════════════
  // CLINICAL — CATH LAB / IR
  // ═══════════════════════════════════════════════════════════

  {
    id: 'expiry-tracking',
    areaId: 'in-hospital',
    subAreaIds: ['cath-lab-ir'],
    statement: 'Reduce product expiration with real-time tracking',
    howWeDeliver: 'Real-time expiry tracking with FEFO (first-expiry, first-out) logic. Alerts before products expire. Reduces waste significantly.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 2, 'clinical': 1, 'pharmacy': 1, 'cfo': 1, 'it': 5 },
  },
  {
    id: 'cath-case-costing',
    areaId: 'in-hospital',
    subAreaIds: ['cath-lab-ir'],
    statement: 'Accurate case costing without clinical burden',
    howWeDeliver: 'Automated data capture via RFID smart cabinets and barcode scanning. Case costs are calculated from actual consumption data, not manual logs.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 3, 'clinical': 2, 'pharmacy': 3, 'cfo': 2, 'it': 6 },
  },
  {
    id: 'specialty-tracking',
    areaId: 'in-hospital',
    subAreaIds: ['cath-lab-ir'],
    statement: 'Specialty item tracking (high-value, lot/serial/expiry sensitive)',
    howWeDeliver: 'Full lot/serial/expiry tracking for high-value implants, stents, and devices. Consignment management and recall readiness built in.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 1, 'clinical': 3, 'pharmacy': 2, 'cfo': 3, 'it': 4 },
  },

  // ═══════════════════════════════════════════════════════════
  // PHARMACY — CPSC (CENTRALIZED)
  // ═══════════════════════════════════════════════════════════

  {
    id: 'centralize-80-90',
    areaId: 'csc',
    subAreaIds: ['pharmacy-ops'],
    statement: 'Centralize 80-90% of purchasing, replenishment, repackaging, compounding to warehouse',
    howWeDeliver: 'Move the bulk of pharmacy operations to the CSC. Hospitals focus on dispensing and clinical pharmacy, not logistics.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 3, 'clinical': 8, 'pharmacy': 1, 'cfo': 2, 'it': 5 },
  },
  {
    id: 'hospitals-drop-to-10-20',
    areaId: 'csc',
    subAreaIds: ['pharmacy-ops'],
    statement: 'Hospitals drop to 10-20% of pharmacy logistics activities',
    howWeDeliver: 'With centralized operations handling the heavy lifting, hospital pharmacies focus on patient care, not warehousing.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 4, 'clinical': 3, 'pharmacy': 2, 'cfo': 3, 'it': 6 },
  },
  {
    id: 'centralized-purchasing',
    areaId: 'csc',
    subAreaIds: ['pharmacy-ops'],
    statement: 'Centralized purchasing with demand consolidation across all facilities',
    howWeDeliver: 'Aggregate demand from all hospitals into consolidated purchasing orders. Better pricing, less waste, fewer POs.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 2, 'clinical': 9, 'pharmacy': 3, 'cfo': 1, 'it': 7 },
  },
  {
    id: 'quicksort',
    areaId: 'csc',
    subAreaIds: ['pharmacy-ops'],
    statement: 'QuickSort integration for best NDC pricing across contracts/accumulations',
    howWeDeliver: 'Real-time NDC pricing optimization. Automatically selects the best contract price considering accumulations, GPO tiers, and 340B eligibility.',
    roiMetric: '5-7% price accuracy',
    personaPriority: { 'supply-chain': 7, 'clinical': 10, 'pharmacy': 4, 'cfo': 4, 'it': 8 },
  },
  {
    id: 'drug-shortage',
    areaId: 'csc',
    subAreaIds: ['pharmacy-ops'],
    statement: 'HHS drug shortage data built into ordering workflow',
    howWeDeliver: 'Real-time HHS drug shortage alerts integrated into the ordering workflow. See shortages before you order, not after.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 6, 'clinical': 4, 'pharmacy': 5, 'cfo': 8, 'it': 9 },
  },
  {
    id: '340b',
    areaId: 'csc',
    subAreaIds: ['pharmacy-ops'],
    statement: 'Centralized 340B with GPO prohibition accumulator',
    howWeDeliver: 'Manage 340B compliance centrally with automated GPO prohibition tracking. No more spreadsheets or manual accumulation.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 8, 'clinical': 11, 'pharmacy': 6, 'cfo': 5, 'it': 10 },
  },
  {
    id: 'dscsa',
    areaId: 'csc',
    subAreaIds: ['pharmacy-ops'],
    statement: 'DSCSA compliance (LSPedia, Tracelink, Inmar, EPCIS)',
    howWeDeliver: 'Full DSCSA compliance with partner integrations. Track and trace from manufacturer to patient. Recall-ready.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 9, 'clinical': 12, 'pharmacy': 7, 'cfo': 9, 'it': 3 },
  },
  {
    id: 'pharma-kits',
    areaId: 'csc',
    subAreaIds: ['pharmacy-ops'],
    statement: 'Kits, trays, sterile/non-sterile compounding, repackaging',
    howWeDeliver: 'Full kit and tray management with compounding and repackaging workflows. USP-compliant processes built into the system.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 5, 'clinical': 5, 'pharmacy': 8, 'cfo': 7, 'it': 11 },
  },
  {
    id: 'specialty-pharma',
    areaId: 'csc',
    subAreaIds: ['pharmacy-ops'],
    statement: 'Specialty pharmacy, mail order, retail, nuclear pharmacy',
    howWeDeliver: 'Support for all pharmacy models on one platform — specialty, mail order, retail, nuclear. One system, not four.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 10, 'clinical': 7, 'pharmacy': 9, 'cfo': 6, 'it': 4 },
  },
  {
    id: 'hospital-at-home',
    areaId: 'csc',
    subAreaIds: ['homecare', 'pharmacy-ops'],
    statement: 'Hospital-at-home capabilities',
    howWeDeliver: 'Supply chain support for hospital-at-home programs. Kit assembly, delivery tracking, and patient-specific supply management.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 11, 'clinical': 2, 'pharmacy': 10, 'cfo': 10, 'it': 12 },
  },

  // ═══════════════════════════════════════════════════════════
  // PHARMACY — HOSPITAL
  // ═══════════════════════════════════════════════════════════

  {
    id: 'agnostic-orchestration',
    areaId: 'in-hospital',
    subAreaIds: ['hospital-pharmacy'],
    statement: 'Agnostic orchestration — plugs into Epic Willow, ADMs, carousels, robotics',
    howWeDeliver: 'Works with whatever hardware and software you already have. Not locked into one vendor\'s ecosystem. Connects Omnicell, BD, Parata, ScriptPro, Epic Willow — all from one orchestration layer.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 4, 'clinical': 5, 'pharmacy': 1, 'cfo': 5, 'it': 1 },
  },
  {
    id: 'adm-replenishment',
    areaId: 'in-hospital',
    subAreaIds: ['hospital-pharmacy'],
    statement: 'ADM replenishment from one system',
    howWeDeliver: 'Manage all ADM replenishment from Tecsys regardless of ADM vendor. One workflow, one system, consistent process.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 5, 'clinical': 6, 'pharmacy': 2, 'cfo': 6, 'it': 2 },
  },
  {
    id: 'pou-everywhere',
    areaId: 'in-hospital',
    subAreaIds: ['hospital-pharmacy'],
    statement: 'POU for satellites, infusion, blood bank, storage, rad, lab, clinics, rehab',
    howWeDeliver: 'Point-of-use tracking in every pharmacy touchpoint across the hospital — not just the main pharmacy.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 3, 'clinical': 4, 'pharmacy': 3, 'cfo': 7, 'it': 4 },
  },
  {
    id: 'express-order',
    areaId: 'in-hospital',
    subAreaIds: ['hospital-pharmacy'],
    statement: 'Express order entry for clinics, auto replenishment and returns',
    howWeDeliver: 'Simplified ordering for clinic pharmacies. Auto-replenishment based on PAR levels. Returns processed back into inventory.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 6, 'clinical': 3, 'pharmacy': 4, 'cfo': 8, 'it': 5 },
  },
  {
    id: 'temp-controlled',
    areaId: 'in-hospital',
    subAreaIds: ['hospital-pharmacy'],
    statement: 'Temperature management, controlled substances, consignment',
    howWeDeliver: 'Temperature monitoring for cold chain. Controlled substance tracking with chain of custody. Consignment management for vendor-owned inventory.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 7, 'clinical': 7, 'pharmacy': 5, 'cfo': 9, 'it': 6 },
  },
  {
    id: 'usp-compliance',
    areaId: 'in-hospital',
    subAreaIds: ['hospital-pharmacy'],
    statement: 'USP 795/797/800 compliance',
    howWeDeliver: 'Built-in workflows for USP compliance in compounding operations. Documentation and tracking required by regulations.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 8, 'clinical': 8, 'pharmacy': 6, 'cfo': 10, 'it': 7 },
  },
  {
    id: 'ndc-management',
    areaId: 'in-hospital',
    subAreaIds: ['hospital-pharmacy'],
    statement: 'NDC many-to-1 relationships, license verification',
    howWeDeliver: 'Handle complex NDC relationships where multiple NDCs map to one drug. License verification for controlled substance dispensing.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 9, 'clinical': 9, 'pharmacy': 7, 'cfo': 11, 'it': 3 },
  },

  // ═══════════════════════════════════════════════════════════
  // CFO — FINANCIAL IMPACT
  // ═══════════════════════════════════════════════════════════

  {
    id: 'thirteen-percent',
    areaId: 'financial',
    subAreaIds: [],
    statement: 'Average impact of 13% of total supply chain spend',
    howWeDeliver: 'Across all Tecsys customers, the average measurable impact on total supply chain spend is 13%. This includes inventory reduction, labor savings, waste reduction, and revenue recovery.',
    roiMetric: '13% of total SC spend',
    personaPriority: { 'supply-chain': 2, 'clinical': 8, 'pharmacy': 5, 'cfo': 1, 'it': 7 },
  },
  {
    id: 'csc-savings',
    areaId: 'financial',
    subAreaIds: [],
    statement: '6-12% savings on CSC items managed',
    howWeDeliver: 'Through optimized purchasing, demand consolidation, reduced waste, and better contract management at the CSC level.',
    roiMetric: '6-12%',
    personaPriority: { 'supply-chain': 1, 'clinical': 9, 'pharmacy': 6, 'cfo': 2, 'it': 8 },
  },
  {
    id: 'periop-value',
    areaId: 'financial',
    subAreaIds: [],
    statement: '8-10% value on perioperative spend',
    howWeDeliver: 'Case costing accuracy, preference card optimization, reduced cancelled cases, and charge capture improvement in OR and procedural areas.',
    roiMetric: '8-10%',
    personaPriority: { 'supply-chain': 3, 'clinical': 1, 'pharmacy': 7, 'cfo': 3, 'it': 9 },
  },
  {
    id: 'fleet-savings',
    areaId: 'financial',
    subAreaIds: [],
    statement: '3-7% savings on fleet logistics costs',
    howWeDeliver: 'Route optimization, driver management, consolidated shipments, and reduced empty miles through the TMS module.',
    roiMetric: '3-7%',
    personaPriority: { 'supply-chain': 4, 'clinical': 10, 'pharmacy': 8, 'cfo': 4, 'it': 10 },
  },
  {
    id: 'inventory-standardization',
    areaId: 'financial',
    subAreaIds: [],
    statement: 'Reduced inventory spend through standardization and visibility',
    howWeDeliver: 'Enterprise-wide visibility eliminates duplicate stock, reduces safety stock requirements, and enables standardization across facilities.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 5, 'clinical': 5, 'pharmacy': 3, 'cfo': 5, 'it': 4 },
  },

  // ═══════════════════════════════════════════════════════════
  // CFO — REVENUE RECOVERY
  // ═══════════════════════════════════════════════════════════

  {
    id: 'charge-capture',
    areaId: 'financial',
    subAreaIds: [],
    statement: 'Improved charge capture — data capture tech ensures no missed charges',
    howWeDeliver: 'Every item scanned at point of use is automatically posted to the patient record. No manual charge entry, no missed charges.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 6, 'clinical': 3, 'pharmacy': 4, 'cfo': 1, 'it': 5 },
  },
  {
    id: 'fewer-cancelled-cases',
    areaId: 'financial',
    subAreaIds: [],
    statement: 'Fewer cancelled cases = more revenue realized',
    howWeDeliver: 'When supply availability is checked against the surgical schedule in advance, cases don\'t get cancelled for supply reasons.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 7, 'clinical': 2, 'pharmacy': 9, 'cfo': 2, 'it': 11 },
  },
  {
    id: 'accurate-case-costing',
    areaId: 'financial',
    subAreaIds: [],
    statement: 'Accurate case costing = better revenue projection and planning',
    howWeDeliver: 'True cost-per-case data from actual consumption. Finance teams get accurate data for budgeting, contracting, and payer negotiations.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 8, 'clinical': 6, 'pharmacy': 10, 'cfo': 3, 'it': 12 },
  },

  // ═══════════════════════════════════════════════════════════
  // CFO — COST AVOIDANCE
  // ═══════════════════════════════════════════════════════════

  {
    id: 'expiry-waste',
    areaId: 'financial',
    subAreaIds: [],
    statement: 'Expiration/waste reduction — less product expiring on shelves',
    howWeDeliver: 'FEFO logic, expiry alerts, and redistribution workflows. Products move to where they\'ll be used before they expire.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 3, 'clinical': 4, 'pharmacy': 1, 'cfo': 1, 'it': 6 },
  },
  {
    id: 'shrinkage-cfo',
    areaId: 'financial',
    subAreaIds: [],
    statement: 'Shrinkage reduction — RFID cabinets and tracking tech reduce theft/diversion',
    howWeDeliver: 'Perpetual inventory with RFID and barcode tracking. Discrepancies surface immediately. Diversion patterns detected.',
    roiMetric: '5-8% shrinkage reduction',
    personaPriority: { 'supply-chain': 4, 'clinical': 7, 'pharmacy': 2, 'cfo': 2, 'it': 7 },
  },
  {
    id: 'inventory-optimization',
    areaId: 'financial',
    subAreaIds: [],
    statement: 'Inventory optimization — right stock levels, reduce overstock',
    howWeDeliver: 'Demand-driven PAR levels, ML forecasting, and automated reorder points. Stock what you need, not what you think you need.',
    roiMetric: '25-40% pharma inventory reduction',
    personaPriority: { 'supply-chain': 1, 'clinical': 5, 'pharmacy': 3, 'cfo': 3, 'it': 8 },
  },
  {
    id: 'perpetual-tracking',
    areaId: 'financial',
    subAreaIds: [],
    statement: 'Lost inventory avoidance through perpetual tracking',
    howWeDeliver: 'Know where every item is at all times. No more lost boxes, misplaced carts, or untracked transfers.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 2, 'clinical': 6, 'pharmacy': 4, 'cfo': 4, 'it': 3 },
  },

  // ═══════════════════════════════════════════════════════════
  // IT — CONSOLIDATION
  // ═══════════════════════════════════════════════════════════

  {
    id: 'eliminate-systems',
    areaId: 'it',
    subAreaIds: [],
    statement: 'Eliminate separate systems for tissue tracking, consignment, par/exchange carts, case picking, general supplies',
    howWeDeliver: 'All of these functions live in one platform. No more point solutions stitched together with interfaces.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 3, 'clinical': 6, 'pharmacy': 4, 'cfo': 3, 'it': 1 },
  },
  {
    id: 'one-platform',
    areaId: 'it',
    subAreaIds: [],
    statement: 'One platform = fewer interfaces to manage and maintain',
    howWeDeliver: 'Fewer systems means fewer interfaces, fewer integration points, fewer vendors to manage, and fewer things that break.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 4, 'clinical': 7, 'pharmacy': 5, 'cfo': 4, 'it': 2 },
  },
  {
    id: 'unified-view',
    areaId: 'it',
    subAreaIds: [],
    statement: 'Unified view of the entire supply chain from one system',
    howWeDeliver: 'One login, one data model, one reporting layer. No more piecing together reports from five different systems.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 1, 'clinical': 5, 'pharmacy': 3, 'cfo': 2, 'it': 3 },
  },

  // ═══════════════════════════════════════════════════════════
  // IT — INTEGRATION
  // ═══════════════════════════════════════════════════════════

  {
    id: 'agnostic-engine',
    areaId: 'it',
    subAreaIds: [],
    statement: 'Agnostic interface engine — connects to any ERP, EMR, automation',
    howWeDeliver: 'Not locked to any vendor. Connects to Epic, Cerner, Workday, Oracle, Omnicell, BD, Parata — whatever you have.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 2, 'clinical': 4, 'pharmacy': 2, 'cfo': 5, 'it': 1 },
  },
  {
    id: 'prebuilt-integrations',
    areaId: 'it',
    subAreaIds: [],
    statement: 'Pre-built integrations: Epic, Cerner, Workday, Oracle, Omnicell, BD',
    howWeDeliver: 'Production-tested integrations with the major healthcare IT platforms. Not custom builds — proven, maintained connectors.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 5, 'clinical': 8, 'pharmacy': 6, 'cfo': 6, 'it': 2 },
  },
  {
    id: 'api-connectivity',
    areaId: 'it',
    subAreaIds: [],
    statement: 'API connectivity — Workday and Oracle connections are API-based',
    howWeDeliver: 'Modern API-based integrations with Workday and Oracle. Half-pipe API capability for flexible data exchange patterns.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 6, 'clinical': 9, 'pharmacy': 7, 'cfo': 7, 'it': 3 },
  },
  {
    id: 'edi-support',
    areaId: 'it',
    subAreaIds: [],
    statement: 'EDI support: 850, 855, 832, 856, 810. GHX + DSCSA partners',
    howWeDeliver: 'Full EDI transaction support for purchasing, acknowledgments, catalog, shipping, and invoicing. Plus GHX and DSCSA partner integrations.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 7, 'clinical': 10, 'pharmacy': 8, 'cfo': 8, 'it': 4 },
  },

  // ═══════════════════════════════════════════════════════════
  // IT — TECSYSIQ
  // ═══════════════════════════════════════════════════════════

  {
    id: 'analytics-platform',
    areaId: 'it',
    subAreaIds: [],
    statement: 'Data product that connects all systems into one analytics platform',
    howWeDeliver: 'TecsysIQ pulls data from every module and integration into a unified analytics layer. One source of truth for reporting.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 1, 'clinical': 3, 'pharmacy': 1, 'cfo': 1, 'it': 1 },
  },
  {
    id: 'custom-dashboards',
    areaId: 'it',
    subAreaIds: [],
    statement: 'Build custom dashboards and apps on transaction data',
    howWeDeliver: 'Drag-and-drop dashboard builder. Create exactly the views your team needs from the underlying transaction data.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 2, 'clinical': 4, 'pharmacy': 3, 'cfo': 2, 'it': 2 },
  },
  {
    id: 'ml-forecasting',
    areaId: 'it',
    subAreaIds: [],
    statement: 'ML-powered forecasting and predictive analytics',
    howWeDeliver: 'Machine learning models predict demand based on demographics, procedure types, seasonality, and historical patterns.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 3, 'clinical': 5, 'pharmacy': 2, 'cfo': 3, 'it': 3 },
  },
  {
    id: 'best-tableau',
    areaId: 'it',
    subAreaIds: [],
    statement: 'Like the best version of Tableau — highly customizable for each operation',
    howWeDeliver: 'Purpose-built for healthcare supply chain data. More relevant than generic BI tools because the data model understands your operations.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 4, 'clinical': 6, 'pharmacy': 4, 'cfo': 4, 'it': 4 },
  },

  // ═══════════════════════════════════════════════════════════
  // DELIVERY
  // ═══════════════════════════════════════════════════════════

  {
    id: 'fleet-logistics',
    areaId: 'delivery',
    subAreaIds: ['delivery-tracking', 'courier-dispatch'],
    statement: 'Manage fleet logistics — drivers, routes, schedules across all facilities',
    howWeDeliver: 'Full TMS with route optimization, driver scheduling, and multi-stop delivery planning. Manage your entire fleet from one system.',
    roiMetric: '3-7% fleet savings',
    personaPriority: { 'supply-chain': 1, 'clinical': 5, 'pharmacy': 4, 'cfo': 2, 'it': 3 },
  },
  {
    id: 'track-all-goods',
    areaId: 'delivery',
    subAreaIds: ['delivery-tracking', 'home-delivery'],
    statement: 'Track all goods in transit — medical supplies, mail, DME, IT equipment, lab samples, laundry',
    howWeDeliver: 'Real-time tracking for everything that moves between facilities. Not just medical supplies — anything your fleet carries.',
    roiMetric: null,
    personaPriority: { 'supply-chain': 2, 'clinical': 3, 'pharmacy': 3, 'cfo': 3, 'it': 2 },
  },
  {
    id: 'transport-cost-optimization',
    areaId: 'delivery',
    subAreaIds: ['courier-dispatch'],
    statement: 'Optimize transportation costs (services, labor, routes) — 3-7% savings',
    howWeDeliver: 'Route optimization algorithms, consolidated shipments, and labor management reduce total transportation costs.',
    roiMetric: '3-7%',
    personaPriority: { 'supply-chain': 3, 'clinical': 6, 'pharmacy': 5, 'cfo': 1, 'it': 4 },
  },
];
```

### src/data/technologies.js

```js
export const technologies = {
  'nursing-units': [
    { name: 'Mobile & Barcode', type: 'barcode', description: 'PAR count scanning' },
    { name: 'RFID Panel', type: 'rfid', description: 'Kanban replenishment' },
    { name: 'RFID Cabinet', type: 'rfid', description: 'Perpetual inventory' },
  ],
  'operating-rooms': [
    { name: 'Touch Screen & Barcode', type: 'touchscreen', description: 'Unitary capture' },
    { name: 'RFID Smart Cabinet', type: 'rfid', description: 'Automated tracking' },
    { name: 'Epic Tab Integration', type: 'integration', description: 'Embedded in EMR' },
  ],
  'cath-lab-ir': [
    { name: 'Touch Screen & Barcode', type: 'touchscreen', description: 'Point-of-use capture' },
    { name: 'RFID Smart Cabinet', type: 'rfid', description: 'High-value item tracking' },
    { name: 'ESL+', type: 'esl', description: 'Electronic shelf labels' },
  ],
  'central-store': [
    { name: 'Mobile Devices', type: 'mobile', description: 'Warehouse operations' },
    { name: 'Barcode Scanners', type: 'barcode', description: 'Receiving and put-away' },
    { name: 'RFID Wand', type: 'rfid', description: 'Inventory counting' },
  ],
  'hospital-pharmacy': [
    { name: 'Barcode Scanning', type: 'barcode', description: 'Medication verification' },
    { name: 'ADM Integration', type: 'automation', description: 'Automated dispensing' },
    { name: 'Carousel Integration', type: 'automation', description: 'High-density storage' },
    { name: 'RFID', type: 'rfid', description: 'Controlled substance tracking' },
    { name: 'Automation Robotics', type: 'automation', description: 'Robotic dispensing' },
  ],
  'pharmacy-ops': [
    { name: 'Voice Picking', type: 'voice', description: 'Hands-free picking' },
    { name: 'RF Scanning', type: 'barcode', description: 'Warehouse operations' },
    { name: 'Automation', type: 'automation', description: 'ASRS, VLM, AutoStore' },
  ],
  'surgical-case-picking': [
    { name: 'Voice Picking', type: 'voice', description: 'Case cart assembly' },
    { name: 'Barcode Verification', type: 'barcode', description: 'Pick confirmation' },
  ],
  'automation-medsurg': [
    { name: 'LUM Pick', type: 'automation', description: 'Light-directed picking' },
    { name: 'Conveyor', type: 'automation', description: 'Automated transport' },
    { name: 'VLM / ASRS', type: 'automation', description: 'Vertical lift / automated storage' },
    { name: 'AutoStore / Bots', type: 'automation', description: 'Robotic picking' },
  ],
};
```

### src/data/customers.js

```js
export const customers = {
  'pharmacy-ops': ['UW Medicine', 'Prisma', 'Texas Children\'s'],
  'surgical-case-picking': ['Mercy', 'Vanderbilt', 'Distribution Cooperative Inc.'],
  'automation-medsurg': ['Prisma Health', 'Wellstar', 'Banner Health'],
  'staging-shipping': ['Corewell', 'Gundersen', 'McLeod'],
  'homecare': ['UNC Health', 'St. Luke\'s', 'Intermountain'],
  'ancillary-services': ['Orlando Health', 'Parkview', 'UHealth'],
  'central-store': ['CHUM', 'Parkview Health'],
  'nursing-units': ['CHUM', 'Parkview Health'],
  'operating-rooms': ['UNC Health', 'Sanford Health'],
  'cath-lab-ir': ['UNC Health', 'Sanford Health'],
  'hospital-pharmacy': ['UW Medicine', 'St. Luke\'s', 'Texas Children\'s', 'Parkview', 'UNC'],
  'receiving': ['CHUM', 'Parkview Health'],
  'delivery-tracking': ['Intermountain', 'Parkview', 'Franciscan', 'Mercy'],
  'courier-dispatch': ['Intermountain', 'Parkview', 'Franciscan', 'Mercy'],
  'home-delivery': ['UNC Health', 'St. Luke\'s', 'Intermountain'],
  // CSC-level (all sub-areas inherit)
  'csc': ['Mercy', 'Corewell', 'Intermountain', 'Parkview', 'AdventHealth', 'Sanford', 'Orlando Health', 'UHealth', 'Wellstar', 'Essentia', 'UNC', 'St. Luke\'s', 'McLeod', 'Banner', 'Children\'s Atlanta', 'OSF', 'Gundersen'],
};
```

### src/data/competitors.js

```js
export const competitors = [
  {
    differentiator: 'Complete SC integration (ERP, EMR, PIMS)',
    whatCompetitorsLack: 'Competitors only connect to their own hardware',
    relevantAreas: ['hospital-pharmacy', 'pharmacy-ops', 'central-store'],
  },
  {
    differentiator: 'Full function WMS + WCS automation',
    whatCompetitorsLack: 'No warehouse management capability',
    relevantAreas: ['pharmacy-ops', 'automation-medsurg', 'surgical-case-picking'],
  },
  {
    differentiator: 'DSCSA compliance + delivery/TMS',
    whatCompetitorsLack: 'No transportation management',
    relevantAreas: ['pharmacy-ops', 'delivery-tracking', 'courier-dispatch'],
  },
  {
    differentiator: 'Order/demand consolidation + forecasting',
    whatCompetitorsLack: 'No demand planning engine',
    relevantAreas: ['pharmacy-ops', 'central-store'],
  },
  {
    differentiator: 'Centralized 340B + GPO prohibition accumulator',
    whatCompetitorsLack: 'Limited 340B management',
    relevantAreas: ['pharmacy-ops', 'hospital-pharmacy'],
  },
  {
    differentiator: 'Global inventory visibility + drug shortage BI',
    whatCompetitorsLack: 'Visibility limited to their own cabinets/hardware',
    relevantAreas: ['hospital-pharmacy', 'pharmacy-ops', 'central-store', 'nursing-units'],
  },
];
```

### src/data/roiMetrics.js

```js
export const roiMetrics = [
  { id: 'sc-spend', label: 'Average impact on SC spend', value: '13%', area: 'overall' },
  { id: 'clinical-labor', label: 'Clinical labor recovery', value: 'Up to 10%', area: 'in-hospital' },
  { id: 'csc-savings', label: 'CSC supply chain savings', value: '6-12%', area: 'csc' },
  { id: 'fleet-savings', label: 'Fleet logistics savings', value: '3-7%', area: 'delivery' },
  { id: 'periop-value', label: 'Perioperative spend value', value: '8-10%', area: 'in-hospital' },
  { id: 'pharma-shrinkage', label: 'Pharmacy shrinkage savings', value: '6-10%', area: 'pharmacy' },
  { id: 'generic-savings', label: 'Generic over brand savings', value: '10%+', area: 'pharmacy' },
  { id: 'pharma-inventory', label: 'Pharma inventory reduction', value: '25-40%', area: 'pharmacy' },
  { id: 'pharma-shrinkage-2', label: 'Pharma shrinkage', value: '5-8%', area: 'pharmacy' },
  { id: 'pharma-price', label: 'Pharma price accuracy', value: '5-7%', area: 'pharmacy' },
  { id: 'pharma-productivity', label: 'Pharma productivity', value: '20-30%', area: 'pharmacy' },
  { id: 'distributor-fee', label: 'Distributor fee savings', value: '0.05%', area: 'pharmacy' },
  { id: 'gpo-admin', label: 'GPO admin fee decrease', value: '2-3%', area: 'pharmacy' },
];
```

---

## Key Implementation Details

### Persona Context (src/context/PersonaContext.jsx)

```jsx
import { createContext, useContext, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { personas } from '../data/personas';

const PersonaContext = createContext();

export function PersonaProvider({ children }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const personaId = searchParams.get('persona') || 'supply-chain';
  const subPersonaId = searchParams.get('sub') || null;

  const activePersona = personas.find(p => p.id === personaId) || personas[0];
  const activeSubPersona = subPersonaId
    ? activePersona.subPersonas.find(sp => sp.id === subPersonaId)
    : null;

  const setPersona = useCallback((id) => {
    setSearchParams(prev => {
      prev.set('persona', id);
      prev.delete('sub');
      return prev;
    });
  }, [setSearchParams]);

  const setSubPersona = useCallback((id) => {
    setSearchParams(prev => {
      if (id) prev.set('sub', id);
      else prev.delete('sub');
      return prev;
    });
  }, [setSearchParams]);

  return (
    <PersonaContext.Provider value={{
      activePersona,
      activeSubPersona,
      setPersona,
      setSubPersona,
      personaId,
    }}>
      {children}
    </PersonaContext.Provider>
  );
}

export const usePersona = () => useContext(PersonaContext);
```

### Value Prop Sorting Hook (src/hooks/useValueProps.js)

```js
import { useMemo } from 'react';
import { valuePropositions } from '../data/valuePropositions';
import { usePersona } from '../context/PersonaContext';

export function useValueProps(subAreaId) {
  const { activePersona, activeSubPersona } = usePersona();

  return useMemo(() => {
    // Filter value props relevant to this sub-area
    const relevant = valuePropositions.filter(vp =>
      vp.subAreaIds.includes(subAreaId) ||
      vp.areaId === subAreaId
    );

    // Sort by persona priority (lower number = higher priority)
    return relevant.sort((a, b) => {
      const priorityA = a.personaPriority[activePersona.id] || 99;
      const priorityB = b.personaPriority[activePersona.id] || 99;
      return priorityA - priorityB;
    });
  }, [subAreaId, activePersona.id]);
}
```

### Router Setup (src/App.jsx)

```jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { PersonaProvider } from './context/PersonaContext';
import AppHeader from './components/layout/AppHeader';
import MapView from './components/map/MapView';
import TerritoryView from './components/territory/TerritoryView';
import AreaDetailView from './components/detail/AreaDetailView';
import AssessmentTool from './components/assessment/AssessmentTool';

export default function App() {
  return (
    <BrowserRouter>
      <PersonaProvider>
        <div className="min-h-screen bg-slate-50">
          <AppHeader />
          <main>
            <Routes>
              <Route path="/" element={<MapView />} />
              <Route path="/:territoryId" element={<TerritoryView />} />
              <Route path="/:territoryId/:subAreaId" element={<AreaDetailView />} />
              <Route path="/assessment" element={<AssessmentTool />} />
            </Routes>
          </main>
        </div>
      </PersonaProvider>
    </BrowserRouter>
  );
}
```

---

## Build Order (Follow This Sequence)

### Phase 1: Foundation
1. `npm create vite@latest tecsys-sales-hub -- --template react`
2. Install dependencies
3. Set up Tailwind
4. Create all data files (copy from above — these are complete)
5. Create PersonaContext
6. Create useValueProps hook
7. Create App.jsx with router

### Phase 2: Layer 1 — Map View
1. Build AppHeader with PersonaSelector tabs
2. Build MapView with territory nodes positioned on a visual layout
3. Build TerritoryNode as clickable cards with hover tooltips
4. Build CrossCuttingBar at the bottom
5. Build ROIBadge floating near each territory
6. Add FlowArrow components (CSS/SVG lines between nodes)
7. Wire up navigation: click territory → go to /:territoryId

### Phase 3: Layer 2 — Territory View
1. Build TerritoryView that reads territoryId from URL params
2. Build SubAreaCard grid showing all sub-areas for that territory
3. Each card shows: name, description, top value prop headline (persona-sorted), tech icons
4. Build Breadcrumb component
5. Wire up navigation: click sub-area → go to /:territoryId/:subAreaId

### Phase 4: Layer 3 — Area Detail View
1. Build AreaDetailView reading both params from URL
2. Build ValuePropList using useValueProps hook
3. Build ValuePropCard with expand/collapse (Framer Motion)
4. Expanded state shows: howWeDeliver text, roiMetric badge, asset links
5. Build TechBar showing technology icons
6. Build CustomerLogos section
7. Build CompetitivePanel (show when competitors data exists for this area)
8. Build AssetLinks section (placeholders for now)

### Phase 5: Sub-Personas + Share
1. Add SubPersonaDropdown to AppHeader (appears when persona has sub-personas)
2. Wire sub-persona selection to URL (?sub=sc-director)
3. Build ShareButton that copies current URL to clipboard
4. Test: changing sub-persona reorders value props correctly

### Phase 6: Assessment Tool
1. Build AssessmentTool with step-by-step question flow
2. Build QuestionStep component
3. Build scoring logic (each answer adjusts area maturity scores)
4. Build MaturityHeatmap that overlays color on the Layer 1 map
5. Route: /assessment and /assessment/results

### Phase 7: Polish
1. Add Framer Motion page transitions between layers
2. Add hover animations on cards and nodes
3. Responsive design (works on tablet for in-person meetings)
4. Test all shareable URLs work correctly
5. Verify persona switching is instant (no flicker, no loading)

---

## Critical Implementation Rules

1. **ALL data is static client-side JSON.** No API calls. No loading states in the main flow. Data is imported at build time.

2. **Persona state lives in URL search params.** This makes every state shareable. Use `useSearchParams` from React Router.

3. **Value props sort by `personaPriority[activePersona.id]`.** Lower number = shown first. This is the core mechanic of the entire app.

4. **Every value prop card expands to show `howWeDeliver`.** This is progressive disclosure: headline → detail → linked asset.

5. **Sub-personas override the default persona sort order** when active. Use `subPersonaPriority` if defined, otherwise fall back to `personaPriority`.

6. **Layer transitions should be smooth.** Use Framer Motion `AnimatePresence` with fade/slide transitions. Target < 300ms.

7. **The map is NOT a real geographic map.** It's a stylized infographic/diagram of a health system. Think: isometric illustration or clean SVG diagram, not Google Maps.

8. **Mobile responsive but tablet-first.** Sales reps use this on iPads in meetings. Ensure touch targets are large enough.

9. **No feature screenshots. No product UI. No feature matrices.** Value props only. "This is why someone's going to buy our shit."

10. **Share button copies the current URL with persona + area state.** Champions paste this into emails/Slack to send to their stakeholders.

---

## Testing Checklist

- [ ] Landing on `/` shows the map with supply-chain persona selected by default
- [ ] Clicking a persona tab updates all visible content and the URL
- [ ] Clicking a territory navigates to Layer 2
- [ ] Layer 2 shows sub-areas with persona-relevant headlines
- [ ] Clicking a sub-area navigates to Layer 3
- [ ] Layer 3 value props are sorted by active persona priority
- [ ] Expanding a value prop shows "how we deliver" content
- [ ] Switching persona on Layer 3 re-sorts the value props instantly
- [ ] Sub-persona dropdown appears and reorders value props
- [ ] Share button copies the current URL with all state
- [ ] Opening a shared URL restores the exact persona + area state
- [ ] Breadcrumb navigation works at every layer
- [ ] Back button works correctly through all layers
- [ ] No loading spinners anywhere in the main flow
- [ ] Transitions are smooth (< 300ms)
- [ ] Works on iPad Safari (tablet-first)
