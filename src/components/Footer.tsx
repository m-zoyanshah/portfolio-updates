import React from 'react';
import { Code, Heart, ArrowUp, Github, Linkedin, Mail, Download, Sparkles } from 'lucide-react';
import { HERO_DATA, NAV_ITEMS } from '../data/portfolioData';

interface FooterProps {
  onOpenExportModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenExportModal }) => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="bg-[#070A11] border-t border-gray-800/80 pt-16 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-gray-850">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4 text-left">
            <a href="#about" className="flex items-center gap-2 font-mono text-xl font-bold tracking-tight text-white">
              <div className="w-8 h-8 rounded-lg bg-gray-900 border border-gray-800 flex items-center justify-center">
                <Code className="w-4 h-4 text-cyan-400" />
              </div>
              <span className="text-cyan-400">&lt;</span>
              <span className="text-white">Zoyan</span>
              <span className="text-cyan-400">/&gt;</span>
            </a>
            
            <p className="text-xs sm:text-sm text-slate-400 max-w-sm leading-relaxed">
              Engineering high-performance web applications, Python automation daemons, and scalable generative AI pipelines with ultra-modern UI craftsmanship.
            </p>

            <div className="flex items-center gap-3 pt-1">
              <button
                onClick={onOpenExportModal}
                className="px-3.5 py-1.5 rounded-xl bg-gray-900 border border-gray-800 hover:border-cyan-500/40 text-xs font-mono text-cyan-300 flex items-center gap-1.5 transition"
              >
                <Download className="w-3.5 h-3.5 text-cyan-400" />
                <span>Export Standalone HTML</span>
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4 space-y-3 text-left">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-300 font-bold">
              Navigation
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs font-medium text-slate-400">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className="hover:text-cyan-400 transition-colors py-1 flex items-center gap-1.5"
                >
                  <span className="text-slate-600 font-mono text-[10px]">&gt;</span>
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Connect & System Status */}
          <div className="md:col-span-3 space-y-3 text-left">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-300 font-bold">
              Connect
            </h4>
            <div className="flex items-center gap-3 text-slate-400">
              <a
                href={HERO_DATA.github}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-gray-900 border border-gray-800 hover:text-cyan-400 hover:border-cyan-500/40 transition"
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={HERO_DATA.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-gray-900 border border-gray-800 hover:text-cyan-400 hover:border-cyan-500/40 transition"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${HERO_DATA.email}`}
                className="p-2.5 rounded-xl bg-gray-900 border border-gray-800 hover:text-cyan-400 hover:border-cyan-500/40 transition"
                title="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>

            <div className="pt-2">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-gray-900/90 border border-gray-800 text-[11px] font-mono text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>All Systems Operational</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Footer Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-400">
          <div>
            &copy; {currentYear} <span className="text-slate-300 font-semibold">{HERO_DATA.name}</span>. Built with modern web standards.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-slate-400 hover:text-cyan-400 transition-colors p-1"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
