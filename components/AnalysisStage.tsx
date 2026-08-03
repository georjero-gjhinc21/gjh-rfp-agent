"use client";

import clsx from "clsx";
import type { AnalysisResult } from "@/lib/types";
import StampBadge from "./StampBadge";

const PRIORITY_LABEL: Record<string, string> = {
  must: "Must",
  should: "Should",
  nice: "Nice to have",
};

const PRIORITY_ORDER = ["must", "should", "nice"];

export default function AnalysisStage({
  analysis,
  onContinue,
}: {
  analysis: AnalysisResult;
  onContinue: () => void;
}) {
  const grouped = PRIORITY_ORDER.map((p) => ({
    priority: p,
    items: analysis.requirements.filter((r) => r.priority === p),
  })).filter((g) => g.items.length > 0);

  return (
    <div className="p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft mb-1">
            {analysis.issuingOrganization}
          </p>
          <h2 className="font-display text-xl font-semibold text-ink">{analysis.rfpTitle}</h2>
          <p className="font-mono text-[12px] text-ink-soft mt-1">
            Deadline: {analysis.dueDate}
          </p>
        </div>
        <StampBadge variant="stamp" animate>
          Analyzed
        </StampBadge>
      </div>

      <div>
        <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft mb-2">
          Summary brief
        </h3>
        <p className="text-[14px] leading-relaxed text-ink">{analysis.summary}</p>
      </div>

      <div>
        <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft mb-2">
          Requirements ledger
        </h3>
        <div className="border border-paper-line rounded-sm divide-y divide-paper-line overflow-hidden">
          {grouped.map((group) => (
            <div key={group.priority}>
              <div className="bg-paper-dim px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-soft">
                {PRIORITY_LABEL[group.priority]} · {group.items.length}
              </div>
              {group.items.map((r) => (
                <div key={r.id} className="flex gap-3 px-4 py-2.5 items-start">
                  <span
                    className={clsx(
                      "shrink-0 mt-1 h-1.5 w-1.5 rounded-full",
                      r.priority === "must" && "bg-alert",
                      r.priority === "should" && "bg-seal",
                      r.priority === "nice" && "bg-stamp"
                    )}
                  />
                  <div className="min-w-0">
                    <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-soft/70 mr-2">
                      {r.category}
                    </span>
                    <span className="text-[13.5px] text-ink">{r.description}</span>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={onContinue}
        className="w-full sm:w-auto rounded-sm bg-stamp px-6 py-2.5 font-medium text-[14px] text-paper hover:bg-stamp-dim transition-colors"
      >
        Continue to Questions ({analysis.questions.length})
      </button>
    </div>
  );
}
