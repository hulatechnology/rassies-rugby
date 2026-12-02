export interface Club {
  slug: string;
  name: string;
  short: string; // as written on fixture lists
  location: string;
  country: "South Africa" | "Argentina";
  logo?: string; // no logo = shown as a name badge until one is supplied
}

// Clubs from the 2027 touring calendar. Logos for Tuine Grizzlies and Connect NTK still to come.
export const clubs: Club[] = [
  // Local clubs we arrange fixtures with
  { slug: "hamiltons", name: "Hamilton Sea Point RFC", short: "Hamiltons SP", location: "Sea Point, Cape Town", country: "South Africa", logo: "/images/clubs/hamiltons.png" },
  { slug: "false-bay", name: "False Bay RFC", short: "False Bay RFC", location: "Constantia, Cape Town", country: "South Africa", logo: "/images/clubs/false-bay.png" },
  { slug: "connect-ntk", name: "Connect NTK", short: "Connect NTK", location: "Parow, Cape Town", country: "South Africa" },
  { slug: "grizzlies", name: "Tuine Grizzlies", short: "Grizzlies", location: "Tuine, Pretoria", country: "South Africa" },
  // Argentine touring sides
  { slug: "la-tablada", name: "Club La Tablada", short: "Club La Tablada", location: "Córdoba", country: "Argentina", logo: "/images/clubs/la-tablada.png" },
  { slug: "san-patricio", name: "Club San Patricio", short: "Club San Patricio", location: "Buenos Aires", country: "Argentina", logo: "/images/clubs/san-patricio.png" },
  { slug: "monte-grande", name: "Monte Grande Rugby Club", short: "Club Monte Grande", location: "Buenos Aires", country: "Argentina", logo: "/images/clubs/monte-grande.png" },
  { slug: "curupayti", name: "Club Curupaytí", short: "Curupaytí", location: "Buenos Aires", country: "Argentina", logo: "/images/clubs/curupayti.png" },
  { slug: "cuba", name: "Club Universitario de Buenos Aires (CUBA)", short: "Club CUBA", location: "Buenos Aires", country: "Argentina", logo: "/images/clubs/cuba.png" },
];

export function getClub(slug: string): Club {
  const c = clubs.find((x) => x.slug === slug);
  if (!c) throw new Error(`Unknown club ${slug}`);
  return c;
}

export const localClubs = clubs.filter((c) => c.country === "South Africa");
export const touringClubs = clubs.filter((c) => c.country !== "South Africa");
