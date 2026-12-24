import type { Metadata } from "next";
import Link from "next/link";
import ArrowRight from "reicon-react/icons/ArrowRight";
import { BurnHeading } from "@/components/burn-heading";
import { ClosingCtaSection } from "@/components/closing-cta-section";
import { BLOG_POSTS } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Engineering notes from Stepfield on multi-provider release graphs, always-on log sentinels, Cloudflare DNS scoping, and safe Remote MCP governance.",
};

export default function BlogPage() {
  return (
    <>
      <section aria-labelledby="blog-title" className="pt-32 pb-14 sm:pt-40 sm:pb-20 lg:pb-24">
        <div className="mx-auto w-full max-w-300 px-5 sm:px-8 lg:px-10">
          <div className="max-w-180">
            <h1
              id="blog-title"
              className="text-[clamp(2.2rem,4.4vw,3.5rem)] leading-[1.06] font-medium tracking-[-0.036em] text-balance text-foreground"
            >
              <BurnHeading trigger="load" delayMs={80} text="Engineering notes" />
            </h1>
            <p className="mt-5 max-w-145 text-[16px] leading-[1.6] text-pretty text-muted-foreground sm:text-[18px]">
              Practical writing on running multi-provider production stacks, scoping
              Cloudflare DNS, and governing AI coding agents over Remote MCP.
            </p>
          </div>

          <div className="mt-12 flex flex-col gap-6 sm:mt-16">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.slug}
                id={post.slug}
                className="scroll-mt-28 rounded-3xl border border-white/9 bg-[#121316] p-6 sm:p-8 lg:p-10"
              >
                <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                  <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-medium text-foreground/85">
                    {post.category}
                  </span>
                  <span>{post.date}</span>
                  <span>·</span>
                  <span>{post.readTime}</span>
                </div>

                <h2 className="mt-5 max-w-190 text-[clamp(1.45rem,2.6vw,2.1rem)] leading-[1.14] font-medium tracking-[-0.03em] text-balance text-foreground">
                  {post.title}
                </h2>
                <p className="mt-3 max-w-170 text-[16px] leading-[1.6] text-pretty text-foreground/80">
                  {post.summary}
                </p>

                <div className="mt-6 space-y-4 border-t border-white/8 pt-6 text-[15px] leading-[1.68] text-muted-foreground">
                  {post.body.map((paragraph) => (
                    <p key={paragraph} className="max-w-185 text-pretty">
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className="mt-6">
                  <Link
                    href="/integrations"
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
                  >
                    <span>Explore integrations</span>
                    <ArrowRight
                      className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ClosingCtaSection />
    </>
  );
}
