export type TourCategory = "City & Culture" | "Wildlife & Nature" | "Wine & Food" | "On the Water";

export interface DurationOption {
  label: string; // "Full Day", "Half Day"
  hours: string; // "9 hours"
  usd: number | null; // per person, before group discount. null = price on request
}

export interface TourStop {
  title: string;
  detail?: string;
  optional?: boolean; // an add-on or a choice rather than a fixed stop
}

export interface Tour {
  slug: string;
  name: string;
  category: TourCategory;
  image: string;
  gallery?: string[]; // 2 or 3 extra photos shown under the main one on the tour page
  tagline: string;
  intro: string;
  bestFor: string; // when it fits in a rugby tour
  highlights: string[];
  stops?: TourStop[];
  durations: DurationOption[];
  notes?: string[];
}
