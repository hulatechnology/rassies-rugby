import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "How a Rugby Tour to South Africa Works",
  description:
    "How we plan and run your rugby tour to South Africa, step by step: from your first enquiry to fixtures, transfers, sightseeing and the flight home.",
  alternates: { canonical: "/how-it-works" },
};

const STEPS = [
  {
    title: "You send an enquiry",
    body: "Tell us your dates, how many players, staff and supporters are travelling, your age grades or league, and what you want from the tour. Twelve to eighteen months ahead is ideal.",
  },
  {
    title: "We plan your tour",
    body: "We find opposition at your level and put together a day-by-day plan with matches, training, recovery and sightseeing. You get a price per person in pounds, euro or dollars.",
  },
  {
    title: "You confirm",
    body: "Once you are happy with the plan, we confirm fixtures and book transport and tours. You book flights through your travel agent or the airline's group desk, and send us the times.",
  },
  {
    title: "We send the paperwork",
    body: "Before you travel you get a full itinerary, fixture list and a contact list, ready to share with players, parents or your committee.",
  },
  {
    title: "We meet you at arrivals",
    body: "We are at Cape Town International Airport when you land, and take the squad to the hotel. From then on our transport takes you to every session, match and day out.",
  },
  {
    title: "On tour",
    body: "One local contact looks after your tour manager the whole way through, on call around the clock. If a fixture moves or the weather turns, we sort it.",
  },
  {
    title: "Home time",
    body: "We take the squad back to the airport, timed to your flight.",
  },
];

const SPLIT = [
  {
    title: "What we arrange",
    items: [
      "Fixtures against local schools or clubs",
      "Grounds, referees and the after-match function",
      "Airport pickup and drop-off",
      "Transport to every training session, match and day out",
      "Training fields and gym sessions",
      "Sightseeing and team nights",
      "A local contact around the clock",
    ],
  },
  {
    title: "What you arrange",
    items: [
      "Flights to and from Cape Town",
      "Passports and any documents for under-18s",
      "Travel and medical insurance that covers rugby",
      "Your squad, kit and spending money",
    ],
  },
];

export default function HowItWorksPage() {
  return (
    <div>
      <PageHero
        eyebrow="How it works"
        title="From first enquiry to the flight home"
        intro="You book the flights. We take care of everything on the ground in South Africa."
        image="/images/rugby/night-pitch.jpg"
      />

      {/* Timeline: runs down the page on phones, across in rows of four on desktop */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <ol className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.title} className="relative">
              <div className="flex items-center gap-3">
                <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-accent font-display text-xl font-bold text-white">
                  {i + 1}
                </span>
                {i < STEPS.length - 1 && <span aria-hidden className="hidden h-0.5 flex-1 bg-brand-accent/25 sm:block" />}
              </div>
              <h2 className="mt-4 text-2xl font-bold text-brand-dark">{s.title}</h2>
              <p className="mt-1.5 text-[15px] leading-relaxed text-neutral-600">{s.body}</p>
            </li>
          ))}
          <li aria-hidden className="relative hidden min-h-56 overflow-hidden rounded-lg sm:block">
            <Image src="/images/rugby/team-coach.jpg" alt="" fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover" />
          </li>
        </ol>
      </section>

      <section className="bg-brand-ivory py-16 sm:py-20">
        <div className="mx-auto grid max-w-5xl gap-6 px-4 md:grid-cols-2">
          {SPLIT.map((col) => (
            <div key={col.title} className="rounded-lg bg-white p-7 ring-1 ring-black/5">
              <h2 className="text-2xl font-bold text-brand-dark">{col.title}</h2>
              <ul className="mt-4 space-y-2.5">
                {col.items.map((item) => (
                  <li key={item} className="flex gap-3 text-neutral-700">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <CtaBand />
    </div>
  );
}
