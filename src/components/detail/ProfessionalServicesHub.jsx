import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Users,
  Rocket,
  TrendingUp,
  GraduationCap,
  Headphones,
  CheckCircle,
  Calendar,
  UserCheck,
  Target,
  Clock,
  Award,
  Phone,
} from 'lucide-react';

const tabs = [
  { id: 'implementation', label: 'Implementation', icon: Rocket },
  { id: 'optimization', label: 'Optimization', icon: TrendingUp },
  { id: 'training', label: 'Training', icon: GraduationCap },
  { id: 'support', label: 'Ongoing Support', icon: Headphones },
];

const implementationPhases = [
  {
    phase: 'Discovery & Planning',
    duration: 'Weeks 1-4',
    activities: ['Current state assessment', 'Workflow analysis', 'Integration mapping', 'Implementation roadmap'],
  },
  {
    phase: 'Configuration & Build',
    duration: 'Weeks 5-12',
    activities: ['System configuration', 'Data migration', 'Integration setup', 'Custom workflow build'],
  },
  {
    phase: 'Testing & Validation',
    duration: 'Weeks 13-16',
    activities: ['User acceptance testing', 'Integration validation', 'Performance testing', 'Go-live readiness'],
  },
  {
    phase: 'Go-Live & Stabilization',
    duration: 'Weeks 17-20',
    activities: ['Cutover execution', 'On-site support', 'Issue resolution', 'Hypercare period'],
  },
];

const optimizationServices = [
  {
    name: 'Workflow Analysis',
    desc: 'Identify inefficiencies and optimize processes',
    icon: Target,
  },
  {
    name: 'System Tuning',
    desc: 'Performance optimization and configuration refinement',
    icon: TrendingUp,
  },
  {
    name: 'Best Practice Adoption',
    desc: 'Leverage learnings from 80+ health system implementations',
    icon: Award,
  },
  {
    name: 'Maturity Assessment',
    desc: 'Roadmap to advanced capabilities and automation',
    icon: CheckCircle,
  },
];

const trainingPrograms = [
  {
    program: 'Role-Based Training',
    audience: 'End Users',
    format: 'On-site + Virtual',
    desc: 'Tailored training for warehouse staff, clinicians, and managers',
  },
  {
    program: 'Train-the-Trainer',
    audience: 'Super Users',
    format: 'Intensive Workshop',
    desc: 'Develop internal experts who can train and support your teams',
  },
  {
    program: 'Leadership Workshops',
    audience: 'Executives',
    format: 'Half-day Sessions',
    desc: 'Strategic overview, KPIs, and change management',
  },
  {
    program: 'Certification Program',
    audience: 'Power Users',
    format: 'Self-paced + Exam',
    desc: 'Formal certification for advanced system administration',
  },
];

const supportTiers = [
  {
    tier: 'Dedicated CSM',
    features: ['Named customer success manager', 'Quarterly business reviews', 'Escalation path', 'Strategic planning'],
  },
  {
    tier: '24/7 Support',
    features: ['Round-the-clock technical support', 'Priority incident response', 'SLA-backed resolution times', 'Global support coverage'],
  },
  {
    tier: 'Proactive Monitoring',
    features: ['System health monitoring', 'Performance alerts', 'Capacity planning', 'Upgrade planning'],
  },
];

export default function ProfessionalServicesHub() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('implementation');

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-slate-600 hover:text-[#003B5C] transition-colors mb-3"
          >
            <ArrowLeft size={18} />
            <span className="text-sm font-medium">Back to Map</span>
          </button>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#0077B6] flex items-center justify-center">
                <Users size={22} className="text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-[#003B5C]">Professional Services</h1>
                <p className="text-sm text-slate-500">Your Dedicated Team</p>
              </div>
            </div>
            <div className="bg-green-50 text-green-700 px-3 py-1.5 rounded-lg text-sm font-medium">
              Partnership, Not Just Software
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-1 pb-px">
            {tabs.map((tab) => {
              const TabIcon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-[#0077B6] text-[#0077B6]'
                      : 'border-transparent text-slate-500 hover:text-slate-700'
                  }`}
                >
                  <TabIcon size={16} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <AnimatePresence mode="wait">
          {activeTab === 'implementation' && (
            <motion.div
              key="implementation"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#0077B6] to-[#003B5C] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">Dedicated Implementation Team</h3>
                <p className="text-cyan-100">
                  Your project team works directly with your staff through every phase.
                  Not just software deployment - true operational transformation.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {implementationPhases.map((phase, index) => (
                  <motion.div
                    key={phase.phase}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white rounded-xl shadow-sm border border-slate-200 p-4"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-8 h-8 rounded-full bg-[#0077B6] text-white flex items-center justify-center text-sm font-bold">
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-semibold text-[#003B5C] text-sm">{phase.phase}</p>
                        <p className="text-xs text-slate-500">{phase.duration}</p>
                      </div>
                    </div>
                    <ul className="space-y-1.5">
                      {phase.activities.map((activity) => (
                        <li key={activity} className="flex items-start gap-2 text-sm text-slate-600">
                          <CheckCircle size={14} className="text-green-500 mt-0.5 flex-shrink-0" />
                          {activity}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h4 className="font-semibold text-[#003B5C] mb-4">Your Implementation Team</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { role: 'Project Manager', desc: 'Single point of contact' },
                    { role: 'Solution Architect', desc: 'Technical design lead' },
                    { role: 'Integration Specialist', desc: 'EMR/ERP connectivity' },
                    { role: 'Change Manager', desc: 'Adoption & training' },
                  ].map((member) => (
                    <div key={member.role} className="text-center p-3 bg-slate-50 rounded-lg">
                      <UserCheck size={24} className="text-[#0077B6] mx-auto mb-2" />
                      <p className="font-medium text-[#003B5C] text-sm">{member.role}</p>
                      <p className="text-xs text-slate-500">{member.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'optimization' && (
            <motion.div
              key="optimization"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#2D9C4A] to-[#1e7a35] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">Continuous Optimization</h3>
                <p className="text-green-100">
                  Go-live is just the beginning. Our team helps you continuously improve
                  and unlock new value from your investment.
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {optimizationServices.map((service, index) => {
                  const ServiceIcon = service.icon;
                  return (
                    <motion.div
                      key={service.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 text-center"
                    >
                      <ServiceIcon size={28} className="text-[#2D9C4A] mx-auto mb-3" />
                      <p className="font-semibold text-[#003B5C] mb-1">{service.name}</p>
                      <p className="text-sm text-slate-500">{service.desc}</p>
                    </motion.div>
                  );
                })}
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h4 className="font-semibold text-[#003B5C] mb-4">Optimization Outcomes</h4>
                <div className="grid grid-cols-3 gap-6 text-center">
                  <div>
                    <p className="text-3xl font-bold text-[#2D9C4A]">80+</p>
                    <p className="text-sm text-slate-600">Health systems optimized</p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-[#2D9C4A]">15%</p>
                    <p className="text-sm text-slate-600">Avg. efficiency gain post-optimization</p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-[#2D9C4A]">6 mo</p>
                    <p className="text-sm text-slate-600">Typical ROI acceleration</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'training' && (
            <motion.div
              key="training"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#7C3AED] to-[#5b21b6] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">Comprehensive Training Programs</h3>
                <p className="text-purple-100">
                  Role-based training ensures every user is confident and productive.
                  From warehouse staff to executives.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {trainingPrograms.map((program, index) => (
                  <motion.div
                    key={program.program}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white rounded-xl shadow-sm border border-slate-200 p-4"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-semibold text-[#003B5C]">{program.program}</p>
                      <span className="text-xs px-2 py-1 rounded-full bg-purple-100 text-purple-700">
                        {program.format}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 mb-2">{program.desc}</p>
                    <p className="text-xs text-slate-500">
                      <span className="font-medium">Audience:</span> {program.audience}
                    </p>
                  </motion.div>
                ))}
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h4 className="font-semibold text-[#003B5C] mb-4">Training Delivery Options</h4>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { method: 'On-Site', desc: 'Instructor-led at your facility' },
                    { method: 'Virtual Live', desc: 'Interactive remote sessions' },
                    { method: 'Self-Paced', desc: 'On-demand learning library' },
                  ].map((option) => (
                    <div key={option.method} className="text-center p-4 bg-slate-50 rounded-lg">
                      <GraduationCap size={24} className="text-[#7C3AED] mx-auto mb-2" />
                      <p className="font-medium text-[#003B5C]">{option.method}</p>
                      <p className="text-xs text-slate-500">{option.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'support' && (
            <motion.div
              key="support"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-gradient-to-r from-[#003B5C] to-[#00263d] rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">Ongoing Partnership</h3>
                <p className="text-blue-100">
                  Dedicated support team that knows your operation.
                  Not a call center - a partnership.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {supportTiers.map((tier, index) => (
                  <motion.div
                    key={tier.tier}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white rounded-xl shadow-sm border border-slate-200"
                  >
                    <div className="px-4 py-3 border-b border-slate-200 bg-slate-50 rounded-t-xl">
                      <p className="font-semibold text-[#003B5C]">{tier.tier}</p>
                    </div>
                    <ul className="p-4 space-y-2">
                      {tier.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2 text-sm text-slate-600">
                          <CheckCircle size={14} className="text-green-500 mt-0.5 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h4 className="font-semibold text-[#003B5C] mb-4">Quarterly Business Reviews</h4>
                <div className="grid grid-cols-4 gap-4 text-center">
                  {[
                    { item: 'KPI Review', icon: TrendingUp },
                    { item: 'Roadmap Planning', icon: Calendar },
                    { item: 'Issue Resolution', icon: CheckCircle },
                    { item: 'Strategic Alignment', icon: Target },
                  ].map((qbr) => {
                    const QbrIcon = qbr.icon;
                    return (
                      <div key={qbr.item} className="p-3 bg-slate-50 rounded-lg">
                        <QbrIcon size={20} className="text-[#0077B6] mx-auto mb-2" />
                        <p className="text-sm font-medium text-[#003B5C]">{qbr.item}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
