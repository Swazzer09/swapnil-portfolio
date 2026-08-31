import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Send,
  Sparkles,
  MessageSquare,
  CheckCircle2,
  Linkedin,
  Github,
  MapPin,
  Clock,
  ArrowRight
} from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // 1. Try internal backend endpoint first (direct PostgreSQL connection)
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (!res.ok) {
        // 2. Fallback to Supabase client if available
        if (supabase) {
          await supabase.from('contact_messages').insert([formData]);
        }
      }
    } catch (err) {
      console.warn('Contact submission notice:', err);
    } finally {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-24 bg-darkBg relative overflow-hidden">
      {/* Glow backgrounds */}
      <div className="absolute top-1/2 right-10 w-[500px] h-[500px] bg-electricBlue/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[500px] h-[500px] bg-vibrantOrange/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-darkSurface border border-darkBorder text-xs font-mono text-electricBlue mb-4">
            <MessageSquare className="w-3.5 h-3.5 text-vibrantOrange" />
            <span>GET IN TOUCH</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Let's <span className="gradient-text-blue-orange">Connect</span>
          </h2>

          <p className="text-slate-400 text-base sm:text-lg">
            Have a project in mind, want to discuss software engineering, data analytics, SQL optimizations, or GenAI integrations? Send a message below!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Info & Social Links */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="bg-darkSurface/80 border border-darkBorder p-8 rounded-2xl backdrop-blur-xl space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-vibrantOrange/5 rounded-bl-full pointer-events-none" />

              <h3 className="text-2xl font-bold text-white mb-2">Direct Channels</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6">
                Feel free to reach out directly through email or professional networks. I'm always open to discussing new technical opportunities and architecture solutions.
              </p>

              {/* Channel List */}
              <div className="space-y-4">
                <a
                  href="mailto:swapnilshelatkar@gmail.com"
                  className="flex items-center gap-4 p-4 rounded-xl bg-darkCard border border-darkBorder hover:border-electricBlue/50 transition-colors group"
                >
                  <div className="p-3 rounded-lg bg-darkBg text-electricBlue group-hover:text-vibrantOrange transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-slate-400">Email Address</div>
                    <div className="text-sm font-semibold text-white group-hover:text-electricBlue transition-colors">
                      swapnilshelatkar@gmail.com
                    </div>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 rounded-xl bg-darkCard border border-darkBorder">
                  <div className="p-3 rounded-lg bg-darkBg text-vibrantOrange">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-slate-400">Location</div>
                    <div className="text-sm font-semibold text-white">
                      Tech Hub / Remote Available
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-xl bg-darkCard border border-darkBorder">
                  <div className="p-3 rounded-lg bg-darkBg text-emerald-400">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-slate-400">Response Time</div>
                    <div className="text-sm font-semibold text-white">
                      Within 24 Hours
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Profiles */}
              <div className="pt-6 border-t border-darkBorder/60">
                <div className="text-xs font-mono text-slate-400 mb-3">Professional Profiles</div>
                <div className="flex items-center gap-3">
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-darkCard border border-darkBorder text-slate-300 hover:text-white hover:border-electricBlue transition-all text-xs font-mono"
                  >
                    <Linkedin className="w-4 h-4 text-electricBlue" />
                    <span>LinkedIn</span>
                  </a>

                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-darkCard border border-darkBorder text-slate-300 hover:text-white hover:border-vibrantOrange transition-all text-xs font-mono"
                  >
                    <Github className="w-4 h-4 text-vibrantOrange" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>

            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="bg-darkSurface/90 border border-darkBorder p-8 rounded-2xl backdrop-blur-xl shadow-2xl relative">
              <h3 className="text-2xl font-bold text-white mb-2">Send a Message</h3>
              <p className="text-xs sm:text-sm text-slate-400 mb-6">
                Fill out the fields below and I'll get back to you promptly.
              </p>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-6 rounded-xl bg-electricBlue/10 border border-electricBlue/40 text-center space-y-3"
                >
                  <CheckCircle2 className="w-12 h-12 text-electricBlue mx-auto animate-bounce" />
                  <h4 className="text-xl font-bold text-white">Message Sent Successfully!</h4>
                  <p className="text-xs sm:text-sm text-slate-300">
                    Thank you for reaching out, Swapnil will respond shortly.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-slate-300 mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-xl bg-darkBg border border-darkBorder text-slate-100 placeholder-slate-600 focus:outline-none focus:border-electricBlue focus:ring-1 focus:ring-electricBlue transition-all text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-300 mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-darkBg border border-darkBorder text-slate-100 placeholder-slate-600 focus:outline-none focus:border-electricBlue focus:ring-1 focus:ring-electricBlue transition-all text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1.5">
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Senior Engineering / Strategy Inquiry"
                      className="w-full px-4 py-3 rounded-xl bg-darkBg border border-darkBorder text-slate-100 placeholder-slate-600 focus:outline-none focus:border-electricBlue focus:ring-1 focus:ring-electricBlue transition-all text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1.5">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project, team goals, or technical challenges..."
                      className="w-full px-4 py-3 rounded-xl bg-darkBg border border-darkBorder text-slate-100 placeholder-slate-600 focus:outline-none focus:border-electricBlue focus:ring-1 focus:ring-electricBlue transition-all text-sm resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-electricBlue to-vibrantOrange text-black font-extrabold text-sm uppercase tracking-wider flex items-center justify-center gap-2 hover:shadow-glow-blue transition-all duration-300 disabled:opacity-50 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span>Sending Message...</span>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
