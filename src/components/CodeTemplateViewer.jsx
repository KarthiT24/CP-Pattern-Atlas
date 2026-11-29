import React, { useState, useRef, useEffect } from 'react';
import { Code2, Copy, Check } from 'lucide-react';

const LANGUAGES = [
  { id: 'cpp', label: 'C++ (Competitive Standard)' },
  { id: 'python', label: 'Python 3' },
  { id: 'java', label: 'Java' },
];

export default function CodeTemplateViewer({ templates, variantName }) {
  const [activeLang, setActiveLang] = useState('cpp');
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const code = templates[activeLang] || '';

  const handleCopy = () => {
    navigator.clipboard?.writeText(code);
    setCopied(true);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="rounded-3xl ux-card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-5 ux-inset border-b" style={{ borderColor: 'var(--border-card)' }}>
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl ux-badge-primary">
            <Code2 className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-base sm:text-lg font-extrabold ux-text-main">
              Copy-Ready Template: {variantName}
            </h4>
            <p className="text-xs ux-text-muted">
              Standardized competitive programming boilerplate with overflow-safe types
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex p-1 rounded-xl ux-card">
            {LANGUAGES.map((lang) => (
              <button
                key={lang.id}
                onClick={() => setActiveLang(lang.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition ${
                  activeLang === lang.id ? 'ux-btn-primary shadow-sm' : 'ux-text-muted'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>

          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl ux-card text-xs font-extrabold hover:opacity-90 transition"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" style={{ color: 'var(--positive-badge)' }} />
                <span style={{ color: 'var(--positive-badge)' }}>Copied!</span>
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

      <pre className="p-6 sm:p-8 text-xs sm:text-sm font-mono ux-code-block overflow-x-auto leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}
