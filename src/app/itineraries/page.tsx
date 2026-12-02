import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand, PageHero } from "@/components/ui";
import { itineraries } from "@/data/itineraries";

export const metadata: Metadata = {
  title: "Rugby Tour Itineraries for South Africa",
  description:
    "Sample 2, 3 and 4 week rugby tour itineraries for Cape Town, South Africa, with fixtures, training, transfers and sightseeing day by day.",
  alternates: { canonical: "/itineraries" },
};

export default function ItinerariesPage() {
  return (
    <div>
      <PageHero
        eyebrow="Sample itineraries"
        title="How a rugby tour fits together"
        intro="Every tour is built around your dates and fixtures. These sample plans show a typical balance of matches, training, recovery and sightseeing."
        image="/images/rugby/stadium-mountains.jpg"
      />
      <section className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <div className="grid gap-6 md:grid-cols-3">
          {itineraries.map((it) => (
            <Link key={it.slug} href={`/itineraries/${it.slug}`} className="group overflow-hidden rounded-lg bg-white ring-1 ring-black/5 transition hover:shadow-lg">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image src={it.image} alt="" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-accent">{it.matches} matches · {it.weeks * 7} days</p>
                <h2 className="mt-1 text-3xl font-bold text-brand-dark group-hover:text-brand-accent">{it.name}</h2>
                <p className="mt-2 text-sm text-neutral-600">{it.summary}</p>
                <span className="mt-4 inline-block text-xs font-bold uppercase tracking-[0.14em] text-brand-accent">See day by day →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </div>
  );
}
