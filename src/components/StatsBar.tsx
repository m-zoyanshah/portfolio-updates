import React from 'react';
import { Layout, Smartphone, Sparkles, Bot, ShieldCheck, Zap } from 'lucide-react';
import { STATS_DATA } from '../data/portfolioData';

const ICONS_MAP: Record<string, React.ReactNode> = {
  Layout: <Layout className="w-5 h-5 text-cyan-400" />,
  Smartphone: <Smartphone className="w-5 h-5 text-emerald-400" />,
  Sparkles: <Sparkles className="w-5 h-5 text-purple-400" />,
  Bot: <Bot className="w-5 h-5 text-amber-400" />,
};

export const StatsBar: React.FC = () => {
  return (
    <section id="stats" className="border-y border-gray-800/80 bg-gray-950/60 py-12 relative overflow-hidden">
      {/* Background Accent Gradients */}
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-transparent to-emerald-500/5 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS_DATA.map((item) => {
            const accentClasses =
              item.accent === 'cyan'
                ? 'text-cyan-400 group-hover:border-cyan-500/50 group-hover:shadow-[0_0_20px_rgba(6,182,212,0.15)]'
                : item.accent === 'emerald'
                ? 'text-emerald-400 group-hover:border-emerald-500/50 group-hover:shadow-[0_0_20px_rgba(16,185,129,0.15)]'
                : item.accent === 'purple'
                ? 'text-purple-400 group-hover:border-purple-500/50 group-hover:shadow-[0_0_20px_rgba(168,85,247,0.15)]'
                : 'text-amber-400 group-hover:border-amber-500/50 group-hover:shadow-[0_0_20px_rgba(245,158,11,0.15)]';

            return (
              <div
                key={item.id}
                id={`stat-card-${item.id}`}
                className={`group glass-panel rounded-2xl p-6 border border-gray-800/70 transition-all duration-300 transform hover:-translate-y-1 ${accentClasses}`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2.5 rounded-xl bg-gray-900/90 border border-gray-800 flex items-center justify-center">
                    {ICONS_MAP[item.iconName] || <Zap className="w-5 h-5 text-cyan-400" />}
                  </div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 px-2 py-0.5 rounded bg-gray-900 border border-gray-800">
                    Metric
                  </span>
                </div>

                <div className="text-3xl sm:text-4xl font-extrabold font-mono tracking-tight text-white group-hover:scale-105 transition-transform duration-200">
                  <span className={item.accent === 'cyan' ? 'text-cyan-400' : item.accent === 'emerald' ? 'text-emerald-400' : item.accent === 'purple' ? 'text-purple-400' : 'text-amber-400'}>
                    {item.value}
                  </span>
                </div>

                <div className="text-sm font-semibold text-slate-100 mt-1">
                  {item.label}
                </div>

                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
