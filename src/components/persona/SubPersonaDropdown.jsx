import { usePersona } from '../../context/PersonaContext';
import { ChevronDown } from 'lucide-react';

export default function SubPersonaDropdown() {
  const { activePersona, activeSubPersona, setSubPersona } = usePersona();

  if (!activePersona.subPersonas?.length) return null;

  return (
    <div className="relative">
      <select
        value={activeSubPersona?.id || ''}
        onChange={(e) => setSubPersona(e.target.value || null)}
        className="appearance-none bg-white/10 border border-white/20 rounded-lg px-3 py-2 pr-8 text-sm text-white hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/50 cursor-pointer"
      >
        <option value="" className="text-slate-900">All {activePersona.label}</option>
        {activePersona.subPersonas.map((sub) => (
          <option key={sub.id} value={sub.id} className="text-slate-900">{sub.title}</option>
        ))}
      </select>
      <ChevronDown size={16} className="absolute right-2 top-1/2 -translate-y-1/2 text-white/70 pointer-events-none" />
    </div>
  );
}
