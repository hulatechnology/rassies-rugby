export interface Audience {
  slug: string;
  name: string; // "School teams"
  seoTitle: string;
  description: string;
  image: string;
  short: string; // one line for cards
  intro: string;
  whatWeSort: string[];
  fixtures: string;
  typicalTour: string;
  suggestedTours: string[]; // tour slugs
}

export const audiences: Audience[] = [
  {
    slug: "school-rugby-tours",
    name: "School teams",
    seoTitle: "School Rugby Tours to South Africa",
    description:
      "School rugby tours to Cape Town, South Africa. Fixtures against South African schools, airport and match-day transport, supervised sightseeing, for 2 to 4 week tours.",
    image: "/images/rugby/junior-player.jpg",
    short: "Fixtures against South African schools, with supervision and safety built into every day.",
    intro:
      "South Africa has some of the strongest schools rugby in the world, and playing it on a tour is something your players will talk about for years. We arrange matches against Western Cape schools at the right age grade and level, and look after every move your group makes between the airport, the hotel, the training field and the match.",
    whatWeSort: [
      "Fixtures against local schools, matched by age grade and playing level",
      "Airport pickup and drop-off for the whole group, players and staff together",
      "Our own transport to every training session, match and day out. No public transport, no taxis",
      "Hotels suited to school groups, in safe, central areas",
      "A local contact on call for your tour leader around the clock",
      "Sightseeing chosen for school groups: Robben Island, Table Mountain, the penguins and a safari",
      "Paperwork your school needs, such as a full itinerary and risk notes, in good time before you travel",
    ],
    fixtures:
      "Most school tours play three to five matches, usually one or two per week, at U14 to U19 level. We ask for your recent results and the strength of your squad so the matches are competitive, not one-sided.",
    typicalTour: "2 to 3 weeks, often over Easter or the northern summer holidays.",
    suggestedTours: ["robben-island", "table-mountain", "boulders-beach", "aquila-safari-tour", "township-tour"],
  },
  {
    slug: "club-rugby-tours",
    name: "Club teams",
    seoTitle: "Club Rugby Tours to South Africa",
    description:
      "Club rugby tours to Cape Town, South Africa. Fixtures against Western Cape clubs, team transport, accommodation and sightseeing for 2 to 4 week tours.",
    image: "/images/rugby/club-match-2.jpg",
    short: "Matches against Western Cape clubs, the after-match function, and time to see the Cape.",
    intro:
      "Rugby in Cape Town is played the way it should be: hard on the field and friendly afterwards. We arrange matches against Western Cape clubs at your level, get the whole squad there and back on our transport, and fill the days in between with the best of Cape Town.",
    whatWeSort: [
      "Fixtures against local clubs, matched to your level",
      "Airport pickup and drop-off for players, staff and supporters",
      "Transport to every training session, match and after-match function",
      "Hotels close to the city and the grounds",
      "Training fields and gym sessions between matches",
      "Sightseeing, wine tours and a sunset cruise for the end-of-tour night",
      "One local contact for your tour manager from start to finish",
    ],
    fixtures:
      "Clubs usually play three to five matches on a 2 to 4 week tour. Tell us your league, your level and whether you are bringing one or two sides, and we find opposition that suits.",
    typicalTour: "2 to 4 weeks. Pre-season tours are popular for northern hemisphere clubs.",
    suggestedTours: ["table-mountain", "cape-point", "wine-tasting-tour", "aquila-safari-tour", "sunset-cruise"],
  },
  {
    slug: "veterans-rugby-tours",
    name: "Veterans & golden oldies",
    seoTitle: "Veterans & Golden Oldies Rugby Tours to South Africa",
    description:
      "Veterans and golden oldies rugby tours to Cape Town. Friendly fixtures against local vets sides, transport, hotels, wine tours and sightseeing.",
    image: "/images/rugby/sunset-kick.jpg",
    short: "Friendly fixtures against local vets sides, plus the Winelands and plenty of downtime.",
    intro:
      "A veterans tour is about the rugby and everything around it. We set up friendly matches against local vets and golden oldies sides, then build the rest of the tour around good food, good wine and the best of the Cape, at a pace that suits.",
    whatWeSort: [
      "Friendly fixtures against local vets and golden oldies sides",
      "Airport pickup and drop-off, for partners and supporters too",
      "Transport to every match, function and day out",
      "Hotels in the city, on the Atlantic seaboard or in the Winelands",
      "Winelands days, a safari and a sunset cruise",
      "Partner programmes on match days",
    ],
    fixtures:
      "Most vets tours play two or three friendly matches. We agree the rules with the home side before the day, so everyone knows what to expect.",
    typicalTour: "2 weeks is most common, often with partners travelling too.",
    suggestedTours: ["wine-tasting-tour", "kirstenbosch", "cape-point", "aquila-safari-tour", "sunset-cruise"],
  },
  {
    slug: "womens-rugby-tours",
    name: "Women's teams",
    seoTitle: "Women's Rugby Tours to South Africa",
    description:
      "Women's rugby tours to Cape Town, South Africa. Fixtures against local women's clubs and universities, transport, accommodation and sightseeing.",
    image: "/images/rugby/club-match.jpg",
    short: "Fixtures against Western Cape women's clubs and university sides.",
    intro:
      "Women's rugby in the Western Cape is growing fast, with strong club and university sides to test yourselves against. We arrange the fixtures, move the squad safely between hotel, training and matches, and plan the days off.",
    whatWeSort: [
      "Fixtures against women's club and university sides, matched to your level",
      "Airport pickup and drop-off for the whole group",
      "Our own transport to every session, match and day out",
      "Hotels in safe, central areas",
      "Training fields and gym sessions between matches",
      "Sightseeing, a safari and an end-of-tour team night",
    ],
    fixtures:
      "Women's tours usually play two to four matches, in fifteens or sevens. Tell us your level and we find the right opposition.",
    typicalTour: "2 to 3 weeks.",
    suggestedTours: ["table-mountain", "boulders-beach", "aquila-safari-tour", "cape-point", "sunset-cruise"],
  },
  {
    slug: "university-rugby-tours",
    name: "University teams",
    seoTitle: "University Rugby Tours to South Africa",
    description:
      "University and college rugby tours to Cape Town, South Africa. Fixtures against local university and club sides, transport, hotels and sightseeing.",
    image: "/images/rugby/stadium-mountains.jpg",
    short: "Fixtures against university and club sides, organised around your term dates.",
    intro:
      "University tours want good rugby, a good time and a sensible budget. We arrange matches against university and club sides around Cape Town, and put together accommodation, transport and days out that fit your term dates and your budget.",
    whatWeSort: [
      "Fixtures against university and club sides, matched to your level",
      "Airport pickup and drop-off",
      "Transport to every training session, match and day out",
      "Accommodation to suit the budget",
      "Sightseeing and an end-of-tour team night",
    ],
    fixtures:
      "University tours usually play three or four matches. We can include a sevens tournament if one is running while you are here.",
    typicalTour: "2 to 3 weeks, in the summer break or between terms.",
    suggestedTours: ["table-mountain", "cape-point", "aquila-safari-tour", "township-tour", "sunset-cruise"],
  },
];

export function getAudience(slug: string) {
  return audiences.find((a) => a.slug === slug);
}
