export const subAreas = [
  // CSC Sub-Areas
  { id: 'pharmacy-ops', territoryId: 'csc', name: 'Pharmacy Operations', description: 'Centralized pharma, compounding, repackaging', icon: 'Pill' },
  { id: 'surgical-case-picking', territoryId: 'csc', name: 'Surgical Case Picking', description: 'Case cart assembly, custom packs', icon: 'Scissors' },
  { id: 'automation-medsurg', territoryId: 'csc', name: 'Automation / Med-Surg', description: 'LUM picking, carousels, ASRS, VLM', icon: 'Bot' },
  { id: 'staging-shipping', territoryId: 'csc', name: 'Staging & Shipping', description: 'Final-mile prep, consolidated shipments', icon: 'PackageCheck' },
  { id: 'homecare', territoryId: 'csc', name: 'Homecare', description: 'Home delivery, DME, tailored kits', icon: 'Home' },
  { id: 'ancillary-services', territoryId: 'csc', name: 'Ancillary Services', description: 'Food, document management, equipment', icon: 'Boxes' },

  // In-Hospital Sub-Areas
  { id: 'central-store', territoryId: 'in-hospital', name: 'Central Store', description: 'Receiving, put-away, main storage, picking', icon: 'Package' },
  { id: 'nursing-units', territoryId: 'in-hospital', name: 'Nursing Units', description: 'PAR management, kanban, automated replenishment', icon: 'HeartPulse' },
  { id: 'cath-lab-ir', territoryId: 'in-hospital', name: 'Cath Lab & IR', description: 'Specialty items, expiry tracking, case costing', icon: 'Activity' },
  { id: 'operating-rooms', territoryId: 'in-hospital', name: 'Operating Rooms', description: 'Case cart management, preference cards, EMR integration', icon: 'Syringe' },
  { id: 'hospital-pharmacy', territoryId: 'in-hospital', name: 'Pharmacy', description: 'PIMS, ADM replenishment, controlled substances, 340B', icon: 'Pill' },
  { id: 'receiving', territoryId: 'in-hospital', name: 'Receiving', description: 'Dock operations, ASN matching, DSCSA verification, exception handling, put-away optimization', icon: 'PackageOpen' },

  // Delivery Sub-Areas
  { id: 'delivery-tracking', territoryId: 'delivery', name: 'Delivery Tracking', description: 'Real-time package visibility, proof of delivery', icon: 'MapPin' },
  { id: 'courier-dispatch', territoryId: 'delivery', name: 'Courier Dispatch', description: 'Driver management, route optimization', icon: 'Navigation' },
  { id: 'home-delivery', territoryId: 'delivery', name: 'Home Delivery', description: 'Patient home, DME, medical supplies', icon: 'Home' },
];
