import { useMemo } from 'react';
import { valuePropositions } from '../data/valuePropositions';
import { usePersona } from '../context/PersonaContext';

export function useValueProps(subAreaId) {
  const { activePersona } = usePersona();

  return useMemo(() => {
    const relevant = valuePropositions.filter(vp =>
      vp.subAreaIds.includes(subAreaId) || vp.areaId === subAreaId
    );

    return relevant.sort((a, b) => {
      const priorityA = a.personaPriority[activePersona.id] || 99;
      const priorityB = b.personaPriority[activePersona.id] || 99;
      return priorityA - priorityB;
    });
  }, [subAreaId, activePersona.id]);
}
