import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { copyText } from "../lib/utils.js";

export default function CodeBlock({ code, lang = "python", title, className = "" }) {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    const ok = await copyText(code);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    }
  };

  return (
    <div className={`overflow-hidden rounded-[14px] border border-[#22304a] bg-[#0d1420] ${className}`}>
      <div className="flex items-center justify-between border-b border-[#1d2a3f] px-4 py-2">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#3b4a63]" />
          <span className="h-2 w-2 rounded-full bg-[#3b4a63]" />
          <span className="h-2 w-2 rounded-full bg-[#3b4a63]" />
          <span className="ml-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#7c8aa3]">
            {title || lang}
          </span>
        </div>
        <button
          type="button"
          onClick={onCopy}
          className="flex items-center gap-1.5 rounded-md px-2 py-1 font-mono text-[10.5px] uppercase tracking-wider text-[#8b98ae] transition hover:bg-white/5 hover:text-[#e6e9f0]"
        >
          {copied ? <Check size={12} /> : <Copy size={12} />}
          {copied ? "copied" : "copy"}
        </button>
      </div>
      <pre className="max-h-[560px] overflow-auto px-4 py-4 font-mono text-[12.5px] leading-[1.8] text-[#e6e9f0]">
        <code>{code}</code>
      </pre>
    </div>
  );
}
