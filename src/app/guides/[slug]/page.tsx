import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, CtaBand, JsonLd } from "@/components/ui";
import { getGuide, guides } from "@/data/guides";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const g = getGuide((await params).slug);
  if (!g) return {};
  return {
    title: g.title,
    description: g.description,
    alternates: { canonical: `/guides/${g.slug}` },
    openGraph: { type: "article", images: [g.image] },
  };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const g = getGuide((await params).slug);
  if (!g) notFound();
  const others = guides.filter((o) => o.slug !== g.slug).slice(0, 3);

  return (
    <div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: g.title,
          description: g.description,
          image: `${SITE_URL}${g.image}`,
          author: { "@type": "Organization", name: SITE_NAME },
          publisher: { "@type": "Organization", name: SITE_NAME },
          mainEntityOfPage: `${SITE_URL}/guides/${g.slug}`,
        }}
      />
      <article className="mx-auto max-w-3xl px-4 py-10">
        <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/guides", label: "Guides" }, { label: g.title }]} />
        <h1 className="mt-6 text-4xl font-bold text-brand-dark sm:text-5xl">{g.title}</h1>
        <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-lg">
          <Image src={g.image} alt="" fill priority sizes="(max-width: 768px) 100vw, 768px" className="object-cover" />
        </div>
        <div className="prose-rr mt-4">
          <p className="text-lg">{g.intro}</p>
          {g.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              {s.paragraphs?.map((p) => <p key={p}>{p}</p>)}
              {s.items && (
                <ul>
                  {s.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-3 border-t border-black/10 pt-6">
          {g.related.map((r) => (
            <Link key={r.href} href={r.href} className="rounded-full border border-black/10 px-4 py-2 text-sm font-semibold hover:border-brand-accent hover:text-brand-accent">
              {r.label} →
            </Link>
          ))}
        </div>

        <div className="mt-12">
          <h2 className="text-2xl font-bold text-brand-dark">More guides</h2>
          <ul className="mt-3 divide-y divide-black/5">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/guides/${o.slug}`} className="block py-3 font-semibold text-brand-dark hover:text-brand-accent">
                  {o.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </article>
      <CtaBand />
    </div>
  );
}
