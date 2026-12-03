"use client";

import { useEffect, useRef } from "react";

let adQueue = Promise.resolve();

const SLOT_KEYS = {
  top: process.env.NEXT_PUBLIC_AD_KEY_TOP,
  mid: process.env.NEXT_PUBLIC_AD_KEY_MID,
  bottom: process.env.NEXT_PUBLIC_AD_KEY_BOTTOM,
  native: process.env.NEXT_PUBLIC_AD_KEY_NATIVE,
};

const FORMAT_CONFIG = {
  rectangle: {
    width: 300,
    height: 250,
    minHeightClass: "min-h-[250px]",
  },
  native: {
    width: 728,
    height: 250,
    minHeightClass: "min-h-[250px]",
  },
  leaderboard: {
    width: 728,
    height: 90,
    minHeightClass: "min-h-[90px]",
  },
};

export default function AdSlot({
  slot = "top",
  format = "leaderboard",
  label = "Advertisement",
}) {
  const containerRef = useRef(null);

  const adNetwork = process.env.NEXT_PUBLIC_AD_NETWORK;
  const scriptHost = process.env.NEXT_PUBLIC_AD_SCRIPT_HOST;
  const zoneKey = SLOT_KEYS[slot];
  const { width, height, minHeightClass } =
    FORMAT_CONFIG[format] || FORMAT_CONFIG.leaderboard;

  const isBannerEnabled = Boolean(
    adNetwork === "banner" && scriptHost && zoneKey
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!isBannerEnabled || !container) return;

    let cancelled = false;

    adQueue = adQueue.then(
      () =>
        new Promise((resolve) => {
          if (cancelled || !containerRef.current) {
            resolve();
            return;
          }

          let settled = false;
          const finish = () => {
            if (settled) return;
            settled = true;
            clearTimeout(safetyTimer);
            resolve();
          };

          const safetyTimer = setTimeout(finish, 4000);

          const target = containerRef.current;
          target.innerHTML = "";

          window.atOptions = {
            key: zoneKey,
            format: "iframe",
            height,
            width,
            params: {},
          };

          const cleanHost = scriptHost
            .replace(/^https?:\/\//, "")
            .replace(/\/$/, "");

          const script = document.createElement("script");
          script.setAttribute("data-cfasync", "false");
          script.async = true;
          script.src = `https://${cleanHost}/${zoneKey}`;
          script.onload = finish;
          script.onerror = finish;

          target.appendChild(script);
        })
    );

    return () => {
      cancelled = true;
      container.innerHTML = "";
    };
  }, [isBannerEnabled, scriptHost, zoneKey, width, height]);

  if (isBannerEnabled) {
    return (
      <aside
        aria-label={label}
        className={`${minHeightClass} my-6 flex w-full flex-col items-center justify-center overflow-hidden`}
      >
        <span className="mb-1 text-[11px] uppercase tracking-wider text-ink-muted">
          {label}
        </span>
        <div
          ref={containerRef}
          style={{ width, minHeight: height }}
          className="flex max-w-full items-center justify-center overflow-hidden rounded-xl bg-card/50"
        />
      </aside>
    );
  }

  return (
    <aside
      aria-label={label}
      className={`${minHeightClass} flex w-full items-center justify-center rounded-xl border border-dashed border-line bg-card/50 text-xs text-ink-muted`}
    >
      <span>{label}</span>
    </aside>
  );
}
