import { StepfieldMark } from "@stepfield/ui/logo";

/** Theme-aware console silhouette backdrop used behind setup & workspace transitions. */
export function ConsoleBackdropSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 flex overflow-hidden bg-background"
    >
      {/* Skeleton sidebar */}
      <div className="hidden w-60 shrink-0 flex-col gap-3.5 p-4 lg:flex">
        <div className="h-3.5 w-20 rounded-full bg-sf-chip" />
        <div className="h-9 w-full rounded-xl bg-sf-hover" />
        <div className="mt-2 space-y-3">
          {["w-24", "w-36", "w-28", "w-20", "w-32", "w-24", "w-28", "w-20"].map((w, i) => (
            <div key={i} className={`h-2.5 ${w} rounded-full bg-sf-hover`} />
          ))}
        </div>
        <div className="mt-6 space-y-3">
          <div className="h-2 w-14 rounded-full bg-sf-hover" />
          <div className="h-2.5 w-28 rounded-full bg-sf-hover" />
          <div className="h-2.5 w-36 rounded-full bg-sf-hover" />
          <div className="h-2.5 w-24 rounded-full bg-sf-hover" />
        </div>
        <div className="mt-auto flex items-center gap-2.5">
          <div className="size-8 rounded-full bg-sf-chip" />
          <div className="h-2.5 w-24 rounded-full bg-sf-hover" />
        </div>
      </div>

      {/* Skeleton inset main canvas */}
      <div className="flex flex-1 p-2 pl-0">
        <div className="flex flex-1 flex-col rounded-2xl border border-sf-line bg-sf-canvas/70 p-6">
          <div className="h-9 w-full rounded-xl bg-sf-hover" />
          <div className="mt-10 space-y-3">
            <div className="h-3.5 w-64 rounded-full bg-sf-hover" />
            <div className="h-3.5 w-96 max-w-full rounded-full bg-sf-hover" />
            <div className="h-3.5 w-72 rounded-full bg-sf-hover" />
          </div>
          <div className="mt-10 space-y-3">
            <div className="h-3.5 w-52 rounded-full bg-sf-hover" />
            <div className="h-3.5 w-88 max-w-full rounded-full bg-sf-hover" />
            <div className="h-3.5 w-60 rounded-full bg-sf-hover" />
          </div>
          <div className="mt-auto h-20 w-full rounded-2xl border border-sf-line bg-sf-hover/40" />
        </div>
      </div>
    </div>
  );
}

/**
 * Full-screen transition loader matching the reference:
 * dimmed console skeleton silhouette, centered circular logo badge,
 * clear headline, and subtle spinner with secondary hint.
 */
export function WorkspaceTransitionLoader({
  title = "Opening your workspace",
  description = "This takes a few seconds",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-100 flex items-center justify-center bg-background text-foreground"
    >
      <ConsoleBackdropSkeleton />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-background/60 backdrop-blur-[1px]"
      />

      <div className="sf-scene-in relative z-10 flex flex-col items-center px-6 text-center">
        <div className="flex size-14 items-center justify-center rounded-full border border-sf-line-strong bg-sf-elevated text-foreground shadow-[0_16px_40px_-16px_rgba(0,0,0,0.45)]">
          <StepfieldMark size={22} />
        </div>

        <h1 className="mt-5 text-[22px]/7 font-semibold tracking-[-0.025em] text-foreground">
          {title}
        </h1>

        <p className="mt-2.5 inline-flex items-center gap-2 text-[13px] text-muted-foreground">
          <span
            aria-hidden="true"
            className="sf-spin-ring inline-block size-3.5 rounded-full border-[1.75px] border-sf-line-strong border-t-foreground"
          />
          <span>{description}</span>
        </p>
      </div>
    </div>
  );
}
