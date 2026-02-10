import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Layers, Wifi, Scale, Zap, Smartphone, RefreshCw,
  ChevronRight, Check, Info, X
} from 'lucide-react';

// Healthcare-specific supply management technologies
const technologies = [
  {
    id: '2-bin-kanban',
    name: '2-Bin Kanban',
    badge: '+RFID option',
    badgeColor: 'bg-cyan-100 text-cyan-700',
    icon: Layers,
    iconColor: 'text-cyan-600 bg-cyan-50',
    description: 'Visual replenishment - when first bin empties, second bin activates and reorder triggers',
    details: 'Simple, proven system that requires minimal training. RFID-enabled bins can trigger automatic reorders when moved to the "empty" position.',
    bestFor: ['High-turn consumables', 'Standardized supplies', 'Areas with predictable usage'],
  },
  {
    id: 'rfid-cabinet',
    name: 'RFID Smart Cabinet',
    badge: 'Recommended',
    badgeColor: 'bg-green-100 text-green-700',
    icon: Wifi,
    iconColor: 'text-blue-600 bg-blue-50',
    description: 'Automatic tracking on open/close - knows exactly what was taken without scanning',
    details: 'Each item is RFID-tagged. Cabinet reads inventory on every door close. Automatic charge capture and reorder triggers. Perfect for high-value items.',
    bestFor: ['High-value devices', 'Implants and stents', 'Controlled items requiring audit trail'],
  },
  {
    id: 'weighted-bins',
    name: 'Weighted Bins',
    badge: null,
    icon: Scale,
    iconColor: 'text-purple-600 bg-purple-50',
    description: 'Weight sensors detect quantity changes - auto-replenishment based on weight thresholds',
    details: 'Bins with integrated scales detect weight changes in real-time. System calculates item count and triggers reorders automatically.',
    bestFor: ['Bulk items', 'PPE and gloves', 'Items difficult to scan individually'],
  },
  {
    id: 'esl-buttons',
    name: 'ESL with Buttons',
    badge: null,
    icon: Zap,
    iconColor: 'text-amber-600 bg-amber-50',
    description: 'Electronic labels that light up for picking, buttons for one-touch reorder requests',
    details: 'Electronic shelf labels display real-time pricing and par levels. Buttons enable one-touch reorder requests. Labels light up to guide picking.',
    bestFor: ['Variable usage items', 'Procedure-specific supplies', 'Areas needing quick reorder'],
  },
  {
    id: 'mobile-par',
    name: 'Mobile PAR Count',
    badge: null,
    icon: Smartphone,
    iconColor: 'text-slate-600 bg-slate-100',
    description: 'Handheld scanning for scheduled PAR counts - quick variance capture',
    details: 'Mobile devices guide staff through PAR counts. Scan items, enter quantities, and system calculates variances and reorder needs.',
    bestFor: ['Periodic audits', 'Low-tech areas', 'Backup counting method'],
  },
  {
    id: 'perpetual-inventory',
    name: 'Perpetual Inventory',
    badge: 'Recommended',
    badgeColor: 'bg-green-100 text-green-700',
    icon: RefreshCw,
    iconColor: 'text-green-600 bg-green-50',
    description: 'Real-time inventory decrements on every transaction - always know current levels',
    details: 'Every item consumed is captured in real-time via scanning or RFID. Inventory levels update immediately. No periodic counts needed for tracked items.',
    bestFor: ['High-value items', 'Items needing lot/expiry tracking', 'Revenue capture areas'],
  },
];

// Healthcare supply categories with tech recommendations
const supplyCategories = {
  'cath-lab': [
    {
      name: 'High-turn consumables',
      examples: 'Gloves, gauze, syringes, drapes',
      volume: 'High',
      value: 'Low',
      recommendedTech: ['2-bin-kanban', 'weighted-bins'],
    },
    {
      name: 'Catheters & guidewires',
      examples: 'Diagnostic catheters, guidewires, introducers',
      volume: 'Medium',
      value: 'Medium',
      recommendedTech: ['rfid-cabinet', 'esl-buttons'],
    },
    {
      name: 'High-value devices',
      examples: 'Stents, pacemakers, defibrillators, closure devices',
      volume: 'Low',
      value: 'High',
      recommendedTech: ['rfid-cabinet', 'perpetual-inventory'],
    },
    {
      name: 'Contrast & medications',
      examples: 'Contrast media, heparin, sedation meds',
      volume: 'Medium',
      value: 'Medium',
      recommendedTech: ['weighted-bins', 'perpetual-inventory'],
    },
    {
      name: 'Specialty items',
      examples: 'Atherectomy devices, IVUS catheters, FFR wires',
      volume: 'Low',
      value: 'High',
      recommendedTech: ['rfid-cabinet', 'perpetual-inventory'],
    },
  ],
  'operating-rooms': [
    {
      name: 'High-turn consumables',
      examples: 'Gloves, gauze, sutures, syringes',
      volume: 'High',
      value: 'Low',
      recommendedTech: ['2-bin-kanban', 'weighted-bins'],
    },
    {
      name: 'Surgical instruments',
      examples: 'Tray components, specialty instruments',
      volume: 'Medium',
      value: 'Medium',
      recommendedTech: ['rfid-cabinet', 'perpetual-inventory'],
    },
    {
      name: 'Implants & prosthetics',
      examples: 'Orthopedic implants, mesh, tissue',
      volume: 'Low',
      value: 'High',
      recommendedTech: ['rfid-cabinet', 'perpetual-inventory'],
    },
    {
      name: 'Case cart supplies',
      examples: 'Preference card items, procedure packs',
      volume: 'Variable',
      value: 'Medium',
      recommendedTech: ['esl-buttons', 'mobile-par'],
    },
    {
      name: 'Anesthesia supplies',
      examples: 'Airways, IV supplies, medications',
      volume: 'Medium',
      value: 'Medium',
      recommendedTech: ['rfid-cabinet', 'weighted-bins'],
    },
  ],
};

// Tech color mapping for badges
const techColors = {
  '2-bin-kanban': 'bg-cyan-50 text-cyan-700 border-cyan-200',
  'rfid-cabinet': 'bg-blue-50 text-blue-700 border-blue-200',
  'weighted-bins': 'bg-purple-50 text-purple-700 border-purple-200',
  'esl-buttons': 'bg-amber-50 text-amber-700 border-amber-200',
  'mobile-par': 'bg-slate-50 text-slate-700 border-slate-200',
  'perpetual-inventory': 'bg-green-50 text-green-700 border-green-200',
};

export default function SupplyTechnologiesPanel({ areaType = 'cath-lab' }) {
  const [selectedTech, setSelectedTech] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  const categories = supplyCategories[areaType] || supplyCategories['cath-lab'];

  const getTechName = (techId) => {
    const tech = technologies.find(t => t.id === techId);
    return tech ? tech.name : techId;
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      <div className="p-6">
        <h3 className="text-lg font-bold text-[#003B5C] mb-6">
          Supply Management Technologies
        </h3>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Available Technologies */}
          <div className="border border-gray-100 rounded-xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#E8F4F8] flex items-center justify-center">
                <Layers className="w-4 h-4 text-[#0077B6]" />
              </div>
              <div>
                <h4 className="font-semibold text-[#003B5C]">Available Technologies</h4>
                <p className="text-xs text-gray-500">Click to learn more</p>
              </div>
            </div>

            <div className="space-y-3">
              {technologies.map((tech) => {
                const Icon = tech.icon;
                const isSelected = selectedTech === tech.id;

                return (
                  <motion.button
                    key={tech.id}
                    onClick={() => {
                      setSelectedTech(isSelected ? null : tech.id);
                      setShowDetails(!isSelected);
                    }}
                    className={`
                      w-full text-left p-3 rounded-lg border transition-all
                      ${isSelected
                        ? 'border-[#0077B6] bg-[#E8F4F8]'
                        : 'border-gray-100 hover:border-gray-200 hover:bg-gray-50'}
                    `}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${tech.iconColor}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-medium text-[#003B5C]">{tech.name}</span>
                          {tech.badge && (
                            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${tech.badgeColor}`}>
                              {tech.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">
                          {tech.description}
                        </p>
                      </div>
                      <ChevronRight className={`w-4 h-4 text-gray-400 flex-shrink-0 transition-transform ${isSelected ? 'rotate-90' : ''}`} />
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Supply Category Recommendations */}
          <div className="border border-gray-100 rounded-xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center">
                <Check className="w-4 h-4 text-green-600" />
              </div>
              <h4 className="font-semibold text-[#003B5C]">Supply Category Recommendations</h4>
            </div>

            <div className="space-y-4">
              {categories.map((category, idx) => (
                <div key={idx} className="pb-3 border-b border-gray-50 last:border-0 last:pb-0">
                  <div className="flex justify-between items-start gap-2">
                    <div className="flex-1">
                      <h5 className="font-medium text-gray-900 text-sm">{category.name}</h5>
                      <p className="text-xs text-gray-500 mt-0.5">{category.examples}</p>
                      <div className="flex items-center gap-3 mt-1.5 text-xs">
                        <span className="text-gray-500">
                          Volume: <span className={`font-medium ${
                            category.volume === 'High' ? 'text-blue-600' :
                            category.volume === 'Low' ? 'text-gray-600' : 'text-amber-600'
                          }`}>{category.volume}</span>
                        </span>
                        <span className="text-gray-500">
                          Value: <span className={`font-medium ${
                            category.value === 'High' ? 'text-green-600' :
                            category.value === 'Low' ? 'text-gray-600' : 'text-amber-600'
                          }`}>{category.value}</span>
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col gap-1 items-end">
                      {category.recommendedTech.map((techId) => (
                        <span
                          key={techId}
                          className={`text-xs px-2 py-1 rounded border font-medium ${techColors[techId]}`}
                        >
                          {getTechName(techId)}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Technology Details Panel */}
        <AnimatePresence>
          {selectedTech && showDetails && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-6 overflow-hidden"
            >
              {(() => {
                const tech = technologies.find(t => t.id === selectedTech);
                if (!tech) return null;
                const Icon = tech.icon;

                return (
                  <div className="bg-[#E8F4F8] rounded-xl p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${tech.iconColor}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-[#003B5C]">{tech.name}</h4>
                          <p className="text-sm text-gray-600 mt-1">{tech.details}</p>

                          <div className="mt-3">
                            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">Best For</p>
                            <div className="flex flex-wrap gap-2">
                              {tech.bestFor.map((item, idx) => (
                                <span
                                  key={idx}
                                  className="text-xs px-2 py-1 bg-white rounded-full text-gray-700 border border-gray-200"
                                >
                                  {item}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          setSelectedTech(null);
                          setShowDetails(false);
                        }}
                        className="p-1 hover:bg-white/50 rounded transition-colors"
                      >
                        <X className="w-4 h-4 text-gray-400" />
                      </button>
                    </div>
                  </div>
                );
              })()}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
