import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHero } from "@/components/ui";
import { countries } from "@/data/countries";

export const metadata: Metadata = {
  title: "Rugby Tours to South Africa by Country",
  description:
    "Planning a rugby tour to South Africa from England, Ireland, Scotland, Wales, France, Italy, New Zealand, Australia or Argentina? Flights, time zones and timing.",
  alternates: { canonical: "/rugby-tours-from" },
};

export default function CountriesPage() {
  return (
    <div>
      <PageHero eyebrow="Touring from" title="Rugby tours to South Africa, wherever you are" image="/images/hero-banner.jpg" />
      <section className="mx-auto grid max-w-6xl gap-4 px-4 py-16 sm:grid-cols-2 lg:grid-cols-3">
        {countries.map((c) => (
          <Link key={c.slug} href={`/rugby-tours-from/${c.slug}`} className="rounded-lg p-6 ring-1 ring-black/10 transition hover:ring-brand-accent">
            <h2 className="text-2xl font-bold text-brand-dark">{c.slug === "south-africa" ? "Elsewhere in South Africa" : `From ${c.name}`}</h2>
            <p className="mt-2 text-sm text-neutral-600">{c.timeDifference}</p>
          </Link>
        ))}
      </section>
      <CtaBand />
    </div>
  );
}
