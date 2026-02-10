import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, ShoppingCart, Syringe, RotateCcw, Package, ExternalLink, ArrowRight } from 'lucide-react';

const workflowSteps = [
  {
    id: 'central-sterile',
    label: 'Central Sterile',
    icon: Sparkles,
    activities: ['Preference Cards', 'Assembly'],
    color: '#003B5C',
  },
  {
    id: 'case-cart',
    label: 'Case Cart',
    icon: ShoppingCart,
    activities: ['Verified Pick', 'Staged'],
    color: '#0077B6',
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
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);

  const handleStepClick = (stepId) => {
    const routes = {
      'central-sterile': '/in-hospital/operating-rooms/case-planning',
      'or-room': '/in-hospital/operating-rooms/or-console',
      'returns': '/in-hospital/operating-rooms/returns',
    };
    if (routes[stepId]) {
      navigate(routes[stepId]);
    }
  };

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
            className="absolute top-8 left-[10%] h-1 bg-gradient-to-r from-[#003B5C] via-[#0077B6] to-[#2D9C4A] rounded-full"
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
            <div className="w-5 h-5 bg-[#003B5C] rounded-full flex items-center justify-center shadow-lg -translate-x-1/2">
              <Package size={12} className="text-white" />
            </div>
          </motion.div>

          {workflowSteps.map((step, index) => {
            const StepIcon = step.icon;
            const isActive = index === activeStep;
            const isPast = index < activeStep;
            const isClickable = ['central-sterile', 'or-room', 'returns'].includes(step.id);

            return (
              <div
                key={step.id}
                className={`relative flex flex-col items-center z-10 ${isClickable ? 'cursor-pointer group' : ''}`}
                style={{ width: '25%' }}
                onClick={() => isClickable && handleStepClick(step.id)}
              >
                {/* Step circle */}
                <motion.div
                  className={`w-16 h-16 rounded-full flex items-center justify-center border-3 transition-all duration-300 ${
                    isActive
                      ? 'bg-white border-[#003B5C] shadow-lg scale-110'
                      : isPast
                      ? 'bg-white border-slate-300'
                      : 'bg-slate-50 border-slate-200'
                  } ${isClickable ? 'group-hover:border-[#003B5C] group-hover:shadow-md' : ''}`}
                  animate={isActive ? { scale: 1.1 } : { scale: 1 }}
                  whileHover={isClickable ? { scale: 1.05 } : {}}
                >
                  <StepIcon
                    size={28}
                    className={`${isActive ? 'text-[#003B5C]' : isPast ? 'text-slate-500' : 'text-slate-400'} ${isClickable ? 'group-hover:text-[#003B5C]' : ''}`}
                  />
                </motion.div>

                {/* Click indicator for Central Sterile */}
                {isClickable && (
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-[#003B5C] rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ExternalLink size={10} className="text-white" />
                  </div>
                )}

                {/* Step label */}
                <div className="mt-3 text-center">
                  <p className={`font-semibold text-sm ${isActive ? 'text-[#003B5C]' : 'text-[#4a4a4a]'} ${isClickable ? 'group-hover:text-[#003B5C]' : ''}`}>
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
            <div className="w-3 h-3 bg-[#003B5C] rounded-full" />
            <span>Current Stage</span>
          </div>
          <div className="flex items-center gap-1">
            <Package size={12} />
            <span>Supply Movement</span>
          </div>
        </div>

        {/* Full Hub CTA */}
        <motion.button
          onClick={() => navigate('/in-hospital/operating-rooms/operations-hub')}
          className="w-full mt-4 bg-gradient-to-r from-[#2D9C4A] to-[#1e7a35] text-white rounded-lg p-4 flex items-center justify-between group hover:shadow-lg transition-all"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
              <Syringe size={20} />
            </div>
            <div className="text-left">
              <p className="font-semibold">Explore Full OR Operations</p>
              <p className="text-sm text-green-100">Case carts, costing, preference cards, implants & more</p>
            </div>
          </div>
          <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
        </motion.button>
      </div>
    </div>
  );
}
