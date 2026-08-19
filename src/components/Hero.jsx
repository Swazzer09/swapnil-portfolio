import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Terminal,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Code,
  Database,
  Cpu,
  Layers,
  Activity,
  Play,
  Copy,
  Check
} from 'lucide-react';

const codeSnippets = {
  python: {
    filename: 'ai_pipeline.py',
    icon: Code,
    lang: 'python',
    code: `class SoftwareArchitect:
    def __init__(self):
        self.role = "Senior Software Engineer"
        self.specialties = ["Scalable Systems", "SQL & Analytics", "GenAI", "Healthcare Tech"]
        self.status = "Optimizing Production Workflows"

    def build_solution(self, complex_problem):
        pipeline = EnterpriseDataPipeline(complex_problem)
        metrics = pipeline.process(batch_size=50000)
        
        return {
            "status": "SUCCESS",
            "latency": "14ms",
            "uptime": "99.99%",
            "result": "Simple, practical experience created"
        }`
  },
  sql: {
    filename: 'query_optimization.sql',
    icon: Database,
    lang: 'sql',
    code: `-- Optimized Healthcare Analytics Aggregation Query
WITH PatientMetrics AS (
  SELECT 
    facility_id,
    COUNT(DISTINCT patient_id) AS total_patients,
    AVG(treatment_duration_mins) AS avg_duration,
    PERCENTILE_CONT(0.95) WITHIN GROUP (ORDER BY query_latency_ms) AS p95_latency
  FROM healthcare_analytics.encounters_partitioned
  WHERE encounter_date >= CURRENT_DATE - INTERVAL '30 days'
  GROUP BY facility_id
)
SELECT * FROM PatientMetrics 
ORDER BY total_patients DESC;`
  },
  metrics: {
    filename: 'system_health.json',
    icon: Cpu,
    lang: 'json',
    code: `{
  "engineer": "Swapnil",
  "experience": "Senior Level",
  "domain_expertise": {
    "backend": ["Python", "Java", "SQL", "Microservices"],
    "data_ai": ["Power BI", "Data Analytics", "GenAI / RAG"],
    "industry": ["Healthcare Tech", "Enterprise Systems"]
  },
  "performance": {
    "query_speedup": "3.5x",
    "architecture": "Fault Tolerant",
    "status": "Ready for Next High-Impact Challenge"
  }
}`
  }
};

export default function Hero() {
  const [activeTab, setActiveTab] = useState('python');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(codeSnippets[activeTab].code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-electricBlue/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-vibrantOrange/10 rounded-full blur-[130px] pointer-events-none" />
      
      {/* Background grid lines */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-darkSurface border border-electricBlue/30 text-xs font-mono text-electricBlue mb-6 shadow-glow-blue">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-electricBlue opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-electricBlue"></span>
              </span>
              Available for Senior Engineering Roles & Consultative Strategy
            </div>

            {/* Main Greeting & Title */}
            <h1 className="text-4xl sm:text-6xl lg:text-6xl font-extrabold tracking-tight text-white mb-4">
              Hi, I'm <span className="gradient-text-blue-orange">Swapnil.</span>
            </h1>

            <div className="text-2xl sm:text-3xl font-bold font-mono text-slate-300 mb-6 flex items-center gap-2">
              <span className="text-electricBlue">&gt;</span>
              <span className="border-b-2 border-vibrantOrange/80 pb-0.5">Senior Software Engineer</span>
            </div>

            {/* Description */}
            <p className="text-lg sm:text-xl text-slate-300 font-normal leading-relaxed max-w-2xl mb-8">
              Building scalable software solutions and turning complex problems into simple, practical experiences.
            </p>

            {/* Key Skill Highlights Pills */}
            <div className="flex flex-wrap gap-2 mb-9">
              {[
                'Software Engineering',
                'Data Analytics',
                'Power BI',
                'SQL Optimization',
                'Python',
                'AI / GenAI',
                'Healthcare Tech'
              ].map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1 rounded-md text-xs font-mono bg-darkCard/80 border border-slate-800 text-slate-300 hover:border-electricBlue/50 hover:text-electricBlue transition-colors duration-200"
                >
                  #{skill}
                </span>
              ))}
            </div>

            {/* CTA Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
              <a
                href="#projects"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-electricBlue to-blue-600 text-darkBg font-bold hover:shadow-glow-blue transition-all duration-300 hover:-translate-y-0.5"
              >
                <span>View Projects</span>
                <ArrowRight className="w-5 h-5" />
              </a>

              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-darkSurface border border-vibrantOrange/50 text-white font-semibold hover:border-vibrantOrange hover:bg-vibrantOrange/10 shadow-glow-orange transition-all duration-300 hover:-translate-y-0.5"
              >
                <span>Let's Connect</span>
                <Sparkles className="w-4 h-4 text-vibrantOrange" />
              </a>
            </div>

            {/* Metric snippet bar */}
            <div className="grid grid-cols-3 gap-6 pt-10 mt-10 border-t border-darkBorder/60 w-full">
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold font-mono text-white">7+</div>
                <div className="text-xs text-slate-400 font-sans mt-0.5">Years Engineering</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold font-mono text-electricBlue">99.9%</div>
                <div className="text-xs text-slate-400 font-sans mt-0.5">System Reliability</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold font-mono text-vibrantOrange">GenAI</div>
                <div className="text-xs text-slate-400 font-sans mt-0.5">Driven Workflows</div>
              </div>
            </div>
          </motion.div>

          {/* Right Visual Element - Interactive Code Terminal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl bg-darkSurface/90 border border-darkBorder shadow-2xl overflow-hidden backdrop-blur-xl group hover:border-electricBlue/40 transition-colors duration-500">
              
              {/* Top Window Bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-darkBg/90 border-b border-darkBorder">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="text-xs text-slate-400 font-mono ml-2 flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-electricBlue" />
                    swapnil-dev-workspace
                  </span>
                </div>

                {/* Copy Button */}
                <button
                  onClick={handleCopy}
                  className="text-slate-400 hover:text-white p-1 rounded transition-colors text-xs flex items-center gap-1 font-mono"
                  title="Copy code"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-green-400" />
                      <span className="text-green-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Code Editor Tabs */}
              <div className="flex bg-darkCard/90 border-b border-darkBorder overflow-x-auto">
                {Object.keys(codeSnippets).map((key) => {
                  const item = codeSnippets[key];
                  const Icon = item.icon;
                  const isActive = activeTab === key;
                  return (
                    <button
                      key={key}
                      onClick={() => setActiveTab(key)}
                      className={`flex items-center gap-2 px-4 py-2.5 text-xs font-mono border-r border-darkBorder transition-all duration-200 ${
                        isActive
                          ? 'bg-darkBg text-electricBlue border-t-2 border-t-electricBlue'
                          : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                      }`}
                    >
                      <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-electricBlue' : 'text-slate-500'}`} />
                      <span>{item.filename}</span>
                    </button>
                  );
                })}
              </div>

              {/* Terminal Code Display Content */}
              <div className="p-5 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto min-h-[300px] max-h-[380px] bg-darkBg/95">
                <pre className="text-slate-200">
                  <code>{codeSnippets[activeTab].code}</code>
                </pre>
              </div>

              {/* Terminal Footer Status Bar */}
              <div className="px-4 py-2.5 bg-darkCard/80 border-t border-darkBorder flex items-center justify-between text-[11px] font-mono text-slate-400">
                <div className="flex items-center gap-2">
                  <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                  <span>Pipeline Status: <span className="text-emerald-400">Active</span></span>
                </div>
                <div className="flex items-center gap-3">
                  <span>UTF-8</span>
                  <span className="text-vibrantOrange">Python 3.12 / SQL</span>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
