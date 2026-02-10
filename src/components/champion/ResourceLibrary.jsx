import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  Video,
  BookOpen,
  ExternalLink,
  Search,
  ChevronDown,
} from 'lucide-react';
import { seismicLinks } from '../../data/seismicLinks';
import { journeyPhases, getPhasesByOrder } from '../../data/journeyPhases';
import { personas } from '../../data/personas';
import { usePersona } from '../../context/PersonaContext';

const typeIcons = {
  deck: FileText,
  video: Video,
  'case-study': BookOpen,
};

const typeBadgeColors = {
  deck: 'bg-blue-100 text-blue-700',
  video: 'bg-purple-100 text-purple-700',
  'case-study': 'bg-green-100 text-green-700',
};

const typeLabels = {
  deck: 'Deck',
  video: 'Video',
  'case-study': 'Case Study',
};

export default function ResourceLibrary() {
  const { activePersona } = usePersona();
  const [activeTab, setActiveTab] = useState('phase');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedPhase, setExpandedPhase] = useState('awareness');

  // Filter resources for current persona
  const personaResources = useMemo(() => {
    return seismicLinks.filter(link =>
      link.personas.includes(activePersona.id)
    );
  }, [activePersona.id]);

  // Filter by search query
  const filteredResources = useMemo(() => {
    if (!searchQuery.trim()) return personaResources;

    const query = searchQuery.toLowerCase();
    return personaResources.filter(
      link =>
        link.title.toLowerCase().includes(query) ||
        link.description.toLowerCase().includes(query)
    );
  }, [personaResources, searchQuery]);

  // Group resources by phase
  const resourcesByPhase = useMemo(() => {
    const grouped = {};
    getPhasesByOrder().forEach(phase => {
      grouped[phase.id] = filteredResources.filter(
        link => link.phase === phase.id
      );
    });
    return grouped;
  }, [filteredResources]);

  // Group resources by persona
  const resourcesByPersona = useMemo(() => {
    const grouped = {};
    personas.forEach(p => {
      grouped[p.id] = filteredResources.filter(link =>
        link.personas.includes(p.id)
      );
    });
    return grouped;
  }, [filteredResources]);

  return (
    <div className="bg-white">
      {/* Header */}
      <div className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <h1 className="text-3xl font-bold text-tecsysDark mb-2">
            Resource Library
          </h1>
          <p className="text-gray-600">
            Discover decks, videos, and case studies organized by your journey phase or role
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search resources by title or keyword..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tecsysSecondary focus:border-transparent transition-all"
            />
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-4 mb-8 border-b border-gray-200">
          {['phase', 'persona'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-3 font-medium border-b-2 transition-all ${
                activeTab === tab
                  ? 'border-tecsysSecondary text-tecsysSecondary'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab === 'phase' ? 'By Journey Phase' : 'By Persona'}
            </button>
          ))}
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'phase' ? (
            <motion.div
              key="phase"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              {/* By Phase View - Accordion Sections */}
              {getPhasesByOrder().map(phase => {
                const resources = resourcesByPhase[phase.id];
                const isExpanded = expandedPhase === phase.id;

                return (
                  <div
                    key={phase.id}
                    className="border border-gray-200 rounded-lg overflow-hidden"
                  >
                    {/* Phase Header */}
                    <button
                      onClick={() =>
                        setExpandedPhase(
                          isExpanded ? null : phase.id
                        )
                      }
                      className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                      style={{
                        borderLeft: `4px solid ${phase.color}`,
                      }}
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: phase.color }}
                        />
                        <div className="text-left">
                          <h3 className="font-semibold text-gray-900">
                            {phase.name}
                          </h3>
                          <p className="text-sm text-gray-600">
                            {phase.description}
                          </p>
                        </div>
                      </div>
                      <motion.div
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ChevronDown className="w-5 h-5 text-gray-400" />
                      </motion.div>
                    </button>

                    {/* Phase Content */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="border-t border-gray-200 bg-gray-50"
                        >
                          <div className="p-6">
                            {resources.length > 0 ? (
                              <div className="grid gap-4">
                                {resources.map(resource => (
                                  <ResourceCard
                                    key={resource.id}
                                    resource={resource}
                                  />
                                ))}
                              </div>
                            ) : (
                              <p className="text-gray-500 text-center py-4">
                                No resources available for this phase
                              </p>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key="persona"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {/* By Persona View - Grid */}
              {personas.map(persona => {
                const resources = resourcesByPersona[persona.id];

                return (
                  <div
                    key={persona.id}
                    className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
                    style={{
                      borderTop: `4px solid ${persona.color}`,
                    }}
                  >
                    {/* Persona Header */}
                    <div
                      className="px-6 py-4"
                      style={{ backgroundColor: `${persona.color}10` }}
                    >
                      <h3
                        className="font-semibold text-lg"
                        style={{ color: persona.color }}
                      >
                        {persona.label}
                      </h3>
                      <p className="text-sm text-gray-600 mt-1">
                        {resources.length}{' '}
                        {resources.length === 1 ? 'resource' : 'resources'}
                      </p>
                    </div>

                    {/* Resources List */}
                    <div className="p-6 space-y-3 max-h-96 overflow-y-auto">
                      {resources.length > 0 ? (
                        resources.map(resource => (
                          <div
                            key={resource.id}
                            className="pb-3 border-b border-gray-100 last:border-b-0 last:pb-0"
                          >
                            <div className="flex items-start gap-3 mb-2">
                              <ResourceIcon type={resource.type} />
                              <span
                                className={`text-xs font-medium px-2 py-1 rounded ${typeBadgeColors[resource.type]}`}
                              >
                                {typeLabels[resource.type]}
                              </span>
                            </div>
                            <a
                              href={resource.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block"
                            >
                              <h4 className="text-sm font-semibold text-gray-900 hover:text-tecsysSecondary transition-colors line-clamp-2">
                                {resource.title}
                              </h4>
                            </a>
                            <p className="text-xs text-gray-600 mt-1 line-clamp-2">
                              {resource.description}
                            </p>
                          </div>
                        ))
                      ) : (
                        <p className="text-gray-500 text-sm text-center py-4">
                          No resources for this persona
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Empty State */}
        {filteredResources.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <Search className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No resources found
            </h3>
            <p className="text-gray-600">
              Try adjusting your search or filters
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

// Resource Card Component
function ResourceCard({ resource }) {
  const Icon = typeIcons[resource.type];

  return (
    <motion.a
      href={resource.url}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -2 }}
      className="flex items-start gap-4 p-4 bg-white border border-gray-200 rounded-lg hover:shadow-md hover:border-tecsysSecondary transition-all group"
    >
      {/* Icon */}
      <div className="flex-shrink-0 mt-1">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${typeBadgeColors[resource.type]}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h4 className="font-semibold text-gray-900 group-hover:text-tecsysSecondary transition-colors line-clamp-2">
            {resource.title}
          </h4>
          <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-tecsysSecondary flex-shrink-0 mt-0.5 transition-colors" />
        </div>
        <p className="text-sm text-gray-600 line-clamp-2">
          {resource.description}
        </p>
        <div className="flex items-center gap-2 mt-2">
          <span className={`inline-block text-xs font-medium px-2 py-1 rounded ${typeBadgeColors[resource.type]}`}>
            {typeLabels[resource.type]}
          </span>
        </div>
      </div>
    </motion.a>
  );
}

// Resource Icon Component
function ResourceIcon({ type }) {
  const Icon = typeIcons[type];
  const colorClass = {
    deck: 'text-blue-600',
    video: 'text-purple-600',
    'case-study': 'text-green-600',
  }[type];

  return <Icon className={`w-5 h-5 ${colorClass} flex-shrink-0`} />;
}
