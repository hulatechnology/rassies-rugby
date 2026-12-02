export type DayKind = "travel" | "match" | "training" | "tour" | "rest";

export interface ItineraryDay {
  day: string; // "1" or "5 to 6"
  kind: DayKind;
  title: string;
  detail: string;
  tourSlug?: string;
}

export interface Itinerary {
  slug: string;
  weeks: number;
  name: string;
  seoTitle: string;
  description: string;
  image: string;
  matches: number;
  summary: string;
  days: ItineraryDay[];
}

export const itineraries: Itinerary[] = [
  {
    slug: "2-week-rugby-tour-south-africa",
    weeks: 2,
    name: "2-week rugby tour",
    seoTitle: "2-Week Rugby Tour to South Africa: Sample Itinerary",
    description:
      "A sample 2-week rugby tour to Cape Town, South Africa, day by day: three fixtures, training, airport transfers and the best of Cape Town on rest days.",
    image: "/images/rugby/stadium-mountains.jpg",
    matches: 3,
    summary:
      "Three matches, with recovery and sightseeing in between. The most popular length for school and vets tours.",
    days: [
      { day: "1", kind: "travel", title: "Arrive in Cape Town", detail: "We meet the squad at arrivals and take you to the hotel. Light walk and team dinner." },
      { day: "2", kind: "tour", title: "City tour and first training", detail: "Half-day city tour in the morning, first training session in the afternoon.", tourSlug: "cape-town-city-tour" },
      { day: "3", kind: "training", title: "Training and Table Mountain", detail: "Morning session, then up Table Mountain if the weather is clear.", tourSlug: "table-mountain" },
      { day: "4", kind: "match", title: "Match 1", detail: "Transport to the ground and back, with time for the after-match function." },
      { day: "5", kind: "tour", title: "Recovery and penguins", detail: "Pool recovery in the morning, Boulders Beach in the afternoon.", tourSlug: "boulders-beach" },
      { day: "6", kind: "tour", title: "Robben Island", detail: "Morning ferry to Robben Island, afternoon training.", tourSlug: "robben-island" },
      { day: "7", kind: "training", title: "Training", detail: "Team run ahead of the second match. Free evening at the V&A Waterfront." },
      { day: "8", kind: "match", title: "Match 2", detail: "Transport to the ground and back." },
      { day: "9", kind: "tour", title: "Cape Point", detail: "Full day down the Cape Peninsula.", tourSlug: "cape-point" },
      { day: "10", kind: "training", title: "Training", detail: "Session in the morning, free afternoon." },
      { day: "11", kind: "tour", title: "Safari", detail: "Big Five game drive at Aquila.", tourSlug: "aquila-safari-tour" },
      { day: "12", kind: "match", title: "Match 3", detail: "The final match of the tour." },
      { day: "13", kind: "tour", title: "Last day and sunset cruise", detail: "Free morning, then the end-of-tour sunset cruise.", tourSlug: "sunset-cruise" },
      { day: "14", kind: "travel", title: "Fly home", detail: "Hotel to the airport, timed to your flight." },
    ],
  },
  {
    slug: "3-week-rugby-tour-south-africa",
    weeks: 3,
    name: "3-week rugby tour",
    seoTitle: "3-Week Rugby Tour to South Africa: Sample Itinerary",
    description:
      "A sample 3-week rugby tour to Cape Town, South Africa, day by day: four fixtures, training, transfers, a safari and the best of the Cape.",
    image: "/images/rugby/club-match.jpg",
    matches: 4,
    summary: "Four matches, one a week plus a midweek game, and time to see the Cape properly.",
    days: [
      { day: "1", kind: "travel", title: "Arrive in Cape Town", detail: "Airport pickup and drop-off at your hotel, light walk and team dinner." },
      { day: "2", kind: "tour", title: "City tour", detail: "Half-day city tour to shake off the flight.", tourSlug: "cape-town-city-tour" },
      { day: "3 to 4", kind: "training", title: "Training block", detail: "Two days of sessions, with Table Mountain on the clearer afternoon.", tourSlug: "table-mountain" },
      { day: "5", kind: "match", title: "Match 1", detail: "Transport to the ground and back, with the after-match function." },
      { day: "6", kind: "tour", title: "Recovery and Kirstenbosch", detail: "Easy day in the gardens and Constantia.", tourSlug: "kirstenbosch" },
      { day: "7", kind: "tour", title: "Robben Island", detail: "Morning ferry, afternoon training.", tourSlug: "robben-island" },
      { day: "8 to 9", kind: "training", title: "Training", detail: "Sessions and a free evening at the V&A Waterfront." },
      { day: "10", kind: "match", title: "Match 2", detail: "Transport to the ground and back." },
      { day: "11", kind: "tour", title: "Cape Point", detail: "Full day down the Cape Peninsula.", tourSlug: "cape-point" },
      { day: "12", kind: "tour", title: "Township tour", detail: "Half day, with an optional coaching session at a local club.", tourSlug: "township-tour" },
      { day: "13", kind: "match", title: "Match 3 (midweek)", detail: "A midweek fixture, often a chance to give the whole squad game time." },
      { day: "14", kind: "rest", title: "Rest day", detail: "Free day. Beach, pool or shopping." },
      { day: "15", kind: "tour", title: "Safari", detail: "Big Five game drive at Aquila.", tourSlug: "aquila-safari-tour" },
      { day: "16 to 17", kind: "training", title: "Training", detail: "Build-up to the last match." },
      { day: "18", kind: "match", title: "Match 4", detail: "The final match of the tour." },
      { day: "19", kind: "tour", title: "Whales or Winelands", detail: "Whale watching in season, or the Winelands for adult squads.", tourSlug: "whale-watching-hermanus" },
      { day: "20", kind: "tour", title: "Last day and sunset cruise", detail: "Free morning, end-of-tour sunset cruise.", tourSlug: "sunset-cruise" },
      { day: "21", kind: "travel", title: "Fly home", detail: "Hotel to the airport, timed to your flight." },
    ],
  },
  {
    slug: "4-week-rugby-tour-south-africa",
    weeks: 4,
    name: "4-week rugby tour",
    seoTitle: "4-Week Rugby Tour to South Africa: Sample Itinerary",
    description:
      "A sample 4-week rugby tour to Cape Town, South Africa, day by day: five fixtures, a full training programme, transfers and the best of the Western Cape.",
    image: "/images/rugby/sunset-kick.jpg",
    matches: 5,
    summary: "Five matches and a proper training block. Ideal for club pre-season and university tours.",
    days: [
      { day: "1", kind: "travel", title: "Arrive in Cape Town", detail: "Airport pickup and drop-off at your hotel, team dinner." },
      { day: "2", kind: "tour", title: "City tour", detail: "Half-day city tour.", tourSlug: "cape-town-city-tour" },
      { day: "3 to 5", kind: "training", title: "Training block", detail: "Three days of field and gym sessions, with Table Mountain on a clear afternoon.", tourSlug: "table-mountain" },
      { day: "6", kind: "match", title: "Match 1", detail: "Transport to the ground and back, with the after-match function." },
      { day: "7", kind: "tour", title: "Recovery and penguins", detail: "Pool recovery and Boulders Beach.", tourSlug: "boulders-beach" },
      { day: "8", kind: "tour", title: "Robben Island", detail: "Morning ferry, afternoon training.", tourSlug: "robben-island" },
      { day: "9 to 10", kind: "training", title: "Training", detail: "Sessions and a free evening." },
      { day: "11", kind: "match", title: "Match 2", detail: "Transport to the ground and back." },
      { day: "12", kind: "tour", title: "Cape Point", detail: "Full day down the Cape Peninsula.", tourSlug: "cape-point" },
      { day: "13 to 14", kind: "training", title: "Training", detail: "Sessions, plus the township tour on one afternoon.", tourSlug: "township-tour" },
      { day: "15", kind: "match", title: "Match 3 (midweek)", detail: "Midweek fixture to give the whole squad game time." },
      { day: "16", kind: "rest", title: "Rest day", detail: "Free day." },
      { day: "17", kind: "tour", title: "Safari", detail: "Big Five game drive at Aquila.", tourSlug: "aquila-safari-tour" },
      { day: "18 to 19", kind: "training", title: "Training", detail: "Sessions and a free evening." },
      { day: "20", kind: "match", title: "Match 4", detail: "Transport to the ground and back." },
      { day: "21", kind: "tour", title: "Kirstenbosch & Constantia", detail: "Easy recovery day.", tourSlug: "kirstenbosch" },
      { day: "22", kind: "tour", title: "Cape Agulhas or Hermanus", detail: "The southern tip of Africa, or whales in season.", tourSlug: "cape-agulhas" },
      { day: "23 to 24", kind: "training", title: "Training", detail: "Build-up to the final match." },
      { day: "25", kind: "match", title: "Match 5", detail: "The final match of the tour." },
      { day: "26", kind: "tour", title: "Winelands or free day", detail: "Winelands for adult squads, a free day for schools.", tourSlug: "wine-tasting-tour" },
      { day: "27", kind: "tour", title: "Last day and sunset cruise", detail: "Shopping, then the end-of-tour sunset cruise.", tourSlug: "sunset-cruise" },
      { day: "28", kind: "travel", title: "Fly home", detail: "Hotel to the airport, timed to your flight." },
    ],
  },
];

// How many days of each kind a plan has. "5 to 6" counts as two days.
export function dayCounts(it: Itinerary): Record<DayKind, number> {
  const counts: Record<DayKind, number> = { travel: 0, match: 0, training: 0, tour: 0, rest: 0 };
  for (const d of it.days) {
    const [from, to] = d.day.split(" to ").map(Number);
    counts[d.kind] += to ? to - from + 1 : 1;
  }
  return counts;
}

export function getItinerary(slug: string) {
  return itineraries.find((i) => i.slug === slug);
}
