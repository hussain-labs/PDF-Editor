import { SITE_CONFIG } from "@/config/site-config";

export const metadata = {
  title: "Privacy Policy",
  description: `Read the ${SITE_CONFIG.name} Privacy Policy covering local browser PDF processing, zero server uploads, and Google AdSense cookie disclosures.`,
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-10 space-y-3 border-b border-line pb-6">
        <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="text-sm text-ink-muted">
          Last updated: {SITE_CONFIG.lastUpdated} &bull; {SITE_CONFIG.name}
        </p>
      </header>

      <div className="space-y-8 text-sm leading-relaxed text-ink-muted sm:text-base">
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-ink">
            1. Local Client-Side PDF Processing (Zero File Uploads)
          </h2>
          <p>
            {SITE_CONFIG.name} is engineered as a 100% client-side document
            toolkit. All PDF editing, merging, splitting, signing, rotating,
            watermarking, and image-to-PDF conversions happen exclusively inside
            your web browser&apos;s local memory.
          </p>
          <p>
            Your PDF files and images are <strong className="text-ink">never</strong>{" "}
            uploaded to, stored on, or transmitted through our servers. When you
            close or refresh your browser tab, all document data in memory is
            discarded automatically.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-ink">
            2. Google AdSense &amp; Third-Party Advertising Cookies
          </h2>
          <p>
            To keep {SITE_CONFIG.name} free without subscriptions or
            watermarks, we display advertisements served by third-party
            advertising partners, including <strong className="text-ink">Google AdSense</strong>.
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              Third-party vendors, including Google, use cookies (such as the
              DoubleClick cookie) to serve ads based on a user&apos;s prior
              visits to this website or other websites on the internet.
            </li>
            <li>
              Google&apos;s use of advertising cookies enables it and its
              partners to serve personalized ads to you based on your browsing
              activity across sites.
            </li>
            <li>
              Advertising cookies do not have access to any PDF files or
              documents you open in our client-side tools.
            </li>
          </ul>
          <p>
            You may opt out of personalized advertising at any time by visiting{" "}
            <a
              href="https://adssettings.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-pearl-aqua-600 underline hover:text-pearl-aqua-500 dark:text-pearl-aqua-400"
            >
              Google Ad Settings
            </a>{" "}
            or by visiting{" "}
            <a
              href="https://www.aboutads.info/choices/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-pearl-aqua-600 underline hover:text-pearl-aqua-500 dark:text-pearl-aqua-400"
            >
              aboutads.info
            </a>
            .
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-ink">
            3. Browser Preferences &amp; Standard Logs
          </h2>
          <p>
            We store your Light/Dark theme preference locally in your browser
            (via <code className="font-mono text-xs text-ink">localStorage</code>).
            Like most websites, our hosting infrastructure may record standard
            HTTP request metadata (such as browser type, referring page, and
            approximate timestamp) for security and reliability—never document
            contents.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-ink">4. Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy, please contact{" "}
            {SITE_CONFIG.author} via our{" "}
            <a
              href="/contact"
              className="font-medium text-pearl-aqua-600 underline hover:text-pearl-aqua-500 dark:text-pearl-aqua-400"
            >
              Contact page
            </a>{" "}
            or at <span className="text-ink">support@yourdomain.com</span>.
          </p>
        </section>
      </div>
    </article>
  );
}

