import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, ClipboardList, FileSearch, Clock, CheckCircle2, Warehouse, Heart, Pill, DollarSign, Server, ArrowLeft, ArrowRight } from 'lucide-react';
import { assessmentTypes, personaCategoryMap, questionCategories, getQuestionsForPersona } from '../../data/assessmentQuestions';

const iconMap = {
  Zap,
  ClipboardList,
  FileSearch,
};

const personaIconMap = {
  Warehouse,
  Heart,
  Pill,
  DollarSign,
  Server,
};

const assessmentPersonas = [
  {
    id: 'supply-chain',
    label: 'Supply Chain',
    icon: 'Warehouse',
    color: '#0077B6',
    description: 'CSC operations, warehouse automation, demand planning, delivery & transportation',
  },
  {
    id: 'clinical',
    label: 'Clinical / CNO',
    icon: 'Heart',
    color: '#2D9C4A',
    description: 'Nursing units, OR integration, charge capture, clinician time savings',
  },
  {
    id: 'pharmacy',
    label: 'Pharmacy',
    icon: 'Pill',
    color: '#7C3AED',
    description: '340B management, DSCSA compliance, ADM replenishment, controlled substances',
  },
  {
    id: 'cfo',
    label: 'CFO / Finance',
    icon: 'DollarSign',
    color: '#F59E0B',
    description: 'Supply chain spend, case costing, inventory investment, contract compliance',
  },
  {
    id: 'it',
    label: 'IT',
    icon: 'Server',
    color: '#6366F1',
    description: 'System integration, EMR connectivity, platform consolidation, data architecture',
  },
];

export default function AssessmentSelector({ onSelect, initialPersona = null }) {
  const [step, setStep] = useState(initialPersona ? 'type' : 'persona');
  const [selectedPersona, setSelectedPersona] = useState(initialPersona);

  const types = Object.values(assessmentTypes);

  const handlePersonaSelect = (personaId) => {
    setSelectedPersona(personaId);
    setStep('type');
  };

  const handleTypeSelect = (typeId) => {
    onSelect(typeId, selectedPersona);
  };

  const handleBack = () => {
    setStep('persona');
  };

  // Get question count for each type based on selected persona
  const getQuestionCount = (typeId) => {
    if (!selectedPersona) return assessmentTypes[typeId].questionCount;
    return getQuestionsForPersona(selectedPersona, typeId).length;
  };

  // Get relevant categories for selected persona
  const getRelevantCategories = () => {
    if (!selectedPersona) return questionCategories;
    const relevantIds = personaCategoryMap[selectedPersona] || [];
    return questionCategories.filter(cat => relevantIds.includes(cat.id));
  };

  const selectedPersonaData = assessmentPersonas.find(p => p.id === selectedPersona);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <AnimatePresence mode="wait">
          {step === 'persona' && (
            <motion.div
              key="persona"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              {/* Header */}
              <div className="text-center mb-12">
                <h1 className="text-3xl font-bold text-[#003B5C] mb-4">
                  Supply Chain Maturity Assessment
                </h1>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Choose your role to see questions tailored to your priorities.
                </p>
              </div>

              {/* Persona Selection */}
              <div className="grid md:grid-cols-3 gap-4 mb-6">
                {assessmentPersonas.slice(0, 3).map((persona, index) => {
                  const Icon = personaIconMap[persona.icon] || Warehouse;
                  return (
                    <motion.button
                      key={persona.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => handlePersonaSelect(persona.id)}
                      className="bg-white rounded-xl p-6 text-left shadow-md border-2 border-transparent hover:shadow-xl hover:scale-[1.02] transition-all duration-200"
                      style={{ '--hover-border': persona.color }}
                      onMouseEnter={(e) => e.currentTarget.style.borderColor = persona.color}
                      onMouseLeave={(e) => e.currentTarget.style.borderColor = 'transparent'}
                    >
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                        style={{ backgroundColor: `${persona.color}15`, color: persona.color }}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-lg font-bold text-[#003B5C] mb-2">
                        {persona.label}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {persona.description}
                      </p>
                    </motion.button>
                  );
                })}
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {assessmentPersonas.slice(3).map((persona, index) => {
                  const Icon = personaIconMap[persona.icon] || Warehouse;
                  return (
                    <motion.button
                      key={persona.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: (index + 3) * 0.1 }}
                      onClick={() => handlePersonaSelect(persona.id)}
                      className="bg-white rounded-xl p-6 text-left shadow-md border-2 border-transparent hover:shadow-xl hover:scale-[1.02] transition-all duration-200"
                      onMouseEnter={(e) => e.currentTarget.style.borderColor = persona.color}
                      onMouseLeave={(e) => e.currentTarget.style.borderColor = 'transparent'}
                    >
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                        style={{ backgroundColor: `${persona.color}15`, color: persona.color }}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-lg font-bold text-[#003B5C] mb-2">
                        {persona.label}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {persona.description}
                      </p>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {step === 'type' && (
            <motion.div
              key="type"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              {/* Header with back button */}
              <div className="text-center mb-8">
                <button
                  onClick={handleBack}
                  className="inline-flex items-center gap-2 text-gray-500 hover:text-[#0077B6] mb-4 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Change role
                </button>
                <h1 className="text-3xl font-bold text-[#003B5C] mb-4">
                  Choose Assessment Depth
                </h1>
                {selectedPersonaData && (
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4"
                    style={{ backgroundColor: `${selectedPersonaData.color}15`, color: selectedPersonaData.color }}
                  >
                    {(() => {
                      const Icon = personaIconMap[selectedPersonaData.icon];
                      return <Icon className="w-4 h-4" />;
                    })()}
                    <span className="font-medium">{selectedPersonaData.label} Assessment</span>
                  </div>
                )}
                <p className="text-gray-600 max-w-2xl mx-auto">
                  Questions are tailored to {selectedPersonaData?.label.toLowerCase()} priorities.
                  Categories: {getRelevantCategories().map(c => c.name).join(', ')}.
                </p>
              </div>

              {/* Assessment Options */}
              <div className="grid md:grid-cols-3 gap-6">
                {types.map((type, index) => {
                  const Icon = iconMap[type.icon] || ClipboardList;
                  const isRecommended = type.id === 'standard';
                  const questionCount = getQuestionCount(type.id);

                  return (
                    <motion.button
                      key={type.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => handleTypeSelect(type.id)}
                      className={`
                        relative bg-white rounded-xl p-6 text-left shadow-md
                        border-2 transition-all duration-200
                        hover:shadow-xl hover:scale-[1.02] hover:border-[#0077B6]
                        ${isRecommended ? 'border-[#0077B6]' : 'border-transparent'}
                      `}
                    >
                      {/* Recommended Badge */}
                      {isRecommended && (
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                          <span className="bg-[#0077B6] text-white text-xs font-semibold px-3 py-1 rounded-full">
                            Recommended
                          </span>
                        </div>
                      )}

                      {/* Icon */}
                      <div className={`
                        w-14 h-14 rounded-xl flex items-center justify-center mb-4
                        ${type.id === 'quick' ? 'bg-amber-100 text-amber-600' :
                          type.id === 'standard' ? 'bg-blue-100 text-[#0077B6]' :
                          'bg-purple-100 text-purple-600'}
                      `}>
                        <Icon className="w-7 h-7" />
                      </div>

                      {/* Title */}
                      <h3 className="text-xl font-bold text-[#003B5C] mb-2">
                        {type.name}
                      </h3>

                      {/* Duration */}
                      <div className="flex items-center gap-2 text-gray-500 mb-3">
                        <Clock className="w-4 h-4" />
                        <span className="text-sm font-medium">{type.duration}</span>
                        <span className="text-gray-300">|</span>
                        <span className="text-sm">{questionCount} questions</span>
                      </div>

                      {/* Description */}
                      <p className="text-gray-600 text-sm mb-4">
                        {type.description}
                      </p>

                      {/* What's Included */}
                      <div className="space-y-2">
                        <div className="flex items-start gap-2 text-sm text-gray-600">
                          <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span>Maturity score by category</span>
                        </div>
                        <div className="flex items-start gap-2 text-sm text-gray-600">
                          <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span>Gap analysis vs. leading practices</span>
                        </div>
                        {type.id !== 'quick' && (
                          <div className="flex items-start gap-2 text-sm text-gray-600">
                            <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span>Phased improvement roadmap</span>
                          </div>
                        )}
                        {type.id === 'comprehensive' && (
                          <div className="flex items-start gap-2 text-sm text-gray-600">
                            <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span>Detailed recommendations by area</span>
                          </div>
                        )}
                      </div>

                      {/* CTA */}
                      <div className={`
                        mt-6 py-2.5 rounded-lg text-center font-semibold transition-colors flex items-center justify-center gap-2
                        ${type.id === 'quick' ? 'bg-amber-50 text-amber-700' :
                          type.id === 'standard' ? 'bg-[#0077B6] text-white' :
                          'bg-purple-50 text-purple-700'}
                      `}>
                        Start Assessment
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* Footer Note */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-center text-gray-500 text-sm mt-8"
              >
                Your answers are saved automatically. You can share results via URL.
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
