import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import type { ArticleCodeExample } from '../data/types';

export function CodeBlock({ example }: { example: ArticleCodeExample }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(example.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="my-7 border border-[#252B3A]/15 bg-[#252B3A] text-[#F7F4EE] overflow-hidden rounded-[2px]">
      <div className="flex items-center justify-between gap-4 px-4 py-2.5 border-b border-[#F7F4EE]/12 text-[12px]">
        <span className="text-[#D9CBB9] font-medium truncate">
          {example.label} · {example.language}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 text-[#D9CBB9] hover:text-[#FFFFFF] transition-colors shrink-0"
          aria-label="Copy code snippet"
        >
          {copied ? <Check className="w-3.5 h-3.5" aria-hidden="true" /> : <Copy className="w-3.5 h-3.5" aria-hidden="true" />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <pre className="p-5 overflow-x-auto text-[13px] leading-[1.65] font-mono text-[#F7F4EE]/95">
        <code>{example.code}</code>
      </pre>
    </div>
  );
}
