import { usePersona } from '../../context/PersonaContext';
import { personas } from '../../data/personas';
import * as Icons from 'lucide-react';

export default function PersonaSelector() {
  const { activePersona, setPersona } = usePersona();

  return (
    <div className="flex gap-1">
      {personas.map((persona) => {
        const Icon = Icons[persona.icon];
        const isActive = activePersona.id === persona.id;

        return (
          <button
            key={persona.id}
            onClick={() => setPersona(persona.id)}
            className={`px-3 py-2 rounded-lg font-medium transition-all duration-200 flex items-center gap-2 text-sm ${
              isActive ? 'text-white shadow-md' : 'bg-white/10 text-white/70 hover:bg-white/20 hover:text-white'
            }`}
            style={isActive ? { backgroundColor: persona.color } : {}}
          >
            {Icon && <Icon size={16} />}
            <span className="hidden sm:inline">{persona.label}</span>
            <span className="sm:hidden">{persona.shortLabel}</span>
          </button>
        );
      })}
    </div>
  );
}
