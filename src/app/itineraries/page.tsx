import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand, PageHero } from "@/components/ui";
import { dayCounts, itineraries } from "@/data/itineraries";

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

        <h2 className="mt-16 text-3xl font-bold text-brand-dark">Compare the tour lengths</h2>
        <div className="mt-6 overflow-x-auto rounded-lg ring-1 ring-black/10">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-brand-dark text-xs uppercase tracking-wide text-white">
              <tr>
                <th className="px-5 py-3 font-semibold">Tour</th>
                <th className="px-5 py-3 font-semibold">Days</th>
                <th className="px-5 py-3 font-semibold">Matches</th>
                <th className="px-5 py-3 font-semibold">Training days</th>
                <th className="px-5 py-3 font-semibold">Sightseeing days</th>
                <th className="px-5 py-3 font-semibold">Rest days</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody>
              {itineraries.map((it) => {
                const c = dayCounts(it);
                return (
                  <tr key={it.slug} className="border-t border-black/5 odd:bg-brand-ivory/50">
                    <td className="px-5 py-4 font-display text-lg font-bold uppercase text-brand-dark">{it.name}</td>
                    <td className="px-5 py-4">{it.weeks * 7}</td>
                    <td className="px-5 py-4 font-semibold text-brand-accent">{it.matches}</td>
                    <td className="px-5 py-4">{c.training}</td>
                    <td className="px-5 py-4">{c.tour}</td>
                    <td className="px-5 py-4">{c.rest}</td>
                    <td className="px-5 py-4 text-right">
                      <Link href={`/itineraries/${it.slug}`} className="text-xs font-bold uppercase tracking-[0.14em] text-brand-accent hover:underline">
                        Day by day →
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-neutral-500">Counted from the sample plans. Your tour is built around your own dates and fixtures.</p>
      </section>
      <CtaBand />
    </div>
  );
}
