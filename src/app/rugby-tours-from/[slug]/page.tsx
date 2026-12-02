import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, ButtonLink, CtaBand, PageHero } from "@/components/ui";
import { countries, flagFor, getCountry } from "@/data/countries";
import { audiences } from "@/data/audiences";
import { itineraries } from "@/data/itineraries";
import { touringClubs } from "@/data/clubs";
import { ClubTile } from "@/components/Clubs";

export function generateStaticParams() {
  return countries.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = getCountry((await params).slug);
  if (!c) return {};
  return { title: c.seoTitle, description: c.description, alternates: { canonical: `/rugby-tours-from/${c.slug}` } };
}

export default async function CountryPage({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCountry((await params).slug);
  if (!c) notFound();
  const local = c.slug === "south-africa";

  const facts = [
    { title: "Getting here", body: c.flights },
    { title: "Time difference", body: c.timeDifference },
    { title: "When teams tour", body: c.whenTheyTour },
    { title: "Prices", body: c.currencyNote },
  ];

  return (
    <div>
      <PageHero eyebrow={local ? "Touring Cape Town" : `Touring from ${c.name}`} title={c.seoTitle} intro={c.intro} image={c.image ?? "/images/hero-banner.jpg"}>
        <div className="mt-8 flex items-center gap-5">
          <Image src={flagFor(c.slug)} alt={`${c.name} flag`} width={60} height={40} className="h-10 w-[60px] rounded-sm object-cover shadow-lg ring-1 ring-white/30" />
          <ButtonLink href="/plan-your-tour">Plan your tour</ButtonLink>
        </div>
      </PageHero>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/rugby-tours-from", label: "Touring from" }, { label: local ? "South Africa" : c.name }]} />

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {facts.map((f) => (
            <div key={f.title} className="rounded-lg bg-brand-ivory p-6">
              <h2 className="text-2xl font-bold text-brand-dark">{f.title}</h2>
              <p className="mt-2 leading-relaxed text-neutral-700">{f.body}</p>
            </div>
          ))}
        </div>

        {c.slug === "argentina" && (
          <div className="mt-14">
            <h2 className="text-3xl font-bold text-brand-dark">Argentine clubs touring with us in 2027</h2>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {touringClubs.map((club) => (
                <ClubTile key={club.slug} club={club} />
              ))}
            </div>
            <Link href="/fixtures" className="mt-4 inline-block text-sm font-semibold text-brand-accent hover:underline">
              See the 2027 fixtures →
            </Link>
          </div>
        )}

        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold text-brand-dark">What we arrange for {c.people} squads</h2>
            <ul className="mt-5 space-y-3">
              {[
                "Fixtures against Western Cape schools and clubs, matched to your level",
                "Airport pickup when you land and drop-off when you leave",
                "Transport to every training session, match and day out",
                "Sightseeing on rest days: Table Mountain, Robben Island, Cape Point, a safari",
                "A local contact for your tour manager, around the clock",
              ].map((item) => (
                <li key={item} className="flex gap-3 text-neutral-700">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-brand-dark">Tours we run</h2>
            <ul className="mt-5 divide-y divide-black/5">
              {audiences.map((a) => (
                <li key={a.slug}>
                  <Link href={`/who-we-host/${a.slug}`} className="flex justify-between py-3 font-semibold text-brand-dark hover:text-brand-accent">
                    {a.name} <span aria-hidden>→</span>
                  </Link>
                </li>
              ))}
              {itineraries.map((it) => (
                <li key={it.slug}>
                  <Link href={`/itineraries/${it.slug}`} className="flex justify-between py-3 font-semibold text-brand-dark hover:text-brand-accent">
                    Sample {it.name} <span aria-hidden>→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand title={local ? "Plan your tour to Cape Town" : `Plan your tour from ${c.name}`} />
    </div>
  );
}
