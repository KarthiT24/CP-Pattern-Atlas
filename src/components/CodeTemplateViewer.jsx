import React, { useState, useEffect } from 'react';
import { Code2, Copy, Check } from 'lucide-react';

const LANGUAGES = [
  { id: 'rust', label: 'Rust', ext: 'solution.rs' },
  { id: 'cpp', label: 'C++', ext: 'solution.cpp' },
  { id: 'java', label: 'Java', ext: 'Solution.java' },
  { id: 'python', label: 'Python', ext: 'solution.py' },
];

export default function CodeTemplateViewer({
  templates,
  variantName,
  selectedLang = 'rust',
  onSelectLang,
}) {
  const [activeLang, setActiveLang] = useState(selectedLang);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedLang && selectedLang !== activeLang) {
      setActiveLang(selectedLang);
    }
  }, [selectedLang]);

  const handleLangClick = (langId) => {
    setActiveLang(langId);
    if (onSelectLang) onSelectLang(langId);
  };

  const code = templates[activeLang] || '';
  const lines = code.split('\n');
  const activeMeta = LANGUAGES.find((l) => l.id === activeLang) || LANGUAGES[0];

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="ux-panel overflow-hidden">
      {/* Clean IDE Toolbar */}
      <div
        className="flex flex-wrap items-center justify-between gap-2.5 px-3.5 sm:px-5 py-3 ux-inset border-b"
        style={{ borderColor: 'var(--border-card)' }}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="hidden sm:flex items-center gap-1.5 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <div className="flex items-center gap-2 min-w-0">
            <Code2 className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-primary)' }} />
            <span className="text-xs sm:text-sm font-extrabold ux-text-main truncate">
              {variantName}
            </span>
            <span className="hidden md:inline text-[11px] font-mono ux-text-muted shrink-0">
              — {activeMeta.ext}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
          <div className="flex p-1 rounded-xl ux-card">
            {LANGUAGES.map((lang) => (
              <button
                key={lang.id}
                onClick={() => handleLangClick(lang.id)}
                className={`px-2.5 sm:px-3 py-1.5 sm:py-1 rounded-lg text-xs font-extrabold transition ${
                  activeLang === lang.id ? 'ux-btn-primary shadow-sm' : 'ux-text-muted hover:opacity-80'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>

          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl ux-card text-xs font-extrabold hover:opacity-90 transition shrink-0"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" style={{ color: 'var(--positive-badge)' }} />
                <span style={{ color: 'var(--positive-badge)' }}>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Line-Numbered Semantic Code Surface */}
      <pre className="ux-code-block p-3.5 sm:p-5 overflow-x-auto font-mono text-[11px] sm:text-[13px] leading-relaxed m-0">
        <code className="block">
          <table className="w-full border-collapse">
            <tbody>
              {lines.map((line, idx) => (
                <tr key={idx} className="hover:bg-white/5 transition-colors">
                  <td className="pr-4 text-right select-none opacity-35 w-8 align-top">
                    {idx + 1}
                  </td>
                  <td className="whitespace-pre">{line || ' '}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </code>
      </pre>
    </div>
  );
}
