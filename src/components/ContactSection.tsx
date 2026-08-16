import React, { useState } from 'react';
import {
  Mail,
  Copy,
  Check,
  Send,
  Sparkles,
  MessageSquare,
  Clock,
  ShieldCheck,
  ArrowUpRight,
  Github,
  Linkedin
} from 'lucide-react';
import { HERO_DATA } from '../data/portfolioData';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Full-Stack Web App',
    budget: '$1,000 - $5,000',
    message: '',
  });

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(HERO_DATA.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate real submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 900);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-gray-950/60 border-t border-gray-800/80">
      {/* Background Ambient Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none -z-10 animate-pulse-glow"></div>
      <div className="absolute bottom-0 right-1/4 w-[450px] h-[300px] bg-emerald-500/8 rounded-full blur-[130px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main CTA Container */}
        <div className="glass-panel rounded-3xl p-8 sm:p-12 lg:p-14 border border-gray-800/90 shadow-2xl relative overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Headline & Direct Contact Info */}
            <div className="lg:col-span-5 space-y-7 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>Initiate Collaboration</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
                Let's build something <span className="text-gradient-cyan-emerald">durable</span>.
              </h2>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Whether you need a custom AI application, scalable full-stack web interface, or desktop automation workflow, I'm ready to bring it to life.
              </p>

              {/* Direct Email Card with One-Click Copy */}
              <div className="p-5 rounded-2xl bg-gray-900/90 border border-gray-800 space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                  <span>Direct Communication</span>
                  <span className="text-emerald-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    Fast Response (&lt; 12h)
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                  <a
                    id="contact-email-link"
                    href={`mailto:${HERO_DATA.email}`}
                    className="flex-1 px-4 py-3 rounded-xl bg-gray-950 border border-gray-800 text-cyan-300 font-mono text-xs sm:text-sm font-semibold hover:border-cyan-500/40 transition flex items-center gap-2 truncate"
                  >
                    <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span className="truncate">{HERO_DATA.email}</span>
                  </a>

                  <button
                    id="copy-email-btn"
                    onClick={handleCopyEmail}
                    className="px-4 py-3 rounded-xl bg-gray-800 hover:bg-gray-700 text-slate-200 text-xs font-mono font-medium flex items-center justify-center gap-1.5 transition border border-gray-700 hover:border-cyan-500/40"
                    title="Copy email to clipboard"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-400" />
                        <span className="text-emerald-400">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-cyan-400" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Verified Profiles Row */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <a
                  id="contact-github-profile-link"
                  href={HERO_DATA.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3.5 rounded-2xl bg-gray-900/90 border border-gray-800 hover:border-cyan-500/40 hover:bg-gray-850 text-slate-300 hover:text-white transition flex items-center justify-between group"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-gray-950 border border-gray-800 flex items-center justify-center text-cyan-400 group-hover:scale-105 transition">
                      <Github className="w-4 h-4" />
                    </div>
                    <div className="text-left">
                      <div className="text-xs font-bold text-white font-mono">GitHub</div>
                      <div className="text-[10px] text-slate-400 font-mono">@m-zoyanshah</div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 transition" />
                </a>

                <a
                  id="contact-linkedin-profile-link"
                  href={HERO_DATA.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3.5 rounded-2xl bg-gray-900/90 border border-gray-800 hover:border-cyan-500/40 hover:bg-gray-850 text-slate-300 hover:text-white transition flex items-center justify-between group"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-gray-950 border border-gray-800 flex items-center justify-center text-cyan-400 group-hover:scale-105 transition">
                      <Linkedin className="w-4 h-4" />
                    </div>
                    <div className="text-left">
                      <div className="text-xs font-bold text-white font-mono">LinkedIn</div>
                      <div className="text-[10px] text-slate-400 font-mono">Muhammad Zoyan</div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 transition" />
                </a>
              </div>

              {/* Trust Indicators */}
              <div className="space-y-3 text-xs text-slate-400 font-mono pt-2">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Clean, modular, and maintainable TypeScript & Python codebase</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-cyan-400" />
                  <span>On-time milestones & proactive async updates</span>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Contact Form */}
            <div className="lg:col-span-7">
              <div className="p-6 sm:p-8 rounded-2xl bg-gray-950/90 border border-gray-800/90 shadow-xl">
                {submitted ? (
                  <div className="text-center py-12 space-y-4 animate-fadeIn">
                    <div className="w-14 h-14 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20">
                      <Check className="w-7 h-7" />
                    </div>
                    <h3 className="text-2xl font-bold text-white">Message Dispatched!</h3>
                    <p className="text-sm text-slate-300 max-w-md mx-auto">
                      Thank you for reaching out, <span className="text-cyan-300 font-semibold">{formData.name}</span>. I have received your message and will respond to <span className="text-cyan-300 font-mono">{formData.email}</span> shortly.
                    </p>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          name: '',
                          email: '',
                          projectType: 'Full-Stack Web App',
                          budget: '$1,000 - $5,000',
                          message: '',
                        });
                      }}
                      className="mt-4 px-6 py-2.5 rounded-xl bg-gray-900 hover:bg-gray-800 border border-gray-700 text-xs font-mono text-slate-200 transition"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4 text-left">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      
                      {/* Name input */}
                      <div>
                        <label htmlFor="contact-name" className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                          Your Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Alex Morgan"
                          className="w-full px-4 py-2.5 rounded-xl bg-gray-900 border border-gray-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/50 transition font-sans"
                        />
                      </div>

                      {/* Email input */}
                      <div>
                        <label htmlFor="contact-email" className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                          Your Email *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="alex@company.com"
                          className="w-full px-4 py-2.5 rounded-xl bg-gray-900 border border-gray-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/50 transition font-sans"
                        />
                      </div>
                    </div>

                    {/* Project Type & Budget */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-project-type" className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                          Project Domain
                        </label>
                        <select
                          id="contact-project-type"
                          value={formData.projectType}
                          onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl bg-gray-900 border border-gray-800 text-sm text-slate-200 focus:outline-none focus:border-cyan-500/60 transition font-sans"
                        >
                          <option value="Full-Stack Web App">Full-Stack Web App</option>
                          <option value="AI Integration & Pipelines">AI Integration & Pipelines</option>
                          <option value="Python Desktop Automation">Python Desktop Automation</option>
                          <option value="Frontend UI/UX Architecture">Frontend UI/UX Architecture</option>
                          <option value="Consulting / Freelance">Consulting / Other</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="contact-budget" className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                          Estimated Scope / Budget
                        </label>
                        <select
                          id="contact-budget"
                          value={formData.budget}
                          onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl bg-gray-900 border border-gray-800 text-sm text-slate-200 focus:outline-none focus:border-cyan-500/60 transition font-sans"
                        >
                          <option value="< $1,000">&lt; $1,000 (Quick Sprint)</option>
                          <option value="$1,000 - $5,000">$1,000 - $5,000 (Full Solution)</option>
                          <option value="$5,000+">$5,000+ (Enterprise Architecture)</option>
                          <option value="Full-Time Role">Full-Time / Contract</option>
                        </select>
                      </div>
                    </div>

                    {/* Message input */}
                    <div>
                      <label htmlFor="contact-message" className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                        Project Overview / Message *
                      </label>
                      <textarea
                        id="contact-message"
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Describe your vision, target timeline, key technical goals, or questions..."
                        className="w-full px-4 py-2.5 rounded-xl bg-gray-900 border border-gray-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/50 transition font-sans resize-none"
                      ></textarea>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      id="contact-submit-btn"
                      disabled={isSubmitting}
                      className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-teal-400 to-emerald-500 text-gray-950 font-bold text-sm hover:opacity-95 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.01]"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-gray-950 border-t-transparent rounded-full animate-spin"></div>
                          <span>Sending Transmission...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Send Message to Muhammad</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
