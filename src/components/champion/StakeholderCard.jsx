import { Link } from 'react-router-dom';
import { User, Edit2, Trash2, ExternalLink } from 'lucide-react';
import { personas } from '../../data/personas';

const influenceLevelConfig = {
  'Decision Maker': { bgColor: 'bg-purple-100', textColor: 'text-purple-700', borderColor: 'border-purple-300' },
  'Influencer': { bgColor: 'bg-blue-100', textColor: 'text-blue-700', borderColor: 'border-blue-300' },
  'Blocker': { bgColor: 'bg-red-100', textColor: 'text-red-700', borderColor: 'border-red-300' },
  'Champion': { bgColor: 'bg-green-100', textColor: 'text-green-700', borderColor: 'border-green-300' },
};

const sentimentConfig = {
  'positive': { emoji: '😊', color: 'text-green-600', bgColor: 'bg-green-50' },
  'neutral': { emoji: '😐', color: 'text-gray-600', bgColor: 'bg-gray-50' },
  'negative': { emoji: '😞', color: 'text-red-600', bgColor: 'bg-red-50' },
  'unknown': { emoji: '❓', color: 'text-gray-400', bgColor: 'bg-gray-50' },
};

export default function StakeholderCard({ stakeholder, onEdit, onDelete, onViewPitch }) {
  const persona = personas.find(p => p.id === stakeholder.personaId);
  const influenceConfig = influenceLevelConfig[stakeholder.influence] || influenceLevelConfig['Influencer'];
  const sentimentConfig_ = sentimentConfig[stakeholder.sentiment] || sentimentConfig['unknown'];

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow p-4">
      {/* Header: Name, Role, Actions */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-start gap-3 flex-1">
          <div className="p-2 bg-gray-100 rounded-lg">
            <User size={20} className="text-gray-600" />
          </div>
          <div className="min-w-0">
            <h3 className="font-semibold text-gray-900 truncate">{stakeholder.name}</h3>
            <p className="text-sm text-gray-600 truncate">{stakeholder.role}</p>
          </div>
        </div>
        <div className="flex gap-1 ml-2">
          <button
            onClick={() => onEdit(stakeholder)}
            className="p-1.5 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded transition-colors"
            title="Edit stakeholder"
          >
            <Edit2 size={16} />
          </button>
          <button
            onClick={() => onDelete(stakeholder.id)}
            className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
            title="Delete stakeholder"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      {/* Badges: Persona, Influence, Sentiment */}
      <div className="flex flex-wrap gap-2 mb-3">
        {/* Persona Badge */}
        {persona && (
          <span
            className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium text-white"
            style={{ backgroundColor: persona.color }}
          >
            {persona.shortLabel}
          </span>
        )}

        {/* Influence Level Badge */}
        <span
          className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${influenceConfig.bgColor} ${influenceConfig.textColor} ${influenceConfig.borderColor}`}
        >
          {stakeholder.influence}
        </span>

        {/* Sentiment Badge */}
        <span
          className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${sentimentConfig_.bgColor} ${sentimentConfig_.color}`}
        >
          <span className="mr-1">{sentimentConfig_.emoji}</span>
          {stakeholder.sentiment && stakeholder.sentiment.charAt(0).toUpperCase() + stakeholder.sentiment.slice(1)}
        </span>
      </div>

      {/* View Pitch Button */}
      {stakeholder.personaId && (
        <Link
          to={`/champion/pitch/${stakeholder.personaId}`}
          onClick={() => onViewPitch && onViewPitch(stakeholder)}
          className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-white rounded-lg transition-colors"
          style={{ backgroundColor: persona?.color || '#0077B6' }}
        >
          View Pitch
          <ExternalLink size={14} />
        </Link>
      )}
    </div>
  );
}
