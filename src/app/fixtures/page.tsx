import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink, CtaBand, PageHero, SectionTitle } from "@/components/ui";
import { localClubs, touringClubs } from "@/data/clubs";
import { ClubTile, FixtureList } from "@/components/Clubs";

export const metadata: Metadata = {
  title: "Rugby Tour Fixtures in Cape Town",
  description:
    "How we arrange rugby fixtures for touring teams in Cape Town: opposition matched to your level, grounds, referees and the after-match function.",
  alternates: { canonical: "/fixtures" },
};

const POINTS = [
  {
    title: "Matched to your level",
    body: "We ask for your age grades, league and recent results before we approach anyone, so every match is close and competitive.",
  },
  {
    title: "The right number of games",
    body: "Usually three matches in two weeks, four in three weeks and five in four weeks. Bringing two sides? We arrange double-headers.",
  },
  {
    title: "Everything on the day",
    body: "Ground, changing rooms and a qualified referee confirmed before match day, and our transport there and back.",
  },
  {
    title: "The after-match function",
    body: "Most fixtures end with the home side hosting your squad afterwards. For many players it is the best part of the tour.",
  },
];

export default function FixturesPage() {
  return (
    <div>
      <PageHero
        eyebrow="Fixtures"
        title="Matches against Western Cape schools and clubs"
        intro="The rugby is why you are touring. We put more care into arranging your fixtures than anything else."
        image="/images/rugby/club-match-2.jpg"
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="grid gap-8 sm:grid-cols-2">
            {POINTS.map((p) => (
              <div key={p.title}>
                <h2 className="text-2xl font-bold text-brand-dark">{p.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{p.body}</p>
              </div>
            ))}
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
            <Image src="/images/rugby/posts-sunset.jpg" alt="Rugby posts at sunset" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="bg-brand-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4">
          <SectionTitle
            eyebrow="Touring calendar 2027"
            title="Argentine touring sides"
            intro="Seven fixtures for five visiting Argentine clubs, January to March 2027."
          />
          <div className="mt-10">
            <FixtureList />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <SectionTitle eyebrow="Local clubs" title="South African clubs we arrange fixtures with" />
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {localClubs.map((c) => (
            <ClubTile key={c.slug} club={c} />
          ))}
        </div>
        <h2 className="mt-14 text-3xl font-bold text-brand-dark">Touring clubs</h2>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {touringClubs.map((c) => (
            <ClubTile key={c.slug} club={c} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:pb-20">
        <div className="flex flex-col gap-6 rounded-lg border-l-4 border-brand-accent bg-brand-ivory p-7 sm:p-9 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold text-brand-dark">When fixtures change</h2>
            <p className="mt-3 leading-relaxed text-neutral-600">
              Weather, injuries and local cup draws can move a fixture. When that happens we find a replacement and tell
              your tour manager straight away.
            </p>
          </div>
          <div className="shrink-0">
            <ButtonLink href="/guides/rugby-fixtures-in-cape-town" variant="outline">
              Read our fixtures guide
            </ButtonLink>
          </div>
        </div>
      </section>

      <CtaBand title="Tell us your level" body="Send your age grades, league and recent results and we will start looking for opposition." />
    </div>
  );
}
