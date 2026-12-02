import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Breadcrumbs, CtaBand } from "@/components/ui";
import GroupPricing from "@/components/GroupPricing";
import TourFlow from "@/components/TourFlow";
import TourCard from "@/components/TourCard";
import { getTourBySlug, tours } from "@/data/tours";

export function generateStaticParams() {
  return tours.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const tour = getTourBySlug((await params).slug);
  if (!tour) return {};
  return {
    title: `${tour.name} Tour for Rugby Teams in Cape Town`,
    description: `${tour.tagline} Priced per person with group discounts for touring rugby squads.`,
    alternates: { canonical: `/sightseeing/${tour.slug}` },
  };
}

export default async function TourPage({ params }: { params: Promise<{ slug: string }> }) {
  const tour = getTourBySlug((await params).slug);
  if (!tour) notFound();
  const more = tours.filter((t) => t.slug !== tour.slug && t.category === tour.category).slice(0, 3);

  return (
    <div>
      <div className="mx-auto max-w-6xl px-4 py-8">
        <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/sightseeing", label: "Sightseeing" }, { label: tour.name }]} />

        <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_420px]">
          <div>
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-neutral-200">
              <Image src={tour.image} alt={tour.name} fill priority sizes="(max-width: 1024px) 100vw, 700px" className="object-cover" />
            </div>
            {tour.gallery && tour.gallery.length > 0 && (
              <div className="mt-3 grid grid-cols-3 gap-3">
                {tour.gallery.slice(0, 3).map((src) => (
                  <div key={src} className="relative aspect-[4/3] overflow-hidden rounded-lg bg-neutral-200">
                    <Image src={src} alt={tour.name} fill sizes="(max-width: 1024px) 33vw, 230px" className="object-cover" />
                  </div>
                ))}
              </div>
            )}
            <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-brand-accent">{tour.category}</p>
            <h1 className="mt-1 text-4xl font-bold text-brand-dark sm:text-5xl">{tour.name}</h1>
            <p className="mt-4 text-lg leading-relaxed text-neutral-700">{tour.intro}</p>

            <div className="mt-5 rounded-lg border-l-4 border-brand-grass bg-brand-ivory p-4 text-sm">
              <span className="font-bold text-brand-grass">Best for on a rugby tour: </span>
              {tour.bestFor}
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {tour.highlights.map((h) => (
                <span key={h} className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-brand-dark">
                  {h}
                </span>
              ))}
            </div>

            {tour.stops && <TourFlow stops={tour.stops} />}

            {tour.notes && (
              <ul className="mt-8 space-y-1.5 text-sm text-neutral-500">
                {tour.notes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            )}
          </div>

          <div className="lg:sticky lg:top-24 lg:self-start">
            <GroupPricing tour={tour} />
          </div>
        </div>

        {more.length > 0 && (
          <div className="mt-20">
            <h2 className="text-3xl font-bold text-brand-dark">More {tour.category.toLowerCase()}</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((t) => (
                <TourCard key={t.slug} tour={t} />
              ))}
            </div>
          </div>
        )}
      </div>
      <CtaBand />
    </div>
  );
}
