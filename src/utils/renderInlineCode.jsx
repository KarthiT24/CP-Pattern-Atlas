import React from 'react';

/**
 * Splits inline Markdown backtick spans (`code`) into styled <code> pills.
 * Unmatched backticks are rendered safely as plain text.
 */
export function renderInlineCode(text) {
  if (typeof text !== 'string' || !text.includes('`')) return text;

  const parts = text.split(/(`[^`]+`)/g);
  if (parts.length === 1) return text;

  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length >= 3) {
      return (
        <code key={idx} className="ux-inline-code">
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export function InlineText({ text, children }) {
  const value = text !== undefined ? text : children;
  if (typeof value !== 'string') return value ?? null;
  return <>{renderInlineCode(value)}</>;
}
