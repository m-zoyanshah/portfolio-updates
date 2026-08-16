import React from 'react';
import { X, ExternalLink, Github, CheckCircle, Cpu, Zap, Code, Shield } from 'lucide-react';
import { ProjectItem } from '../types';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div
      id="project-detail-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto animate-fadeIn"
      onClick={onClose}
    >
      <div
        id="project-detail-modal-container"
        className="relative w-full max-w-3xl glass-panel rounded-3xl border border-gray-700/80 bg-gray-950 p-6 sm:p-8 shadow-2xl my-8 text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          id="close-project-modal-btn"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-gray-900 border border-gray-800 text-slate-400 hover:text-white hover:border-gray-700 transition"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="space-y-2 pr-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={`px-3 py-1 rounded-full text-xs font-mono font-semibold ${
                project.statusColor === 'emerald'
                  ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-500/40'
                  : project.statusColor === 'cyan'
                  ? 'bg-cyan-950/80 text-cyan-300 border border-cyan-500/40'
                  : 'bg-purple-950/80 text-purple-300 border border-purple-500/40'
              }`}
            >
              {project.status}
            </span>
            <span className="text-xs text-slate-400 font-mono">{project.category}</span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {project.title}
          </h3>
          <p className="text-sm font-medium text-cyan-400 font-mono">
            {project.subtitle}
          </p>
        </div>

        {/* Description */}
        <p className="text-sm text-slate-300 leading-relaxed mt-4">
          {project.description}
        </p>

        {/* Performance Metrics */}
        {project.metrics && (
          <div className="grid grid-cols-3 gap-3 my-6">
            {project.metrics.map((m, i) => (
              <div key={i} className="p-3.5 rounded-xl bg-gray-900/90 border border-gray-800 text-center">
                <div className="text-lg sm:text-xl font-mono font-bold text-cyan-300">{m.value}</div>
                <div className="text-[11px] text-slate-400 mt-0.5">{m.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* Architectural Highlights */}
        <div className="mt-6 space-y-3">
          <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Cpu className="w-4 h-4 text-emerald-400" /> Architectural & Engineering Feats
          </h4>
          <div className="space-y-2">
            {project.architecturalHighlights.map((feat, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 p-2.5 rounded-xl bg-gray-900/50 border border-gray-850">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Code Preview Snippet if available */}
        {project.codeSnippetPreview && (
          <div className="mt-6 space-y-2 font-mono">
            <h4 className="text-xs uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Code className="w-4 h-4 text-cyan-400" /> Core Module Snippet
            </h4>
            <div className="p-4 rounded-xl bg-gray-950 border border-gray-800/90 text-xs text-slate-300 overflow-x-auto">
              <pre><code>{project.codeSnippetPreview}</code></pre>
            </div>
          </div>
        )}

        {/* Tech Stack Pills */}
        <div className="mt-6">
          <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">Technologies Used</h4>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-lg text-xs font-mono bg-gray-900 border border-gray-800 text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Modal Action Buttons */}
        <div className="mt-8 pt-6 border-t border-gray-800/80 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 text-gray-950 font-bold text-xs flex items-center gap-2 hover:opacity-90 transition"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Launch Live Demo</span>
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2.5 rounded-xl bg-gray-900 hover:bg-gray-800 text-slate-200 border border-gray-800 text-xs font-mono flex items-center gap-2 transition"
              >
                <Github className="w-3.5 h-3.5" />
                <span>View Source</span>
              </a>
            )}
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-mono text-slate-400 hover:text-white"
          >
            Close Window
          </button>
        </div>

      </div>
    </div>
  );
};
