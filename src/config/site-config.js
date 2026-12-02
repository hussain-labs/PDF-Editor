export const SITE_CONFIG = {
  name: "DocuForge",
  url: (
    process.env.NEXT_PUBLIC_SITE_URL || "https://docuforge.duckdns.org"
  ).replace(/\/$/, ""),
  description:
    "Free, private browser-based PDF editor and document toolkit. Edit, sign, merge, split, and organize PDF files locally without uploading to any server.",
  author: "DocuForge Editorial Team",
  lastUpdated: "2026-12-02",
};

