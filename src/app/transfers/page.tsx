import type { Metadata } from "next";
import { CtaBand, PageHero } from "@/components/ui";
import { Icon, type IconName } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Rugby Team Transport & Airport Transfers in Cape Town",
  description:
    "Airport transfers and match-day transport for touring rugby teams in Cape Town. Door-to-door team transport for every training session, match and day out.",
  alternates: { canonical: "/transfers" },
};

const SERVICES: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "plane",
    title: "Airport pickup and drop-off",
    body: "We meet the squad at Cape Town International Airport, help with bags and kit, and take you to the hotel. On the way home, we get you to the airport in good time for your flight.",
  },
  {
    icon: "ball",
    title: "Match days",
    body: "Hotel to the ground, ground to the after-match function, and back to the hotel. Timed so you arrive with plenty of time to warm up.",
  },
  {
    icon: "dumbbell",
    title: "Training",
    body: "To and from training fields and gym sessions, as often as your programme needs.",
  },
  {
    icon: "mountain",
    title: "Days out",
    body: "Every sightseeing day starts and ends at your hotel.",
  },
];

const VEHICLES = [
  { size: "Up to 6 people", vehicle: "Minivan", use: "Staff, small groups, supporters" },
  { size: "7 to 21 people", vehicle: "Large van or midibus", use: "Smaller squads, split groups" },
  { size: "22 to 60+ people", vehicle: "Full-size coach", use: "Full squads with kit, with more coaches for larger groups" },
];

export default function TransfersPage() {
  return (
    <div>
      <PageHero
        eyebrow="Transfers"
        title="Door to door, the whole tour"
        intro="Your squad moves in our transport from the moment you land to the moment you fly home. No public transport, no taxis, no waiting around."
        image="/images/rugby/team-coach.jpg"
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s) => (
            <div key={s.title} className="rounded-lg bg-white p-7 ring-1 ring-black/10">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-accent/10 text-brand-accent">
                <Icon name={s.icon} className="h-7 w-7" />
              </span>
              <h2 className="mt-5 text-2xl font-bold text-brand-dark">{s.title}</h2>
              <p className="mt-2 leading-relaxed text-neutral-600">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-brand-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-3xl font-bold text-brand-dark">Vehicles for every group size</h2>
          <div className="mt-6 overflow-x-auto rounded-lg bg-white ring-1 ring-black/5">
            <table className="w-full text-left text-sm">
              <thead className="bg-brand-dark text-xs uppercase tracking-wide text-white">
                <tr>
                  <th className="px-5 py-3 font-semibold">Group size</th>
                  <th className="px-5 py-3 font-semibold">Vehicle</th>
                  <th className="px-5 py-3 font-semibold">Good for</th>
                </tr>
              </thead>
              <tbody>
                {VEHICLES.map((v) => (
                  <tr key={v.size} className="border-t border-black/5">
                    <td className="px-5 py-3.5 font-semibold text-brand-dark">{v.size}</td>
                    <td className="px-5 py-3.5">{v.vehicle}</td>
                    <td className="px-5 py-3.5 text-neutral-600">{v.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-neutral-500">
            Transport is included in your tour quote. Tell us how many people and how much kit you are bringing and we
            plan the right vehicles.
          </p>
        </div>
      </section>

      <CtaBand />
    </div>
  );
}
