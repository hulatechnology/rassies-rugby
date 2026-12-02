"use client";

import Link from "next/link";
import { useState } from "react";
import Logo from "@/components/Logo";
import CurrencySwitcher from "@/components/CurrencySwitcher";

const NAV_LINKS = [
  { href: "/how-it-works", label: "How it works" },
  { href: "/fixtures", label: "Fixtures" },
  { href: "/itineraries", label: "Itineraries" },
  { href: "/transfers", label: "Transfers" },
  { href: "/sightseeing", label: "Sightseeing" },
  { href: "/guides", label: "Guides" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" onClick={() => setOpen(false)} aria-label="Rassies Rugby home">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-5 xl:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-[12px] font-semibold uppercase tracking-[0.08em] text-neutral-700 transition hover:text-brand-accent"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <CurrencySwitcher />
          <Link
            href="/plan-your-tour"
            className="whitespace-nowrap rounded-full bg-brand-accent px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:bg-brand-accent-dark"
          >
            Plan your tour
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-full ring-1 ring-black/10 xl:hidden"
        >
          {open ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-black/5 bg-white px-4 py-3 xl:hidden">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-semibold uppercase tracking-[0.08em] text-neutral-700 hover:bg-brand-ivory"
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-2 flex items-center justify-between px-3">
            <span className="text-xs font-medium text-neutral-500">Prices in</span>
            <CurrencySwitcher />
          </div>
          <Link
            href="/plan-your-tour"
            onClick={() => setOpen(false)}
            className="mt-3 rounded-full bg-brand-accent px-6 py-3 text-center text-sm font-bold uppercase tracking-[0.12em] text-white"
          >
            Plan your tour
          </Link>
        </nav>
      )}
    </header>
  );
}
