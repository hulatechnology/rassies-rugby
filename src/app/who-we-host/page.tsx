import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand, PageHero } from "@/components/ui";
import { audiences } from "@/data/audiences";

export const metadata: Metadata = {
  title: "Who We Host: School, Club, Veterans & Women's Rugby Tours",
  description:
    "Rugby tours to South Africa for school teams, club teams, veterans, women's teams and universities. Fixtures, transport and sightseeing in Cape Town.",
  alternates: { canonical: "/who-we-host" },
};

export default function WhoWeHostPage() {
  return (
    <div>
      <PageHero eyebrow="Who we host" title="Tours for every kind of squad" image="/images/rugby/club-match.jpg" />
      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-16 sm:grid-cols-2 lg:grid-cols-3">
        {audiences.map((a) => (
          <Link key={a.slug} href={`/who-we-host/${a.slug}`} className="group overflow-hidden rounded-lg bg-white ring-1 ring-black/5 transition hover:shadow-lg">
            <div className="relative aspect-[3/2] overflow-hidden">
              <Image src={a.image} alt="" fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover transition duration-700 group-hover:scale-105" />
            </div>
            <div className="p-6">
              <h2 className="text-3xl font-bold text-brand-dark group-hover:text-brand-accent">{a.name}</h2>
              <p className="mt-2 text-sm text-neutral-600">{a.short}</p>
            </div>
          </Link>
        ))}
        <Link href="/plan-your-tour" className="group flex flex-col justify-center rounded-lg bg-brand-dark p-8 text-white transition hover:bg-brand-accent">
          <h2 className="text-3xl font-bold">Not sure which fits?</h2>
          <p className="mt-3 text-neutral-300 group-hover:text-white">
            Mixed squads, two teams, or something different? Tell us who is travelling and we will plan around you.
          </p>
          <span className="mt-6 text-xs font-bold uppercase tracking-[0.14em] text-brand-accent-light group-hover:text-white">Ask us →</span>
        </Link>
      </section>
      <CtaBand />
    </div>
  );
}
