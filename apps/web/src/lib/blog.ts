export interface BlogPost {
  slug: string;
  title: string;
  summary: string;
  category: string;
  readTime: string;
  date: string;
  body: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "one-release-graph",
    title: "Why multi-provider stacks need one release graph",
    summary:
      "When frontend deploys live on Vercel, APIs on Render or Railway, and Postgres on Supabase or Neon, outages hide in the seams between dashboards.",
    category: "Architecture",
    readTime: "4 min read",
    date: "Dec 2026",
    body: [
      "Modern teams rarely run everything inside one cloud account. A typical production app pairs a Vercel or Netlify frontend with a Render, Railway, or Fly.io backend, Postgres on Supabase or Neon, Redis on Upstash, durable jobs on Inngest or Trigger.dev, and DNS managed in Cloudflare.",
      "When latency spikes or a webhook starts returning 502s, every provider tab tells only its slice of the story. The frontend shows a slow upstream call, the API shows exhausted pool slots, and the actual change sits in a pull request merged three minutes earlier.",
      "Stepfield maps those separate accounts into one live release graph without requiring migration. Deployments, log streams, DNS checks, and background job queues share one timeline tied directly to commit SHAs and environment diffs.",
    ],
  },
  {
    slug: "read-only-mcp-production",
    title: "Read-only by default: safe MCP tools for production",
    summary:
      "Coding agents are great at diagnosing regressions from logs—as long as mutations stay behind dry-run diffs and named human approval.",
    category: "MCP & Safety",
    readTime: "5 min read",
    date: "Dec 2026",
    body: [
      "Connecting Claude Code, OpenAI Codex, or Cursor directly to raw cloud admin tokens turns a helpful debugging session into an unnecessary blast radius. One misread prompt can restart the wrong service or overwrite a live variable.",
      "Stepfield places a single policy-scoped Remote MCP endpoint (api.stepfield.dev/mcp) between agents and your providers. Every connection begins strictly read-only: agents can inspect runtime logs, release diffs, and queue depths freely without holding raw credentials.",
      "When a fix is ready, agents produce a dry-run diff for review. Production mutations pause until a named teammate approves them, and every read, proposal, and execution is appended to an immutable audit stream.",
    ],
  },
  {
    slug: "cloudflare-dns-only-scope",
    title: "Scoping Cloudflare strictly to DNS and TLS checks",
    summary:
      "How Stepfield monitors domain routing drift, A/AAAA/CNAME records, and SSL verification without requesting Workers, R2, or broad account access.",
    category: "Security",
    readTime: "3 min read",
    date: "Dec 2026",
    body: [
      "DNS misconfigurations cause silent outages—an expired verification record, a stale CNAME after moving hosts, or a TLS renewal snag across preview domains. Teams want visibility into those records without granting wide-open cloud credentials.",
      "Stepfield scopes Cloudflare integrations strictly to DNS management: read-only zone record inspection (A, AAAA, CNAME, TXT), proxy state, and SSL/TLS health verification. Workers, R2, and account billing permissions are never requested or stored.",
      "If a routing mismatch appears after a deploy on Vercel, Render, Railway, Fly.io, or Netlify, the sentinel links it straight to the affected domain and outputs a reviewable record patch instead of altering live DNS silently.",
    ],
  },
];
