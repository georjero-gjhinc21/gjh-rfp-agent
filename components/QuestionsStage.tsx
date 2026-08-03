"use client";

import { Loader2 } from "lucide-react";
import type { AnalysisResult } from "@/lib/types";

export default function QuestionsStage({
  analysis,
  answers,
  onAnswerChange,
  onGenerate,
  generating,
  error,
}: {
  analysis: AnalysisResult;
  answers: Record<string, string>;
  onAnswerChange: (id: string, value: string) => void;
  onGenerate: () => void;
  generating: boolean;
  error: string | null;
}) {
  const answeredCount = analysis.questions.filter((q) => answers[q.id]?.trim()).length;

  return (
    <div className="p-6 sm:p-8 space-y-6">
      <div>
        <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft mb-1">
          Step 03 — Targeted questions
        </h2>
        <p className="text-[13px] text-ink-soft leading-relaxed">
          Answer what you can — unanswered items will be left for your team to fill in
          before submission. {answeredCount}/{analysis.questions.length} answered.
        </p>
      </div>

      <div className="space-y-5">
        {analysis.questions.map((q, i) => (
          <div key={q.id} className="border border-paper-line rounded-sm p-4">
            <div className="flex gap-2 items-start mb-1">
              <span className="font-mono text-[11px] text-stamp shrink-0 mt-0.5">
                Q{String(i + 1).padStart(2, "0")}
              </span>
              <p className="text-[14px] text-ink font-medium">{q.question}</p>
            </div>
            <p className="text-[12px] text-ink-soft mb-2 pl-[calc(1.6rem)]">{q.reason}</p>
            <textarea
              value={answers[q.id] ?? ""}
              onChange={(e) => onAnswerChange(q.id, e.target.value)}
              placeholder="Your answer…"
              rows={2}
              className="w-full resize-y rounded-sm border border-paper-line bg-paper px-3 py-2 text-[13.5px] text-ink placeholder:text-ink-soft/50 focus:outline-none focus:border-stamp focus:ring-1 focus:ring-stamp"
            />
          </div>
        ))}
      </div>

      {error && (
        <p className="text-[13px] text-alert bg-alert-tint border border-alert/30 rounded-sm px-3 py-2">
          {error}
        </p>
      )}

      <button
        type="button"
        onClick={onGenerate}
        disabled={generating}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-sm bg-stamp px-6 py-2.5 font-medium text-[14px] text-paper hover:bg-stamp-dim transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {generating ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Drafting response…
          </>
        ) : (
          "Generate Response"
        )}
      </button>
    </div>
  );
}
