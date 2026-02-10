import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import { technologies } from '../../data/technologies';

export default function HardwareValueBar({ areaId }) {
  const [expandedIndex, setExpandedIndex] = useState(null);
  const techs = technologies[areaId] || [];

  if (techs.length === 0) return null;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="px-4 py-3 bg-slate-50 border-b border-slate-200">
        <h3 className="font-semibold text-[#4a4a4a] text-sm flex items-center gap-2">
          <Icons.Cpu size={16} className="text-[#003B5C]" />
          Data Capture Technologies
        </h3>
      </div>

      <div className="p-4">
        <div className="flex flex-wrap gap-2">
          {techs.map((tech, index) => {
            const TechIcon = Icons[tech.icon] || Icons.Circle;
            const isExpanded = expandedIndex === index;

            return (
              <div key={tech.name} className="flex-1 min-w-[120px]">
                <button
                  onClick={() => setExpandedIndex(isExpanded ? null : index)}
                  className={`w-full p-3 rounded-lg border-2 transition-all duration-200 text-left ${
                    isExpanded
                      ? 'border-[#003B5C] bg-[#003B5C]/5'
                      : 'border-slate-200 hover:border-[#003B5C]/50 bg-white'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <TechIcon size={18} className={isExpanded ? 'text-[#003B5C]' : 'text-slate-500'} />
                    <span className={`font-medium text-sm ${isExpanded ? 'text-[#003B5C]' : 'text-[#4a4a4a]'}`}>
                      {tech.name}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">{tech.description}</p>
                </button>

                <AnimatePresence>
                  {isExpanded && tech.whyItMatters && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-2 p-3 bg-[#003B5C]/5 rounded-lg border border-[#003B5C]/20">
                        <p className="text-xs font-semibold text-[#003B5C] mb-1 uppercase tracking-wide">
                          Why It Matters
                        </p>
                        <p className="text-sm text-[#4a4a4a] leading-relaxed">
                          {tech.whyItMatters}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
