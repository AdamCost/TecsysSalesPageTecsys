import { Link, useLocation } from 'react-router-dom';
import { ClipboardCheck, Trophy } from 'lucide-react';
import PersonaSelector from '../persona/PersonaSelector';
import SubPersonaDropdown from '../persona/SubPersonaDropdown';
import ShareButton from '../shared/ShareButton';

export default function AppHeader() {
  const location = useLocation();
  const isAssessment = location.pathname.startsWith('/assessment');
  const isChampion = location.pathname.startsWith('/champion');

  return (
    <header className="bg-[#003B5C] text-white py-4 px-6 sticky top-0 z-20">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link to="/" className="text-xl font-bold hover:opacity-90 transition-opacity">
            Tecsys Healthcare
          </Link>
        </div>
        <div className="flex items-center gap-4">
          {!isAssessment && !isChampion && (
            <>
              <PersonaSelector />
              <SubPersonaDropdown />
            </>
          )}
          <Link
            to="/champion"
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              isChampion
                ? 'bg-white/20 text-white'
                : 'bg-[#2D9C4A] hover:bg-[#248a3f] text-white'
            }`}
          >
            <Trophy className="w-4 h-4" />
            Champion Portal
          </Link>
          <Link
            to="/assessment"
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              isAssessment
                ? 'bg-white/20 text-white'
                : 'bg-[#00B4D8] hover:bg-[#0096b8] text-white'
            }`}
          >
            <ClipboardCheck className="w-4 h-4" />
            Assessment
          </Link>
          <ShareButton />
        </div>
      </div>
    </header>
  );
}
