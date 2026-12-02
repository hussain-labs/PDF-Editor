"use client";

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
  const adNetwork = process.env.NEXT_PUBLIC_AD_NETWORK;
  const scriptHost = process.env.NEXT_PUBLIC_AD_SCRIPT_HOST;
  const zoneKey = SLOT_KEYS[slot];
  const { width, height, minHeightClass } =
    FORMAT_CONFIG[format] || FORMAT_CONFIG.leaderboard;

  if (adNetwork === "banner" && scriptHost && zoneKey) {
    const srcDoc = `<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <style>
      html, body { margin: 0; padding: 0; overflow: hidden; background: transparent; display: flex; align-items: center; justify-content: center; }
    </style>
  </head>
  <body>
    <script type="text/javascript">
      atOptions = {
        'key': '${zoneKey}',
        'format': 'iframe',
        'height': ${height},
        'width': ${width},
        'params': {}
      };
    </script>
    <script type="text/javascript" src="https://${scriptHost}/${zoneKey}/invoke.js"></script>
  </body>
</html>`;

    return (
      <aside
        aria-label={label}
        className={`${minHeightClass} flex w-full items-center justify-center overflow-hidden`}
      >
        <iframe
          title={label}
          srcDoc={srcDoc}
          width={width}
          height={height}
          scrolling="no"
          frameBorder="0"
          className="max-w-full overflow-hidden border-0"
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
