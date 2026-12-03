import { ClubBadge } from "@/components/Clubs";
import { clubs } from "@/data/clubs";

// Club logos scrolling sideways in a loop. Only clubs with a real logo are shown.
// The list is drawn twice so the loop joins up without a gap. Pauses when hovered.
export default function LogoCarousel() {
  const withLogos = clubs.filter((c) => c.logo);
  const strip = (copy: number) =>
    withLogos.map((c) => (
      <div key={`${copy}-${c.slug}`} title={c.name} aria-hidden={copy === 1} className="shrink-0 px-8 sm:px-12">
        <ClubBadge club={c} size={64} />
      </div>
    ));

  return (
    <section aria-label="Club logos" className="border-b border-black/5 py-8">
      <div className="logo-carousel overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="logo-track flex w-max items-center">
          {strip(0)}
          {strip(1)}
        </div>
      </div>
    </section>
  );
}
