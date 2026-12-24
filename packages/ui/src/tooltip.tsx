import { Tooltip as TooltipPrimitive } from "radix-ui";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "./cn";

export function TooltipProvider({
  delayDuration = 160,
  skipDelayDuration = 200,
  ...props
}: ComponentProps<typeof TooltipPrimitive.Provider>) {
  return (
    <TooltipPrimitive.Provider
      delayDuration={delayDuration}
      skipDelayDuration={skipDelayDuration}
      {...props}
    />
  );
}

export const Tooltip = TooltipPrimitive.Root;
export const TooltipTrigger = TooltipPrimitive.Trigger;

export interface TooltipContentProps
  extends ComponentProps<typeof TooltipPrimitive.Content> {
  shortcut?: string | string[];
  children: ReactNode;
}

export function TooltipContent({
  className,
  side = "right",
  sideOffset = 10,
  shortcut,
  children,
  ...props
}: TooltipContentProps) {
  const keys = shortcut
    ? Array.isArray(shortcut)
      ? shortcut
      : [shortcut]
    : [];

  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        side={side}
        sideOffset={sideOffset}
        className={cn(
          "z-100 inline-flex items-center gap-2 rounded-lg border border-[var(--sf-line-strong,rgba(255,255,255,0.12))] bg-[var(--sf-elevated,#1a1a18)] px-2.5 py-1.5 text-xs font-medium text-foreground shadow-[0_14px_32px_-8px_rgba(0,0,0,0.3)] select-none",
          className,
        )}
        {...props}
      >
        <span>{children}</span>
        {keys.length > 0 ? (
          <span className="inline-flex items-center gap-1">
            {keys.map((key) => (
              <kbd
                key={key}
                className="inline-flex min-w-5 items-center justify-center rounded border border-[var(--sf-line-strong,rgba(255,255,255,0.14))] bg-[var(--sf-chip,rgba(255,255,255,0.08))] px-1 py-0.5 font-mono text-xs/none font-medium text-muted-foreground"
              >
                {key}
              </kbd>
            ))}
          </span>
        ) : null}
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  );
}
