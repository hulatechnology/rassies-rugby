// Simple line icons used on tiles. Drawn on a 24x24 grid, coloured with currentColor.

const PATHS: Record<string, React.ReactNode> = {
  plane: <path d="M10.5 13.5 3 11l1.5-1.5 7.5 1L16.5 6a2.1 2.1 0 0 1 3 3L15 13.5l1 7.5-1.5 1.5-2.5-7.5L8.5 18v2.5L7 22l-1-3.5L2.5 17.5 4 16h2.5z" />,
  ball: (
    <>
      <ellipse cx="12" cy="12" rx="9.5" ry="6" transform="rotate(-45 12 12)" />
      <path d="m9 15 6-6M10 11.5l2.5 2.5M11.8 9.7l2.5 2.5" />
    </>
  ),
  bus: (
    <>
      <rect x="3.5" y="4" width="17" height="13" rx="2" />
      <path d="M3.5 11h17M7.5 20v-3M16.5 20v-3" />
      <circle cx="7.5" cy="14" r=".6" />
      <circle cx="16.5" cy="14" r=".6" />
    </>
  ),
  dumbbell: <path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11" />,
  mountain: <path d="m2.5 19 6-10 4 6 2.5-3.5L21.5 19zM15 5.5a1.5 1.5 0 1 0 0-.01" />,
  shield: <path d="M12 3 4.5 6v5.5c0 4.5 3.2 8.2 7.5 9.5 4.3-1.3 7.5-5 7.5-9.5V6zM9 12l2 2 4-4" />,
  phone: <path d="M5 4h3.5l1.5 4-2 1.5a11 11 0 0 0 6.5 6.5l1.5-2 4 1.5V19a1.5 1.5 0 0 1-1.6 1.5A16 16 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4z" />,
  clipboard: (
    <>
      <rect x="5" y="4.5" width="14" height="16.5" rx="2" />
      <path d="M9 4.5V3h6v1.5M8.5 10h7M8.5 13.5h7M8.5 17h4" />
    </>
  ),
  glass: <path d="M8 3h8l-.5 6a3.5 3.5 0 0 1-7 0zM12 12.5V20M8.5 20.5h7" />,
  users: (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3 20a6 6 0 0 1 12 0M16 4.8a3.2 3.2 0 0 1 0 6.4M18 14.2a6 6 0 0 1 3 5.8" />
    </>
  ),
  question: (
    <>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17.2v.1" />
    </>
  ),
};

export type IconName = keyof typeof PATHS;

export function Icon({ name, className = "h-6 w-6" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      {PATHS[name]}
    </svg>
  );
}

// Picks an icon for a line of text, by the words in it
export function iconFor(text: string): IconName {
  const t = text.toLowerCase();
  if (/airport|flight/.test(t)) return "plane";
  if (/fixture|match/.test(t)) return "ball";
  if (/transport|coach|bus/.test(t)) return "bus";
  if (/training|gym/.test(t)) return "dumbbell";
  if (/sightseeing|safari|winelands|wine|tour|days? out/.test(t)) return "mountain";
  if (/contact|call/.test(t)) return "phone";
  if (/paperwork|itinerary|risk/.test(t)) return "clipboard";
  if (/partner|supporter/.test(t)) return "users";
  if (/night|function|cruise/.test(t)) return "glass";
  return "shield";
}

// Tile with an icon, used for "what we arrange" style lists
export function IconTile({ icon, title, body }: { icon: IconName; title: string; body?: string }) {
  return (
    <div className="flex gap-4 rounded-lg bg-white p-5 ring-1 ring-black/5">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-accent/10 text-brand-accent">
        <Icon name={icon} />
      </span>
      <div>
        <p className="font-semibold leading-snug text-brand-dark">{title}</p>
        {body && <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">{body}</p>}
      </div>
    </div>
  );
}
