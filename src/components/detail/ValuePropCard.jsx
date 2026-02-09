import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, TrendingUp } from 'lucide-react';

export default function ValuePropCard({ valueProp, priority }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div
      className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
      onClick={() => setIsExpanded(!isExpanded)}
    >
      <div className="p-4 flex items-start gap-3">
        <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#0077B6] text-white flex items-center justify-center text-sm font-medium">
          {priority}
        </span>
        <div className="flex-1">
          <h3 className="font-semibold text-slate-900">{valueProp.statement}</h3>
          {valueProp.roiMetric && (
            <div className="mt-1 inline-flex items-center gap-1 px-2 py-0.5 bg-green-100 text-green-700 rounded-full text-sm">
              <TrendingUp size={14} />
              {valueProp.roiMetric}
            </div>
          )}
        </div>
        <motion.div animate={{ rotate: isExpanded ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown className="text-slate-400" />
        </motion.div>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 pt-0 ml-11 text-slate-600 border-t border-slate-100">
              <p className="pt-3">{valueProp.howWeDeliver}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
