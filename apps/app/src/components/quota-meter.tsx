import { cn } from "@stepfield/ui/cn";

export function formatLimitLabel(used: number, limit: number | null): string {
  return limit === null ? `${used} / Unlimited` : `${used} / ${limit}`;
}

export function QuotaMeter({
  label,
  used,
  limit,
  className,
  compact = false,
}: {
  label: string;
  used: number;
  limit: number | null;
  className?: string;
  compact?: boolean;
}) {
  const isUnlimited = limit === null;
  const ratio = isUnlimited || limit === 0 ? 0 : Math.min(1, used / limit);
  const atLimit = !isUnlimited && used >= limit;
  const nearLimit = !isUnlimited && !atLimit && ratio >= 0.8;

  return (
    <div className={cn(compact ? "space-y-1.5" : "space-y-2", className)}>
      <div className="flex items-center justify-between gap-3 text-xs">
        <span className="font-medium text-foreground/90">{label}</span>
        <span
          className={cn(
            "font-mono tabular-nums",
            atLimit
              ? "text-accent-ink"
              : nearLimit
                ? "text-status-warn"
                : "text-muted-foreground",
          )}
        >
          {formatLimitLabel(used, limit)}
        </span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-sf-chip">
        <div
          className={cn(
            "h-full rounded-full transition-[width] duration-300",
            atLimit
              ? "bg-accent"
              : nearLimit
                ? "bg-status-warn"
                : "bg-foreground/75",
          )}
          style={{ width: isUnlimited ? "18%" : `${Math.max(ratio > 0 ? 6 : 0, Math.round(ratio * 100))}%` }}
        />
      </div>
    </div>
  );
}
