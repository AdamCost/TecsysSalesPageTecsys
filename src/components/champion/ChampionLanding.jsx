import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Target,
  Users,
  FileText,
  Map,
  TrendingUp,
  ArrowRight,
  Search,
  DollarSign,
  Rocket,
} from 'lucide-react';
import { journeyPhases, journeyStats } from '../../data/championJourney';

const iconMap = {
  Search,
  DollarSign,
  Users,
  FileText,
  Map,
  Rocket,
  TrendingUp,
  Target,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

const cardHoverVariants = {
  initial: { y: 0 },
  hover: {
    y: -8,
    transition: { duration: 0.3, ease: 'easeOut' },
  },
};

export default function ChampionLanding() {
  const [searchParams] = useSearchParams();

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#E8F4F8] to-white">
      {/* Hero Section */}
      <motion.section
        className="py-16 px-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-4 flex justify-center">
            <motion.div
              className="bg-[#003B5C] p-3 rounded-lg"
              whileHover={{ scale: 1.05 }}
            >
              <Target className="w-8 h-8 text-[#00B4D8]" />
            </motion.div>
          </div>
          <motion.h1
            className="text-5xl font-bold text-[#003B5C] mb-4"
            variants={itemVariants}
          >
            Champion Enablement Portal
          </motion.h1>
          <motion.p
            className="text-xl text-[#6B7280] max-w-2xl mx-auto"
            variants={itemVariants}
          >
            Navigate your health system's enterprise buying journey. Get the resources, 
            playbooks, and stakeholder alignment framework you need to drive change.
          </motion.p>
        </div>
      </motion.section>

      {/* Stats Section */}
      <motion.section
        className="py-12 px-6 bg-white/50 backdrop-blur-sm border-y border-[#E8F4F8]"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {journeyStats.map((stat, idx) => (
              <motion.div
                key={idx}
                className="text-center"
                variants={itemVariants}
              >
                <div className="text-3xl font-bold text-[#0077B6] mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-[#6B7280] font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Journey Phases Grid */}
      <motion.section
        className="py-16 px-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="max-w-6xl mx-auto">
          <motion.div className="text-center mb-12" variants={itemVariants}>
            <h2 className="text-3xl font-bold text-[#003B5C] mb-3">
              7-Phase Implementation Journey
            </h2>
            <p className="text-[#6B7280] text-lg">
              From assessment to optimization, here's what success looks like
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {journeyPhases.map((phase, idx) => {
              const IconComponent = iconMap[phase.icon];
              return (
                <motion.div
                  key={phase.id}
                  variants={itemVariants}
                  whileHover="hover"
                  initial="initial"
                  className="group cursor-pointer"
                >
                  <motion.div
                    variants={cardHoverVariants}
                    className="h-full bg-white rounded-lg shadow-sm hover:shadow-lg transition-all border-l-4"
                    style={{ borderLeftColor: phase.color }}
                  >
                    <Link
                      to={`/champion/journey?phase=${phase.id}`}
                      className="block p-6 h-full"
                    >
                      {/* Phase Badge */}
                      <div className="flex items-center justify-between mb-4">
                        <span
                          className="inline-block px-3 py-1 rounded-full text-xs font-bold text-white"
                          style={{ backgroundColor: phase.color }}
                        >
                          Phase {phase.order}
                        </span>
                        <span className="text-[#6B7280] text-xs font-medium">
                          {phase.duration}
                        </span>
                      </div>

                      {/* Icon */}
                      <div className="mb-4">
                        <div
                          className="w-12 h-12 rounded-lg flex items-center justify-center"
                          style={{ backgroundColor: `${phase.color}20` }}
                        >
                          <IconComponent
                            className="w-6 h-6"
                            style={{ color: phase.color }}
                          />
                        </div>
                      </div>

                      {/* Title */}
                      <h3 className="text-lg font-bold text-[#003B5C] mb-2 group-hover:text-[#0077B6] transition-colors">
                        {phase.title}
                      </h3>

                      {/* Subtitle */}
                      <p className="text-sm text-[#6B7280] mb-4">
                        {phase.subtitle}
                      </p>

                      {/* Arrow CTA */}
                      <div className="flex items-center text-[#0077B6] font-medium text-sm group-hover:gap-2 gap-0 transition-all">
                        <span>Explore</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </Link>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* Quick Links Section */}
      <motion.section
        className="py-16 px-6 bg-[#003B5C] text-white"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-6xl mx-auto">
          <motion.div className="text-center mb-12" variants={itemVariants}>
            <h2 className="text-3xl font-bold mb-3">
              Essential Resources
            </h2>
            <p className="text-[#00B4D8] text-lg">
              Quick access to key tools for your champion journey
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {/* Stakeholder Mapper */}
            <motion.div variants={itemVariants}>
              <Link to="/champion/stakeholder-mapper">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-white/10 backdrop-blur-sm rounded-lg p-8 hover:bg-white/15 transition-colors border border-white/20 cursor-pointer h-full"
                >
                  <div className="w-12 h-12 bg-[#00B4D8]/20 rounded-lg flex items-center justify-center mb-4">
                    <Users className="w-6 h-6 text-[#00B4D8]" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">
                    Stakeholder Mapper
                  </h3>
                  <p className="text-[#E8F4F8] text-sm mb-4">
                    Map decision makers, influencers, and champions across your organization
                  </p>
                  <div className="flex items-center text-[#00B4D8] text-sm font-medium">
                    <span>Get Started</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </div>
                </motion.div>
              </Link>
            </motion.div>

            {/* Value Prop Playbook */}
            <motion.div variants={itemVariants}>
              <Link to="/?persona=supply-chain">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-white/10 backdrop-blur-sm rounded-lg p-8 hover:bg-white/15 transition-colors border border-white/20 cursor-pointer h-full"
                >
                  <div className="w-12 h-12 bg-[#00B4D8]/20 rounded-lg flex items-center justify-center mb-4">
                    <FileText className="w-6 h-6 text-[#00B4D8]" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">
                    Value Prop Hub
                  </h3>
                  <p className="text-[#E8F4F8] text-sm mb-4">
                    Persona-specific value propositions tailored for every stakeholder group
                  </p>
                  <div className="flex items-center text-[#00B4D8] text-sm font-medium">
                    <span>Explore Value Props</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </div>
                </motion.div>
              </Link>
            </motion.div>

            {/* Assessment Tool */}
            <motion.div variants={itemVariants}>
              <Link to="/assessment">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-white/10 backdrop-blur-sm rounded-lg p-8 hover:bg-white/15 transition-colors border border-white/20 cursor-pointer h-full"
                >
                  <div className="w-12 h-12 bg-[#00B4D8]/20 rounded-lg flex items-center justify-center mb-4">
                    <Map className="w-6 h-6 text-[#00B4D8]" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">
                    Maturity Assessment
                  </h3>
                  <p className="text-[#E8F4F8] text-sm mb-4">
                    Benchmark your current supply chain maturity against industry leaders
                  </p>
                  <div className="flex items-center text-[#00B4D8] text-sm font-medium">
                    <span>Start Assessment</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        className="py-16 px-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.div variants={containerVariants} initial="hidden" animate="visible">
            <motion.h2
              className="text-3xl font-bold text-[#003B5C] mb-4"
              variants={itemVariants}
            >
              Ready to Start Your Journey?
            </motion.h2>
            <motion.p
              className="text-[#6B7280] text-lg mb-8"
              variants={itemVariants}
            >
              Begin with the Discovery & Assessment phase to understand your current state 
              and identify your greatest opportunities for impact.
            </motion.p>
            <motion.div variants={itemVariants}>
              <Link
                to={`/champion/journey?phase=discovery`}
                className="inline-flex items-center gap-2 px-8 py-3 bg-[#0077B6] hover:bg-[#005a8e] text-white font-bold rounded-lg transition-colors"
              >
                <span>Start with Discovery</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}
