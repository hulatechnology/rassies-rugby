import Image from "next/image";
import type { Club } from "@/data/clubs";
import { getClub } from "@/data/clubs";
import { fixtures2027 } from "@/data/fixtures";

// A club's crest, or its initials on a badge until a logo is supplied
export function ClubBadge({ club, size = 64 }: { club: Club; size?: number }) {
  if (club.logo) {
    return (
      <Image
        src={club.logo}
        alt={`${club.name} logo`}
        width={size}
        height={size}
        className="object-contain"
        style={{ width: size, height: size }}
      />
    );
  }
  const initials = club.short
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 3)
    .toUpperCase();
  return (
    <span
      aria-label={club.name}
      className="flex shrink-0 items-center justify-center rounded-full border-2 border-brand-dark/15 bg-white font-display font-bold text-brand-dark"
      style={{ width: size, height: size, fontSize: size * 0.3 }}
    >
      {initials}
    </span>
  );
}

export function ClubTile({ club }: { club: Club }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-lg bg-white p-5 text-center ring-1 ring-black/5">
      <ClubBadge club={club} size={72} />
      <div>
        <div className="text-sm font-semibold leading-tight text-brand-dark">{club.name}</div>
        <div className="mt-0.5 text-xs text-neutral-500">{club.location}</div>
      </div>
    </div>
  );
}

// The 2027 touring calendar, one row per fixture
export function FixtureList({ limit, dark = false }: { limit?: number; dark?: boolean }) {
  const list = limit ? fixtures2027.slice(0, limit) : fixtures2027;
  return (
    <ol className="space-y-3">
      {list.map((f, i) => {
        const [a, b] = f.sides.map(getClub);
        return (
          <li
            key={i}
            className={`grid grid-cols-[76px_1fr] items-center gap-4 rounded-lg p-3 sm:grid-cols-[96px_1fr_auto] sm:gap-6 sm:p-4 ${
              dark ? "bg-white/5 ring-1 ring-white/10" : "bg-white ring-1 ring-black/5"
            }`}
          >
            <div className="rounded-md bg-brand-dark px-2 py-2 text-center text-white">
              <div className="font-display text-lg font-bold uppercase leading-none sm:text-xl">{f.date}</div>
              <div className="mt-1 text-[10px] font-semibold tracking-[0.18em] text-brand-accent-light">2027</div>
            </div>
            <div className="min-w-0">
              <div className={`font-display text-xl font-bold uppercase leading-tight sm:text-2xl ${dark ? "text-white" : "text-brand-dark"}`}>
                {b ? (
                  <>
                    {a.short} <span className="text-brand-accent">vs</span> {b.short}
                  </>
                ) : (
                  <>
                    {a.short} <span className="text-brand-accent">at</span> {f.event}
                  </>
                )}
              </div>
              <div className={`mt-1 text-sm ${dark ? "text-neutral-300" : "text-neutral-600"}`}>
                {f.teams} · {f.venue}
              </div>
            </div>
            <div className="col-span-2 flex items-center gap-2 sm:col-span-1">
              <ClubBadge club={a} size={44} />
              {b && <span className="text-xs font-bold text-neutral-400">v</span>}
              {b && <ClubBadge club={b} size={44} />}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
