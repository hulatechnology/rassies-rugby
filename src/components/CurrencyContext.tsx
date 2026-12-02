"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { guessCurrency, type Currency } from "@/lib/currency";

const KEY = "rr-currency";

const CurrencyContext = createContext<{ currency: Currency; setCurrency: (c: Currency) => void }>({
  currency: "USD",
  setCurrency: () => {},
});

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<Currency>("USD");

  useEffect(() => {
    const saved = localStorage.getItem(KEY) as Currency | null;
    // Reading the browser once on load; the server always renders USD first
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCurrencyState(saved ?? guessCurrency(navigator.language));
  }, []);

  function setCurrency(c: Currency) {
    setCurrencyState(c);
    localStorage.setItem(KEY, c);
  }

  return <CurrencyContext.Provider value={{ currency, setCurrency }}>{children}</CurrencyContext.Provider>;
}

export function useCurrency() {
  return useContext(CurrencyContext);
}
