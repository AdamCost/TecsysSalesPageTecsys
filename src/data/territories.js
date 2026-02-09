export const territories = [
  {
    id: 'manufacturers',
    name: 'Manufacturers',
    shortName: 'MFG',
    description: 'Medical device and pharmaceutical manufacturers. Source of all supplies.',
    icon: 'Factory',
    position: { x: 12, y: 45 },
    roiBadge: null,
    isSource: true,
  },
  {
    id: 'distributors',
    name: 'Distributors / GPO',
    shortName: 'Dist',
    description: 'Cardinal, McKesson, Medline. Traditional distribution and GPO contracts.',
    icon: 'Building2',
    position: { x: 37, y: 45 },
    roiBadge: null,
  },
  {
    id: 'csc',
    name: 'CSC / Self-Distribution',
    shortName: 'CSC',
    description: 'Consolidated service center: med/surg, pharmacy ops, surgical case picking, automation.',
    icon: 'Warehouse',
    position: { x: 62, y: 45 },
    roiBadge: '6-12% savings',
  },
  {
    id: 'in-hospital',
    name: 'Hospital',
    shortName: 'Hospital',
    description: 'Point of care: nursing floors, OR, cath lab, pharmacy, central store.',
    icon: 'Hospital',
    position: { x: 87, y: 45 },
    roiBadge: '8-10% periop value',
    isDestination: true,
    expandable: true,
  },
];

export const crossCuttingLayers = [
  { id: 'demand-planning', name: 'Demand Planning', description: 'Demand planning & order management, forecasting, procurement.', icon: 'TrendingUp' },
  { id: 'analytics', name: 'Analytics / TecsysIQ', description: 'Custom dashboards, apps, ML forecasting.', icon: 'BarChart3' },
  { id: 'integration', name: 'Integration Engine', description: 'Agnostic interface engine. Workday, Oracle, Epic, Cerner.', icon: 'Plug' },
];

export const inventoryFlows = [
  { id: 'mfg-to-dist', from: 'manufacturers', to: 'distributors', label: 'MFG → Distributor' },
  { id: 'mfg-to-csc', from: 'manufacturers', to: 'csc', label: 'MFG → CSC (Direct)' },
  { id: 'dist-to-csc', from: 'distributors', to: 'csc', label: 'Dist → CSC' },
  { id: 'dist-to-hospital', from: 'distributors', to: 'in-hospital', label: 'Dist → Hospital (Direct)' },
  { id: 'csc-to-hospital', from: 'csc', to: 'in-hospital', label: 'CSC → Hospital' },
];
