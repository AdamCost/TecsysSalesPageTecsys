import { Shield, AlertCircle } from 'lucide-react';
import { competitors } from '../../data/competitors';

export default function CompetitivePanel({ areaId }) {
  const relevantDiffs = competitors.filter(c => c.relevantAreas.includes(areaId));
  if (relevantDiffs.length === 0) return null;

  return (
    <div className="bg-gradient-to-br from-[#003B5C] to-[#0077B6] rounded-xl p-4 text-white">
      <div className="flex items-center gap-2 mb-3">
        <Shield size={18} />
        <h4 className="font-semibold text-sm">Competitive Edge</h4>
      </div>
      <div className="space-y-3">
        {relevantDiffs.slice(0, 3).map((diff, index) => (
          <div key={index} className="bg-white/10 rounded-lg p-3">
            <div className="font-medium text-sm mb-1">{diff.differentiator}</div>
            <div className="flex items-start gap-1.5 text-xs text-white/70">
              <AlertCircle size={12} className="flex-shrink-0 mt-0.5" />
              <span>{diff.whatCompetitorsLack}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
