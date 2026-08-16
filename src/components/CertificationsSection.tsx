import React from 'react';
import { Award, GitMerge, CheckCircle2, ShieldCheck, ExternalLink, Bookmark } from 'lucide-react';
import { CERTIFICATIONS_DATA } from '../data/portfolioData';

const CERT_ICONS: Record<string, React.ReactNode> = {
  Award: <Award className="w-6 h-6 text-cyan-400" />,
  GitMerge: <GitMerge className="w-6 h-6 text-emerald-400" />,
  CheckCircle2: <CheckCircle2 className="w-6 h-6 text-purple-400" />,
};

export const CertificationsSection: React.FC = () => {
  return (
    <section id="certifications" className="py-24 relative overflow-hidden">
      {/* Ambient background blur */}
      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-purple-950/20 rounded-full blur-[130px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-950/50 border border-purple-500/30 text-purple-300 text-xs font-mono mb-3">
            <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />
            <span>Honors & Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Recognition & <span className="text-gradient-purple-cyan">Certifications</span>
          </h2>
          <p className="text-slate-400 mt-4 text-sm sm:text-base leading-relaxed">
            Formally accredited master credentials and validated community contributions across full-stack web development and applied AI architectures.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CERTIFICATIONS_DATA.map((cert) => (
            <div
              key={cert.id}
              id={`cert-card-${cert.id}`}
              className="group glass-panel rounded-3xl p-7 border border-gray-800/80 hover:border-purple-500/50 hover:shadow-[0_0_30px_rgba(168,85,247,0.15)] transition-all duration-300 transform hover:-translate-y-1.5 flex flex-col justify-between"
            >
              <div>
                {/* Card Top Row */}
                <div className="flex items-start justify-between mb-5">
                  <div className="p-3.5 rounded-2xl bg-gray-900/90 border border-gray-800 group-hover:border-purple-500/30 transition-colors shadow-inner">
                    {CERT_ICONS[cert.iconName] || <Award className="w-6 h-6 text-cyan-400" />}
                  </div>

                  <div className="flex flex-col items-end gap-1">
                    <span className="px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-purple-950/80 text-purple-300 border border-purple-500/30">
                      {cert.badge}
                    </span>
                    <span className="text-[10px] font-mono text-slate-500">
                      {cert.date}
                    </span>
                  </div>
                </div>

                {/* Title and Issuer */}
                <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors leading-snug">
                  {cert.title}
                </h3>
                <div className="text-xs font-mono text-emerald-400 font-semibold mt-1">
                  {cert.issuer}
                </div>

                {/* Description */}
                <p className="text-xs text-slate-300/85 mt-3 leading-relaxed">
                  {cert.description}
                </p>

                {/* Skill Chips */}
                <div className="flex flex-wrap gap-1.5 mt-5">
                  {cert.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-gray-900 text-slate-300 border border-gray-800"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer */}
              <div className="mt-6 pt-4 border-t border-gray-800/70 flex items-center justify-between text-xs font-mono text-slate-400">
                {cert.credentialId ? (
                  <span className="text-slate-400">ID: {cert.credentialId}</span>
                ) : (
                  <span className="text-slate-400">Verified Activity</span>
                )}
                <div className="flex items-center gap-1 text-cyan-400 text-[11px]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Authenticated</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
