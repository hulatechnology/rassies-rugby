"use client";

import { useState } from "react";
import Link from "next/link";
import type { Tour } from "@/data/types";
import { GROUP_TIERS, formatMoney, tierFor } from "@/lib/currency";
import { useCurrency } from "@/components/CurrencyContext";
import CurrencySwitcher from "@/components/CurrencySwitcher";

// Per-person prices for a sightseeing tour, with the group discount table and a quick group-size calculator
export default function GroupPricing({ tour }: { tour: Tour }) {
  const { currency } = useCurrency();
  const [option, setOption] = useState(0);
  const [people, setPeople] = useState(35);
  const duration = tour.durations[option];
  const enquireHref = `/plan-your-tour?tour=${tour.slug}`;

  if (duration.usd === null) {
    return (
      <div className="rounded-xl border border-black/10 p-6">
        <p className="text-sm text-neutral-500">{duration.hours}</p>
        <p className="mt-2 text-2xl font-bold text-brand-accent">Price per group on request</p>
        <p className="mt-2 text-sm text-neutral-600">
          We price this by the size of boat your squad needs. Add it to your enquiry and we include it in your quote.
        </p>
        <Link
          href={enquireHref}
          className="mt-5 block rounded-full bg-brand-accent px-5 py-3.5 text-center text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-brand-accent-dark"
        >
          Add to my tour enquiry
        </Link>
      </div>
    );
  }

  const usd = duration.usd;
  const tier = tierFor(people);
  const perPerson = formatMoney(usd, currency, tier.discount);
  const total = formatMoney(usd * people, currency, tier.discount);

  return (
    <div className="rounded-xl border border-black/10 p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-bold text-brand-dark">Price per person</h2>
        <CurrencySwitcher />
      </div>

      {tour.durations.length > 1 && (
        <div className="mt-4 flex gap-2">
          {tour.durations.map((d, i) => (
            <button
              key={d.label}
              type="button"
              onClick={() => setOption(i)}
              className={`rounded-full px-4 py-2 text-sm font-semibold ${
                i === option ? "bg-brand-dark text-white" : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>
      )}
      <p className="mt-3 text-sm text-neutral-500">
        {duration.label} · {duration.hours}
      </p>

      <table className="mt-4 w-full text-sm">
        <thead>
          <tr className="border-b border-black/10 text-left text-xs uppercase tracking-wide text-neutral-500">
            <th className="py-2 font-semibold">Group size</th>
            <th className="py-2 font-semibold">Discount</th>
            <th className="py-2 text-right font-semibold">Per person</th>
          </tr>
        </thead>
        <tbody>
          {GROUP_TIERS.map((t) => {
            const active = t.min === tier.min;
            return (
              <tr key={t.min} className={`border-b border-black/5 ${active ? "bg-brand-ivory font-semibold" : ""}`}>
                <td className="py-2.5 pl-1">{t.label}</td>
                <td className="py-2.5">{t.discount ? `${Math.round(t.discount * 100)}% off` : "-"}</td>
                <td className="py-2.5 pr-1 text-right font-bold text-brand-accent">{formatMoney(usd, currency, t.discount)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="mt-5 rounded-lg bg-brand-ivory p-4">
        <label htmlFor="people" className="text-sm font-semibold text-brand-dark">
          How many people are travelling?
        </label>
        <p className="text-xs text-neutral-500">Players, staff and supporters together</p>
        <div className="mt-3 flex items-center gap-3">
          <input
            id="people"
            type="number"
            min={1}
            max={300}
            value={people}
            onChange={(e) => setPeople(Math.max(1, Math.min(300, Number(e.target.value) || 1)))}
            className="w-24 rounded-md border border-black/15 bg-white px-3 py-2 text-lg font-bold"
          />
          <div className="text-sm text-neutral-700">
            <div>
              <span className="font-bold text-brand-accent">{perPerson}</span> per person
            </div>
            <div className="text-neutral-500">
              {total} for the group{tier.discount ? `, ${Math.round(tier.discount * 100)}% off` : ""}
            </div>
          </div>
        </div>
      </div>

      <Link
        href={enquireHref}
        className="mt-5 block rounded-full bg-brand-accent px-5 py-3.5 text-center text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-brand-accent-dark"
      >
        Add to my tour enquiry
      </Link>
    </div>
  );
}
