import type { Metadata } from "next";
import Link from "next/link";
import {
  Compass,
  MapPin,
  Calendar,
  Clock,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { fetchActiveDestinations } from "@/lib/destinationData";

export const metadata: Metadata = {
  title: "Top Sri Lanka Travel Destinations | Cultural Triangle, Hill Country, Wildlife & Beaches",
  description:
    "Explore Sri Lanka's finest travel destinations with Ominiyet Tours: Sigiriya Lion Rock, Kandy sacred city, Ella mountain haven, Galle Fort, Yala leopard safari, and Colombo capital city.",
  keywords: [
    "Sri Lanka destinations",
    "places to visit in Sri Lanka",
    "Sigiriya Lion Rock tour",
    "Kandy sacred city",
    "Ella Sri Lanka highlights",
    "Galle Fort tours",
    "Yala safari Sri Lanka",
    "Colombo tourist attractions",
    "Ominiyet Tours destinations",
  ],
  alternates: {
    canonical: "https://ominiyet.com/destinations",
  },
  openGraph: {
    title: "Top Sri Lanka Travel Destinations | Cultural Triangle, Hill Country, Wildlife & Beaches",
    description:
      "Comprehensive travel guides and private chauffeur tours across Sigiriya, Kandy, Ella, Galle, Yala, and Colombo.",
    url: "https://ominiyet.com/destinations",
    siteName: "Ominiyet Tours",
    images: [
      {
        url: "/logo.png",
        width: 800,
        height: 800,
        alt: "Sri Lanka Destinations Ominiyet Tours",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default async function DestinationsPage() {
  const destinations = await fetchActiveDestinations();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Sri Lanka Top Destinations",
    description: "The most iconic travel destinations in Sri Lanka.",
    url: "https://ominiyet.com/destinations",
    itemListElement: destinations.map((d, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: d.name,
      url: `https://ominiyet.com/destinations/${d.slug || d.id}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="min-h-screen bg-[#FDFBF7] text-[#1A1A2E] font-sans pb-28 pt-20 sm:pt-24 lg:pt-28">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#5C6B7A]">
            <Link href="/" className="hover:text-[#1A7A6E] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#1A1A2E] font-semibold">Destinations</span>
          </nav>

          {/* Directory Header */}
          <section className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1A7A6E]/10 border border-[#1A7A6E]/20 text-[#1A7A6E] text-xs font-bold uppercase tracking-wider">
              <Compass className="w-3.5 h-3.5" />
              <span>Explore The Island</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#1A1A2E] tracking-tight">
              Iconic Sri Lanka Destinations
            </h1>

            <p className="text-xs sm:text-base text-[#5C6B7A] leading-relaxed">
              From the 5th-century sky fortress of Sigiriya to mist-covered tea mountains, ancient colonial sea forts, and wild leopard reserves. Discover each destination and book private chauffeur tours.
            </p>
          </section>

          {/* Destinations Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {destinations.map((d) => (
              <div
                key={d.id}
                className="bg-white rounded-3xl overflow-hidden border border-[#E2DDD5] shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
              >
                <div>
                  {/* Image */}
                  <div className="relative h-60 w-full overflow-hidden bg-stone-100">
                    <img
                      src={d.imageUrl}
                      alt={d.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#1A7A6E] text-white shadow-xs">
                        {d.regionLabel || d.region}
                      </span>
                      {d.badge && (
                        <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#FF6500] text-white shadow-xs">
                          {d.badge.text}
                        </span>
                      )}
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <h2 className="text-lg sm:text-xl font-bold leading-snug line-clamp-1">
                        <Link
                          href={`/destinations/${d.slug || d.id}`}
                          className="hover:text-amber-200 transition-colors"
                        >
                          {d.name}
                        </Link>
                      </h2>
                      {d.sub && (
                        <p className="text-xs text-stone-200 line-clamp-1 mt-0.5">
                          {d.sub}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-5 sm:p-6 space-y-3">
                    <p className="text-xs sm:text-[13px] text-[#5C6B7A] leading-relaxed line-clamp-3">
                      {d.overview}
                    </p>

                    {d.bestMonths && (
                      <div className="bg-[#FAF8F5] p-2.5 rounded-xl border border-stone-100 flex items-center gap-2 text-xs text-[#1A1A2E]">
                        <Calendar className="w-3.5 h-3.5 text-[#1A7A6E] shrink-0" />
                        <span className="truncate">
                          <strong>Best Time:</strong> {d.bestMonths.split("(")[0]}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Footer Link */}
                <div className="p-5 sm:p-6 pt-0">
                  <Link
                    href={`/destinations/${d.slug || d.id}`}
                    className="w-full py-2.5 px-4 rounded-xl bg-[#FAF8F5] hover:bg-[#1A7A6E] hover:text-white text-[#1A1A2E] text-xs font-bold flex items-center justify-center gap-2 transition-all border border-[#E2DDD5]"
                  >
                    <span>View Destination Guide &amp; Tours</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
