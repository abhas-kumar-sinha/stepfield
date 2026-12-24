import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "./cn";

export const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border text-xs/none font-medium whitespace-nowrap transition-colors",
  {
    variants: {
      variant: {
        neutral:
          "border-[var(--sf-line,rgba(255,255,255,0.1))] bg-[var(--sf-chip,rgba(255,255,255,0.06))] text-foreground/90",
        ok: "border-status-ok/30 bg-status-ok/10 text-status-ok",
        warn: "border-status-warn/30 bg-status-warn/10 text-status-warn",
        alert: "border-status-alert/35 bg-accent-soft text-accent-ink",
        accent: "border-accent/35 bg-accent/14 text-accent-ink",
      },
      size: {
        sm: "h-5.5 px-2",
        md: "h-6 px-2.5",
      },
    },
    defaultVariants: {
      variant: "neutral",
      size: "md",
    },
  },
);

export interface BadgeProps
  extends ComponentProps<"span">,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, size, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant, size }), className)} {...props} />
  );
}
