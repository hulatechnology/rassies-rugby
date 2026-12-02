import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand, PageHero } from "@/components/ui";
import { guides } from "@/data/guides";

export const metadata: Metadata = {
  title: "Rugby Tour Planning Guides",
  description:
    "Guides for tour managers planning a rugby tour to South Africa: costs, best time to tour, safety, packing, fixtures and a planning timeline.",
  alternates: { canonical: "/guides" },
};

export default function GuidesPage() {
  return (
    <div>
      <PageHero eyebrow="Guides" title="Planning help for tour managers" image="/images/rugby/ball-on-grass.jpg" />
      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-16 sm:grid-cols-2 lg:grid-cols-3">
        {guides.map((g) => (
          <Link key={g.slug} href={`/guides/${g.slug}`} className="group overflow-hidden rounded-lg bg-white ring-1 ring-black/5 transition hover:shadow-lg">
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image src={g.image} alt="" fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover transition duration-700 group-hover:scale-105" />
            </div>
            <div className="p-6">
              <h2 className="text-2xl font-bold text-brand-dark group-hover:text-brand-accent">{g.title}</h2>
              <p className="mt-2 line-clamp-3 text-sm text-neutral-600">{g.description}</p>
            </div>
          </Link>
        ))}
      </section>
      <CtaBand />
    </div>
  );
}
