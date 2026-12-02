import type { Tour } from "./types";

// Sightseeing days. Order here is the order shown on the site.
// Prices are per person in USD, before group discount (PLACEHOLDER: taken from Lyft Day Tours).
export const tours: Tour[] = [
  {
    slug: "table-mountain",
    name: "Table Mountain",
    category: "City & Culture",
    image: "/images/tours/table-mountain.jpg",
    tagline: "Table Mountain, Signal Hill and Lion's Head, then fish and chips in Hout Bay.",
    intro:
      "The squad photo every touring team wants. Up Table Mountain, across to Signal Hill and Lion's Head for views over the city and the Atlantic, then down to Hout Bay for fish, calamari and chips at Fish on the Rocks.",
    bestFor: "Your first free day. It sets the scene for the whole tour.",
    highlights: ["Table Mountain", "Signal Hill", "Lion's Head views", "Hout Bay fish & chips"],
    stops: [
      { title: "Table Mountain", detail: "Cable car up for views over the city and the Atlantic" },
      { title: "Signal Hill", detail: "Views over the city bowl and the Atlantic seaboard" },
      { title: "Lion's Head", detail: "One of Cape Town's most photographed peaks" },
      { title: "Hout Bay", detail: "Fish, calamari and chips at Fish on the Rocks" },
    ],
    durations: [{ label: "Half Day", hours: "About 4 to 5 hours", usd: 200 }],
    notes: ["The cable car closes in strong wind. If it does, we swap the day around and come back to it."],
  },
  {
    slug: "cape-town-city-tour",
    name: "Cape Town City Tour",
    category: "City & Culture",
    image: "/images/tours/cape-town-city-tour.jpg",
    tagline: "District Six, Bo-Kaap, the Castle of Good Hope and the top of Table Mountain.",
    intro:
      "Cape Town's history and its best views in one day: the city centre, the District Six Museum, the colourful streets of Bo-Kaap, the Castle of Good Hope, St George's Cathedral and Table Mountain. The half day keeps to the city and finishes on Signal Hill.",
    bestFor: "The day after you land, while legs recover from the flight.",
    highlights: ["District Six Museum", "Bo-Kaap", "Castle of Good Hope", "Table Mountain cable car", "Signal Hill"],
    stops: [
      { title: "City centre", detail: "A walk through the old streets" },
      { title: "District Six Museum", detail: "The story of the forced removals under apartheid" },
      { title: "Bo-Kaap", detail: "Colourful houses and Cape Malay heritage" },
      { title: "Castle of Good Hope", detail: "The oldest building in South Africa" },
      { title: "St George's Cathedral" },
      { title: "Table Mountain", detail: "Cable car up for the view (full day only)" },
      { title: "Signal Hill", detail: "A scenic drive to finish" },
    ],
    durations: [
      { label: "Full Day", hours: "About 9 hours", usd: 350 },
      { label: "Half Day", hours: "About 4 hours", usd: 200 },
    ],
  },
  {
    slug: "robben-island",
    name: "Robben Island",
    category: "City & Culture",
    image: "/images/tours/robben-island.jpg",
    tagline: "The ferry, the prison, and Nelson Mandela's cell.",
    intro:
      "Robben Island was a political prison under apartheid, where Nelson Mandela was held for 18 years. The ferry leaves from the V&A Waterfront, and guides take groups through the prison and Mandela's cell.",
    bestFor: "A morning before an afternoon training session. Popular with school groups.",
    highlights: ["Ferry from the V&A Waterfront", "Guided prison tour", "Mandela's cell", "Robben Island Museum"],
    stops: [
      { title: "Ferry from the V&A Waterfront", detail: "Views of Table Mountain on the way out" },
      { title: "The prison", detail: "Guided tour, including Mandela's cell" },
      { title: "Robben Island Museum", detail: "Photographs, objects and first-hand stories" },
      { title: "Ferry back to the V&A Waterfront" },
    ],
    durations: [{ label: "Tour", hours: "About 4 hours", usd: 150 }],
    notes: [
      "Ferry tickets sell out in busy months, so we book these as soon as your dates are confirmed.",
      "Ferries are cancelled in rough seas. If that happens we move the visit to another day.",
    ],
  },
  {
    slug: "township-tour",
    name: "Township Discovery Tour",
    category: "City & Culture",
    image: "/images/tours/township-tour.jpg",
    tagline: "District Six, Bo-Kaap and Langa, one of Cape Town's oldest townships.",
    intro:
      "A half day through three very different parts of Cape Town: the history of District Six, the colour of Bo-Kaap, and the community life of Langa. Many touring teams pair this with a coaching session or kit donation at a local club. Ask us and we will set it up.",
    bestFor: "A half day that pairs well with a community coaching session.",
    highlights: ["District Six Museum", "Bo-Kaap", "Langa", "Community visit"],
    stops: [
      { title: "District Six Museum", detail: "The history of forced removals under apartheid" },
      { title: "Bo-Kaap", detail: "Colourful houses and Cape Malay heritage" },
      { title: "Langa", detail: "Community projects, markets and everyday life" },
    ],
    durations: [{ label: "Half Day", hours: "About 4 hours", usd: 200 }],
  },
  {
    slug: "diamond-tour",
    name: "South African Diamond Tour",
    category: "City & Culture",
    image: "/images/tours/diamond-tour.jpg",
    tagline: "Three of Cape Town's diamond showrooms, with a GIA certificate and tax refund on anything you buy.",
    intro:
      "South Africa is famous for its diamonds. This short visit takes in three showrooms run by a registered diamond, gold and silver dealer. Every purchase comes with a GIA certificate, and overseas visitors can claim the tax back when they fly home. Popular with supporters and team staff.",
    bestFor: "Supporters and partners travelling with the squad, or a short gap in a busy day.",
    highlights: ["The Diamond Works", "The Diamond Gallery", "AFROGEM", "GIA certificate", "Tax refund on departure"],
    stops: [
      { title: "The Diamond Works Cape Town", detail: "Gemologists, made-to-order jewellery and South African diamonds" },
      { title: "The Diamond Gallery", detail: "Rings, earrings, bracelets and necklaces" },
      { title: "AFROGEM", detail: "Ethically sourced, conflict-free diamonds" },
    ],
    durations: [{ label: "Visit", hours: "About 3 hours", usd: 30 }],
  },
  {
    slug: "boulders-beach",
    name: "Boulders Beach Penguins",
    category: "Wildlife & Nature",
    image: "/images/tours/boulders-beach.jpg",
    tagline: "The African penguin colony at Boulders Beach, seen from the boardwalks.",
    intro:
      "Boulders Beach in Simon's Town is home to a colony of African penguins. Walk the boardwalks above the granite boulders and see them up close, with a guide explaining their behaviour and why the colony is protected.",
    bestFor: "An easy half day the day after a match.",
    highlights: ["African penguin colony", "Boardwalk viewing", "Simon's Town", "Open 7am to 7pm"],
    stops: [
      { title: "Boulders Beach boardwalks", detail: "Above the granite boulders" },
      { title: "African penguin colony", detail: "Up close, with a guide" },
    ],
    durations: [{ label: "Half Day", hours: "About 4 hours", usd: 200 }],
  },
  {
    slug: "cape-point",
    name: "Cape of Good Hope & Cape Point",
    category: "Wildlife & Nature",
    image: "/images/tours/cape-point.jpg",
    tagline: "Chapman's Peak, the Cape of Good Hope, Cape Point lighthouse and the penguins, in one full day.",
    intro:
      "The classic Cape Peninsula day. Along the Atlantic coast to Hout Bay, over Chapman's Peak Drive, a wine tasting at Cape Point Vineyards, the Cape of Good Hope and the old lighthouse at Cape Point, finishing with the penguins at Boulders Beach.",
    bestFor: "A full free day in the middle of the tour.",
    highlights: ["Chapman's Peak Drive", "Cape of Good Hope", "Cape Point lighthouse", "Boulders Beach penguins", "Wine tasting (adults)"],
    stops: [
      { title: "Hout Bay harbour", detail: "Seal boat trip or the market" },
      { title: "Chapman's Peak Drive", detail: "Photo stops at the viewpoints" },
      { title: "Cape Point Vineyards", detail: "Wine tasting, adults only", optional: true },
      { title: "Cape of Good Hope", detail: "Photos at the famous sign" },
      { title: "Cape Point lighthouse", detail: "Walk up or take the funicular" },
      { title: "Scratch Patch", detail: "Dig for gemstones to take home", optional: true },
      { title: "Boulders Beach", detail: "Finish with the penguins" },
    ],
    durations: [{ label: "Full Day", hours: "About 8 hours", usd: 300 }],
  },
  {
    slug: "aquila-safari-tour",
    name: "Aquila Safari",
    category: "Wildlife & Nature",
    image: "/images/tours/aquila-safari-tour.jpg",
    tagline: "A Big Five game drive at Aquila Private Game Reserve, two hours from Cape Town.",
    intro:
      "A full-day safari without leaving the Western Cape. Drive out through the mountains to Aquila Private Game Reserve, head out in open 4x4 vehicles to look for lion, elephant, buffalo, rhino and more, then lunch at the lodge before the drive back.",
    bestFor: "A team-bonding day on a full free day.",
    highlights: ["Big Five game drive", "Open 4x4 vehicles", "Lunch included", "Mountain scenery"],
    stops: [
      { title: "Scenic drive", detail: "Photo stops in the mountains on the way" },
      { title: "Game drive", detail: "Open 4x4 vehicles with experienced rangers" },
      { title: "Lunch", detail: "Buffet at the lodge" },
      { title: "Time at the lodge", detail: "Pool and grounds before heading back" },
      { title: "Return to Cape Town" },
    ],
    durations: [{ label: "Full Day", hours: "About 10 hours door to door", usd: 350 }],
  },
  {
    slug: "whale-watching-hermanus",
    name: "Whale Watching in Hermanus",
    category: "Wildlife & Nature",
    image: "/images/tours/whale-watching-hermanus.jpg",
    tagline: "Southern right whales close to shore in Hermanus, with stops along the coast.",
    intro:
      "Hermanus is one of the best places in the world to see whales from land. Southern right whales come into the bay to calve, often within a few metres of the cliffs. On the way there and back we can add a winery, the penguins at Betty's Bay or Cheetah Outreach.",
    bestFor: "Winter tours. The whales are here from about June to November.",
    highlights: ["Southern right whales", "Cliff path", "Coastal drive", "Cheetah Outreach"],
    stops: [
      { title: "Coastal drive", detail: "Along Clarence Drive, one of the great sea roads" },
      { title: "Penguins or a winery", detail: "Choose one on the way", optional: true },
      { title: "Hermanus", detail: "Whale watching from the cliff path" },
      { title: "Cheetah Outreach", detail: "Meet the cheetahs on the way back", optional: true },
    ],
    durations: [{ label: "Full Day", hours: "About 9 hours", usd: 350 }],
    notes: ["Whale season is roughly June to November. Outside those months we suggest another day out."],
  },
  {
    slug: "cape-agulhas",
    name: "Cape Agulhas",
    category: "Wildlife & Nature",
    image: "/images/tours/cape-agulhas.jpg",
    tagline: "The southern tip of Africa, where the Atlantic and Indian oceans meet.",
    intro:
      "A long scenic day out to Cape Agulhas, the southernmost point of Africa and the official meeting point of the Atlantic and Indian oceans. Wildlife and wine stops along the way break up the drive.",
    bestFor: "Longer tours with a spare full day.",
    highlights: ["Southern tip of Africa", "Two oceans meet", "Lighthouse", "Wildlife stops"],
    stops: [
      { title: "Winery", detail: "A tasting stop on the way, adults only", optional: true },
      { title: "Wildlife stops", detail: "Penguins, and whales in season" },
      { title: "Cape Agulhas", detail: "The southern tip of Africa" },
      { title: "Agulhas lighthouse" },
    ],
    durations: [{ label: "Full Day", hours: "About 10 hours", usd: 350 }],
  },
  {
    slug: "wine-tasting-tour",
    name: "Cape Winelands Wine Tour",
    category: "Wine & Food",
    image: "/images/tours/wine-tasting-tour.jpg",
    tagline: "A day in Stellenbosch, Paarl and Franschhoek wine country, with lunch and dinner included.",
    intro:
      "South Africa has been making wine for over 350 years. This full day visits some of the best estates in the Cape Winelands, including Laborie, Thelema and Fairview, with lunch and dinner included. The classic end-of-tour day for adult squads and supporters.",
    bestFor: "Adult clubs, veterans and supporters, after the last match.",
    highlights: ["Laborie Estate", "Thelema Mountain Vineyards", "Fairview Wine & Cheese", "Lunch and dinner included"],
    stops: [
      { title: "Laborie Estate", detail: "Tastings with Winelands cheese" },
      { title: "Thelema Mountain Vineyards", detail: "A family-owned Stellenbosch estate" },
      { title: "Lunch", detail: "Included" },
      { title: "Fairview Wine & Cheese", detail: "Wine paired with cheese on a working farm" },
      { title: "Dinner", detail: "Included" },
    ],
    durations: [{ label: "Full Day", hours: "Full day", usd: 350 }],
    notes: ["Adults only (18+). Not offered to school groups."],
  },
  {
    slug: "kirstenbosch",
    name: "Kirstenbosch & Groot Constantia",
    category: "Wine & Food",
    image: "/images/tours/wine-tasting-tour.jpg",
    tagline: "Kirstenbosch Gardens, Groot Constantia, then a Hout Bay seal cruise or the penguins.",
    intro:
      "A relaxed day for tired legs. Walk the Kirstenbosch botanical gardens and the treetop walkway, visit Groot Constantia, South Africa's oldest wine estate, then take a boat out to the seals from Hout Bay or visit the penguins.",
    bestFor: "A recovery day after a hard match.",
    highlights: ["Kirstenbosch Gardens", "Treetop walkway", "Groot Constantia", "Hout Bay seal cruise"],
    stops: [
      { title: "Kirstenbosch Gardens", detail: "Botanical gardens and the treetop walkway" },
      { title: "Groot Constantia", detail: "South Africa's oldest wine estate (tasting for adults)" },
      { title: "Hout Bay seal cruise", detail: "A boat out to the seal colony" },
      { title: "Or the penguins", detail: "Swap the cruise for Boulders Beach", optional: true },
    ],
    durations: [{ label: "Full Day", hours: "About 8 hours", usd: 350 }],
  },
  {
    slug: "sunset-cruise",
    name: "Sunset Cruise",
    category: "On the Water",
    image: "/images/tours/sunset-cruise.jpg",
    tagline: "The whole squad on the water from the V&A Waterfront as the sun sets behind the mountain.",
    intro:
      "Watch the sun go down over Table Mountain from the water. A private boat for the squad from the V&A Waterfront, which makes it the natural end-of-tour team night: awards, speeches and one last look at the mountain.",
    bestFor: "The last night of the tour.",
    highlights: ["Private boat for the group", "From the V&A Waterfront", "Table Mountain at sunset"],
    stops: [
      { title: "Board at the V&A Waterfront" },
      { title: "Out into Table Bay", detail: "Views back to the city and the mountain" },
      { title: "Sunset" },
      { title: "Back to the Waterfront", detail: "Dinner nearby can be booked for the group", optional: true },
    ],
    durations: [{ label: "Cruise", hours: "About 1.5 hours", usd: null }],
    notes: ["Priced per group depending on the boat size we need for your squad."],
  },
];

// Display order: the strongest days for a touring squad first
const ORDER = ["table-mountain","robben-island","cape-point","aquila-safari-tour","boulders-beach","cape-town-city-tour","township-tour","whale-watching-hermanus","kirstenbosch","wine-tasting-tour","cape-agulhas","sunset-cruise","diamond-tour"];
tours.sort((a, b) => ORDER.indexOf(a.slug) - ORDER.indexOf(b.slug));

export function getTourBySlug(slug: string): Tour | undefined {
  return tours.find((t) => t.slug === slug);
}

export const categories: Tour["category"][] = ["City & Culture", "Wildlife & Nature", "Wine & Food", "On the Water"];
