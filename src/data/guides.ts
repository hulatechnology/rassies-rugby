export interface GuideSection {
  heading: string;
  paragraphs?: string[];
  items?: string[];
}

export interface Guide {
  slug: string;
  title: string;
  description: string;
  image: string;
  intro: string;
  sections: GuideSection[];
  related: { href: string; label: string }[];
}

export const guides: Guide[] = [
  {
    slug: "rugby-tour-south-africa-cost",
    title: "How Much Does a Rugby Tour to South Africa Cost?",
    description:
      "What goes into the cost of a rugby tour to South Africa: flights, accommodation, transport, fixtures and sightseeing, and how to keep the price per player down.",
    image: "/images/rugby/ball-on-grass.jpg",
    intro:
      "The cost of a rugby tour to South Africa depends on four things: how many people travel, how long you stay, the standard of accommodation, and how much sightseeing you add. Here is what goes into the price, so you can plan a budget before you ask for a quote.",
    sections: [
      {
        heading: "What makes up the cost",
        items: [
          "Flights. Usually the biggest single cost, and booked by most squads through their own travel agent or airline group desk.",
          "Accommodation. Hotels or guesthouses for the whole squad, usually two to four people per room for school and club groups.",
          "Transport. Airport pickup and drop-off, and transport to every training session, match and day out.",
          "Fixtures. Arranging opposition, grounds and referees, and the after-match function.",
          "Sightseeing. Day tours like Table Mountain, Cape Point and a safari. These are priced per person and shown on our sightseeing pages.",
          "Meals. Breakfast is often included at the hotel. Lunches and dinners vary by group.",
        ],
      },
      {
        heading: "How group size changes the price",
        paragraphs: [
          "The more people travel, the lower the price per person, because buses, guides and boats cost the same whether they are full or not. We give group discounts at 30, 50 and 80 people, counting players, staff and supporters together.",
          "Bringing supporters, parents or a second team is one of the easiest ways to bring the cost per player down.",
        ],
      },
      {
        heading: "Ways to keep the cost down",
        items: [
          "Book early. Hotels and flights get more expensive closer to the date, especially at Easter and in July.",
          "Travel outside the busiest weeks if your calendar allows it.",
          "Mix full-day tours with free days and half days.",
          "Share rooms. Most school and club squads room in threes or fours.",
          "Fundraise as a squad. Many clubs start a year or more ahead.",
        ],
      },
      {
        heading: "Getting an accurate quote",
        paragraphs: [
          "Send us your dates, squad size and the kind of tour you want using the enquiry form. We come back with a full breakdown per person in pounds, euro or dollars, so you can share it with parents, players or your committee.",
        ],
      },
    ],
    related: [
      { href: "/sightseeing", label: "Sightseeing prices" },
      { href: "/plan-your-tour", label: "Ask for a quote" },
    ],
  },
  {
    slug: "best-time-for-a-rugby-tour-to-south-africa",
    title: "The Best Time of Year for a Rugby Tour to South Africa",
    description:
      "When to tour South Africa with your rugby team: the South African rugby season, Cape Town weather by month, and the best windows for schools and clubs.",
    image: "/images/rugby/stadium-mountains.jpg",
    intro:
      "The best time for your tour depends on what you want: competitive fixtures during the South African season, or warm weather and pre-season matches. Here is how the year works in Cape Town.",
    sections: [
      {
        heading: "The South African rugby season",
        paragraphs: [
          "Club and school rugby in the Western Cape is mostly played from about March to September, which is autumn and winter here. That is when there are the most teams in training and the widest choice of opposition.",
          "From October to February, most teams are on their summer break, so fixtures are harder to arrange. Pre-season matches start again in January and February.",
        ],
      },
      {
        heading: "Cape Town weather through the year",
        items: [
          "December to February: hot and dry, often windy. Great for sightseeing, harder for fixtures.",
          "March to May: warm days and cooler nights. Many people's favourite time in Cape Town, and the rugby season is underway.",
          "June to August: winter. Mild by northern standards, but with rain and cold fronts. Firm, fast grounds between the fronts, and whales in Hermanus.",
          "September to November: spring. Warmer, drier and still whale season.",
        ],
      },
      {
        heading: "Popular windows for touring teams",
        items: [
          "Easter: popular for northern hemisphere schools. The local season has started.",
          "June to August: popular for UK and Irish school summer holidays, and for New Zealand, Australian and Argentine teams mid-year.",
          "January and February: northern hemisphere clubs in pre-season. Warm weather, fewer fixtures to choose from.",
        ],
      },
      {
        heading: "Our advice",
        paragraphs: [
          "If competitive fixtures matter most, come between March and August. If you want sun first and rugby second, come in the South African summer and we will find pre-season opposition. Either way, tell us your dates early so we can lock in the best fixtures.",
        ],
      },
    ],
    related: [
      { href: "/fixtures", label: "How we arrange fixtures" },
      { href: "/itineraries", label: "Sample itineraries" },
    ],
  },
  {
    slug: "is-cape-town-safe-for-rugby-tours",
    title: "Is Cape Town Safe for a Touring Rugby Team?",
    description:
      "Practical safety advice for school and club rugby tours to Cape Town: transport, accommodation, supervision, health and money.",
    image: "/images/rugby/team-coach.jpg",
    intro:
      "Cape Town welcomes thousands of touring teams and millions of visitors every year. Like any big city, it is safest when you know where to go and how to get around. Here is how we keep touring squads safe, and what we ask of tour leaders.",
    sections: [
      {
        heading: "How we keep squads safe",
        items: [
          "Door-to-door transport. The squad moves in our vehicles for every match, training session and day out. No public transport, no taxis.",
          "Hotels in safe, central areas, chosen for groups.",
          "A local contact on call around the clock for your tour leader.",
          "Grounds and venues we know, with the route planned before the day.",
          "A full itinerary and contact list for your school or club before you travel.",
        ],
      },
      {
        heading: "Simple rules for players",
        items: [
          "Stay in groups, especially in the evenings.",
          "Keep phones and wallets out of sight on the street.",
          "Do not walk between areas at night. Use the team transport.",
          "Listen to your guide about where to go and where not to.",
        ],
      },
      {
        heading: "Health",
        items: [
          "Cape Town tap water is safe to drink.",
          "The sun is strong all year. Sunscreen and water at every session.",
          "Cape Town has good private hospitals. Make sure every traveller has medical insurance that covers rugby.",
        ],
      },
      {
        heading: "Money",
        paragraphs: [
          "Cards are accepted almost everywhere. Players need only a little cash in rand for small purchases. Use ATMs inside shopping centres or banks, not on the street.",
        ],
      },
    ],
    related: [
      { href: "/transfers", label: "Our transport" },
      { href: "/who-we-host/school-rugby-tours", label: "School tours" },
    ],
  },
  {
    slug: "rugby-tour-packing-list",
    title: "What to Pack for a Rugby Tour to South Africa",
    description:
      "A packing list for a rugby tour to Cape Town, South Africa: kit, boots, clothing for the season, documents and the small things players forget.",
    image: "/images/rugby/club-match-2.jpg",
    intro:
      "A good packing list saves your tour manager a lot of trouble. Here is what each player should bring for a rugby tour to Cape Town.",
    sections: [
      {
        heading: "Rugby kit",
        items: [
          "Boots: one pair with studs for softer winter grounds, and moulds or blades for firm summer grounds",
          "Match kit if the club does not carry it centrally, plus two sets of training kit",
          "Gumshield, scrum cap and any strapping you use",
          "Water bottle with your name on it",
          "Recovery gear: sliders, a foam roller if you use one",
        ],
      },
      {
        heading: "Clothing",
        items: [
          "Summer tours: light clothes, a hat, sunglasses and a light jacket for windy evenings",
          "Winter tours: a warm jacket, a rain jacket and layers. Cape Town houses and grounds can be cold",
          "Team or club wear for the after-match functions",
          "Comfortable shoes for walking on tours, and closed shoes for Table Mountain",
        ],
      },
      {
        heading: "Documents and money",
        items: [
          "Passport valid for at least 30 days after you leave, with two blank pages",
          "Under-18s may need extra documents. Check the current South African rules for travelling minors before you book",
          "Travel and medical insurance that covers rugby",
          "A bank card, and a little cash in rand",
        ],
      },
      {
        heading: "The things people forget",
        items: [
          "Sunscreen, all year round",
          "Plug adaptor: South Africa uses type M (large round three-pin) and type N sockets",
          "Any regular medication, with a copy of the prescription",
          "A gift or club pennant to swap with the home side",
        ],
      },
    ],
    related: [
      { href: "/faq", label: "Frequently asked questions" },
      { href: "/guides/best-time-for-a-rugby-tour-to-south-africa", label: "Best time to tour" },
    ],
  },
  {
    slug: "rugby-fixtures-in-cape-town",
    title: "How Rugby Fixtures Work on a Tour to Cape Town",
    description:
      "How touring rugby fixtures are arranged in Cape Town: matching your level, how many matches to play, grounds, referees and the after-match function.",
    image: "/images/rugby/club-match.jpg",
    intro:
      "The matches are the reason you are touring, so getting them right matters more than anything else. Here is how we arrange fixtures for visiting squads.",
    sections: [
      {
        heading: "Matching your level",
        paragraphs: [
          "Before we approach any opposition, we ask about your squad: age grades, league or division, recent results, and how many players are travelling. We then match you with local schools or clubs at a similar level, so the games are close and everyone learns something.",
        ],
      },
      {
        heading: "How many matches",
        items: [
          "2 weeks: usually three matches",
          "3 weeks: usually four matches",
          "4 weeks: usually five matches",
          "Bringing two sides? We can arrange double-headers so everyone plays.",
        ],
      },
      {
        heading: "On match day",
        items: [
          "We take the squad to the ground and back",
          "Changing rooms and a qualified referee are confirmed before the day",
          "Most fixtures are followed by an after-match function with the home side, part of the tradition",
        ],
      },
      {
        heading: "When fixtures change",
        paragraphs: [
          "Weather, injuries and local cup draws can move fixtures. When that happens we find a replacement and tell your tour manager straight away.",
        ],
      },
    ],
    related: [
      { href: "/fixtures", label: "Our fixture partners" },
      { href: "/how-it-works", label: "How a tour works" },
    ],
  },
  {
    slug: "how-to-plan-a-rugby-tour",
    title: "How to Plan a Rugby Tour to South Africa: A Timeline",
    description:
      "A step-by-step timeline for planning a school or club rugby tour to South Africa, from 18 months out to the day you fly.",
    image: "/images/rugby/night-pitch.jpg",
    intro:
      "Most successful tours start planning 12 to 18 months ahead. Here is a timeline tour managers can follow, from the first idea to the flight home.",
    sections: [
      {
        heading: "12 to 18 months before",
        items: [
          "Agree dates with your school or club",
          "Send us an enquiry with rough numbers so we can start on fixtures",
          "Start fundraising",
        ],
      },
      {
        heading: "9 to 12 months before",
        items: [
          "Confirm squad and staff numbers",
          "Agree the tour plan and price with us",
          "Book flights through your travel agent or the airline's group desk",
        ],
      },
      {
        heading: "3 to 6 months before",
        items: [
          "Fixtures confirmed",
          "Collect passport details, medical forms and consent forms",
          "Check passports and any documents needed for under-18s",
          "Arrange travel and medical insurance",
        ],
      },
      {
        heading: "The last month",
        items: [
          "Final itinerary and contact list from us",
          "Rooming list to us",
          "Kit check and packing list to players",
          "Parents' or players' briefing",
        ],
      },
    ],
    related: [
      { href: "/how-it-works", label: "How a tour works" },
      { href: "/plan-your-tour", label: "Start your enquiry" },
    ],
  },
];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}
