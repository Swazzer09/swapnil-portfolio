import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FileText,
  Database,
  BrainCircuit,
  Users,
  Cpu,
  CheckCircle2
} from 'lucide-react';

const skillCategories = [
  {
    id: 'ba',
    title: 'Business Analysis & Requirements',
    icon: FileText,
    accent: 'electricBlue',
    skills: [
      { name: 'Requirement Elicitation', level: 96, detail: 'Stakeholder Interviews & Workshops' },
      { name: 'BRD / FRD Drafting', level: 95, detail: 'Business & Functional Specifications' },
      { name: 'Gap Analysis & Process Mapping', level: 92, detail: 'Use Cases & Structural Proposals' },
      { name: 'UAT Coordination', level: 94, detail: 'End-to-End Test Scenarios & Sign-offs' },
      { name: 'Vendor Analysis', level: 90, detail: 'Build/Buy Structural Proposals' },
      { name: 'Scope Definition', level: 92, detail: 'Committee Packs & Risk Mitigation' }
    ]
  },
  {
    id: 'agile',
    title: 'Agile Methodology & Management',
    icon: Users,
    accent: 'vibrantOrange',
    skills: [
      { name: 'Agile & Scrum Facilitation', level: 95, detail: 'Daily Standups, Sprint Planning, Retrospectives' },
      { name: 'Product Backlog Management', level: 94, detail: 'JIRA & Confluence Workflows' },
      { name: 'Stakeholder Communication', level: 92, detail: 'RMs, Program Managers, Working Groups' },
      { name: 'Defect Resolution', level: 90, detail: 'JIRA Bug Tracking & SLA Improvement' },
      { name: 'Prioritization & Velocity', level: 92, detail: 'Sprint Momentum & Predictability' },
      { name: 'Design Thinking', level: 88, detail: 'User-Centric Analytical Solutions' }
    ]
  },
  {
    id: 'data',
    title: 'Data Analytics & Power BI',
    icon: Database,
    accent: 'emerald',
    skills: [
      { name: 'Power BI Dashboarding', level: 95, detail: 'Waterfall, Gauge, Slicers, Matrix Blocks' },
      { name: 'SQL Querying & Cleaning', level: 94, detail: 'Targeted Filtering & Data Integrity' },
      { name: 'Tableau', level: 88, detail: 'Data Visualization & Executive Dashboards' },
      { name: 'Advanced Excel', level: 92, detail: 'Milestone Tracking & Executive Summaries' },
      { name: 'DAX & Data Modeling', level: 90, detail: 'Resource Allocation & KPI Metrics' },
      { name: 'Data Mapping', level: 92, detail: 'System Data Mapping & Flowcharts' }
    ]
  },
  {
    id: 'ai',
    title: 'AI Agents & Prompt Engineering',
    icon: BrainCircuit,
    accent: 'purple',
    skills: [
      { name: 'AI Agent Development', level: 92, detail: 'Error Resolution Agent, HL7 Email Agent' },
      { name: 'Prompt Engineering', level: 94, detail: 'Automated Project Kickoff Templates' },
      { name: 'Gen AI Workflows', level: 90, detail: 'Process Automation & Consistency' },
      { name: 'Healthcare HL7 Standards', level: 90, detail: 'Clinical Data Interoperability' },
      { name: 'Documentation & SOPs', level: 95, detail: 'Standard Operating Procedure Files' },
      { name: 'Git & Version Control', level: 88, detail: 'Code Repository Management' }
    ]
  },
  {
    id: 'connectivity',
    title: 'Healthcare Connectivity & Integration',
    icon: Cpu,
    accent: 'electricBlue',
    skills: [
      { name: 'HL7 Interface Delivery', level: 95, detail: '1200+ Healthcare Interfaces Delivered' },
      { name: 'EMR System Integration', level: 92, detail: 'Hospital, Laboratory & Ambulatory Environments' },
      { name: 'REST APIs', level: 90, detail: 'System Interface Design & Integration' },
      { name: 'VPN & SFTP', level: 88, detail: 'Secure Connectivity & File Exchange' },
      { name: 'TCP/IP', level: 88, detail: 'Network Connectivity Fundamentals' },
      { name: 'Revenue Cycle Management', level: 86, detail: 'US Payer / Provider Context' }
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
            <span>CORE COMPETENCIES</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Skills & <span className="gradient-text-blue-orange">Capabilities</span>
          </h2>

          <p className="text-slate-400 text-base sm:text-lg">
            A comprehensive set of business analysis methodologies, data visualization platforms, SQL data engines, and AI Agent workflows.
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
                    <span className="text-xs text-slate-400 font-mono">Senior Level Proficiency</span>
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
