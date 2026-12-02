import Link from "next/link";
import { ChevronRight, ShieldCheck, Lock, Cpu, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/site-config";
import { TOOLS_REGISTRY } from "@/config/tools-registry";
import JsonLd from "@/components/seo/JsonLd";
import AdSlot from "@/components/ads/AdSlot";
import ToolIcon from "@/components/tools/ToolIcon";

export default function ToolPageShell({ tool, children }) {
  const relatedTools = (tool.relatedSlugs || [])
    .map((slug) => TOOLS_REGISTRY.find((item) => item.slug === slug))
    .filter(Boolean);

  const toolUrl = `${SITE_CONFIG.url}/tools/${tool.slug}`;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd
        softwareApp={{
          name: `${tool.title} — ${SITE_CONFIG.name}`,
          description: tool.metaDescription,
          url: toolUrl,
          dateModified: tool.lastModified,
          featureList: tool.secondaryKeywords,
        }}
        faqs={tool.faqs}
        breadcrumbs={[
          { name: "Home", item: "/" },
          { name: "Tools", item: "/#tools" },
          { name: tool.title, item: `/tools/${tool.slug}` },
        ]}
      />

      {/* Accessible Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex items-center gap-1.5 text-xs text-ink-muted"
      >
        <Link
          href="/"
          className="transition-colors hover:text-pearl-aqua-600 dark:hover:text-pearl-aqua-400"
        >
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <Link
          href="/#tools"
          className="transition-colors hover:text-pearl-aqua-600 dark:hover:text-pearl-aqua-400"
        >
          Tools
        </Link>
        <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span className="font-medium text-ink">{tool.title}</span>
      </nav>

      {/* Hero Header */}
      <header className="mb-8 space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-tea-green-500/35 bg-tea-green-500/10 px-3.5 py-1 text-xs font-semibold text-tea-green-700 dark:border-tea-green-400/30 dark:bg-tea-green-400/10 dark:text-tea-green-300">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>100% Client-Side • Files Never Leave Your Browser</span>
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          {tool.h1}
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-ink-muted sm:text-lg">
          {tool.shortDescription}
        </p>
      </header>

      {/* Interactive Tool Workspace */}
      <section aria-label={`${tool.title} workspace`} className="mb-8">
        {children}
      </section>

      {/* CLS-Safe Top Leaderboard Ad Slot */}
      <div className="mb-12">
        <AdSlot slot="top" format="leaderboard" />
      </div>

      {/* How to Use Section */}
      <section aria-labelledby="how-to-use-heading" className="mb-12">
        <h2
          id="how-to-use-heading"
          className="mb-6 text-2xl font-bold tracking-tight text-ink"
        >
          How to Use {tool.title}
        </h2>
        <ol className="grid gap-5 md:grid-cols-3">
          {tool.howToSteps.map((step, index) => (
            <li
              key={step.title}
              className="rounded-2xl border border-line bg-card p-6"
            >
              <span className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-pearl-aqua-500/15 text-sm font-bold text-pearl-aqua-700 dark:text-pearl-aqua-300">
                {index + 1}
              </span>
              <h3 className="text-base font-semibold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {step.detail}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* CLS-Safe Mid Rectangle Ad Slot */}
      <div className="mb-12">
        <AdSlot slot="mid" format="rectangle" />
      </div>

      {/* Privacy Explanation Section */}
      <section
        aria-labelledby="privacy-architecture-heading"
        className="mb-12 rounded-2xl border border-line bg-card p-6 sm:p-8"
      >
        <h2
          id="privacy-architecture-heading"
          className="text-2xl font-bold tracking-tight text-ink"
        >
          Why Browser-Based Processing Protects Your Privacy
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
          Most online PDF utilities upload your contracts, tax records, and
          personal scans to remote cloud servers before processing them.{" "}
          {SITE_CONFIG.name} executes every operation locally inside your
          browser using modern JavaScript and WebAssembly.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="flex items-start gap-3 rounded-xl border border-line bg-app p-4">
            <Lock
              className="mt-0.5 h-5 w-5 shrink-0 text-safe"
              aria-hidden="true"
            />
            <div>
              <h3 className="text-sm font-semibold text-ink">
                Zero Server Uploads
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                Your document bytes stay in local RAM and are automatically
                cleared when you close or refresh the tab.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-xl border border-line bg-app p-4">
            <Cpu
              className="mt-0.5 h-5 w-5 shrink-0 text-pearl-aqua-600 dark:text-pearl-aqua-400"
              aria-hidden="true"
            />
            <div>
              <h3 className="text-sm font-semibold text-ink">
                Instant Local Execution
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                Skip network upload queues and file size paywalls—your CPU
                processes pages immediately with no watermarks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Accessible FAQ Section */}
      <section aria-labelledby="faq-heading" className="mb-12">
        <h2
          id="faq-heading"
          className="mb-6 text-2xl font-bold tracking-tight text-ink"
        >
          Frequently Asked Questions
        </h2>
        <div className="space-y-3">
          {tool.faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-xl border border-line bg-card px-5 py-4 transition-colors open:bg-card-hover"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-ink sm:text-base">
                <span>{faq.question}</span>
                <span className="text-lg leading-none text-ink-muted transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* CLS-Safe Bottom Native Ad Slot */}
      <div className="mb-12">
        <AdSlot slot="bottom" format="native" />
      </div>

      {/* Related Tools Grid */}
      {relatedTools.length > 0 && (
        <section aria-labelledby="related-tools-heading">
          <h2
            id="related-tools-heading"
            className="mb-6 text-2xl font-bold tracking-tight text-ink"
          >
            Related PDF Tools
          </h2>
          <div className="grid gap-5 sm:grid-cols-3">
            {relatedTools.map((rel) => (
              <Link
                key={rel.slug}
                href={`/tools/${rel.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-line bg-card p-5 transition-colors hover:bg-card-hover"
              >
                <div>
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-pearl-aqua-500/15 text-pearl-aqua-600 dark:text-pearl-aqua-400">
                    <ToolIcon name={rel.iconName} className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-ink group-hover:text-pearl-aqua-600 dark:group-hover:text-pearl-aqua-400">
                    {rel.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                    {rel.shortDescription}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-pearl-aqua-600 dark:text-pearl-aqua-400">
                  Open tool
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

