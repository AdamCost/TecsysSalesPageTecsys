import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ShoppingCart, Syringe, RotateCcw, Package } from 'lucide-react';

const workflowSteps = [
  {
    id: 'central-sterile',
    label: 'Central Sterile',
    icon: Sparkles,
    activities: ['Preference Cards', 'Assembly'],
    color: '#0077B6',
  },
  {
    id: 'case-cart',
    label: 'Case Cart',
    icon: ShoppingCart,
    activities: ['Verified Pick', 'Staged'],
    color: '#00B4D8',
  },
  {
    id: 'or-room',
    label: 'OR Room',
    icon: Syringe,
    activities: ['Consumption Capture', 'Case Costing'],
    color: '#2D9C4A',
  },
  {
    id: 'returns',
    label: 'Returns',
    icon: RotateCcw,
    activities: ['Restock', 'Waste Track'],
    color: '#F59E0B',
  },
];

export default function ORWorkflowDiagram() {
  const [activeStep, setActiveStep] = useState(0);

  // Auto-advance animation
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % workflowSteps.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="px-4 py-3 bg-slate-50 border-b border-slate-200">
        <h3 className="font-semibold text-[#4a4a4a] text-sm flex items-center gap-2">
          <Syringe size={16} className="text-[#2D9C4A]" />
          Surgical Supply Workflow
        </h3>
      </div>

      <div className="p-6">
        {/* Workflow steps */}
        <div className="relative flex items-center justify-between">
          {/* Connecting line */}
          <div className="absolute top-8 left-[10%] right-[10%] h-1 bg-slate-200 rounded-full" />

          {/* Animated progress line */}
          <motion.div
            className="absolute top-8 left-[10%] h-1 bg-gradient-to-r from-[#0077B6] via-[#00B4D8] to-[#2D9C4A] rounded-full"
            initial={{ width: '0%' }}
            animate={{ width: `${(activeStep / (workflowSteps.length - 1)) * 80}%` }}
            transition={{ duration: 0.5 }}
          />

          {/* Animated package indicator */}
          <motion.div
            className="absolute top-6 z-20"
            animate={{
              left: `${10 + (activeStep * 80) / (workflowSteps.length - 1)}%`,
            }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
          >
            <div className="w-5 h-5 bg-[#d32f2f] rounded-full flex items-center justify-center shadow-lg -translate-x-1/2">
              <Package size={12} className="text-white" />
            </div>
          </motion.div>

          {workflowSteps.map((step, index) => {
            const StepIcon = step.icon;
            const isActive = index === activeStep;
            const isPast = index < activeStep;

            return (
              <div
                key={step.id}
                className="relative flex flex-col items-center z-10"
                style={{ width: '25%' }}
              >
                {/* Step circle */}
                <motion.div
                  className={`w-16 h-16 rounded-full flex items-center justify-center border-3 transition-all duration-300 ${
                    isActive
                      ? 'bg-white border-[#d32f2f] shadow-lg scale-110'
                      : isPast
                      ? 'bg-white border-slate-300'
                      : 'bg-slate-50 border-slate-200'
                  }`}
                  animate={isActive ? { scale: 1.1 } : { scale: 1 }}
                >
                  <StepIcon
                    size={28}
                    className={isActive ? 'text-[#d32f2f]' : isPast ? 'text-slate-500' : 'text-slate-400'}
                  />
                </motion.div>

                {/* Step label */}
                <div className="mt-3 text-center">
                  <p className={`font-semibold text-sm ${isActive ? 'text-[#d32f2f]' : 'text-[#4a4a4a]'}`}>
                    {step.label}
                  </p>
                  <div className="mt-1 space-y-0.5">
                    {step.activities.map((activity) => (
                      <p key={activity} className="text-xs text-slate-500">
                        {activity}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-center gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-[#d32f2f] rounded-full" />
            <span>Current Stage</span>
          </div>
          <div className="flex items-center gap-1">
            <Package size={12} />
            <span>Supply Movement</span>
          </div>
        </div>
      </div>
    </div>
  );
}
