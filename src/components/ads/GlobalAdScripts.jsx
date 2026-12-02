"use client";

import Script from "next/script";

export default function GlobalAdScripts() {
  const globalAdSrc = process.env.NEXT_PUBLIC_AD_GLOBAL_SCRIPT_URL;

  if (!globalAdSrc) {
    return null;
  }

  return (
    <Script
      id="global-ad-script"
      src={globalAdSrc}
      strategy="afterInteractive"
    />
  );
}

