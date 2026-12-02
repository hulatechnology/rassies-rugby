import type { Metadata } from "next";
import ToursGrid from "@/components/ToursGrid";
import CurrencySwitcher from "@/components/CurrencySwitcher";
import { CtaBand, PageHero } from "@/components/ui";
import { tours } from "@/data/tours";
import { GROUP_TIERS } from "@/lib/currency";

export const metadata: Metadata = {
  title: "Cape Town Sightseeing for Touring Rugby Teams",
  description:
    "Cape Town tours for rugby squads on rest days: Table Mountain, Robben Island, Cape Point, a Big Five safari and more. Prices per person with group discounts.",
  alternates: { canonical: "/sightseeing" },
};

export default function SightseeingPage() {
  return (
    <div>
      <PageHero
        eyebrow="Sightseeing"
        title="Cape Town on your rest days"
        intro="Tours we fit around your matches and recovery days. Prices are per person, with group discounts."
        image="/images/tours/cape-point.jpg"
      />
      <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <div className="mb-8 flex flex-col gap-4 rounded-lg bg-brand-ivory p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-sm text-neutral-700">
            <span className="font-bold text-brand-dark">Group discounts: </span>
            {GROUP_TIERS.filter((t) => t.discount)
              .map((t) => `${t.min}+ people ${Math.round(t.discount * 100)}% off`)
              .join(" · ")}
          </div>
          <CurrencySwitcher />
        </div>
        <ToursGrid tours={tours} feature />
      </section>
      <CtaBand />
    </div>
  );
}
