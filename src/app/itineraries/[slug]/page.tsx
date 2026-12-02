import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, ButtonLink, CtaBand, PageHero } from "@/components/ui";
import { dayCounts, getItinerary, itineraries, type DayKind } from "@/data/itineraries";
import { getTourBySlug } from "@/data/tours";

export function generateStaticParams() {
  return itineraries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const it = getItinerary((await params).slug);
  if (!it) return {};
  return { title: it.seoTitle, description: it.description, alternates: { canonical: `/itineraries/${it.slug}` } };
}

// row = the left edge and background each day gets in the list, so the plan can be scanned by colour
const KIND: Record<DayKind, { label: string; className: string; row: string }> = {
  travel: { label: "Travel", className: "bg-neutral-200 text-neutral-700", row: "border-l-neutral-300" },
  match: { label: "Match day", className: "bg-brand-accent text-white", row: "border-l-brand-accent bg-brand-accent/[0.05]" },
  training: { label: "Training", className: "bg-brand-grass text-white", row: "border-l-brand-grass bg-brand-grass/[0.05]" },
  tour: { label: "Sightseeing", className: "bg-amber-100 text-amber-900", row: "border-l-amber-400 bg-amber-50/60" },
  rest: { label: "Rest", className: "bg-sky-100 text-sky-900", row: "border-l-sky-300 bg-sky-50/60" },
};

export default async function ItineraryPage({ params }: { params: Promise<{ slug: string }> }) {
  const it = getItinerary((await params).slug);
  if (!it) notFound();
  const others = itineraries.filter((o) => o.slug !== it.slug);
  const counts = dayCounts(it);

  return (
    <div>
      <PageHero eyebrow={`${it.matches} matches · ${it.weeks * 7} days`} title={it.seoTitle.split(":")[0]} intro={it.summary} image={it.image} />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
        <div>
        <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/itineraries", label: "Itineraries" }, { label: it.name }]} />

        <div className="mt-6 flex flex-wrap gap-2">
          {(Object.keys(KIND) as DayKind[]).map((k) => (
            <span key={k} className={`rounded-full px-3 py-1 text-xs font-semibold ${KIND[k].className}`}>
              {KIND[k].label}
            </span>
          ))}
        </div>

        <ol className="mt-8 divide-y divide-black/5 overflow-hidden rounded-lg ring-1 ring-black/10">
          {it.days.map((d) => {
            const tour = d.tourSlug ? getTourBySlug(d.tourSlug) : undefined;
            return (
              <li key={d.day} className={`grid gap-3 border-l-4 p-5 sm:grid-cols-[110px_1fr] sm:gap-6 ${KIND[d.kind].row}`}>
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
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-lg bg-brand-dark p-6 text-white">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-accent-light">This plan at a glance</p>
            <h2 className="mt-2 text-3xl font-bold">{it.name}</h2>
            <dl className="mt-5 space-y-2.5 text-sm">
              {[
                ["Days", it.weeks * 7],
                ["Matches", it.matches],
                ["Training days", counts.training],
                ["Sightseeing days", counts.tour],
                ["Rest days", counts.rest],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between border-b border-white/10 pb-2.5">
                  <dt className="text-neutral-300">{k}</dt>
                  <dd className="font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6">
              <ButtonLink href="/plan-your-tour">Price this tour</ButtonLink>
            </div>
            <p className="mt-4 text-xs text-neutral-400">Prices per person in pounds, euro or dollars, with group discounts.</p>
          </div>
        </aside>
        </div>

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
