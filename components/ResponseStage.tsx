"use client";

import { useState } from "react";
import { Copy, Check, Download, RotateCcw } from "lucide-react";
import ReactMarkdown from "react-markdown";
import StampBadge from "./StampBadge";

export default function ResponseStage({
  draft,
  rfpTitle,
  onStartOver,
}: {
  draft: string;
  rfpTitle: string;
  onStartOver: () => void;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(draft);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleDownload = () => {
    const blob = new Blob([draft], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${rfpTitle.replace(/[^\w\- ]+/g, "").trim() || "proposal-response"}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-6 sm:p-8 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft">
          Step 04 — Proposal response
        </h2>
        <StampBadge variant="seal" animate>
          Drafted
        </StampBadge>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-sm border border-paper-line px-3 py-1.5 text-[13px] text-ink hover:bg-paper-dim transition-colors"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-stamp" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Copied" : "Copy"}
        </button>
        <button
          type="button"
          onClick={handleDownload}
          className="inline-flex items-center gap-1.5 rounded-sm border border-paper-line px-3 py-1.5 text-[13px] text-ink hover:bg-paper-dim transition-colors"
        >
          <Download className="h-3.5 w-3.5" />
          Download .md
        </button>
        <button
          type="button"
          onClick={onStartOver}
          className="inline-flex items-center gap-1.5 rounded-sm border border-paper-line px-3 py-1.5 text-[13px] text-ink-soft hover:bg-paper-dim transition-colors ml-auto"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Start a new docket
        </button>
      </div>

      <div className="prose-draft border border-paper-line rounded-sm bg-paper px-5 py-4 max-h-[60vh] overflow-y-auto">
        <ReactMarkdown>{draft}</ReactMarkdown>
      </div>
    </div>
  );
}
