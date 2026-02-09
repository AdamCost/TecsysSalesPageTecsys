# Tecsys Sales Hub — Frontend Implementation Guide

## Tech Stack

- **Framework**: React (JSX)
- **Styling**: Tailwind CSS
- **Routing**: URL-based persona/area routing (shareable links)
- **Data**: Static JSON (no backend needed initially)
- **Hosting**: TBD (static site — Vercel, Netlify, or internal)

---

## Component Architecture

```
App
├── PersonaSelector          # Global persona toggle (persists across views)
│   └── SubPersonaDropdown   # Optional drill-down within persona
├── MapView (Layer 1)        # Platform overview — the "game board"
│   ├── TerritoryNode        # CSC, In-Hospital, Delivery (clickable)
│   ├── CrossCuttingBar      # Demand Planning, Analytics, Integration
│   └── FlowArrow            # Animated arrows between nodes
├── TerritoryView (Layer 2)  # Drill-down into a territory
│   └── SubAreaCard          # Clickable cards for each sub-area
├── AreaDetailView (Layer 3) # Full detail panel for a sub-area
│   ├── ValuePropList        # Ordered by active persona priority
│   │   └── ValuePropCard    # Expandable — headline + "how we deliver"
│   ├── TechBar              # Data capture technologies for this area
│   ├── CompetitivePanel     # Differentiators (where relevant)
│   ├── CustomerLogos        # Reference customers for this area
│   └── AssetLinks           # Seismic links, ROI tools, collateral
├── AssessmentTool           # Self-assessment questionnaire
│   ├── QuestionFlow         # Step-by-step questions
│   └── MaturityHeatmap      # Results visualization on the map
└── SharedComponents
    ├── Breadcrumb            # Layer 1 > Territory > Sub-Area
    ├── ROIBadge              # Floating metric badges on map areas
    └── ShareButton           # Copy persona-specific URL
```

---

## URL Routing (Shareable Links)

Champions need to send persona-specific links. URL structure:

```
/                                    → Layer 1 map (default persona: supply-chain)
/?persona=clinical                   → Layer 1 map, clinical persona active
/csc                                 → Layer 2: CSC territory
/csc/surgical-case-picking           → Layer 3: Surgical case picking detail
/csc/surgical-case-picking?persona=clinical  → Same area, clinical perspective
/in-hospital/nursing-units?persona=clinical&sub=cl-nurse-mgr  → Sub-persona view
/assessment                          → Self-assessment questionnaire
/assessment/results                  → Maturity heatmap
```

**Key requirement**: Every state must have a shareable URL. When a champion sends a link to their CNO, it should open directly to the clinical perspective of that area.

---

## Layer 1: Map View — UX Spec

### Layout

Visual representation of a health system supply chain ecosystem:

```
┌─────────────────────────────────────────────────────────┐
│  [Persona Selector: SC | Clinical | Pharmacy | CFO | IT]│
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌─────────────┐    ──flows──>    ┌──────────────────┐  │
│  │             │                  │                  │  │
│  │     CSC     │ ──────────────── │    HOSPITAL      │  │
│  │  Warehouse  │                  │                  │  │
│  │             │                  │                  │  │
│  └─────────────┘                  └──────────────────┘  │
│        │                                   │            │
│        │            ┌──────────┐           │            │
│        └──────────> │ DELIVERY │ <─────────┘            │
│                     │ & FLEET  │                        │
│                     └──────────┘                        │
│                          │                              │
│                     ┌────┴────┐                         │
│                     │ CLINICS │                         │
│                     │ & HOME  │                         │
│                     └─────────┘                         │
├─────────────────────────────────────────────────────────┤
│  [Demand Planning] [Analytics / TecsysIQ] [Integration] │
└─────────────────────────────────────────────────────────┘
```

### Interactions

- **Hover** on a territory node → highlight + show summary tooltip with persona-relevant headline
- **Click** on a territory node → navigate to Layer 2 (territory drill-down)
- **Click** on a flow arrow → popup showing what moves along that path
- **Persona selector** changes → all tooltips, highlights, and ROI badges update
- **ROI badges** float near relevant areas showing key metrics (e.g., "6-12% savings" near CSC)

### Visual Design Principles

- Clean, modern, professional — not flashy
- Tecsys brand colors as primary palette
- Subtle animations on hover/click (no lag — speed is critical)
- The map should feel like an interactive infographic, not a software UI

---

## Layer 2: Territory View — UX Spec

### Layout

Grid of sub-area cards within the selected territory.

```
┌─────────────────────────────────────────────────────┐
│  < Back to Map    CSC / Self-Distribution            │
│  [Persona: Clinical ▾]                               │
├─────────────────────────────────────────────────────┤
│                                                     │
│  ┌──────────────┐  ┌──────────────┐  ┌────────────┐│
│  │  Pharmacy    │  │  Surgical    │  │ Automation  ││
│  │  Operations  │  │  Case Pick   │  │ Med-Surg   ││
│  │              │  │              │  │             ││
│  │  "Centralize │  │  "20+ years  │  │ "LUM pick, ││
│  │   80-90%..." │  │  of unique   │  │  carousels, ││
│  │              │  │  workflows"  │  │  ASRS..."   ││
│  └──────────────┘  └──────────────┘  └────────────┘│
│                                                     │
│  ┌──────────────┐  ┌──────────────┐  ┌────────────┐│
│  │  Staging &   │  │  Homecare    │  │ Ancillary  ││
│  │  Shipping    │  │              │  │ Services   ││
│  └──────────────┘  └──────────────┘  └────────────┘│
└─────────────────────────────────────────────────────┘
```

### Card Content

Each card shows:
- Sub-area name
- Top value prop headline (for active persona)
- Technology icons (barcode, RFID, mobile, etc.)
- Customer count badge
- Click to enter Layer 3

---

## Layer 3: Area Detail View — UX Spec

### Layout

Full detail panel with tabbed persona content.

```
┌──────────────────────────────────────────────────────────┐
│  < CSC > Surgical Case Picking                           │
│  [SC] [Clinical] [Pharmacy] [CFO] [IT]   [Share 🔗]     │
├──────────────────────────────────────────────────────────┤
│                                                          │
│  WHY THIS MATTERS TO YOU (Clinical / CNO)                │
│                                                          │
│  ┌────────────────────────────────────────────────────┐  │
│  │ 1. Better case cart management = no running around │  │
│  │    ▸ Click to see how                              │  │
│  ├────────────────────────────────────────────────────┤  │
│  │ 2. Case planning tied to actual inventory          │  │
│  │    ▸ Click to see how                              │  │
│  ├────────────────────────────────────────────────────┤  │
│  │ 3. Picking done beforehand — nothing missing       │  │
│  │    ▸ Click to see how                              │  │
│  └────────────────────────────────────────────────────┘  │
│                                                          │
│  ── DATA CAPTURE TECH ──────────────────────────────     │
│  [Touch Screen] [Barcode] [RFID Cabinet] [Epic Tab]      │
│                                                          │
│  ── WHO'S USING THIS ──────────────────────────────      │
│  [Mercy] [Vanderbilt] [DCI]                              │
│                                                          │
│  ── RESOURCES ─────────────────────────────────────      │
│  📄 Case Study: Mercy    📊 ROI Calculator                │
│  🎥 Demo Video           📋 Seismic Deck                  │
│                                                          │
└──────────────────────────────────────────────────────────┘
```

### Value Prop Expansion

When a user clicks "▸ Click to see how", the card expands:

```
┌────────────────────────────────────────────────────────┐
│ 1. Better case cart management = no running around     │
│                                                        │
│ HOW: Tecsys builds case carts from preference cards    │
│ linked to the surgical schedule. Picking is completed  │
│ in the CSC before delivery, verified against the case  │
│ at the point of use. If something is missing, the      │
│ system flags it before the case starts — not during.   │
│                                                        │
│ 📊 ROI: 8-10% value on perioperative spend             │
│ 📄 Read: Mercy OR Case Study                           │
│                                                        │
│ ▾ Collapse                                             │
└────────────────────────────────────────────────────────┘
```

---

## Persona Selector Behavior

### Global Persistence

- Persona selection persists across all navigation
- Changing persona re-sorts all value props, updates headlines, changes ROI badges
- URL updates to reflect persona (for shareability)

### Sub-Persona Dropdown

- Optional — only shown if user clicks "Customize" or similar
- Appears as a secondary dropdown under the main persona tab
- Changes the priority ordering of value props within the active persona
- Example: Supply Chain → "I'm a Director" → daily control & visibility leads

### "Send to Champion" Flow

1. User selects persona + area
2. Clicks "Share" button
3. Gets a URL like: `/in-hospital/nursing-units?persona=clinical`
4. Champion opens link → sees clinical-specific view immediately
5. No login required, no setup — just value

---

## Assessment Tool — UX Spec

### Flow

1. User lands on `/assessment`
2. Steps through 6 categories of questions (one screen per category)
3. Each answer adjusts maturity scores for relevant map areas
4. After completion → maturity heatmap overlaid on the Layer 1 map
5. Color-coded: Red (low maturity / high opportunity) → Green (mature)
6. Recommended starting point highlighted

### Output

The assessment results should be:
- Visual (heatmap on the map)
- Exportable (PDF or shareable link)
- Actionable (click any area to see value props for that maturity level)

---

## Performance Requirements

Based on Ryan's feedback: **Speed is non-negotiable.**

- Initial load: < 2 seconds
- Persona switch: instant (no network call — all data is client-side)
- Layer transitions: < 300ms with smooth animation
- Value prop expansion: immediate
- No loading spinners anywhere in the main flow
- Assessment can have brief transitions between steps

---

## Asset Integration (Seismic)

Each sub-area's detail view will link to relevant Seismic assets. Structure:

```json
{
  "areaId": "surgical-case-picking",
  "assets": [
    { "title": "Mercy OR Case Study", "url": "PLACEHOLDER", "type": "case-study" },
    { "title": "Perioperative ROI Calculator", "url": "PLACEHOLDER", "type": "roi-tool" },
    { "title": "Case Picking Demo Video", "url": "PLACEHOLDER", "type": "video" },
    { "title": "Surgical Supply Chain Deck", "url": "PLACEHOLDER", "type": "deck" }
  ]
}
```

URLs will be filled in as Seismic assets are identified. The app should gracefully handle missing URLs (show placeholder or hide).

---

## Build Phases

### Phase 1: Core Map + Value Props
- Layer 1 interactive map with territory nodes
- Layer 2 territory drill-down
- Layer 3 area detail with persona-sorted value props
- Persona selector with URL routing
- Static data (hardcoded JSON)

### Phase 2: Sub-Personas + Expandable Props
- Sub-persona dropdown and priority reordering
- "How we deliver" expandable cards
- Technology badges per area
- Customer logos per area

### Phase 3: Assessment + Polish
- Self-assessment questionnaire
- Maturity heatmap
- Seismic asset links (once URLs available)
- ROI calculator links
- Share/copy URL functionality
- Mobile responsive

### Phase 4: Handoff to Marketing
- CMS-friendly data structure (easy to update copy)
- Brand polish pass
- Analytics tracking (which personas/areas get viewed most)
- Feedback mechanism
