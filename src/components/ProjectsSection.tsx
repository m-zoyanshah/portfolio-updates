import React, { useState } from 'react';
import {
  ExternalLink,
  Github,
  CheckCircle,
  FolderGit2,
  Cpu,
  Layers,
  ChevronRight,
  Terminal,
  Activity,
  Video,
  FileSpreadsheet,
  Bot
} from 'lucide-react';
import { PROJECTS_DATA } from '../data/portfolioData';
import { ProjectItem } from '../types';
import { ProjectModal } from './ProjectModal';

const PROJECT_ICONS: Record<string, React.ReactNode> = {
  'zoyan-ai-video-studio': <Video className="w-6 h-6 text-cyan-400" />,
  'all-in-one-office': <FileSpreadsheet className="w-6 h-6 text-emerald-400" />,
  'nexus-ai-terminal': <Terminal className="w-6 h-6 text-purple-400" />,
  'jarvis-system-assistant': <Bot className="w-6 h-6 text-emerald-400" />,
};

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="py-24 bg-gray-950/40 border-t border-gray-800/80 relative">
      {/* Subtle Background Lighting */}
      <div className="absolute top-1/3 left-0 w-[500px] h-[400px] bg-cyan-500/5 rounded-full blur-[130px] pointer-events-none -z-10"></div>
      <div className="absolute bottom-10 right-0 w-[500px] h-[400px] bg-emerald-500/5 rounded-full blur-[130px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-950/50 border border-emerald-500/30 text-emerald-300 text-xs font-mono mb-3">
            <FolderGit2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Featured Case Studies</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            What I've <span className="text-gradient-cyan-emerald">built</span>
          </h2>
          <p className="text-slate-400 mt-4 text-sm sm:text-base leading-relaxed">
            High-impact production applications showcasing generative multi-modal AI pipelines, zero-latency client productivity tools, and low-level desktop automations.
          </p>
        </div>

        {/* Vertical List of High-Impact Cards */}
        <div className="space-y-8">
          {PROJECTS_DATA.map((project, index) => {
            const isCyan = project.statusColor === 'cyan';
            const isEmerald = project.statusColor === 'emerald';
            const isPurple = project.statusColor === 'purple';

            const borderGlowClass = isCyan
              ? 'hover:border-cyan-500/60 hover:shadow-[0_0_35px_rgba(6,182,212,0.15)]'
              : isEmerald
              ? 'hover:border-emerald-500/60 hover:shadow-[0_0_35px_rgba(16,185,129,0.15)]'
              : 'hover:border-purple-500/60 hover:shadow-[0_0_35px_rgba(168,85,247,0.15)]';

            return (
              <div
                key={project.id}
                id={`project-card-${project.id}`}
                className={`group glass-panel rounded-3xl p-6 sm:p-8 lg:p-10 border border-gray-800/80 transition-all duration-300 transform hover:-translate-y-1 ${borderGlowClass}`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Left Main Content */}
                  <div className="lg:col-span-8 space-y-5 text-left">
                    
                    {/* Status & Category row */}
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-xs font-mono font-bold text-slate-500">
                        0{index + 1}.
                      </span>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-mono font-semibold flex items-center gap-1.5 ${
                          isEmerald
                            ? 'bg-emerald-950/70 text-emerald-300 border border-emerald-500/40'
                            : isCyan
                            ? 'bg-cyan-950/70 text-cyan-300 border border-cyan-500/40'
                            : 'bg-purple-950/70 text-purple-300 border border-purple-500/40'
                        }`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse"></span>
                        {project.status}
                      </span>
                      <span className="text-xs text-slate-400 font-mono">
                        {project.category}
                      </span>
                    </div>

                    {/* Title and Tagline */}
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-white group-hover:text-cyan-300 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-cyan-400 font-mono mt-1 font-medium">
                        {project.tagline}
                      </p>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-slate-300 leading-relaxed font-normal">
                      {project.description}
                    </p>

                    {/* Key Architectural Bullets */}
                    <div className="space-y-2 pt-1">
                      {project.architecturalHighlights.slice(0, 2).map((highlight, hIdx) => (
                        <div key={hIdx} className="flex items-start gap-2.5 text-xs text-slate-300">
                          <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {project.techStack.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 rounded-lg text-xs font-mono bg-gray-900/90 text-slate-300 border border-gray-800 group-hover:border-gray-700 transition"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                  </div>

                  {/* Right Action & Architecture Panel */}
                  <div className="lg:col-span-4 flex flex-col gap-4 lg:pl-6 lg:border-l lg:border-gray-800/80 justify-between h-full">
                    
                    {/* Visual Icon / Mock Preview Tile */}
                    <div className="p-5 rounded-2xl bg-gray-900/80 border border-gray-800 flex items-center justify-between">
                      <div className="flex items-center gap-3.5">
                        <div className="p-3 rounded-xl bg-gray-950 border border-gray-800">
                          {PROJECT_ICONS[project.id] || <Cpu className="w-6 h-6 text-cyan-400" />}
                        </div>
                        <div>
                          <div className="text-xs font-mono text-slate-400">System Architecture</div>
                          <div className="text-xs font-bold text-white mt-0.5">Production Ready</div>
                        </div>
                      </div>
                      <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></div>
                    </div>

                    {/* Quick Metrics */}
                    {project.metrics && (
                      <div className="grid grid-cols-2 gap-2 text-center font-mono">
                        <div className="p-2.5 rounded-xl bg-gray-900/60 border border-gray-800/60">
                          <div className="text-xs font-bold text-cyan-300">{project.metrics[0].value}</div>
                          <div className="text-[10px] text-slate-400 mt-0.5">{project.metrics[0].label}</div>
                        </div>
                        <div className="p-2.5 rounded-xl bg-gray-900/60 border border-gray-800/60">
                          <div className="text-xs font-bold text-emerald-300">{project.metrics[1].value}</div>
                          <div className="text-[10px] text-slate-400 mt-0.5">{project.metrics[1].label}</div>
                        </div>
                      </div>
                    )}

                    {/* Action Triggers */}
                    <div className="space-y-2.5 pt-2">
                      <button
                        id={`explore-btn-${project.id}`}
                        onClick={() => setSelectedProject(project)}
                        className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-cyan-500/15 to-emerald-500/15 hover:from-cyan-500/25 hover:to-emerald-500/25 border border-cyan-500/30 text-cyan-300 font-mono text-xs font-semibold transition-all flex items-center justify-center gap-2 hover:border-cyan-500/50"
                      >
                        <Cpu className="w-4 h-4 text-cyan-400" />
                        <span>View Architecture & Code</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>

                      <div className="flex gap-2">
                        {project.liveDemoUrl && (
                          <a
                            href="#contact"
                            className="flex-1 py-2.5 px-3 rounded-xl bg-gray-900/90 hover:bg-gray-850 text-slate-200 border border-gray-800 text-xs font-mono text-center flex items-center justify-center gap-1.5 transition hover:border-gray-700"
                          >
                            <ExternalLink className="w-3.5 h-3.5 text-emerald-400" />
                            <span>Live Demo</span>
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="py-2.5 px-3.5 rounded-xl bg-gray-900/90 hover:bg-gray-850 text-slate-200 border border-gray-800 text-xs font-mono flex items-center justify-center transition hover:border-cyan-500/40 hover:text-cyan-400"
                            title={`View ${project.title} on GitHub (@m-zoyanshah)`}
                          >
                            <Github className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>

                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Deep-Dive Architecture Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
