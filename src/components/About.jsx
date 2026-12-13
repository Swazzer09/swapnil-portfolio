import React from 'react';
import { motion } from 'framer-motion';
import {
  FileText,
  BarChart3,
  Database,
  Brain,
  Stethoscope,
  Users,
  Zap,
  CheckCircle,
  Award,
  GraduationCap,
  Sparkles
} from 'lucide-react';

const domainCards = [
  {
    title: 'Business Analysis & BRD/FRD',
    icon: FileText,
    color: 'text-electricBlue',
    bgGlow: 'hover:border-electricBlue/50',
    description: 'Requirement elicitation, drafting functional specification files (FRD), business requirement documents (BRD), user stories, and acceptance criteria.'
  },
  {
    title: 'Power BI & Data Analytics',
    icon: BarChart3,
    color: 'text-vibrantOrange',
    bgGlow: 'hover:border-vibrantOrange/50',
    description: 'Designing interactive Power BI dashboards applying design thinking (Waterfall, Gauge, Trend Analysis, Matrix, Slicers) and Tableau analytics.'
  },
  {
    title: 'SQL Data Integrity & Cleaning',
    icon: Database,
    color: 'text-electricBlue',
    bgGlow: 'hover:border-electricBlue/50',
    description: 'Applying SQL-based data cleaning and targeted filtering algorithms on extensive, multi-layered data arrays to secure leadership insights.'
  },
  {
    title: 'AI Agent & Prompt Engineering',
    icon: Brain,
    color: 'text-purple-400',
    bgGlow: 'hover:border-purple-500/50',
    description: 'Developing custom AI Agents (Error Resolution Agent, HL7 Email Agent) and prompt templates to semi-automate project kickoff workflows.'
  },
  {
    title: 'Healthcare Tech & HL7 Interoperability',
    icon: Stethoscope,
    color: 'text-emerald-400',
    bgGlow: 'hover:border-emerald-400/50',
    description: 'System data mapping, HL7 standards, standard operating procedures (SOPs), and clinical data integration across healthcare platforms.'
  },
  {
    title: 'Agile, Scrum & UAT Coordination',
    icon: Users,
    color: 'text-amber-400',
    bgGlow: 'hover:border-amber-400/50',
    description: 'Facilitating Scrum ceremonies, backlog refinement in JIRA & Confluence, end-to-end UAT scenario design, and committee pack reporting.'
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
            Bridging Business Need & <span className="gradient-text-blue-orange">Technical Execution</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-400 text-base sm:text-lg"
          >
            Lead Engineer with 5+ years of proven impact at CitiusTech in US Healthcare IT, requirements elicitation, data analytics, HL7 delivery, and AI automation.
          </motion.p>
        </div>

        {/* 2-Column Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          
          {/* Left Column: Narrative Bio & Education */}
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
                Lead Engineer - 1 · Senior Software Engineer & Business Analyst
              </h3>

              <p className="text-slate-300 leading-relaxed mb-4">
                Performance-driven professional with 5+ years of experience at **CitiusTech** operating across Agile environments, requirements elicitation, stakeholder management, and data analytics. Skilled in creating BRDs, functional specifications, product backlog management, Scrum ceremonies, UAT coordination, vendor analysis, and Power BI dashboards.
              </p>

              <p className="text-slate-300 leading-relaxed mb-6">
                Proven ability to bridge business and technical teams to deliver scalable, data-driven solutions in high-stakes healthcare and enterprise environments.
              </p>

              {/* Award Callout Badge */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-vibrantOrange/15 to-amber-500/10 border border-vibrantOrange/40 mb-6 flex items-start gap-3">
                <Award className="w-6 h-6 text-vibrantOrange shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-sm text-white">CitiusTech "Extra Mile" Award Winner</div>
                  <div className="text-xs text-slate-300">Recognized for going above and beyond; commended by clients for completing complex projects ahead of schedule.</div>
                </div>
              </div>

              {/* Core Philosophy Bullets */}
              <div className="space-y-3 pt-4 border-t border-darkBorder/60">
                {[
                  'Eliciting & validating complex business requirements from RMs and front-office stakeholders',
                  'Creating BRDs, FRDs, user stories, acceptance criteria, and SOP documentation',
                  'Designing interactive Power BI dashboards (DAX, Gauge, Matrix, Waterfall, Trend Analysis)',
                  'Building AI Agents (Error Resolution & HL7 Email Agents) and prompt templates',
                  'Delivering 1200+ HL7 interfaces across hospital, laboratory, and ambulatory environments',
                  'Supporting connectivity and integration through VPN, SFTP, TCP/IP, EMR systems, and REST APIs',
                  'Facilitating Scrum ceremonies (Sprint Planning, Standups, Retrospectives, JIRA/Confluence)'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-sm text-slate-200 font-medium">
                    <CheckCircle className="w-4 h-4 text-electricBlue shrink-0 mt-1" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Education & Certifications Card */}
            <div className="bg-darkSurface/60 border border-darkBorder p-8 rounded-2xl backdrop-blur-xl">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-electricBlue" />
                <span>Education & Certifications</span>
              </h3>

              <div className="space-y-4">
                <div className="pb-4 border-b border-darkBorder/60">
                  <div className="text-sm font-bold text-white">Bachelor's Degree – Electronics</div>
                  <div className="text-xs font-mono text-electricBlue">Vidyalankar Institute of Technology (2017 – 2020) | GPA: 6.73</div>
                </div>

                <div className="pb-4 border-b border-darkBorder/60">
                  <div className="text-sm font-bold text-white">Diploma – Electronics & Telecommunication</div>
                  <div className="text-xs font-mono text-vibrantOrange">Vidyalankar Polytechnic (2014 – 2017) | 74%</div>
                </div>

                <div className="pb-4 border-b border-darkBorder/60">
                  <div className="text-sm font-bold text-white">SSC</div>
                  <div className="text-xs font-mono text-electricBlue">Arvind High School (2009 – 2014) | 76.80%</div>
                </div>

                <div className="pt-2">
                  <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Professional Certifications</div>
                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs font-mono px-3 py-1.5 rounded-lg bg-darkCard text-emerald-400 border border-emerald-500/30">
                      🏆 Google Data Analytics Professional Certificate
                    </span>
                    <span className="text-xs font-mono px-3 py-1.5 rounded-lg bg-darkCard text-purple-400 border border-purple-500/30">
                      📊 Deloitte Australia – Data Analytics Job Simulation
                    </span>
                  </div>
                </div>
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
