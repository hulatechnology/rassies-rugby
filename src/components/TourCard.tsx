import Image from "next/image";
import Link from "next/link";
import type { Tour } from "@/data/types";
import Price from "@/components/Price";

export default function TourCard({ tour, featured = false, compact = false }: { tour: Tour; featured?: boolean; compact?: boolean }) {
  const prices = tour.durations.map((d) => d.usd).filter((p): p is number => p !== null);
  const fromPrice = prices.length > 0 ? Math.min(...prices) : null;

  return (
    <Link
      href={`/sightseeing/${tour.slug}`}
      className={`group flex flex-col overflow-hidden rounded-lg bg-white ring-1 ring-black/5 transition hover:shadow-lg ${featured ? "sm:col-span-2 lg:row-span-2" : ""}`}
    >
      <div className={`relative w-full overflow-hidden bg-neutral-200 ${featured ? "aspect-[4/3] lg:aspect-auto lg:min-h-80 lg:flex-1" : "aspect-[4/3]"}`}>
        <Image
          src={tour.image}
          alt={tour.name}
          fill
          sizes={featured ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"}
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-brand-dark">
          {tour.category}
        </span>
      </div>
      <div className={`flex flex-col p-5 ${featured ? "" : "flex-1"}`}>
        <h3 className={`font-bold text-brand-dark transition group-hover:text-brand-accent ${featured ? "text-3xl sm:text-4xl" : compact ? "text-xl" : "text-2xl"}`}>{tour.name}</h3>
        <p className={`mt-1.5 text-sm text-neutral-600 ${featured ? "" : "line-clamp-2"}`}>{tour.tagline}</p>
        <p className="mt-3 text-xs text-brand-grass">
          <span className="font-bold">Best for: </span>
          {tour.bestFor}
        </p>
        <div className="mt-auto flex items-baseline gap-1.5 pt-4">
          {fromPrice === null ? (
            <span className="text-sm font-bold text-brand-accent">Price per group on request</span>
          ) : (
            <>
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-500">From</span>
              <Price usd={fromPrice} className="text-lg font-bold text-brand-accent" />
              <span className="text-xs text-neutral-500">per person</span>
            </>
          )}
        </div>
      </div>
    </Link>
  );
}
