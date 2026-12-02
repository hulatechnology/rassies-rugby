"use client";

import { useState } from "react";
import TourCard from "@/components/TourCard";
import { categories } from "@/data/tours";
import type { Tour } from "@/data/types";

// feature: on the full list, the first tour gets a large card and the grid runs 4 across,
// so 13 tours fill the rows evenly (1 large card = 4 spaces, plus 12 = 16)
export default function ToursGrid({ tours, filters = true, feature = false }: { tours: Tour[]; filters?: boolean; feature?: boolean }) {
  const [active, setActive] = useState<string>("All");
  const filtered = active === "All" ? tours : tours.filter((t) => t.category === active);

  return (
    <div>
      {filters && (
        <div className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 no-scrollbar sm:mx-0 sm:flex-wrap sm:px-0">
          {["All", ...categories].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${
                active === cat ? "bg-brand-dark text-white" : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}
      {feature && active === "All" ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((tour, i) => (
            <TourCard key={tour.slug} tour={tour} featured={i === 0} compact={i !== 0} />
          ))}
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((tour) => (
            <TourCard key={tour.slug} tour={tour} />
          ))}
        </div>
      )}
    </div>
  );
}
