// Champion journey phases and related information
export const journeyPhases = [
  {
    id: 'awareness',
    name: 'Awareness',
    label: 'Awareness',
    description: 'Introducing the value and opportunity of supply chain transformation',
    color: '#0077B6',
    order: 1,
  },
  {
    id: 'consideration',
    name: 'Consideration',
    label: 'Consideration',
    description: 'Deep diving into functionality, approach, and competitive differentiation',
    color: '#00B4D8',
    order: 2,
  },
  {
    id: 'decision',
    name: 'Decision',
    label: 'Decision',
    description: 'Moving forward with implementation planning and contract negotiation',
    color: '#2D9C4A',
    order: 3,
  },
  {
    id: 'post-sale',
    name: 'Post-Sale',
    label: 'Post-Sale',
    description: 'Implementation, training, and optimization to achieve maximum value',
    color: '#F59E0B',
    order: 4,
  },
];

// Helper to get phase by ID
export const getPhaseById = (phaseId) => {
  return journeyPhases.find(p => p.id === phaseId);
};

// Helper to get phases ordered by progression
export const getPhasesByOrder = () => {
  return [...journeyPhases].sort((a, b) => a.order - b.order);
};
