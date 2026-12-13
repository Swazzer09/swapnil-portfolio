import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  Layers,
  Sparkles,
  Database,
  Brain,
  Stethoscope,
  Code2,
  X,
  CheckCircle,
  ArrowRight,
  Bot,
  BarChart3,
  FileText
} from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'AI Agent Suite & Prompt Engineering Automation',
    category: 'AI & Gen AI',
    categoryKey: 'ai',
    description: 'Created 2 specialized AI Agents (Error Resolution Agent & HL7 Business Email Agent) and AI-powered prompt templates to semi-automate project kickoff communications.',
    longDescription: 'Engineered custom AI Agents and structured prompt templates to streamline technical workflow communications. The Error Resolution Agent assists in rapid defect triage, while the HL7 Business Email Agent semi-automates project kickoff email generation, improving communication consistency and significantly reducing manual effort.',
    tech: ['AI Agents', 'Gen AI', 'Prompt Engineering', 'Python', 'HL7 Standards'],
    metrics: ['2 AI Agents Built', 'High Effort Reduction', '100% Consistent Emails'],
    accent: 'from-purple-600 to-electricBlue',
    borderColor: 'group-hover:border-purple-500/60'
  },
  {
    id: 2,
    title: 'Sales Analysis & Healthcare Data Billing Dashboard',
    category: 'Data Analytics & Power BI',
    categoryKey: 'analytics',
    description: 'Interactive Power BI analytics suite with design thinking visualizations (Waterfall, Gauge, Slicers, Trend Analysis, Matrix) backed by targeted SQL data cleaning algorithms.',
    longDescription: 'Developed customized analytical reporting platforms and interactive Power BI dashboard models. Applied SQL-based data cleaning and targeted filtering algorithms on extensive, multi-layered data arrays to secure end-to-end data integrity and verify the reliability of underlying leadership insights.',
    tech: ['Power BI', 'SQL', 'Tableau', 'Advanced Excel', 'DAX', 'Data Cleaning'],
    metrics: ['SQL Data Integrity', 'Interactive Visuals', 'Resource Allocation'],
    accent: 'from-vibrantOrange to-amber-500',
    borderColor: 'group-hover:border-vibrantOrange/60'
  },
  {
    id: 3,
    title: 'Healthcare Interoperability & HL7 System Mapping',
    category: 'Healthcare Tech & HL7',
    categoryKey: 'healthcare',
    description: 'Process integration, system data mapping, and Standard Operating Procedure (SOP) documentation advancing healthcare interoperability on HL7 platforms.',
    longDescription: 'Assisted in requirement gathering, process integration, and system data mapping to advance healthcare interoperability across standard platforms utilizing HL7 standards. Documented comprehensive Standard Operating Procedures (SOPs), functional spec files, and system flow charts while leading UAT bug detection.',
    tech: ['HL7 Standards', 'Data Mapping', 'SOP Files', 'UAT Coordination', 'System Flowcharts'],
    metrics: ['Healthcare Interoperability', 'Award-Winning UAT', 'Comprehensive SOPs'],
    accent: 'from-emerald-500 to-electricBlue',
    borderColor: 'group-hover:border-emerald-400/60'
  },
  {
    id: 4,
    title: 'Vendor Product Analysis & Structural Proposals',
    category: 'Business Analysis',
    categoryKey: 'ba',
    description: 'Objective structural proposals steering critical build/buy decisions, core system integration architecture, and committee pack deliverables at CitiusTech.',
    longDescription: 'Analyzed vendor products and authored objective structural proposals to steer critical build/buy decisions for core system enhancements. Prepared detailed committee packs and delivered regular progress reports highlighting overall status, project velocity, risks, dependencies, and mitigation strategies.',
    tech: ['Vendor Analysis', 'BRD / FRD', 'Build/Buy Strategy', 'Committee Packs', 'JIRA'],
    metrics: ['Build/Buy Proposals', 'Steering Committee Packs', 'Risk Mitigation'],
    accent: 'from-blue-600 to-electricBlue',
    borderColor: 'group-hover:border-electricBlue/60'
  },
  {
    id: 5,
    title: 'Scoping Optimizer Agent',
    category: 'AI & Gen AI',
    categoryKey: 'ai',
    description: 'An AI-enabled scoping assistant created to bring more structure, consistency, and speed to early project planning workflows.',
    longDescription: 'Created as part of a three-agent AI toolkit alongside the Error Resolution Agent and HL7 Business Email Agent. The Scoping Optimizer Agent supports project kickoff preparation by organizing inputs, improving prompt-driven consistency, and reducing repetitive manual effort.',
    tech: ['AI Agents', 'Prompt Engineering', 'Project Scoping', 'Business Analysis'],
    metrics: ['3 AI Agents Created', 'Consistent Scoping', 'Reduced Manual Effort'],
    accent: 'from-purple-600 to-vibrantOrange',
    borderColor: 'group-hover:border-purple-500/60'
  }
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(p => p.categoryKey === activeFilter);

  return (
    <section id="projects" className="py-24 bg-darkBg relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-electricBlue/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-vibrantOrange/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-darkSurface border border-darkBorder text-xs font-mono text-electricBlue mb-4">
            <Layers className="w-3.5 h-3.5 text-vibrantOrange" />
            <span>FEATURED PROJECTS & INITIATIVES</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Key Projects & <span className="gradient-text-blue-orange">AI Solutions</span>
          </h2>

          <p className="text-slate-400 text-base sm:text-lg">
            A showcase of AI Agent engineering, Power BI analytical dashboards, SQL data cleaning, and healthcare interoperability initiatives.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center items-center gap-3 mb-12">
          {[
            { label: 'All Projects', key: 'all' },
            { label: 'AI & Gen AI Agents', key: 'ai' },
            { label: 'Analytics & Power BI', key: 'analytics' },
            { label: 'Healthcare & HL7', key: 'healthcare' },
            { label: 'Business Analysis', key: 'ba' }
          ].map(filter => (
            <button
              key={filter.key}
              onClick={() => setActiveFilter(filter.key)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-mono font-medium transition-all duration-300 ${
                activeFilter === filter.key
                  ? 'bg-gradient-to-r from-electricBlue to-vibrantOrange text-black font-bold shadow-glow-blue'
                  : 'bg-darkSurface text-slate-400 hover:text-white border border-darkBorder'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Projects Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                onClick={() => setSelectedProject(project)}
                className={`group cursor-pointer rounded-2xl bg-darkCard/80 border border-darkBorder ${project.borderColor} p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 hover:shadow-card-hover relative overflow-hidden backdrop-blur-xl`}
              >
                {/* Subtle Card Ambient Glow Header */}
                <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${project.accent}`} />

                <div>
                  {/* Category Pill */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-md bg-darkBg text-electricBlue border border-electricBlue/30">
                      {project.category}
                    </span>
                    <Sparkles className="w-4 h-4 text-slate-600 group-hover:text-vibrantOrange transition-colors" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-electricBlue transition-colors">
                    {project.title}
                  </h3>

                  {/* Short Description */}
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Highlights / Metrics Pills */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.metrics.map((metric, i) => (
                      <span key={i} className="text-[11px] font-mono px-2 py-0.5 rounded bg-darkBg text-emerald-400 border border-emerald-500/20">
                        ⚡ {metric}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-darkBorder/60 mb-4">
                    {project.tech.map((t, idx) => (
                      <span key={idx} className="text-[10px] font-mono px-2 py-0.5 rounded bg-darkSurface text-slate-300 border border-darkBorder">
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* View Details Link */}
                  <div className="flex items-center gap-1 text-xs font-mono font-semibold text-electricBlue group-hover:text-vibrantOrange transition-colors">
                    <span>View Project Details</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Project Detail Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-darkSurface border border-darkBorder rounded-2xl max-w-2xl w-full p-6 sm:p-8 relative shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
              >
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 p-2 rounded-xl bg-darkCard text-slate-400 hover:text-white border border-darkBorder"
                >
                  <X className="w-5 h-5" />
                </button>

                <span className="text-xs font-mono font-semibold px-3 py-1 rounded bg-electricBlue/20 text-electricBlue border border-electricBlue/40 mb-3 inline-block">
                  {selectedProject.category}
                </span>

                <h3 className="text-2xl font-bold text-white mb-4">{selectedProject.title}</h3>

                <p className="text-slate-300 text-sm leading-relaxed mb-6">
                  {selectedProject.longDescription}
                </p>

                {/* Key Achievements */}
                <div className="mb-6 bg-darkBg p-4 rounded-xl border border-darkBorder">
                  <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-3">Key Highlights & Metrics</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {selectedProject.metrics.map((m, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs font-mono text-emerald-400 font-bold">
                        <CheckCircle className="w-4 h-4 shrink-0 text-emerald-400" />
                        <span>{m}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technologies */}
                <div className="mb-8">
                  <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-3">Technologies & Methodology</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((t, i) => (
                      <span key={i} className="text-xs font-mono px-3 py-1 rounded-md bg-darkCard text-slate-200 border border-darkBorder">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4 pt-4 border-t border-darkBorder">
                  <a
                    href="#contact"
                    onClick={() => setSelectedProject(null)}
                    className="px-6 py-2.5 rounded-full bg-gradient-to-r from-electricBlue to-vibrantOrange text-black font-bold text-sm inline-flex items-center gap-2 shadow-glow-blue"
                  >
                    <span>Discuss Requirements & Strategy</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
