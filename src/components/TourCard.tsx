import Image from "next/image";
import Link from "next/link";
import type { Tour } from "@/data/types";
import Price from "@/components/Price";

export default function TourCard({ tour }: { tour: Tour }) {
  const prices = tour.durations.map((d) => d.usd).filter((p): p is number => p !== null);
  const fromPrice = prices.length > 0 ? Math.min(...prices) : null;

  return (
    <Link href={`/sightseeing/${tour.slug}`} className="group flex flex-col overflow-hidden rounded-lg bg-white ring-1 ring-black/5 transition hover:shadow-lg">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-200">
        <Image
          src={tour.image}
          alt={tour.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-brand-dark">
          {tour.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-2xl font-bold text-brand-dark transition group-hover:text-brand-accent">{tour.name}</h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-neutral-600">{tour.tagline}</p>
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
