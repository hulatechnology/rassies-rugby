"use client";

import { CURRENCIES } from "@/lib/currency";
import { useCurrency } from "@/components/CurrencyContext";

export default function CurrencySwitcher({ dark = false }: { dark?: boolean }) {
  const { currency, setCurrency } = useCurrency();
  return (
    <div
      role="group"
      aria-label="Show prices in"
      className={`inline-flex rounded-full p-0.5 text-xs font-semibold ${dark ? "bg-white/10" : "bg-neutral-100"}`}
    >
      {CURRENCIES.map((c) => {
        const active = c.code === currency;
        return (
          <button
            key={c.code}
            type="button"
            onClick={() => setCurrency(c.code)}
            aria-pressed={active}
            title={c.label}
            className={`whitespace-nowrap rounded-full px-2.5 py-1 transition ${
              active
                ? "bg-brand-accent text-white"
                : dark
                  ? "text-neutral-300 hover:text-white"
                  : "text-neutral-600 hover:text-brand-dark"
            }`}
          >
            {c.symbol} {c.code}
          </button>
        );
      })}
    </div>
  );
}
