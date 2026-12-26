import React, { useState } from 'react';
import { PrismLight as SyntaxHighlighter } from 'react-syntax-highlighter';
import json from 'react-syntax-highlighter/dist/esm/languages/prism/json';
import python from 'react-syntax-highlighter/dist/esm/languages/prism/python';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

// Register only the languages the guides use; the full Prism build adds ~200 KB gzipped
SyntaxHighlighter.registerLanguage('json', json);
SyntaxHighlighter.registerLanguage('python', python);

const customStyle = {
  ...vscDarkPlus,
  'pre[class*="language-"]': {
    ...vscDarkPlus['pre[class*="language-"]'],
    background: 'rgba(255,255,255,0.06)',
    margin: 0,
    borderRadius: 0,
    fontSize: '0.875rem',
    lineHeight: '1.7',
    whiteSpace: 'pre-wrap',
    wordBreak: 'break-word',
    overflowWrap: 'break-word',
    overflowX: 'hidden',
  },
  'code[class*="language-"]': {
    ...vscDarkPlus['code[class*="language-"]'],
    background: 'none',
    fontSize: '0.875rem',
    lineHeight: '1.7',
    whiteSpace: 'pre-wrap',
    wordBreak: 'break-word',
    overflowWrap: 'break-word',
  },
};

const CopyIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
  </svg>
);

const CheckIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

const PreTagWithSpacer = ({ children, ...props }) => (
  <pre {...props}>
    <span
      aria-hidden="true"
      style={{
        float: 'right',
        width: '2.5rem',
        height: '2.5rem',
        marginTop: '-1em',
        marginRight: '-1em',
      }}
    />
    {children}
  </pre>
);

const GuideCodeBlock = ({ language = 'text', children, label }) => {
  const [copied, setCopied] = useState(false);
  const code = typeof children === 'string' ? children.trim() : children;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard API unavailable */
    }
  };

  return (
    <div className="not-prose my-4 rounded-xl overflow-hidden border border-white/20 relative group">
      {label && (
        <div className="bg-white/5 border-b border-white/10 px-4 py-1.5 text-xs text-white/40 font-mono">
          {label}
        </div>
      )}
      <button
        type="button"
        onClick={handleCopy}
        className="absolute top-2 right-2 z-10 p-1.5 rounded-md bg-white/5 text-white/40 focus-visible:-outline-offset-2 in-[html:not([data-pointer])]:focus-visible:text-white cursor-pointer"
        aria-label="Copy code"
      >
        {copied ? <CheckIcon /> : <CopyIcon />}
      </button>
      <SyntaxHighlighter
        language={language}
        style={customStyle}
        showLineNumbers={false}
        wrapLongLines
        PreTag={PreTagWithSpacer}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
};

export default GuideCodeBlock;
