import clsx from "clsx";

type Variant = "stamp" | "seal" | "alert";

const VARIANT_STYLES: Record<Variant, string> = {
  stamp: "border-stamp text-stamp",
  seal: "border-seal text-seal",
  alert: "border-alert text-alert",
};

export default function StampBadge({
  children,
  variant = "stamp",
  animate = false,
  className,
}: {
  children: React.ReactNode;
  variant?: Variant;
  animate?: boolean;
  className?: string;
}) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1.5 rounded-sm border-2 px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.14em] -rotate-2 select-none",
        VARIANT_STYLES[variant],
        animate && "stamp-pop",
        className
      )}
    >
      {children}
    </span>
  );
}
