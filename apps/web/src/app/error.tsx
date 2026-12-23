"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="mx-auto flex min-h-[65dvh] w-full max-w-300 flex-col items-start justify-center px-5 py-32 sm:px-8 lg:px-10">
      <h1 className="text-[clamp(2rem,4vw,3rem)] leading-[1.08] font-medium tracking-[-0.03em] text-foreground">
        Something went wrong
      </h1>
      <p className="mt-4 max-w-120 text-[15px] leading-[1.6] text-muted-foreground sm:text-[17px]">
        An unexpected rendering error occurred. Try reloading this view.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-8 inline-flex h-11 cursor-pointer items-center rounded-full bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-foreground/85"
      >
        Try again
      </button>
    </section>
  );
}
