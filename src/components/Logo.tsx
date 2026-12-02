// PLACEHOLDER logo mark until the business supplies one: a rugby ball on a pitch-green badge.
export function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden>
      <rect width="64" height="64" rx="14" fill="#0f2219" />
      <g transform="rotate(-35 32 32)">
        <ellipse cx="32" cy="32" rx="22" ry="13" fill="#b4432a" />
        <path d="M14 32h36" stroke="#f3f1ea" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M26 28v8M30 28v8M34 28v8M38 28v8" stroke="#f3f1ea" strokeWidth="2.2" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark />
      <span
        className={`font-display text-xl font-bold uppercase leading-none tracking-wide ${light ? "text-white" : "text-brand-dark"}`}
      >
        Rassies
        <span className="block text-sm font-semibold tracking-[0.3em] text-brand-accent">Rugby</span>
      </span>
    </span>
  );
}
