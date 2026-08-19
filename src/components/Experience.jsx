import React from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  Calendar,
  MapPin,
  CheckCircle2,
  TrendingUp,
  Award,
  ChevronRight
} from 'lucide-react';

const experiences = [
  {
    role: 'Senior Software Engineer',
    company: 'Enterprise Health & Tech Solutions',
    period: '2022 - Present',
    location: 'Remote / Hybrid',
    badge: 'Current Role',
    accentColor: 'border-l-electricBlue',
    iconBg: 'bg-electricBlue/20 text-electricBlue',
    description: 'Leading backend system design, database query optimization, and data integration pipelines across healthcare and enterprise analytics platforms.',
    highlights: [
      'Architected high-throughput clinical data pipelines processing over 50M+ annual patient records with HIPAA compliance.',
      'Reduced database query response latencies by up to 70% through deep SQL execution plan profiling, partitioning, and indexing strategies.',
      'Pioneered internal GenAI & RAG workflows using Python and vector search to automate document intelligence and query resolution.',
      'Developed interactive C-suite Power BI dashboards powered by complex DAX measures and automated SQL ETL pipelines.'
    ],
    skills: ['Python', 'SQL Optimization', 'Power BI', 'GenAI', 'Healthcare Tech', 'System Design']
  },
  {
    role: 'Software Engineer - Data & Systems',
    company: 'DataMetrics Technologies',
    period: '2019 - 2022',
    location: 'On-site',
    badge: '3 Years',
    accentColor: 'border-l-vibrantOrange',
    iconBg: 'bg-vibrantOrange/20 text-vibrantOrange',
    description: 'Engineered core RESTful backend microservices, SQL relational schemas, and analytical data marts.',
    highlights: [
      'Built automated data ingestion pipelines handling multi-source relational databases and legacy file formats.',
      'Optimized SQL Server stored procedures and views, delivering a 3x speedup for end-of-month financial reporting.',
      'Collaborated closely with cross-functional product managers and data analysts to deliver customized BI reporting solutions.'
    ],
    skills: ['SQL Server', 'Python', 'ETL Pipelines', 'Data Analytics', 'REST APIs', 'PostgreSQL']
  },
  {
    role: 'Software Engineer',
    company: 'Innovate Tech Solutions',
    period: '2017 - 2019',
    location: 'On-site',
    badge: '2 Years',
    accentColor: 'border-l-purple-500',
    iconBg: 'bg-purple-500/20 text-purple-400',
    description: 'Developed web applications, database schemas, and unit testing automation suites for client projects.',
    highlights: [
      'Developed modular full-stack application features using modern JavaScript frameworks and Python backends.',
      'Implemented automated unit and integration tests using PyTest, achieving over 90% code coverage.',
      'Participated in agile sprints, code reviews, and system documentation.'
    ],
    skills: ['Python', 'JavaScript', 'SQL', 'Git', 'Agile Methodology']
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
            <span>CAREER PATH</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Professional <span className="gradient-text-blue-orange">Experience</span>
          </h2>

          <p className="text-slate-400 text-base sm:text-lg">
            A proven track record of engineering resilient software systems, optimizing SQL data architecture, and driving operational excellence.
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
