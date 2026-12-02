import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand, PageHero } from "@/components/ui";
import { countries, flagFor } from "@/data/countries";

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
      {/* 10 countries: 5 across on desktop, 2 across on phones, so no country sits alone */}
      <section className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 py-16 md:grid-cols-3 lg:grid-cols-5">
        {countries.map((c) => (
          <Link key={c.slug} href={`/rugby-tours-from/${c.slug}`} className="group flex flex-col rounded-lg p-5 ring-1 ring-black/10 transition hover:shadow-lg hover:ring-brand-accent">
            <Image src={flagFor(c.slug)} alt={`${c.name} flag`} width={60} height={40} className="h-10 w-[60px] rounded-sm object-cover shadow ring-1 ring-black/10" />
            <h2 className="mt-4 text-2xl font-bold leading-tight text-brand-dark group-hover:text-brand-accent">{c.slug === "south-africa" ? "Elsewhere in South Africa" : `From ${c.name}`}</h2>
            <p className="mt-2 line-clamp-3 text-sm text-neutral-600">{c.timeDifference}</p>
          </Link>
        ))}
      </section>
      <CtaBand />
    </div>
  );
}
