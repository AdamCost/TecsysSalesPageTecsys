# Tecsys Sales Hub — Data Model

This file defines the data structures that power the interactive map. Use this as the source of truth when building React components.

---

## Core Data Types

```typescript
// ─── Personas ───────────────────────────────────────────────

type PersonaId = 'supply-chain' | 'clinical' | 'pharmacy' | 'cfo' | 'it';

interface Persona {
  id: PersonaId;
  label: string;
  coreMessage: string;
  primaryAreas: string[];       // area IDs this persona cares about most
  subPersonas: SubPersona[];
}

interface SubPersona {
  id: string;
  title: string;               // e.g. "Chief Supply Chain Officer"
  priorityShift: string;       // what to lead with for this sub-persona
  seniorityLevel: 'executive' | 'director' | 'manager';
}

// ─── Map Structure ──────────────────────────────────────────

type TerritoryId = 'csc' | 'in-hospital' | 'delivery';
type CrossCuttingId = 'demand-planning' | 'analytics' | 'integration';

interface Territory {
  id: TerritoryId;
  name: string;
  description: string;
  subAreas: SubArea[];
}

interface CrossCuttingLayer {
  id: CrossCuttingId;
  name: string;
  description: string;
}

interface SubArea {
  id: string;
  territoryId: TerritoryId;
  name: string;
  description: string;
  technologies: Technology[];
  customers: string[];
  valuePropositions: AreaValueProp[];
  seismicLinks: SeismicLink[];   // placeholder
}

// ─── Value Propositions ─────────────────────────────────────

interface AreaValueProp {
  id: string;
  statement: string;            // the headline value prop
  howWeDeliver: string;         // expandable detail — HOW Tecsys does this
  roiMetric?: string;           // optional hard number
  personaPriority: {
    [key in PersonaId]: number; // 1 = highest priority for this persona
  };
  subPersonaPriority?: {
    [subPersonaId: string]: number; // override priority for sub-personas
  };
}

// ─── Technologies ───────────────────────────────────────────

interface Technology {
  name: string;
  type: 'mobile' | 'barcode' | 'rfid' | 'touchscreen' | 'voice' | 'automation' | 'integration' | 'esl';
  description: string;
}

// ─── Competitive ────────────────────────────────────────────

interface CompetitiveDiff {
  differentiator: string;
  whatCompetitorsLack: string;
  relevantAreas: string[];     // sub-area IDs
}

// ─── Seismic Links ──────────────────────────────────────────

interface SeismicLink {
  title: string;
  url: string;                  // placeholder until URLs provided
  type: 'pdf' | 'video' | 'case-study' | 'roi-tool' | 'deck';
}

// ─── Flow Arrows ────────────────────────────────────────────

interface InventoryFlow {
  from: string;                 // node ID
  to: string;                   // node ID
  label: string;                // what moves along this path
  description: string;
}

// ─── Assessment ─────────────────────────────────────────────

interface AssessmentCategory {
  id: string;
  name: string;
  questions: AssessmentQuestion[];
}

interface AssessmentQuestion {
  id: string;
  text: string;
  options: AssessmentOption[];
  affectedAreas: string[];      // sub-area IDs that get scored
}

interface AssessmentOption {
  label: string;
  score: number;                // 0-100 maturity score contribution
}
```

---

## Persona Definitions (Full)

```json
[
  {
    "id": "supply-chain",
    "label": "Supply Chain",
    "coreMessage": "Visibility, control, and cost optimization across the entire supply network",
    "primaryAreas": ["csc-warehouse", "central-store", "demand-planning", "delivery-tracking"],
    "subPersonas": [
      {
        "id": "sc-cso",
        "title": "Chief Supply Chain Officer",
        "priorityShift": "Lead with monetizing operations, strategic manufacturer partnerships, enterprise transformation",
        "seniorityLevel": "executive"
      },
      {
        "id": "sc-vp",
        "title": "VP Supply Chain",
        "priorityShift": "Lead with network-wide visibility, operational efficiency, cost optimization. Stays high-level, not granular.",
        "seniorityLevel": "executive"
      },
      {
        "id": "sc-director",
        "title": "Director / Manager Supply Chain",
        "priorityShift": "Lead with full inventory visibility and control across the network, day-to-day operational improvements. They deal with this daily.",
        "seniorityLevel": "director"
      },
      {
        "id": "sc-warehouse-mgr",
        "title": "Warehouse Manager",
        "priorityShift": "Lead with picking efficiency, automation, labor optimization, throughput",
        "seniorityLevel": "manager"
      }
    ]
  },
  {
    "id": "clinical",
    "label": "Clinical / CNO",
    "coreMessage": "Save clinician time. Stop worrying about supplies. Focus on patient care.",
    "primaryAreas": ["nursing-units", "operating-rooms", "cath-lab-ir"],
    "subPersonas": [
      {
        "id": "cl-cno",
        "title": "Chief Nursing Officer",
        "priorityShift": "Lead with clinician time savings (10% labor recovery), nurse satisfaction, patient safety",
        "seniorityLevel": "executive"
      },
      {
        "id": "cl-nurse-mgr",
        "title": "Nurse Manager",
        "priorityShift": "Lead with supplies on the shelf, no hoarding, less time on supply tasks",
        "seniorityLevel": "manager"
      },
      {
        "id": "cl-or-director",
        "title": "OR Director",
        "priorityShift": "Lead with case cart accuracy, no cancelled cases, preference card optimization",
        "seniorityLevel": "director"
      }
    ]
  },
  {
    "id": "pharmacy",
    "label": "Pharmacy Leadership",
    "coreMessage": "One orchestration layer above everything — ADMs, EHR, wholesalers, 340B, DSCSA",
    "primaryAreas": ["cpsc-pharmacy", "hospital-pharmacy", "pharmacy-roi"],
    "subPersonas": [
      {
        "id": "ph-cpo",
        "title": "Chief Pharmacy Officer",
        "priorityShift": "Lead with centralization strategy, 340B optimization, DSCSA compliance, enterprise control",
        "seniorityLevel": "executive"
      },
      {
        "id": "ph-director",
        "title": "Pharmacy Director",
        "priorityShift": "Lead with ADM replenishment, workflow efficiency, inventory reduction, shrinkage control",
        "seniorityLevel": "director"
      }
    ]
  },
  {
    "id": "cfo",
    "label": "CFO / Economic Buyer",
    "coreMessage": "Exactly how much you're saving and earning. Supply chain as revenue enabler.",
    "primaryAreas": ["financial-impact", "revenue-recovery", "cost-avoidance"],
    "subPersonas": []
  },
  {
    "id": "it",
    "label": "IT",
    "coreMessage": "One platform, not ten. Consolidate systems, reduce interfaces, unified view.",
    "primaryAreas": ["integration", "analytics", "consolidation"],
    "subPersonas": [
      {
        "id": "it-cio",
        "title": "CIO / VP IT",
        "priorityShift": "Lead with platform consolidation, fewer vendors, strategic alignment",
        "seniorityLevel": "executive"
      },
      {
        "id": "it-director",
        "title": "IT Director / Integration Lead",
        "priorityShift": "Lead with fewer interfaces, API connectivity, EDI support, maintenance reduction",
        "seniorityLevel": "director"
      }
    ]
  }
]
```

---

## Inventory Flows

```json
[
  {
    "from": "manufacturer",
    "to": "csc",
    "label": "Manufacturer → CSC",
    "description": "Bulk purchasing, receiving, put-away. EDI 850/855/832. GHX integration."
  },
  {
    "from": "manufacturer",
    "to": "in-hospital",
    "label": "Manufacturer → Hospital (Direct)",
    "description": "Direct ship items, specialty, emergency orders. DSCSA verified."
  },
  {
    "from": "csc",
    "to": "in-hospital",
    "label": "CSC → Hospital",
    "description": "Consolidated shipments, case carts, pharmacy, med/surg. Fleet managed via TMS."
  },
  {
    "from": "csc",
    "to": "clinics",
    "label": "CSC → Clinics / Patient Homes",
    "description": "Homecare, DME, tailored kits, hospital-at-home supplies."
  },
  {
    "from": "in-hospital",
    "to": "in-hospital",
    "label": "Hospital ↔ Hospital (Transfers)",
    "description": "Inter-facility transfers, emergency redistribution, load balancing."
  }
]
```

---

## Ryan Conversation Notes (Raw Context for Builders)

Key quotes and insights from the validation call to inform UX/copy decisions:

1. **"The ROI is the same. They're just ordered differently to make that audience feel special."** — Don't build separate ROI content per persona. Build one dataset and sort/filter by persona.

2. **"Through our solutions we are putting supply chain operators on the same platform that drives the same or similar work across all use cases and clinical settings."** — This is the #1 standardization message for In-Hospital.

3. **"You don't have to put cabinets everywhere... we have the mix of solutions available within the platform."** — Hardware agnostic is a massive differentiator. Competitors force their hardware.

4. **"If we can articulate the value quickly and easily, then we can spend more time having conversations."** — The tool must be FAST. No loading screens, no 10-click journeys. Value in under 60 seconds.

5. **"I want them to be sent a specific clinical CNO landing page."** — Champions need shareable persona-specific URLs. Build with URL routing per persona/area.

6. **"I don't want any other bullshit about features and functionality. I just want hardcore: this is why someone's going to be buying our shit."** — Value props only. No feature lists. No product screenshots unless they prove value.

7. **"Each value prop could actually be clickable... if they want to know how we do it, they can."** — Progressive disclosure: headline → expandable detail → linked asset.

8. **"API connectivity... connections to Workday and Oracle are API-based. Half-pipe API capability being built with Info."** — Include in IT integration section.

9. **Sub-persona ordering matters**: CSO = monetizing ops, VP = high-level efficiency, Director = daily control & visibility. Same content, different lead.

10. **"This is probably gonna have to go to marketing eventually."** — Build clean enough that marketing can take it over. Use a CMS-friendly data structure.
