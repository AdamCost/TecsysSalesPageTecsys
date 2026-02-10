import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { UserPlus, Filter, Users, X } from 'lucide-react';
import { personas } from '../../data/personas';
import StakeholderCard from './StakeholderCard';

const INFLUENCE_LEVELS = ['Decision Maker', 'Influencer', 'Blocker', 'Champion'];
const SENTIMENTS = ['Supportive', 'Neutral', 'Skeptical', 'Opposed'];

export default function StakeholderMapper() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [formOpen, setFormOpen] = useState(false);
  const [filterInfluence, setFilterInfluence] = useState(null);
  const [filterSentiment, setFilterSentiment] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    personaId: 'supply-chain',
    influence: 'Influencer',
    sentiment: 'Neutral',
  });

  // Load stakeholders from URL
  const stakeholders = useMemo(() => {
    const encoded = searchParams.get('stakeholders');
    if (!encoded) return [];
    try {
      return JSON.parse(atob(encoded));
    } catch (e) {
      return [];
    }
  }, [searchParams]);

  // Save stakeholders to URL
  const saveStakeholders = (updated) => {
    setSearchParams({
      stakeholders: btoa(JSON.stringify(updated)),
    });
  };

  // Add stakeholder
  const handleAdd = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.role.trim()) return;

    const newStakeholder = {
      id: Date.now().toString(),
      ...formData,
    };

    const updated = [...stakeholders, newStakeholder];
    saveStakeholders(updated);
    setFormData({
      name: '',
      role: '',
      personaId: 'supply-chain',
      influence: 'Influencer',
      sentiment: 'Neutral',
    });
    setFormOpen(false);
  };

  // Delete stakeholder
  const handleDelete = (id) => {
    const updated = stakeholders.filter(s => s.id !== id);
    saveStakeholders(updated);
  };

  // Filter stakeholders
  const filtered = useMemo(() => {
    return stakeholders.filter(s => {
      if (filterInfluence && s.influence !== filterInfluence) return false;
      if (filterSentiment && s.sentiment !== filterSentiment) return false;
      return true;
    });
  }, [stakeholders, filterInfluence, filterSentiment]);

  // Summary stats
  const stats = useMemo(() => {
    const byInfluence = {};
    const bySentiment = {};

    stakeholders.forEach(s => {
      byInfluence[s.influence] = (byInfluence[s.influence] || 0) + 1;
      bySentiment[s.sentiment] = (bySentiment[s.sentiment] || 0) + 1;
    });

    return { byInfluence, bySentiment };
  }, [stakeholders]);

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Users className="text-blue-600" size={28} />
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Stakeholder Mapper</h2>
              <p className="text-sm text-gray-600">Map your champions, influencers, and decision makers</p>
            </div>
          </div>
          <button
            onClick={() => setFormOpen(!formOpen)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            <UserPlus size={18} />
            Add Stakeholder
          </button>
        </div>

        {/* Add Stakeholder Form */}
        {formOpen && (
          <form onSubmit={handleAdd} className="bg-gray-50 rounded-lg p-4 mb-6 border border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
              <input
                type="text"
                placeholder="Role/Title"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
              <select
                value={formData.personaId}
                onChange={(e) => setFormData({ ...formData, personaId: e.target.value })}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {personas.map(p => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </select>
              <select
                value={formData.influence}
                onChange={(e) => setFormData({ ...formData, influence: e.target.value })}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {INFLUENCE_LEVELS.map(level => (
                  <option key={level} value={level}>{level}</option>
                ))}
              </select>
              <select
                value={formData.sentiment}
                onChange={(e) => setFormData({ ...formData, sentiment: e.target.value })}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {SENTIMENTS.map(sent => (
                  <option key={sent} value={sent}>{sent}</option>
                ))}
              </select>
            </div>
            <div className="flex gap-2 mt-4">
              <button
                type="submit"
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-medium"
              >
                Add Stakeholder
              </button>
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition font-medium"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Summary Stats */}
      {stakeholders.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
            <p className="text-sm text-gray-600 font-medium">Total</p>
            <p className="text-2xl font-bold text-blue-700">{stakeholders.length}</p>
          </div>
          {Object.entries(stats.byInfluence).map(([influence, count]) => (
            <div key={influence} className="bg-purple-50 rounded-lg p-4 border border-purple-200">
              <p className="text-sm text-gray-600 font-medium">{influence}</p>
              <p className="text-2xl font-bold text-purple-700">{count}</p>
            </div>
          ))}
        </div>
      )}

      {/* Filters */}
      {stakeholders.length > 0 && (
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-3">
            <Filter size={18} className="text-gray-600" />
            <span className="text-sm font-semibold text-gray-700">Filter</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {/* Influence Filters */}
            <div className="flex gap-2 flex-wrap">
              <button
                onClick={() => setFilterInfluence(null)}
                className={`px-3 py-1 text-sm rounded-full transition ${
                  filterInfluence === null
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                All Influence
              </button>
              {INFLUENCE_LEVELS.map(level => (
                <button
                  key={level}
                  onClick={() => setFilterInfluence(filterInfluence === level ? null : level)}
                  className={`px-3 py-1 text-sm rounded-full transition ${
                    filterInfluence === level
                      ? 'bg-purple-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>

            {/* Sentiment Filters */}
            <div className="flex gap-2 flex-wrap">
              <button
                onClick={() => setFilterSentiment(null)}
                className={`px-3 py-1 text-sm rounded-full transition ${
                  filterSentiment === null
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                All Sentiment
              </button>
              {SENTIMENTS.map(sent => (
                <button
                  key={sent}
                  onClick={() => setFilterSentiment(filterSentiment === sent ? null : sent)}
                  className={`px-3 py-1 text-sm rounded-full transition ${
                    filterSentiment === sent
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {sent}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Stakeholder Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(stakeholder => (
            <StakeholderCard
              key={stakeholder.id}
              stakeholder={stakeholder}
              onDelete={handleDelete}
            />
          ))}
        </div>
      ) : stakeholders.length > 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p>No stakeholders match the selected filters.</p>
        </div>
      ) : (
        <div className="text-center py-8 text-gray-500">
          <Users size={32} className="mx-auto mb-2 opacity-50" />
          <p>No stakeholders added yet.</p>
          <p className="text-sm">Click "Add Stakeholder" to get started.</p>
        </div>
      )}

      {/* Share URL Info */}
      {stakeholders.length > 0 && (
        <div className="mt-8 pt-6 border-t border-gray-200">
          <p className="text-sm text-gray-600 mb-2">
            <strong>Tip:</strong> Your stakeholder map is encoded in the URL. Share this link with your team to collaborate on your champion strategy.
          </p>
        </div>
      )}
    </div>
  );
}
