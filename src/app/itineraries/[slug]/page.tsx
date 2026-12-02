import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, CtaBand, PageHero } from "@/components/ui";
import { getItinerary, itineraries, type DayKind } from "@/data/itineraries";
import { getTourBySlug } from "@/data/tours";

export function generateStaticParams() {
  return itineraries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const it = getItinerary((await params).slug);
  if (!it) return {};
  return { title: it.seoTitle, description: it.description, alternates: { canonical: `/itineraries/${it.slug}` } };
}

const KIND: Record<DayKind, { label: string; className: string }> = {
  travel: { label: "Travel", className: "bg-neutral-200 text-neutral-700" },
  match: { label: "Match day", className: "bg-brand-accent text-white" },
  training: { label: "Training", className: "bg-brand-grass text-white" },
  tour: { label: "Sightseeing", className: "bg-brand-ivory text-brand-dark ring-1 ring-black/10" },
  rest: { label: "Rest", className: "bg-sky-100 text-sky-900" },
};

export default async function ItineraryPage({ params }: { params: Promise<{ slug: string }> }) {
  const it = getItinerary((await params).slug);
  if (!it) notFound();
  const others = itineraries.filter((o) => o.slug !== it.slug);

  return (
    <div>
      <PageHero eyebrow={`${it.matches} matches · ${it.weeks * 7} days`} title={it.seoTitle.split(":")[0]} intro={it.summary} image={it.image} />

      <section className="mx-auto max-w-4xl px-4 py-12 sm:py-16">
        <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/itineraries", label: "Itineraries" }, { label: it.name }]} />

        <div className="mt-6 flex flex-wrap gap-2">
          {(Object.keys(KIND) as DayKind[]).map((k) => (
            <span key={k} className={`rounded-full px-3 py-1 text-xs font-semibold ${KIND[k].className}`}>
              {KIND[k].label}
            </span>
          ))}
        </div>

        <ol className="mt-8 divide-y divide-black/5 rounded-lg ring-1 ring-black/10">
          {it.days.map((d) => {
            const tour = d.tourSlug ? getTourBySlug(d.tourSlug) : undefined;
            return (
              <li key={d.day} className="grid gap-3 p-5 sm:grid-cols-[110px_1fr] sm:gap-6">
                <div>
                  <div className="font-display text-xl font-bold uppercase text-brand-dark">Day {d.day}</div>
                  <span className={`mt-1 inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${KIND[d.kind].className}`}>
                    {KIND[d.kind].label}
                  </span>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-brand-dark">{d.title}</h2>
                  <p className="mt-1 text-neutral-600">{d.detail}</p>
                  {tour && (
                    <Link href={`/sightseeing/${tour.slug}`} className="mt-2 inline-block text-sm font-semibold text-brand-accent hover:underline">
                      {tour.name} →
                    </Link>
                  )}
                </div>
              </li>
            );
          })}
        </ol>

        <p className="mt-6 text-sm text-neutral-500">
          This is a sample. Your actual plan depends on your fixtures, flight times and the weather, and we fit it
          around what your squad wants.
        </p>

        <div className="mt-12">
          <h2 className="text-2xl font-bold text-brand-dark">Other tour lengths</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {others.map((o) => (
              <Link key={o.slug} href={`/itineraries/${o.slug}`} className="rounded-full border border-black/10 px-5 py-2.5 text-sm font-semibold hover:border-brand-accent hover:text-brand-accent">
                {o.name} ({o.matches} matches)
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title={`Plan your ${it.weeks}-week tour`} />
    </div>
  );
}
