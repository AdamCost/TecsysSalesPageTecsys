import { motion } from 'framer-motion';
import { Check, Layers, Link2, Shield } from 'lucide-react';
import { usePersona } from '../../context/PersonaContext';
import { tecsysPositioning } from '../../data/tecsysPositioning';

/**
 * TecsysPositioning - Educational positioning component
 * Shows "You know Epic... They handle X... We handle Y..."
 * Persona-aware: content changes based on selected persona
 */
export default function TecsysPositioning({ areaId, compact = false }) {
  const { activePersona } = usePersona();

  const positioning = tecsysPositioning[areaId];
  if (!positioning) return null;

  const personaContent = positioning.byPersona[activePersona.id] || positioning.byPersona['supply-chain'];

  if (compact) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl p-4 border border-slate-200"
      >
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#003B5C] flex items-center justify-center flex-shrink-0">
            <Layers size={16} className="text-white" />
          </div>
          <div>
            <p className="font-semibold text-[#003B5C] text-sm">{personaContent.headline}</p>
            <p className="text-xs text-slate-500 mt-1">
              You know {positioning.youKnow}. We handle {positioning.weHandle.toLowerCase()}.
            </p>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-[#003B5C] to-[#0077B6] px-6 py-4">
        <div className="flex items-center gap-2 text-white/80 text-sm mb-1">
          <Layers size={16} />
          <span>What We Do</span>
        </div>
        <h3 className="text-lg font-bold text-white">{personaContent.headline}</h3>
      </div>

      {/* "You Know..." Section */}
      <div className="px-6 py-4 border-b border-slate-100">
        <p className="text-sm text-slate-500 mb-2">You know...</p>
        <p className="font-semibold text-[#003B5C]">{positioning.youKnow}</p>
        <p className="text-sm text-slate-600 mt-1">{positioning.theyHandle}</p>
      </div>

      {/* Two-column comparison */}
      <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-100">
        {/* They Handle */}
        <div className="px-6 py-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center">
              <span className="text-xs font-bold text-slate-500">{positioning.systemLabel}</span>
            </div>
            <span className="text-sm font-medium text-slate-600">They Handle</span>
          </div>
          <p className="text-sm text-slate-600">{positioning.theyHandle}</p>
        </div>

        {/* We Handle */}
        <div className="px-6 py-4 bg-[#E8F4F8]/30">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-6 rounded-full bg-[#003B5C] flex items-center justify-center">
              <span className="text-xs font-bold text-white">T</span>
            </div>
            <span className="text-sm font-medium text-[#003B5C]">We Handle</span>
          </div>
          <p className="text-sm text-[#003B5C] font-medium">{positioning.weHandle}</p>
        </div>
      </div>

      {/* Persona-specific points */}
      <div className="px-6 py-4 bg-slate-50 border-t border-slate-100">
        <p className="text-xs text-slate-500 uppercase tracking-wide mb-3">
          For {activePersona.label}
        </p>
        <ul className="space-y-2">
          {personaContent.points.map((point, index) => (
            <motion.li
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-start gap-2"
            >
              <Check size={16} className="text-[#2D9C4A] flex-shrink-0 mt-0.5" />
              <span className="text-sm text-slate-700">{point}</span>
            </motion.li>
          ))}
        </ul>
      </div>

      {/* Why Tecsys */}
      {positioning.whyTecsys && positioning.whyTecsys.length > 0 && (
        <div className="px-6 py-4 border-t border-slate-100">
          <div className="flex items-center gap-2 mb-3">
            <Shield size={16} className="text-[#0077B6]" />
            <span className="text-sm font-semibold text-[#003B5C]">Why Tecsys</span>
          </div>
          <ul className="space-y-2">
            {positioning.whyTecsys.map((point, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-2"
              >
                <Check size={16} className="text-[#0077B6] flex-shrink-0 mt-0.5" />
                <span className="text-sm text-slate-700">{point}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      )}

      {/* Integration callout */}
      <div className="px-6 py-3 bg-gradient-to-r from-[#E8F4F8] to-white border-t border-slate-200">
        <div className="flex items-center gap-2 text-sm">
          <Link2 size={16} className="text-[#0077B6]" />
          <span className="text-slate-600">
            <span className="font-medium text-[#003B5C]">How we work together:</span>{' '}
            {positioning.howWeWorkTogether}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
