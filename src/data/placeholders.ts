// PLACEHOLDERS: everything in this file must be replaced with real content before the site goes live.

// Sample quotes, shown with a "Sample" tag. Replace with real quotes from tour managers.
export const sampleQuotes: { quote: string; name: string; team: string }[] = [
  {
    quote:
      "Every fixture was competitive, every bus was on time, and the boys still talk about the safari. We are already planning the next one.",
    name: "Tour manager",
    team: "School 1st XV, England",
  },
  {
    quote:
      "Three weeks, four matches and not one thing we had to sort out ourselves. The after-match functions were something else.",
    name: "Club captain",
    team: "Senior club, Ireland",
  },
  {
    quote:
      "Our partners had their own programme on match days and everyone came home happy. Best tour the club has done.",
    name: "Tour secretary",
    team: "Veterans side, Wales",
  },
];

// Stat strip on the home page. Set each value to Rassie's real figure (null shows "XX").
// Numbers count up from zero when the strip scrolls into view.
export const stats: { value: number | null; suffix: string; label: string }[] = [
  { value: null, suffix: "+", label: "Touring teams hosted" },
  { value: null, suffix: "+", label: "Fixtures arranged" },
  { value: null, suffix: "+", label: "Players hosted" },
  { value: null, suffix: " years", label: "Running rugby tours" },
];
