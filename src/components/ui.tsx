import Image from "next/image";
import Link from "next/link";

// Small building blocks shared across pages

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  children,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  image: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-dark text-white">
      <Image src={image} alt="" fill priority sizes="100vw" className="-z-10 object-cover" />
      {/* Lighter wash: dark behind the text on the left, photo shows through on the right */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-dark/85 via-brand-dark/45 to-brand-dark/5" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-brand-dark/50 to-transparent" />
      <div className="mx-auto max-w-6xl px-4 pb-20 pt-28 sm:pb-28 sm:pt-40">
        {eyebrow && (
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-accent-light">{eyebrow}</p>
        )}
        <h1 className="mt-3 max-w-3xl text-4xl font-bold [text-shadow:0_2px_12px_rgb(0_0_0/0.35)] sm:text-6xl">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-neutral-100 [text-shadow:0_1px_8px_rgb(0_0_0/0.35)]">{intro}</p>}
        {children}
      </div>
    </section>
  );
}

export function SectionTitle({ eyebrow, title, intro, center = false }: { eyebrow?: string; title: string; intro?: string; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-accent">{eyebrow}</p>}
      <h2 className="mt-2 text-3xl font-bold text-brand-dark sm:text-4xl">{title}</h2>
      {intro && <p className="mt-3 leading-relaxed text-neutral-600">{intro}</p>}
    </div>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "solid",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "outline" | "outline-light";
}) {
  const styles = {
    solid: "bg-brand-accent text-white hover:bg-brand-accent-dark",
    outline: "border-2 border-brand-dark text-brand-dark hover:bg-brand-dark hover:text-white",
    "outline-light": "border-2 border-white/70 text-white hover:bg-white hover:text-brand-dark",
  };
  return (
    <Link
      href={href}
      className={`inline-block rounded-full px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] transition ${styles[variant]}`}
    >
      {children}
    </Link>
  );
}

export function SampleTag() {
  return (
    <span className="inline-block rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-800">
      Sample
    </span>
  );
}

export function CtaBand({
  title = "Ready to plan your tour?",
  body = "Tell us your dates, squad size and level. We will come back with fixtures, a day-by-day plan and a price per person.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="bg-brand-accent">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-12 text-white md:flex-row md:items-center">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold sm:text-4xl">{title}</h2>
          <p className="mt-2 text-white/85">{body}</p>
        </div>
        <Link
          href="/plan-your-tour"
          className="shrink-0 rounded-full bg-white px-8 py-4 text-xs font-bold uppercase tracking-[0.14em] text-brand-accent transition hover:bg-brand-dark hover:text-white"
        >
          Plan your tour
        </Link>
      </div>
    </section>
  );
}

export function Breadcrumbs({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-neutral-500">
      {items.map((item, i) => (
        <span key={i}>
          {i > 0 && <span className="mx-1.5">/</span>}
          {item.href ? (
            <Link href={item.href} className="hover:text-brand-accent">
              {item.label}
            </Link>
          ) : (
            <span className="text-neutral-700">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

// Structured data for Google, rendered as a script tag
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
