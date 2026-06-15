import { useState } from "react";
import { Copy, Check, Terminal } from "lucide-react";
import { cn } from "../../lib/utils";

interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
  copyable?: boolean;
}

export function DocsCodeBlock({ code, language = "plaintext", filename, copyable = true }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-6 overflow-hidden rounded-[24px] bg-[#0a152d] border border-slate-800 shadow-lg">
      {(filename || copyable) && (
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-slate-400" />
            {filename && <span className="text-xs font-medium text-slate-300">{filename}</span>}
          </div>
          {copyable && (
             <button 
               onClick={handleCopy}
               className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/60 transition hover:bg-white/10 hover:text-white"
             >
               {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
               {copied ? 'Copied!' : 'Copy'}
             </button>
          )}
        </div>
      )}
      <div className="overflow-x-auto p-5 text-[13px] leading-relaxed text-slate-300 font-mono scrollbar-hide">
        <pre className="m-0">
          <code>{code}</code>
        </pre>
      </div>
    </div>
  );
}
