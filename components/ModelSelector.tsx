"use client";

import clsx from "clsx";
import { MODELS } from "@/lib/models";

export default function ModelSelector({
  value,
  onChange,
  disabled,
}: {
  value: string;
  onChange: (id: string) => void;
  disabled?: boolean;
}) {
  return (
    <div className="border border-paper-line rounded-sm overflow-hidden">
      <div className="flex items-center justify-between bg-paper-dim px-4 py-2 border-b border-paper-line">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft">
          Model requisition
        </span>
        <span className="font-mono text-[11px] text-ink-soft/70">$ / 1M tok, in–out</span>
      </div>
      <div role="radiogroup" aria-label="Select a model" className="divide-y divide-paper-line">
        {MODELS.map((m) => {
          const selected = m.id === value;
          return (
            <button
              key={m.id}
              type="button"
              role="radio"
              aria-checked={selected}
              disabled={disabled}
              onClick={() => onChange(m.id)}
              className={clsx(
                "w-full flex items-center gap-4 px-4 py-3 text-left transition-colors",
                selected ? "bg-stamp-tint" : "hover:bg-paper-dim/70",
                disabled && "opacity-60 cursor-not-allowed"
              )}
            >
              <span
                className={clsx(
                  "shrink-0 h-3.5 w-3.5 rounded-full border-2 flex items-center justify-center",
                  selected ? "border-stamp" : "border-ink-soft/40"
                )}
              >
                {selected && <span className="h-1.5 w-1.5 rounded-full bg-stamp" />}
              </span>

              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-2">
                  <span className="font-display font-semibold text-[15px] text-ink">{m.label}</span>
                  {m.recommended && (
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-seal border border-seal rounded-sm px-1.5 py-0.5">
                      Recommended
                    </span>
                  )}
                </span>
                <span className="block text-[13px] text-ink-soft mt-0.5">{m.tagline}</span>
              </span>

              <span className="shrink-0 font-mono text-[12px] text-ink-soft text-right tabular-nums">
                ${m.inputPrice.toFixed(2)} / ${m.outputPrice.toFixed(2)}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
