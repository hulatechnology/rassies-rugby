import type { Metadata } from "next";
import { Barlow_Condensed, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CurrencyProvider } from "@/components/CurrencyContext";
import { JsonLd } from "@/components/ui";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const barlow = Barlow_Condensed({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Rugby Tours to South Africa | Rassies Rugby, Cape Town",
    template: "%s | Rassies Rugby",
  },
  description:
    "Rugby tours to South Africa for schools and clubs, run on the ground in Cape Town. We arrange your fixtures, airport transfers, match-day transport and sightseeing for 2 to 4 week tours.",
  openGraph: {
    siteName: SITE_NAME,
    type: "website",
    locale: "en_GB",
    images: ["/images/rugby/posts-sunset.jpg"],
  },
};

const organisation = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/icon.png`,
  image: `${SITE_URL}/images/hero-banner.jpg`,
  description:
    "Rugby tour operator in Cape Town, South Africa. Fixtures, airport transfers, match-day transport and sightseeing for visiting school and club rugby teams.",
  address: { "@type": "PostalAddress", addressLocality: "Cape Town", addressRegion: "Western Cape", addressCountry: "ZA" },
  areaServed: ["ZA", "GB", "IE", "FR", "IT", "NZ", "AU", "AR"],
  currenciesAccepted: "USD, GBP, EUR",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${barlow.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <JsonLd data={organisation} />
        <CurrencyProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </CurrencyProvider>
      </body>
    </html>
  );
}
