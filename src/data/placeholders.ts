// PLACEHOLDERS: everything in this file must be replaced with real content before the site goes live.

// Sample quotes, shown with a "Sample" tag. Replace with real quotes from tour managers.
// audience = the Who we host page it also appears on.
export const sampleQuotes: { quote: string; name: string; team: string; audience: string }[] = [
  {
    quote:
      "Every fixture was competitive, every bus was on time, and the boys still talk about the safari. We are already planning the next one.",
    name: "Tour manager",
    team: "School 1st XV, England",
    audience: "school-rugby-tours",
  },
  {
    quote:
      "Three weeks, four matches and not one thing we had to sort out ourselves. The after-match functions were something else.",
    name: "Club captain",
    team: "Senior club, Ireland",
    audience: "club-rugby-tours",
  },
  {
    quote:
      "Our partners had their own programme on match days and everyone came home happy. Best tour the club has done.",
    name: "Tour secretary",
    team: "Veterans side, Wales",
    audience: "veterans-rugby-tours",
  },
];

// Shown only on their Who we host page, not in the home or past tours lists.
export const audienceOnlyQuotes: typeof sampleQuotes = [
  {
    quote: "Proper games against good sides, and we never once worried about getting anywhere. The squad came home better players.",
    name: "Head coach",
    team: "Women's club, Scotland",
    audience: "womens-rugby-tours",
  },
  {
    quote: "It fitted our term dates and our budget, and the rugby was a real step up. The lads want to go back.",
    name: "Club captain",
    team: "University side, England",
    audience: "university-rugby-tours",
  },
];

// Stat strip on the home page. PLACEHOLDER NUMBERS: replace with Rassie's real figures (null shows "XX").
// Numbers count up from zero when the strip scrolls into view.
export const stats: { value: number | null; suffix: string; label: string }[] = [
  { value: 60, suffix: "+", label: "Touring teams hosted" },
  { value: 250, suffix: "+", label: "Fixtures arranged" },
  { value: 3000, suffix: "+", label: "Players hosted" },
  { value: 12, suffix: " years", label: "Running rugby tours" },
];
