import React, { useState } from 'react';
import { X, Copy, Check, Download, FileCode, CheckCircle2 } from 'lucide-react';
import { generateStandalonePortfolioHtml } from '../utils/generateSingleFileHtml';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ExportModal: React.FC<ExportModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const htmlContent = generateStandalonePortfolioHtml();
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(htmlContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleDownload = () => {
    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'muhammad_zoyan_portfolio.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      id="export-single-file-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl glass-panel rounded-3xl border border-gray-700/80 bg-gray-950 p-6 sm:p-8 shadow-2xl my-8 text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-gray-900 border border-gray-800 text-slate-400 hover:text-white transition"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="space-y-2 pr-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 text-cyan-300 text-xs font-mono border border-cyan-500/30">
            <FileCode className="w-3.5 h-3.5" />
            <span>Standalone Production Export</span>
          </div>
          <h3 className="text-2xl font-bold text-white tracking-tight">
            Single-File Portfolio HTML + Tailwind CDN
          </h3>
          <p className="text-xs sm:text-sm text-slate-400">
            Ready-to-deploy self-contained HTML file featuring embedded Tailwind CSS, Lucide icons, FontAwesome icons, responsive styling, and vanilla JavaScript handlers.
          </p>
        </div>

        {/* Quick action controls */}
        <div className="flex flex-wrap items-center gap-3 my-5">
          <button
            onClick={handleCopy}
            className="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-gray-950 font-bold text-xs flex items-center gap-2 transition shadow-lg shadow-cyan-500/20"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied to Clipboard!' : 'Copy Full HTML Code'}</span>
          </button>

          <button
            onClick={handleDownload}
            className="px-4 py-2.5 rounded-xl bg-gray-900 hover:bg-gray-800 border border-gray-700 text-slate-200 font-mono text-xs flex items-center gap-2 transition"
          >
            <Download className="w-4 h-4 text-emerald-400" />
            <span>Download .html File</span>
          </button>
        </div>

        {/* Code Preview Box */}
        <div className="rounded-2xl border border-gray-800 bg-gray-900/90 p-4 max-h-[350px] overflow-y-auto font-mono text-xs text-slate-300">
          <pre><code>{htmlContent}</code></pre>
        </div>

        <div className="mt-4 flex items-center justify-between text-xs text-slate-400 font-mono">
          <span>File size: ~18 KB standalone</span>
          <button
            onClick={onClose}
            className="text-cyan-400 hover:underline"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
};
