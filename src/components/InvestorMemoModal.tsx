import React, { useState } from 'react';
import type { FinancialState, SimulationResult } from '../types';
import { generateMarkdownMemo, generateWhatsAppSummary } from '../lib/memoGenerator';
import { X, Copy, Check, MessageSquare, FileText, Building } from 'lucide-react';

interface InvestorMemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  state: FinancialState;
  result: SimulationResult;
  shareUrl: string;
}

export const InvestorMemoModal: React.FC<InvestorMemoModalProps> = ({
  isOpen,
  onClose,
  state,
  result,
  shareUrl,
}) => {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState<'markdown' | 'whatsapp'>('markdown');
  const [companyName, setCompanyName] = useState('Runway Labs');
  const [copied, setCopied] = useState(false);

  const markdownMemo = generateMarkdownMemo(state, result, {
    companyName,
    shareUrl,
  });

  const whatsappMemo = generateWhatsAppSummary(state, result, {
    companyName,
    shareUrl,
  });

  const activeContent = activeTab === 'markdown' ? markdownMemo : whatsappMemo;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = activeContent;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/85">
      <div
        className="bg-[var(--card-surface)] border border-white/[0.08] rounded-t-2xl sm:rounded-xl max-w-2xl w-full shadow-lg overflow-hidden flex flex-col max-h-[92dvh] sm:max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-5 py-3.5 sm:py-4 border-b border-white/[0.06]">
          <div>
            <h3 className="text-sm font-semibold text-white tracking-tight flex items-center gap-2 text-balance">
              <FileText className="w-4 h-4 text-zinc-400 shrink-0" /> Executive and investor memo export
            </h3>
            <p className="text-[11px] text-zinc-400 mt-0.5 text-pretty">
              Instant standardized updates for Notion, WhatsApp, Slack, or board communications
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 min-h-[36px] min-w-[36px] flex items-center justify-center text-zinc-400 hover:text-white rounded-lg hover:bg-white/[0.04] transition-colors duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-emerald-400 disabled:opacity-50 disabled:cursor-not-allowed shrink-0 ml-2"
            aria-label="Close memo dialog"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Company Name & Format Switcher */}
        <div className="px-4 sm:px-5 py-3 bg-zinc-900/40 border-b border-white/[0.06] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 sm:gap-3">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Building className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
            <input
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="Company Name"
              className="px-2.5 py-1.5 text-xs bg-zinc-900 border border-white/[0.08] rounded-md text-white font-medium focus:outline-none focus:border-white/20 focus-visible:ring-1 focus-visible:ring-emerald-400 w-full sm:w-48"
            />
          </div>

          <div className="flex items-center gap-1 bg-zinc-900 p-0.5 rounded-lg border border-white/[0.08] self-stretch sm:self-auto justify-stretch">
            <button
              onClick={() => setActiveTab('markdown')}
              className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3 py-1.5 sm:py-1 text-xs font-medium rounded-md transition-colors duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-emerald-400 disabled:opacity-50 disabled:cursor-not-allowed ${
                activeTab === 'markdown'
                  ? 'bg-zinc-800 text-white shadow-xs border border-white/[0.08]'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Markdown</span>
            </button>
            <button
              onClick={() => setActiveTab('whatsapp')}
              className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3 py-1.5 sm:py-1 text-xs font-medium rounded-md transition-colors duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-emerald-400 disabled:opacity-50 disabled:cursor-not-allowed ${
                activeTab === 'whatsapp'
                  ? 'bg-zinc-800 text-white shadow-xs border border-white/[0.08]'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </button>
          </div>
        </div>

        {/* Formatted Code View */}
        <div className="p-4 sm:p-5 overflow-y-auto font-mono text-xs bg-[var(--canvas)] text-zinc-300 flex-1 leading-relaxed whitespace-pre-wrap select-all">
          {activeContent}
        </div>

        {/* Footer Actions */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between px-4 sm:px-5 py-3 sm:py-3.5 bg-zinc-900/60 border-t border-white/[0.06] gap-2.5">
          <span className="text-[11px] text-zinc-400 text-center sm:text-left">
            {activeTab === 'markdown' ? 'Notion and Slack Markdown ready' : 'WhatsApp single-click bolding'}
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="flex-1 sm:flex-none px-3.5 py-2 sm:py-1.5 text-xs text-zinc-400 hover:text-white transition-colors duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-emerald-400 disabled:opacity-50 disabled:cursor-not-allowed text-center"
            >
              Cancel
            </button>
            <button
              onClick={handleCopy}
              className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 sm:py-1.5 text-xs font-semibold rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 shadow-sm transition-colors duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-emerald-400 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700 font-medium">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-zinc-700" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
