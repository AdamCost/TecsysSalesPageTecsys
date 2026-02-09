export const territories = [
  {
    id: 'csc',
    name: 'CSC / Self-Distribution',
    shortName: 'CSC',
    description: 'Consolidated service center: med/surg, pharmacy ops, surgical case picking, automation, homecare, ancillary services.',
    icon: 'Warehouse',
    position: { x: 15, y: 35 },
    roiBadge: '6-12% savings',
  },
  {
    id: 'in-hospital',
    name: 'In-Hospital Supply Chain',
    shortName: 'Hospital',
    description: 'Hospital POU: central store, nursing units, cath lab/IR, operating rooms, pharmacy, receiving.',
    icon: 'Building2',
    position: { x: 65, y: 35 },
    roiBadge: '8-10% periop value',
  },
  {
    id: 'delivery',
    name: 'Delivery & Transportation',
    shortName: 'Delivery',
    description: 'Delivery tracking, courier dispatch, home delivery. Connects CSC to hospitals, clinics, patient homes.',
    icon: 'Truck',
    position: { x: 40, y: 70 },
    roiBadge: '3-7% fleet savings',
  },
];

export const crossCuttingLayers = [
  { id: 'demand-planning', name: 'Demand Planning', description: 'Demand planning & order management, forecasting, procurement.', icon: 'TrendingUp' },
  { id: 'analytics', name: 'Analytics / TecsysIQ', description: 'Custom dashboards, apps, ML forecasting.', icon: 'BarChart3' },
  { id: 'integration', name: 'Integration Engine', description: 'Agnostic interface engine. Workday, Oracle, Epic, Cerner.', icon: 'Plug' },
];

export const inventoryFlows = [
  { id: 'csc-to-hospital', from: 'csc', to: 'in-hospital', label: 'CSC → Hospital' },
  { id: 'csc-to-delivery', from: 'csc', to: 'delivery', label: 'CSC → Clinics/Home' },
  { id: 'hospital-to-delivery', from: 'in-hospital', to: 'delivery', label: 'Hospital → Home' },
];
