import React, { useState } from 'react';
import { Check, Copy, Download, X } from 'lucide-react';
import { STANDALONE_CSS, STANDALONE_HTML, STANDALONE_JS } from '../data/standaloneExport';

interface CodeExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type CodeTab = 'html' | 'css' | 'js';

export const CodeExportModal: React.FC<CodeExportModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<CodeTab>('html');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const fileMap: Record<CodeTab, { filename: string; content: string; mime: string }> = {
    html: { filename: 'index.html', content: STANDALONE_HTML, mime: 'text/html' },
    css: { filename: 'styles.css', content: STANDALONE_CSS, mime: 'text/css' },
    js: { filename: 'script.js', content: STANDALONE_JS, mime: 'text/javascript' },
  };

  const currentFile = fileMap[activeTab];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentFile.content);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([currentFile.content], { type: currentFile.mime });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = currentFile.filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="code-modal-title">
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#D59638]/40 bg-[#120B07] text-[#FAF5EE] shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D59638]/20 px-6 py-4">
          <div>
            <h2 id="code-modal-title" className="text-lg font-bold text-white">
              Standalone HTML, CSS &amp; JavaScript Code
            </h2>
            <p className="text-xs text-[#C9B9A6]">
              Ready-to-host static files matching your SE7EN COFFEE single-page layout.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-[#C9B9A6] transition-colors hover:bg-white/5 hover:text-white"
            aria-label="Close code modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0C0705] px-6 py-3">
          <div className="flex items-center gap-1 rounded-lg bg-[#1A110C] p-1" role="tablist">
            {(['html', 'css', 'js'] as CodeTab[]).map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeTab === tab}
                onClick={() => {
                  setActiveTab(tab);
                  setCopied(false);
                }}
                className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  activeTab === tab
                    ? 'bg-[#E5A946] text-[#160E08]'
                    : 'text-[#C9B9A6] hover:text-white'
                }`}
              >
                {fileMap[tab].filename}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#D59638]/35 bg-[#1A110C] px-3.5 py-2 text-xs font-semibold text-[#F4C86C] transition-colors hover:bg-[#D59638]/15 whitespace-nowrap"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied' : `Copy ${currentFile.filename}`}
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="gold-gradient-bg inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold text-[#160E08] transition-transform hover:brightness-105 whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" />
              Download
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto bg-[#080504] p-6">
          <pre className="font-mono text-xs leading-relaxed text-[#EFE4D6] whitespace-pre-wrap break-words">
            <code>{currentFile.content}</code>
          </pre>
        </div>
      </div>
    </div>
  );
};
