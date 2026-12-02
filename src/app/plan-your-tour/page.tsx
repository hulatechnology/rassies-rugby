import type { Metadata } from "next";
import EnquiryForm from "./EnquiryForm";
import { tours } from "@/data/tours";

export const metadata: Metadata = {
  title: "Plan Your Rugby Tour to South Africa",
  description:
    "Tell us your dates, squad size and level, and we will plan your rugby tour to Cape Town: fixtures, transfers, accommodation and sightseeing, priced per person.",
  alternates: { canonical: "/plan-your-tour" },
};

export default async function PlanYourTourPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { tour } = await searchParams;
  const preselected = typeof tour === "string" && tours.some((t) => t.slug === tour) ? [tour] : [];

  return (
    <div className="bg-brand-ivory">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:py-16 lg:grid-cols-[1fr_340px]">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-accent">Plan your tour</p>
          <h1 className="mt-2 text-4xl font-bold text-brand-dark sm:text-5xl">Tell us about your squad</h1>
          <p className="mt-3 max-w-xl text-neutral-600">
            The more you tell us, the more accurate your plan and price will be. Nothing is booked until you confirm.
          </p>
          <EnquiryForm tours={tours.map((t) => ({ slug: t.slug, name: t.name }))} preselected={preselected} />
        </div>
        <aside className="space-y-5 lg:pt-24">
          <div className="rounded-lg bg-white p-6 ring-1 ring-black/5">
            <h2 className="text-xl font-bold text-brand-dark">What happens next</h2>
            <ol className="mt-3 space-y-3 text-sm text-neutral-700">
              <li><span className="font-bold text-brand-accent">1.</span> We read your enquiry and may ask a few questions about your squad.</li>
              <li><span className="font-bold text-brand-accent">2.</span> We send a draft plan with fixtures, hotels and a day-by-day itinerary.</li>
              <li><span className="font-bold text-brand-accent">3.</span> You get a price per person in pounds, euro or dollars.</li>
            </ol>
          </div>
          <div className="rounded-lg bg-brand-dark p-6 text-white">
            <h2 className="text-xl font-bold">Group discounts</h2>
            <p className="mt-2 text-sm text-neutral-300">
              Prices drop at 30, 50 and 80 people. Count players, staff and supporters together.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
