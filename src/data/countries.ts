export interface Country {
  slug: string;
  name: string; // "England"
  people: string; // "English"
  seoTitle: string;
  description: string;
  intro: string;
  flights: string;
  timeDifference: string;
  currencyNote: string;
  whenTheyTour: string;
  image?: string; // banner photo for this country's page; falls back to the shared one until set
}

export const flagFor = (slug: string) => `/images/flags/${slug}.svg`;

// One page per country we expect squads from. Facts here are general guidance; flight
// routes change, so pages say "usually" and point people to the enquiry form for specifics.
export const countries: Country[] = [
  {
    slug: "england",
    name: "England",
    people: "English",
    seoTitle: "Rugby Tours to South Africa from England",
    description:
      "Rugby tours to South Africa for English schools and clubs. Fixtures in Cape Town, airport transfers, transport and sightseeing for 2 to 4 week tours.",
    intro:
      "English schools and clubs have been touring South Africa for generations. Cape Town makes it easy: direct flights from London, almost no jet lag, and some of the best rugby you will play all year.",
    flights:
      "Direct flights from London Heathrow to Cape Town take about 11 and a half hours, mostly overnight. Flights from regional airports usually connect through London, Amsterdam, Dubai or Doha.",
    timeDifference:
      "South Africa is 2 hours ahead of the UK in the British winter and 1 hour ahead in the British summer. No real jet lag.",
    currencyNote: "We show prices in pounds sterling. Switch the currency at the top of any page.",
    whenTheyTour:
      "Easter and the summer holidays are the most popular times for school tours. Clubs often come in pre-season, which is the South African summer.",
  },
  {
    slug: "ireland",
    name: "Ireland",
    people: "Irish",
    seoTitle: "Rugby Tours to South Africa from Ireland",
    description:
      "Rugby tours to South Africa for Irish schools and clubs. Fixtures in Cape Town, airport transfers, transport and sightseeing for 2 to 4 week tours.",
    intro:
      "Irish rugby and South African rugby know each other well, and Irish touring sides always get a warm welcome in Cape Town. We arrange the fixtures, the transport and the days in between.",
    flights:
      "There are no direct flights from Ireland. Most squads fly from Dublin with one stop, usually in London, Amsterdam, Paris, Dubai or Doha. Total travel time is usually 14 to 17 hours.",
    timeDifference:
      "South Africa is 2 hours ahead of Ireland in the Irish winter and 1 hour ahead in the Irish summer. No real jet lag.",
    currencyNote: "We show prices in euro. Switch the currency at the top of any page.",
    whenTheyTour:
      "Easter and the summer holidays for schools. Clubs often come in pre-season, during the South African summer.",
  },
  {
    slug: "scotland",
    name: "Scotland",
    people: "Scottish",
    seoTitle: "Rugby Tours to South Africa from Scotland",
    description:
      "Rugby tours to South Africa for Scottish schools and clubs. Fixtures in Cape Town, airport transfers, transport and sightseeing for 2 to 4 week tours.",
    intro:
      "Swap a Scottish winter for a Cape Town season. We arrange fixtures against Western Cape schools and clubs, look after all the transport, and plan the days off around the best of the Cape.",
    flights:
      "Squads from Edinburgh and Glasgow usually fly with one stop, in London, Amsterdam, Dubai or Doha. Total travel time is usually 14 to 17 hours.",
    timeDifference:
      "South Africa is 2 hours ahead of Scotland in the UK winter and 1 hour ahead in the UK summer. No real jet lag.",
    currencyNote: "We show prices in pounds sterling. Switch the currency at the top of any page.",
    whenTheyTour: "Easter and the summer holidays for schools. Pre-season for clubs.",
  },
  {
    slug: "wales",
    name: "Wales",
    people: "Welsh",
    seoTitle: "Rugby Tours to South Africa from Wales",
    description:
      "Rugby tours to South Africa for Welsh schools and clubs. Fixtures in Cape Town, airport transfers, transport and sightseeing for 2 to 4 week tours.",
    intro:
      "Wales and South Africa share a long rugby history, and Welsh sides are always well matched against Western Cape opposition. We look after the fixtures, the transport and everything in between.",
    flights:
      "Most Welsh squads fly direct from London Heathrow, about 11 and a half hours, or with one stop from Cardiff or Bristol via Amsterdam, Dubai or Doha.",
    timeDifference:
      "South Africa is 2 hours ahead of Wales in the UK winter and 1 hour ahead in the UK summer. No real jet lag.",
    currencyNote: "We show prices in pounds sterling. Switch the currency at the top of any page.",
    whenTheyTour: "Easter and the summer holidays for schools. Pre-season for clubs.",
  },
  {
    slug: "france",
    name: "France",
    people: "French",
    seoTitle: "Rugby Tours to South Africa from France",
    description:
      "Rugby tours to South Africa for French schools and clubs. Fixtures in Cape Town, airport transfers, transport and sightseeing for 2 to 4 week tours.",
    intro:
      "French clubs and schools come to Cape Town for hard, fast rugby and a change of season. We arrange the matches, the transport and the sightseeing, and keep your tour manager informed at every step.",
    flights:
      "Air France flies direct from Paris to Cape Town, about 11 and a half hours. From other French cities, squads usually connect in Paris, Amsterdam, Frankfurt, Dubai or Doha.",
    timeDifference:
      "South Africa is 1 hour ahead of France in the French winter and on the same time in the French summer.",
    currencyNote: "We show prices in euro. Switch the currency at the top of any page.",
    whenTheyTour: "Easter and the summer break for schools. Pre-season for clubs.",
  },
  {
    slug: "italy",
    name: "Italy",
    people: "Italian",
    seoTitle: "Rugby Tours to South Africa from Italy",
    description:
      "Rugby tours to South Africa for Italian schools and clubs. Fixtures in Cape Town, airport transfers, transport and sightseeing for 2 to 4 week tours.",
    intro:
      "A tour to South Africa is a big step up for any Italian club or school. We find opposition at the right level, so your players are tested without being outclassed, and look after everything off the field.",
    flights:
      "Squads from Rome and Milan usually fly with one stop, in Dubai, Doha, Istanbul, Frankfurt or Paris. Total travel time is usually 14 to 17 hours.",
    timeDifference:
      "South Africa is 1 hour ahead of Italy in the Italian winter and on the same time in the Italian summer.",
    currencyNote: "We show prices in euro. Switch the currency at the top of any page.",
    whenTheyTour: "Easter and the summer break for schools. Pre-season for clubs.",
  },
  {
    slug: "new-zealand",
    name: "New Zealand",
    people: "New Zealand",
    seoTitle: "Rugby Tours to South Africa from New Zealand",
    description:
      "Rugby tours to South Africa for New Zealand schools and clubs. Fixtures in Cape Town, airport transfers, transport and sightseeing for 2 to 4 week tours.",
    intro:
      "There is no bigger rivalry in rugby. A tour to Cape Town gives New Zealand schools and clubs a taste of it at their own level, with fixtures we match carefully and a programme built around the season here.",
    flights:
      "Squads from New Zealand usually fly via Australia (Sydney or Perth) to Johannesburg, then a 2-hour flight to Cape Town. Routes via Asia or the Middle East also work. Allow 18 to 24 hours.",
    timeDifference:
      "South Africa is 10 to 11 hours behind New Zealand, depending on daylight saving. We plan a light first two days so players can adjust.",
    currencyNote: "We show prices in US dollars by default. Switch the currency at the top of any page.",
    whenTheyTour:
      "Our seasons line up, so New Zealand sides often tour in their school holidays mid-year, when South African rugby is in full swing.",
  },
  {
    slug: "australia",
    name: "Australia",
    people: "Australian",
    seoTitle: "Rugby Tours to South Africa from Australia",
    description:
      "Rugby tours to South Africa for Australian schools and clubs. Fixtures in Cape Town, airport transfers, transport and sightseeing for 2 to 4 week tours.",
    intro:
      "Australian sides know South African rugby from Super Rugby and the Rugby Championship. A tour to Cape Town lets your players test themselves against it, with fixtures matched to your level and the days off sorted.",
    flights:
      "Squads usually fly from Sydney or Perth to Johannesburg, then a 2-hour flight to Cape Town. Routes via the Middle East also work. Allow 15 to 20 hours.",
    timeDifference:
      "South Africa is 6 hours behind Perth and 8 to 9 hours behind Sydney, depending on daylight saving. We plan a light first two days so players can adjust.",
    currencyNote: "We show prices in US dollars by default. Switch the currency at the top of any page.",
    whenTheyTour:
      "Our seasons line up, so Australian sides often tour in their mid-year school holidays, when South African rugby is in full swing.",
  },
  {
    slug: "argentina",
    name: "Argentina",
    people: "Argentine",
    seoTitle: "Rugby Tours to South Africa from Argentina",
    description:
      "Rugby tours to South Africa for Argentine schools and clubs. Fixtures in Cape Town, airport transfers, transport and sightseeing for 2 to 4 week tours.",
    intro:
      "Argentine rugby is built on its clubs, and Cape Town's club rugby will feel familiar: physical, passionate and sociable. We arrange the fixtures and look after the squad on and off the field.",
    flights:
      "Squads from Buenos Aires usually fly via São Paulo to Johannesburg, then a 2-hour flight to Cape Town. Routes via the Middle East or Europe also work. Allow 15 to 22 hours.",
    timeDifference: "South Africa is 5 hours ahead of Argentina.",
    currencyNote: "We show prices in US dollars by default. Switch the currency at the top of any page.",
    whenTheyTour:
      "Our seasons line up, so Argentine sides often tour mid-year, when South African rugby is in full swing.",
  },
  {
    slug: "south-africa",
    name: "the rest of South Africa",
    people: "South African",
    seoTitle: "Rugby Tours to Cape Town from Across South Africa",
    description:
      "Rugby tours to Cape Town for schools and clubs from Gauteng, KwaZulu-Natal, the Eastern Cape and the rest of South Africa. Fixtures, transport and sightseeing.",
    intro:
      "Schools and clubs from Gauteng, KwaZulu-Natal, the Free State and the Eastern Cape tour Cape Town for strong Western Cape opposition and a week or two by the sea. We arrange the fixtures, the transport and the days in between.",
    flights:
      "Flights from Johannesburg to Cape Town take about 2 hours, and from Durban about 2 hours 15 minutes. We meet the squad at Cape Town International Airport.",
    timeDifference: "Same time zone. No adjustment needed.",
    currencyNote: "Ask us for a quote in rand. Prices on the site are shown in dollars, pounds and euro for overseas teams.",
    whenTheyTour: "School holidays and pre-season are the most popular times.",
  },
];

export function getCountry(slug: string) {
  return countries.find((c) => c.slug === slug);
}
