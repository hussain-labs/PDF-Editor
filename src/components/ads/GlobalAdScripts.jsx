"use client";

import { useEffect } from "react";

export default function GlobalAdScripts() {
  const globalAdSrc = process.env.NEXT_PUBLIC_AD_GLOBAL_SCRIPT_URL;
  const globalAdZone = process.env.NEXT_PUBLIC_AD_GLOBAL_ZONE;

  useEffect(() => {
    if (!globalAdSrc || typeof document === "undefined") {
      return;
    }

    const marker = String(globalAdZone || "global");
    const existing = document.body.querySelector(
      `script[data-monetag-zone="${marker.replace(/"/g, '\\"')}"]`
    );
    if (existing) {
      return;
    }

    const s = document.createElement("script");
    s.src = globalAdSrc;
    s.async = true;
    s.dataset.monetagZone = marker;
    if (globalAdZone) {
      s.dataset.zone = String(globalAdZone);
    }

    document.body.appendChild(s);
  }, [globalAdSrc, globalAdZone]);

  return null;
}
