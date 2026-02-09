import PersonaSelector from '../persona/PersonaSelector';
import SubPersonaDropdown from '../persona/SubPersonaDropdown';
import ShareButton from '../shared/ShareButton';

export default function AppHeader() {
  return (
    <header className="bg-[#d32f2f] text-white py-4 px-6 sticky top-0 z-20">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-xl font-bold">Tecsys Healthcare</h1>
        </div>
        <div className="flex items-center gap-4">
          <PersonaSelector />
          <SubPersonaDropdown />
          <ShareButton />
        </div>
      </div>
    </header>
  );
}
