import type { Metadata } from "next";
import { ButtonLink, CtaBand, JsonLd, PageHero } from "@/components/ui";
import { faqs } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Rugby Tour to South Africa: Frequently Asked Questions",
  description:
    "Answers to common questions about rugby tours to South Africa: what is included, tour length, fixtures, prices, group discounts, safety and visas.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
      <PageHero eyebrow="FAQ" title="Frequently asked questions" image="/images/rugby/ball-on-grass.jpg" />
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:py-20 lg:grid-cols-[1fr_320px]">
        <div className="divide-y divide-black/10 border-y border-black/10">
          {faqs.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-brand-dark">
                {f.q}
                <span className="text-2xl text-brand-accent transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 leading-relaxed text-neutral-600">{f.a}</p>
            </details>
          ))}
        </div>
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-lg bg-brand-ivory p-7">
            <h2 className="text-2xl font-bold text-brand-dark">Still stuck?</h2>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">
              Send us your question with a few details about your squad and we will answer it.
            </p>
            <div className="mt-5">
              <ButtonLink href="/plan-your-tour">Contact us</ButtonLink>
            </div>
          </div>
        </aside>
      </section>
      <CtaBand title="Still have a question?" body="Send it with your enquiry and we will answer it with your quote." />
    </div>
  );
}
