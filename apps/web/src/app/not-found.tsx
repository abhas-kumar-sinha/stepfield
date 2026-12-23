import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[65dvh] w-full max-w-300 flex-col items-start justify-center px-5 py-32 sm:px-8 lg:px-10">
      <h1 className="text-[clamp(2rem,4vw,3rem)] leading-[1.08] font-medium tracking-[-0.03em] text-foreground">
        Page not found
      </h1>
      <p className="mt-4 max-w-120 text-[15px] leading-[1.6] text-muted-foreground sm:text-[17px]">
        The page you requested does not exist on stepfield.dev.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex h-11 items-center rounded-full bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-foreground/85"
      >
        Back to home
      </Link>
    </section>
  );
}
