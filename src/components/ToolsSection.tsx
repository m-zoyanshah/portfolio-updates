import React, { useState } from 'react';
import {
  Layout,
  Palette,
  Terminal,
  Wind,
  Sparkles,
  Cpu,
  Brain,
  Route,
  Share2,
  Network,
  Code2,
  GitBranch,
  Monitor,
  Smartphone,
  Server,
  Layers,
  Search
} from 'lucide-react';
import { TOOLS_DATA } from '../data/portfolioData';
import { ToolItem } from '../types';

const TOOL_ICONS: Record<string, React.ReactNode> = {
  FileCode: <Layout className="w-5 h-5 text-cyan-400" />,
  Palette: <Palette className="w-5 h-5 text-cyan-400" />,
  Terminal: <Terminal className="w-5 h-5 text-cyan-400" />,
  Wind: <Wind className="w-5 h-5 text-emerald-400" />,
  Sparkles: <Sparkles className="w-5 h-5 text-amber-400" />,
  Cpu: <Cpu className="w-5 h-5 text-emerald-400" />,
  Brain: <Brain className="w-5 h-5 text-emerald-400" />,
  Route: <Route className="w-5 h-5 text-cyan-400" />,
  Share2: <Share2 className="w-5 h-5 text-purple-400" />,
  Network: <Network className="w-5 h-5 text-cyan-400" />,
  Code2: <Code2 className="w-5 h-5 text-purple-400" />,
  GitBranch: <GitBranch className="w-5 h-5 text-purple-400" />,
  Monitor: <Monitor className="w-5 h-5 text-cyan-400" />,
  Smartphone: <Smartphone className="w-5 h-5 text-slate-300" />,
  Server: <Server className="w-5 h-5 text-amber-400" />,
};

export const ToolsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'frontend' | 'backend-ai' | 'workflow'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTools = TOOLS_DATA.filter((tool) => {
    const matchesCategory = activeCategory === 'all' || tool.category === activeCategory;
    const matchesSearch =
      tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.tag.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categories = [
    { id: 'all', label: 'All Technologies' },
    { id: 'frontend', label: 'Frontend UI' },
    { id: 'backend-ai', label: 'Backend & AI' },
    { id: 'workflow', label: 'Environment & Workflow' },
  ];

  return (
    <section id="tools" className="py-24 relative overflow-hidden">
      {/* Background Decorative Blob */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-cyan-950/20 rounded-full blur-[140px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/50 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-3">
            <Layers className="w-3.5 h-3.5 text-cyan-400" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Tools I reach for <span className="text-gradient-cyan-emerald">daily</span>
          </h2>
          <p className="text-slate-400 mt-4 text-sm sm:text-base leading-relaxed">
            The programming languages, frameworks, AI APIs, and developer workflows I leverage to engineer responsive web applications and automated system pipelines.
          </p>
        </div>

        {/* Filters & Search Control Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-gray-800/80">
          
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                id={`filter-category-${cat.id}`}
                onClick={() => setActiveCategory(cat.id as any)}
                className={`px-4 py-2 rounded-xl text-xs font-medium transition-all duration-200 ${
                  activeCategory === cat.id
                    ? 'bg-gradient-to-r from-cyan-500 to-emerald-500 text-gray-950 font-bold shadow-lg shadow-cyan-500/20 scale-[1.02]'
                    : 'bg-gray-900/80 hover:bg-gray-800 text-slate-300 border border-gray-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              id="tool-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search stack (e.g., Python, Tailwind)..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-gray-900/90 border border-gray-800 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition font-mono"
            />
          </div>
        </div>

        {/* Tools Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTools.map((tool) => (
            <div
              key={tool.id}
              id={`tool-card-${tool.id}`}
              className="group glass-panel rounded-2xl p-6 border border-gray-800/70 hover:border-cyan-500/50 hover:shadow-[0_0_25px_rgba(6,182,212,0.15)] transition-all duration-300 transform hover:-translate-y-1 relative flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-xl bg-gray-900/90 border border-gray-800 group-hover:border-cyan-500/30 transition-colors">
                    {TOOL_ICONS[tool.iconName] || <Cpu className="w-5 h-5 text-cyan-400" />}
                  </div>

                  <div className="flex items-center gap-2">
                    {tool.badge && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-cyan-950/80 text-cyan-300 border border-cyan-800/60">
                        {tool.badge}
                      </span>
                    )}
                    <span className="text-[11px] font-mono text-slate-400 px-2.5 py-0.5 rounded bg-gray-900/90 border border-gray-800">
                      {tool.level}
                    </span>
                  </div>
                </div>

                <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors flex items-center gap-2">
                  {tool.name}
                </h3>

                <p className="text-xs text-slate-300/80 mt-2 leading-relaxed">
                  {tool.description}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-gray-800/60 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span className="text-emerald-400/90">{tool.categoryLabel}</span>
                <span className="text-slate-500">#{tool.tag}</span>
              </div>
            </div>
          ))}
        </div>

        {filteredTools.length === 0 && (
          <div className="text-center py-16 glass-panel rounded-2xl border border-gray-800">
            <p className="text-slate-400 text-sm font-mono">No matching tools found for "{searchQuery}".</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="mt-3 text-xs text-cyan-400 hover:underline font-mono"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
