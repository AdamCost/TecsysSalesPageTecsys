import { createContext, useContext, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { personas } from '../data/personas';

const PersonaContext = createContext();

export function PersonaProvider({ children }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const personaId = searchParams.get('persona') || 'supply-chain';
  const subPersonaId = searchParams.get('sub') || null;

  const activePersona = personas.find(p => p.id === personaId) || personas[0];
  const activeSubPersona = subPersonaId
    ? activePersona.subPersonas.find(sp => sp.id === subPersonaId)
    : null;

  const setPersona = useCallback((id) => {
    setSearchParams(prev => {
      prev.set('persona', id);
      prev.delete('sub');
      return prev;
    });
  }, [setSearchParams]);

  const setSubPersona = useCallback((id) => {
    setSearchParams(prev => {
      if (id) prev.set('sub', id);
      else prev.delete('sub');
      return prev;
    });
  }, [setSearchParams]);

  return (
    <PersonaContext.Provider value={{ activePersona, activeSubPersona, setPersona, setSubPersona, personaId }}>
      {children}
    </PersonaContext.Provider>
  );
}

export const usePersona = () => useContext(PersonaContext);
