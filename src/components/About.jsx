import React from 'react';
import { motion } from 'framer-motion';
import {
  Code,
  BarChart3,
  Database,
  Brain,
  Stethoscope,
  Terminal,
  Zap,
  CheckCircle,
  Award,
  Layers
} from 'lucide-react';

const domainCards = [
  {
    title: 'Software Engineering',
    icon: Code,
    color: 'text-electricBlue',
    bgGlow: 'hover:border-electricBlue/50',
    description: 'Architecting robust microservices, scalable RESTful APIs, and resilient enterprise applications built for long-term maintainability.'
  },
  {
    title: 'Data Analytics & Power BI',
    icon: BarChart3,
    color: 'text-vibrantOrange',
    bgGlow: 'hover:border-vibrantOrange/50',
    description: 'Translating massive dataset complexity into actionable business intelligence dashboards, DAX formulas, and clear visual narratives.'
  },
  {
    title: 'SQL & Database Performance',
    icon: Database,
    color: 'text-electricBlue',
    bgGlow: 'hover:border-electricBlue/50',
    description: 'Expert query optimization, schema indexing, complex aggregations, and high-volume relational database modeling.'
  },
  {
    title: 'AI / GenAI Integration',
    icon: Brain,
    color: 'text-purple-400',
    bgGlow: 'hover:border-purple-500/50',
    description: 'Leveraging LLMs, RAG architecture, vector search, and intelligent automation pipelines to solve modern software challenges.'
  },
  {
    title: 'Python Ecosystem',
    icon: Terminal,
    color: 'text-amber-400',
    bgGlow: 'hover:border-amber-400/50',
    description: 'Building automated data pipelines, scripting enterprise workflows, data manipulation (Pandas/NumPy), and backend web frameworks.'
  },
  {
    title: 'Healthcare Technology',
    icon: Stethoscope,
    color: 'text-emerald-400',
    bgGlow: 'hover:border-emerald-400/50',
    description: 'Engineering HIPAA-compliant data integrations, clinical reporting workflows, EHR data analytics, and operational metrics.'
  }
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-darkBg relative overflow-hidden">
      {/* Subtle section glow divider */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-electricBlue/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-darkSurface border border-darkBorder text-xs font-mono text-electricBlue mb-4"
          >
            <Zap className="w-3.5 h-3.5 text-vibrantOrange" />
            <span>ABOUT ME</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4"
          >
            Engineering <span className="gradient-text-blue-orange">High-Performance</span> Solutions
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-400 text-base sm:text-lg"
          >
            A Senior Software Engineer dedicated to writing clean code, solving complex data architecture problems, and driving measurable business impact.
          </motion.p>
        </div>

        {/* 2-Column Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          
          {/* Left Column: Narrative Bio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="bg-darkSurface/60 border border-darkBorder p-8 rounded-2xl backdrop-blur-xl relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-electricBlue/5 rounded-bl-full pointer-events-none" />

              <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                <span className="w-2 h-7 bg-electricBlue rounded-full inline-block" />
                Senior Software Engineer & Data Specialist
              </h3>

              <p className="text-slate-300 leading-relaxed mb-4">
                With extensive experience across full-lifecycle software development, I specialize in bridging backend engineering with advanced data analytics and GenAI technologies. My work centers on taking complex, fragmented data ecosystems and transforming them into streamlined, high-throughput systems.
              </p>

              <p className="text-slate-300 leading-relaxed mb-6">
                Having engineered solutions in high-stakes domains such as Healthcare Technology, enterprise reporting, and automated workflow pipelines, I understand the paramount importance of data integrity, query optimization, security, and intuitive design.
              </p>

              {/* Core Philosophy Bullets */}
              <div className="space-y-3 pt-4 border-t border-darkBorder/60">
                {[
                  'Clean, maintainable, self-documenting code standard',
                  'Deep expertise in SQL indexing, execution plans, and data modeling',
                  'Integrating GenAI & AI tooling into pragmatic product workflows',
                  'Cross-functional leadership, mentoring engineers & architecture planning'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-sm text-slate-200 font-medium">
                    <CheckCircle className="w-4 h-4 text-electricBlue shrink-0 mt-1" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: 6 Core Competency Cards Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {domainCards.map((domain, index) => {
              const Icon = domain.icon;
              return (
                <motion.div
                  key={index}
                  whileHover={{ y: -5, scale: 1.02 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className={`p-5 rounded-2xl bg-darkCard/80 border border-darkBorder ${domain.bgGlow} transition-all duration-300 shadow-lg`}
                >
                  <div className={`p-3 rounded-xl bg-darkBg w-fit mb-3 border border-darkBorder ${domain.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-bold text-white mb-2">{domain.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{domain.description}</p>
                </motion.div>
              );
            })}
          </motion.div>

        </div>

      </div>
    </section>
  );
}
