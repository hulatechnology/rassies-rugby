import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand, PageHero, SampleTag } from "@/components/ui";
import { sampleQuotes } from "@/data/placeholders";

export const metadata: Metadata = {
  title: "Past Rugby Tours",
  description: "Schools and clubs we have hosted on rugby tours to Cape Town, South Africa, in their own words.",
  alternates: { canonical: "/past-tours" },
};

// The "On tour" photo gallery is hidden until Rassie's own tour photos arrive.
// Stock photos here would look like his real tours. Add real photos here and show them in a grid.
const PHOTOS: string[] = [];

export default function PastToursPage() {
  return (
    <div>
      <PageHero
        eyebrow="Past tours"
        title="Squads we have hosted"
        intro="What tour managers, coaches and captains say about touring Cape Town with us."
        image="/images/rugby/sunset-kick.jpg"
      />
      <section className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <div className="grid gap-6 md:grid-cols-3">
          {sampleQuotes.map((q) => (
            <figure key={q.team} className="rounded-lg bg-brand-ivory p-7">
              <SampleTag />
              <blockquote className="mt-3 text-lg leading-relaxed text-brand-dark">&ldquo;{q.quote}&rdquo;</blockquote>
              <figcaption className="mt-4 text-sm">
                <span className="font-semibold">{q.name}</span>
                <span className="text-neutral-500">, {q.team}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        {PHOTOS.length > 0 && (
          <>
            <h2 className="mt-16 text-3xl font-bold text-brand-dark">On tour</h2>
            <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3">
              {PHOTOS.map((src) => (
                <div key={src} className="relative aspect-[4/3] overflow-hidden rounded-lg">
                  <Image src={src} alt="" fill sizes="(max-width: 768px) 50vw, 33vw" className="object-cover" />
                </div>
              ))}
            </div>
          </>
        )}
      </section>
      <CtaBand />
    </div>
  );
}
