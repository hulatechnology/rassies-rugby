"use client";

import { formatMoney } from "@/lib/currency";
import { useCurrency } from "@/components/CurrencyContext";

// Shows a US-dollar price in the visitor's chosen currency
export default function Price({
  usd,
  discount = 0,
  className = "",
}: {
  usd: number;
  discount?: number;
  className?: string;
}) {
  const { currency } = useCurrency();
  return <span className={className}>{formatMoney(usd, currency, discount)}</span>;
}
