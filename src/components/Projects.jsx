import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  Github,
  Layers,
  Sparkles,
  Database,
  Brain,
  Stethoscope,
  Code2,
  X,
  CheckCircle,
  ArrowRight
} from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Healthcare Clinical Analytics & Data Pipeline',
    category: 'Healthcare & Analytics',
    categoryKey: 'healthcare',
    description: 'High-throughput enterprise healthcare ETL pipeline processing patient encounter metrics with automated SQL aggregations and HIPAA-compliant data streaming.',
    longDescription: 'Engineered a resilient, scalable healthcare data ingestion pipeline that processes over 50M+ annual patient encounter records across multiple hospital networks. Optimized complex SQL queries to reduce executive reporting generation times from hours to under 3 seconds.',
    tech: ['Python', 'PostgreSQL', 'SQL Server', 'Power BI', 'Docker', 'FHIR'],
    metrics: ['3.5x Faster Queries', '50M+ Records', '99.99% Uptime'],
    demoUrl: '#',
    githubUrl: '#',
    accent: 'from-blue-600 to-electricBlue',
    borderColor: 'group-hover:border-electricBlue/60'
  },
  {
    id: 2,
    title: 'GenAI Enterprise Knowledge RAG Engine',
    category: 'GenAI / AI',
    categoryKey: 'genai',
    description: 'Autonomous Retrieval-Augmented Generation (RAG) system enabling natural language querying over technical documentation and internal SQL databases.',
    longDescription: 'Designed an enterprise-grade AI knowledge search agent using Python, LangChain, and vector embeddings. Features hybrid semantic search, custom prompt engineering, and automated SQL query generation with strict security guardrails.',
    tech: ['Python', 'OpenAI API', 'LangChain', 'Pinecone', 'FastAPI', 'React'],
    metrics: ['85% Support Ticket Reduction', '<850ms Response', '98% Precision'],
    demoUrl: '#',
    githubUrl: '#',
    accent: 'from-purple-600 to-electricBlue',
    borderColor: 'group-hover:border-purple-500/60'
  },
  {
    id: 3,
    title: 'Enterprise Power BI Executive Dashboard Suite',
    category: 'Healthcare & Analytics',
    categoryKey: 'healthcare',
    description: 'Interactive C-suite executive dashboard suite featuring complex DAX calculations, real-time KPI tracking, and automated scheduled SQL refreshes.',
    longDescription: 'Created a suite of high-impact Power BI reporting models powered by complex DAX measures, automated ETL routines, and star-schema relational design. Empowered healthcare executives to make data-driven staffing and financial allocations.',
    tech: ['Power BI', 'DAX', 'SQL Server', 'Data Modeling', 'Azure Data Factory'],
    metrics: ['200+ Active Users', 'Real-Time Sync', 'Zero Downtime'],
    demoUrl: '#',
    githubUrl: '#',
    accent: 'from-vibrantOrange to-amber-500',
    borderColor: 'group-hover:border-vibrantOrange/60'
  },
  {
    id: 4,
    title: 'Distributed Microservice Task Orchestrator',
    category: 'Full Stack',
    categoryKey: 'fullstack',
    description: 'Event-driven backend service architecture managing distributed background jobs, retry strategies, and real-time WebSocket client notifications.',
    longDescription: 'Built a high-performance distributed task execution platform handling asynchronous workflow orchestration, rate limiting, and fault recovery for enterprise backend services.',
    tech: ['Python', 'Node.js', 'Redis', 'RabbitMQ', 'PostgreSQL', 'Docker'],
    metrics: ['100k+ Daily Jobs', '<10ms Latency', 'Fault-Tolerant'],
    demoUrl: '#',
    githubUrl: '#',
    accent: 'from-emerald-500 to-electricBlue',
    borderColor: 'group-hover:border-emerald-400/60'
  },
  {
    id: 5,
    title: 'Intelligent SQL Query Optimizer & Profiler',
    category: 'GenAI / AI',
    categoryKey: 'genai',
    description: 'Developer tool that analyzes SQL execution plans, detects missing indexes, and recommends query refactoring using AI models.',
    longDescription: 'Created an internal engineering tool combining static AST parsing with AI model recommendations to automatically identify slow database queries and suggest optimized indexes and partitioning schemes.',
    tech: ['Python', 'SQL Parser', 'LLM API', 'React', 'Tailwind CSS'],
    metrics: ['40% Query Optimization', 'Instant Index Advice', '100% Automated'],
    demoUrl: '#',
    githubUrl: '#',
    accent: 'from-electricBlue to-vibrantOrange',
    borderColor: 'group-hover:border-electricBlue/60'
  },
  {
    id: 6,
    title: 'Real-Time Telemetry & Alerting Platform',
    category: 'Full Stack',
    categoryKey: 'fullstack',
    description: 'Full-stack infrastructure telemetry tool displaying server metrics, database connection pools, and anomaly detection alerts.',
    longDescription: 'Engineered a unified monitoring dashboard that aggregates backend logs, memory usage, database locking metrics, and throughput graphs into a single glassmorphism UI.',
    tech: ['React', 'Node.js', 'TimescaleDB', 'Tailwind CSS', 'WebSockets'],
    metrics: ['Sub-second Telemetry', 'Custom Alert Rules', 'Zero Overhead'],
    demoUrl: '#',
    githubUrl: '#',
    accent: 'from-blue-500 to-purple-600',
    borderColor: 'group-hover:border-blue-400/60'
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
            <span>FEATURED WORK</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Projects & <span className="gradient-text-blue-orange">Architectures</span>
          </h2>

          <p className="text-slate-400 text-base sm:text-lg">
            A curated showcase of scalable software systems, data engineering pipelines, GenAI applications, and analytical solutions.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center items-center gap-3 mb-12">
          {[
            { label: 'All Projects', key: 'all' },
            { label: 'Full Stack & Engineering', key: 'fullstack' },
            { label: 'GenAI & AI Systems', key: 'genai' },
            { label: 'Healthcare & Analytics', key: 'healthcare' }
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
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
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
                className={`group cursor-pointer rounded-2xl bg-darkCard/80 border border-darkBorder ${project.borderColor} p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 hover:shadow-card-hover relative overflow-hidden backdrop-blur-xl`}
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
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-electricBlue transition-colors line-clamp-2">
                    {project.title}
                  </h3>

                  {/* Short Description */}
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6 line-clamp-3">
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
                    <span>View Architecture Details</span>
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
                  <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-3">Impact & Performance Metrics</h4>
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
                  <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-3">Technologies & Frameworks</h4>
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
                    <span>Discuss Similar Solution</span>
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
