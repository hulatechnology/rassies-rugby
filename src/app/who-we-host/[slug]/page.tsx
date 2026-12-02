import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, ButtonLink, CtaBand, PageHero } from "@/components/ui";
import TourCard from "@/components/TourCard";
import { audiences, getAudience } from "@/data/audiences";
import { itineraries } from "@/data/itineraries";
import { getTourBySlug } from "@/data/tours";
import type { Tour } from "@/data/types";

export function generateStaticParams() {
  return audiences.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = getAudience((await params).slug);
  if (!a) return {};
  return { title: a.seoTitle, description: a.description, alternates: { canonical: `/who-we-host/${a.slug}` } };
}

export default async function AudiencePage({ params }: { params: Promise<{ slug: string }> }) {
  const a = getAudience((await params).slug);
  if (!a) notFound();
  const suggested = a.suggestedTours.map(getTourBySlug).filter((t): t is Tour => Boolean(t));

  return (
    <div>
      <PageHero eyebrow="Who we host" title={a.seoTitle} intro={a.intro} image={a.image}>
        <div className="mt-8">
          <ButtonLink href="/plan-your-tour">Plan your tour</ButtonLink>
        </div>
      </PageHero>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/who-we-host", label: "Who we host" }, { label: a.name }]} />
        <div className="mt-8 grid gap-12 lg:grid-cols-[1fr_360px]">
          <div>
            <h2 className="text-3xl font-bold text-brand-dark">What we arrange</h2>
            <ul className="mt-5 space-y-3">
              {a.whatWeSort.map((item) => (
                <li key={item} className="flex gap-3 text-neutral-700">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <aside className="space-y-5">
            <div className="rounded-lg bg-brand-ivory p-6">
              <h2 className="text-xl font-bold text-brand-dark">Fixtures</h2>
              <p className="mt-2 text-sm leading-relaxed text-neutral-700">{a.fixtures}</p>
            </div>
            <div className="rounded-lg bg-brand-ivory p-6">
              <h2 className="text-xl font-bold text-brand-dark">Typical tour</h2>
              <p className="mt-2 text-sm leading-relaxed text-neutral-700">{a.typicalTour}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {itineraries.map((it) => (
                  <Link key={it.slug} href={`/itineraries/${it.slug}`} className="text-sm font-semibold text-brand-accent hover:underline">
                    {it.weeks}-week plan →
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-brand-ivory py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-brand-dark">Popular days out for {a.name.toLowerCase()}</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {suggested.slice(0, 3).map((t) => (
              <TourCard key={t.slug} tour={t} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </div>
  );
}
