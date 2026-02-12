/**
 * RoleScopeSelector.jsx — Two-step role and scope selection for assessment
 *
 * Step 1: Select your role (grouped by department)
 * Step 2: Select/customize your scopes (pre-populated from role defaults)
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  ChevronRight,
  Check,
  Warehouse,
  Heart,
  Pill,
  DollarSign,
  Monitor,
  Building2,
  Truck,
  Scissors,
  ArrowLeft,
} from 'lucide-react';
import { useRoleScope } from '../../context/RoleScopeContext';
import { getRolesGroupedByDepartment } from '../../data/roles';
import { SCOPES, getScopeColorClass } from '../../data/scopes';

const DEPARTMENT_ICONS = {
  'supply-chain': Warehouse,
  'clinical': Heart,
  'pharmacy': Pill,
  'finance': DollarSign,
  'it': Monitor,
};

const SCOPE_ICONS = {
  'csc': Warehouse,
  'nursing': Heart,
  'procedural': Scissors,
  'pharmacy': Pill,
  'transport': Truck,
  'enterprise': Building2,
};

export default function RoleScopeSelector({ onComplete }) {
  const {
    role,
    setRole,
    selectedScopes,
    toggleScope,
    isReady,
  } = useRoleScope();

  const [step, setStep] = useState(role ? 2 : 1);
  const rolesGrouped = getRolesGroupedByDepartment();

  const handleRoleSelect = (roleId) => {
    setRole(roleId);
    setStep(2);
  };

  const handleBack = () => {
    setStep(1);
  };

  const handleContinue = () => {
    if (isReady && onComplete) {
      onComplete();
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#E8F4F8] mb-4">
          <User className="w-8 h-8 text-[#0077B6]" />
        </div>
        <h1 className="text-2xl font-bold text-[#003B5C]">
          Supply Chain Maturity Assessment
        </h1>
        <p className="text-slate-600 mt-2">
          {step === 1
            ? "Let's personalize your assessment. What's your role?"
            : 'Which areas are you responsible for?'}
        </p>
      </motion.div>

      {/* Progress indicator */}
      <div className="flex items-center justify-center gap-2 mb-8">
        <div
          className={`w-3 h-3 rounded-full transition-colors ${
            step >= 1 ? 'bg-[#0077B6]' : 'bg-gray-300'
          }`}
        />
        <div className="w-8 h-0.5 bg-gray-200" />
        <div
          className={`w-3 h-3 rounded-full transition-colors ${
            step >= 2 ? 'bg-[#0077B6]' : 'bg-gray-300'
          }`}
        />
      </div>

      <AnimatePresence mode="wait">
        {/* Step 1: Role Selection */}
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="space-y-6"
          >
            {rolesGrouped.map((dept) => {
              const DeptIcon = DEPARTMENT_ICONS[dept.id] || Building2;
              return (
                <div key={dept.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                  {/* Department header */}
                  <div className="px-4 py-3 bg-gray-50 border-b border-gray-100 flex items-center gap-2">
                    <DeptIcon className="w-5 h-5 text-[#0077B6]" />
                    <h3 className="font-semibold text-[#003B5C]">{dept.label}</h3>
                  </div>

                  {/* Roles in department */}
                  <div className="divide-y divide-gray-100">
                    {dept.roles.map((r) => (
                      <button
                        key={r.id}
                        onClick={() => handleRoleSelect(r.id)}
                        className={`
                          w-full px-4 py-3 flex items-center justify-between text-left
                          hover:bg-[#E8F4F8] transition-colors group
                          ${role?.id === r.id ? 'bg-[#E8F4F8]' : ''}
                        `}
                      >
                        <div>
                          <p className="font-medium text-gray-800">{r.label}</p>
                          <p className="text-sm text-gray-500">
                            {r.altitude === 'executive' && 'Strategic focus'}
                            {r.altitude === 'director' && 'Operational focus'}
                            {r.altitude === 'manager' && 'Tactical focus'}
                          </p>
                        </div>
                        <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-[#0077B6] transition-colors" />
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </motion.div>
        )}

        {/* Step 2: Scope Selection */}
        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            {/* Back button and role display */}
            <div className="flex items-center justify-between">
              <button
                onClick={handleBack}
                className="flex items-center gap-1 text-sm text-gray-500 hover:text-[#0077B6] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Change role
              </button>
              {role && (
                <div className="flex items-center gap-2 px-3 py-1.5 bg-[#E8F4F8] rounded-lg">
                  <User className="w-4 h-4 text-[#0077B6]" />
                  <span className="text-sm font-medium text-[#003B5C]">{role.label}</span>
                </div>
              )}
            </div>

            {/* Scope info */}
            <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
              <p className="text-sm text-blue-800">
                We've pre-selected the areas most relevant to your role.
                You can adjust these based on your specific responsibilities.
              </p>
            </div>

            {/* Scope grid */}
            <div className="grid md:grid-cols-2 gap-4">
              {SCOPES.map((scope) => {
                const ScopeIcon = SCOPE_ICONS[scope.id] || Building2;
                const isSelected = selectedScopes.includes(scope.id);
                const colorClasses = getScopeColorClass(scope.id, 'bg');

                return (
                  <button
                    key={scope.id}
                    onClick={() => toggleScope(scope.id)}
                    className={`
                      relative p-4 rounded-xl border-2 text-left transition-all
                      ${isSelected
                        ? 'border-[#0077B6] bg-[#E8F4F8]'
                        : 'border-gray-200 hover:border-gray-300 bg-white'}
                    `}
                  >
                    {/* Checkbox indicator */}
                    <div
                      className={`
                        absolute top-3 right-3 w-5 h-5 rounded-md border-2 flex items-center justify-center
                        ${isSelected
                          ? 'bg-[#0077B6] border-[#0077B6]'
                          : 'border-gray-300'}
                      `}
                    >
                      {isSelected && <Check className="w-3 h-3 text-white" />}
                    </div>

                    {/* Scope content */}
                    <div className="flex items-start gap-3 pr-8">
                      <div className={`p-2 rounded-lg ${colorClasses}`}>
                        <ScopeIcon className="w-5 h-5 text-gray-700" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800">{scope.label}</h4>
                        <p className="text-sm text-gray-500 mt-1">{scope.description}</p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Continue button */}
            <div className="flex justify-center pt-4">
              <button
                onClick={handleContinue}
                disabled={!isReady}
                className={`
                  px-8 py-3 rounded-lg font-semibold flex items-center gap-2 transition-all
                  ${isReady
                    ? 'bg-[#0077B6] text-white hover:bg-[#005f8a]'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'}
                `}
              >
                Start Assessment
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Scope count indicator */}
            <p className="text-center text-sm text-gray-500">
              {selectedScopes.length} area{selectedScopes.length !== 1 ? 's' : ''} selected
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
