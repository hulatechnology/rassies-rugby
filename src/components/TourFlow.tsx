import type { TourStop } from "@/data/types";

// Top-to-bottom timeline of the stops on a tour, joined by a line.
export default function TourFlow({ stops }: { stops: TourStop[] }) {
  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold text-brand-dark">The day, stop by stop</h2>
      <ol className="mt-4">
        {stops.map((stop, i) => {
          const isLast = i === stops.length - 1;
          return (
            <li key={stop.title} className="relative flex gap-4 pb-6 last:pb-0">
              {!isLast && (
                <span
                  aria-hidden
                  className="absolute left-[15px] top-8 h-[calc(100%-2rem)] w-0.5 bg-brand-accent/30"
                />
              )}
              <span
                className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                  stop.optional
                    ? "border-2 border-dashed border-brand-accent bg-white text-brand-accent"
                    : "bg-brand-accent text-white"
                }`}
              >
                {i + 1}
              </span>
              <div className="min-w-0 pt-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-brand-dark">{stop.title}</span>
                  {stop.optional && (
                    <span className="rounded-full bg-brand-ivory px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brand-dark">
                      Optional
                    </span>
                  )}
                </div>
                {stop.detail && <p className="mt-0.5 text-sm text-neutral-600">{stop.detail}</p>}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
