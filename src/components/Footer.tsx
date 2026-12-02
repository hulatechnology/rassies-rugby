import Link from "next/link";
import Logo from "@/components/Logo";
import { audiences } from "@/data/audiences";
import { countries } from "@/data/countries";
import { itineraries } from "@/data/itineraries";

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-neutral-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-1">
          <Logo light />
          <p className="mt-4 text-sm leading-relaxed text-neutral-400">
            Rugby tours to South Africa, run on the ground in Cape Town. Fixtures, transfers and sightseeing for
            touring schools and clubs.
          </p>
          <Link
            href="/plan-your-tour"
            className="mt-5 inline-block rounded-full bg-brand-accent px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-white hover:bg-brand-accent-dark"
          >
            Plan your tour
          </Link>
        </div>

        <FooterList
          title="Your tour"
          links={[
            { href: "/how-it-works", label: "How it works" },
            { href: "/fixtures", label: "Fixtures" },
            { href: "/transfers", label: "Transfers" },
            { href: "/sightseeing", label: "Sightseeing" },
            ...itineraries.map((i) => ({ href: `/itineraries/${i.slug}`, label: `${i.weeks}-week itinerary` })),
          ]}
        />
        <FooterList
          title="Who we host"
          links={audiences.map((a) => ({ href: `/who-we-host/${a.slug}`, label: a.name }))}
        />
        <FooterList
          title="Touring from"
          links={countries.map((c) => ({
            href: `/rugby-tours-from/${c.slug}`,
            label: c.slug === "south-africa" ? "Elsewhere in South Africa" : c.name,
          }))}
        />
        <FooterList
          title="Help"
          links={[
            { href: "/guides", label: "Guides" },
            { href: "/faq", label: "FAQ" },
            { href: "/past-tours", label: "Past tours" },
            { href: "/plan-your-tour", label: "Enquire" },
          ]}
        />
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-neutral-500">
        © {new Date().getFullYear()} Rassies Rugby, Cape Town, South Africa
      </div>
    </footer>
  );
}

function FooterList({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h4 className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-white">{title}</h4>
      <ul className="space-y-2 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="hover:text-brand-accent-light">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
