export const territories = [
  {
    id: 'manufacturers',
    name: 'Manufacturers',
    shortName: 'MFG',
    description: 'Medical device and pharmaceutical manufacturers. Source of all supplies.',
    icon: 'Factory',
    position: { x: 8, y: 30 },
    roiBadge: null,
    isSource: true,
  },
  {
    id: 'distributors',
    name: 'Distributors / GPO',
    shortName: 'Dist',
    description: 'Cardinal, McKesson, Medline. Traditional distribution and GPO contracts.',
    icon: 'Building2',
    position: { x: 8, y: 65 },
    roiBadge: null,
  },
  {
    id: 'csc',
    name: 'CSC / Self-Distribution',
    shortName: 'CSC',
    description: 'Consolidated service center: med/surg, pharmacy ops, surgical case picking, automation.',
    icon: 'Warehouse',
    position: { x: 35, y: 48 },
    roiBadge: '6-12% savings',
  },
  {
    id: 'delivery',
    name: 'Delivery & Fleet',
    shortName: 'Delivery',
    description: 'Fleet management, courier dispatch, route optimization, real-time tracking.',
    icon: 'Truck',
    position: { x: 62, y: 48 },
    roiBadge: '3-7% fleet savings',
  },
  {
    id: 'in-hospital',
    name: 'Hospital',
    shortName: 'Hospital',
    description: 'Point of care: nursing floors, OR, cath lab, pharmacy, central store.',
    icon: 'Building2',
    position: { x: 88, y: 30 },
    roiBadge: '10% clinical labor',
    isDestination: true,
    expandable: true,
  },
  {
    id: 'home',
    name: 'Patient / Home',
    shortName: 'Home',
    description: 'Hospital-at-home, DME, homecare, patient kits.',
    icon: 'Home',
    position: { x: 88, y: 65 },
    roiBadge: null,
    isDestination: true,
    expandable: true,
  },
];

export const crossCuttingLayers = [
  { id: 'demand-planning', name: 'Demand Planning', description: 'Demand planning & order management, forecasting, procurement.', icon: 'TrendingUp' },
  { id: 'analytics', name: 'Analytics / TecsysIQ', description: 'Custom dashboards, apps, ML forecasting.', icon: 'BarChart3' },
  { id: 'integration', name: 'Integration Engine', description: 'Agnostic interface engine. Workday, Oracle, Epic, Cerner.', icon: 'Plug' },
  { id: 'professional-services', name: 'Professional Services', description: 'Expert guidance from implementation to optimization. Your dedicated team.', icon: 'Users' },
];

export const inventoryFlows = [
  // Primary flow: Sources → CSC
  {
    id: 'mfg-to-csc',
    from: 'manufacturers',
    to: 'csc',
    label: 'MFG → CSC',
    sources: [
      { label: 'Bulk Orders', items: ['Med/surg supplies', 'Pharmaceuticals', 'PPE'] },
      { label: 'Case Components', items: ['Case cart items', 'Custom packs', 'Specialty devices'] },
    ],
    isPrimary: false
  },
  {
    id: 'dist-to-csc',
    from: 'distributors',
    to: 'csc',
    label: 'Dist → CSC',
    sources: [
      { label: 'GPO Contracts', items: ['Contract items', 'Commodity supplies'] },
      { label: 'Scheduled', items: ['Replenishment orders', 'Standing orders'] },
    ],
    isPrimary: false
  },
  // Primary flow: CSC → Delivery → Destinations
  {
    id: 'csc-to-delivery',
    from: 'csc',
    to: 'delivery',
    label: 'Fleet Dispatch',
    sources: [
      { label: 'Surgical', items: ['Case carts', 'Custom packs', 'Implants'] },
      { label: 'Replenishment', items: ['PAR refills', 'Pharmacy', 'Med/surg'] },
      { label: 'Special', items: ['Custom kits', 'Homecare', 'STAT orders'] },
    ],
    isPrimary: true
  },
  {
    id: 'delivery-to-hospital',
    from: 'delivery',
    to: 'in-hospital',
    label: 'To Hospital',
    sources: [
      { label: 'Scheduled', items: ['Daily deliveries', 'PAR replenishment'] },
      { label: 'Surgical', items: ['Case carts', 'OR supplies'] },
      { label: 'Urgent', items: ['STAT orders', 'Emergency items'] },
    ],
    isPrimary: true
  },
  {
    id: 'delivery-to-home',
    from: 'delivery',
    to: 'home',
    label: 'To Patient',
    sources: [
      { label: 'Homecare', items: ['Patient kits', 'Hospital-at-home'] },
      { label: 'DME', items: ['Medical equipment', 'Supplies'] },
      { label: 'Pharmacy', items: ['Rx delivery', 'Specialty meds'] },
    ],
    isPrimary: false
  },
  // Bypass flows: Direct ship
  {
    id: 'mfg-to-hospital',
    from: 'manufacturers',
    to: 'in-hospital',
    label: 'Direct Ship',
    sources: [
      { label: 'Consignment', items: ['Specialty implants', 'High-value devices'] },
      { label: 'Direct', items: ['Emergency orders', 'Tissue', 'Biologics'] },
    ],
    isBypass: true
  },
  {
    id: 'dist-to-hospital',
    from: 'distributors',
    to: 'in-hospital',
    label: 'LUM / Urgent',
    sources: [
      { label: 'Truck Stock', items: ['Low-unit-of-measure', 'Daily essentials'] },
      { label: 'Urgent', items: ['Backfill orders', 'Emergency items'] },
    ],
    isBypass: true
  },
];
