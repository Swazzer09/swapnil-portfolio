import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Database,
  BrainCircuit,
  Stethoscope,
  Cloud,
  Cpu,
  Layers,
  Sparkles,
  CheckCircle2
} from 'lucide-react';

const skillCategories = [
  {
    id: 'engineering',
    title: 'Software Engineering',
    icon: Code2,
    accent: 'electricBlue',
    skills: [
      { name: 'Python', level: 95, detail: 'FastAPI, Django, Scripting' },
      { name: 'System Architecture', level: 90, detail: 'Microservices, Event-Driven' },
      { name: 'Node.js / Express', level: 88, detail: 'REST APIs, Async I/O' },
      { name: 'Java / C#', level: 85, detail: 'OOP, Enterprise Services' },
      { name: 'API Design & Integration', level: 92, detail: 'Swagger/OpenAPI, GraphQL' },
      { name: 'Clean Code & Testing', level: 90, detail: 'TDD, PyTest, Design Patterns' }
    ]
  },
  {
    id: 'data',
    title: 'Data & SQL Analytics',
    icon: Database,
    accent: 'vibrantOrange',
    skills: [
      { name: 'SQL & Database Optimization', level: 96, detail: 'Execution Plans, Indexing, Partitioning' },
      { name: 'Power BI & DAX', level: 92, detail: 'Complex Measures, Data Models' },
      { name: 'PostgreSQL & SQL Server', level: 94, detail: 'Stored Procedures, Triggers' },
      { name: 'ETL Pipeline Engineering', level: 90, detail: 'Data Ingestion, Transformation' },
      { name: 'Data Warehousing', level: 88, detail: 'Star Schema, Snowflake / Redshift' },
      { name: 'Python Data Stack', level: 92, detail: 'Pandas, NumPy, Polars' }
    ]
  },
  {
    id: 'ai',
    title: 'AI & GenAI Integration',
    icon: BrainCircuit,
    accent: 'purple',
    skills: [
      { name: 'LLM & GenAI Pipelines', level: 88, detail: 'OpenAI API, Claude API, Ollama' },
      { name: 'RAG Architecture', level: 90, detail: 'Retrieval Augmented Generation' },
      { name: 'Vector Databases', level: 85, detail: 'Pinecone, ChromaDB, PGVector' },
      { name: 'LangChain & LlamaIndex', level: 88, detail: 'Agentic Workflows & Tool Use' },
      { name: 'Prompt Engineering', level: 92, detail: 'System Prompting, Few-Shot' },
      { name: 'Workflow Automation', level: 90, detail: 'AI-assisted Data Classification' }
    ]
  },
  {
    id: 'healthcare',
    title: 'Healthcare Tech & Enterprise',
    icon: Stethoscope,
    accent: 'emerald',
    skills: [
      { name: 'Healthcare Data Systems', level: 92, detail: 'Clinical Aggregations, Analytics' },
      { name: 'HL7 & FHIR Standards', level: 86, detail: 'Interoperability Pipelines' },
      { name: 'HIPAA & Security Compliance', level: 90, detail: 'Data Encryption, Audit Logs' },
      { name: 'EHR Data Processing', level: 88, detail: 'Patient Record Matching' },
      { name: 'Performance Metrics', level: 94, detail: 'System Latency & Uptime Tracking' }
    ]
  }
];

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredCategories = selectedCategory === 'all'
    ? skillCategories
    : skillCategories.filter(cat => cat.id === selectedCategory);

  return (
    <section id="skills" className="py-24 bg-darkBg relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-0 w-[450px] h-[450px] bg-electricBlue/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[450px] h-[450px] bg-vibrantOrange/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-darkSurface border border-darkBorder text-xs font-mono text-electricBlue mb-4">
            <Cpu className="w-3.5 h-3.5 text-electricBlue" />
            <span>TECHNICAL PROFICIENCY</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Skills & <span className="gradient-text-blue-orange">Capabilities</span>
          </h2>

          <p className="text-slate-400 text-base sm:text-lg">
            A comprehensive set of tools, frameworks, data engines, and architectural methodologies honed across years of production engineering.
          </p>
        </div>

        {/* Filter Tab Buttons */}
        <div className="flex flex-wrap justify-center items-center gap-2.5 mb-14">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-mono font-medium transition-all duration-300 ${
              selectedCategory === 'all'
                ? 'bg-gradient-to-r from-electricBlue to-vibrantOrange text-black font-bold shadow-glow-blue'
                : 'bg-darkSurface text-slate-400 hover:text-white border border-darkBorder'
            }`}
          >
            All Disciplines
          </button>

          {skillCategories.map((cat) => {
            const Icon = cat.icon;
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-mono font-medium transition-all duration-300 ${
                  isActive
                    ? 'bg-electricBlue/20 text-electricBlue border border-electricBlue/50 shadow-glow-blue'
                    : 'bg-darkSurface text-slate-400 hover:text-white border border-darkBorder'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredCategories.map((category, catIdx) => {
            const CategoryIcon = category.icon;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: catIdx * 0.1 }}
                className="bg-darkSurface/70 border border-darkBorder rounded-2xl p-6 sm:p-8 backdrop-blur-xl relative group hover:border-electricBlue/40 transition-all duration-300"
              >
                {/* Category Header */}
                <div className="flex items-center gap-4 mb-6 pb-4 border-b border-darkBorder/60">
                  <div className="p-3 rounded-xl bg-darkCard border border-darkBorder text-electricBlue group-hover:text-vibrantOrange transition-colors">
                    <CategoryIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{category.title}</h3>
                    <span className="text-xs text-slate-400 font-mono">Senior-Level Expertise</span>
                  </div>
                </div>

                {/* Skill List with Progress Bar & Detail Pill */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {category.skills.map((skill, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-darkCard/80 border border-darkBorder/60 hover:border-slate-700 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-semibold text-sm text-slate-100 flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-electricBlue" />
                          {skill.name}
                        </span>
                        <span className="text-xs font-mono text-vibrantOrange font-bold">{skill.level}%</span>
                      </div>

                      {/* Animated Progress Bar */}
                      <div className="w-full h-1.5 bg-darkBg rounded-full overflow-hidden mb-2">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.2 + idx * 0.05 }}
                          className="h-full bg-gradient-to-r from-electricBlue to-vibrantOrange rounded-full"
                        />
                      </div>

                      <span className="text-[11px] font-mono text-slate-400 block truncate">
                        {skill.detail}
                      </span>
                    </div>
                  ))}
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
