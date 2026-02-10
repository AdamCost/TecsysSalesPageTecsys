// Champion Journey Phases - Enterprise buying journey map
// Helps internal champions navigate the complex healthcare buying process

export const journeyPhases = [
  {
    id: 'discovery',
    order: 1,
    title: 'Discovery & Assessment',
    subtitle: 'Understand current state and identify gaps',
    duration: '2-3 weeks',
    icon: 'Search',
    color: '#0077B6',
    description: 'Initial assessment of supply chain maturity, pain points, and opportunities across the organization.',
    keyActivities: [
      'Run self-assessment across key areas',
      'Identify pain points by persona',
      'Establish baseline metrics',
      'Build executive sponsor alignment'
    ],
    stakeholders: ['Supply Chain Leader', 'Clinical Leader', 'CFO', 'IT Leader'],
    resources: ['Assessment Tool', 'Maturity Framework', 'Pain Point Worksheet'],
    deliverables: 'Current State Assessment + Gap Analysis',
  },
  {
    id: 'business-case',
    order: 2,
    title: 'Business Case Development',
    subtitle: 'Quantify ROI and build financial justification',
    duration: '3-4 weeks',
    icon: 'DollarSign',
    color: '#2D9C4A',
    description: 'Build financial models and ROI projections based on industry benchmarks and peer comparisons.',
    keyActivities: [
      'Model ROI scenarios (conservative / moderate / aggressive)',
      'Calculate payback period',
      'Identify quick wins and phase benefits',
      'Build executive summary'
    ],
    stakeholders: ['CFO', 'Supply Chain Leader', 'Finance Director'],
    resources: ['ROI Calculator', 'Industry Benchmarks', 'Financial Model Template'],
    deliverables: '3-5 Year Business Case + Executive Summary',
  },
  {
    id: 'stakeholder-alignment',
    order: 3,
    title: 'Stakeholder Alignment',
    subtitle: 'Get buy-in across clinical, operations, pharmacy, IT',
    duration: '3-4 weeks',
    icon: 'Users',
    color: '#00B4D8',
    description: 'Secure executive sponsorship and operational consensus on approach, timeline, and resource commitment.',
    keyActivities: [
      'Present persona-specific value props',
      'Address department-specific concerns',
      'Align on implementation approach',
      'Establish steering committee'
    ],
    stakeholders: ['CNO', 'COO', 'CPO', 'CIO', 'Supply Chain Leader'],
    resources: ['Persona Value Prop Decks', 'Implementation Timeline', 'Stakeholder Alignment Grid'],
    deliverables: 'Executive Sponsorship + Governance Model',
  },
  {
    id: 'vendor-selection',
    order: 4,
    title: 'Vendor Selection & RFP',
    subtitle: 'Evaluate options and select implementation partner',
    duration: '6-8 weeks',
    icon: 'FileText',
    color: '#F59E0B',
    description: 'Issue RFP, conduct vendor evaluation, and select partner based on functionality, fit, and financial terms.',
    keyActivities: [
      'Develop RFP requirements',
      'Conduct vendor demos',
      'Reference checks with peers',
      'Negotiate contracts and SLAs'
    ],
    stakeholders: ['Supply Chain Leader', 'IT Leader', 'Procurement', 'Clinical Input'],
    resources: ['RFP Template', 'Evaluation Scorecard', 'Contract Review Checklist'],
    deliverables: 'Vendor Selection + Signed Contract',
  },
  {
    id: 'planning',
    order: 5,
    title: 'Implementation Planning',
    subtitle: 'Design phased rollout and execution strategy',
    duration: '4-6 weeks',
    icon: 'Map',
    color: '#7C3AED',
    description: 'Develop detailed implementation roadmap with phases, timelines, resource requirements, and success metrics.',
    keyActivities: [
      'Define phased implementation approach',
      'Identify quick wins for early momentum',
      'Plan data migration and cutover strategy',
      'Establish change management approach'
    ],
    stakeholders: ['Implementation Team', 'Department Leads', 'IT Operations'],
    resources: ['Implementation Roadmap Template', 'Phase-Gate Checklist', 'Resource Planning Tool'],
    deliverables: 'Detailed Implementation Plan + Success Metrics',
  },
  {
    id: 'execution',
    order: 6,
    title: 'Execution & Go-Live',
    subtitle: 'Implement, train, and launch in production',
    duration: '3-6 months',
    icon: 'Rocket',
    color: '#EC4899',
    description: 'Execute phased rollout with training, support, and ongoing optimization.',
    keyActivities: [
      'Complete configuration and customization',
      'End-user training and change management',
      'System testing and data validation',
      'Go-live support and stabilization'
    ],
    stakeholders: ['All Department Users', 'Implementation Team', 'Super Users'],
    resources: ['Training Materials', 'Process Documentation', 'Support Playbook'],
    deliverables: 'System Live + Trained User Base',
  },
  {
    id: 'optimization',
    order: 7,
    title: 'Optimization & Value Realization',
    subtitle: 'Achieve projected ROI and plan next phases',
    duration: 'Ongoing',
    icon: 'TrendingUp',
    color: '#06B6D4',
    description: 'Monitor KPIs, drive adoption, optimize processes, and identify opportunities for expanded functionality.',
    keyActivities: [
      'Monitor and report on KPI achievement',
      'Drive process optimization',
      'Expand to additional areas or capabilities',
      'Plan enterprise extension'
    ],
    stakeholders: ['Steering Committee', 'Department Heads', 'Continuous Improvement'],
    resources: ['KPI Dashboard', 'Optimization Playbook', 'Roadmap Planning Guide'],
    deliverables: 'ROI Realization + Next Phase Roadmap',
  },
];

export const journeyStats = [
  { label: 'Implementation Phases', value: '7' },
  { label: 'Timeline', value: '9-14 months' },
  { label: 'Typical ROI', value: '13%+ of SC spend' },
  { label: 'Payback Period', value: '18-24 months' },
];
