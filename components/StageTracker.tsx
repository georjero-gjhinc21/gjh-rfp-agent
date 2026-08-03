"use client";

import clsx from "clsx";
import type { StageId } from "@/lib/types";

const STAGES: { id: StageId; num: string; label: string }[] = [
  { id: "intake", num: "01", label: "Intake" },
  { id: "analysis", num: "02", label: "Analysis" },
  { id: "inquiry", num: "03", label: "Inquiry" },
  { id: "response", num: "04", label: "Response" },
];

export default function StageTracker({
  current,
  reached,
  onSelect,
}: {
  current: StageId;
  reached: StageId[];
  onSelect: (id: StageId) => void;
}) {
  const currentIdx = STAGES.findIndex((s) => s.id === current);

  return (
    <div className="flex items-stretch border-b border-paper-line bg-paper-dim/60">
      {STAGES.map((stage, i) => {
        const isCurrent = stage.id === current;
        const isDone = i < currentIdx;
        const isReachable = reached.includes(stage.id);

        return (
          <button
            key={stage.id}
            type="button"
            disabled={!isReachable}
            onClick={() => onSelect(stage.id)}
            className={clsx(
              "group relative flex-1 px-3 py-3 text-left transition-colors sm:px-5",
              isReachable ? "cursor-pointer" : "cursor-not-allowed",
              isCurrent && "bg-paper"
            )}
          >
            {isCurrent && (
              <span className="absolute inset-x-0 top-0 h-[3px] bg-stamp" />
            )}
            <div className="flex items-center gap-2">
              <span
                className={clsx(
                  "font-mono text-[11px] tabular-nums",
                  isCurrent ? "text-stamp font-semibold" : isDone ? "text-ink-soft" : "text-ink-soft/50"
                )}
              >
                {stage.num}
              </span>
              <span
                className={clsx(
                  "font-mono text-[11px] uppercase tracking-[0.12em]",
                  isCurrent ? "text-ink font-semibold" : isDone ? "text-ink-soft" : "text-ink-soft/50"
                )}
              >
                {stage.label}
              </span>
              {isDone && (
                <svg viewBox="0 0 20 20" fill="none" className="h-3 w-3 text-stamp">
                  <path d="M4 10.5L8 14.5L16 5.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}
