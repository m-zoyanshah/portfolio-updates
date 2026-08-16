import React, { useState, useEffect } from 'react';
import { Menu, X, Code, Sparkles, Send, Download, Github, Linkedin } from 'lucide-react';
import { NAV_ITEMS, HERO_DATA } from '../data/portfolioData';

interface NavbarProps {
  onOpenExportModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenExportModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Detect active section
      const sections = ['about', 'stats', 'tools', 'projects', 'certifications', 'contact'];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140 && rect.bottom >= 140) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      id="main-navigation-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0B0F19]/85 backdrop-blur-md border-b border-gray-800/70 shadow-lg shadow-black/30 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a
            id="nav-brand-logo"
            href="#about"
            className="flex items-center gap-2 group font-mono text-xl font-bold tracking-tight text-white focus:outline-none"
          >
            <div className="w-9 h-9 rounded-xl bg-gray-900 border border-gray-800 flex items-center justify-center group-hover:border-cyan-500/50 transition-all duration-300 group-hover:shadow-[0_0_15px_rgba(6,182,212,0.3)]">
              <Code className="w-5 h-5 text-cyan-400 group-hover:text-emerald-400 transition-colors" />
            </div>
            <div className="flex items-center">
              <span className="text-cyan-400 group-hover:text-emerald-400 transition-colors mr-0.5">&lt;</span>
              <span className="bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent font-semibold">
                Zoyan
              </span>
              <span className="text-cyan-400 group-hover:text-emerald-400 transition-colors ml-0.5">/&gt;</span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav id="desktop-navigation" className="hidden md:flex items-center gap-1 bg-gray-900/60 border border-gray-800/80 px-4 py-1.5 rounded-full backdrop-blur-md">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  href={item.href}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-cyan-300 bg-cyan-950/70 border border-cyan-500/30 shadow-[0_0_10px_rgba(6,182,212,0.2)]'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-gray-800/50'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center gap-2.5">
            <a
              id="nav-github-link"
              href={HERO_DATA.github}
              target="_blank"
              rel="noreferrer"
              title="GitHub Profile (m-zoyanshah)"
              className="p-2 rounded-xl bg-gray-900/90 hover:bg-gray-800 border border-gray-700/60 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-all"
            >
              <Github className="w-4 h-4" />
            </a>

            <a
              id="nav-linkedin-link"
              href={HERO_DATA.linkedin}
              target="_blank"
              rel="noreferrer"
              title="LinkedIn Profile"
              className="p-2 rounded-xl bg-gray-900/90 hover:bg-gray-800 border border-gray-700/60 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-all"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <button
              id="export-single-html-btn"
              onClick={onOpenExportModal}
              title="View & Export Standalone HTML Single-File Code"
              className="px-3.5 py-2 rounded-xl bg-gray-900/90 hover:bg-gray-800 border border-gray-700/60 text-slate-300 text-xs font-mono font-medium flex items-center gap-1.5 transition-all hover:border-cyan-500/40"
            >
              <Download className="w-3.5 h-3.5 text-cyan-400" />
              <span>Export HTML</span>
            </button>

            <a
              id="nav-hire-me-cta"
              href="#contact"
              className="relative group px-5 py-2 rounded-xl overflow-hidden text-xs font-bold text-gray-950 transition-all duration-300 flex items-center gap-2 shadow-lg shadow-cyan-500/20 hover:scale-[1.02]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400 transition-all duration-300 group-hover:opacity-90"></div>
              <span className="relative flex items-center gap-1.5 z-10">
                <Sparkles className="w-3.5 h-3.5 text-gray-950" />
                Hire Me
              </span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              id="mobile-export-btn"
              onClick={onOpenExportModal}
              className="p-2 rounded-lg bg-gray-900 border border-gray-800 text-cyan-400"
              aria-label="Export Single HTML"
            >
              <Download className="w-4 h-4" />
            </button>
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-gray-900 border border-gray-800 text-slate-300 hover:text-white"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Dropdown */}
        {mobileMenuOpen && (
          <div
            id="mobile-menu-dropdown"
            className="md:hidden mt-3 rounded-2xl bg-[#0B0F19]/95 border border-gray-800/90 p-4 space-y-2 backdrop-blur-xl shadow-2xl"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:text-cyan-400 hover:bg-gray-900/80 transition"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2 border-t border-gray-800/80 flex flex-col gap-2">
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={HERO_DATA.github}
                  target="_blank"
                  rel="noreferrer"
                  className="py-2 px-3 rounded-xl bg-gray-900 border border-gray-850 text-slate-300 hover:text-cyan-400 text-xs font-mono flex items-center justify-center gap-2"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={HERO_DATA.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="py-2 px-3 rounded-xl bg-gray-900 border border-gray-850 text-slate-300 hover:text-cyan-400 text-xs font-mono flex items-center justify-center gap-2"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
              </div>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 text-gray-950 font-bold text-xs text-center flex items-center justify-center gap-2"
              >
                <Send className="w-3.5 h-3.5" />
                Hire Me & Get in Touch
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
