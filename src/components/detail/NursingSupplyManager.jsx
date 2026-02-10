import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  HeartPulse,
  Package,
  Radio,
  Scale,
  Zap,
  Scan,
  RefreshCw,
  CheckCircle,
  Layers,
  Settings,
  Heart,
  Baby,
  Activity,
  Stethoscope,
  Siren,
  ArrowRight,
} from 'lucide-react';

// Department options
const departments = [
  { id: 'icu', name: 'ICU', icon: Activity, color: '#003B5C' },
  { id: 'medsurg', name: 'Med/Surg', icon: Stethoscope, color: '#003B5C' },
  { id: 'ed', name: 'Emergency', icon: Siren, color: '#F59E0B' },
  { id: 'ld', name: 'L&D', icon: Baby, color: '#ec4899' },
  { id: 'peds', name: 'Pediatrics', icon: Heart, color: '#8b5cf6' },
  { id: 'oncology', name: 'Oncology', icon: HeartPulse, color: '#2D9C4A' },
];

// Technology options
const technologies = [
  {
    id: 'kanban',
    name: '2-Bin Kanban',
    icon: Layers,
    description: 'Simple visual replenishment - when first bin empties, second bin activates and reorder triggers',
    bestFor: 'High-turn, low-value consumables (gloves, gauze, syringes)',
    rfidOption: true,
    color: '#003B5C',
  },
  {
    id: 'rfid-cabinet',
    name: 'RFID Smart Cabinet',
    icon: Radio,
    description: 'Automatic tracking on open/close - knows exactly what was taken without scanning',
    bestFor: 'High-value items, controlled access, implants, specialty supplies',
    rfidOption: false,
    color: '#2D9C4A',
  },
  {
    id: 'weighted',
    name: 'Weighted Bins',
    icon: Scale,
    description: 'Weight sensors detect quantity changes - auto-replenishment based on weight thresholds',
    bestFor: 'Bulk items, uniform products, high-volume consumables',
    rfidOption: false,
    color: '#7C3AED',
  },
  {
    id: 'esl',
    name: 'ESL with Buttons',
    icon: Zap,
    description: 'Electronic labels that light up for picking, buttons for one-touch reorder requests',
    bestFor: 'Variable usage items, nurse-requested supplies, flexible PAR',
    rfidOption: false,
    color: '#F59E0B',
  },
  {
    id: 'mobile-par',
    name: 'Mobile PAR Count',
    icon: Scan,
    description: 'Handheld scanning for scheduled PAR counts - quick variance capture',
    bestFor: 'General supplies, scheduled replenishment, traditional PAR management',
    rfidOption: false,
    color: '#6366F1',
  },
  {
    id: 'perpetual',
    name: 'Perpetual Inventory',
    icon: RefreshCw,
    description: 'Real-time inventory decrements on every transaction - always know current levels',
    bestFor: 'Critical supplies, high-visibility items, integrated with cabinets/RFID',
    rfidOption: false,
    color: '#ec4899',
  },
];

// Supply category recommendations
const supplyCategories = [
  {
    category: 'High-turn consumables',
    examples: 'Gloves, gauze, syringes, tape',
    volume: 'High',
    value: 'Low',
    recommended: ['kanban', 'weighted'],
  },
  {
    category: 'Critical care supplies',
    examples: 'IV kits, catheters, specialized tubing',
    volume: 'Medium',
    value: 'Medium',
    recommended: ['rfid-cabinet', 'esl'],
  },
  {
    category: 'High-value items',
    examples: 'Specialty devices, implants, expensive meds',
    volume: 'Low',
    value: 'High',
    recommended: ['rfid-cabinet', 'perpetual'],
  },
  {
    category: 'Bulk items',
    examples: 'Linens, underpads, wipes',
    volume: 'High',
    value: 'Low',
    recommended: ['weighted', 'kanban'],
  },
  {
    category: 'Variable usage',
    examples: 'Procedure-specific, seasonal items',
    volume: 'Variable',
    value: 'Medium',
    recommended: ['esl', 'mobile-par'],
  },
];

// Department-specific configurations
const deptConfigs = {
  icu: {
    primary: ['rfid-cabinet', 'perpetual'],
    secondary: ['esl', 'kanban'],
    note: 'High acuity = high visibility needs. RFID cabinets for critical supplies, perpetual tracking.',
  },
  medsurg: {
    primary: ['kanban', 'mobile-par'],
    secondary: ['weighted', 'esl'],
    note: 'High volume, predictable usage. 2-bin kanban keeps it simple, mobile PAR for flexibility.',
  },
  ed: {
    primary: ['rfid-cabinet', 'esl'],
    secondary: ['perpetual', 'kanban'],
    note: 'Unpredictable demand. RFID for speed, ESL buttons for quick reorder during surges.',
  },
  ld: {
    primary: ['rfid-cabinet', 'kanban'],
    secondary: ['mobile-par', 'esl'],
    note: 'Mix of specialty and routine. RFID for delivery kits, kanban for consumables.',
  },
  peds: {
    primary: ['rfid-cabinet', 'esl'],
    secondary: ['kanban', 'mobile-par'],
    note: 'Size-specific supplies critical. RFID tracks pediatric-specific items.',
  },
  oncology: {
    primary: ['rfid-cabinet', 'perpetual'],
    secondary: ['esl', 'mobile-par'],
    note: 'High-value medications, tracking critical. RFID + perpetual for full visibility.',
  },
};

export default function NursingSupplyManager() {
  const navigate = useNavigate();
  const [selectedDept, setSelectedDept] = useState('medsurg');
  const [selectedTech, setSelectedTech] = useState(null);
  const [showRfidOption, setShowRfidOption] = useState(false);

  const currentConfig = deptConfigs[selectedDept];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <button
            onClick={() => navigate('/in-hospital')}
            className="flex items-center gap-2 text-slate-600 hover:text-[#003B5C] transition-colors mb-3"
          >
            <ArrowLeft size={18} />
            <span className="text-sm font-medium">Back to Hospital</span>
          </button>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#2D9C4A] flex items-center justify-center">
                <HeartPulse size={22} className="text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-[#003B5C]">Supply Management Technologies</h1>
                <p className="text-sm text-slate-500">Right tech for every supply type</p>
              </div>
            </div>
            <div className="bg-[#E8F4F8] px-4 py-2 rounded-lg">
              <p className="text-sm font-medium text-[#003B5C]">Hardware Agnostic</p>
              <p className="text-xs text-slate-500">We flex to your needs</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Department Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h2 className="text-sm font-medium text-slate-500 mb-3">Select Department</h2>
          <div className="flex flex-wrap gap-3">
            {departments.map((dept) => {
              const DeptIcon = dept.icon;
              const isSelected = selectedDept === dept.id;
              return (
                <motion.button
                  key={dept.id}
                  onClick={() => setSelectedDept(dept.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-all ${
                    isSelected
                      ? 'border-[#003B5C] bg-[#E8F4F8]'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <DeptIcon size={18} style={{ color: isSelected ? dept.color : '#6B7280' }} />
                  <span className={`font-medium ${isSelected ? 'text-[#003B5C]' : 'text-slate-600'}`}>
                    {dept.name}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Department Recommendation */}
        <motion.div
          key={selectedDept}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 mb-6"
        >
          <div className="flex items-start gap-3">
            <Settings size={20} className="text-[#003B5C] mt-0.5" />
            <div>
              <p className="font-medium text-[#003B5C]">
                Recommended for {departments.find((d) => d.id === selectedDept)?.name}
              </p>
              <p className="text-sm text-slate-600 mt-1">{currentConfig.note}</p>
              <div className="flex flex-wrap gap-2 mt-3">
                {currentConfig.primary.map((techId) => {
                  const tech = technologies.find((t) => t.id === techId);
                  return (
                    <span
                      key={techId}
                      className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700 font-medium"
                    >
                      {tech?.name}
                    </span>
                  );
                })}
                {currentConfig.secondary.map((techId) => {
                  const tech = technologies.find((t) => t.id === techId);
                  return (
                    <span
                      key={techId}
                      className="text-xs px-2 py-1 rounded-full bg-slate-100 text-slate-600"
                    >
                      {tech?.name}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Technology Options */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl shadow-sm border border-slate-200"
          >
            <div className="px-4 py-3 border-b border-slate-200">
              <h3 className="font-semibold text-[#003B5C] flex items-center gap-2">
                <Package size={18} className="text-[#003B5C]" />
                Available Technologies
              </h3>
              <p className="text-xs text-slate-500 mt-1">Click to learn more</p>
            </div>
            <div className="divide-y divide-slate-100">
              {technologies.map((tech) => {
                const TechIcon = tech.icon;
                const isSelected = selectedTech === tech.id;
                const isRecommended = currentConfig.primary.includes(tech.id);
                return (
                  <motion.div
                    key={tech.id}
                    className={`px-4 py-3 cursor-pointer transition-colors ${
                      isSelected ? 'bg-[#E8F4F8]' : 'hover:bg-slate-50'
                    }`}
                    onClick={() => setSelectedTech(isSelected ? null : tech.id)}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: `${tech.color}15` }}
                      >
                        <TechIcon size={20} style={{ color: tech.color }} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <p className="font-medium text-[#003B5C]">{tech.name}</p>
                          {isRecommended && (
                            <span className="text-xs px-1.5 py-0.5 rounded bg-green-100 text-green-700">
                              Recommended
                            </span>
                          )}
                          {tech.rfidOption && (
                            <span className="text-xs px-1.5 py-0.5 rounded bg-purple-100 text-purple-700">
                              +RFID option
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 mt-1">{tech.description}</p>
                        <AnimatePresence>
                          {isSelected && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-3 pt-3 border-t border-slate-200"
                            >
                              <p className="text-xs text-[#003B5C]">
                                <span className="font-medium">Best for: </span>
                                {tech.bestFor}
                              </p>
                              {tech.rfidOption && (
                                <div className="mt-2 flex items-center gap-2">
                                  <input
                                    type="checkbox"
                                    id={`rfid-${tech.id}`}
                                    checked={showRfidOption}
                                    onChange={(e) => setShowRfidOption(e.target.checked)}
                                    className="rounded border-slate-300"
                                  />
                                  <label htmlFor={`rfid-${tech.id}`} className="text-xs text-slate-600">
                                    Add RFID tags for automatic tracking
                                  </label>
                                </div>
                              )}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Supply Categories */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl shadow-sm border border-slate-200"
          >
            <div className="px-4 py-3 border-b border-slate-200">
              <h3 className="font-semibold text-[#003B5C] flex items-center gap-2">
                <Layers size={18} className="text-[#F59E0B]" />
                Supply Category Recommendations
              </h3>
            </div>
            <div className="divide-y divide-slate-100">
              {supplyCategories.map((cat, index) => (
                <div key={index} className="px-4 py-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium text-[#003B5C]">{cat.category}</p>
                      <p className="text-xs text-slate-500">{cat.examples}</p>
                      <div className="flex gap-4 mt-2 text-xs">
                        <span className="text-slate-500">
                          Volume: <span className="font-medium text-slate-700">{cat.volume}</span>
                        </span>
                        <span className="text-slate-500">
                          Value: <span className="font-medium text-slate-700">{cat.value}</span>
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col gap-1">
                      {cat.recommended.map((techId) => {
                        const tech = technologies.find((t) => t.id === techId);
                        return (
                          <span
                            key={techId}
                            className="text-xs px-2 py-0.5 rounded-full text-right"
                            style={{ backgroundColor: `${tech?.color}15`, color: tech?.color }}
                          >
                            {tech?.name}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Key Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-6 grid grid-cols-3 gap-4"
        >
          {[
            {
              icon: CheckCircle,
              title: 'Same Workflow, Any Tech',
              desc: 'Staff learn it once - same process whether scanning, RFID, or buttons',
            },
            {
              icon: RefreshCw,
              title: 'No Hoarding',
              desc: 'When nurses trust the system to restock, they stop stockpiling',
            },
            {
              icon: HeartPulse,
              title: 'Time Back to Patients',
              desc: 'Up to 10% clinical labor recovered from supply tasks',
            },
          ].map((benefit, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 text-center"
            >
              <benefit.icon size={24} className="text-[#2D9C4A] mx-auto mb-2" />
              <p className="font-medium text-[#003B5C] text-sm">{benefit.title}</p>
              <p className="text-xs text-slate-500 mt-1">{benefit.desc}</p>
            </div>
          ))}
        </motion.div>

        {/* Hardware Agnostic Callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-6 bg-gradient-to-r from-[#003B5C] to-[#003B5C] rounded-xl p-6 text-white"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold mb-2">Hardware Agnostic = Your Choice</h3>
              <p className="text-blue-100 text-sm max-w-2xl">
                Mix and match technologies based on supply type, department needs, and budget.
                RFID cabinets in the ICU, 2-bin kanban in Med/Surg, weighted bins for bulk supplies.
                One platform manages them all with the same workflow.
              </p>
            </div>
            <button
              onClick={() => navigate('/in-hospital/nursing-units')}
              className="flex items-center gap-2 bg-white text-[#003B5C] px-4 py-2 rounded-lg font-medium hover:bg-blue-50 transition-colors"
            >
              View Nursing Value Props
              <ArrowRight size={16} />
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
