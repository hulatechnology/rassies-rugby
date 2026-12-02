import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ButtonLink, CtaBand, SampleTag, SectionTitle } from "@/components/ui";
import ToursGrid from "@/components/ToursGrid";
import { tours } from "@/data/tours";
import { audiences } from "@/data/audiences";
import { countries } from "@/data/countries";
import { itineraries } from "@/data/itineraries";
import { guides } from "@/data/guides";
import { sampleQuotes } from "@/data/placeholders";
import { clubs } from "@/data/clubs";
import { ClubBadge, FixtureList } from "@/components/Clubs";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const PILLARS = [
  {
    title: "Fixtures",
    body: "Matches against Western Cape schools and clubs at your level, with grounds, referees and the after-match function arranged.",
    image: "/images/rugby/club-match-2.jpg",
    href: "/fixtures",
  },
  {
    title: "Transfers",
    body: "Airport pickup and drop-off, and our own transport to every training session, match and day out. Door to door, the whole tour.",
    image: "/images/rugby/team-coach.jpg",
    href: "/transfers",
  },
  {
    title: "Sightseeing",
    body: "Table Mountain, Robben Island, Cape Point, a Big Five safari and more, fitted around your matches and recovery days.",
    image: "/images/tours/cape-point.jpg",
    href: "/sightseeing",
  },
];

const STEPS = [
  { title: "Tell us about your squad", body: "Dates, numbers, age grades and level." },
  { title: "We plan the tour", body: "Fixtures, transport, sightseeing and a day-by-day plan, priced per person." },
  { title: "You confirm", body: "We lock in fixtures and bookings, and send your final itinerary." },
  { title: "We meet you at arrivals", body: "From then on we take care of every move until you fly home." },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-brand-dark text-white">
        <Image
          src="/images/rugby/posts-sunset.jpg"
          alt="Rugby posts on a pitch at sunset"
          fill
          priority
          quality={95}
          sizes="100vw"
          className="-z-10 object-cover object-[center_30%]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-dark/85 via-brand-dark/35 to-transparent" />
        <div className="mx-auto max-w-6xl px-4 py-24 sm:py-36">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-brand-accent-light">
            Cape Town · South Africa
          </p>
          <h1 className="mt-4 max-w-3xl text-5xl font-bold sm:text-7xl">Rugby tours to South Africa</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-100">
            We arrange your fixtures, airport transfers, match-day transport and sightseeing for 2 to 4 week tours.
            Run on the ground in Cape Town, for schools, clubs, veterans and women&apos;s teams.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/plan-your-tour">Plan your tour</ButtonLink>
            <ButtonLink href="/itineraries" variant="outline-light">
              Sample itineraries
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* Key facts strip */}
      <section className="border-b border-black/5 bg-brand-ivory">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-8 text-center md:grid-cols-4">
          {[
            ["2 to 4 weeks", "Typical tour length"],
            ["3 to 5 matches", "Matched to your level"],
            ["Door to door", "Transport the whole tour"],
            ["$ £ €", "Prices per person"],
          ].map(([big, small]) => (
            <div key={big}>
              <div className="font-display text-2xl font-bold uppercase text-brand-dark sm:text-3xl">{big}</div>
              <div className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-neutral-500">{small}</div>
            </div>
          ))}
        </div>
      </section>

      {/* What we arrange */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:py-24">
        <SectionTitle
          eyebrow="What we arrange"
          title="Everything on the ground, from arrivals to departures"
          intro="You book the flights. We take care of the rest: one local team looking after your squad for the whole tour."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PILLARS.map((p) => (
            <Link key={p.title} href={p.href} className="group overflow-hidden rounded-lg bg-white ring-1 ring-black/5 transition hover:shadow-lg">
              <div className="relative aspect-[3/2] overflow-hidden">
                <Image src={p.image} alt="" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <h3 className="text-3xl font-bold text-brand-dark group-hover:text-brand-accent">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{p.body}</p>
                <span className="mt-4 inline-block text-xs font-bold uppercase tracking-[0.14em] text-brand-accent">Find out more →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Who we host */}
      <section className="bg-brand-dark py-20 text-white sm:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-accent-light">Who we host</p>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Tours for every kind of squad</h2>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {audiences.map((a) => (
              <Link
                key={a.slug}
                href={`/who-we-host/${a.slug}`}
                className="group relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-lg p-5 sm:aspect-[3/4]"
              >
                <Image src={a.image} alt="" fill sizes="(max-width: 640px) 100vw, 20vw" className="-z-10 object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-dark via-brand-dark/50 to-transparent" />
                <h3 className="text-2xl font-bold">{a.name}</h3>
                <p className="mt-1 text-sm leading-snug text-neutral-300">{a.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionTitle eyebrow="How it works" title="Four steps to your tour" />
          <ButtonLink href="/how-it-works" variant="outline">
            The full process
          </ButtonLink>
        </div>
        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.title} className="border-t-4 border-brand-accent pt-5">
              <div className="font-display text-4xl font-bold text-brand-accent">{String(i + 1).padStart(2, "0")}</div>
              <h3 className="mt-2 text-xl font-bold text-brand-dark">{s.title}</h3>
              <p className="mt-1.5 text-sm text-neutral-600">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Itineraries */}
      <section className="bg-brand-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <SectionTitle
            eyebrow="Sample itineraries"
            title="2, 3 and 4 week tours, day by day"
            intro="Every tour is planned around your dates and fixtures. These show how a typical tour fits together."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {itineraries.map((it) => (
              <Link key={it.slug} href={`/itineraries/${it.slug}`} className="group overflow-hidden rounded-lg bg-white ring-1 ring-black/5 transition hover:shadow-lg">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={it.image} alt="" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  <span className="absolute left-4 top-4 rounded-full bg-brand-accent px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                    {it.matches} matches
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-3xl font-bold text-brand-dark group-hover:text-brand-accent">{it.weeks} weeks</h3>
                  <p className="mt-2 text-sm text-neutral-600">{it.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 2027 touring calendar */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-start">
          <div>
            <SectionTitle
              eyebrow="Touring calendar 2027"
              title="Argentine sides touring with us"
              intro="Five Argentine clubs taking on Cape Town and Pretoria sides: seven fixtures between January and March."
            />
            <div className="mt-8 grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-3">
              {clubs.map((c) => (
                <div key={c.slug} className="flex flex-col items-center gap-2 rounded-lg bg-brand-ivory p-3 text-center">
                  <ClubBadge club={c} size={56} />
                  <span className="text-[11px] font-semibold leading-tight text-brand-dark">{c.short}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <FixtureList limit={5} />
            <div className="mt-6">
              <ButtonLink href="/fixtures" variant="outline">
                Full 2027 calendar
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* Sightseeing */}
      <section className="border-t border-black/5 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionTitle
              eyebrow="Rest days"
              title="See the best of Cape Town between matches"
              intro="Prices per person, with discounts for groups of 30, 50 and 80+."
            />
            <ButtonLink href="/sightseeing" variant="outline">
              All {tours.length} tours
            </ButtonLink>
          </div>
          <div className="mt-10">
            <ToursGrid tours={tours.slice(0, 6)} filters={false} />
          </div>
        </div>
      </section>

      {/* Quotes (samples) */}
      <section className="bg-brand-dark py-20 text-white">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold sm:text-4xl">From the tour managers</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {sampleQuotes.map((q) => (
              <figure key={q.team} className="rounded-lg bg-white/5 p-6 ring-1 ring-white/10">
                <SampleTag />
                <blockquote className="mt-3 leading-relaxed text-neutral-200">&ldquo;{q.quote}&rdquo;</blockquote>
                <figcaption className="mt-4 text-sm">
                  <span className="font-semibold text-white">{q.name}</span>
                  <span className="text-neutral-400">, {q.team}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Touring from + guides */}
      <section className="mx-auto grid max-w-6xl gap-14 px-4 py-20 sm:py-24 lg:grid-cols-2">
        <div>
          <SectionTitle eyebrow="Touring from" title="Planning a tour from…" />
          <div className="mt-6 flex flex-wrap gap-2">
            {countries.map((c) => (
              <Link
                key={c.slug}
                href={`/rugby-tours-from/${c.slug}`}
                className="rounded-full border border-black/10 px-4 py-2 text-sm font-semibold text-brand-dark transition hover:border-brand-accent hover:text-brand-accent"
              >
                {c.slug === "south-africa" ? "Elsewhere in South Africa" : c.name}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <SectionTitle eyebrow="Guides" title="Planning help for tour managers" />
          <ul className="mt-6 divide-y divide-black/5">
            {guides.map((g) => (
              <li key={g.slug}>
                <Link href={`/guides/${g.slug}`} className="flex items-center justify-between gap-4 py-3 font-semibold text-brand-dark hover:text-brand-accent">
                  {g.title}
                  <span aria-hidden>→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </div>
  );
}
