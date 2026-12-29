const toneClasses = {
  light: "text-[var(--color-text-primary)]",
  dark: "text-[var(--color-forest-ink)]",
};

function BrandLogo({
  tone = "light",
  size = "md",
  variant = "horizontal",
  className = "",
}) {
  const compact = variant === "compact";
  const sizeClasses = {
    sm: compact ? "text-2xl" : "text-lg",
    md: compact ? "text-3xl" : "text-xl sm:text-2xl",
    lg: compact ? "text-4xl" : "text-3xl sm:text-4xl",
  }[size] || "text-xl sm:text-2xl";

  return (
    <span
      className={`inline-flex items-baseline gap-2 leading-none ${toneClasses[tone] || toneClasses.light} ${sizeClasses} ${className}`}
      aria-label="Marchel Store"
    >
      {compact ? (
        <span className="relative inline-flex flex-col items-center font-serif font-medium leading-[0.8] tracking-[-0.08em]" aria-hidden="true">
          M<span className="mt-1 h-px w-[0.72em] bg-current opacity-55" />
        </span>
      ) : (
        <>
          <span className="font-serif font-medium tracking-[-0.055em]">Marchel</span>
        <span className="border-l border-current/35 pl-2 font-sans text-[0.46em] font-medium uppercase tracking-[0.22em] opacity-75">
          Store
        </span>
        </>
      )}
      {compact && <span className="sr-only">Marchel Store</span>}
    </span>
  );
}

export default BrandLogo;
