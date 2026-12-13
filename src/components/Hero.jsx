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
  Check,
  Bot
} from 'lucide-react';

const codeSnippets = {
  aiAgent: {
    filename: 'ai_agents.py',
    icon: Bot,
    lang: 'python',
    code: `class AIAgentSuite:
    def __init__(self):
        self.developer = "Swapnil Shelatkar"
        self.role = "Lead Engineer - 1"
        self.agents = ["Error Resolution Agent", "HL7 Email Agent", "Scoping Optimizer Agent"]

    def execute_prompt_automation(self, project_kickoff_data):
        """Automates project kickoff communications & reduces manual effort"""
        prompt_template = PromptEngine.load("kickoff_template_v2")
        email_content = prompt_template.render(project_kickoff_data)
        
        return {
            "status": "SUCCESS",
            "communication_consistency": "100%",
            "manual_effort_reduced": "High",
            "delivered": email_content
        }`
  },
  sql: {
    filename: 'citiustech_analytics.sql',
    icon: Database,
    lang: 'sql',
    code: `-- CitiusTech SQL Data Cleaning & Metrics Aggregation
WITH CleanedData AS (
  SELECT 
    encounter_id,
    patient_id,
    facility_code,
    HL7_Message_Type,
    DATEDIFF('minute', encounter_start, encounter_end) AS duration_mins
  FROM citiustech_healthcare.encounters_raw
  WHERE data_integrity_flag = 'VALID'
)
SELECT 
  facility_code,
  COUNT(DISTINCT patient_id) AS total_patients,
  AVG(duration_mins) AS avg_treatment_time
FROM CleanedData
GROUP BY facility_code
ORDER BY total_patients DESC;`
  },
  metrics: {
    filename: 'swapnil_profile.json',
    icon: Cpu,
    lang: 'json',
    code: `{
  "name": "Swapnil Shelatkar",
  "title": "Lead Engineer - 1 | Senior Software Engineer",
  "company": "CitiusTech",
  "total_experience": "5+ Years",
  "hl7_interfaces_delivered": "1200+",
  "key_domains": [
    "Requirement Elicitation & BRD/FRD",
    "Power BI & SQL Data Analytics",
    "Healthcare Interoperability (HL7)",
    "AI Agent & Prompt Engineering"
  ],
  "award": "Extra Mile Award Winner"
}`
  }
};

export default function Hero() {
  const [activeTab, setActiveTab] = useState('aiAgent');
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
              Lead Engineer - 1 @ CitiusTech | 5+ Yrs Exp
            </div>

            {/* Main Greeting & Title */}
            <h1 className="text-4xl sm:text-6xl lg:text-6xl font-extrabold tracking-tight text-white mb-4">
              Hi, I'm <span className="gradient-text-blue-orange">Swapnil Shelatkar.</span>
            </h1>

            <div className="text-xl sm:text-2xl font-bold font-mono text-slate-300 mb-6 flex flex-wrap items-center gap-2">
              <span className="text-electricBlue">&gt;</span>
              <span className="border-b-2 border-vibrantOrange/80 pb-0.5">Lead Engineer - 1 · Senior Software Engineer</span>
            </div>

            {/* Description */}
            <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed max-w-2xl mb-8">
              Lead Engineer with 5+ years in US Healthcare IT, delivering HL7 integrations, client-facing implementation work, Power BI analytics, SQL data engineering, and AI Agent development.
            </p>

            {/* Key Skill Highlights Pills */}
            <div className="flex flex-wrap gap-2 mb-9">
              {[
                'Business Analysis',
                'SQL',
                'Power BI',
                'Agile & Scrum',
                'AI Agents & Prompting',
                'Tableau',
                'Healthcare Interoperability (HL7)',
                '1200+ HL7 Interfaces',
                'VPN · SFTP · TCP/IP',
                'BRD / FRD'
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
                <div className="text-2xl sm:text-3xl font-extrabold font-mono text-white">5+</div>
                <div className="text-xs text-slate-400 font-sans mt-0.5">Years Experience</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold font-mono text-electricBlue">1200+</div>
                <div className="text-xs text-slate-400 font-sans mt-0.5">HL7 Interfaces</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold font-mono text-vibrantOrange">3 AI</div>
                <div className="text-xs text-slate-400 font-sans mt-0.5">Agents Created</div>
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
                    swapnil-citiustech-workspace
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
                  <span>Role: <span className="text-emerald-400">Lead Engineer - 1 @ CitiusTech</span></span>
                </div>
                <div className="flex items-center gap-3">
                  <span>UTF-8</span>
                  <span className="text-vibrantOrange">Python / SQL / Power BI</span>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
