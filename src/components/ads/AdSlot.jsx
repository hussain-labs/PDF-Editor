export default function AdSlot({ format = "horizontal", label = "Advertisement" }) {
  const sizeClasses =
    format === "rectangle"
      ? "min-h-[250px] w-full max-w-[336px] mx-auto"
      : "min-h-[90px] w-full";

  return (
    <aside
      aria-label={label}
      className={`${sizeClasses} border border-dashed border-line bg-card/50 rounded-xl flex items-center justify-center text-xs text-ink-muted`}
    >
      <span>{label}</span>
    </aside>
  );
}

