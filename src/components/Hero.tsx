import React, { useState } from 'react';
import {
  ArrowRight,
  Mail,
  Copy,
  Check,
  Play,
  Terminal as TerminalIcon,
  Sparkles,
  Bot,
  Activity,
  Layers,
  Github,
  Linkedin,
  ExternalLink
} from 'lucide-react';
import { HERO_DATA, CODE_SNIPPETS } from '../data/portfolioData';

export const Hero: React.FC = () => {
  const [selectedSnippetIndex, setSelectedSnippetIndex] = useState(0);
  const [isCopied, setIsCopied] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [showLogs, setShowLogs] = useState(false);

  const currentSnippet = CODE_SNIPPETS[selectedSnippetIndex];

  const handleCopyCode = () => {
    navigator.clipboard.writeText(currentSnippet.code);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2200);
  };

  const handleSimulateRun = () => {
    setIsRunning(true);
    setShowLogs(true);
    setTimeout(() => {
      setIsRunning(false);
    }, 900);
  };

  return (
    <section
      id="about"
      className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden"
    >
      {/* Background Subtle Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none -z-10 animate-pulse-glow"></div>
      <div className="absolute top-1/3 right-10 w-[400px] h-[300px] bg-emerald-500/8 rounded-full blur-[100px] pointer-events-none -z-10"></div>
      <div className="absolute bottom-10 left-10 w-[350px] h-[250px] bg-purple-500/8 rounded-full blur-[100px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline, Bio & CTAs */}
          <div className="lg:col-span-7 space-y-7 text-left">
            {/* Status & Name Chip */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-950/40 text-cyan-300 text-xs font-mono backdrop-blur-md shadow-[0_0_15px_rgba(6,182,212,0.15)]">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="font-semibold text-slate-200">{HERO_DATA.name}</span>
              <span className="text-slate-500">•</span>
              <span className="text-cyan-400">{HERO_DATA.role}</span>
            </div>

            {/* Main Headline */}
            <h1
              id="hero-headline"
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]"
            >
              Engineering{' '}
              <span className="text-gradient-cyan-emerald">intelligent interfaces</span>{' '}
              & scalable AI systems.
            </h1>

            {/* Subheadline & Bio */}
            <p
              id="hero-subheadline"
              className="text-base sm:text-lg text-slate-300/90 max-w-2xl leading-relaxed font-normal"
            >
              {HERO_DATA.subheadline}
            </p>

            {/* Quick Skills Pills */}
            <div className="flex flex-wrap gap-2 pt-1 text-xs font-mono">
              <span className="px-3 py-1 rounded-lg bg-gray-900/80 border border-gray-800 text-slate-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> Full-Stack Architecture
              </span>
              <span className="px-3 py-1 rounded-lg bg-gray-900/80 border border-gray-800 text-slate-300 flex items-center gap-1.5">
                <Bot className="w-3.5 h-3.5 text-emerald-400" /> Multi-Modal AI Pipelines
              </span>
              <span className="px-3 py-1 rounded-lg bg-gray-900/80 border border-gray-800 text-slate-300 flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-purple-400" /> Python Desktop Automation
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-3">
              <a
                id="hero-view-works-btn"
                href="#projects"
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 text-gray-950 font-bold text-sm hover:opacity-95 transition-all duration-300 flex items-center gap-2 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02]"
              >
                <span>View Works</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                id="hero-contact-btn"
                href="#contact"
                className="px-5 py-3.5 rounded-xl bg-gray-900/80 hover:bg-gray-800/90 border border-gray-700/70 text-slate-200 font-medium text-sm transition-all duration-200 flex items-center gap-2 hover:border-cyan-500/40 hover:text-white"
              >
                <Mail className="w-4 h-4 text-emerald-400" />
                <span>Contact</span>
              </a>

              <a
                id="hero-github-btn"
                href={HERO_DATA.github}
                target="_blank"
                rel="noreferrer"
                className="p-3.5 rounded-xl bg-gray-900/80 hover:bg-gray-800/90 border border-gray-700/70 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-all flex items-center gap-2 text-sm font-mono"
                title="GitHub Profile"
              >
                <Github className="w-4 h-4" />
                <span className="hidden sm:inline text-xs">GitHub</span>
              </a>

              <a
                id="hero-linkedin-btn"
                href={HERO_DATA.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-3.5 rounded-xl bg-gray-900/80 hover:bg-gray-800/90 border border-gray-700/70 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-all flex items-center gap-2 text-sm font-mono"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
                <span className="hidden sm:inline text-xs">LinkedIn</span>
              </a>
            </div>

            {/* Availability Indicator & Social Quick Links */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-4 border-t border-gray-800/60 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="text-slate-300">{HERO_DATA.availability}</span>
              </div>
              <div className="hidden sm:block h-3.5 w-px bg-gray-800"></div>
              <div className="flex items-center gap-4 font-mono">
                <a
                  href={`mailto:${HERO_DATA.email}`}
                  className="hover:text-cyan-400 transition-colors flex items-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{HERO_DATA.email}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Code Terminal Card */}
          <div className="lg:col-span-5">
            <div
              id="hero-terminal-card"
              className="glass-panel rounded-2xl overflow-hidden shadow-2xl border border-gray-800/80 bg-gray-950/85 font-mono terminal-glow transition-all duration-300"
            >
              {/* Terminal Window Header Bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-gray-900/95 border-b border-gray-800/80">
                {/* Window Dots */}
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/90 shadow-sm shadow-rose-500/40"></span>
                  <span className="w-3 h-3 rounded-full bg-amber-500/90 shadow-sm shadow-amber-500/40"></span>
                  <span className="w-3 h-3 rounded-full bg-emerald-500/90 shadow-sm shadow-emerald-500/40"></span>
                </div>

                {/* Tabs */}
                <div className="flex items-center gap-1 bg-gray-950/80 p-1 rounded-lg border border-gray-800/60 text-[11px]">
                  {CODE_SNIPPETS.map((snippet, idx) => (
                    <button
                      key={snippet.id}
                      onClick={() => {
                        setSelectedSnippetIndex(idx);
                        setShowLogs(false);
                      }}
                      className={`px-2.5 py-1 rounded-md transition-all font-mono ${
                        selectedSnippetIndex === idx
                          ? 'bg-gray-800 text-cyan-300 font-semibold shadow-inner'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {snippet.fileName}
                    </button>
                  ))}
                </div>

                {/* Copy Button */}
                <div className="flex items-center gap-2">
                  <button
                    id="terminal-copy-button"
                    onClick={handleCopyCode}
                    title="Copy snippet"
                    className="p-1.5 rounded-md hover:bg-gray-800 text-slate-400 hover:text-cyan-300 transition-colors flex items-center gap-1 text-xs"
                  >
                    {isCopied ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span className="text-[10px] hidden sm:inline">
                      {isCopied ? 'Copied' : 'Copy'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Code Snippet Description */}
              <div className="px-4 py-1.5 bg-gray-900/40 border-b border-gray-800/50 flex items-center justify-between text-[11px] text-slate-400">
                <span className="truncate">{currentSnippet.description}</span>
                <span className="text-cyan-400/80 uppercase tracking-wider text-[10px] font-bold">
                  {currentSnippet.language}
                </span>
              </div>

              {/* Terminal Code Body with Line Numbers */}
              <div className="p-4 text-xs text-slate-300 leading-relaxed overflow-x-auto max-h-[300px] overflow-y-auto">
                <table className="w-full border-collapse font-mono text-[11px] sm:text-xs">
                  <tbody>
                    {currentSnippet.code.split('\n').map((line, lineIndex) => (
                      <tr key={lineIndex} className="hover:bg-cyan-950/10">
                        <td className="text-slate-600 select-none pr-3 text-right w-6 font-mono text-[10px] align-top">
                          {lineIndex + 1}
                        </td>
                        <td className="whitespace-pre pl-1 text-slate-200">
                          {renderSyntaxHighlightedLine(line)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Interactive Execution Output Drawer */}
              {showLogs && currentSnippet.outputLog && (
                <div className="border-t border-cyan-500/20 bg-gray-950/95 p-3.5 space-y-1 text-[11px] font-mono animate-fadeIn">
                  <div className="flex items-center justify-between pb-1.5 border-b border-gray-800 text-[10px] text-slate-400">
                    <span className="flex items-center gap-1.5 text-cyan-300 font-semibold">
                      <TerminalIcon className="w-3 h-3" /> Console Output Stream
                    </span>
                    <span className="text-emerald-400">Exit Code: 0</span>
                  </div>
                  {currentSnippet.outputLog.map((log, i) => (
                    <div
                      key={i}
                      className={`text-slate-300 leading-tight ${
                        log.includes('ONLINE') || log.includes('passed') || log.includes('OPTIMAL')
                          ? 'text-emerald-300'
                          : log.includes('Initializing') || log.includes('packet')
                          ? 'text-cyan-300'
                          : 'text-slate-300'
                      }`}
                    >
                      {log}
                    </div>
                  ))}
                </div>
              )}

              {/* Terminal Footer Bar */}
              <div className="px-4 py-2.5 bg-gray-900/90 border-t border-gray-800/80 flex items-center justify-between text-[11px]">
                <div className="flex items-center gap-2 text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                  <span className="font-semibold">Pipeline Engine Online</span>
                </div>

                <button
                  id="simulate-run-btn"
                  onClick={handleSimulateRun}
                  disabled={isRunning}
                  className="px-3 py-1 rounded-md bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/30 text-cyan-300 font-mono text-[11px] flex items-center gap-1.5 transition-all hover:scale-[1.02]"
                >
                  <Play className={`w-3 h-3 ${isRunning ? 'animate-spin' : 'fill-cyan-400'}`} />
                  <span>{isRunning ? 'Running...' : showLogs ? 'Rerun' : 'Simulate Run'}</span>
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

/** Simple helper for quick visual syntax coloring */
function renderSyntaxHighlightedLine(line: string) {
  // Comments
  if (line.trim().startsWith('#') || line.trim().startsWith('//')) {
    return <span className="text-slate-500 italic">{line}</span>;
  }
  // Docstrings / decorators
  if (line.trim().startsWith('"""') || line.trim().startsWith('@')) {
    return <span className="text-amber-300/80">{line}</span>;
  }

  // Highlight keywords
  const keywords = ['import', 'from', 'async', 'def', 'class', 'return', 'await', 'for', 'in', 'yield', 'if', 'else', 'const', 'interface', 'export', 'readonly', 'public', 'private', 'new'];
  const words = line.split(/(\s+|[(),:[\]{}'".=<>!+*&|])/);

  return (
    <span>
      {words.map((w, idx) => {
        if (keywords.includes(w)) {
          return (
            <span key={idx} className="text-purple-400 font-semibold">
              {w}
            </span>
          );
        }
        if (['self', 'true', 'false', 'None', 'True', 'False', 'dict', 'str', 'void', 'number', 'string', 'boolean'].includes(w)) {
          return (
            <span key={idx} className="text-amber-400">
              {w}
            </span>
          );
        }
        if (['ZoyanAIEngine', 'MultiModalAIPipeline', 'JarvisSystemCore', 'NexusEventBus', 'AsyncOpenAI', 'InferenceClient'].includes(w)) {
          return (
            <span key={idx} className="text-emerald-300 font-semibold">
              {w}
            </span>
          );
        }
        if (['stream_synthesis', 'inspect_telemetry', 'broadcast', 'subscribe', 'print', '__init__', 'create_script'].includes(w)) {
          return (
            <span key={idx} className="text-yellow-300">
              {w}
            </span>
          );
        }
        if (w.startsWith('"') || w.startsWith("'")) {
          return (
            <span key={idx} className="text-emerald-300">
              {w}
            </span>
          );
        }
        return <span key={idx}>{w}</span>;
      })}
    </span>
  );
}
