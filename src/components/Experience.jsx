import React from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  Calendar,
  MapPin,
  CheckCircle2,
  ChevronRight,
  Award
} from 'lucide-react';

const experiences = [
  {
    role: 'Lead Engineer - 1 (Project Engineer)',
    company: 'CitiusTech',
    period: '10/2026 – Present',
    location: 'Mumbai / Hybrid',
    badge: 'Current Lead Role',
    accentColor: 'border-l-electricBlue',
    iconBg: 'bg-electricBlue/20 text-electricBlue',
    description: 'Leading end-to-end business analysis, delivery governance, UAT coordination, stakeholder engagement, and Agile practices for client-facing healthcare initiatives.',
    highlights: [
      'Elicits, documents, and validates complex business requirements, translating needs into functional specifications, user stories, acceptance criteria, and detailed BRDs.',
      'Drives delivery coordination across business and technical teams, aligning objectives, implementation, risks, dependencies, and milestones.',
      'Prepares committee packs and reports delivery status, sprint velocity, risks, dependencies, and mitigation strategies to project and steering teams.',
      'Evaluates vendor solutions and technical proposals to support informed build-versus-buy decisions and integration architecture.'
    ],
    skills: ['Project Governance', 'Stakeholder Management', 'Risk Management', 'Scope Change', 'UAT', 'Agile Delivery']
  },
  {
    role: 'Senior Software Engineer',
    company: 'CitiusTech',
    period: '10/2024 – Present',
    location: 'Mumbai / Hybrid',
    badge: 'Current Senior Role',
    accentColor: 'border-l-electricBlue',
    iconBg: 'bg-electricBlue/20 text-electricBlue',
    description: 'Leading requirements elicitation, vendor build/buy structural proposals, UAT coordination, and steering committee reporting for enterprise systems.',
    highlights: [
      'Elicited, documented, and validated complex business requirements from Relationship Managers (RMs) and front-office stakeholders into user stories, acceptance criteria, and comprehensive BRDs.',
      'Analyzed vendor products and authored objective structural proposals to steer critical build/buy decisions for core system enhancements.',
      'Designed end-to-end test scenarios and coordinated comprehensive UAT activities with baseline users for functional sign-off prior to deployment.',
      'Prepared detailed committee packs and delivered progress reports to Project Managers, working groups, and steering committees highlighting velocity, risks, and mitigation strategies.',
      'Facilitated core Scrum ceremonies (daily stand-ups, sprint planning, reviews, retrospectives) while coaching team members on JIRA, Confluence, and Agile best practices.'
    ],
    skills: ['Requirements Elicitation', 'BRD / FRD', 'Vendor Analysis', 'UAT Coordination', 'Committee Packs', 'Scrum & JIRA']
  },
  {
    role: 'Software Engineer',
    company: 'CitiusTech',
    period: '10/2022 – 10/2024',
    location: 'Mumbai / Hybrid',
    badge: '2 Years',
    accentColor: 'border-l-vibrantOrange',
    iconBg: 'bg-vibrantOrange/20 text-vibrantOrange',
    description: 'Gathered functional requirements, built interactive Power BI dashboards, applied SQL data cleaning, and managed JIRA backlog refinement.',
    highlights: [
      'Gathered functional requirements through structured stakeholder interviews & workshops, translating client needs into prioritized product backlog items in JIRA.',
      'Designed highly interactive Power BI dashboards applying design thinking across complex visualizations (Waterfall, Gauge, Slicers, Trend Analysis, Matrix) for resource allocation.',
      'Applied SQL-based data cleaning and targeted filtering algorithms on extensive, multi-layered data arrays to secure data integrity and leadership insights.',
      'Tracked, managed, and resolved defects via JIRA workflows, actively driving down time-to-resolution for critical software bugs.',
      'Operated as a self-starter fulfilling analytical and project coordination mandates under high-pressure conditions and tight delivery timelines.'
    ],
    skills: ['Power BI', 'SQL Data Cleaning', 'Product Backlog', 'JIRA Workflows', 'Design Thinking', 'DAX']
  },
  {
    role: 'Trainee Software Engineer',
    company: 'CitiusTech',
    period: '09/2021 – 10/2022',
    location: 'Mumbai / On-site',
    badge: '1 Year 2 Months',
    accentColor: 'border-l-purple-500',
    iconBg: 'bg-purple-500/20 text-purple-400',
    description: 'Advanced healthcare interoperability using HL7 standards, authored system SOPs, and supported UAT data validation.',
    highlights: [
      'Assisted in requirement gathering, process integration, and system data mapping to advance healthcare interoperability across standard platforms using HL7 standards.',
      'Documented comprehensive Standard Operating Procedures (SOPs), functional spec files, and system flow charts to preserve operational consistency.',
      'Supported UAT planning and data validation activities, proactively intercepting system anomalies early and earning internal corporate recognition for bug detection.',
      'Utilized MS Excel and Power BI to continuously monitor major project milestones and compile executive progress summaries for management.'
    ],
    skills: ['HL7 Standards', 'Healthcare Interoperability', 'Data Mapping', 'SOP Files', 'UAT Data Validation', 'Excel & Power BI']
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-darkBg relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-electricBlue/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-darkSurface border border-darkBorder text-xs font-mono text-electricBlue mb-4">
            <Briefcase className="w-3.5 h-3.5 text-electricBlue" />
            <span>CAREER JOURNEY</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Professional <span className="gradient-text-blue-orange">Experience</span>
          </h2>

          <p className="text-slate-400 text-base sm:text-lg">
            5+ years of progressive growth at CitiusTech bridging business stakeholders with technical delivery teams across US Healthcare IT and Agile workflows.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Timeline Bar */}
          <div className="absolute top-4 bottom-4 left-4 sm:left-1/2 -translate-x-1/2 w-[2px] bg-gradient-to-b from-electricBlue via-vibrantOrange to-darkBorder pointer-events-none hidden sm:block" />

          <div className="space-y-12">
            {experiences.map((exp, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.15 }}
                  className="relative flex flex-col sm:flex-row items-center justify-between group"
                >
                  {/* Timeline Center Dot (Desktop) */}
                  <div className="absolute left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-darkBg border-2 border-electricBlue flex items-center justify-center shadow-glow-blue z-20 hidden sm:flex group-hover:scale-125 transition-transform duration-300">
                    <div className="w-2.5 h-2.5 rounded-full bg-vibrantOrange" />
                  </div>

                  {/* Card Element */}
                  <div className={`w-full sm:w-[calc(50%-2.5rem)] ${isEven ? 'sm:mr-auto' : 'sm:ml-auto'}`}>
                    <div className="bg-darkSurface/80 border border-darkBorder rounded-2xl p-6 sm:p-8 backdrop-blur-xl shadow-xl hover:border-electricBlue/40 transition-all duration-300 group-hover:-translate-y-1">
                      
                      {/* Role & Badge */}
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                        <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-md bg-darkCard text-electricBlue border border-electricBlue/30">
                          {exp.badge}
                        </span>
                        <div className="flex items-center gap-1 text-xs font-mono text-slate-400">
                          <Calendar className="w-3.5 h-3.5 text-vibrantOrange" />
                          <span>{exp.period}</span>
                        </div>
                      </div>

                      <h3 className="text-xl font-bold text-white mb-1 group-hover:text-electricBlue transition-colors">
                        {exp.role}
                      </h3>

                      <div className="text-sm font-semibold text-vibrantOrange mb-4 flex items-center gap-2">
                        <span>{exp.company}</span>
                        <span className="text-slate-600">•</span>
                        <span className="text-xs font-normal text-slate-400 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-slate-500" />
                          {exp.location}
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                        {exp.description}
                      </p>

                      {/* Bullet Highlights */}
                      <div className="space-y-2 mb-6 pt-3 border-t border-darkBorder/60">
                        {exp.highlights.map((highlight, hIdx) => (
                          <div key={hIdx} className="flex items-start gap-2.5 text-xs text-slate-300">
                            <ChevronRight className="w-3.5 h-3.5 text-electricBlue shrink-0 mt-0.5" />
                            <span>{highlight}</span>
                          </div>
                        ))}
                      </div>

                      {/* Skills Tags */}
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {exp.skills.map((skill, sIdx) => (
                          <span
                            key={sIdx}
                            className="text-[10px] font-mono px-2 py-0.5 rounded bg-darkBg text-slate-300 border border-darkBorder"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                    </div>
                  </div>

                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
