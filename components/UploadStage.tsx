"use client";

import { useCallback, useRef, useState } from "react";
import clsx from "clsx";
import { FileText, Upload, X, Loader2 } from "lucide-react";
import ModelSelector from "./ModelSelector";

export default function UploadStage({
  modelId,
  onModelChange,
  file,
  onFileChange,
  onAnalyze,
  analyzing,
  error,
}: {
  modelId: string;
  onModelChange: (id: string) => void;
  file: File | null;
  onFileChange: (f: File | null) => void;
  onAnalyze: () => void;
  analyzing: boolean;
  error: string | null;
}) {
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = useCallback(
    (files: FileList | null) => {
      const f = files?.[0];
      if (!f) return;
      if (f.type !== "application/pdf") return;
      onFileChange(f);
    },
    [onFileChange]
  );

  return (
    <div className="p-6 sm:p-8 space-y-6">
      <div>
        <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft mb-2">
          Step 01 — Select model
        </h2>
        <ModelSelector value={modelId} onChange={onModelChange} disabled={analyzing} />
      </div>

      <div>
        <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft mb-2">
          Step 02 — Upload RFP (PDF)
        </h2>
        <p className="text-[13px] text-ink-soft mb-3 leading-relaxed">
          The agent reads the full document, extracts requirements, and drafts a summary
          and clarifying questions — all in one pass.
        </p>

        {!file ? (
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              handleFiles(e.dataTransfer.files);
            }}
            onClick={() => inputRef.current?.click()}
            className={clsx(
              "flex flex-col items-center justify-center gap-3 rounded-sm border-2 border-dashed px-6 py-14 text-center cursor-pointer transition-colors",
              dragOver ? "border-stamp bg-stamp-tint" : "border-paper-line hover:border-ink-soft/50"
            )}
          >
            <Upload className="h-6 w-6 text-ink-soft" strokeWidth={1.5} />
            <p className="text-[14px] text-ink">
              Drop the RFP here, or{" "}
              <span className="text-stamp font-medium underline underline-offset-2">browse files</span>
            </p>
            <p className="font-mono text-[11px] text-ink-soft/70 uppercase tracking-[0.1em]">
              PDF only
            </p>
            <input
              ref={inputRef}
              type="file"
              accept="application/pdf"
              className="hidden"
              onChange={(e) => handleFiles(e.target.files)}
            />
          </div>
        ) : (
          <div className="flex items-center gap-3 rounded-sm border border-paper-line bg-paper-dim px-4 py-3">
            <FileText className="h-5 w-5 text-stamp shrink-0" strokeWidth={1.5} />
            <div className="min-w-0 flex-1">
              <p className="text-[14px] text-ink truncate">{file.name}</p>
              <p className="font-mono text-[11px] text-ink-soft">
                {(file.size / 1024).toFixed(0)} KB
              </p>
            </div>
            {!analyzing && (
              <button
                type="button"
                onClick={() => onFileChange(null)}
                aria-label="Remove file"
                className="text-ink-soft hover:text-alert transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        )}
      </div>

      {error && (
        <p className="text-[13px] text-alert bg-alert-tint border border-alert/30 rounded-sm px-3 py-2">
          {error}
        </p>
      )}

      <button
        type="button"
        disabled={!file || analyzing}
        onClick={onAnalyze}
        className={clsx(
          "w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-sm px-6 py-2.5 font-medium text-[14px] transition-colors",
          !file || analyzing
            ? "bg-paper-line text-ink-soft/60 cursor-not-allowed"
            : "bg-stamp text-paper hover:bg-stamp-dim"
        )}
      >
        {analyzing ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Reading document…
          </>
        ) : (
          "Analyze RFP"
        )}
      </button>
    </div>
  );
}
