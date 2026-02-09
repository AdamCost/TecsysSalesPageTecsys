# Tecsys Healthcare Sales Enablement Hub - Implementation Plan

## Project Summary

Build an interactive sales enablement web application for Tecsys Healthcare. A 3-layer clickable journey map of a health system's supply chain. Sales reps use it to articulate persona-specific value propositions in under 60 seconds.

**Core Principles:**
- Value-first, not feature-first ("No feature bullshit. Hardcore value props only.")
- Speed: No loading spinners. Persona switching instant. Layer transitions < 300ms
- All data is client-side static JSON

## Source Documentation (IN PROJECT ROOT)

All content specifications are in these files copied to project root:

| File | Content |
|------|---------|
| `CLAUDE.md` | Master spec with full architecture, personas, value props, tech stack |
| `DATA_MODEL.md` | TypeScript interfaces, persona definitions, inventory flows |
| `FRONTEND_GUIDE.md` | Component architecture, UX specs, URL routing |
| `TECHNICAL_SPEC.md` | Complete value propositions by area, ROI metrics, customers |
| `RYAN_VALIDATION_NOTES.md` | Business context and validation notes |

---

## Tech Stack

- React 18 with functional components and hooks
- Vite for build tooling
- React Router v6 for URL-based routing
- Tailwind CSS for styling
- Framer Motion for smooth layer transitions
- Lucide React for icons
- No backend — all data is static JSON

---

## Complete Sub-Area Enumeration

### CSC / Self-Distribution (6 sub-areas)
1. `pharmacy-operations` - Centralized pharma, compounding, repackaging
2. `surgical-case-picking` - Case cart assembly, custom packs
3. `automation-medsurg` - LUM picking, carousels, ASRS, VLM
4. `staging-shipping` - Final-mile prep, consolidated shipments
5. `homecare` - Home delivery, DME, tailored kits
6. `ancillary-services` - Food, document management, equipment

### In-Hospital (6 sub-areas)
1. `central-store` - Receiving, put-away, main storage, picking
2. `nursing-units` - PAR management, kanban, automated replenishment
3. `cath-lab-ir` - Specialty items, expiry tracking, case costing
4. `operating-rooms` - Case cart management, preference cards, EMR integration
5. `pharmacy` - PIMS, ADM replenishment, controlled substances, 340B
6. `receiving` - Dock operations, DSCSA verification, put-away

### Delivery & Transportation (3 sub-areas)
1. `delivery-tracking` - Real-time package visibility, proof of delivery
2. `courier-dispatch` - Driver management, route optimization
3. `home-delivery` - Patient home, DME, medical supplies

---

## Persona Priority Ordering Matrix

Value props are reordered by persona. Priority 1 = shown first.

### Supply Chain Persona
| Sub-Persona | Lead With (Priority 1-3) |
|-------------|-------------------------|
| CSO | Monetizing operations, manufacturer partnerships, enterprise transformation |
| VP Supply Chain | Network-wide visibility, operational efficiency, cost optimization |
| Director/Manager | Full inventory visibility/control, day-to-day operations, workflow optimization |
| Warehouse Manager | Picking efficiency, automation, labor optimization, throughput |

### Clinical/CNO Persona
| Sub-Persona | Lead With (Priority 1-3) |
|-------------|-------------------------|
| CNO | Clinician time savings (10% labor recovery), nurse satisfaction, patient safety |
| Nurse Manager | Supplies on shelf, no hoarding, less time on supply tasks |
| OR Director | Case cart accuracy, no cancelled cases, preference card optimization |

### Pharmacy Persona
| Sub-Persona | Lead With (Priority 1-3) |
|-------------|-------------------------|
| Chief Pharmacy Officer | Centralization strategy, 340B optimization, DSCSA compliance |
| Pharmacy Director | ADM replenishment, workflow efficiency, inventory reduction |

### CFO Persona
No sub-personas. Lead with: ROI metrics, cost savings percentages, revenue recovery.

### IT Persona
| Sub-Persona | Lead With (Priority 1-3) |
|-------------|-------------------------|
| CIO/VP IT | Platform consolidation, fewer vendors, strategic alignment |
| IT Director | Fewer interfaces, API connectivity, EDI support, maintenance reduction |

---

## Layer 1 Map Visual Specification

```
┌─────────────────────────────────────────────────────────────────┐
│  HEADER: [Logo] Tecsys Healthcare    [SC][Clinical][Pharm][CFO][IT]
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│    ┌─────────────────┐                ┌─────────────────────┐   │
│    │                 │  ─────────────>│                     │   │
│    │   CSC/WAREHOUSE │  flow-csc-hosp │   IN-HOSPITAL       │   │
│    │   (x: 20%, y:40%)│               │   (x: 70%, y: 40%)  │   │
│    │                 │                │                     │   │
│    └────────┬────────┘                └──────────┬──────────┘   │
│             │                                    │              │
│             │  flow-csc-delivery                 │ flow-hosp-del│
│             │                                    │              │
│             ▼                                    ▼              │
│         ┌───────────────────────────────────────────┐           │
│         │           DELIVERY & FLEET                │           │
│         │           (x: 45%, y: 75%)                │           │
│         └───────────────────────────────────────────┘           │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│  [Demand Planning]    [Analytics/TecsysIQ]    [Integration]     │
│  (cross-cutting bar - always visible, clickable)                │
└─────────────────────────────────────────────────────────────────┘
```

### Node Positioning (CSS)
- CSC: `left: 15%; top: 35%`
- In-Hospital: `left: 60%; top: 35%`
- Delivery: `left: 37.5%; top: 70%`
- Cross-cutting bar: fixed bottom, full width

### Flow Arrows
| ID | From | To | Label |
|----|------|-----|-------|
| flow-mfg-csc | (external) | CSC | Manufacturer → CSC |
| flow-mfg-hosp | (external) | In-Hospital | Direct Ship |
| flow-csc-hosp | CSC | In-Hospital | CSC → Hospital |
| flow-csc-delivery | CSC | Delivery | CSC → Clinics/Home |
| flow-hosp-delivery | In-Hospital | Delivery | Hospital → Home |

---

## Component Prop Specifications

### TerritoryNode
```typescript
interface TerritoryNodeProps {
  id: 'csc' | 'in-hospital' | 'delivery';
  name: string;
  description: string;
  position: { left: string; top: string };
  isActive: boolean;
  personaHighlight: string; // tooltip text for current persona
  onClick: () => void;
}
```

### SubAreaCard
```typescript
interface SubAreaCardProps {
  id: string;
  territoryId: string;
  name: string;
  description: string;
  topValueProp: string;       // First value prop for active persona
  technologies: Technology[]; // Icons to display
  customerCount: number;
  onClick: () => void;
}
```

### ValuePropCard
```typescript
interface ValuePropCardProps {
  id: string;
  statement: string;          // Headline value prop
  howWeDeliver: string;       // Expandable detail
  roiMetric?: string;         // Optional hard number
  priority: number;           // Display order
  isExpanded: boolean;
  onToggle: () => void;
  relatedAssets: SeismicLink[];
}
```

### PersonaSelector
```typescript
interface PersonaSelectorProps {
  activePersona: PersonaId;
  activeSubPersona?: string;
  onPersonaChange: (id: PersonaId) => void;
  onSubPersonaChange: (id: string) => void;
}
```

---

## Implementation Phases (Detailed)

### Phase 1: Project Setup & Core Infrastructure (8 tasks)

| # | Task | Verification |
|---|------|--------------|
| 1.1 | Run `npm create vite@latest . -- --template react` | `package.json` exists with vite |
| 1.2 | Install deps: `react-router-dom framer-motion lucide-react` | Deps in package.json |
| 1.3 | Install Tailwind: `npm install -D tailwindcss @tailwindcss/vite` | tailwind.config.js exists |
| 1.4 | Configure vite.config.js with tailwindcss plugin | Config file updated |
| 1.5 | Add Tecsys brand colors to tailwind config | Colors available as classes |
| 1.6 | Create `src/data/` folder, convert TECHNICAL_SPEC.md content to JSON | 8 JSON files exist |
| 1.7 | Set up React Router in main.jsx with route structure | Routes defined |
| 1.8 | Create Header and PersonaSelector components | Components render |

### Phase 2: Layer 1 - Platform Overview Map (6 tasks)

| # | Task | Verification |
|---|------|--------------|
| 2.1 | Create MapView.jsx with positioned territory nodes | 3 nodes visible at correct positions |
| 2.2 | Implement TerritoryNode component with hover states | Hover shows tooltip |
| 2.3 | Add FlowArrow SVG components connecting nodes | Arrows visible between nodes |
| 2.4 | Create CrossCuttingBar at bottom | 3 cross-cutting items visible |
| 2.5 | Wire territory click → navigate to /[territory] | Click navigates |
| 2.6 | Add persona-aware tooltips showing relevant headline | Tooltip changes with persona |

### Phase 3: Layer 2 - Territory Views (5 tasks)

| # | Task | Verification |
|---|------|--------------|
| 3.1 | Create TerritoryView.jsx layout with grid | Grid layout renders |
| 3.2 | Build SubAreaCard component per spec above | Card shows name, value prop, tech icons |
| 3.3 | Create CSC view with 6 sub-area cards | /csc shows 6 cards |
| 3.4 | Create In-Hospital view with 6 sub-area cards | /in-hospital shows 6 cards |
| 3.5 | Create Delivery view with 3 sub-area cards | /delivery shows 3 cards |

### Phase 4: Layer 3 - Area Detail Views (7 tasks)

| # | Task | Verification |
|---|------|--------------|
| 4.1 | Create AreaDetailView.jsx layout | Layout renders with sections |
| 4.2 | Build ValuePropList with persona-sorted props | Props reorder on persona change |
| 4.3 | Build ValuePropCard with expand/collapse | Click expands to show howWeDeliver |
| 4.4 | Add sub-persona dropdown to header | Dropdown visible, changes priority |
| 4.5 | Create TechBar showing data capture technologies | Tech icons with labels |
| 4.6 | Create CustomerLogos section | Logos display for area |
| 4.7 | Create AssetLinks section (Seismic placeholders) | Links display with types |

### Phase 5: Persona System & URL Routing (5 tasks)

| # | Task | Verification |
|---|------|--------------|
| 5.1 | Create usePersona hook with URL sync | Persona persists in URL |
| 5.2 | Wire PersonaSelector to update URL params | URL updates on click |
| 5.3 | Ensure deep links work: `/csc/surgical?persona=clinical` | Direct URL loads correct state |
| 5.4 | Build ShareButton with copy-to-clipboard | Button copies current URL |
| 5.5 | Add Breadcrumb component | Shows: Map > Territory > Area |

### Phase 6: Animations & Polish (4 tasks)

| # | Task | Verification |
|---|------|--------------|
| 6.1 | Add Framer Motion page transitions | Smooth fade/slide between layers |
| 6.2 | Add expand/collapse animations to ValuePropCard | Smooth height animation |
| 6.3 | Add hover animations to cards and nodes | Scale/shadow on hover |
| 6.4 | Mobile responsive: stack layouts < 768px | Renders correctly on mobile |

---

## Data File Specifications

All data extracted from TECHNICAL_SPEC.md and DATA_MODEL.md:

### personas.json
```json
[
  {
    "id": "supply-chain",
    "label": "Supply Chain",
    "coreMessage": "Visibility, control, and cost optimization...",
    "primaryAreas": ["csc-warehouse", "central-store", "demand-planning"],
    "subPersonas": [
      { "id": "sc-cso", "title": "Chief Supply Chain Officer", "priorityShift": "..." },
      { "id": "sc-vp", "title": "VP Supply Chain", "priorityShift": "..." },
      { "id": "sc-director", "title": "Director / Manager", "priorityShift": "..." },
      { "id": "sc-warehouse-mgr", "title": "Warehouse Manager", "priorityShift": "..." }
    ]
  }
  // ... 4 more personas from DATA_MODEL.md
]
```

### territories.json
```json
[
  { "id": "csc", "name": "CSC / Self-Distribution", "description": "...", "position": { "left": "15%", "top": "35%" } },
  { "id": "in-hospital", "name": "In-Hospital Supply Chain", "description": "...", "position": { "left": "60%", "top": "35%" } },
  { "id": "delivery", "name": "Delivery & Transportation", "description": "...", "position": { "left": "37.5%", "top": "70%" } }
]
```

### subAreas.json
Contains all 15 sub-areas with their valuePropositions array. Each value prop has:
- `statement`: Headline
- `howWeDeliver`: Expandable detail
- `roiMetric`: Optional metric
- `personaPriority`: Object mapping persona → priority number

### valuePropositions.json
Full value prop content from TECHNICAL_SPEC.md tables (CSC, In-Hospital, Delivery, Clinical, Pharmacy, CFO, IT sections).

### technologies.json
```json
[
  { "name": "Mobile & Barcode", "type": "mobile", "icon": "Smartphone" },
  { "name": "RFID Cabinet", "type": "rfid", "icon": "Wifi" },
  { "name": "Touch Screen", "type": "touchscreen", "icon": "Monitor" },
  { "name": "Voice Directed", "type": "voice", "icon": "Mic" },
  { "name": "EMR Integration", "type": "integration", "icon": "Link" },
  { "name": "Automation", "type": "automation", "icon": "Cog" }
]
```

### customers.json
Customer lists by area from TECHNICAL_SPEC.md "Reference Customers by Area" table.

### flows.json
Inventory flows from DATA_MODEL.md "Inventory Flows" section.

### competitive.json
Competitive differentiators from TECHNICAL_SPEC.md "Competitive Differentiation" section.

---

## Acceptance Criteria (Measurable)

| # | Criterion | Measurement |
|---|-----------|-------------|
| 1 | Layer 1 map displays 3 territories + 3 cross-cutting items | Count: 6 clickable elements |
| 2 | Flow arrows render between correct nodes | 5 arrows visible |
| 3 | Territory click navigates to Layer 2 | URL changes to /[territory] |
| 4 | CSC Layer 2 shows 6 sub-area cards | Count: 6 cards |
| 5 | In-Hospital Layer 2 shows 6 sub-area cards | Count: 6 cards |
| 6 | Delivery Layer 2 shows 3 sub-area cards | Count: 3 cards |
| 7 | Area detail shows value props ordered by persona | Order changes on persona switch |
| 8 | Value prop expand shows "how we deliver" | Content visible on click |
| 9 | URL contains persona param | `?persona=clinical` in URL |
| 10 | Share button copies full URL | Clipboard contains URL |
| 11 | Layer transitions < 300ms | Measure with DevTools |
| 12 | No loading spinners in main flow | Visual inspection |
| 13 | Mobile layout works at 375px width | Visual inspection |

---

## Risks & Mitigations

| Risk | Mitigation |
|------|-----------|
| Large JSON affecting initial load | Split JSON by territory, import dynamically per route |
| Persona state lost on refresh | Sync to URL params, restore on mount |
| Complex priority reordering | Centralize sort logic in usePersona hook |
| Animation jank | Use Framer Motion with `layout` prop and GPU transforms |

---

**Status:** REVISION 1 - Awaiting Critic Re-review
**Changes:** Added source doc references, complete sub-area enumeration, persona priority matrix, Layer 1 visual spec, component prop specs, detailed task verification criteria.
