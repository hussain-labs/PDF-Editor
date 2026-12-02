import Link from "next/link";
import { ShieldCheck, ArrowRight, CheckCircle2, XCircle } from "lucide-react";
import { SITE_CONFIG } from "@/config/site-config";
import { TOOLS_REGISTRY } from "@/config/tools-registry";
import { BLOG_POSTS } from "@/config/blog-posts";
import JsonLd from "@/components/seo/JsonLd";
import ToolHubGrid from "@/components/tools/ToolHubGrid";
import AdSlot from "@/components/ads/AdSlot";

export const metadata = {
  title: `${SITE_CONFIG.name} — Free Online PDF Editor & Browser Document Toolkit`,
  description: SITE_CONFIG.description,
  alternates: {
    canonical: "/",
  },
};

const COMPARISON_ROWS = [
  {
    feature: "Privacy & Data Handling",
    local: "100% client-side in browser RAM; files never leave your device",
    cloud: "Uploaded to third-party servers with temporary cloud retention",
  },
  {
    feature: "Processing Speed",
    local: "Instant local execution with zero upload or download queues",
    cloud: "Dependent on internet bandwidth and server queue congestion",
  },
  {
    feature: "File Size & Page Limits",
    local: "No artificial paywalls or daily task caps",
    cloud: "Often capped at 2–3 tasks per day or strict MB limits",
  },
  {
    feature: "Cost & Watermarks",
    local: "Completely free forever with zero watermarks",
    cloud: "Requires paid subscription for watermark-free exports",
  },
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd includeWebSite />

      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl border border-line bg-card px-6 py-12 text-center sm:px-12 sm:py-16">
        <div className="mx-auto max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-tea-green-500/35 bg-tea-green-500/10 px-4 py-1.5 text-xs font-semibold text-tea-green-700 dark:border-tea-green-400/30 dark:bg-tea-green-400/10 dark:text-tea-green-300">
            <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Zero Server Uploads • 100% Private Browser Processing</span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Free Online PDF Editor &amp; Browser Document Toolkit
          </h1>

          <p className="mx-auto max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Edit, sign, merge, split, rotate, watermark, and convert PDFs right
            inside your browser. Your confidential files stay strictly on your
            own device—never uploaded to external servers.
          </p>

          <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row">
            <Link
              href="/tools/edit-pdf"
              className="inline-flex items-center gap-2 rounded-xl bg-cta px-7 py-3.5 text-sm font-semibold text-pearl-aqua-50 shadow-sm transition-colors hover:bg-cta-hover"
            >
              <span>Open PDF Editor</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="#tools"
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-app px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-card-hover"
            >
              <span>Browse All 8 Tools</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Filterable Tools Grid */}
      <ToolHubGrid tools={TOOLS_REGISTRY} />

      {/* CLS-Safe Top Leaderboard Ad Slot */}
      <div className="my-8">
        <AdSlot slot="top" format="leaderboard" />
      </div>

      {/* Comparison Table */}
      <section aria-labelledby="comparison-heading" className="py-10">
        <div className="mb-6 max-w-2xl">
          <h2
            id="comparison-heading"
            className="text-2xl font-bold tracking-tight text-ink sm:text-3xl"
          >
            Why Choose Browser-Only PDF Tools?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
            See how {SITE_CONFIG.name}&apos;s client-side architecture compares to
            traditional cloud PDF uploaders.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-line bg-card">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-app/70">
                <th scope="col" className="px-6 py-4 font-semibold text-ink">
                  Feature
                </th>
                <th
                  scope="col"
                  className="px-6 py-4 font-semibold text-pearl-aqua-700 dark:text-pearl-aqua-300"
                >
                  {SITE_CONFIG.name} (Client-Side)
                </th>
                <th
                  scope="col"
                  className="px-6 py-4 font-semibold text-ink-muted"
                >
                  Traditional Cloud PDF Uploaders
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature} className="hover:bg-card-hover/50">
                  <th
                    scope="row"
                    className="px-6 py-4 font-semibold text-ink align-top"
                  >
                    {row.feature}
                  </th>
                  <td className="px-6 py-4 text-ink align-top">
                    <div className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-safe"
                        aria-hidden="true"
                      />
                      <span>{row.local}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-ink-muted align-top">
                    <div className="flex items-start gap-2">
                      <XCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-tangerine-dream-500"
                        aria-hidden="true"
                      />
                      <span>{row.cloud}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* CLS-Safe Mid Rectangle Ad Slot */}
      <div className="my-8">
        <AdSlot slot="mid" format="rectangle" />
      </div>

      {/* Latest PDF Guides & Tutorials */}
      <section aria-labelledby="latest-guides-heading" className="py-10">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2
              id="latest-guides-heading"
              className="text-2xl font-bold tracking-tight text-ink sm:text-3xl"
            >
              Latest PDF Guides &amp; Tutorials
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              Step-by-step walkthroughs for editing, signing, and protecting
              documents locally.
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-pearl-aqua-600 transition-colors hover:text-pearl-aqua-500 dark:text-pearl-aqua-400"
          >
            <span>View All Guides</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BLOG_POSTS.slice(0, 4).map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-line bg-card p-5 transition-colors hover:bg-card-hover"
            >
              <div>
                <div className="mb-2.5 flex items-center justify-between text-[11px]">
                  <span className="rounded-full bg-pearl-aqua-500/15 px-2.5 py-0.5 font-semibold text-pearl-aqua-700 dark:text-pearl-aqua-300">
                    {post.category}
                  </span>
                  <span className="text-ink-muted">{post.readTime}</span>
                </div>
                <h3 className="text-base font-bold leading-snug text-ink group-hover:text-pearl-aqua-600 dark:group-hover:text-pearl-aqua-400">
                  {post.title}
                </h3>
                <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-ink-muted">
                  {post.excerpt}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-pearl-aqua-600 dark:text-pearl-aqua-400">
                <span>Read guide</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

