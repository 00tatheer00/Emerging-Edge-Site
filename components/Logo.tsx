type Props = { className?: string; tone?: "light" | "dark"; showWordmark?: boolean };

/** The Emerging Edge mark (interlocking C + e), redrawn as crisp, scalable SVG. */
export function LogoMark({ className = "h-9 w-9", tone = "dark" }: { className?: string; tone?: "light" | "dark" }) {
  const c = tone === "dark" ? "#0c0c13" : "#ffffff";
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" fill="none">
      {/* C */}
      <path d="M58 13.5A37 37 0 1 0 58 86.5" stroke={c} strokeWidth="8.5" strokeLinecap="butt" />
      <path d="M25 50H52" stroke={c} strokeWidth="8.5" />
      {/* e */}
      <path
        d="M55 50H88C88 31 77 19 66 17C54 22 47 35 47 50C47 67 57 81 70 85"
        stroke="#F26B1D"
        strokeWidth="8.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo({ className = "", tone = "dark", showWordmark = true }: Props) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark tone={tone} />
      {showWordmark && (
        <span className={`font-display text-[1.2rem] font-semibold tracking-tight ${tone === "dark" ? "text-ink-900" : "text-white"}`}>
          Emerging <span className="text-ember-500">Edge</span>
        </span>
      )}
    </span>
  );
}
