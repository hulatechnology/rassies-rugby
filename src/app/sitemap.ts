import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { tours } from "@/data/tours";
import { audiences } from "@/data/audiences";
import { countries } from "@/data/countries";
import { itineraries } from "@/data/itineraries";
import { guides } from "@/data/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/how-it-works",
    "/fixtures",
    "/transfers",
    "/itineraries",
    "/sightseeing",
    "/who-we-host",
    "/rugby-tours-from",
    "/guides",
    "/faq",
    "/past-tours",
    "/plan-your-tour",
  ];
  return [
    ...pages.map((p) => ({ url: `${SITE_URL}${p}` })),
    ...itineraries.map((i) => ({ url: `${SITE_URL}/itineraries/${i.slug}` })),
    ...audiences.map((a) => ({ url: `${SITE_URL}/who-we-host/${a.slug}` })),
    ...countries.map((c) => ({ url: `${SITE_URL}/rugby-tours-from/${c.slug}` })),
    ...tours.map((t) => ({ url: `${SITE_URL}/sightseeing/${t.slug}` })),
    ...guides.map((g) => ({ url: `${SITE_URL}/guides/${g.slug}` })),
  ];
}
