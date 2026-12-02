import Link from "next/link";
import { SITE_CONFIG } from "@/config/site-config";

export const metadata = {
  title: "Terms of Service",
  description: `Review the ${SITE_CONFIG.name} Terms of Service covering permitted use, document ownership, and client-side tool disclaimers.`,
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-10 space-y-3 border-b border-line pb-6">
        <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Terms of Service
        </h1>
        <p className="text-sm text-ink-muted">
          Last updated: {SITE_CONFIG.lastUpdated} &bull; {SITE_CONFIG.name}
        </p>
      </header>

      <div className="space-y-8 text-sm leading-relaxed text-ink-muted sm:text-base">
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-ink">1. Acceptance of Terms</h2>
          <p>
            By accessing or using {SITE_CONFIG.name}, you agree to be bound by
            these Terms of Service. If you do not agree with any part of these
            terms, please discontinue use of the website.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-ink">
            2. Permitted Use &amp; Document Rights
          </h2>
          <p>
            {SITE_CONFIG.name} provides free browser-based utilities for
            editing, merging, splitting, signing, organizing, rotating,
            watermarking, and converting PDF and image files. You represent and
            warrant that you own or have legal permission to modify, combine, or
            distribute any documents you process using our tools.
          </p>
          <p>
            You agree not to use {SITE_CONFIG.name} for unlawful purposes,
            including copyright infringement, unauthorized document forgery, or
            automated scraping that disrupts service availability.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-ink">
            3. Local Execution &amp; Backup Responsibility
          </h2>
          <p>
            Because all processing happens locally in your browser without
            server storage, {SITE_CONFIG.name} cannot recover lost or unsaved
            edits if you close your browser tab. Always keep backups of your
            original documents and verify exported files before deleting source
            copies.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-ink">
            4. Disclaimer of Warranties &amp; Limitation of Liability
          </h2>
          <p>
            {SITE_CONFIG.name} is provided on an &ldquo;as-is&rdquo; and
            &ldquo;as-available&rdquo; basis without warranties of any kind,
            express or implied. To the fullest extent permitted by law,{" "}
            {SITE_CONFIG.name} and its operators shall not be liable for any
            indirect, incidental, or consequential damages arising from your use
            of the tools.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-ink">5. Questions</h2>
          <p>
            For questions regarding these Terms, please reach out through our{" "}
            <Link
              href="/contact"
              className="font-medium text-pearl-aqua-600 underline hover:text-pearl-aqua-500 dark:text-pearl-aqua-400"
            >
              Contact page
            </Link>
            .
          </p>
        </section>
      </div>
    </article>
  );
}

